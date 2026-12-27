"use client";

import { useState } from "react";
import { email as myEmail } from "@/lib/content";
import { checkLetter } from "@/lib/letter";

type Status = "writing" | "sending" | "sent" | "failed";

const blanks = [
  { name: "name", label: "My name is", hint: "your name", type: "text", fill: "name", max: 100 },
  { name: "topic", label: "and I’d like to talk about", hint: "a job or a project", type: "text", fill: "off", max: 2000 },
  { name: "email", label: "Write back to me at", hint: "your email", type: "email", fill: "email", max: 200 },
] as const;

export function LetterForm() {
  const [status, setStatus] = useState<Status>("writing");
  const [problem, setProblem] = useState("");

  const send = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const letter = Object.fromEntries(new FormData(form));
    const checked = checkLetter(letter);
    if (!checked.ok) {
      setStatus("writing");
      setProblem(checked.problem);
      form.querySelector<HTMLInputElement>(`[name=${checked.field}]`)?.focus();
      return;
    }

    setProblem("");
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(letter),
      });
      setStatus(response.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <p role="status" className="bg-paper text-[19px] leading-7">
        Thanks, your letter is on its way to me. I’ll write back soon.
      </p>
    );
  }

  return (
    <form
      onSubmit={send}
      noValidate
      className="grid gap-5 font-pen text-[21px] leading-[30px]"
    >
      {blanks.map(({ name, label, hint, type, fill, max }) => (
        <label key={name} className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
          <span>{label}</span>
          <input
            name={name}
            type={type}
            autoComplete={fill}
            placeholder={hint}
            maxLength={max}
            required
            className="min-h-11 min-w-0 flex-[1_1_230px] border-b-[1.6px] border-ink bg-transparent px-1"
          />
        </label>
      ))}
      {/* Hidden from people. Bots that fill it in are ignored. */}
      <div hidden>
        <label>
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button
          type="submit"
          disabled={status === "sending"}
          className="min-h-12 bg-ink px-6 text-paper hover:opacity-85 disabled:opacity-60"
        >
          {status === "sending" ? "Sending" : "Send the letter"}
        </button>
        <p role="alert" className="text-lg">
          {problem}
          {status === "failed" && (
            <>
              Your letter didn’t send. Email me at{" "}
              <a href={`mailto:${myEmail}`} className="underline underline-offset-4">
                {myEmail}
              </a>{" "}
              instead.
            </>
          )}
        </p>
      </div>
    </form>
  );
}
