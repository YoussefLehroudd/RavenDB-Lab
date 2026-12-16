# Réplication entre deux membres
Résultat final : réplication vérifiée entre A et B avec deux processus RavenDB 7.2.11. Les instructions Docker ci-dessous décrivent une installation alternative. Une licence autorisant deux membres est requise pour l’étape de jonction. L’essai local du 14 décembre a obtenu HTTP 402, LicenseLimitException, avec License=None. Le serveur A a ensuite créé la base avec un facteur de réplication de 1.
1. Lancer docker compose -f scripts/compose.yaml up -d. Ouvrir Studio sur localhost:8080. Installer une licence adaptée dans le cluster de TP.
2. Dans la gestion du cluster sur A, utiliser les noms internes accessibles depuis les deux services (raven-a et raven-b) pour les URL annoncées. Ajouter http://raven-b:8080 en tant que membre. Contrôler la topologie.
3. Créer une nouvelle base ReplicationTP avec deux copies. Vérifier que A et B sont membres de cette base.
4. Sur A créer lab-replication/1 contenant {"marqueur":"G6-premier-essai"}. Sur B (localhost:8082), ouvrir le même document par ID et comparer le contenu et le vecteur de changement.
5. Modifier le marqueur sur A, puis observer sa convergence sur B. Relever les deux lectures et l’heure côté client. Deux nœuds ne permettent pas de conserver une majorité si l’un s’arrête.

## Licence officielle pour le laboratoire du Groupe 6

L’édition sans clé limite le cluster à un nœud. Le laboratoire peut utiliser une licence Developer gratuite (développement, jusqu’à trois nœuds, renouvellement semestriel) ou Community gratuite (jusqu’à trois nœuds et trois cœurs au total). La licence Developer est adaptée à l’expérience locale hors production.

1. Ouvrir https://ravendb.net/license/request/dev et renseigner ses propres coordonnées et l’établissement. Accepter personnellement les conditions et effectuer la vérification demandée. Si l’assistant d’installation est utilisé, confirmer l’adresse électronique avec le code reçu.
2. Conserver le JSON de licence reçu dans un dossier privé hors du dépôt. Le certificat client du Cloud est un justificatif d’accès à la base distante. Le serveur local attend une clé de licence émise par RavenDB.
3. Depuis la racine du projet, installer les dépendances avec npm ci. Le lanceur Python démarre deux processus Raven.Server sur la boucle locale et utilise des répertoires de données temporaires. L’expérience se termine par l’arrêt de ces processus.
4. Sous Linux, adapter les deux chemins privés et choisir un nouveau fichier de sortie.

```sh
python3 scripts/local-lab.py /chemin/RavenDB/Server/Raven.Server \
  --license-path /dossier-prive/license.json \
  --evidence /dossier-resultats/replication-native.json
```

Le test attend A et B dans les membres de la base. Il écrit un marqueur aléatoire sur A et le relit directement sur B, puis modifie le même document sur B et le relit directement sur A. Il compare identifiant, marqueur, révision et vecteur de changement. Le JSON de preuve est créé à l’issue des deux comparaisons réussies. Pour une capture en complément, conserver la sortie du terminal affichant les deux observations. Pour une capture Studio, utiliser un laboratoire persistant et afficher la topologie de la base puis le document sur chaque nœud.

Sources officielles :
- Mode sans clé et vérification d’adresse : https://docs.ravendb.net/7.2/start/installation/setup-wizard/provide-license-key
- Licence Developer : https://ravendb.net/license/request/dev
- Licence Community : https://ravendb.net/license/request/community
- Activation via RavenDB Studio, About → Register license : https://docs.ravendb.net/7.2/licensing/activate-license

Réplication native vérifiée dans RavenDBLab entre A et B. La révision 1 écrite sur A a été lue sur B et la révision 2 écrite sur B a été lue sur A. Voir docs/replication-native.json et les captures 05.
