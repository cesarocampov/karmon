import { Badge } from "@workspace/ui/components/badge";

import type { PagebuilderType } from "@/types";

import { RichText } from "../elements/rich-text";
import { SanityIcon } from "../elements/sanity-icon";

type FeatureCardsWithIconProps = PagebuilderType<"featureCardsIcon">;

type FeatureCardProps = {
  card: NonNullable<FeatureCardsWithIconProps["cards"]>[number];
};

function FeatureCard({ card }: FeatureCardProps) {
  const { icon, title, richText } = card ?? {};
  return (
    <div className="bg-accent border-b-4 border-black p-8 md:min-h-[300px] md:p-8">
      <span className="mb-9 flex w-fit items-center justify-center rounded-full bg-background p-3">
        <SanityIcon icon={icon} />
      </span>

      <div>
        <h3 className="mb-2 font-black text-lg md:text-2xl">{title}</h3>
        <RichText
          className="text-balance font-light text-black/90 text-sm leading-7 md:text-[16px] dark:text-neutral-300"
          richText={richText}
        />
      </div>
    </div>
  );
}

export function FeatureCardsWithIcon({
  eyebrow,
  title,
  richText,
  cards,
}: FeatureCardsWithIconProps) {
  return (
    // <section className="my-6 md:my-16" id="features">
    //   <div className="container mx-auto px-4 md:px-6">
    //     <div className="flex w-full flex-col items-center">
    //       <div className="flex flex-col items-left space-y-4 text-left sm:space-y-6 md:text-center">
    //         <Badge className="rounded-none border-b-2 border-b-black border-t-0 border-l-0 border-r-0" variant="outline">{eyebrow}</Badge>
    //         <h2 className="font-black text-3xl md:text-5xl">{title}</h2>
    //         <RichText
    //           className="max-w-3xl text-balance font-light"
    //           richText={richText}
    //         />
    //       </div>
    //     </div>
    //     <div className="mx-auto mt-20 grid gap-8 lg:grid-cols-3">
    //       {cards?.map((card, index) => (
    //         <FeatureCard
    //           card={card}
    //           key={`FeatureCard-${card?._key}-${index}`}
    //         />
    //       ))}
    //     </div>
    //   </div>
    // </section>
    <section className="container my-8 md:my-16 mx-auto p-6 grid gap-y-12 md:grid-cols-12 md:gap-x-6 md:gap-y-0">
      <div className="md:col-span-6 lg:col-span-5">
        <Badge
          className="rounded-none border-b-2 border-b-black border-t-0 border-l-0 border-r-0"
          variant="outline"
        >
          {eyebrow}
        </Badge>
        <h2 className="font-black text-3xl md:text-5xl">{title}</h2>
        <RichText
          className="max-w-3xl text-balance font-light"
          richText={richText}
        />
      </div>
      <div className="grid gap-y-5 md:col-span-6 md:gap-y-[1.875rem] lg:col-start-7">
        {cards?.map((card, index) => (
          <FeatureCard card={card} key={`FeatureCard-${card?._key}-${index}`} />
        ))}
      </div>
    </section>
  );
}
