# Revue du 15 décembre 2026
Base examinée : branche publique main au commit 4d9a302914289d73cfaaa176754cea8ec6bfd5aa. La révision de remise est fournie en archive. Les opérations de cette revue sur la production ont été des lectures.

## Vérifications
- Auteur indiqué sur les livrables : Youssef Lehroud, Groupe 6.
Réplication native vérifiée dans RavenDBLab entre A et B. La révision 1 écrite sur A a été lue sur B et la révision 2 écrite sur B a été lue sur A. Voir docs/replication-native.json et les captures 05.
- Revue des six PDF d’origine (40 pages, présentation comprise), des quatre captures et de la lisibilité des versions exportées. Le rapport compte huit pages, le compte rendu quatre et la présentation seize diapositives.
- Huit références de SOURCES.md et la page publique GitHub ont répondu HTTP 200. La page Vercel et l’API RQL ont répondu HTTP 200. La requête à 100 MAD a retourné deux produits.
- La branche main était la seule référence publique annoncée. Les cinq commits accessibles et 89 blobs distincts ont été examinés, y compris le contenu des archives Office, pour rechercher les secrets connus du projet, les extensions sensibles, les clés privées PEM et des motifs de jetons GitHub. Aucun élément correspondant n’a été trouvé. Les captures ont aussi été contrôlées visuellement. Cette recherche ciblée ne couvre pas les forks, les journaux externes ni toutes les formes possibles de secrets.
- Le contrôle npm audit --omit=dev du verrou public a signalé PostCSS (élevé) et Next.js par dépendance transitive (modéré). La révision de remise impose PostCSS 8.5.35. Le nouvel audit des dépendances de production signale zéro alerte. Tests Node/Vitest, lint, build Next.js et TypeScript réussis pour cette révision. Le correctif de dépendance est livré dans l’archive ; la révision est destinée au projet Vercel existant.
- Essai en boucle locale du lanceur en mode preuve, sans licence : HTTP 402 à l’étape de jonction et absence de fichier de preuve. Le scénario de secours demeure disponible. Les licences nominatives doivent être conservées en dehors du dossier rendu.

## Pour la soutenance
Consulter livrables/Annexe_Verification_Groupe_6.pdf en complément du compte rendu. La procédure officielle et les critères d’acceptation de la réplication sont dans Replication.md.

