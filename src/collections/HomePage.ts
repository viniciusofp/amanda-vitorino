import { revalidateGlobal } from "@/lib/revalidatePage";
import type { Field, GlobalConfig } from "payload";
import { tagsField } from "./fields/tags-field";
import { buttonsField } from "./fields/buttons-field";
import richTextExtension from "./hooks/RichTextExtension";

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
        {
          name: "active",
          label: "Exibir no site",
          type: "checkbox",
          defaultValue: true,
          required: true,
        },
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
          type: "richText",
          label: "Parágrafo",
          required: true,
          ...richTextExtension,
        } as Field,
        { ...buttonsField } as Field,
      ],
    },
    {
      name: "experience",
      type: "group",
      label: "Formação",
      fields: [
        {
          name: "active",
          label: "Exibir no site",
          type: "checkbox",
          defaultValue: true,
          required: true,
        },
        { name: "title", type: "text", label: "Título", required: true },
        {
          name: "content",
          type: "richText",
          label: "Parágrafo",
          required: true,
          ...richTextExtension,
        } as Field,
        {
          name: "experiences",
          type: "array",
          labels: { plural: "Experiências", singular: "Experiência" },
          fields: [
            {
              name: "institution",
              label: "Instituição",
              type: "text",
              required: true,
            },
            { name: "course", label: "Curso", type: "text", required: true },
            { name: "degree", label: "Grau", type: "text" },
            { name: "date", label: "Data", type: "text" },
          ],
        },
      ],
    },
    {
      name: "steps",
      label: "Etapas do trabalho",
      type: "group",
      fields: [
        {
          name: "active",
          label: "Exibir no site",
          type: "checkbox",
          defaultValue: true,
          required: true,
        },
        { name: "kicker", type: "text", label: "Título da seção" },
        {
          name: "items",
          type: "array",
          label: "Items",
          fields: [
            { name: "title", label: "Título", type: "text", required: true },
            {
              name: "content",
              label: "Texto",
              type: "textarea",
              required: true,
            },
          ],
          minRows: 2,
          maxRows: 6,
          required: true,
        },
      ],
    },
    {
      name: "fields",
      label: "Eixos de Atuação",
      type: "group",
      fields: [
        {
          name: "active",
          label: "Exibir no site",
          type: "checkbox",
          defaultValue: true,
          required: true,
        },
        { name: "title", type: "text", label: "Título", required: true },
        {
          name: "content",
          type: "textarea",
          label: "Parágrafo",
          required: true,
        },
        {
          name: "items",
          type: "array",
          label: "Items",
          fields: [
            { name: "title", label: "Título", type: "text", required: true },
            {
              name: "content",
              label: "Texto",
              type: "textarea",
              required: true,
            },
          ],
          minRows: 3,
          maxRows: 6,
          required: true,
        },
      ],
    },
    {
      name: "targetAudience",
      label: "Públicos-alvo",
      type: "group",
      fields: [
        {
          name: "active",
          label: "Exibir no site",
          type: "checkbox",
          defaultValue: true,
          required: true,
        },
        { name: "kicker", type: "text", label: "Título da seção" },
        { name: "title", type: "text", label: "Título", required: true },
        {
          name: "content",
          type: "textarea",
          label: "Parágrafo",
          required: true,
        },
        {
          name: "items",
          type: "array",
          label: "Items",
          fields: [
            { name: "title", label: "Título", type: "text", required: true },
            {
              name: "content",
              label: "Texto",
              type: "textarea",
              required: true,
            },
          ],
          minRows: 2,
          maxRows: 8,
          required: true,
        },
      ],
    },
  ],
};
