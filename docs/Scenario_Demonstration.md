# Démonstration en cinq minutes
1. Ouvrir https://ravendb-lab-yhrd.vercel.app. Expliquer que les quatre produits sont fictifs et que le moteur est réel.
2. Dans Console RQL, choisir Produits sous un budget. Exécuter avec 100 MAD, puis 40 MAD. Deux lignes, puis le carnet seul. Montrer le paramètre et le résultat JSON.
3. Choisir Nombre par catégorie. Relever Bureau = 2 et Papeterie = 2. Expliquer le regroupement et l’auto-index.
4. Dans Atelier, saisir le jeton opérateur privé, choisir Statistiques puis Tester le transfert ACID. Lire avant, après validation, après conflit. Relier le total 10 à l’invariant métier.
5. Créer un document avec un nouvel identifiant, le lire, modifier le stock puis relire et supprimer. Une lecture conserve le vecteur de changement nécessaire à la modification.
6. Ouvrir docs/partitionnement.json. Les commandes 100 et 102 sont sur A, 101 et 103 sur B. Une lecture sur le serveur opposé retourne null. Montrer le schéma de réplication et le refus HTTP 402 rencontré dans le laboratoire local. Le script scripts/simulation-distribution.mjs illustre la propagation différée.
7. Si Internet est indisponible, lancer le projet et RavenDB localement, ou ouvrir le compte rendu PDF et ses captures. Les fichiers docs/resultats.json et docs/index-statique.json conservent les sorties des essais.
