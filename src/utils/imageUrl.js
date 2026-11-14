const UNSPLASH_HOSTS = new Set(['images.unsplash.com', 'plus.unsplash.com']);

export const getImageUrl = (src, width, quality = 75) => {
  try {
    const url = new URL(src);
    if (!UNSPLASH_HOSTS.has(url.hostname)) return src;

    url.search = '';
    url.searchParams.set('auto', 'format');
    url.searchParams.set('fit', 'crop');
    url.searchParams.set('w', String(width));
    url.searchParams.set('q', String(quality));
    return url.toString();
  } catch {
    return src;
  }
};

export const getImageSrcSet = (src, widths) =>
  widths.map((width) => `${getImageUrl(src, width)} ${width}w`).join(', ');
