import { Badge } from "@workspace/ui/components/badge";
import { cn } from "@workspace/ui/lib/utils";

import type { PagebuilderType } from "@/types";

import { RichText } from "../elements/rich-text";
import { CTACard } from "../image-link-card";

export type ImageLinkCardsProps = PagebuilderType<"imageLinkCards">;

export function ImageLinkCards({
  richText,
  title,
  eyebrow,
  cards,
}: ImageLinkCardsProps) {
  return (
    <section className="my-16" id="image-link-cards">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex w-full flex-col items-center">
          <div className="flex flex-col items-center space-y-4 text-center sm:space-y-6 md:text-center">
            <Badge
              className="rounded-none border-b-2 border-b-black border-t-0 border-l-0 border-r-0"
              variant="outline"
            >
              {eyebrow}
            </Badge>
            <h2 className="text-balance font-black text-3xl md:text-5xl">
              {title}
            </h2>
            <RichText className="text-balance font-light" richText={richText} />
          </div>

          {/* Social Media Grid */}
          {Array.isArray(cards) && cards.length > 0 && (
            <div className="mt-16 flex w-full flex-wrap justify-center gap-4 xl:gap-1">
              {cards?.map((card, idx) => (
                <CTACard
                  card={card}
                  className="w-full sm:w-[calc(50%-0.5rem)] md:w-[calc(33.333%-0.67rem)] lg:w-[calc(33.333%-0.67rem)] xl:w-[calc(25%-0.25rem)]"
                  key={card._key}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
