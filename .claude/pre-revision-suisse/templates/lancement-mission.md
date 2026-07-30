# Message de lancement d'une mission

Copier-coller en adaptant les crochets, après avoir déposé les documents dans le répertoire des
documents originaux.

```
Analyse le dossier comptable placé dans le répertoire des documents originaux.

Entreprise: [raison sociale]
Forme juridique: [SA / Sàrl / entreprise individuelle / autre]
Siège et canton: [lieu]
Exercice: [dates]
Référentiel: [CO / Swiss GAAP RPC / autre / inconnu]
Statut TVA: [assujettie / non assujettie / inconnu]
Méthode TVA: [effective / TDFN / inconnue]
Nombre approximatif d'employés: [nombre]
Type de révision connu: [ordinaire / restreinte / opting-out / inconnu]
Logiciel comptable: [nom]
Devise: [CHF / autre]
Points particuliers connus: [description]

Chemin des documents: [chemin]

Commence par:
1. inventorier les fichiers sans modifier les originaux;
2. contrôler la qualité et l'intégrité des données;
3. reconstituer la balance depuis le grand-livre;
4. rapprocher le grand-livre, la balance et les comptes annuels;
5. établir la liste des documents manquants;
6. identifier les cinq risques prioritaires;
7. proposer le programme de pré-révision;
8. signaler immédiatement tout constat critique.

Poursuis les contrôles réalisables même si certaines informations manquent.
Documente toutes les hypothèses et limitations.
```

## Préparation recommandée

1. Travailler dans un projet isolé, sur des copies locales.
2. Fournir d'abord des données anonymisées ou pseudonymisées lorsque c'est possible.
3. Situer l'outillage selon le mode d'installation :

   ```bash
   OUTILS=./.claude/pre-revision-suisse      # installation par projet
   OUTILS=~/.claude/pre-revision-suisse      # installation globale
   ```

4. Initialiser le dossier :

   ```bash
   python3 "$OUTILS/scripts/init_dossier.py" \
     --racine ./audit_pme --sources <répertoire des documents reçus>
   ```

5. Vérifier l'intégrité à tout moment :

   ```bash
   python3 "$OUTILS/scripts/init_dossier.py" --racine ./audit_pme --verifier
   ```

6. Adapter les modules à la branche (construction, restauration, immobilier, commerce, cabinet de
   services, informatique) en précisant les particularités dans « Points particuliers connus ».
