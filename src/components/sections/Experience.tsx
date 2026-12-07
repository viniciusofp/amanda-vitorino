"use client";

import { CustomRichText } from "../CustomRichText";

export type EduData = {
  course: string;
  degree?: string | null | undefined;
  institution: string;
  date?: string | null | undefined;
  id?: string | null | undefined;
};
export type ExperienceProps = {
  title: string;
  content: any;
  experiences?: EduData[] | null;
};

export default function Experience({
  title,
  content,
  experiences,
}: ExperienceProps) {
  return (
    <section id="experience" className="bg-creme px-6 py-12">
      <div className="relative container mx-auto grid gap-12 md:grid-cols-2">
        <div className="flex h-fit md:sticky md:top-20">
          <div className="">
            <div className="mt-1.5 mb-12 flex">
              <div className="bg-petroleo h-1 w-1/3"></div>
              <div className="bg-marrom h-1 w-1/3"></div>
              <div className="bg-rosa h-1 w-1/3"></div>
            </div>
            <h2 className="text-petroleo mb-6 font-serif text-3xl leading-[1.1] tracking-tight text-balance lg:text-4xl xl:text-[clamp(2.5rem,5svh,5rem)]">
              {title}
            </h2>

            <div className="prose-lg lg:prose-xl mb-8 max-w-4xl leading-relaxed! text-pretty text-neutral-600">
              <CustomRichText data={content as any} />
            </div>
          </div>
        </div>
        <div className=" ">
          <SectionTitle>Formação Acadêmica</SectionTitle>
          <div className="mb-8 grid gap-6 rounded-sm bg-white p-4">
            {experiences
              ? experiences.map((exp, i) => {
                  return (
                    <Edu key={exp.institution + exp.course + i} edu={exp} />
                  );
                })
              : null}
          </div>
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

function Edu({ edu }: { edu: EduData }) {
  return (
    <div className="grid gap-0.5">
      <p className="font-bold">{edu.course}</p>
      <p className="text-sm">
        {edu.institution}
        {edu.degree ? ` · ${edu.degree}` : ""}
      </p>
      {edu.date && <p className="text-marrom text-sm">{edu.date}</p>}
    </div>
  );
}
