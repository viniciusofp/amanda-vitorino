import { getPayload } from "payload";

import { CustomRichText } from "@/components/CustomRichText";
import { DynamicContentLink } from "@/components/DynamicContentLink";
import PreviewAlert from "@/components/PreviewAlert";
import { RefreshRouteOnSave } from "@/components/RefreshRouteOnSave";
import { Category } from "@/payload-types";
import config from "@/payload.config";
import { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";
import { convertLexicalToPlaintext } from "@payloadcms/richtext-lexical/plaintext";
import { Metadata } from "next";
import { headers as getHeaders } from "next/headers";
import Link from "next/link";

export type BlogPostProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ preview?: string }>;
};

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "America/Sao_Paulo",
});

const timeFormatter = new Intl.DateTimeFormat("pt-BR", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "America/Sao_Paulo",
});

function getPlainText(content: unknown) {
  if (!content) return "";

  return convertLexicalToPlaintext({
    data: content as SerializedEditorState,
  }).replaceAll("&nbsp;", " ");
}

// Usada pelos metadados e pela página: rascunhos só para quem está logado
async function findPost({ params, searchParams }: BlogPostProps) {
  const payload = await getPayload({ config: await config });
  const { slug } = await params;
  const { preview } = await searchParams;
  const { user } = await payload.auth({ headers: await getHeaders() });
  const isDraft = Boolean(user && preview);

  const { docs } = await payload.find({
    collection: "posts",
    where: {
      slug: { equals: slug },
      _status: { equals: isDraft ? "draft" : "published" },
    },
    limit: 1,
    depth: 1,
    draft: isDraft,
  });

  return { payload, post: docs[0], preview };
}

export async function generateMetadata(
  props: BlogPostProps,
): Promise<Metadata> {
  const { payload, post, preview } = await findPost(props);
  if (!post) return {};

  const blogInfo = await payload.findGlobal({ slug: "blogInfo" });
  const createdAt = new Date(post.createdAt);
  const heading =
    post.title ||
    `${dateFormatter.format(createdAt)} - ${timeFormatter.format(createdAt)}`;
  const plaintext = getPlainText(post.content);

  return {
    title: `${preview ? "PREVIEW: " : ""}${heading} - ${blogInfo.name} - ${blogInfo.description}`,
    description:
      plaintext.length > 160 ? `${plaintext.slice(0, 154)} (...)` : plaintext,
  };
}

export default async function BlogPost(props: BlogPostProps) {
  const { payload, post, preview } = await findPost(props);

  if (!post)
    return (
      <div className="mx-auto max-w-3xl px-6 py-16">
        <p>Publicação não encontrada.</p>
        <Link href="/blog" className="font-medium hover:underline">
          Voltar para Publicações
        </Link>
      </div>
    );

  const { docs: suggestions } = await payload.find({
    collection: "posts",
    where: {
      id: { not_equals: post.id },
      _status: { equals: "published" },
    },
    sort: "-createdAt",
    limit: 2,
    depth: 1,
    draft: false,
  });

  const category = (post.category as Category | undefined)?.name;

  return (
    <div>
      {preview ? (
        <>
          <RefreshRouteOnSave />
          <PreviewAlert />
        </>
      ) : null}

      <div className="mx-auto w-full max-w-3xl px-6 py-10 lg:py-16">
        <nav className="mb-10">
          <Link
            href="/blog"
            className="text-sm font-medium text-neutral-600 underline-offset-4 hover:underline"
          >
            <span aria-hidden="true">← </span>
            Voltar para Publicações
          </Link>
        </nav>

        <article>
          <header className="border-creme-200 mb-8 border-b pb-6">
            {category && (
              <div className="text-marrom mb-3 w-fit rounded-xs bg-white px-1 py-0.5 text-[10px] font-medium tracking-widest uppercase">
                {category}
              </div>
            )}
            <h1 className="mb-4 font-serif text-3xl text-balance sm:text-4xl md:text-5xl">
              {post.title}
            </h1>
            <p className="text-sm text-neutral-500">
              Publicado em{" "}
              <time dateTime={post.createdAt}>
                {dateFormatter.format(new Date(post.createdAt))}
              </time>
            </p>
          </header>

          <div className="prose lg:prose-lg mx-auto">
            <CustomRichText data={post.content as any} />
          </div>
        </article>

        {suggestions.length > 0 && (
          <aside className="border-creme-200 mt-16 border-t-2 pt-8">
            <div className="mb-8 flex items-center gap-3">
              <div className="bg-rosa border-rosa-300 relative h-2 w-2 rounded-full border">
                <div className="bg-rosa border-rosa-300 absolute top-1/2 left-1/2 size-4 -translate-1/2 animate-pulse rounded-full opacity-30"></div>
              </div>
              <h2 className="text-sm leading-none font-medium tracking-wider text-neutral-500 uppercase">
                Leia também
              </h2>
            </div>
            <ul className="grid gap-8 sm:grid-cols-2">
              {suggestions.map((item) => (
                <li key={item.id} className="grid">
                  <DynamicContentLink slug={item.slug} collection="posts">
                    <article className="group flex h-full flex-col">
                      {item.category && (
                        <div className="text-marrom mb-3 w-fit rounded-xs bg-white px-1 py-0.5 text-[10px] font-medium tracking-widest uppercase">
                          {(item.category as Category).name}
                        </div>
                      )}
                      <h3 className="font-serif text-xl text-pretty underline-offset-4 group-hover:underline">
                        {item.title}
                      </h3>
                      <p className="mt-2 mb-3 line-clamp-3 text-sm text-neutral-600">
                        {getPlainText(item.content)}
                      </p>
                      <time
                        dateTime={item.createdAt}
                        className="mt-auto text-xs text-neutral-500"
                      >
                        {dateFormatter.format(new Date(item.createdAt))}
                      </time>
                    </article>
                  </DynamicContentLink>
                </li>
              ))}
            </ul>
          </aside>
        )}
      </div>
    </div>
  );
}
