# Site 2SClim

Site vitrine de 2SClim (frigoriste / climatisation, Île-de-France). Objectif : **convertir** (appels, demandes de devis).

## Lancer le site

```bash
npm install      # une seule fois
npm run dev      # http://localhost:4321 (rechargement automatique)
npm run build    # génère le site final dans dist/
npm run preview  # prévisualise le build
```

## Techno

- **Astro** : génère du HTML statique. Pages très rapides (bon pour Google et la conversion mobile), aucun serveur à maintenir, hébergement gratuit possible (Netlify, Vercel, Cloudflare Pages).
- **CSS pur** (variables dans `src/styles/global.css`), pas de framework.
- **Animations sans librairie** : `src/scripts/reveal.ts` (IntersectionObserver). Les visiteurs qui ont réduit les animations dans leur système ne les voient pas.

## Architecture

```
src/
  data/site.ts         ← téléphone, e-mail, services, FAQ, vidéos, avis : TOUT le contenu clé est ici
  layouts/BaseLayout   ← <head>, SEO, données structurées Google, header, footer
  components/          ← une section = un composant (Hero, ServicesGrid, Emergency, Faq…)
  pages/               ← une page = un fichier (index, climatisation, services, realisations, contact, merci, mentions-legales, 404)
  scripts/reveal.ts    ← animations au défilement
  styles/global.css    ← couleurs, typo, boutons, animations
public/
  images/  videos/     ← déposer ici les photos et vidéos
```

## Animations disponibles

Ajouter un attribut à n'importe quel élément :

| Attribut | Effet |
|---|---|
| `data-reveal="left"` | arrive depuis la gauche |
| `data-reveal="right"` | arrive depuis la droite |
| `data-reveal="up"` / `"down"` | monte / descend |
| `data-reveal="zoom"` / `"blur"` / `"fade"` | zoom, net progressivement, fondu |
| `data-delay="200"` | retard en ms |
| `data-stagger="120"` (sur un parent) | les enfants apparaissent l'un après l'autre |
| `data-split` (sur un titre) | le titre apparaît mot par mot |
| `data-parallax="0.1"` | parallaxe légère |
| `data-magnetic` | bouton attiré par la souris |
| `data-tilt` | carte qui s'incline en 3D au survol |

## Photos et vidéos à fournir

Chaque emplacement vide affiche une étiquette qui dit quoi y mettre. Pour le remplir, renseigner `src="/images/xxx.jpg"` sur le composant `<Media>`.

| Emplacement | Fichier conseillé |
|---|---|
| Logo (SVG idéalement) | `Logo.astro` |
| Hero : technicien en intervention chez un client | `Hero.astro`, format portrait |
| Dépannage : diagnostic d'une unité extérieure | `Emergency.astro`, format carré |
| Particuliers : clim dans un salon ou une chambre | `Audiences.astro` |
| Professionnels : bureaux, crèche ou commerce | `Audiences.astro` |
| Climatisation : 4 photos (pose, mise en service, entretien, dépannage) | `pages/climatisation.astro` |
| 3 vidéos de chantier (format vertical, MP4 H.264, moins de 15 Mo) + une image d'aperçu | `data/site.ts` → `videos` |
| 6 photos ou plus de chantiers (avant / après si possible) | `pages/realisations.astro` |
| Image de partage réseaux sociaux 1200×630 | `public/images/og-default.jpg` |

Photos : JPG ou WebP, environ 2000 px de large au maximum.

## À compléter avant la mise en ligne

Chercher `TODO` dans le code : domaine (`astro.config.mjs`), adresse, horaires, SIRET, mentions légales, validation des réponses de la FAQ, vrais avis clients.

## Formulaire de contact

Les demandes sont envoyées par e-mail à l'adresse du site (`site.email` dans `src/data/site.ts`, la même que dans les mentions légales) via **FormSubmit** (https://formsubmit.co), sans serveur et quel que soit l'hébergeur.

- **Activation (une seule fois)** : la 1re demande envoyée déclenche un e-mail « Activate Form » à cette adresse. Il faut cliquer sur le lien ; avant ça, aucune demande n'est transmise.
- Après activation, FormSubmit fournit un alias aléatoire : on peut le mettre à la place de l'adresse dans `src/pages/contact.astro` pour qu'elle n'apparaisse plus dans le code de la page (moins de spam).
- Champ `email` du formulaire = adresse de réponse : il suffit de cliquer « Répondre » dans l'e-mail reçu.
- Anti-spam : champ piège invisible (`_honey`).
