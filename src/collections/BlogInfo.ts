import { revalidateGlobal } from "@/lib/revalidatePage";
import type { Field, GlobalConfig } from "payload";
import urlField from "./fields/url-field";
import { linkField } from "./fields/link-field";

export const BlogInfo: GlobalConfig = {
  slug: "blogInfo",
  label: "Informações Gerais - Navegação - Rodapé",
  hooks: {
    afterChange: [revalidateGlobal],
  },
  fields: [
    {
      name: "name",
      label: "Título do blog",
      type: "text",
      required: true,
    },
    {
      name: "description",
      label: "Descrição",
      type: "textarea",
      required: true,
    },
    {
      name: "menu",
      type: "array",
      fields: [
        { name: "label", label: "Nome", type: "text", required: true },
        { ...linkField, required: true } as Field,
      ],
    },
    {
      name: "footer",
      label: "Rodapé",
      type: "group",
      fields: [
        { name: "title", type: "text", label: "Título", required: true },
        { name: "content", type: "textarea", label: "Título", required: true },
        {
          name: "contactForms",
          type: "array",
          label: "Formas de Contato",
          fields: [
            { name: "label", label: "Etiqueta", type: "text", required: true },
            { name: "value", label: "Valor", type: "text", required: true },
            { ...urlField, required: true } as Field,
          ],
        },
      ],
    },
  ],
};
