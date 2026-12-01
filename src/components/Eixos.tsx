"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";

export type AtuacaoProps = {};

const eixos = [
  {
    titulo: "Políticas Públicas",
    descricao: "Formulação, implementação, monitoramento e avaliação.",
  },
  {
    titulo: "Governança Jurídica",
    descricao:
      "Segurança jurídica, gestão de riscos, pareceres estratégicos e suporte decisório.",
  },
  {
    titulo: "Processo Legislativo",
    descricao:
      "Projetos de lei, técnica legislativa, monitoramento e assessoramento parlamentar.",
  },
  {
    titulo: "Cultura e Fomento Público",
    descricao:
      "Editais, programas de incentivo, instrumentos jurídicos e financiamento público.",
  },
  {
    titulo: "Inteligência Institucional",
    descricao:
      "Diagnósticos, análise normativa e produção de informações estratégicas.",
  },
];

// Vértices do pentágono (o primeiro no topo), em um viewBox 240x240.
const CENTER = 120;
const RADIUS = 88;
const vertices = eixos.map((_, i) => {
  const angle = ((-90 + i * 72) * Math.PI) / 180;
  return {
    x: CENTER + RADIUS * Math.cos(angle),
    y: CENTER + RADIUS * Math.sin(angle),
  };
});

// Todas as ligações entre pares de vértices: cada eixo conversa com os outros quatro.
const links = vertices.flatMap((_, a) =>
  vertices.slice(a + 1).map((_, k) => [a, a + 1 + k] as const),
);

export default function Atuacao(props: AtuacaoProps) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="eixos" className="px-6 py-8 md:py-12">
      <div className="from-marrom-700 to-marrom-600 text-creme container mx-auto rounded-3xl bg-linear-to-tr p-8 md:p-12">
        {/* Introdução centralizada */}
        <div className="mx-auto flex flex-col items-center text-center">
          <svg
            viewBox="0 0 240 240"
            className="hidden h-auto w-full max-w-64 md:block"
            aria-hidden="true"
          >
            {links.map(([a, b]) => {
              const highlighted = active === a || active === b;
              return (
                <line
                  id={`${a}-${b}`}
                  key={`${a}-${b}`}
                  x1={vertices[a].x}
                  y1={vertices[a].y}
                  x2={vertices[b].x}
                  y2={vertices[b].y}
                  strokeWidth={highlighted ? 1.5 : 1}
                  className={`transition-colors duration-300 motion-reduce:transition-none ${
                    highlighted
                      ? "stroke-rosa-300"
                      : a === b - 1 || (a === 0 && b === vertices.length - 1)
                        ? "stroke-white/15"
                        : "stroke-transparent"
                  }`}
                />
              );
            })}
            {vertices.map((v, i) => (
              <circle
                key={i}
                cx={v.x}
                cy={v.y}
                r={active === i ? 7 : 5}
                strokeWidth={1.5}
                className={`transition-all duration-300 motion-reduce:transition-none ${
                  active === i
                    ? "fill-creme stroke-rosa"
                    : "fill-rosa stroke-white"
                }`}
              />
            ))}
          </svg>
          <h2 className="text-creme mb-6 font-serif text-3xl leading-[1.1] tracking-tight text-balance lg:text-4xl xl:text-[clamp(2.5rem,5svh,5rem)]">
            Atuação em 5 eixos
          </h2>
          <div className="prose lg:prose-lg mx-auto leading-relaxed! text-pretty text-white xl:text-[clamp(1rem,2.5svh,1.3rem)]">
            Desenvolvo soluções para fortalecer a governança pública, apoiar a
            tomada de decisão e qualificar a atuação institucional. Minha
            atuação se organiza em cinco eixos integrados:
          </div>
        </div>

        {/* Eixos: coluna única no mobile/tablet, cinco colunas em telas grandes */}
        <ul className="mt-10 grid justify-center md:mt-14 lg:grid-cols-5">
          {eixos.map((eixo, i) => (
            <li
              key={eixo.titulo}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              className={cn(
                "border-marrom-600 mx-auto w-full max-w-prose py-6 text-center lg:px-2 lg:py-2",
                i > 0 && "border-t lg:border-t-0 lg:border-l",
              )}
            >
              <h3
                className={cn(
                  "mb-2 text-base leading-tight font-bold text-balance transition-colors duration-300 motion-reduce:transition-none lg:text-base 2xl:text-lg",
                  active === i ? "text-rosa" : "text-creme-50",
                )}
              >
                {eixo.titulo}
              </h3>
              <p className="text-xs leading-normal text-pretty text-white/90 md:text-xs 2xl:text-sm">
                {eixo.descricao}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
