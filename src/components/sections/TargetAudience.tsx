import { cn } from "@/lib/utils";

export type TrajetoriaProps = {};

const areas = [
  {
    titulo: "Poder Legislativo",
    texto:
      "Assessoria parlamentar. Orçamento participativo, transparência, acompanhamento da atividade legislativa e elaboração de projetos de lei e outras proposições.",
  },
  {
    titulo: "Administração Pública",
    texto:
      "Secretaria Municipal de Cultura. Gestão pública, formulação e implementação de políticas culturais e apoio à estruturação de instrumentos de gestão.",
  },
  {
    titulo: "Cultura e Fomento Público",
    texto:
      "Spcine. Implementação da Lei Paulo Gustavo e da Política Nacional Aldir Blanc: editais, seleção, execução e prestação de contas.",
  },
  {
    titulo: "Sociedade Civil e Advocacy",
    texto:
      "Atuação em advocacy, litigância estratégica e incidência institucional, incluindo projetos de lei e propostas legislativas para defesa de direitos e aprimoramento de políticas públicas.",
  },
];

export default function Trajetoria(props: TrajetoriaProps) {
  return (
    <section
      id="publicos-alvo"
      className="bg-creme px-6 py-8 pb-16 md:py-12 md:pb-20 xl:pb-24"
    >
      <div className="container mx-auto">
        <div className="mb-4 flex items-center justify-center gap-3">
          <div className="bg-rosa border-rosa-300 relative h-2 w-2 rounded-full border">
            <div className="bg-rosa border-rosa-300 absolute top-1/2 left-1/2 size-4 -translate-1/2 animate-pulse rounded-full opacity-30"></div>
          </div>
          <h2 className="text-sm leading-none font-medium tracking-wider text-neutral-500 uppercase">
            Públicos-alvo
          </h2>
        </div>
        <h2 className="text-petroleo mb-6 text-center font-serif text-3xl leading-[1.1] tracking-tight text-balance lg:text-4xl xl:text-[clamp(2.5rem,5svh,5rem)]">
          Articulação entre setores
        </h2>
        <p className="prose lg:prose-lg mx-auto mb-16 text-center leading-relaxed! text-pretty text-neutral-600 xl:text-[clamp(1rem,2.5svh,1.3rem)]">
          Capacidade de integrar perspectivas de governos, mandatos
          parlamentares e organizações da sociedade civil, transformando
          demandas em políticas, normas e estratégias institucionais.
        </p>

        {/* Quatro áreas em quadrantes; o ponto no cruzamento marca a integração */}
        <div className="relative grid md:grid-cols-2">
          {areas.map((area, i) => (
            <article
              key={area.titulo}
              className={cn(
                "border-marrom/25 p-6 md:p-10",
                i > 0 && "border-t",
                i === 1 && "md:border-t-0 md:border-l",
                i === 3 && "md:border-l",
              )}
            >
              <h3 className="text-petroleo mb-3 text-xl leading-tight font-bold text-balance lg:text-2xl">
                {area.titulo}
              </h3>
              <p className="max-w-prose leading-relaxed text-pretty text-neutral-700">
                {area.texto}
              </p>
            </article>
          ))}
          <div
            aria-hidden="true"
            className="bg-rosa border-rosa-300 absolute top-1/2 left-1/2 hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border md:block"
          />
        </div>
      </div>
    </section>
  );
}
