# American Burger — Plateforme de Commande en Ligne & Administration

Application web responsive de commande en ligne (retrait sur place uniquement, sans création de compte) avec paiement **Wave** ou **Sur place**, accompagnée d'un **espace administrateur** complet synchronisé en temps réel.

## Structure du projet
- `index.html` : Structure complète (Espace Client + Espace Administrateur)
- `style.css` : Design system officiel (`#D71920`, `#171717`, `#FFC72C`, `#F4F4F4`, `#FFFFFF`)
- `app.js` : Gestion du catalogue, panier, tunnel Wave, suivi de commande et back-office admin (avec persistance `localStorage`)
- `vercel.json` : Configuration de déploiement sans erreur sur Vercel

## Déploiement sur GitHub & Vercel
1. Créez un dépôt sur GitHub et poussez tous les fichiers de ce dossier à la racine.
2. Importez le dépôt sur [Vercel](https://vercel.com).
3. Laissez **Framework Preset** sur `Other` (site statique) et cliquez sur **Deploy**.

## Accès Espace Administrateur (Démo)
- Cliquez sur **Espace Admin** dans le pied de page du site.
- Identifiants pré-remplis : `admin@americanburger.sn` / `admin1234`
