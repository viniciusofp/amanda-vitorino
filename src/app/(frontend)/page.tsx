import config from "@/payload.config";
import { getPayload } from "payload";

import Artigos from "@/components/Artigos";
import Rodape from "@/components/Contact";
import { CustomRichText } from "@/components/CustomRichText";
import Eixos from "@/components/Eixos";
import Experience from "@/components/Experience";
import HomeMarquee from "@/components/HomeMarquee";
import Nav from "@/components/Nav";
import Etapas from "@/components/Other";
import TargetAudience from "@/components/TargetAudience";
import { Button } from "@/components/ui/button";
import { Metadata } from "next";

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
      <Nav />
      <main className="bg-creme">
        <HomeMarquee marquee={home.marquee as []} />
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
              <p className="mb-4 text-sm font-medium tracking-wider text-neutral-500 uppercase">
                Olá, eu sou Amanda Vetorino
              </p>
              <h2 className="text-petroleo mb-4 font-serif text-[clamp(2rem,4svw,3rem)] leading-[1.1] tracking-tight text-balance">
                Consultoria Jurídica e Estratégica em Políticas Públicas
              </h2>
              <div className="prose-lg lg:prose-xl mb-8 leading-relaxed! text-pretty text-neutral-600">
                <CustomRichText data={home.hero?.lead as any}></CustomRichText>
              </div>
              <div className="grid items-center gap-3 sm:flex">
                <a href="/#formacao" className="block">
                  <Button className="w-full sm:w-auto" variant={"outline"}>
                    Conheça minha trajetória
                  </Button>
                </a>
                <a href="/#contato" className="block">
                  <Button className="w-full sm:w-auto" variant={"secondary"}>
                    Entrar em contato
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </section>
        {/* <section className="bg-petroleo text-creme w-full px-8 py-24">
            <h2 className="mx-auto font-serif text-[clamp(1.75rem,4svw,4rem)] leading-none tracking-tight text-balance lg:max-w-5/6">
              Minha missão é fortalecer a capacidade institucional de governos e
              organizações por meio de soluções jurídicas estratégicas e de
              gestão pública.
            </h2>
          </section> */}
        <Experience />
        <Eixos />
        <TargetAudience />
        <Etapas />
        <Artigos />
        <Rodape />
      </main>
    </>
  );
}
