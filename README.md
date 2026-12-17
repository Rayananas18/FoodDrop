# Food Drop V1.9.2 — Custom Music Update

## Installation
1. Conserver une copie du ZIP V1.9.1.
2. Décompresser `FoodDrop_Mobile_v1_9_2.zip` et remplacer les 7 fichiers à la racine du dépôt GitHub Pages (`index.html`, `manifest.webmanifest`, `sw.js`, les deux icônes, `.nojekyll` et `README.md`). Ne pas importer le dossier parent.
3. Aucun changement PlayFab ni nouveau CloudScript n'est nécessaire : le protocole des duels et les données de compte restent inchangés. Les réglages et musiques personnelles sont locaux à chaque navigateur/appareil.
4. Ouvrir le site en ligne une fois pour actualiser le cache `fooddrop-mobile-v1-9-2`. Ne pas effacer les données du site : cela supprimerait aussi les musiques importées stockées localement.

## Musique personnalisée
- Nouvel onglet **MUSIQUE / MUSIC** dans SETTINGS, séparé des réglages généraux.
- Import multiple depuis les fichiers de l'appareil. Le sélecteur accepte les fichiers audio ; la lecture dépend des formats réellement décodables par le navigateur (par exemple MP3, WAV, OGG et certains fichiers M4A/AAC/FLAC).
- Les fichiers importés sont conservés dans IndexedDB du navigateur. Ils ne sont ni téléversés sur GitHub/PlayFab ni synchronisés avec les autres appareils/comptes. Effacer les données du site ou changer de navigateur/appareil peut les faire perdre ; il faudra les réimporter.
- Sélection d'une musique, aperçu/arrêt, suppression, volume dédié. Le bouton ♪ du jeu passe à la piste suivante parmi les trois musiques originales et les pistes importées. La piste sélectionnée est conservée dans les réglages locaux.
- Les bruitages gardent leur volume indépendant. Les anciens réglages de volume, langue et commandes mobiles sont conservés.

## Vérifications
Syntaxe JavaScript validée avec Node et scénario Chromium local : ouverture des réglages, navigation entre onglets, import WAV/MP3 de test, lecture, sélection, stockage IndexedDB, rechargement, suppression, volume et conservation de l'ancien réglage. Le scénario Chromium utilise un stockage IndexedDB simulé pour tester les opérations de bibliothèque ; le stockage natif d’un vrai domaine, PlayFab réel, navigateur mobile et GitHub Pages en production restent à vérifier. Aucun déploiement réel effectué ici.

---

## Historique de la V1.8.1 et versions antérieures

# Food Drop Mobile v1.6 — Quality of Life Update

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

## V1.6 — Friends & Versus

IMPORTANT : les fonctionnalités sociales exigent le fichier séparé `FoodDrop_CloudScript_v1_6.js`, à déployer dans PlayFab Game Manager > titre 1DA51F > Automation > CloudScript > Upload New Revision > Deploy Revision to Live. Ne pas mettre ce script serveur dans le ZIP web ni le dépôt public. Si un script personnalisé existe déjà, conserver ses handlers et fusionner les nouveaux avant déploiement. Aucun secret à saisir dans le jeu. Conserver les règles de sécurité du titre ; ne pas activer les API serveur côté client.

Mettre ensuite les 7 fichiers du ZIP web à la racine de GitHub Pages. Cache : fooddrop-mobile-v1-6. Conserver les données locales et la clé de sauvegarde privée fooddrop_save_v1 (schéma 2). Les comptes existants fonctionnent ; les anciennes listes d'amis unilatérales ne sont pas migrées automatiquement, il faut refaire une demande et l'accepter. Les victoires bot V1.4–1.5 sont conservées et débloquent rétroactivement les nouveaux cosmétiques correspondants. Les victoires ami commencent à zéro. Les paramètres V1.5 sont conservés.

