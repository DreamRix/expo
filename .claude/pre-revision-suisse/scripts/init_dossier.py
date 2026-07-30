#!/usr/bin/env python3
"""Initialise un dossier de pré-révision comptable suisse.

Crée l'arborescence de travail, copie les documents reçus dans
``00_documents_originaux/`` en lecture seule, puis génère un manifeste
(CSV + Markdown) avec empreinte SHA-256, taille, date de modification et
nombre de lignes ou de pages lorsque l'information est disponible sans
dépendance externe.

Les fichiers sources ne sont jamais modifiés, renommés ni supprimés.

Exemples
--------
    python3 init_dossier.py --racine ./audit_pme --sources ~/recu/2024
    python3 init_dossier.py --racine ./audit_pme --verifier
"""

from __future__ import annotations

import argparse
import csv
import datetime as dt
import hashlib
import os
import re
import shutil
import stat
import sys
from pathlib import Path

REPERTOIRES = [
    "00_documents_originaux",
    "01_inventaire_documents",
    "02_donnees_extraites",
    "03_reconciliations",
    "04_tests_comptables",
    "05_tests_salaires",
    "06_tests_tva_fiscalite",
    "07_constats",
    "08_ecritures_proposees",
    "09_rapport",
    "10_scripts",
    "11_journal_travaux",
]

# Colonnes remplies automatiquement, puis colonnes à compléter par l'analyste.
COLONNES = [
    "id",
    "nom_original",
    "chemin_relatif",
    "type",
    "taille_octets",
    "date_modification",
    "sha256",
    "nb_lignes_ou_pages",
    "unite",
    "statut_lecture",
    "periode_couverte",
    "contenu_suppose",
    "qualite",
    "donnees_personnelles",
    "controles_lies",
    "remarques",
]

EXT_TEXTE = {".csv", ".txt", ".tsv", ".md", ".json", ".xml", ".dat", ".sta"}
EXT_INDICES = {
    ".pdf": "PDF",
    ".csv": "CSV",
    ".tsv": "TSV",
    ".xlsx": "Excel",
    ".xlsm": "Excel",
    ".xls": "Excel",
    ".txt": "Texte",
    ".json": "JSON",
    ".xml": "XML",
    ".zip": "Archive",
    ".png": "Image",
    ".jpg": "Image",
    ".jpeg": "Image",
    ".tif": "Image",
    ".tiff": "Image",
    ".docx": "Word",
    ".doc": "Word",
    ".md": "Markdown",
}

A_COMPLETER = "à compléter"


def empreinte(chemin: Path) -> str:
    """SHA-256 du fichier, lu par blocs."""
    h = hashlib.sha256()
    with chemin.open("rb") as f:
        for bloc in iter(lambda: f.read(1024 * 1024), b""):
            h.update(bloc)
    return h.hexdigest()


def compter_lignes(chemin: Path) -> tuple[str, str]:
    """Nombre de lignes pour un fichier texte, sans le charger en mémoire."""
    total = 0
    try:
        with chemin.open("rb") as f:
            for _ in f:
                total += 1
    except OSError:
        return ("", "")
    return (str(total), "lignes")


def compter_pages_pdf(chemin: Path) -> tuple[str, str]:
    """Estime le nombre de pages d'un PDF sans dépendance externe.

    Lit les objets ``/Type /Page`` du fichier brut. Sur un PDF compressé
    (flux d'objets) le compte peut être introuvable : dans ce cas la valeur
    reste vide et doit être relevée manuellement.
    """
    try:
        brut = chemin.read_bytes()
    except OSError:
        return ("", "")
    pages = len(re.findall(rb"/Type\s*/Page[^s]", brut))
    if pages == 0:
        return ("", "pages")
    return (str(pages), "pages")


