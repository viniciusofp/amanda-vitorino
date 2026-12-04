import type { Field, TextField } from "payload";

type TagsFieldOptions = Partial<Omit<TextField, "type" | "hasMany">> & {
  name: string;
};

export const tagsField = ({ admin, ...overrides }: TagsFieldOptions) => ({
  type: "text",
  hasMany: true, // stores string[]
  ...overrides,
  admin: {
    ...admin,
    components: {
      Field: "@/components/payload/ui/TagsField#TagsField",
      ...admin?.components,
    },
  },
});
