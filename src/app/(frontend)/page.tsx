import config from "@/payload.config";
import { getPayload } from "payload";

import Artigos from "@/components/sections/Artigos";
import Footer from "@/components/Footer";
import { CustomRichText } from "@/components/CustomRichText";
import Eixos from "@/components/sections/Eixos";
import Experience from "@/components/sections/Experience";
import HomeMarquee from "@/components/sections/HomeMarquee";
import Nav from "@/components/Nav";
import Steps from "@/components/sections/Steps";
import TargetAudience from "@/components/sections/TargetAudience";
import { Button } from "@/components/ui/button";
import { Metadata } from "next";
import Hero from "@/components/sections/Hero";

export type BlogPageProps = {
  searchParams: Promise<{ page: string; preview: string }>;
};

export async function generateMetadata(): Promise<Metadata> {
  const payloadConfig = await config;
  const payload = await getPayload({ config: payloadConfig });
  const blogInfo = await payload.findGlobal({ slug: "blogInfo" });

  return {
    title: `${blogInfo.name} - ${blogInfo.description}`,
    description: `${blogInfo.description}`,
  };
}
export default async function BlogPage({ searchParams }: BlogPageProps) {
  const payloadConfig = await config;
  const payload = await getPayload({ config: payloadConfig });

  const { page, preview } = await searchParams;
  // const { docs, totalPages, nextPage, prevPage } = await payload.find({
  //   collection: "posts",
  //   limit: 100,
  //   where: {
  //     or: [
  //       {
  //         _status: { equals: user && Boolean(preview) ? "draft" : "published" },
  //       },
  //       {
  //         _status: {
  //           equals: user && Boolean(preview) ? "published" : "published",
  //         },
  //       },
  //     ],
  //   },
  //   pagination: false,
  //   depth: 2,
  //   draft: user && Boolean(preview) ? true : false,
  // });
  // const { docs: categories } = await payload.find({
  //   collection: "categories",
  //   limit: 100,
  // });

  const info = await payload.findGlobal({ slug: "blogInfo" });
  const home = await payload.findGlobal({ slug: "home" });

  return (
    <>
      <main className="bg-creme">
        {home.marquee?.active && home.marquee.strings!.length > 0 ? (
          <HomeMarquee marquee={home.marquee.strings as string[]} />
        ) : null}

        <Hero {...home.hero} />
        <Experience />
        <Steps />
        <Artigos />
        <Eixos />
        <TargetAudience />
      </main>
    </>
  );
}