def mesurer(chemin: Path) -> tuple[str, str]:
    suffixe = chemin.suffix.lower()
    if suffixe == ".pdf":
        return compter_pages_pdf(chemin)
    if suffixe in EXT_TEXTE:
        return compter_lignes(chemin)
    return ("", "")


def lisible(chemin: Path) -> str:
    try:
        with chemin.open("rb") as f:
            f.read(1)
    except OSError as exc:  # pragma: no cover - dépend du système de fichiers
        return f"illisible ({exc.strerror})"
    if chemin.stat().st_size == 0:
        return "vide"
    return "lisible"


def creer_arborescence(racine: Path) -> None:
    for nom in REPERTOIRES:
        (racine / nom).mkdir(parents=True, exist_ok=True)


def proteger(chemin: Path) -> None:
    """Retire les droits d'écriture (protection contre une modification accidentelle)."""
    mode = chemin.stat().st_mode
    chemin.chmod(mode & ~stat.S_IWUSR & ~stat.S_IWGRP & ~stat.S_IWOTH)


def copier_sources(sources: Path, cible: Path) -> list[Path]:
    """Copie les documents reçus dans 00_documents_originaux, sans toucher aux sources."""
    copies: list[Path] = []
    if sources.is_file():
        fichiers = [sources]
        base = sources.parent
    else:
        fichiers = sorted(p for p in sources.rglob("*") if p.is_file())
        base = sources
    for src in fichiers:
        relatif = src.relative_to(base)
        dest = cible / relatif
        dest.parent.mkdir(parents=True, exist_ok=True)
        if dest.exists():
            print(f"  ignoré (déjà présent) : {relatif}")
            copies.append(dest)
            continue
        shutil.copy2(src, dest)
        proteger(dest)
        copies.append(dest)
    return copies


def inventorier(originaux: Path) -> list[dict[str, str]]:
    lignes: list[dict[str, str]] = []
    fichiers = sorted(p for p in originaux.rglob("*") if p.is_file())
    for index, chemin in enumerate(fichiers, start=1):
        st = chemin.stat()
        nb, unite = mesurer(chemin)
        lignes.append(
            {
                "id": f"DOC-{index:03d}",
                "nom_original": chemin.name,
                "chemin_relatif": str(chemin.relative_to(originaux)),
                "type": EXT_INDICES.get(chemin.suffix.lower(), chemin.suffix.lower() or "inconnu"),
                "taille_octets": str(st.st_size),
                "date_modification": dt.datetime.fromtimestamp(st.st_mtime).isoformat(
                    timespec="seconds"
                ),
                "sha256": empreinte(chemin),
                "nb_lignes_ou_pages": nb,
                "unite": unite,
                "statut_lecture": lisible(chemin),
                "periode_couverte": A_COMPLETER,
                "contenu_suppose": A_COMPLETER,
                "qualite": A_COMPLETER,
                "donnees_personnelles": A_COMPLETER,
                "controles_lies": A_COMPLETER,
                "remarques": "",
            }
        )
    return lignes


