"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Ruled } from "@/components/paper/Ruled";
import { projects, type Project } from "@/lib/content";

export function ProjectBrowser() {
  const [picked, setPicked] = useState(projects[0].id);
  const details = useRef<HTMLDivElement>(null);

  const pick = (id: string) => {
    setPicked(id);
    // On small screens the details sit below the list, so bring them into view.
    if (matchMedia("(width < 64rem)").matches) {
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      requestAnimationFrame(() =>
        details.current?.scrollIntoView({
          behavior: reduced ? "auto" : "smooth",
          block: "start",
        })
      );
    }
  };

  return (
    <div className="grid gap-x-12 gap-y-8 lg:grid-cols-[minmax(300px,1fr)_minmax(0,1.9fr)]">
      <ul>
        {projects.map(({ id, name, kind, icon }) => (
          <li key={id}>
            <button
              onClick={() => pick(id)}
              aria-pressed={id === picked}
              className={`flex min-h-[60px] w-full items-center gap-3.5 border-b-[1.5px] border-ink px-3 text-left font-pen text-xl hover:bg-picked ${
                id === picked ? "bg-picked" : "bg-paper"
              }`}
            >
              <svg
                width="34"
                height="34"
                viewBox="0 0 64 64"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinejoin="round"
                strokeLinecap="round"
                aria-hidden="true"
                className="shrink-0"
              >
                <path d={icon} />
              </svg>
              <span className="flex-1">{name}</span>
              <span className="shrink-0 text-[15px]">{kind}</span>
            </button>
          </li>
        ))}
      </ul>
      <div ref={details} aria-live="polite" className="min-w-0 scroll-mt-4">
        {projects.map((project, index) => (
          <section
            key={project.id}
            hidden={project.id !== picked}
            aria-label={project.name}
          >
            <Screenshot project={project} priority={index === 0} />
            <ProjectDetails project={project} />
          </section>
        ))}
      </div>
    </div>
  );
}

function Screenshot({
  project: { name, image },
  priority,
}: {
  project: Project;
  priority: boolean;
}) {
  const portrait = image && image.height > image.width;

  return (
    <div className="relative bg-well p-3">
      <Ruled />
      {image ? (
        <Image
          {...image}
          alt={image.alt}
          priority={priority}
          sizes={portrait ? "320px" : "(width < 64rem) 100vw, 680px"}
          className={
            portrait
              ? "mx-auto h-auto w-1/2 max-w-[300px]"
              : "aspect-video h-auto w-full object-cover object-top"
          }
        />
      ) : (
        <div className="flex aspect-video items-center justify-center border border-dashed p-3 text-center">
          {name} screenshot to come
        </div>
      )}
    </div>
  );
}

function ProjectDetails({ project }: { project: Project }) {
  const { name, text, role, stack, url } = project;

  return (
    <div className="bg-paper px-3 pt-4 pb-1.5">
      <h2 className="mb-2 font-pen text-2xl">{name}</h2>
      <div className="flex flex-wrap gap-x-10 gap-y-3">
        <div className="min-w-0 flex-[1.5_1_240px]">
          <p>{text}</p>
          {url && (
            <a href={url} target="_blank" rel="noopener noreferrer" className="link">
              {new URL(url).host}
            </a>
          )}
        </div>
        <dl className="min-w-0 flex-[1_1_190px]">
          <dt className="font-pen">Role</dt>
          <dd className="mb-2.5">{role}</dd>
          <dt className="font-pen">Built with</dt>
          <dd>{stack}</dd>
        </dl>
      </div>
    </div>
  );
}
