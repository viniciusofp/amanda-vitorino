import { cn } from "@/lib/utils";

export type ArtigosProps = {};

type Artigo = {
  titulo: string;
  url: string;
  data?: string; // ex.: "out. de 2026"
  excerpt?: string; // chamada curta; aparece só se preenchida
};

// ATENÇÃO: os títulos abaixo foram deduzidos dos links (o LinkedIn bloqueia
// leitura automática). Confira e ajuste título, data e resumo de cada artigo.
const artigos: Artigo[] = [
  {
    titulo: "A contribuição dos setores de RH's para o racismo estrutural.",
    url: "https://www.linkedin.com/pulse/contribui%C3%A7%C3%A3o-dos-setores-de-rhs-para-o-racismo-amanda-vitorino/",
    excerpt: `É sempre difícil abordar questões raciais no Brasil. Mas isso se torna ainda mais difícil quando nós pessoas negras denunciamos o racismo que não deriva do xingamento, da agressão.

Os brasileiros admitem apenas o racismo de repulsa (que mobiliza as redes sociais e vira trending topics), mas não aceitam quando os corrigimos em suas as expressões racistas - que devem ser abolidas de nosso vocabulário cotiano ("serviço de preto", "a coisa tá preta" , "denegrir" e tantas outras). Afinal, por aqui, o racista é sempre o outro.`,
  },
  {
    titulo:
      "Eu achava que precisava de mais clientes. Descobri que, antes disso, precisava organizar melhor o escritório que eu já tinha.",
    url: "https://www.linkedin.com/pulse/eu-achava-que-precisava-de-mais-clientes-descobri-o-vitorino-melonio-njhef/",
    excerpt: `Essa talvez seja a principal mudança de perspectiva que a Aceleradora de Escritórios da OAB SP me trouxe até aqui.

Em julho deste ano, fui uma das 35 pessoas selecionadas, entre mais de 400 advogados inscritos de todo o Estado de São Paulo, para participar do programa.

São quatro meses de imersão em temas como Legal Ops, gestão financeira, liderança, gestão de equipes, empreendedorismo, precificação e marketing jurídico, criada pela Daniela Magalhães.

`,
  },
];

const PERFIL_LINKEDIN = "https://www.linkedin.com/in/amanda-vitorino-melonio/";

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export default function Artigos(props: ArtigosProps) {
  return (
    <section className="bg-creme px-6 py-16 md:py-24">
      <div className="container mx-auto">
        <div className="border-marrom mb-10 flex flex-col gap-4 border-t pt-8 md:mb-14 md:flex-row md:items-end md:justify-between">
          <h2 className="text-petroleo font-serif text-3xl leading-[1.1] tracking-tight text-balance lg:text-4xl xl:text-5xl">
            Artigos
          </h2>
          <a
            href={PERFIL_LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            className="text-petroleo decoration-marrom-300 hover:decoration-petroleo w-fit text-sm font-medium underline underline-offset-4 transition-colors"
          >
            Ver perfil no LinkedIn
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
        </div>

        <ul className="grid gap-6 gap-8 md:grid-cols-2">
          {artigos.map((artigo) => (
            <li key={artigo.url} className="flex">
              <a href={artigo.url} target="_blank" rel="noopener noreferrer">
                <div>
                  <p className="text-marrom mb-4 text-sm font-medium">
                    Artigo
                    {artigo.data ? ` · ${artigo.data}` : ""}
                  </p>
                  <h3 className="text-petroleo font-serif text-xl leading-[1.15] tracking-tight text-balance lg:text-2xl">
                    {artigo.titulo}
                  </h3>
                  {artigo.excerpt && (
                    <p className="mt-4 line-clamp-2 max-w-prose leading-relaxed text-pretty text-neutral-600">
                      {artigo.excerpt}
                    </p>
                  )}
                </div>

                <p className="text-petroleo mt-3 flex items-center justify-between gap-4 text-sm font-medium">
                  Ler no LinkedIn
                  <span className="sr-only"> (abre em nova aba)</span>
                </p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
