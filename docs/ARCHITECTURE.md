# Architecture
![Chemin de la requête](diagrams/architecture.png)

Le navigateur envoie un choix de requête, le budget et éventuellement un jeton d’opérateur. Le serveur valide les entrées. Le client officiel utilise un DocumentStore par processus et une session par opération. Le serveur RavenDB valide les changements, les écrit via Voron puis met les index à jour. La route publique renvoie uniquement les champs du catalogue.

Les documents de seed utilisent des identifiants stables avec vérification à la création. Les documents manipulés depuis l’atelier sont limités au préfixe lab-manual/. Le script transactionnel utilise des identifiants distincts à chaque exécution. La route opérateur vérifie le jeton côté serveur. Un conflit de version dans l’atelier retourne HTTP 409.

La route publique interroge la base à chaque exécution. Le volet des résultats enregistrés embarque le fichier vérifié docs/resultats.json et reste consultable si le Cloud est indisponible.
