"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { CustomRichText } from "../CustomRichText";

export type HeroProps = {
  kicker?: string | null;
  title: string;
  content: any;
  buttons?:
    | {
        label: string;
        variant: "link" | "default" | "outline" | "secondary" | "ghost";
        url: string;
      }[]
    | null;
};

export default function Hero(props: HeroProps) {
  const { kicker, title, content, buttons } = props;
  return (
    <section id="hero" className="bg-creme">
      <div className="container mx-auto grid w-full items-center gap-8 px-6 py-8 md:flex md:py-12">
        <div className="relative aspect-square overflow-hidden rounded-xs md:aspect-3/4">
          <img
            src={"/amanda.jpg"}
            alt={
              "Amanda Vitorino - Advogada - Consultoria Jurídica e Estratégica em Políticas Públicas"
            }
            className="h-full w-full object-cover object-top md:object-center"
          />
        </div>
        <div className="">
          {kicker ? (
            <p className="mb-4 text-sm font-medium tracking-wider text-neutral-500 uppercase">
              {kicker}
            </p>
          ) : null}

          <h2 className="text-petroleo mb-4 font-serif text-[clamp(2rem,4svw,3rem)] leading-[1.1] tracking-tight text-balance">
            {title}
          </h2>
          <div className="prose-lg lg:prose-xl mb-8 max-w-4xl leading-relaxed! text-pretty text-neutral-600">
            <CustomRichText data={content as any} />
          </div>
          {buttons && buttons.length > 0 ? (
            <div className="grid items-center gap-3 sm:flex">
              {buttons.map((button, i) => (
                <Link
                  key={button.label + i}
                  href={button.url}
                  className="block"
                >
                  <Button className="w-full sm:w-auto" variant={button.variant}>
                    {button.label}
                  </Button>
                </Link>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
