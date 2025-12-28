"use client"

import { usePathname } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  href: string;
};

export default function MenuItem({children, href}: Readonly<Props>) {
  const pathName = usePathname();
  const isActive = pathName === href;

  return <Link href={href}
    className={cn("block hover:bg-zinc-300 dark:hover:bg-zinc-700 rounded-md text-muted-foreground hover:text-foreground", isActive && "bg-pink-500 text-white font-medium", "px-4 py-2")}
  >{children}</Link>
}