- AMIS : ajout par pseudo exact, demandes reçues dans un encadré, niveau déclaré par l'expéditeur, accepter/refuser. Refuser bloque les nouvelles demandes de cette personne jusqu'au déblocage. Annulation des demandes, suppression et blocage possibles. Pas de chat ni de recherche publique.
- 1V1 : deux comptes distincts et amis confirmés, chacun ouvre le menu 1V1. Inviter, accepter, compte à rebours, mêmes séquences de nourriture (graine et simulation à 60 Hz), trois vies, mini-POV adverse via snapshots toutes les ~1,4 s (plus lent selon réseau), maximum 90 s ; si tous deux survivent, comparer les vies puis le score. Abandon ou perte de connexion : duel interrompu sans récompense. Les résultats sont expérimentaux, déclarés par les clients, non classés, pas anti-triche. Un duel abandonné peut rester réservé jusqu'à expiration (environ deux minutes). Ne pas utiliser pour une compétition publique.
- PROGRESSION : parcours XP avec icônes pixel art, barres et parcours victoires distincts. 3/5/15/25 victoires bot ou ami : 2 skins joueur et 2 styles alimentaires par parcours. Les apparences Versus ne s'achètent pas.
- Le stockage social côté serveur est séparé des sauvegardes de jeu. Ce prototype vise de petits tests familiaux ; les écritures concurrentes ne sont pas transactionnelles. Les appels CloudScript et lectures/écritures consomment les quotas PlayFab : surveiller la consommation, ne pas ouvrir au public sans revoir l'architecture, les limites, la modération et les règles de confidentialité avec un adulte responsable.

Tests : syntaxe JS, Chromium avec contenu injecté et stockage/API simulés (menus FR/EN, parcours, boutique, bot, demandes, démarrage et fin de duel) ; CloudScript exécuté dans un environnement Node simulant les API serveur (acceptation/refus/blocage, invitations réservées aux amis mutuels, synchronisation, victoire/défaite). Aucun déploiement PlayFab ni test réseau réel ou téléphone effectué. Vérifier les API et la latence avec deux comptes de test après activation.

## V1.7 — Cosmetics & Smooth Versus

