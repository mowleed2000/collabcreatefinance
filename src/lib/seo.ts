import type { Metadata } from "next";

export function pageMeta(input: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  absoluteTitle?: string;
}): Metadata {
  const image = input.image ?? "/images/cafe.webp";
  return {
    title: input.absoluteTitle ? { absolute: input.absoluteTitle } : input.title,
    description: input.description,
    alternates: { canonical: input.path },
    openGraph: {
      title: input.absoluteTitle ?? input.title,
      description: input.description,
      url: input.path,
      siteName: "Collab Create Financing",
      locale: "en_GB",
      type: "website",
      images: [
        {
          url: image,
          width: 1600,
          height: 1067,
          alt: input.imageAlt ?? "A UK business of the kind Collab Create Financing introduces to funding providers",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: input.absoluteTitle ?? input.title,
      description: input.description,
      images: [image],
    },
  };
}
