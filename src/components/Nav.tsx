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
  const blogInfo = await payload.findGlobal({ slug: "blogInfo" });

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white px-4 py-3">
        <div className="container mx-auto flex items-center justify-between gap-4">
          <Link href="/">
            <div className="grid gap-1">
              <p className="font-serif text-2xl leading-none tracking-tight">
                {blogInfo.name}
              </p>
              <p className="text-marrom text-[10px] leading-[1.3] tracking-wider text-balance uppercase">
                {blogInfo.description}
              </p>
            </div>
          </Link>
          {/* Menu Mobile */}
          <div className="flex items-center gap-2 lg:hidden">
            <ContactDialog data={blogInfo}>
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
                  {blogInfo.menu?.map((item) => (
                    <Link
                      key={`mob_${item.id}`}
                      href={item.link.url || ""}
                      target={item.link.targetBlank ? "_blank" : "_self"}
                    >
                      <DropdownMenuItem className="text-xs font-medium tracking-wider uppercase">
                        {item.label}
                      </DropdownMenuItem>
                    </Link>
                  ))}
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          {/* Menu Desktop */}
          <div className="hidden items-center gap-1 max-[390px]:gap-0 lg:flex">
            {blogInfo.menu?.map((item) => (
              <Link
                key={`desk_${item.id}`}
                href={item.link.url || ""}
                target={item.link.targetBlank ? "_blank" : "_self"}
                className="hover:bg-creme rounded-xs px-2 py-2 text-xs font-medium tracking-wider uppercase duration-150 max-[390px]:px-1.5 sm:px-3"
              >
                {item.label}
              </Link>
            ))}

            <ContactDialog data={blogInfo}>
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
