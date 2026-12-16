# Matrice de conformité — Groupe 6
|N°|Rubrique imposée|Élément livré et preuve|
|---|---|---|
|1|Architecture globale|Diagramme original docs/diagrams/architecture.png, chemin de lecture et d’écriture, rapport §1|
|2|Type de donnée manipulée|Produit JSON, commande imbriquée, documents et métadonnées, rapport §2|
|3|Mode de distribution|Réplication, shards, topologies et Raft, rapport §3, docs/Replication.md|
|4|Cohérence|Transactions locales et cluster, CAP selon opération, conflit observé, rapport §4|
|5|Langage de développement|C#, .NET et clients, exemple Node.js, rapport §5|
|6|Protocole|HTTP/JSON, TLS, RQL, TCP interne, exemples de routes, rapport §6|
|7|Licence, date|AGPLv3, commerciale, MIT client, origines et version stable vérifiée, rapport §7|
|8|Points forts|Avantages et limites liés au catalogue et au stock, rapport §8|
|9|À choisir pour|Cas commercial fictif et retour public de Rakuten Kobo, rapport §9|
|10|Simulation|Installation, seed, RQL, index et ACID exécutés. Distribution applicative vérifiée sur deux serveurs (docs/partitionnement.json). Réplication native vérifiée A vers B et B vers A, preuves JSON et captures jointes.|

## Révision du 15 décembre 2026
Réplication native vérifiée dans RavenDBLab entre A et B. La révision 1 écrite sur A a été lue sur B et la révision 2 écrite sur B a été lue sur A. Voir docs/replication-native.json et les captures 05.

