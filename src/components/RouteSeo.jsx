import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { recipes } from '../data/recipes';
import {
  absoluteUrl,
  DEFAULT_DESCRIPTION,
  INDEXABLE_PAGES,
  SITE_NAME,
  SITE_URL,
} from '../config/site';
import { createRecipeStructuredData } from '../utils/recipeStructuredData';

const routeMetadata = new Map(INDEXABLE_PAGES.map((page) => [page.path, page]));
const fallbackImage = absoluteUrl('/Bhojeyora%20Vegetarian%20Logo.png');

const upsertMeta = (selector, attributes, content) => {
  const matches = document.head.querySelectorAll(selector);
  const element = matches[0] || document.createElement('meta');

  matches.forEach((match, index) => {
    if (index > 0) match.remove();
  });

  Object.entries(attributes).forEach(([name, value]) => {
    element.setAttribute(name, value);
  });
  element.setAttribute('content', content);

  if (!element.isConnected) document.head.appendChild(element);
};

const setCanonical = (url) => {
  const matches = document.head.querySelectorAll('link[rel="canonical"]');
  const canonical = matches[0] || document.createElement('link');

  matches.forEach((match, index) => {
    if (index > 0) match.remove();
  });
  canonical.rel = 'canonical';
  canonical.href = url;
  if (!canonical.isConnected) document.head.appendChild(canonical);
};

const getRouteMetadata = (pathname) => {
  const normalizedPath = pathname.length > 1
    ? pathname.replace(/\/+$/, '')
    : '/';
  const page = routeMetadata.get(normalizedPath);

  if (page) {
    return {
      ...page,
      canonicalPath: page.path,
      type: 'website',
      indexable: true,
    };
  }

  const recipeMatch = normalizedPath.match(/^\/recipes\/([a-z0-9-]+)$/);
  if (recipeMatch) {
    const slug = recipeMatch[1];
    const recipe = recipes.find((item) => item.slug === slug || item.id === Number(slug));
    if (recipe) {
      return {
        title: recipe.seoTitle || recipe.title,
        description: recipe.description,
        canonicalPath: `/recipes/${recipe.slug || recipe.id}`,
        type: 'article',
        image: recipe.image,
        recipe,
        indexable: true,
      };
    }
  }

  const legacyRecipeMatch = normalizedPath.match(/^\/recipe\/(\d+)$/);
  if (legacyRecipeMatch) {
    const recipe = recipes.find((item) => item.id === Number(legacyRecipeMatch[1]));
    if (recipe) {
      return {
        title: recipe.seoTitle || recipe.title,
        description: recipe.description,
        canonicalPath: `/recipes/${recipe.slug || recipe.id}`,
        type: 'article',
        image: recipe.image,
        recipe,
        indexable: true,
      };
    }
  }

  return {
    title: 'Page not found',
    description: 'The page you requested could not be found.',
    canonicalPath: normalizedPath,
    type: 'website',
    indexable: false,
  };
};

const createBreadcrumbs = ({ pathname, title, recipe }) => {
  if (pathname === '/') return [];

  const items = [{ label: 'Home', path: '/' }];
  if (recipe) {
    items.push({ label: 'Recipes', path: '/recipes' });
  }
  items.push({ label: title, path: pathname });

  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: absoluteUrl(item.path),
    })),
  };
};

const createStructuredData = (metadata, pathname, canonicalUrl) => {
  const organizationId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;
  const graph = [
    {
      '@type': 'Organization',
      '@id': organizationId,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: {
        '@type': 'ImageObject',
        url: fallbackImage,
      },
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      inLanguage: 'en',
      publisher: { '@id': organizationId },
    },
  ];

  const breadcrumbs = createBreadcrumbs({
    pathname,
    title: metadata.title,
    recipe: metadata.recipe,
  });
  if (breadcrumbs) graph.push(breadcrumbs);

  const recipeData = metadata.recipe
    ? createRecipeStructuredData(metadata.recipe, canonicalUrl)
    : null;
  if (recipeData) graph.push(recipeData);

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
};

const RouteSeo = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const metadata = getRouteMetadata(pathname);
    const canonicalUrl = absoluteUrl(metadata.canonicalPath);
    const pageTitle = `${metadata.title} | ${SITE_NAME}`;
    const image = metadata.image
      ? absoluteUrl(metadata.image)
      : fallbackImage;
    const robots = metadata.indexable
      ? 'index,follow,max-image-preview:large'
      : 'noindex,follow';

    document.title = pageTitle;
    setCanonical(canonicalUrl);
    upsertMeta('meta[name="description"]', { name: 'description' }, metadata.description || DEFAULT_DESCRIPTION);
    upsertMeta('meta[name="robots"]', { name: 'robots' }, robots);
    upsertMeta('meta[property="og:title"]', { property: 'og:title' }, pageTitle);
    upsertMeta('meta[property="og:description"]', { property: 'og:description' }, metadata.description || DEFAULT_DESCRIPTION);
    upsertMeta('meta[property="og:type"]', { property: 'og:type' }, metadata.type);
    upsertMeta('meta[property="og:url"]', { property: 'og:url' }, canonicalUrl);
    upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name' }, SITE_NAME);
    upsertMeta('meta[property="og:locale"]', { property: 'og:locale' }, 'en_US');
    upsertMeta('meta[property="og:image"]', { property: 'og:image' }, image);
    upsertMeta(
      'meta[property="og:image:alt"]',
      { property: 'og:image:alt' },
      metadata.image ? metadata.title : `${SITE_NAME} logo`,
    );
    upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card' }, metadata.image ? 'summary_large_image' : 'summary');
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, pageTitle);
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, metadata.description || DEFAULT_DESCRIPTION);
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image' }, image);
    upsertMeta(
      'meta[name="twitter:image:alt"]',
      { name: 'twitter:image:alt' },
      metadata.image ? metadata.title : `${SITE_NAME} logo`,
    );

    let jsonLd = document.head.querySelector('#route-jsonld');
    if (!jsonLd) {
      jsonLd = document.createElement('script');
      jsonLd.id = 'route-jsonld';
      jsonLd.type = 'application/ld+json';
      document.head.appendChild(jsonLd);
    }
    jsonLd.textContent = JSON.stringify(
      createStructuredData(metadata, metadata.canonicalPath, canonicalUrl),
    ).replace(/</g, '\\u003c');
  }, [pathname]);

  return null;
};

export default RouteSeo;
