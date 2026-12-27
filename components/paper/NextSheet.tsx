"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { sheets } from "@/lib/content";

/** The folded corner that turns to the next sheet. */
export function NextSheet() {
  const pathname = usePathname();
  const index = sheets.findIndex(({ href }) => href === pathname);
  const next = sheets[(index + 1) % sheets.length];
  const label = next.href === "/" ? "Back to the start" : `Next: ${next.label}`;

  return (
    <Link
      href={next.href}
      className="corner absolute right-0 bottom-0 flex items-end gap-2 font-pen text-[19px]"
    >
      <span className="pb-6">{label}</span>
      <svg width="96" height="96" viewBox="0 0 92 92" aria-hidden="true">
        <path d="M92 0 V92 H0 Z" fill="var(--desk)" />
        <path
          d="M92 0 L0 92 L12 14 Q13 8 20 8 Z"
          fill="var(--tab)"
          stroke="var(--ink)"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
      </svg>
    </Link>
  );
}
