import { NextSheet } from "@/components/paper/NextSheet";

// A template remounts on every navigation, so each sheet slides into place.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <article className="sheet grid-paper relative min-h-[744px] px-5 pt-14 pb-32 shadow-[0_8px_24px_rgba(0,0,0,0.2)] sm:px-10 lg:px-[72px]">
      {children}
      <NextSheet />
    </article>
  );
}
