import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import config from "@/payload.config";
import { MenuIcon } from "lucide-react";
import Link from "next/link";
import { getPayload } from "payload";
import ContactDialog from "./ContactDialog";

export type NavProps = {};

export default async function Nav(props: NavProps) {
  const payloadConfig = await config;
  const payload = await getPayload({ config: payloadConfig });
  const info = await payload.findGlobal({ slug: "blogInfo" });
  return (
    <>
      <nav className="sticky top-0 z-50 bg-white px-4 py-3">
        <div className="container mx-auto flex items-center justify-between gap-4">
          <div className="grid gap-1">
            <p className="font-serif text-2xl leading-none tracking-tight">
              {info.name}
            </p>
            <p className="text-marrom text-[10px] leading-[1.3] tracking-wider text-balance uppercase">
              {info.description}
            </p>
          </div>
          {/* Menu Mobile */}
          <div className="flex items-center gap-2 sm:hidden">
            <ContactDialog data={info}>
              <button className="hover:bg-creme cursor-pointer rounded-xs px-2 py-2 text-xs font-medium tracking-wider uppercase duration-150 max-[390px]:px-1.5 sm:px-3">
                Contato
              </button>
            </ContactDialog>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="hover:bg-creme cursor-pointer p-2 font-medium">
                  <MenuIcon className="size-5" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuGroup>
                  <Link href="/">
                    <DropdownMenuItem className="text-xs font-medium tracking-wider uppercase">
                      Home
                    </DropdownMenuItem>
                  </Link>
                  <Link href="/about">
                    <DropdownMenuItem className="text-xs font-medium tracking-wider uppercase">
                      About
                    </DropdownMenuItem>
                  </Link>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          {/* Menu Desktop */}
          <div className="hidden items-center gap-1 max-[390px]:gap-0 sm:flex">
            <Link
              href="/#hero"
              className="hover:bg-creme rounded-xs px-2 py-2 text-xs font-medium tracking-wider uppercase duration-150 max-[390px]:px-1.5 sm:px-3"
            >
              Resumo
            </Link>
            <Link
              href="/#formacao"
              className="hover:bg-creme rounded-xs px-2 py-2 text-xs font-medium tracking-wider uppercase duration-150 max-[390px]:px-1.5 sm:px-3"
            >
              Formação
            </Link>
            <Link
              href="/#eixos"
              className="hover:bg-creme rounded-xs px-2 py-2 text-xs font-medium tracking-wider uppercase duration-150 max-[390px]:px-1.5 sm:px-3"
            >
              Atuação
            </Link>
            <Link
              href="/#publicos-alvo"
              className="hover:bg-creme rounded-xs px-2 py-2 text-xs font-medium tracking-wider uppercase duration-150 max-[390px]:px-1.5 sm:px-3"
            >
              Público-alvo
            </Link>
            <ContactDialog data={info}>
              <button className="hover:bg-creme cursor-pointer rounded-xs px-2 py-2 text-xs font-medium tracking-wider uppercase duration-150 max-[390px]:px-1.5 sm:px-3">
                Contato
              </button>
            </ContactDialog>
          </div>
        </div>
      </nav>
    </>
  );
}
