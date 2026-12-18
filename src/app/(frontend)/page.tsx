import config from "@/payload.config";
import { getPayload } from "payload";

import Publications from "@/components/sections/Publications";
import Experience from "@/components/sections/Experience";
import Fields from "@/components/sections/Fields";
import Hero from "@/components/sections/Hero";
import HomeMarquee from "@/components/sections/HomeMarquee";
import Steps from "@/components/sections/Steps";
import TargetAudience from "@/components/sections/TargetAudience";
import { Metadata } from "next";

export type BlogPageProps = {};

export async function generateMetadata(): Promise<Metadata> {
  const payloadConfig = await config;
  const payload = await getPayload({ config: payloadConfig });
  const blogInfo = await payload.findGlobal({ slug: "blogInfo" });

  return {
    title: `${blogInfo.name} - ${blogInfo.description}`,
    description: `${blogInfo.description}`,
  };
}
export default async function Homepage({}: BlogPageProps) {
  const payloadConfig = await config;
  const payload = await getPayload({ config: payloadConfig });

  const home = await payload.findGlobal({ slug: "home" });

  return (
    <>
      <main className="bg-creme">
        {home.marquee?.active &&
        home.marquee.strings &&
        home.marquee.strings?.length > 0 ? (
          <HomeMarquee marquee={home.marquee.strings as string[]} />
        ) : null}

        <Hero {...home.hero} />

        {home.experience?.active &&
        home.experience.experiences &&
        home.experience.experiences?.length > 0 ? (
          <Experience {...home.experience} />
        ) : null}
        {home.steps?.active &&
        home.steps.items &&
        home.steps.items?.length > 0 ? (
          <Steps {...home.steps} />
        ) : null}
        <Publications />

        {home.fields?.active && home.fields.items?.length > 0 ? (
          <Fields {...home.fields} />
        ) : null}

        {home.targetAudience?.active &&
        home.targetAudience.items &&
        home.targetAudience.items!.length > 0 ? (
          <TargetAudience {...home.targetAudience} />
        ) : null}
      </main>
    </>
  );
}
