"use client";

import { ExternalLink } from "lucide-react";
import { Fragment } from "react";

export type ExperienceProps = {};

let data = {
  experiencias: [
    {
      cargo: "Coordenadora do Projeto PUCAM",
      empresa: "Instituto AzMina",
      tipo_vinculo: "Autônomo",
      periodo: {
        inicio: "2025-01",
        fim: "2026-04",
        duracao: "1 ano 4 meses",
      },
      local: "São Paulo, Brasil",
      modalidade: "Híbrido",
      descricao: [
        "Coordenação institucional do Projeto PUCAM, com atuação na articulação com órgãos do governo federal, instituições públicas e atores estratégicos da sociedade civil.",
        "Desenvolvimento de estratégias de relacionamento institucional, acompanhamento de agendas públicas e apoio à implementação de iniciativas voltadas à participação social e direitos humanos.",
        "Atuação na interlocução com stakeholders e no suporte à construção de ações de incidência institucional e fortalecimento de políticas públicas.",
      ],
      competencias: [],
    },
    {
      cargo: "Consultora Jurídica Regulatória - Setor de Bets",
      empresa: "GD Consulting Services Inc.",
      tipo_vinculo: "Freelance",
      periodo: {
        inicio: "2025-01",
        fim: "2025-02",
        duracao: "2 meses",
      },
      local: "São Paulo, São Paulo, Brasil",
      modalidade: "No local",
      descricao: [
        "Atuação em análise regulatória e adequação normativa no setor de apostas de quota fixa (Bets), com foco na implementação de diretrizes alinhadas às regulamentações da Secretaria de Prêmios e Apostas.",
        "Desenvolvimento de estratégias de conformidade regulatória, incluindo análise de normativas, elaboração de planos de adequação e suporte técnico para mitigação de riscos institucionais e regulatórios.",
        "Acompanhamento de mudanças regulatórias e interlocução com stakeholders para alinhamento às exigências legais e regulatórias do setor.",
      ],
      competencias: ["Política pública", "Gestão de Stakeholders"],
    },
    {
      cargo: "Advogada | Advocacy e Direitos Humanos",
      empresa: "Rede Liberdade",
      tipo_vinculo: "Autônomo",
      periodo: {
        inicio: "2023-08",
        fim: "2025-01",
        duracao: "1 ano 6 meses",
      },
      local: "São Paulo, Brasil",
      modalidade: "Híbrido",
      descricao: [
        "Atuação em advocacy e direitos humanos, com foco em análise estratégica de casos relacionados a liberdades individuais e políticas públicas.",
        "Apoio jurídico e institucional em iniciativas de incidência voltadas ao fortalecimento de direitos fundamentais, incluindo produção de análises técnicas, articulação com atores da sociedade civil e acompanhamento de agendas regulatórias e legislativas.",
        "Participação em litígio estratégico e construção de respostas institucionais relacionadas a temas de justiça social e garantias individuais.",
      ],
      competencias: [],
    },
    {
      cargo: "Mobilizador Social e Advocacy | Projeto PUCAM",
      empresa: "Instituto AzMina",
      tipo_vinculo: "Autônomo",
      periodo: {
        inicio: "2023-08",
        fim: "2024-11",
        duracao: "1 ano 4 meses",
      },
      local: "São Paulo, São Paulo, Brasil",
      modalidade: "Híbrido",
      descricao: [
        "Atuação em iniciativas de mobilização social e participação cidadã, com foco em articulação comunitária, acompanhamento de agendas públicas e fortalecimento de ações voltadas a direitos humanos e políticas públicas.",
        "Apoio à construção de estratégias de engajamento territorial e monitoramento legislativo relacionado a temas de interesse público.",
      ],
      competencias: [
        "Política pública",
        "Monitoramento Legislativo",
        "mais 1 competência",
      ],
    },
    {
      cargo: "Assessor jurídico sênior",
      empresa: "Spcine",
      tipo_vinculo: null,
      periodo: {
        inicio: "2023-09",
        fim: "2024-08",
        duracao: "1 ano",
      },
      local: "São Paulo, Brasil",
      modalidade: "Híbrido",
      descricao: [
        "Atuação na modelagem jurídica de editais, convênios e instrumentos de parceria voltados à implementação de políticas públicas culturais, com foco na conformidade regulatória relacionada à Lei Paulo Gustavo, MROSC e demais normativas aplicáveis.",
        "Elaboração de análises técnicas e suporte jurídico à estruturação de instrumentos de fomento e execução de programas públicos no setor audiovisual e cultural.",
        "Apoio à interlocução institucional e acompanhamento de demandas regulatórias relacionadas às políticas de incentivo à cultura.",
      ],
      competencias: ["Política pública", "Monitoramento Legislativo"],
    },
    {
      cargo: "Assessoria Parlamentar",
      empresa: "Assembleia Legislativa do Estado de São Paulo",
      tipo_vinculo: "Tempo integral",
      periodo: {
        inicio: "2021-11",
        fim: "2023-05",
        duracao: "1 ano 7 meses",
      },
      local: "São Paulo, São Paulo, Brasil",
      modalidade: null,
      descricao: [
        "Suporte na orientação dos trabalhos legislativos, envolvendo análise e apresentação de leis, decretos e emendas legislativas e parlamentares impositivas.",
        "Forte atuação no acompanhamento de leis orçamentárias e elaboração de pareceres jurídicos.",
        "Acompanhamento direto, na área de parcerias, com organizações da sociedade civil, enquadramento do MROSC (Marco Regulatório das Organizações da Sociedade Civil) e execução de emendas parlamentares impositivas.",
        "Criação de campanhas de engajamentos, participação e inovação política, como editais e hackathon.",
        "Conhecimento e atuação dentro de normas internas, de Compliance e diretivas, bem como em Direito Digital, com orientação e suporte em trâmites burocráticos.",
      ],
      competencias: [
        "Política pública",
        "Monitoramento Legislativo",
        "mais 1 competência",
      ],
    },
    {
      cargo: "Técnica de Manutenção",
      empresa: "CPTM - Companhia Paulista de Trens Metropolitanos",
      tipo_vinculo: "Tempo integral",
      periodo: {
        inicio: "2012-03",
        fim: "2021-11",
        duracao: "9 anos 9 meses",
      },
      local: "São Paulo e Região",
      modalidade: null,
      descricao: [
        "Atuação com foco na fiscalização e acompanhamento de contratos de parcerias públicas e privadas, indicando sanções e planos de ações adequados nas manutenções.",
        "Elaboração de documentos e relatórios técnicos, com direcionamento de plano de trabalho em conformidade com normas técnicas e de certificações, como ABNT, ISSO (9001 e 14001) e NR's.",
        "Vivência no levantamento de bens imobilizados/inventário físico de equipamentos e ferramentas da área.",
        "Responsabilidade pelo processo de projeção de compras de insumos e equipamentos, bem como pela elaboração de planos de manutenção e gestão dos cronogramas de manutenção.",
      ],
      competencias: ["Gestão de projetos", "Gestão de Stakeholders"],
    },
    {
      cargo: "Articuladora social",
      empresa: "Gerando Falcões",
      tipo_vinculo: "Tempo integral",
      periodo: {
        inicio: "2019-06",
        fim: "2020-06",
        duracao: "1 ano 1 mês",
      },
      local: null,
      modalidade: null,
      descricao: [
        "Desenvolvimento de atividades sociais, em conformidade com normativas e leis vigentes, incluindo gestão de planos e metas dos projetos, bem como formulação de estatuto adequado ao MROSC.",
        "Elaboração, organização e gestão de documentos técnicos, administrativos e jurídicos da organização.",
        "Forte relacionamento com órgãos institucionais (secretarias, prefeituras etc.) para ampliação e formalização do programa.",
        "Vivência no processo de captação de parceiros, financiadores e apoiadores de recrutamento e mentoria de egressos.",
        "Atuação em projetos sociais e educacionais, criando projetos como: projeto educacional para sobreviventes do sistema carcerário, programa de micro empreendedorismo social para egressos e implementação de cursos de qualificação profissional em unidades prisionais.",
      ],
      competencias: ["Gestão de Stakeholders"],
    },
    {
      cargo: "Estagiária de Assessoria Jurídica",
      empresa:
        "Secretaria Municipal de Cultura da Prefeitura do Município de São Paulo",
      tipo_vinculo: "Estágio",
      periodo: {
        inicio: "2018-10",
        fim: "2019-06",
        duracao: "9 meses",
      },
      local: null,
      modalidade: null,
      descricao: [
        "Suporte direto ao Procurador do Município, atuando em elaboração de peças processuais, parecer técnico e acompanhamento de audiências, reuniões de acordo judicial e processos de recursos, entre outros.",
        "Vivência em rotinas jurídicas, como elaboração de ofícios, justificativas e editais de chamamento, com acompanhamento de processos disciplinares administrativos, licitação e contratos administrativos.",
        "Responsável pela análise e elaboração de decretos e projetos de lei, e criação de processos internos com base na análise de Troubleshooting/soluções de problemas.",
        "Organização de documentos e cronogramas, com suporte ao time jurídico em rotinas e práticas jurídicas no dia a dia.",
      ],
      competencias: ["Política pública", "Relações governamentais"],
    },
  ],
  formacao: [
    {
      instituicao: "IDP",
      curso: "Mestrado em Public Policy Analysis",
      grau: "Pós-graduação Stricto Sensu",
      periodo: { inicio: "2026-08", fim: "2028-08", ano: null },
      url: "https://www.linkedin.com/school/11473178/",
      competencias: [],
    },
    {
      instituicao: "Anhanguera Educacional",
      curso: "Gestão de Projetos Sociais e Terceiro Setor",
      grau: "Pós-graduação Lato Sensu - Especialização",
      periodo: { inicio: "2025-11", fim: "2026-06", ano: null },
      url: "https://www.linkedin.com/school/264214/",
      competencias: ["Gestão de projetos"],
    },
    {
      instituicao: "Unifesp - Universidade Federal de São Paulo",
      curso: "Direitos Humanos e Lutas Sociais",
      grau: "Pós-graduação Lato Sensu - Especialização",
      periodo: { inicio: "2024-03", fim: "2024-12", ano: null },
      url: "https://www.linkedin.com/school/33457/",
      competencias: [],
    },
    {
      instituicao: "PUC Minas",
      curso: "Direito Constitucional",
      grau: "Pós-graduação Lato Sensu - Especialização",
      periodo: { inicio: "2023-08", fim: "2024-12", ano: null },
      url: "https://www.linkedin.com/school/3802298/",
      competencias: [],
    },
    {
      instituicao: "PUC Minas",
      curso: "Direito Digital, Inovação e Propriedade Intelectual",
      grau: "Pós-graduação",
      periodo: { inicio: null, fim: null, ano: "2022" },
      url: "https://www.linkedin.com/school/3802298/",
      competencias: [],
    },
    {
      instituicao: "Universidade São Judas Tadeu",
      curso: "Direito",
      grau: "Graduação",
      periodo: { inicio: null, fim: null, ano: "2019" },
      url: "https://www.linkedin.com/school/304174/",
      competencias: [],
    },
  ],
  certificados: [
    {
      nome: "Curso de Indicadores Sociais com o uso do Excel: seleção, construção e aplicabilidade",
      emissor: "Universidade Federal de Minas Gerais",
      emitido_em: "2024-11",
      expira_em: "2034-12",
      credencial: "Código verificador 3645155 e código CRC A6BD181C",
      url: "https://sei.ufmg.br/sei/controlador_externo.php?acao=documento_conferir&id_orgao_acesso_externo=0",
      competencias: [],
    },
    {
      nome: "Programa Start",
      emissor: "Outward Bound Brasil",
      emitido_em: "2024-10",
      expira_em: null,
      credencial: null,
      url: null,
      competencias: [],
    },
    {
      nome: "Básico em Orçamento Público",
      emissor: "Escola Nacional de Administração Pública - Enap",
      emitido_em: "2023-02",
      expira_em: "2033-12",
      credencial: "Mm3U8524779dLit",
      url: "https://www.escolavirtual.gov.br/documentos/validacao/validar-documentos",
      competencias: [],
    },
    {
      nome: "Direito das Agências Reguladoras",
      emissor: "Fundação Getulio Vargas",
      emitido_em: "2022-08",
      expira_em: null,
      credencial: "328014348",
      url: "http://badges.com.br/share/82a166da52840f93478e74582f3dfa81.php?a=485",
      competencias: ["Relações governamentais"],
    },
    {
      nome: "Licitação e Contratos Administrativos",
      emissor: "Fundação Getulio Vargas",
      emitido_em: "2022-07",
      expira_em: null,
      credencial: "306246520",
      url: "https://www.brasilopenbadge.com.br/ganhador/ver-badge/?id=3f73ae63256a2806287d140a8cb83664",
      competencias: [],
    },
    {
      nome: "Direito para Startups",
      emissor: "Fundação Getulio Vargas",
      emitido_em: "2021-12",
      expira_em: null,
      credencial: "205789372",
      url: "http://badges.com.br/share/01dd8aa720b951c82c45f2039d86caab.php?a=492",
      competencias: [],
    },
    {
      nome: "Registro Profissional",
      emissor: "OAB SP",
      emitido_em: "2021-11",
      expira_em: null,
      credencial: null,
      url: null,
      competencias: [],
    },
    {
      nome: "Gestão orçamentária para resultados de estados e municípios",
      emissor: "Insper",
      emitido_em: "2021-02",
      expira_em: null,
      credencial: null,
      url: null,
      competencias: ["Relações governamentais"],
    },
  ],
};

