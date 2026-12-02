import {useState, type ReactNode} from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  fallback: ReactNode;
  fallbackClassName?: string;
  className?: string;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  fallback,
  fallbackClassName = 'bg-cream/65',
  className = '',
  priority = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative aspect-[4/3] w-full overflow-hidden border border-rule p-6 sm:p-8 flex items-center justify-center ${fallbackClassName} ${className}`}
      >
        {fallback}
      </div>
    );
  }

  return (
    <div
      className={`relative aspect-[4/3] w-full overflow-hidden border border-rule ${fallbackClassName} ${className}`}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setHasError(true)}
        className="h-full w-full object-cover transition-opacity duration-300"
      />
    </div>
  );
}
