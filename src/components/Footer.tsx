import config from "@/payload.config";
import { getPayload } from "payload";

import { cn } from "@/lib/utils";
import Link from "next/link";

export type FooterProps = {};

export default async function Footer(props: FooterProps) {
  const payloadConfig = await config;
  const payload = await getPayload({ config: payloadConfig });
  const blogInfo = await payload.findGlobal({ slug: "blogInfo" });

  return (
    <footer
      id="footer"
      className="bg-rosa text-petroleo relative overflow-hidden px-6 pt-16 pb-8 md:pt-24"
    >
      <div className="relative container mx-auto">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <div>
            <h2 className="mb-8 font-serif text-5xl leading-[0.95] tracking-tight text-balance md:text-7xl xl:text-8xl">
              {blogInfo.footer.title}{" "}
            </h2>
            <p className="max-w-xl text-lg leading-relaxed text-pretty lg:text-xl">
              {blogInfo.footer.content}
            </p>
          </div>

          <ul className="self-end">
            {blogInfo.footer.contactForms?.map((form) => (
              <li key={form.id} className="border-rosa-300 not-first:border-t">
                <a
                  href={form.url || ""}
                  className={cn(
                    "group -mx-4 block rounded-xs px-4 py-5 transition-colors duration-300 motion-reduce:transition-none",
                    "hover:bg-petroleo hover:text-rosa focus-visible:bg-petroleo focus-visible:text-rosa focus-visible:outline-none",
                  )}
                >
                  <span className="mb-1 block text-sm font-medium opacity-70">
                    {form.label}
                  </span>
                  <span className="block font-serif text-lg leading-tight wrap-break-word xl:text-xl">
                    {form.value}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-rosa-300 text-petroleo mt-16 flex flex-wrap gap-1.5 border-t pt-6 text-xs md:mt-24 md:justify-between lg:text-sm">
          <p>
            © {new Date().getFullYear()} Amanda Vitorino Melonio. Todos os
            direitos reservados.
          </p>
          <p className="text-petroleo/70 text-xs md:tracking-wider md:uppercase">
            Desenvolvido por{" "}
            <Link
              href="https://www.viniciusofp.com.br"
              className="text-petroleo font-bold"
            >
              viniciusofp
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
