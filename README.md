# Môme Lounge — Site Officiel (Ariana, Tunisie)

Site vitrine éditorial trilingue (**Français** par défaut, **Arabe Tunisien / تونسي** en RTL complet, et **Anglais**) conçu pour **Môme Lounge**, Route X2, Ariana, Tunisie.

## Points Forts
- **Design éditorial sur mesure** : fond albâtre chaud (`#F7F5F0`), typographie anthracite (`#1A1A1A`), filets architecturaux `1px` (`#DCD8D0`), accent unique terre cuite (`#C85A32`), polices `Fraunces`, `Plus Jakarta Sans` et `Cairo`.
- **Trilingue natif (FR / تونسي RTL / EN)** avec sauvegarde du choix utilisateur.
- **Galerie éditoriale interactive (Lightbox)** avec navigation clavier (`←`, `→`, `Échap`).
- **Carte filtrable** (Tout voir, Brunch, Cafés, Plats, Sucré) avec raccourci de réservation directe pour le *Brunch Le Parisien*.
- **Vrais avis Google Maps (3.9★ · 294 avis)** : 5 avis positifs authentiques + 5 avis négatifs authentiques avec bascule interactive **Sarcastique & Cash** / **Corporate**.
- **Réservation opérationnelle sans serveur** : génère automatiquement un message **WhatsApp** pré-rempli vers `+216 29 353 370`, un brouillon **e-mail**, et un récapitulatif copiable.
- **SEO & Rich Snippets** : balises Open Graph, Twitter Card et données structurées `JSON-LD` (`CafeOrCoffeeShop`).

## Personnalisation Rapide pour le Propriétaire
1. **Photos réelles** : remplacez les 4 images dans `assets/` (`hero-lounge.jpg`, `brunch-spread.jpg`, `terrace-patio.jpg`, `pastries-table.jpg`) en gardant les mêmes noms de fichiers.
2. **Adresse e-mail** : remplacez `contact@momelounge.tn` dans `index.html` et `script.js` par la boîte e-mail officielle du café.
3. **Prix du menu** : ajoutez vos tarifs en DT directement dans `MENU_DATA` dans `script.js`.
4. **Ton des réponses aux avis 1★** : dans `script.js`, modifiez `currentReplyTone = "sarcastic"` en `"corporate"` si vous préférez afficher le ton corporate par défaut.

## Déploiement Gratuit (GitHub Pages ou Cloudflare Pages)
Ce site est 100 % statique (HTML / CSS / JS pur, aucun build requis) :
- **GitHub Pages** : poussez le contenu de ce dossier sur un dépôt GitHub puis activez *Settings → Pages → Branch: main / root*.
- **Cloudflare Pages / Netlify Drop** : glissez-déposez simplement ce dossier pour obtenir un lien HTTPS instantané.
