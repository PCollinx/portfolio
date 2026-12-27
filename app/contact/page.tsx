import type { Metadata } from "next";
import { LetterForm } from "@/components/paper/LetterForm";
import { socials } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to Collins Paul about a job or a project.",
};

export default function ContactPage() {
  return (
    <div className="grid gap-x-[72px] gap-y-9 lg:grid-cols-[2fr_1fr]">
      <div>
        <h1 className="title mb-6">Dear Collins,</h1>
        <LetterForm />
      </div>
      <div>
        <svg
          viewBox="0 0 260 180"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
          strokeLinecap="round"
          aria-hidden="true"
          className="mb-5 w-full max-w-[230px]"
        >
          <g filter="url(#rough)">
            <path d="M14 22 H246 V160 H14 Z" fill="var(--well)" />
            <path d="M14 160 L104 88 M246 160 L156 88" strokeWidth="1.8" />
            <path d="M14 22 L130 110 L246 22 Z" fill="var(--ink)" />
          </g>
        </svg>
        <ul className="font-pen text-lg">
          {socials.map(({ name, url }) => (
            <li key={name}>
              <a href={url} target="_blank" rel="noopener noreferrer" className="link">
                {name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
