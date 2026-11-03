export const SITE_NAME = 'BHOJEYORA';
export const SITE_URL = 'https://bhojeyora.vercel.app';
export const DEFAULT_DESCRIPTION =
  'BHOJEYORA is a vegetarian recipe website. Explore the site, its editorial approach, and information about upcoming recipe publishing.';

export const absoluteUrl = (path = '/') =>
  new URL(path, `${SITE_URL}/`).toString();