def ecrire_csv(lignes: list[dict[str, str]], destination: Path) -> None:
    with destination.open("w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=COLONNES, delimiter=";")
        writer.writeheader()
        writer.writerows(lignes)


def ecrire_markdown(lignes: list[dict[str, str]], destination: Path, racine: Path) -> None:
    total = sum(int(l["taille_octets"]) for l in lignes)
    entete = [
        "# Manifeste des documents originaux",
        "",
        f"- Dossier : `{racine}`",
        f"- Généré le : {dt.datetime.now().isoformat(timespec='seconds')}",
        f"- Nombre de fichiers : {len(lignes)}",
        f"- Volume total : {total} octets",
        "",
        "Les colonnes « à compléter » relèvent d'une appréciation et doivent être "
        "renseignées après lecture des documents.",
        "",
        "| ID | Fichier | Type | Taille | Modifié le | Lignes/Pages | Lecture | SHA-256 (12) |",
        "|---|---|---|---|---|---|---|---|",
    ]
    for l in lignes:
        mesure = f"{l['nb_lignes_ou_pages']} {l['unite']}".strip() or "—"
        entete.append(
            f"| {l['id']} | `{l['chemin_relatif']}` | {l['type']} | {l['taille_octets']} | "
            f"{l['date_modification']} | {mesure} | {l['statut_lecture']} | "
            f"`{l['sha256'][:12]}` |"
        )
    entete.append("")
    destination.write_text("\n".join(entete), encoding="utf-8")


def verifier(racine: Path) -> int:
    """Recontrôle les empreintes du manifeste existant. Retourne le nombre d'écarts."""
    manifeste = racine / "01_inventaire_documents" / "manifeste.csv"
    originaux = racine / "00_documents_originaux"
    if not manifeste.exists():
        print(f"Manifeste introuvable : {manifeste}", file=sys.stderr)
        return -1
    ecarts = 0
    connus: set[str] = set()
    with manifeste.open(encoding="utf-8", newline="") as f:
        for ligne in csv.DictReader(f, delimiter=";"):
            chemin = originaux / ligne["chemin_relatif"]
            connus.add(ligne["chemin_relatif"])
            if not chemin.exists():
                print(f"MANQUANT : {ligne['chemin_relatif']}")
                ecarts += 1
                continue
            if empreinte(chemin) != ligne["sha256"]:
                print(f"MODIFIÉ  : {ligne['chemin_relatif']}")
                ecarts += 1
    for chemin in sorted(p for p in originaux.rglob("*") if p.is_file()):
        relatif = str(chemin.relative_to(originaux))
        if relatif not in connus:
            print(f"NOUVEAU  : {relatif}")
            ecarts += 1
    print(f"\nVérification terminée : {ecarts} écart(s).")
    return ecarts


def journal_initial(racine: Path) -> None:
    journal = racine / "11_journal_travaux" / "journal.md"
    if journal.exists():
        return
    journal.write_text(
        "# Journal des travaux\n\n"
        "| Date | Procédure | Fichiers utilisés | Résultat | Points reportés |\n"
        "|---|---|---|---|---|\n"
        f"| {dt.date.today().isoformat()} | Initialisation du dossier et manifeste | "
        "00_documents_originaux/ | Arborescence créée | — |\n",
        encoding="utf-8",
    )


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--racine", required=True, type=Path, help="Dossier de travail à créer")
    parser.add_argument(
        "--sources",
        type=Path,
        help="Fichier ou répertoire des documents reçus, copiés en lecture seule",
    )
    parser.add_argument(
        "--verifier",
        action="store_true",
        help="Recontrôle les empreintes du manifeste existant au lieu de le régénérer",
    )
    args = parser.parse_args(argv)

    racine = args.racine.expanduser().resolve()

    if args.verifier:
        return 0 if verifier(racine) == 0 else 1

    creer_arborescence(racine)
    print(f"Arborescence créée : {racine}")

    if args.sources:
        sources = args.sources.expanduser().resolve()
        if not sources.exists():
            print(f"Source introuvable : {sources}", file=sys.stderr)
            return 2
        if sources == racine or racine in sources.parents:
            print("La source ne peut pas se trouver dans le dossier de travail.", file=sys.stderr)
            return 2
        copies = copier_sources(sources, racine / "00_documents_originaux")
        print(f"{len(copies)} fichier(s) copié(s) en lecture seule.")

    lignes = inventorier(racine / "00_documents_originaux")
    inventaire = racine / "01_inventaire_documents"
    ecrire_csv(lignes, inventaire / "manifeste.csv")
    ecrire_markdown(lignes, inventaire / "manifeste.md", racine)
    journal_initial(racine)

    print(f"Manifeste : {inventaire / 'manifeste.csv'} ({len(lignes)} fichier(s))")
    if not lignes:
        print("Aucun document dans 00_documents_originaux/ : déposer les pièces puis relancer.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
