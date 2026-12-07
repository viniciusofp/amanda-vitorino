import type { TextFieldSingleValidation } from "payload";
import type { TextField } from "payload";

const errorMsg = "Digite um URL válido.";

const validateUrl: TextFieldSingleValidation = (value) => {
  if (!value) return true;

  const v = value.trim();

  // Anchor only: #contato
  if (/^#[\w-]+$/.test(v)) return true;

  // Internal path, optional query and hash: /, /sobre, /#contato, /sobre?x=1#topo
  if (/^\/(?!\/)[^\s]*$/.test(v)) return true;

  // mailto: with a valid address, optional query (?subject=...)
  if (/^mailto:[^\s@?]+@[^\s@?]+\.[^\s@?]+(\?\S*)?$/i.test(v)) return true;

  // tel: optional +, at least 3 digits; allows (), . and -
  if (/^tel:\+?(?=(?:\D*\d){3})[\d().-]+$/i.test(v)) return true;

  // Absolute http(s) URL
  try {
    const url = new URL(v);
    if (url.protocol === "http:" || url.protocol === "https:") return true;
    return errorMsg;
  } catch {
    return errorMsg;
  }
};

const urlField: TextField = {
  name: "url",
  label: "Site / Link",
  type: "text",
  validate: validateUrl,
};

export default urlField;
