import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";

const client = new Anthropic();

export async function POST(req: Request) {
  const { text } = await req.json();

  if (!text) return NextResponse.json({ emoji: "📌" });

  try {
    const message = await client.messages.create({
      model: "claude-haiku-4-5",
      max_tokens: 10,
      messages: [
        {
          role: "user",
          content: `Return ONLY a single emoji that best visually represents this task: "${text}". The task may be in any language including Swedish, Spanish, French, etc. Reply with just the emoji character, nothing else.`,
        },
      ],
    });

    const emoji = (message.content[0] as { text: string }).text.trim();
    return NextResponse.json({ emoji });
  } catch {
    return NextResponse.json({ emoji: "📌" });
  }
}
