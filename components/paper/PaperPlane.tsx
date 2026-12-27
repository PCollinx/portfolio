"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const FLIGHT_MS = 700;

export function PaperPlane() {
  const router = useRouter();
  const [thrown, setThrown] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const throwPlane = (event: React.MouseEvent) => {
    const opensElsewhere =
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (opensElsewhere || reducedMotion) return;

    event.preventDefault();
    if (thrown) return;
    setThrown(true);
    timer.current = setTimeout(() => router.push("/work"), FLIGHT_MS);
  };

  return (
    <Link
      href="/work"
      onClick={throwPlane}
      className={`mx-auto block w-full max-w-[460px] text-center font-pen text-lg ${
        thrown ? "plane-thrown" : "plane"
      }`}
    >
      <svg
        viewBox="-14 0 484 350"
        width="100%"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <g filter="url(#rough)">
          <path d="M412 34 L92 142 L176 188 Z" fill="var(--well)" />
          <path d="M412 34 L176 188 L192 276 L236 214 Z" fill="var(--ink)" />
          <path d="M412 34 L236 214 L316 258 Z" fill="var(--well)" />
          <path d="M192 276 L258 226" />
          <path
            d="M156 158 L300 92 M186 172 L330 90 M262 212 L388 66 M286 226 L396 72"
            strokeWidth="1.4"
          />
          <path
            d="M88 136 L80 112 M408 30 L401 6 M82 118 L403 12"
            strokeWidth="1.4"
          />
          <path
            d="M82 118 l13 -10 M82 118 l16 2 M403 12 l-13 10 M403 12 l-16 -2"
            strokeWidth="1.6"
          />
          <path
            d="M150 252 C104 300 60 318 34 286 C14 258 52 232 72 262 C88 290 48 326 12 322"
            strokeWidth="2"
            strokeDasharray="7 9"
          />
        </g>
        <text
          x="214"
          y="58"
          transform="rotate(-18.3 214 58)"
          fill="currentColor"
          stroke="none"
          fontSize="19"
        >
          297 mm
        </text>
      </svg>
      Throw it to see the work
    </Link>
  );
}
