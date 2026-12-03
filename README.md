# Food Drop Mobile v1.5 — Quality of Life Update

## Nouveautés
- COMPTE : option Rester connecté au login. Le jeton de session PlayFab est enregistré localement uniquement si cette option est cochée. Aucun mot de passe enregistré par le jeu. Déconnexion et expiration effacent le jeton. La connexion reste soumise à la durée de validité PlayFab ; ne pas activer sur un appareil partagé. Un jeton enregistré donne accès au compte tant qu’il est valide. Le backend réel doit être testé.
- 1V1 BOT : mini-terrain au-dessus du terrain joueur. Le bot a sa propre position, ses aliments, ses collisions, ses vies et son score. Même succession d’aliments ; 3 difficultés de déplacement/réaction. Le dernier survivant gagne, égalité si les deux perdent leur dernière vie au même tick. Rejouer conserve le mode et la difficulté.
- PROGRESSION : niveau actuel, barre XP, prochain palier, liste des récompenses et statut obtenu / à débloquer. Barème V1.4 conservé.
- SETTINGS : français/anglais, deux volumes indépendants 0–100 %, test audio, éditeur des trois commandes mobiles. Glisser la touche, choisir la taille entre 44 et 150 px, réinitialiser, terminer. Dispositions distinctes par orientation, sauvegardées localement. Les réglages ne sont pas synchronisés dans le cloud.
- Les skins de nourriture affectent uniquement les aliments bonus pour garder les obstacles reconnaissables. Correction de la fin de partie et de l’affichage du menu après un duel.

## Limites
Le duel entre amis en temps réel n’est pas implémenté ; la liste d’amis PlayFab reste disponible. Aucune promesse de matchmaking. Le stockage local et le cloud client ne constituent pas un système anti-triche. Pas de messagerie. Les comptes sans e-mail n’ont pas de récupération automatique du mot de passe.

## Mise à jour
Remplacer les sept fichiers à la racine du dépôt GitHub Pages : index.html, manifest.webmanifest, sw.js, icon-192.png, icon-512.png, .nojekyll, README.md. Ne pas importer le dossier parent. Le cache est fooddrop-mobile-v1-5. Rafraîchir en ligne ou fermer/rouvrir l’application. Ne pas effacer les données du site : la progression V1.3/V1.4 utilise les mêmes clés locales et la clé cloud privée fooddrop_save_v1. SAVE/LOAD restent manuels ; LOAD conserve une copie de secours locale avant remplacement.

## Tests
Syntaxe JavaScript validée avec Node. Scénario Chromium : menus, langue, volumes, taille et déplacement des commandes, POV du bot, session mémorisée, restauration et déconnexion, chargement d’une sauvegarde simulée. Les tests ont utilisé une page injectée et un stockage/API simulés, pas les vrais comptes ni le service worker ; la navigation réseau du navigateur de test était bloquée. Test sur téléphone et PlayFab réel à faire après publication.
