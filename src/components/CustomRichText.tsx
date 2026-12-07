"use client";
import { cn } from "@/lib/utils";
import ReactPlayer from "react-player";

import type {
  DefaultNodeTypes,
  SerializedLinkNode,
  SerializedUploadNode,
} from "@payloadcms/richtext-lexical";
import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";

import {
  type JSXConvertersFunction,
  LinkJSXConverter,
  RichText,
} from "@payloadcms/richtext-lexical/react";
import React from "react";
import { collectionMap } from "./DynamicContentLink";
import Buttons from "./blocks/Buttons";

const internalDocToHref = ({ linkNode }: { linkNode: SerializedLinkNode }) => {
  const { relationTo, value } = linkNode.fields.doc!;
  console.log(value);
  if (typeof value !== "object") {
    throw new Error(`Expected value to be an object: ${JSON.stringify(value)}`);
  }

  if (collectionMap[relationTo] !== undefined) {
    return `${collectionMap[relationTo]}/${value.slug}`;
  } else {
    return `/${relationTo}/${value.slug}`;
  }
};

const CustomVideoEmbedComponent: React.FC<{
  node: SerializedUploadNode;
}> = ({ node }) => {
  return (
    <div className="my-8 aspect-video w-full md:my-12 md:ml-[-4ch] md:w-[73ch] lg:ml-[-10ch] lg:w-[85ch] xl:my-16">
      <ReactPlayer
        width={"100%"}
        height={"100%"}
        src={node.fields.url || node.fields.image}
      />
    </div>
  );
};

const CustomImageComponent: React.FC<{
  node: SerializedUploadNode;
}> = ({ node }) => {
  return (
    <figure className="">
      <img alt={node.fields.url} src={node.fields.url} className="rounded-xs" />
      {node.fields.alt ? (
        <figcaption className="not-prose mt-1 text-sm text-stone-400">
          {node.fields.alt}
        </figcaption>
      ) : null}
    </figure>
  );
};

const ButtonsBlock: React.FC<{
  node: SerializedUploadNode;
}> = ({ node }) => {
  return (
    <div className="not-prose my-3 grid flex-wrap items-center gap-2 *:text-base md:flex">
      <Buttons buttons={node.fields.buttons} />
    </div>
  );
};

const jsxConverters: JSXConvertersFunction<DefaultNodeTypes> = ({
  defaultConverters,
}) => ({
  ...defaultConverters,
  ...LinkJSXConverter({ internalDocToHref }),

  blocks: {
    image: ({ node }: any) => <CustomImageComponent node={node} />,
    videoEmbed: ({ node }: any) => <CustomVideoEmbedComponent node={node} />,
    code: ({ node }: any) => {
      return (
        <div
          className="my-8"
          dangerouslySetInnerHTML={{ __html: node.fields.code }}
        ></div>
      );
    },

    buttons: ({ node }: any) => {
      return <ButtonsBlock node={node} />;
    },
  },
});

export const CustomRichText: React.FC<{
  data: SerializedEditorState;
  className?: string;
}> = ({ data: lexicalData, className }) => {
  return (
    <>
      <RichText
        converters={jsxConverters}
        data={lexicalData}
        className={cn(className)}
      />
    </>
  );
};
