import type { ImgHTMLAttributes } from "react";
import images from "virtual:site-images";

type SiteImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt"> & {
  src: string;
  alt: string;
  priority?: boolean;
};

export function SiteImage({
  src,
  alt,
  width,
  height,
  sizes,
  priority,
  ...props
}: SiteImageProps) {
  const image = images[src];
  if (!image) throw new Error(`Missing static image: ${src}`);

  const ratio = image.width / image.height;

  return (
    <img
      {...props}
      alt={alt}
      width={width ?? (height ? Math.round(Number(height) * ratio) : image.width)}
      height={height ?? (width ? Math.round(Number(width) / ratio) : image.height)}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      sizes={sizes}
      srcSet={image.srcSet}
      src={image.src}
    />
  );
}
