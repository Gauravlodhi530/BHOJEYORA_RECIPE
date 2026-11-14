import React from 'react';
import { getImageSrcSet, getImageUrl } from '../utils/imageUrl';

const IMAGE_WIDTHS = [320, 480, 640, 960, 1280];

const ResponsiveImage = ({
  src,
  alt,
  sizes = '100vw',
  loading = 'lazy',
  fetchPriority,
  className = '',
  ...props
}) => {
  const isUnsplash = src?.startsWith('https://images.unsplash.com/')
    || src?.startsWith('https://plus.unsplash.com/');

  return (
    <img
      src={isUnsplash ? getImageUrl(src, 960) : src}
      srcSet={isUnsplash
        ? getImageSrcSet(src, IMAGE_WIDTHS)
        : undefined}
      sizes={isUnsplash ? sizes : undefined}
      alt={alt}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      width="960"
      height="720"
      className={className}
      {...props}
    />
  );
};

export default ResponsiveImage;
