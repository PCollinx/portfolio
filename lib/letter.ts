export type Letter = { name: string; topic: string; email: string };

type Checked =
  | { ok: true; letter: Letter }
  | { ok: false; field: keyof Letter; problem: string };

const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

/** Used by both the form and the API route, so they always agree. */
export function checkLetter(input: Record<string, unknown>): Checked {
  // Line breaks are removed from the name because it goes into the subject line.
  const name = clean(input.name, 100).replace(/\s+/g, " ");
  const topic = clean(input.topic, 2000);
  const email = clean(input.email, 200);

  if (!name) return { ok: false, field: "name", problem: "Add your name." };
  if (!topic)
    return { ok: false, field: "topic", problem: "Add what you’d like to talk about." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return { ok: false, field: "email", problem: "Check your email address." };

  return { ok: true, letter: { name, topic, email } };
}
