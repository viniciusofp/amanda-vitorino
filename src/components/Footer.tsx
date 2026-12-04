import { cn } from "@/lib/utils";
import Link from "next/link";

export type FooterProps = {};

const contatos = [
  {
    rotulo: "Telefone",
    texto: "+55 11 96063-3137",
    href: "tel:+5511960633137",
  },
  {
    rotulo: "E-mail",
    texto: "amanda@vitorinomelonioadv.com.br",
    href: "mailto:amanda@vitorinomelonioadv.com.br",
  },
  {
    rotulo: "Linkedin",
    texto: "linkedin.com/in/amanda-vitorino-melonio",
    href: "https://www.linkedin.com/in/amanda-vitorino-melonio/",
  },
  {
    rotulo: "Instagram",
    texto: "@dra.amanda.vitorino",
    href: "https://instagram.com/dra.amanda.vitorino",
    externo: true,
  },
];

export default function Footer(props: FooterProps) {
  return (
    <footer
      id="contact"
      className="bg-rosa text-petroleo relative overflow-hidden px-6 pt-16 pb-8 md:pt-24"
    >
      <div className="relative container mx-auto">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <div>
            <h2 className="mb-8 font-serif text-5xl leading-[0.95] tracking-tight text-balance md:text-7xl xl:text-8xl">
              Vamos conversar?
            </h2>
            <p className="max-w-xl text-lg leading-relaxed text-pretty lg:text-xl">
              Se a sua organização, coletivo, prefeitura, órgão público ou
              mandato busca apoio para estruturar políticas públicas, qualificar
              processos legislativos ou desenvolver soluções institucionais com
              segurança jurídica, vamos conversar.
            </p>
          </div>

          <ul className="self-end">
            {contatos.map((contato) => (
              <li key={contato.rotulo} className="border-petroleo/20 border-t">
                <a
                  href={contato.href}
                  {...(contato.externo && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  })}
                  className={cn(
                    "group -mx-4 block rounded-2xl px-4 py-5 transition-colors duration-300 motion-reduce:transition-none",
                    "hover:bg-petroleo hover:text-rosa focus-visible:bg-petroleo focus-visible:text-rosa focus-visible:outline-none",
                  )}
                >
                  <span className="mb-1 block text-sm font-medium opacity-70">
                    {contato.rotulo}
                  </span>
                  <span className="block font-serif text-lg leading-tight wrap-break-word xl:text-xl">
                    {contato.texto}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-petroleo/20 mt-16 border-t pt-6 text-sm md:mt-24">
          <p>
            © {new Date().getFullYear()} Amanda Vitorino Melonio. Todos os
            direitos reservados. Desenvolvido por{" "}
            <Link href="https://www.viniciusofp.com.br" className="font-bold">
              viniciusofp
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
