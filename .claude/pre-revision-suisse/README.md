# Agent suisse de pré-révision comptable — mode d'emploi

Outillage de l'agent `reviseur-suisse-pre-revision`
(défini dans `.claude/agents/reviseur-suisse-pre-revision.md`).

## Ce que fait l'agent

Revue comptable approfondie et pré-révision assistée d'un dossier de PME suisse : inventaire et
contrôle d'intégrité des documents, réconciliation grand-livre → balance → comptes annuels,
analyse du journal, contrôles par cycle, réconciliation annuelle des salaires, concordance
annuelle TVA, passage au bénéfice imposable, parties liées, perte de capital et continuité,
constats classés, écritures correctives **proposées** et rapport structuré.

## Ce qu'il ne fait pas

Ce n'est **pas** un organe de révision agréé. Il n'émet pas d'opinion d'audit, ne signe aucun
rapport destiné au registre du commerce, ne dépose aucun décompte rectificatif et ne passe aucune
écriture dans un logiciel comptable. Un contrôle restreint ou ordinaire ne peut être signé que par
un réviseur ou expert-réviseur agréé, dont l'indépendance est assurée en fait et en apparence.

## Installation

L'agent (`agents/reviseur-suisse-pre-revision.md`) et son outillage (`pre-revision-suisse/`) se
placent ensemble, dans l'un des deux emplacements :

| Mode | Emplacement | Quand le choisir |
|---|---|---|
| Globale | `~/.claude/` | plusieurs dossiers clients, un répertoire de travail par mission — cas usuel en fiduciaire |
| Par projet | `<projet>/.claude/` | dossier unique, ou version de l'agent adaptée à un client |

L'agent résout lui-même son outillage : il retient le premier emplacement existant entre
`./.claude/pre-revision-suisse` et `~/.claude/pre-revision-suisse`. Les deux modes fonctionnent
sans modification, le mode projet primant lorsque les deux sont présents.

Pour les commandes ci-dessous :

```bash
OUTILS=~/.claude/pre-revision-suisse      # ou ./.claude/pre-revision-suisse
```

## Utilisation

```
> Utilise l'agent reviseur-suisse-pre-revision pour analyser le dossier dans ./audit_pme
```

Message de lancement complet : `templates/lancement-mission.md`.

## Préparer le dossier

```bash
python3 "$OUTILS/scripts/init_dossier.py" \
  --racine ./audit_pme --sources <répertoire des documents reçus>
```

Crée l'arborescence `00_documents_originaux` … `11_journal_travaux`, copie les pièces en lecture
seule et génère `01_inventaire_documents/manifeste.csv` + `.md` (SHA-256, taille, date, lignes ou
pages, statut de lecture). Les colonnes d'appréciation (période couverte, contenu supposé, qualité,
données personnelles, contrôles liés) sont complétées par l'agent après lecture.

Recontrôle d'intégrité à tout moment — signale les fichiers modifiés, manquants ou ajoutés :

```bash
python3 "$OUTILS/scripts/init_dossier.py" --racine ./audit_pme --verifier
```

## Contenu

```
pre-revision-suisse/
├── README.md
├── scripts/
│   └── init_dossier.py                     arborescence, copie protégée, manifeste, vérification
├── templates/
│   ├── lancement-mission.md                message de démarrage type
│   ├── matrice-reconciliation.csv          18 réconciliations obligatoires (§ 25.2)
│   ├── registre-constats.csv               constats FIN/TVA/PAY/TAX/CTL/LEG/FRA (§ 21)
│   ├── journal-ecritures-proposees.csv     écritures proposées, jamais passées (§ 22)
│   ├── points-ouverts.csv                  questions, responsables, priorités (§ 25.5)
│   ├── concordance-tva.md                  concordance annuelle CA + impôt préalable (§ 15)
│   ├── reconciliation-salaires.md          brut → net → AVS/LPP/LAA/IS → paiements (§ 14)
│   └── rapport-final.md                    rapport en 28 chapitres (§ 25.6)
└── references/
    ├── sources-officielles.md              où vérifier chaque règle, format de citation
    ├── checklist-documents.md              documents à demander, par cycle
    └── materialite.md                      bases, niveaux, matérialité par nature
```

Les fichiers CSV utilisent le point-virgule comme séparateur (ouverture directe dans Excel en
configuration suisse) et contiennent une ligne d'exemple indiquant les valeurs attendues, à supprimer lors
de l'utilisation.

## Protection des données

Traitement local ; originaux en lecture seule et jamais modifiés ; employés pseudonymisés dans les
rapports ; numéros AVS jamais reproduits en entier ; IBAN, adresses privées et données de santé
masqués ; aucune donnée du client transmise à une recherche web — celle-ci sert uniquement à
vérifier des règles, taux et seuils par des requêtes génériques ; tout transfert hors de
l'environnement contrôlé nécessite une validation explicite.
