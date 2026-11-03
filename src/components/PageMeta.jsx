import { useEffect } from 'react';
import { absoluteUrl, DEFAULT_DESCRIPTION, SITE_NAME } from '../config/site';

const setMeta = (attribute, key, content) => {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
};

const PageMeta = ({ title, description = DEFAULT_DESCRIPTION, path = '/', noIndex = false, image }) => {
  useEffect(() => {
    const pageTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | Vegetarian Recipes`;
    const canonicalUrl = absoluteUrl(path);
    document.title = pageTitle;

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    setMeta('name', 'description', description);
    setMeta('name', 'robots', noIndex ? 'noindex,follow' : 'index,follow');
    setMeta('property', 'og:title', pageTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:url', canonicalUrl);
    if (image) {
      setMeta('property', 'og:image', image);
    } else {
      document.head.querySelector('meta[property="og:image"]')?.remove();
    }
    setMeta('name', 'twitter:card', image ? 'summary_large_image' : 'summary');
    setMeta('name', 'twitter:title', pageTitle);
    setMeta('name', 'twitter:description', description);
    if (image) {
      setMeta('name', 'twitter:image', image);
    } else {
      document.head.querySelector('meta[name="twitter:image"]')?.remove();
    }
  }, [description, image, noIndex, path, title]);

  return null;
};

export default PageMeta;
