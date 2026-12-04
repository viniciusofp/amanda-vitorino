import { LUCIDE_ICONS } from "@/lib/lucide-icons";
import { Field } from "payload";
import { linkField } from "./link-field";
import urlField from "./url-field";

export const buttonsField: Field = {
  name: "buttons",
  label: "Botão",
  labels: { singular: "Botão", plural: "Botões" },
  type: "array",
  fields: [
    {
      name: "label",
      label: "Texto",
      type: "text",
      localized: true,
      required: true,
    },
    {
      name: "variant",
      label: "Variante",
      type: "select",
      options: [
        { value: "default", label: "Padrão" },
        { value: "secondary", label: "Secundário" },
        { value: "outline", label: "Contorno" },
        { value: "ghost", label: "Fantasma" },
        { value: "link", label: "Link" },
      ],
      defaultValue: "default",
      required: true,
    },
    { ...urlField, required: true },
  ],
};
