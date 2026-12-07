import { cn } from "@/lib/utils";

export type TargetAudienceProps = {
  kicker?: string | null;
  title: string;
  content: string;
  items: {
    id?: string | null;
    title: string;
    content: string;
  }[];
};

export default function TargetAudience({
  kicker,
  title,
  content,
  items,
}: TargetAudienceProps) {
  return (
    <section
      id="targetAudience"
      className="bg-creme px-6 py-8 pb-16 md:py-12 md:pb-20 xl:pb-24"
    >
      <div className="container mx-auto">
        {kicker ? (
          <div className="mb-4 flex items-center justify-center gap-3">
            <div className="bg-rosa border-rosa-300 relative h-2 w-2 rounded-full border">
              <div className="bg-rosa border-rosa-300 absolute top-1/2 left-1/2 size-4 -translate-1/2 animate-pulse rounded-full opacity-30"></div>
            </div>
            <h2 className="text-sm leading-none font-medium tracking-wider text-neutral-500 uppercase">
              {kicker}
            </h2>
          </div>
        ) : null}
        <h2 className="text-petroleo mb-6 text-center font-serif text-3xl leading-[1.1] tracking-tight text-balance lg:text-4xl xl:text-[clamp(2.5rem,5svh,5rem)]">
          {title}
        </h2>
        <p className="prose lg:prose-lg mx-auto mb-16 text-center leading-relaxed! text-pretty text-neutral-600 xl:text-[clamp(1rem,2.5svh,1.3rem)]">
          {content}
        </p>

        {/* Quatro áreas em quadrantes; o ponto no cruzamento marca a integração */}
        <div className="relative grid md:grid-cols-2">
          {items.map((area, i) => (
            <article
              key={area.id}
              className={cn(
                "border-creme-200 p-6 md:p-10",
                i > 0 && "border-t",
                i === 1 && "md:border-t-0 md:border-l",
                i === 3 && "md:border-l",
              )}
            >
              <h3 className="text-petroleo mb-3 text-xl leading-tight font-bold text-balance lg:text-2xl">
                {area.title}
              </h3>
              <p className="max-w-prose leading-relaxed text-pretty text-neutral-700">
                {area.content}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
