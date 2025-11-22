import { Badge } from "@workspace/ui/components/badge";

import type { PagebuilderType } from "@/types";

import { RichText } from "../elements/rich-text";
import { SanityButtons } from "../elements/sanity-buttons";

export type CTABlockProps = PagebuilderType<"cta">;

export function CTABlock({ richText, title, eyebrow, buttons }: CTABlockProps) {
  return (
    <section className="my-6 md:my-16" id="features">
      <div className="container mx-auto px-4 md:px-8">
        <div className="border-b-4 border-black bg-accent px-6 py-16 md:px-12 md:py-20">
          <div className="mx-auto max-w-3xl space-y-8 text-center">
            {eyebrow && (
              <Badge
                className="rounded-none border-b-2 border-b-black border-t-0 border-l-0 border-r-0 bg-background text-black"
                variant="outline"
              >
                {eyebrow}
              </Badge>
            )}
            <h2 className="text-balance font-black text-3xl text-black md:text-5xl">
              {title}
            </h2>
            <div className="font-light text-black/80 text-lg">
              <RichText className="text-balance" richText={richText} />
            </div>
            <div className="flex justify-center">
              <SanityButtons
                buttonClassName="w-full sm:w-auto rounded-none"
                buttons={buttons}
                className="mb-8 grid w-full gap-2 sm:w-fit sm:grid-flow-col lg:justify-start"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
