"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { sheets } from "@/lib/content";

export function SheetTabs() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="flex gap-1">
      {sheets.map(({ href, label }) => {
        const current = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            aria-current={current ? "page" : undefined}
            className={`flex min-h-12 items-center rounded-t px-3 font-pen text-lg sm:px-6 ${
              current ? "bg-paper" : "bg-tab hover:bg-under"
            }`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
