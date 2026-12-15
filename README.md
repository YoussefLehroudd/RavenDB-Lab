# RavenDB Lab
Projet du Groupe 6 de Génie informatique de l’Université Internationale de Laâyoune. Meryem Laaroussi et Youssef Lehroud étudient le passage d’un document JSON à un transfert de stock atomique.

## Démarrer
1. Installer Node 22 ou ultérieur et RavenDB 7.2.11. Lancer le serveur en local, lié à la boucle locale. Créer RavenDBLab dans Studio.
2. Copier .env.example vers .env.local et ajuster l’URL. Pour le Cloud, utiliser HTTPS et le PFX encodé en base64 dans les variables serveur.
3. Exécuter npm ci puis node --env-file=.env.local scripts/seed.mjs. La réexécution conserve les produits existants.
4. Exécuter npm run dev et ouvrir http://localhost:3000. Dans la console, choisir un mode puis Exécuter sur RavenDB.
5. Pour reproduire les vérifications, utiliser une base de TP dédiée puis lancer node --env-file=.env.local scripts/verify.mjs. Les deux documents de transfert ont des identifiants aléatoires et sont supprimés en fin de test.

## Production
Les lectures publiques sont limitées à trois requêtes paramétrées sur LabProducts et vingt projections. Le certificat reste dans la fonction Node. Le POST /api/operator exige un jeton Bearer LAB_OPERATOR_TOKEN pour les modes seed, stats et transaction. Les secrets ne doivent jamais être préfixés NEXT_PUBLIC_. Les preuves locales restent consultables hors connexion au serveur Cloud.

## Vérifications
npm test, npm run build puis npm run check. Les sorties locales réelles se trouvent dans docs/resultats.json. Les résultats enregistrés et les lectures en direct ont des commandes distinctes dans l’interface.

## Atelier et soutenance
Ouvrir /atelier pour utiliser le jeton LAB_OPERATOR_TOKEN du projet Vercel. Les documents manuels utilisent un préfixe isolé. Lire un document avant de le modifier ou le supprimer. La console publique reste accessible sans compte.
- Lanceur local reproductible : python scripts/local-lab.py /chemin/RavenDB/Server/Raven.Server
- Index statiques : node --env-file=.env.local scripts/indexes.mjs
- Modèle de propagation : node scripts/simulation-distribution.mjs
- Vérification du navigateur : installer Python Playwright et Chromium, démarrer l’application avec la base de démonstration et le jeton, puis exécuter python tests/browser.py avec le même LAB_OPERATOR_TOKEN. CHROME_EXECUTABLE peut désigner un Chromium déjà installé.
- Ouvrir docs/REQUIREMENTS.md pour la correspondance avec le plan du professeur. Consulter docs/Scenario_Demonstration.md pour l’ordre de passage et livrables/ pour les documents français.
