/**
 * Source unique des infos de l'entreprise.
 * Changer un numéro, un service ou un lien ici le change sur tout le site.
 */

export const site = {
  name: '2SClim',
  tagline: 'Frigoriste & climatisation en Île-de-France',
  description:
    "2SClim installe, entretient et dépanne votre climatisation en Île-de-France. Particuliers et professionnels, toutes marques. Devis clair, intervention rapide.",
  phone: '01 85 40 04 45',
  phoneHref: 'tel:+33185400445',
  email: 'contact@2sclim.fr',
  zone: 'Île-de-France',
  // TODO : à compléter quand on les aura (servent à la fiche Google et au SEO local)
  address: '',
  hours: '', // TODO : horaires à confirmer (ex. 'Lun – Sam · 8h – 19h'), affichés seulement si renseignés
  siret: '935 048 322 00017',
};

export const nav = [
  { label: 'Accueil', href: '/' },
  { label: 'Climatisation', href: '/climatisation' },
  { label: 'Services', href: '/services' },
  { label: 'Réalisations', href: '/realisations' },
  { label: 'Contact', href: '/contact' },
];

export const climServices = [
  {
    icon: 'install',
    title: 'Installation',
    text: "Conseil, choix du matériel pièce par pièce, pose des unités intérieures et extérieures, liaisons et raccordements.",
  },
  {
    icon: 'power',
    title: 'Mise en service',
    text: "Tirage au vide, test d'étanchéité, charge en fluide, réglages et essais. Votre clim démarre dans les règles.",
  },
  {
    icon: 'wrench',
    title: 'Entretien',
    text: "Nettoyage des filtres et échangeurs, contrôle du fluide et des performances. Contrat d'entretien annuel.",
  },
  {
    icon: 'alert',
    title: 'Dépannage',
    text: "Plus de froid, fuite, code erreur, bruit anormal : diagnostic et réparation, toutes marques.",
  },
] as const;

export const process = [
  { title: 'Vous appelez ou écrivez', text: 'Vous décrivez votre besoin en 2 minutes, par téléphone ou via le formulaire.' },
  { title: 'Visite & diagnostic', text: 'Un frigoriste passe chez vous, regarde la configuration et vous conseille.' },
  { title: 'Devis clair', text: 'Un prix détaillé, sans surprise. Vous décidez sans pression.' },
  { title: 'Intervention soignée', text: 'Pose propre, mise en service et prise en main expliquée. Ensuite, nous restons votre interlocuteur pour l\'entretien et le suivi.' },
];

export const videos = [
  // `src` : mettre le chemin du fichier dans /public/videos/ quand il sera disponible
  // `poster` : image affichée avant la lecture (/public/images/)
  // 3 vidéos du chantier de la crèche. TODO : ajouter une vidéo mono-split et une de ballon si le client en fournit.
  { title: 'Crèche – fin de chantier', tag: 'Professionnel', src: '/videos/creche-resultat.mp4', poster: '/images/chantiers/creche-resultat-poster.webp' },
  { title: 'Crèche – chantier en cours', tag: 'Professionnel', src: '/videos/creche-visite.mp4', poster: '/images/chantiers/creche-visite-poster.webp' },
  { title: 'Crèche – chantier en cours', tag: 'Professionnel', src: '/videos/creche-chantier.mp4', poster: '/images/chantiers/creche-chantier-poster.webp' },
];

/** Vrais avis clients uniquement (ex. Google). Tant que la liste est vide, la section ne s'affiche pas. */
export const testimonials: { name: string; city: string; text: string; rating: number }[] = [];

// Questions et réponses validées par 2SClim. `link` (facultatif) ajoute un lien après la réponse.
export const faq: { q: string; a: string; link?: { href: string; text: string } }[] = [
  {
    q: 'Mono-split ou multi-split ?',
    a: "Un mono-split relie une unité intérieure à un groupe extérieur : idéal pour une pièce. Un multi-split relie plusieurs unités intérieures à un seul groupe extérieur, pour climatiser plusieurs pièces. Nous vous conseillons selon votre logement ou vos locaux.",
  },
  {
    q: 'Faut-il entretenir sa climatisation ?',
    a: 'Oui. Un entretien régulier garde la clim efficace, économe et saine. Pour les climatisations réversibles et pompes à chaleur de 4 à 70 kW, un entretien par un professionnel est obligatoire tous les deux ans.',
  },
  {
    q: 'Intervenez-vous en urgence ?',
    a: `Oui. En cas de panne, appelez directement le ${site.phone} pour organiser une intervention.`,
  },
  {
    q: 'Êtes-vous habilité à manipuler les fluides frigorigènes ?',
    a: "Oui, 2SClim est titulaire de l'attestation de capacité exigée pour intervenir sur les équipements contenant des fluides frigorigènes.",
  },
  {
    q: "Intervenez-vous aussi sur d'autres équipements ?",
    a: "Oui, 2SClim intervient aussi sur le froid commercial, les groupes d'eau glacée et les ballons d'eau chaude.",
    link: { href: '/services', text: 'Voir tous nos services' },
  },
];
