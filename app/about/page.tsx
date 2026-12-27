import type { Metadata } from "next";
import { Timeline } from "@/components/paper/Timeline";
import { skills } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description: "Experience, education and skills of Collins Paul.",
};

export default function AboutPage() {
  return (
    <>
      <h1 className="title">About</h1>
      <p className="mt-4 max-w-[40em] bg-paper">
        I build mobile apps with React Native and web apps with React and
        Next.js. Most of my recent work involves payments, live chat and app
        releases. I trained as a petroleum and gas engineer.
      </p>
      <a href="/cv.pdf" download="Collins-Paul-CV.pdf" className="link mt-1 mb-5 font-pen text-lg">
        Download my CV (PDF)
      </a>
      <Timeline />
      <div className="mt-8 grid gap-x-12 gap-y-5 bg-paper md:grid-cols-2 lg:grid-cols-4">
        {skills.map(({ kind, list }) => (
          <section key={kind}>
            <h2 className="font-pen text-xl">{kind}</h2>
            <p>{list}</p>
          </section>
        ))}
      </div>
    </>
  );
}
