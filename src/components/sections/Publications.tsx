import { DynamicContentLink } from "@/components/DynamicContentLink";
import { Category } from "@/payload-types";
import config from "@/payload.config";
import { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";
import { convertLexicalToPlaintext } from "@payloadcms/richtext-lexical/plaintext";
import Link from "next/link";
import { getPayload } from "payload";

const PERFIL_LINKEDIN = "https://www.linkedin.com/in/amanda-vitorino-melonio/";

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "America/Sao_Paulo",
});

function getPlainText(content: unknown) {
  if (!content) return "";

  return convertLexicalToPlaintext({
    data: content as SerializedEditorState,
  }).replaceAll("&nbsp;", " ");
}

const linkClassName =
  "text-petroleo decoration-marrom-300 hover:decoration-petroleo w-fit text-sm font-medium underline underline-offset-4 transition-colors";

export default async function Publications() {
  const payload = await getPayload({ config: await config });

  const { docs: posts } = await payload.find({
    collection: "posts",
    where: { _status: { equals: "published" } },
    sort: "-createdAt",
    limit: 4,
    depth: 1, // necessário para trazer o nome da categoria
    draft: false,
  });

  return (
    <section className="bg-creme my-12 px-6">
      <div className="container mx-auto">
        <div className="mb-10 flex flex-col gap-4 pt-8 md:mb-14 md:flex-row md:items-end md:justify-between">
          <Link href="/blog">
            <h2 className="text-petroleo hover:text-petroleo-800 font-serif text-3xl leading-[1.1] tracking-tight text-balance lg:text-4xl xl:text-5xl">
              Publicações
            </h2>
          </Link>
          <div className="flex flex-wrap gap-6">
            <Link href="/blog" className={linkClassName}>
              Ver todas as publicações
            </Link>
          </div>
        </div>

        {posts.length === 0 ? (
          <p className="text-neutral-600">Ainda não há publicações.</p>
        ) : (
          <ul className="grid gap-8 gap-y-16 sm:grid-cols-2">
            {posts.map((item) => (
              <li key={item.id} className="grid">
                <DynamicContentLink slug={item.slug} collection="posts">
                  <article className="group flex h-full flex-col">
                    {item.category && (
                      <div className="text-marrom mb-3 w-fit rounded-xs bg-white px-1 py-0.5 text-[10px] font-medium tracking-widest uppercase">
                        {(item.category as Category).name}
                      </div>
                    )}
                    <h3 className="text-petroleo font-serif text-xl text-pretty underline-offset-4 group-hover:underline md:text-2xl lg:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 mb-3 line-clamp-3 text-sm text-neutral-600 lg:mt-4 lg:text-base">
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
        )}
      </div>
    </section>
  );
}