- 18 skins personnage et 17 styles de nourriture, tous classés en cinq raretés : Commun (gris), Atypique (vert), Rare (bleu), Épique (violet), Légendaire (doré).
- Détails pixel art propres aux cosmétiques, visibles en boutique, progression et partie. Les fruits/légumes obstacles restent classiques pour préserver leur lisibilité. Traînées du personnage lors des déplacements, plus riches aux raretés supérieures.
- Récompenses XP exclusives non achetables : Scout XP (5), Garden XP (7), Ocean XP (10), Knight XP (12), Cosmic XP (15), Arcane XP (18), Phoenix XP (20), Solar XP (25). Les récompenses en pièces sont inchangées. Les paliers déjà atteints débloquent les nouveaux cosmétiques sans attribuer une deuxième fois les pièces ; les anciens cosmétiques sont conservés.
- Menu principal et collection relookés. Réglages et sauvegardes précédents conservés.
- POV ami lissée côté client par interpolation des positions et animation des aliments à partir des états reçus. Affichage volontairement différé d'environ 2,1 secondes ; la latence réseau et les trous de données peuvent encore provoquer des à-coups. Les scores/vies et résultats restent issus des états reçus. Fréquence réseau inchangée (~1,4 s entre débuts des requêtes, sous réserve de leur durée). Aucun changement au CloudScript V1.6.
- Installation : remplacer les sept fichiers à la racine GitHub Pages. Cache `fooddrop-mobile-v1-7`. Ne pas effacer les données du navigateur. Les deux joueurs doivent idéalement utiliser la V1.7.
- Tests : syntaxe Node, Chromium avec HTML chargé localement (navigation réseau bloquée dans l'environnement), menus FR/EN, catalogue, verrouillage XP, migration simulée, solo, bot et interpolation de deux états simulés. Pas de test de stockage persistant, de PlayFab réel ni de téléphone dans cet environnement.

## V1.8 — Trails, Backgrounds & Solo Bonus

- Traînées indépendantes des skins : aucune par défaut, 7 effets à acheter ou débloquer (XP, bot, ami). Le trait fonctionnel du dash reste visible.
- 9 décors (dont le classique), accessibles par achat, XP ou victoires. Le décor sélectionné s'applique localement aux terrains affichés ; les nouvelles traînées/décors ne sont pas transmis au serveur. L'ancien CloudScript V1.6 reste compatible.
- Bonus 500 pièces : 4 vies pendant les trois prochaines parties solo. Consommation d'une charge au démarrage, même en cas d'abandon ; reprendre après pause ne consomme pas de charge. Aucun effet en Versus. Achat non cumulable tant qu'une charge reste.
- Parcours XP prolongé au niveau 100, sans modifier le calcul des niveaux. Six nouveaux cosmétiques XP exclusifs, quatre nouveaux paliers de traînées/décors XP, pièces. Rétroactivité des récompenses déjà atteintes. Nouveaux paliers bot/ami à 35 et 50 victoires.
- Sprites mis en cache à leur résolution pixel native, agrandis sans lissage et positionnés sur des coordonnées entières. Les pixels opaques restent opaques ; les parties vides sont transparentes.
- Nouveaux champs de profil conservés par la sauvegarde cloud manuelle existante ; aucun nouveau CloudScript. Éviter de sauvegarder depuis une ancienne version qui ne connaît pas les nouveaux champs.
- Tests : Chromium avec HTML chargé directement et stockage simulé : menus, achat/équipement, migration niveau 40, paliers, bonus 3 parties (solo, pause, bot/ami), sérialisation cloud, pixels opaques pour les skins et burgers. PlayFab réel et rendu sur téléphone non vérifiés.
- Installation : remplacer les sept fichiers du ZIP à la racine du dépôt. Cache `fooddrop-mobile-v1-8`.


## V1.8.1 — Correctif duels privés

- Déployer d’abord `FoodDrop_CloudScript_v1_8_1.js` dans Live Ops > Cloud Script > Revisions (Legacy) > Upload new revision > Save and deploy. Remplace le script V1.6, conserve les mêmes clés et fonctions. Ne pas publier le script serveur dans GitHub.
- Mettre ensuite à jour les sept fichiers web sur tous les appareils. Le cache devient `fooddrop-mobile-v1-8-1`.
- La POV demande un état toutes les 500 ms au plus (une requête en vol), avec une écriture serveur espacée de 400 ms minimum hors fin de partie. Lissage avec un retard cible de 750 ms et prédiction limitée à 550 ms. La latence réelle dépend de PlayFab et du réseau. Ce réglage augmente les appels réseau par rapport à V1.8.
- Dès que le serveur confirme la victoire, le survivant poursuit localement jusqu’à perdre sa dernière vie. Une victoire, le bonus de 50 XP, les pièces et l’XP du score final sont attribués une seule fois à la fin. L’adversaire éliminé peut sortir du duel.
- Suppression de la limite de 90 s ; protection serveur de 30 minutes pour un duel non résolu. Après confirmation de victoire, aucune limite de durée ni interrogation du serveur pendant la continuation. Une élimination quasi simultanée (moins de 0,12 s) reste une égalité selon le serveur. Solo et bot inchangés.
- Prototype privé, sans anti-triche. Surveiller les quotas, tester sur deux appareils avec la nouvelle révision.


## V1.9.1 — Power Rewards & Profile Polish

Quatre cosmétiques exclusifs supplémentaires pour les succès existants de collecte des power-ups : Power Pulse (1, traînée commune), Volt Bites (25, nourriture atypique), Surge Runner (100, personnage rare), Thunder Realm (250, décor légendaire). La bannière Power Storm et toutes les récompenses existantes sont conservées. Les succès déjà acquis débloquent les nouveaux cosmétiques au chargement, sans réattribuer leurs pièces ou XP. Les compteurs existants restent inchangés. Les récompenses sont visibles dans les succès (aperçus) et la boutique (condition de déblocage). Les succès mis en avant sur les profils locaux et amis sont encadrés selon leur rareté.

Déploiement : remplacer les sept fichiers GitHub. Le protocole et le CloudScript V1.9 ne changent pas. Les anciens clients peuvent afficher un cosmétique inconnu sous son apparence classique : mettre à jour les appareils avant de tester. Sauvegarder la progression puis éviter les sauvegardes depuis une version ancienne.
