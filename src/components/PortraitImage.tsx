import { useState } from 'react';

interface PortraitImageProps {
  alt: string;
  className?: string;
}
import adityaImage from '../assets/images/adityaImage.jpeg';
export function PortraitImage({ alt, className = '' }: PortraitImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        aria-label={alt}
        className={`flex items-center justify-center bg-surface-container-high text-primary object-cover object-center font-headline-md font-semibold select-none ${className}`}
      >
        AC
      </div>
    );
  }

  return (
    <img
      src={adityaImage}
      alt={alt}
      referrerPolicy="no-referrer"

      onError={() => setHasError(true)}
      className={className}
    />
  );
}
