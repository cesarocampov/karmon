import { cn } from "@workspace/ui/lib/utils";
import Link from "next/link";

import type { PagebuilderType } from "@/types";

import { SanityImage } from "./elements/sanity-image";

type ImageLinkCard = NonNullable<
  NonNullable<PagebuilderType<"imageLinkCards">["cards"]>
>[number];

export type CTACardProps = {
  card: ImageLinkCard;
  className?: string;
};

export function CTACard({ card, className }: CTACardProps) {
  const { image, description, title, href } = card ?? {};
  return (
    <Link
      className={cn(
        "group relative flex min-h-[300px] flex-col justify-end overflow-hidden p-4 transition-colors md:min-h-[400px] md:p-8",
        className
      )}
      href={href ?? "#"}
    >
      {image?.id && (
        <div className="absolute inset-0 z-[1] mix-blend-multiply">
          <SanityImage
            className="pointer-events-none h-full w-full object-cover transition-all duration-500 group-hover:scale-105 dark:opacity-60 dark:saturate-200"
            height={1080}
            image={image}
            loading="eager"
            width={1920}
          />
        </div>
      )}
      <div className="z-[2] flex flex-col space-y-2 transition-all duration-500 lg:translate-y-8 lg:group-hover:translate-y-0">
        <h3 className="font-medium text-white text-xl md:text-2xl dark:text-neutral-300">
          {title}
        </h3>
        <p className="text-white text-sm opacity-90 transition-opacity delay-100 duration-300 md:text-base lg:opacity-0 lg:group-hover:opacity-100 dark:text-neutral-300">
          {description}
        </p>
      </div>
    </Link>
  );
}
