import { mongooseAdapter } from "@payloadcms/db-mongodb";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import path from "path";
import { buildConfig } from "payload";
import { fileURLToPath } from "url";

import { s3Storage } from "@payloadcms/storage-s3";
import { resendAdapter } from "@payloadcms/email-resend";

import { en } from "@payloadcms/translations/languages/en";
import { pt } from "@payloadcms/translations/languages/pt";

import sharp from "sharp";

import { Users } from "./collections/Users";
import { Categories } from "./collections/Categories";
import { BlogInfo } from "./collections/BlogInfo";
import { Posts } from "./collections/Posts";
import { HomePage } from "./collections/HomePage";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    autoRefresh: true,
    autoLogin:
      process.env.NODE_ENV === "development"
        ? {
            email: process.env.DEV_EMAIL || "",
            password: process.env.DEV_PASS || "",
            prefillOnly: true,
          }
        : false,
    timezones: { defaultTimezone: "America/Sao_Paulo" },
    livePreview: {
      breakpoints: [
        {
          name: "mobile",
          height: 667,
          label: "Mobile",
          width: 375,
        },
      ],
    },
  },
  globals: [HomePage, BlogInfo],
  collections: [Posts, Categories, Users],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: mongooseAdapter({
    url: process.env.DATABASE_URL || "",
  }),
  plugins: [],
  sharp,
  i18n: {
    fallbackLanguage: "pt", // default
    supportedLanguages: { en, pt },
  },
});
