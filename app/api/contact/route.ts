import { NextResponse } from "next/server";
import { checkLetter } from "@/lib/letter";

export async function POST(request: Request) {
  const input = await request.json().catch(() => null);
  if (!input || typeof input !== "object") {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Only bots fill in the hidden field. Answer as normal so they move on.
  if (input.website) return NextResponse.json({ ok: true });

  const checked = checkLetter(input);
  if (!checked.ok) {
    return NextResponse.json({ error: checked.problem }, { status: 400 });
  }

  const { RESEND_API_KEY, CONTACT_TO_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) {
    console.error("Contact form: set RESEND_API_KEY and CONTACT_TO_EMAIL.");
    return NextResponse.json({ error: "Not set up." }, { status: 503 });
  }

  const { name, topic, email } = checked.letter;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
        to: CONTACT_TO_EMAIL,
        reply_to: email,
        subject: `Portfolio letter from ${name}`,
        text: `My name is ${name} and I'd like to talk about ${topic}\n\nWrite back to me at ${email}`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`Resend answered ${response.status}`);
  } catch (error) {
    console.error("Contact form:", error);
    return NextResponse.json({ error: "Could not send." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