// "2025-01" -> Date local (new Date("2025-01") é UTC e, no fuso do Brasil,
// cairia no mês anterior ao formatar).
function parseMonth(value: string) {
  const [year, month] = value.split("-").map(Number);
  return new Date(year, month - 1, 1);
}

function formatMonth(value: string) {
  return parseMonth(value).toLocaleDateString("pt-BR", {
    month: "short",
    year: "numeric",
  });
}

function milissecondsToDurationString(time: number) {
  let months = Math.ceil(time / 1000 / 60 / 60 / 24 / 30);
  let result = "";
  if (months >= 12) {
    result += `${Math.floor(months / 12)} ${months < 24 ? "ano" : "anos"}`;
  }
  if (months >= 12 && months % 12 !== 0) {
    result += " e ";
  }
  if (months % 12 !== 0) {
    result += `${months % 12} ${months % 12 > 1 ? "meses" : "mês"}`;
  }
  return result;
}

export default function Experience(props: ExperienceProps) {
  return (
    <section id="formacao" className="bg-creme px-6 py-12">
      <div className="relative container mx-auto grid gap-12 md:grid-cols-2">
        <div className="flex h-fit md:sticky md:top-20">
          <div className="">
            <div className="mt-1.5 mb-12 flex">
              <div className="bg-petroleo h-1 w-1/3"></div>
              <div className="bg-marrom h-1 w-1/3"></div>
              <div className="bg-rosa h-1 w-1/3"></div>
            </div>
            <h2 className="text-petroleo mb-6 font-serif text-3xl leading-[1.1] tracking-tight text-balance lg:text-4xl xl:text-[clamp(2.5rem,5svh,5rem)]">
              Minha experiência é construída a partir da transformação de
              demandas concretas em soluções.
            </h2>
            <div className="prose lg:prose-lg leading-relaxed! text-pretty text-neutral-600 xl:text-[clamp(1rem,2.5svh,1.3rem)]">
              Com pós-graduações em Direito Constitucional, Direito Digital e
              Inovação e Direitos Humanos e Lutas Sociais, e mestranda em Gestão
              de Políticas Públicas pelo IDP, minha trajetória profissional
              reúne experiências no Poder Legislativo, na Administração Pública
              e na sociedade civil.
            </div>
          </div>
        </div>
        <div className=" ">
          {/* <SectionTitle>Experiência Profissional</SectionTitle>
          <div className="mb-8 grid gap-6 rounded-sm bg-white p-4">
            {data.experiencias.map((exp, i) => {
              return <Exp key={exp.empresa + i} exp={exp} />;
            })}
          </div> */}

          <SectionTitle>Formação Acadêmica</SectionTitle>
          <div className="mb-8 grid gap-6 rounded-sm bg-white p-4">
            {data.formacao.map((edu, i) => {
              return <Edu key={edu.instituicao + edu.curso + i} edu={edu} />;
            })}
          </div>
          {/* 
          <SectionTitle>Cursos e certificados</SectionTitle>
          <div className="mb-8 grid gap-6 rounded-sm bg-white p-4">
            {data.certificados.map((cert, i) => {
              return <Cert key={cert.nome + i} cert={cert} />;
            })}
          </div> */}
        </div>
      </div>
    </section>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <div className="bg-rosa border-rosa-300 relative h-2 w-2 rounded-full border">
        <div className="bg-rosa border-rosa-300 absolute top-1/2 left-1/2 size-4 -translate-1/2 animate-pulse rounded-full opacity-30"></div>
      </div>
      <h2 className="text-sm leading-none font-medium tracking-wider text-neutral-500 uppercase">
        {children}
      </h2>
    </div>
  );
}

