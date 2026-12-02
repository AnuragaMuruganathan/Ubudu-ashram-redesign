import { imageManifest } from "@/lib/image-manifest";

type LocalImageProps = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
};

export default function LocalImage({ src, alt, sizes, priority = false }: LocalImageProps) {
  const image = imageManifest[src];
  if (!image) throw new Error(`Missing local image manifest entry: ${src}`);
  const base = src.replace(/\.[^.]+$/, "");
  const fallback = image.widths[image.widths.length - 1];
  const srcSet = (format: "avif" | "webp") => image.widths.map((width) => `${base}-${width}.${format} ${width}w`).join(", ");

  return (
    <picture>
      <source type="image/avif" srcSet={srcSet("avif")} sizes={sizes} />
      <img
        src={`${base}-${fallback}.webp`}
        srcSet={srcSet("webp")}
        sizes={sizes}
        width={image.width}
        height={image.height}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      />
    </picture>
  );
}
