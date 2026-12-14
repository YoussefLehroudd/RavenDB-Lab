# Réplication entre deux membres
Les deux conteneurs sont des serveurs indépendants au démarrage. Une licence autorisant deux membres est requise pour l’étape de jonction. L’essai local du 14 décembre a obtenu HTTP 402, LicenseLimitException, avec License=None. Le serveur A a ensuite créé la base avec un facteur de réplication de 1.
1. Lancer docker compose -f scripts/compose.yaml up -d. Ouvrir Studio sur localhost:8080. Installer une licence adaptée dans le cluster de TP.
2. Dans la gestion du cluster sur A, utiliser les noms internes accessibles depuis les deux services (raven-a et raven-b) pour les URL annoncées. Ajouter http://raven-b:8080 en tant que membre. Contrôler la topologie.
3. Créer une nouvelle base ReplicationTP avec deux copies. Vérifier que A et B sont membres de cette base.
4. Sur A créer lab-replication/1 contenant {"marqueur":"G6-premier-essai"}. Sur B (localhost:8082), ouvrir le même document par ID et comparer le contenu et le vecteur de changement.
5. Modifier le marqueur sur A, puis observer sa convergence sur B. Relever les deux lectures et l’heure côté client. Deux nœuds ne permettent pas de conserver une majorité si l’un s’arrête.
