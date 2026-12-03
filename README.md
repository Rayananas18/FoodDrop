# Food Drop Mobile v1.4

## Nouveautés principales

La V1.4 transforme Food Drop en un jeu plus complet :

- système d'XP et de niveaux ;
- récompenses de paliers ;
- nouvelles apparences joueur ;
- nouveaux skins de nourriture ;
- onglet **AMIS** connecté à PlayFab ;
- premier mode **1V1** contre bot ;
- compatibilité avec les anciennes sauvegardes cloud `fooddrop_save_v1`.

## Progression

- 1 point positif en fin de partie = 1 pièce.
- Les pièces sont versées à la fin de la partie.
- L'XP est gagnée à raison de **10 XP par point positif**.
- Une victoire contre un bot donne **+50 XP bonus**.
- Certains niveaux donnent des pièces, d'autres débloquent des skins ou des styles de nourriture.

## Boutique et personnalisation

La boutique contient maintenant davantage de skins joueur et de skins de nourriture.

- **BOUTIQUE** : acheter les apparences.
- **PERSONNALISER** : équiper uniquement ce qui est déjà débloqué.
- Les skins restent purement cosmétiques : aucun bonus de gameplay.

## Amis

Le menu **AMIS** permet :

- d'ajouter un joueur par son nom d'utilisateur ;
- d'actualiser la liste d'amis ;
- de supprimer un ami.

Ce système utilise l'API Client PlayFab du Title ID public `1DA51F`. Il faut être connecté dans le menu **ACCOUNT**.

## 1v1

La V1.4 inclut un premier mode **1V1 contre bot** avec trois difficultés :

- Easy
- Normal
- Hard

Le vrai duel **entre amis en ligne** n'est pas encore activé dans cette version : l'interface le mentionne déjà, mais la synchronisation temps réel viendra plus tard.

## Sauvegarde locale et cloud

Les données locales comprennent maintenant notamment :

- pièces ;
- parties jouées ;
- skins débloqués ;
- food skins débloqués ;
- apparences équipées ;
- XP totale ;
- récompenses de niveaux déjà attribuées ;
- nombre de victoires 1v1 contre bot.

Le menu **ACCOUNT** garde les fonctions :

- LOGIN / CREATE ACCOUNT ;
- SAVE ;
- LOAD ;
- UNLINK ACCOUNT.

La sauvegarde cloud reste stockée dans la clé privée PlayFab **`fooddrop_save_v1`** pour conserver la compatibilité avec la V1.3.

## Déploiement GitHub Pages

Importer les fichiers à la racine du dépôt GitHub Pages en remplaçant les anciens :

- `index.html`
- `manifest.webmanifest`
- `sw.js`
- `icon-192.png`
- `icon-512.png`
- `.nojekyll`
- `README.md`

Le cache du service worker est maintenant :

- `fooddrop-mobile-v1-4`

Si la nouvelle version n'apparaît pas tout de suite :

1. ouvrir le site en ligne ;
2. le fermer complètement ;
3. le rouvrir ;
4. éventuellement forcer un rafraîchissement.

## Contrôles

- **Mobile** : maintenir les boutons gauche/droite, bouton dash.
- **PC** : flèches gauche/droite.
- **Dash** : Maj + flèche, ou espace.
- **M** : changer de musique.
- **V** : couper/remettre le son.
- **P** : pause.
- **Entrée / R** : relancer rapidement depuis le menu ou la fin de partie.

## Notes

- Le jeu fonctionne toujours hors ligne pour le solo local.
- Les fonctions Account, Amis, Save et Load nécessitent Internet.
- Ce système n'est pas anti-triche : le stockage local reste modifiable par le client.
