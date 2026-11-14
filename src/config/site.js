export const SITE_NAME = 'BHOJEYORA';
export const DEFAULT_SITE_URL = 'https://bhojeyora.vercel.app';
export const SITE_URL = (
  import.meta.env?.VITE_SITE_URL || DEFAULT_SITE_URL
).replace(/\/+$/, '');
export const DEFAULT_DESCRIPTION =
  'Explore vegetarian cooking ideas from BHOJEYORA, including Indian dishes, global flavors, and eggless baking.';

export const INDEXABLE_PAGES = [
  {
    path: '/',
    title: 'BHOJEYORA – Easy Indian & Global Vegetarian Recipes',
    description: 'Discover delicious vegetarian recipes, authentic Indian dishes, healthy meals, global flavors, and easy eggless baking recipes with step-by-step instructions.',
  },
  {
    path: '/recipes',
    title: 'Vegetarian Recipes Collection | BHOJEYORA',
    description: 'Explore a curated collection of vegetarian recipes for breakfast, lunch, dinner, desserts, and healthy meal ideas from BHOJEYORA.',
  },
  {
    path: '/categories',
    title: 'Vegetarian Recipe Categories | BHOJEYORA',
    description: 'Browse vegetarian recipe categories including breakfast, curries, paneer, snacks, desserts, vegan meals, and quick easy dinners.',
  },
  {
    path: '/about',
    title: 'About BHOJEYORA | Vegetarian Recipe Journal',
    description: 'Learn about BHOJEYORA, an independent vegetarian recipe website and editorial collection focused on easy home cooking and flavorful Indian food.',
  },
  {
    path: '/contact',
    title: 'Contact BHOJEYORA | Recipe Questions & Enquiries',
    description: 'Get in touch with BHOJEYORA for recipe enquiries, collaborations, editorial topics, and food content conversations.',
  },
  {
    path: '/press-media',
    title: 'BHOJEYORA Press & Media',
    description: 'Media information, brand details, and permission guidance for featuring BHOJEYORA recipe content and editorial assets.',
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy | BHOJEYORA',
    description: 'Read how BHOJEYORA handles visitor information, cookies, analytics, and image usage across the vegetarian recipe website.',
  },
  {
    path: '/terms-and-conditions',
    title: 'Terms & Conditions | BHOJEYORA',
    description: 'Read the website usage terms and conditions for BHOJEYORA vegetarian cooking content and recipe inspiration.',
  },
  {
    path: '/disclaimer',
    title: 'Recipe Disclaimer | BHOJEYORA',
    description: 'Important recipe and website disclaimer information regarding cooking guidance, ingredients, food safety, and content use.',
  },
  {
    path: '/editorial-policy',
    title: 'Editorial Policy | BHOJEYORA',
    description: 'Learn about BHOJEYORA editorial standards for accuracy, image licensing, original recipe content, and vegetarian cuisine coverage.',
  },
  {
    path: '/accessibility',
    title: 'Accessibility Statement | BHOJEYORA',
    description: 'Read BHOJEYORA accessibility commitments, content standards, and ways to share feedback for a better experience.',
  },
  {
    path: '/cookies-and-consent',
    title: 'Cookies & Consent | BHOJEYORA',
    description: 'Review BHOJEYORA cookie usage, consent details, and privacy information for recipe browsing and site functionality.',
  },
];

export const absoluteUrl = (path = '/') =>
  new URL(path, `${SITE_URL}/`).toString();
