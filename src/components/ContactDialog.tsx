"use client";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { BlogInfo } from "@/payload-types";
import { ClipboardIcon } from "lucide-react";
import React, { useEffect } from "react";
import { toast } from "sonner";
import { useCopyToClipboard } from "usehooks-ts";

export type ContactDialogProps = { data: BlogInfo; children: React.ReactNode };

export default function ContactDialog({
  data: blogInfo,
  children,
}: ContactDialogProps) {
  const [copiedText, copy] = useCopyToClipboard();

  useEffect(() => {
    if (copiedText) {
      toast(`${copiedText} foi copiado para a área de transferência.`);
    }
  }, [copiedText]);

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="bg-marrom flex h-svh! max-h-svh! w-svw! max-w-svw! items-center justify-center text-stone-100 shadow-xs ring-0">
        <div className="grid h-fit gap-6 sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl">
              Informações de contato
            </DialogTitle>
          </DialogHeader>
          <ul className="flex flex-col gap-4">
            {blogInfo.footer.contactForms?.map((form) => (
              <li key={`di_${form.id}`} className="">
                <p className="text-marrom-200 mb-0.5 text-[10px] tracking-widest uppercase">
                  {form.label}
                </p>
                <a href={form.url}>
                  <p className="w-full font-medium">{form.value}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </DialogContent>
    </Dialog>
  );
}
