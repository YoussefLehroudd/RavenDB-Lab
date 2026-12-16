# État du laboratoire
Le serveur local 7.2.11, le client Node.js, les quatre produits, les requêtes paramétrées, les index, les transactions et le contrôle de concurrence ont été exercés. La page publique, la lecture filtrée, le seed et le transfert ont également répondu en production depuis Vercel avec RavenDB Cloud.

Réplication native vérifiée dans RavenDBLab entre A et B. La révision 1 écrite sur A a été lue sur B et la révision 2 écrite sur B a été lue sur A. Voir docs/replication-native.json et les captures 05.

Tests locaux réussis : installation npm, ESLint, compilation TypeScript stricte, build Next.js, trois tests Node, six cas Vitest, création des index Map et Map-Reduce, vérification après redémarrage, scénario Playwright (CRUD, transfert, requête, affichage mobile, refus 401 et 400). Les quatre captures de docs/screenshots proviennent de ce parcours. La valeur du stock par catégorie est de 940 MAD en Papeterie et 1 440 MAD en Bureau.

La production a retourné la version serveur 7.2.11 dans les statistiques de RavenDB Cloud. Le certificat client est configuré dans l’environnement de production Vercel. Les variables privées sont exclues du dépôt.

L’atelier en production a réussi le cycle création, lecture, modification et suppression d’un produit de contrôle. Une tentative de modification avec le vecteur périmé a donné HTTP 409. Le second parcours Playwright a aussi exercé l’explorateur paginé et le tableau des collections. Le partitionnement applicatif a réparti quatre commandes entre deux serveurs indépendants, avec une lecture de contrôle sur chaque serveur (docs/partitionnement.json).

