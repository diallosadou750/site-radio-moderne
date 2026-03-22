import { RadioStation, Article, Podcast, LiveTV, Program, PrayerTime, Weather, TeamMember, SponsorshipPackage } from './types';

export const SPONSORSHIP_PACKAGES: SponsorshipPackage[] = [
  {
    id: 'pkg-bronze',
    name: 'Bronze',
    price: '500,000 GNF / mois',
    features: [
      'Mention de votre marque 3 fois par jour',
      'Logo sur notre site web (section partenaires)',
      '1 publication sur nos réseaux sociaux par mois',
      'Accès aux événements de la radio'
    ],
    color: 'from-amber-600 to-amber-800'
  },
  {
    id: 'pkg-silver',
    name: 'Silver',
    price: '1,500,000 GNF / mois',
    features: [
      'Mention de votre marque 8 fois par jour',
      'Bannière publicitaire sur le site web',
      '4 publications sur nos réseaux sociaux par mois',
      'Interview de 5 minutes par mois',
      'Sponsoring d\'une émission thématique'
    ],
    color: 'from-slate-300 to-slate-500'
  },
  {
    id: 'pkg-gold',
    name: 'Gold',
    price: '3,500,000 GNF / mois',
    features: [
      'Spot publicitaire de 30s toutes les heures',
      'Emplacement premium sur le site web',
      'Publications quotidiennes sur les réseaux sociaux',
      'Interview hebdomadaire de 10 minutes',
      'Sponsoring exclusif du Grand Forum',
      'Logo sur tous nos supports de communication physiques'
    ],
    color: 'from-yellow-400 to-yellow-600'
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  { id: 'team-1', name: 'M. Sidi Diallo', role: 'Président Directeur Général', image: 'https://picsum.photos/seed/sidi-diallo/400/400' },
  { id: 'team-2', name: 'M. Sadou Diallo', role: 'Directeur Général', image: 'https://picsum.photos/seed/sadou-diallo/400/400' },
  { id: 'team-3', name: 'M. Lougmane Diallo', role: 'Rédacteur en Chef', image: 'https://picsum.photos/seed/lougmane-diallo/400/400' },
  { id: 'team-4', name: 'Mme Fatoumata Keita', role: 'Responsable Technique', image: 'https://picsum.photos/seed/fatoumata-keita/400/400' },
];

export const WEATHER_DATA: Weather = {
  temp: 24,
  condition: 'Ensoleillé',
  humidity: 65,
  windSpeed: 12,
  pressure: 1012,
  forecast: [
    { day: 'Lun', temp: 26, condition: 'Ensoleillé' },
    { day: 'Mar', temp: 25, condition: 'Partiellement nuageux' },
    { day: 'Mer', temp: 23, condition: 'Pluie légère' },
    { day: 'Jeu', temp: 27, condition: 'Ensoleillé' },
    { day: 'Ven', temp: 28, condition: 'Chaud' },
  ]
};

export const DEDICATION_CATEGORIES = [
  'Anniversaire',
  'Mariage',
  'Remerciements',
  'Message d\'amour',
  'Dédicace musicale',
  'Autre'
];

export const RADIO_STATIONS: RadioStation[] = [
  {
    id: 'fraternite-fm',
    name: 'La Fraternité FM Mamou',
    url: 'https://stream.zeno.fm/0r0xa792kwzuv', // URL réelle souvent utilisée par les radios guinéennes sur Zeno
    genre: 'Généraliste & Information',
    country: 'Guinée',
    language: 'Français, Pular',
    favicon: 'https://picsum.photos/seed/fraternite-logo/200/200',
    votes: 12500
  }
];

export const ARTICLES: Article[] = [
  {
    id: 'art-1',
    title: 'Mamou : La Fraternité FM célèbre ses auditeurs',
    excerpt: 'La station leader de la région de la Moyenne Guinée renforce sa proximité avec sa base.',
    content: 'La Fraternité FM, basée à Mamou, continue de dominer les ondes en Moyenne Guinée. Avec une programmation variée allant de l\'information pure aux débats socioculturels, la radio s\'impose comme le média de référence pour les citoyens de la ville carrefour.',
    image: 'https://picsum.photos/seed/mamou-city/800/400',
    date: '21 Mars 2026',
    category: 'Média'
  },
  {
    id: 'art-2',
    title: 'Agriculture : Mamou se prépare pour la saison des pluies',
    excerpt: 'Les agriculteurs de la région reçoivent de nouveaux équipements pour booster la production.',
    content: 'Dans le cadre du soutien au monde rural, les autorités locales ont distribué des semences et des outils aux groupements agricoles de Mamou...',
    image: 'https://picsum.photos/seed/agriculture-guinee/800/400',
    date: '20 Mars 2026',
    category: 'Économie'
  },
  {
    id: 'art-3',
    title: 'Éducation : Succès des journées culturelles scolaires',
    excerpt: 'Les lycées de Mamou ont vibré au rythme des compétitions inter-scolaires.',
    content: 'La jeunesse de Mamou a démontré son talent lors des récentes compétitions de génie en herbe et de théâtre organisées par la direction préfectorale de l\'éducation.',
    image: 'https://picsum.photos/seed/education-mamou/800/400',
    date: '19 Mars 2026',
    category: 'Société'
  }
];

export const SPORTS_ARTICLES: Article[] = [
  {
    id: 'sport-1',
    title: 'Football : Le Milo FC s\'impose à Mamou',
    excerpt: 'Une victoire éclatante qui relance la course au titre dans le championnat national.',
    content: 'Le Milo FC a créé la surprise ce weekend au stade de Mamou en s\'imposant face à l\'équipe locale. Un match riche en rebondissements qui a tenu les supporters en haleine...',
    image: 'https://picsum.photos/seed/football-guinee/800/400',
    date: '21 Mars 2026',
    category: 'Football'
  },
  {
    id: 'sport-2',
    title: 'Basketball : Tournoi inter-quartiers de Mamou',
    excerpt: 'La jeunesse se mobilise pour le sport et la fraternité.',
    content: 'Le tournoi annuel de basketball a débuté hier avec une participation record des quartiers de la ville...',
    image: 'https://picsum.photos/seed/basketball-mamou/800/400',
    date: '20 Mars 2026',
    category: 'Basketball'
  }
];

export const CULTURE_ARTICLES: Article[] = [
  {
    id: 'cult-1',
    title: 'Festival des Arts de Mamou : Une célébration de la culture Pular',
    excerpt: 'Musique, danse et artisanat au cœur de la ville carrefour.',
    content: 'Le festival annuel a ouvert ses portes avec une parade spectaculaire mettant en avant les richesses culturelles de la Moyenne Guinée...',
    image: 'https://picsum.photos/seed/culture-pular/800/400',
    date: '21 Mars 2026',
    category: 'Festival'
  },
  {
    id: 'cult-2',
    title: 'Artisanat : Les tisserands de Mamou à l\'honneur',
    excerpt: 'Un savoir-faire ancestral qui s\'exporte désormais au-delà des frontières.',
    content: 'Les artisans locaux ont présenté leurs dernières créations lors de la foire artisanale régionale...',
    image: 'https://picsum.photos/seed/artisanat-mamou/800/400',
    date: '19 Mars 2026',
    category: 'Artisanat'
  }
];

export const PODCASTS: Podcast[] = [
  {
    id: 'pod-1',
    title: 'Le Grand Forum de Mamou',
    description: 'L\'émission phare de débat sur les enjeux de développement de la préfecture.',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    duration: '52:15',
    image: 'https://picsum.photos/seed/forum-mamou/400/400',
    date: '21 Mars 2026'
  },
  {
    id: 'pod-2',
    title: 'Santé pour Tous',
    description: 'Conseils médicaux et sensibilisation sur les maladies endémiques.',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    duration: '28:40',
    image: 'https://picsum.photos/seed/sante-guinee/400/400',
    date: '18 Mars 2026'
  }
];

export const LIVE_TV: LiveTV[] = [
  {
    id: 'tv-fraternite',
    name: 'Fraternité TV Mamou',
    url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', // Placeholder pour le flux HLS
    thumbnail: 'https://picsum.photos/seed/tv-studio/800/450'
  }
];

export const PROGRAMS: Program[] = [
  { id: '1', title: 'Réveil Matinal', time: '06:00 - 09:00', host: 'Alpha Oumar', day: 'Lundi - Vendredi' },
  { id: '2', title: 'Le Grand Forum', time: '10:00 - 12:00', host: 'Mariama Diallo', day: 'Lundi - Jeudi' },
  { id: '3', title: 'Sport Hebdo', time: '16:00 - 18:00', host: 'Thierno Barry', day: 'Samedi' },
  { id: '4', title: 'Culture & Traditions', time: '20:00 - 22:00', host: 'Abdoulaye Sow', day: 'Dimanche' },
];

export const PRAYER_TIMES: PrayerTime[] = [
  { name: 'Fajr', time: '05:12' },
  { name: 'Dhuhr', time: '12:45' },
  { name: 'Asr', time: '16:05' },
  { name: 'Maghrib', time: '18:52' },
  { name: 'Isha', time: '20:02' },
];
