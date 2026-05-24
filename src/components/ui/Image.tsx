import { useEffect, useState } from "react";

type ImageProps = React.ImgHTMLAttributes<HTMLImageElement> & {
  fallback?: string;
};

const FALLBACK = unsplashPlaceholder();

function unsplashPlaceholder(): string {
  return "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='1000' viewBox='0 0 800 1000'%3E%3Crect fill='%23EBE4DA' width='800' height='1000'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23988' font-family='Georgia' font-size='18'%3EImage%3C/text%3E%3C/svg%3E";
}

export default function Image({
  src,
  alt,
  fallback = FALLBACK,
  className,
  loading = "lazy",
  decoding = "async",
  ...props
}: ImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);

  useEffect(() => {
    setCurrentSrc(src);
  }, [src]);

  return (
    <img
      {...props}
      src={currentSrc}
      alt={alt}
      loading={loading}
      decoding={decoding}
      className={className}
      onError={() => {
        if (currentSrc !== fallback) setCurrentSrc(fallback);
      }}
    />
  );
}
