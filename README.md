# Food Drop Mobile v1.2

Menu principal, boutique, personnalisation, orientation paysage. Six skins (dont le classique) et cinq palettes de nourriture (dont la classique). Les palettes de nourriture ne changent que les aliments bonus, afin que les obstacles restent reconnaissables. Aucun effet sur le gameplay.

1 point positif au terme de la partie = 1 pièce. Les pièces sont versées une seule fois à la fin ou en quittant via le menu pause. Aucun argent réel. Achat et équipement immédiats ; personnalisation pour les objets débloqués. Les pièces, achats et équipements sont stockés localement sur l’appareil, le record v1.1 est conservé. Effacer les données du site efface la progression. Pas de synchronisation entre appareils.

Déploiement : importer tous les fichiers du ZIP à la racine du dépôt GitHub Pages existant, en remplaçant les anciens. Ne pas importer le dossier parent. Le cache v1.2 est renouvelé ; fermer et rouvrir l’application en ligne pour recevoir la mise à jour. Si nécessaire, rafraîchir le site.

Tourner le téléphone en paysage : le manifeste demande cette orientation, mais certains navigateurs (notamment iOS) peuvent ignorer cette préférence. Le jeu reste accessible en portrait. Le mode paysage utilise une aire de jeu 720×400, commandes latérales sur les écrans bas, dash et audio d’origine. PC : flèches, Maj + flèche ou espace pour dash, M musique, V son, P pause. Les règles alimentaires sont purement fictives.

## V1.3 — Account & Cloud Save

Le menu ACCOUNT utilise les API Client PlayFab du Title ID public `1DA51F`. Aucun SDK, compte Google, e-mail ou secret administrateur n'est nécessaire dans le jeu. L'authentification et le stockage cloud sont assurés par Microsoft PlayFab. Les nouveaux comptes utilisent un pseudo de 3 à 20 lettres, chiffres ou underscores et un mot de passe unique de 12 à 100 caractères. Ne pas utiliser son vrai nom ni réutiliser un mot de passe. Sans e-mail, il n'y a pas de réinitialisation automatique du mot de passe. Le mot de passe n'est pas conservé par le code ; le jeton de session reste seulement en mémoire. Une nouvelle connexion est nécessaire après fermeture/rechargement.

- LOGIN / CREATE ACCOUNT : ne changent pas la progression locale.
- SAVE : envoie le profil courant et son record dans la clé privée `fooddrop_save_v1`. Une confirmation indique la progression remplacée. Dernière écriture gagnante en cas de sauvegardes simultanées sur deux appareils.
- LOAD : demande confirmation, garde une copie de secours locale (`fooddrop-before-cloud-load`), puis remplace pièces, skins, styles, équipements, nombre de parties et record. Une sauvegarde absente/invalide ne remplace rien.
- UNLINK ACCOUNT : déconnexion locale, pas suppression du compte. La progression locale reste accessible sur cet appareil, y compris pour un autre joueur qui l'utilise. Le jeu fonctionne sans compte et hors ligne ; Save/Load nécessitent Internet.
- Les données locales restent modifiables par le client : ce système n'est pas un dispositif anti-triche et n'est pas adapté à un classement compétitif.

Installation : remplacer les sept fichiers à la racine de GitHub Pages (pas le dossier entier). Le cache est désormais `fooddrop-mobile-v1-3`. Ne pas supprimer les données du site pour mettre à jour : elles contiennent la progression locale. Fermer puis rouvrir en ligne si nécessaire.

Tests : syntaxe JavaScript et scénario navigateur Chromium avec API et stockage simulés (inscription, connexion, sauvegarde privée, annulation du chargement, chargement, déconnexion, menu/boutique/jeu). Pas de compte réel créé ; test HTTPS avec PlayFab réel et test téléphone à faire. Vérifier les conditions PlayFab et la confidentialité applicable avant d'ouvrir les inscriptions au public, notamment pour des joueurs mineurs.
