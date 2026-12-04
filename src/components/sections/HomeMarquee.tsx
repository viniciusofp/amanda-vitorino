import React from "react";
import Marquee from "react-fast-marquee";

export type HomeMarqueeProps = {
  marquee: string[];
};

export default async function HomeMarquee({ marquee }: HomeMarqueeProps) {
  if (!marquee) return null;
  return (
    <section className="bg-marrom text-creme border-marrom-700 z-5 grid w-full items-center justify-center border py-2 text-[clamp(0.8rem,1.2svw,1rem)]">
      <Marquee speed={40}>
        <p className="pl-2 tracking-wide uppercase">
          {marquee?.map((word, i) => (
            <React.Fragment key={word + i}>
              {word}
              <span className="mx-2 inline-block"> · </span>
            </React.Fragment>
          ))}
          {marquee?.map((word, i) => (
            <React.Fragment key={word + i + "a"}>
              {word}
              <span className="mx-2 inline-block"> · </span>
            </React.Fragment>
          ))}
          {marquee?.map((word, i) => (
            <React.Fragment key={word + i + "b"}>
              {word}
              <span className="mx-2 inline-block"> · </span>
            </React.Fragment>
          ))}
        </p>
      </Marquee>
    </section>
  );
}
