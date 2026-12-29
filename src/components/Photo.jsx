import { PHOTOS } from '../data/photos.js';

export default function Photo({ name, alt, width, height, first }) {
  return (
    <img
      src={`https://images.unsplash.com/photo-${PHOTOS[name]}?w=${width}&h=${height}&fit=crop&q=75&auto=format`}
      width={width}
      height={height}
      alt={alt}
      {...(first ? { fetchPriority: 'high' } : { loading: 'lazy' })}
    />
  );
}