function Exp({ exp }: any) {
  let inicio = parseMonth(exp.periodo.inicio);
  let fim = parseMonth(exp.periodo.fim);
  let duracao = milissecondsToDurationString(fim.getTime() - inicio.getTime());
  return (
    <div className="grid gap-0.5">
      <p className="font-bold">{exp.cargo}</p>
      <p className="text-sm">
        {exp.empresa}
        {exp.local ? ` · ${exp.local}` : ""}
        {exp.modalidade ? ` · ${exp.modalidade}` : ""}
      </p>
      <p className="text-marrom text-sm">
        {formatMonth(exp.periodo.inicio)}
        {exp.periodo.fim ? ` - ${formatMonth(exp.periodo.fim)}` : ""} ·{" "}
        {duracao}
      </p>

      <p className="mt-2 line-clamp-2 max-w-prose text-sm text-neutral-600">
        {exp.descricao.map((desc: string, i: number) => (
          <Fragment key={desc + i}>
            <span>{desc}</span>
            {i < exp.descricao.length - 1 && (
              <>
                {" "}
                <br /> <br />
              </>
            )}
          </Fragment>
        ))}
      </p>
    </div>
  );
}

type EduData = (typeof data.formacao)[number];

function Edu({ edu }: { edu: EduData }) {
  const { inicio, fim, ano } = edu.periodo;
  const periodo = ano
    ? ano
    : inicio
      ? `${formatMonth(inicio)}${fim ? ` - ${formatMonth(fim)}` : ""}`
      : "";

  return (
    <div className="grid gap-0.5">
      <p className="font-bold">{edu.curso}</p>
      <p className="text-sm">
        {edu.instituicao}
        {edu.grau ? ` · ${edu.grau}` : ""}
      </p>
      {periodo && <p className="text-marrom text-sm">{periodo}</p>}
    </div>
  );
}

type CertData = (typeof data.certificados)[number];

function Cert({ cert }: { cert: CertData }) {
  return (
    <div className="grid gap-0.5">
      <p className="font-bold">
        {cert.nome}{" "}
        {cert.url && (
          <a
            href={cert.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-petroleo-600 hover:text-marrom"
          >
            <ExternalLink className="-mt-2 inline-block size-3" />
          </a>
        )}
      </p>
      <p className="text-sm">{cert.emissor}</p>
      <p className="text-marrom text-xs">
        Emitido em {formatMonth(cert.emitido_em)}
        {cert.expira_em ? ` · Expira em ${formatMonth(cert.expira_em)}` : ""}
      </p>

      {cert.credencial && (
        <p className="text-[10px] text-neutral-400 uppercase">
          Credencial: {cert.credencial}
        </p>
      )}
    </div>
  );
}
