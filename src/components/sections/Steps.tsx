import { cn } from "@/lib/utils";

export type StepsProps = {
  kicker?: string | null;
  items: {
    id?: string | null;
    title: string;
    content: string;
  }[];
};

export default function Steps({ kicker, items }: StepsProps) {
  return (
    <section id="steps" className="px-6 py-12 md:my-12">
      <div className="from-petroleo to-petroleo-900 text-creme container mx-auto rounded-3xl bg-linear-to-tr p-8 md:p-12 lg:p-16">
        {kicker ? <h2 className="sr-only">{kicker}</h2> : null}
        {kicker ? (
          <div className="mb-8 flex items-center gap-3 lg:mb-12">
            <div className="bg-rosa border-rosa-300 relative h-2 w-2 rounded-full border">
              <div className="bg-rosa border-rosa-300 absolute top-1/2 left-1/2 size-4 -translate-1/2 animate-pulse rounded-full opacity-30"></div>
            </div>
            <h2 className="text-sm leading-none font-medium tracking-wider text-neutral-200 uppercase">
              {kicker}
            </h2>
          </div>
        ) : null}
        <ol className="grid gap-10 lg:flex">
          {items.map((item, i) => {
            const isLast = i === items.length - 1;
            // O trecho que leva à última item é tracejado: "quando necessário".
            const leadsToOptional = i === items.length - 2;

            return (
              <li key={item.id} className="relative pl-14 lg:pt-14 lg:pl-0">
                <span
                  aria-hidden="true"
                  className="bg-rosa text-petroleo absolute top-0 left-0 flex h-8 w-8 items-center justify-center rounded-full font-serif text-xl font-medium"
                >
                  {i + 1}
                </span>

                {!isLast && (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "border-creme-50/30 absolute top-9 -bottom-9 left-4 w-0 border-l border-dashed",
                      "lg:top-4 lg:-right-7 lg:bottom-auto lg:left-9 lg:h-0 lg:w-auto lg:border-t lg:border-l-0",
                      leadsToOptional && "border-dashed",
                    )}
                  />
                )}

                <h3 className="text-creme-50 mb-2 font-serif text-2xl leading-tight lg:text-3xl">
                  {item.title}
                </h3>
                <p className="text-creme-200 max-w-prose leading-relaxed text-balance">
                  {item.content}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
