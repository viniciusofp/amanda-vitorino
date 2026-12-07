import { DynamicContentLink } from "@/components/DynamicContentLink";
import Pagination from "@/components/Pagination";
import { Category } from "@/payload-types";
import config from "@/payload.config";
import { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";
import { convertLexicalToPlaintext } from "@payloadcms/richtext-lexical/plaintext";
import { Metadata } from "next";
import { getPayload } from "payload";

export type pageProps = {
  searchParams: Promise<{ p: string; preview: string }>;
};

export async function generateMetadata(): Promise<Metadata> {
  const payloadConfig = await config;
  const payload = await getPayload({ config: payloadConfig });
  const blogInfo = await payload.findGlobal({ slug: "blogInfo" });

  return {
    title: `${blogInfo.name} - Publicações - ${blogInfo.description}`,
    description: `${blogInfo.description}`,
  };
}
export default async function page({ searchParams }: pageProps) {
  const payloadConfig = await config;
  const payload = await getPayload({ config: payloadConfig });
  const { p, preview } = await searchParams;
  const res = await payload.find({
    collection: "posts",
    limit: 12,
    where: {
      _status: {
        equals: "published",
      },
    },
    sort: "-createdAt",
    page: p ? parseInt(p) : 1,
    pagination: true,
    depth: 2,
    draft: false,
  });
  const { docs, totalPages, nextPage, prevPage, totalDocs } = res;
  return (
    <main className="container mx-auto px-6 pt-8 pb-12 lg:pb-16">
      <header className="border-creme-200 flex flex-col gap-4 border-b-2 pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-serif text-4xl text-balance md:text-5xl">
            Publicações
          </h1>
          <p className="max-w-prose text-pretty text-neutral-600">
            Leia minhas publicações mais recentes.
          </p>
        </div>
        {totalDocs > 0 && (
          <p className="shrink-0 text-sm text-neutral-500">
            {totalDocs} {totalDocs === 1 ? "publicação" : "publicações"}
          </p>
        )}
      </header>
      {docs.map((doc) => {
        const plainText = convertLexicalToPlaintext({
          data: doc.content as SerializedEditorState,
        });
        const createdAt = new Date(doc.createdAt || "");
        return (
          <DynamicContentLink
            key={doc.slug}
            slug={doc.slug}
            collection="posts"
            className="group"
          >
            <article className="border-creme-300 py-8 not-first:border-t">
              <div className="text-marrom mb-3 w-fit rounded-xs bg-white px-1 py-0.5 text-[10px] font-medium tracking-widest uppercase">
                {(doc.category as Category)?.name}
              </div>
              <h1 className="mb-2 max-w-prose font-serif text-3xl text-pretty group-hover:underline">
                {doc.title}
              </h1>
              <p className="mb-4 text-xs text-neutral-600">
                Publicado em{" "}
                {createdAt.toLocaleDateString("pt-BR", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
              <p className="prose line-clamp-2 text-neutral-600">{plainText}</p>
            </article>
          </DynamicContentLink>
        );
      })}

      {res && totalPages > 1 ? (
        <div className="filters mb-8">
          <Pagination config={res} loading={false} />
        </div>
      ) : null}
    </main>
  );
}
