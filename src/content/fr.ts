/**
 * Le texte du site en français (servi sous /fr/). Même forme que en.ts, vérifiée par
 * TypeScript : un texte manquant ici fait échouer le build.
 * Les numéros de version, les plateformes et les liens doivent rester ceux de en.ts
 * (un test unitaire le vérifie).
 */
import type { Content } from './en';
import { links, pages } from './shared';

export const fr: Content = {
  site: {
    name: 'Helix',
    title: 'Helix — logiciels libres et open source pour développeurs',
    description:
      'Des logiciels libres pour tous les usages, développeurs d’abord : des applis natives, rapides, légères, qui marchent hors ligne, sans compte ni pistage.',
  },

  nav: [
    { label: 'Ce qu’on fait', href: '#focus' },
    { label: 'Applis', href: pages.apps },
    { label: 'Principes', href: '#principles' },
    { label: 'Pour qui', href: '#audience' },
    { label: 'Participer', href: '#community' },
  ],

  hero: {
    eyebrow: ['Open source', 'Natif', 'Hors ligne'],
    titleLine: 'Des outils libres',
    titleAccent: 'pour ceux qui codent.',
    lead: 'Helix fait des logiciels libres et open source pour tous les usages, en commençant par les développeurs et l’informatique. Des applis natives, rapides, légères, qui marchent hors ligne, sans compte ni pistage.',
    primary: { label: 'Voir les applis', href: pages.apps },
    secondary: { label: 'Contribuer', href: links.contributing },
    meta: ['Gratuit', 'Open source', 'Sans compte', 'Sans pistage'],
  },

  focus: {
    eyebrow: 'Ce qu’on fait',
    title: 'Les développeurs d’abord, tous les usages ensuite.',
    copy: 'On commence par les outils qu’on utilise tous les jours, et on garde les mêmes règles pour tout ce qu’on fait.',
    items: [
      {
        icon: 'code',
        title: 'Outils pour développeurs',
        text: 'Des éditeurs et des outils de tous les jours pour écrire, compiler et lancer du code, rapides à démarrer sur n’importe quelle machine.',
      },
      {
        icon: 'network',
        title: 'Informatique',
        text: 'Des simulateurs et des labos pour apprendre et enseigner comment marchent vraiment les réseaux et les systèmes.',
      },
      {
        icon: 'wifi-off',
        title: 'Natif et hors ligne',
        text: 'Des applis de bureau pour Windows, macOS et Linux qui tournent sur du matériel modeste et n’ont besoin d’aucune connexion.',
      },
    ],
  },

  statusLabels: {
    available: 'Disponible',
    'in-development': 'En développement',
  },

  apps: [
    {
      slug: 'netlix',
      name: 'netlix',
      status: 'available',
      category: 'Simulateur réseau',
      version: '0.3.0',
      tagline: 'Apprendre les réseaux sans licence ni compte.',
      text: 'Un simulateur réseau dans l’esprit de Packet Tracer. Placez des PC, des switchs et des routeurs, donnez-leur des adresses, puis lancez un ping et regardez chaque trame traverser les câbles.',
      platforms: ['Windows', 'macOS', 'Linux'],
      downloadsLabel: 'Télécharger, un fichier par système',
      downloads: [
        {
          system: 'Windows',
          kind: 'Installateur',
          detail: 'Windows 10 et 11',
          href: `${links.netlixFiles}/netlix-windows-setup.exe`,
        },
        {
          system: 'macOS',
          kind: 'Image disque',
          detail: 'macOS 11 ou plus récent, Apple Silicon et Intel',
          href: `${links.netlixFiles}/netlix-macos.dmg`,
        },
        {
          system: 'Linux',
          kind: 'AppImage',
          detail: 'La plupart des distributions x86-64',
          href: `${links.netlixFiles}/netlix-linux.AppImage`,
        },
      ],
      installNote:
        'Pas encore signé, donc Windows et macOS demandent une confirmation la première fois.',
      installHelp: { label: 'Comment l’installer', href: links.netlixInstallHelp },
      source: { label: 'Lire le code source', href: links.netlix },
      screens: {
        device: 'desktop',
        alts: [
          'netlix avec son exemple de bureau : deux PC et un serveur sur deux switchs, un routeur au milieu et un nuage Internet au-dessus, avec la barre de ping en bas.',
        ],
        caption:
          'netlix en français. Au premier lancement, on choisit le français ou l’anglais, et un thème sombre ou clair.',
      },
      features: [
        {
          title: 'Chaque trame expliquée',
          text: 'ARP, la commutation et le routage sont simulés trame par trame, et le journal dit pourquoi chaque trame a été envoyée.',
        },
        {
          title: 'Pas à pas',
          text: 'Arrêtez-vous après chaque étape pour voir les trames sur le câble, ce qu’a fait chaque appareil, et son cache ARP ou sa table MAC.',
        },
        {
          title: 'Des erreurs claires',
          text: 'Un ping qui échoue dit pourquoi : passerelle manquante, pas de route, pas de réponse ARP, TTL expiré ou tempête de diffusion.',
        },
        {
          title: 'Installé en une minute',
          text: 'Une appli native pour Windows, macOS et Linux, en un seul fichier. Sans compte, sans connexion.',
        },
      ],
    },
    {
      slug: 'survix',
      name: 'Survix',
      status: 'available',
      category: 'Éditeur de questionnaires',
      version: '0.1.0',
      tagline: 'Des questionnaires qui restent sur le téléphone.',
      text: 'Un éditeur de questionnaires pour Android. Construisez un formulaire de retour, un questionnaire d’accueil ou une consultation bloc par bloc, sur un téléphone modeste, puis exportez-le en JSON ou en Markdown quand vous en avez besoin.',
      platforms: ['Android'],
      downloadsLabel: 'Télécharger pour Android 7.0 ou plus récent',
      downloads: [
        {
          system: 'Android',
          kind: 'APK',
          detail: 'Android 7.0 ou plus récent',
          href: `${links.survixFiles}/survix-android.apk`,
        },
      ],
      installNote:
        'Installé depuis le fichier, donc Android demande l’autorisation la première fois.',
      installHelp: { label: 'Comment l’installer', href: links.survixInstallHelp },
      source: { label: 'Lire le code source', href: links.survix },
      screens: {
        device: 'phone',
        alts: [
          'L’éditeur de Survix sur un téléphone : le questionnaire « Your feedback after the visit », avec ses sections et ses questions en cartes, chacune avec son type (Date, Choix, Nombre, Note), et un bouton « Ajouter un bloc ».',
          'Le même questionnaire dans l’aperçu de Survix, tel que le voit un répondant : un champ date, une question à choix multiples avec quatre options et un champ nombre en minutes.',
        ],
        caption:
          'Survix en anglais sur un téléphone : l’éditeur, et l’aperçu du même questionnaire. Il existe aussi en français, en clair ou en sombre.',
      },
      features: [
        {
          title: 'Sept types de bloc',
          text: 'Chaque question a un libellé, un texte d’aide et un interrupteur « obligatoire ». L’éditeur signale ce qui manque.',
        },
        {
          title: 'Enregistré pendant la saisie',
          text: 'Chaque modification est écrite sur le téléphone, de façon atomique : un plantage ne laisse jamais un questionnaire à moitié écrit.',
        },
        {
          title: 'Aperçu avant de partager',
          text: 'Remplissez le questionnaire comme le ferait un répondant. Rien de ce qui est saisi dans l’aperçu n’est enregistré.',
        },
        {
          title: 'Aucune permission Internet',
          text: 'L’appli ne peut rien envoyer nulle part. Les questionnaires ne quittent le téléphone que quand vous les exportez.',
        },
      ],
    },
    {
      slug: 'hertx',
      name: 'hertx',
      status: 'available',
      category: 'Studio de beats',
      version: '0.1.0',
      tagline: 'Faire des beats avec un studio libre, sans licence à acheter.',
      text: 'Un studio de beats dans l’esprit du channel rack de FL Studio. Placez des sons sur le rack, cliquez des pas pour faire un pattern, enchaînez les patterns en morceau, mixez-les et exportez un WAV.',
      platforms: ['Windows', 'macOS', 'Linux'],
      downloadsLabel: 'Télécharger, un fichier par système',
      downloads: [
        {
          system: 'Windows',
          kind: 'Installateur',
          detail: 'Windows 10 et 11',
          href: `${links.hertxFiles}/hertx-windows-setup.exe`,
        },
        {
          system: 'macOS',
          kind: 'Image disque',
          detail: 'macOS 11 ou plus récent, Apple Silicon et Intel',
          href: `${links.hertxFiles}/hertx-macos.dmg`,
        },
        {
          system: 'Linux',
          kind: 'AppImage',
          detail: 'La plupart des distributions x86-64',
          href: `${links.hertxFiles}/hertx-linux.AppImage`,
        },
      ],
      installNote:
        'Pas encore signé, donc Windows et macOS demandent une confirmation la première fois.',
      installHelp: { label: 'Comment l’installer', href: links.hertxInstallHelp },
      source: { label: 'Lire le code source', href: links.hertx },
      screens: {
        device: 'desktop',
        alts: [
          'hertx en train de jouer son beat de départ : le navigateur de samples à gauche, un rack de huit sons de batterie avec leurs pas au centre, le pas joué entouré, et le mixeur en bas avec ses vumètres en mouvement.',
        ],
        caption:
          'hertx en thème sombre, avec ses menus en français. L’anglais et le thème clair sont dans Affichage.',
      },
      features: [
        {
          title: 'Un kit prêt à jouer',
          text: 'Kick, clap, snare, hats, rim, tom et 808, synthétisés par hertx lui-même. Un nouveau projet démarre avec un beat.',
        },
        {
          title: 'Des pas dans le temps',
          text: 'Cliquez ou peignez des pas, réglez leur vélocité et ajoutez du swing. Chaque pas tombe sur l’échantillon exact, à tout tempo.',
        },
        {
          title: 'Patterns, morceau et mixeur',
          text: 'Enchaînez les patterns en morceau et mixez huit pistes avec faders, panoramique, mute, solo et vumètres.',
        },
        {
          title: 'Vos samples, votre fichier',
          text: 'Glissez des fichiers WAV, FLAC, MP3 ou Ogg, enregistrez le projet et exportez le morceau en WAV.',
        },
      ],
    },
    {
      slug: 'codix',
      name: 'codix',
      status: 'available',
      category: 'Éditeur de code',
      version: '0.1.0',
      tagline: 'Un éditeur de code simple et rapide, qui ne vous gêne pas.',
      text: 'Ouvrez un dossier, parcourez ses fichiers, modifiez-les et cherchez-y avec la coloration syntaxique, et lancez un terminal dedans. Une seule appli native, sans compte, sans télémétrie et sans accès réseau.',
      platforms: ['Windows', 'macOS', 'Linux'],
      downloadsLabel: 'Télécharger, un fichier par système',
      downloads: [
        {
          system: 'Windows',
          kind: 'Installateur',
          detail: 'Windows 10 et 11',
          href: `${links.codixFiles}/codix-windows-setup.exe`,
        },
        {
          system: 'macOS',
          kind: 'Image disque',
          detail: 'macOS 11 ou plus récent, Apple Silicon et Intel',
          href: `${links.codixFiles}/codix-macos.dmg`,
        },
        {
          system: 'Linux',
          kind: 'AppImage',
          detail: 'La plupart des distributions x86-64',
          href: `${links.codixFiles}/codix-linux.AppImage`,
        },
      ],
      installNote:
        'Pas encore signé, donc Windows et macOS demandent une confirmation la première fois.',
      installHelp: { label: 'Comment l’installer', href: links.codixInstallHelp },
      source: { label: 'Lire le code source', href: links.codix },
      screens: {
        device: 'desktop',
        alts: [
          'codix avec l’arborescence de son propre code source à gauche et un fichier Rust ouvert dans l’éditeur, coloré selon la syntaxe, en thème sombre.',
        ],
        caption:
          'codix en thème sombre, avec ses menus en français. L’anglais est à un réglage près.',
      },
      features: [
        {
          title: 'La couleur pour 25 langages',
          text: 'Rust, Python, JavaScript, TypeScript, C, Go, Java et d’autres, colorés pendant le défilement, même dans les gros fichiers.',
        },
        {
          title: 'Un vrai terminal',
          text: 'Plusieurs terminaux dans le panneau du bas, lancés dans le dossier ouvert, avec les couleurs, les programmes plein écran et l’historique.',
        },
        {
          title: 'Chercher partout',
          text: 'Rechercher et remplacer dans le fichier, aller à une ligne, ou chercher dans tout le dossier et sauter au résultat.',
        },
        {
          title: 'Extensions',
          text: 'Le formatage et la complétion viennent en paquets que vous pouvez importer, partager ou désactiver.',
        },
      ],
    },
  ],

  projects: {
    eyebrow: 'Applis',
    title: 'Quatre applis sorties, d’autres en route.',
    copy: 'Chaque appli Helix suit les mêmes règles : gratuite, native, hors ligne, sans compte.',
    more: { label: 'Voir toutes les applis', href: pages.apps },
  },

  appsPage: {
    title: 'Applis — Helix',
    description:
      'Toutes les applis Helix : des logiciels libres et open source pour Windows, macOS, Linux et Android, en commençant par les outils pour développeurs.',
    eyebrow: 'Applis',
    heading: 'Toutes les applis Helix.',
    lead: 'Libres et open source, pour l’ordinateur et pour Android. Choisissez-en une pour voir ce qu’elle fait et comment l’obtenir.',
    back: 'Toutes les applis',
  },

  principles: {
    eyebrow: 'Principes',
    figure: '0',
    figureLabel: 'pisteur, publicité ou enfermement.',
    title: 'Fait au grand jour, pour ceux qui s’en servent.',
    items: [
      {
        title: 'Aucun pistage',
        text: 'Les logiciels Helix ne surveillent pas les personnes qui s’en servent.',
      },
      {
        title: 'Aucune publicité',
        text: 'Rien à vendre, et l’attention de personne n’est le produit.',
      },
      {
        title: 'Aucun enfermement',
        text: 'Un code ouvert que chacun peut lire, modifier et faire tourner lui-même.',
      },
    ],
  },

  audience: {
    eyebrow: 'Pour qui',
    title: 'Fait pour ceux qui travaillent avec un ordinateur.',
    copy: 'Les développeurs d’abord, parce que c’est ce que nous sommes. Les règles restent les mêmes pour tous les autres.',
    items: [
      {
        title: 'Développeurs',
        text: 'Des outils qui s’ouvrent tout de suite, ne gênent pas et marchent pareil sur tous les systèmes.',
        aside: 'Outils pour développeurs',
      },
      {
        title: 'Élèves et enseignants',
        text: 'Des labos qui montrent comment marchent les ordinateurs et les réseaux, sur les machines qu’une salle de classe a déjà.',
        aside: 'Informatique',
      },
      {
        title: 'Tous les autres',
        text: 'Des logiciels pour tous les usages, qui respectent ceux qui s’en servent : sans compte, sans publicité, sans pistage.',
        aside: 'Tous les usages',
      },
    ],
  },

  community: {
    eyebrow: 'Participer',
    title: 'Fait au grand jour.',
    copy: 'Lisez le code, signalez ce qui manque ou prenez une issue. Chaque contribution est publique.',
    cards: [
      {
        icon: 'folder-git',
        title: 'Dépôts',
        text: 'Parcourez chaque projet Helix et son code source.',
        href: links.repositories,
        accent: true,
      },
      {
        icon: 'message-circle',
        title: 'Contribuer',
        text: 'Ouvrez une issue, proposez une idée ou offrez votre aide.',
        href: links.contributing,
        accent: false,
      },
      {
        icon: 'users',
        title: 'Organisation',
        text: 'Suivez Helix sur GitHub pour voir ce qui sort ensuite.',
        href: links.organisation,
        accent: false,
      },
    ],
  },

  footer: {
    statement: 'Libre et open source.',
    columns: [
      {
        title: 'Qui le fait',
        text: 'Helix est construit au grand jour par ses contributeurs, pour et avec ceux qui s’en servent.',
      },
      {
        title: 'Licences',
        text: 'Les logiciels Helix sont libres et open source. Chaque dépôt indique sa licence, le plus souvent la GNU GPL, version 3.',
      },
      {
        title: 'Vie privée',
        text: 'Ce site ne pose aucun cookie, ne charge aucun script tiers et ne fait aucune mesure d’audience.',
      },
    ],
    bottom: 'Fait avec soin.',
  },

  notFound: {
    title: 'Page introuvable',
    eyebrow: 'Erreur 404',
    heading: 'Cette page n’existe pas.',
    lead: 'Le lien est peut-être périmé, ou la page a été déplacée.',
    back: 'Retour à l’accueil',
  },

  ui: {
    skip: 'Aller au contenu',
    home: 'accueil',
    mainNav: 'Principale',
    mobileNav: 'Mobile',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    newTab: '(s’ouvre dans un nouvel onglet)',
    version: 'Version',
    features: 'Fonctionnalités',
    breadcrumb: 'Fil d’Ariane',
    appTitle: '{name} : {category}',
    otherLanguage: { short: 'EN', label: 'Read this page in English' },
    ogLocale: 'fr_FR',
  },
};
