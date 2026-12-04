import { revalidateGlobal } from "@/lib/revalidatePage";
import type { Field, GlobalConfig } from "payload";
import { tagsField } from "./fields/tags-field";
import { buttonsField } from "./fields/buttons-field";

export const HomePage: GlobalConfig = {
  slug: "home",
  label: "Página Inicial",
  hooks: {
    afterChange: [revalidateGlobal],
  },
  fields: [
    {
      name: "marquee",
      type: "group",
      label: "Faixa rotativa com frases",
      fields: [
        { name: "active", label: "Exibir no site", type: "checkbox" },
        {
          ...tagsField({
            name: "strings",
            label: "Frases",
            admin: { description: "Digite uma frase e pressione Enter" },
          }),
        } as Field,
      ],
    },
    {
      name: "hero",
      type: "group",
      label: "Destaque",
      fields: [
        { name: "kicker", type: "text", label: "Chapéu" },
        { name: "title", type: "text", label: "Título", required: true },
        {
          name: "content",
          type: "textarea",
          label: "Parágrafo",
          required: true,
        },
        { ...buttonsField } as Field,
      ],
    },
  ],
};
