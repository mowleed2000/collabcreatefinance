import { withBasePath } from "@/lib/base-path";

const AVIF = new Set(["desk", "maker", "meeting", "office", "premises", "shop", "welding"]);

type PhotoProps = {
  name: string;
  alt: string;
  priority?: boolean;
  className?: string;
};

export function Photo({ name, alt, priority = false, className }: PhotoProps) {
  return (
    <picture>
      {AVIF.has(name) ? (
        <source type="image/avif" srcSet={withBasePath(`/images/${name}.avif`)} />
      ) : null}
      <source
        type="image/webp"
        srcSet={`${withBasePath(`/images/${name}-800.webp`)} 800w, ${withBasePath(`/images/${name}.webp`)} 1600w`}
        sizes="(max-width: 800px) 100vw, 1120px"
      />
      <img
        className={className}
        src={withBasePath(`/images/${name}.webp`)}
        alt={alt}
        width={1600}
        height={1067}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
      />
    </picture>
  );
}
