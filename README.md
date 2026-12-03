# Food Drop Mobile v1.1

Port web du projet C# Food Drop v1.1.1 : HTML, CSS, JavaScript et Canvas 2D. Les sprites et les huit sons du projet original sont intégrés dans index.html (audio compressé MP3). Aucun serveur de jeu, compte, installation de bibliothèque ou compilation nécessaire. La version C# reste indépendante.

## Tester sur ordinateur
Décompresser puis ouvrir index.html avec Chrome, Firefox ou Edge. Cliquer sur JOUER pour activer l'audio. Les flèches et Maj + flèche fonctionnent également. M change la musique, V coupe le son, P met en pause. Le bouton dash utilise la direction actuelle ou la dernière direction choisie.

## Sur Android et iPhone
Publier les fichiers sur un hébergeur de sites statiques HTTPS (par exemple GitHub Pages). Le fichier index.html doit être à la racine de publication. Avec GitHub Pages, créer un dépôt public, ajouter les fichiers décompressés, puis Settings > Pages > Deploy from a branch > main > /(root) > Save. Copier l'adresse affichée dans Pages et l'ouvrir dans Chrome (Android) ou Safari (iPhone). Aucun APK ni App Store nécessaire. Dans le menu du navigateur, Ajouter à l'écran d'accueil permet d'obtenir un raccourci/une application web selon le navigateur. Le service worker met les fichiers en cache après le premier chargement en HTTPS ; la disponibilité hors ligne dépend du navigateur et de son stockage. Ne pas publier de données personnelles dans le dépôt.

## Règles
Les aliments de type arcade burger/taco/pizza/frites/donut donnent +1 lorsqu'ils sont attrapés ; en rater un coûte une vie. Les fruits/légumes donnent -1 point et 2,5 s de ralentissement lorsqu'ils sont attrapés ; les laisser tomber donne +1 point. Trois vies, difficulté progressive, record local, trois pistes et cinq bruitages. Dash 0,20 s, recharge 0,55 s. Vitesses adaptées au format portrait 400×540. Ces règles sont fictives, sans message nutritionnel.

## v1.1
Commandes tactiles explicites multi-touch, capture souris facultative, pause seulement sur masquage de page, cache renouvelé. Ouvrir le site HTTPS dans Safari ou Chrome, pas dans un aperçu de fichier.
