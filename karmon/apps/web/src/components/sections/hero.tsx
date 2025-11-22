import { Badge } from "@workspace/ui/components/badge";

import type { PagebuilderType } from "@/types";

import { RichText } from "../elements/rich-text";
import { SanityButtons } from "../elements/sanity-buttons";
import { SanityImage } from "../elements/sanity-image";

type HeroBlockProps = PagebuilderType<"hero">;

export function HeroBlock({
  title,
  buttons,
  badge,
  image,
  richText,
}: HeroBlockProps) {
  return (
    <section className="h-dvh w-auto max-h-[80rem] relative">
      <div className="absolute inset-0 overflow-hidden">
        {image && (
          <SanityImage
            image={image}
            alt={title ?? "Hero background"}
            className="h-full w-full object-cover object-center"
            width={1920}
            height={1080}
            loading="eager"
            fetchPriority="high"
            style={{ height: "100%", width: "100%" }}
          />
        )}
      </div>
      <div className="max-w-[120rem] mx-auto h-full relative">
        <div className="h-full w-full flex flex-col relative space-y-6">
          <div className="absolute bottom-20 left-6 right-6 md:left-6 lg:left-16 md:max-w-xl lg:max-w-3xl mt-auto mb-0 text-white bg-accent border-b-4 border-black p-6">
            <span className="font-light text-sm text-black">
              {badge}
            </span>
            <h1 className="text-3xl md:text-5xl font-black text-black mb-6">
              {title}
            </h1>

            <RichText
              richText={richText}
              className="font-light text-sm text-black mb-6"
            />
            <div className="md:flex-row flex-col flex gap-4">
              <SanityButtons
                buttons={buttons}
                buttonClassName="w-full sm:w-auto rounded-none"
                className="w-full sm:w-fit grid gap-2 sm:grid-flow-col lg:justify-start"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
