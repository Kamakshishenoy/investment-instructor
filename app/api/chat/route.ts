import { AIMessage, HumanMessage, SystemMessage } from "@langchain/core/messages";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const systemPrompt = `You are the Investment Instructor educational assistant. Explain mutual funds, stocks and markets, fixed deposits, PPF, NPS, insurance, investment basics, risk, and returns in plain language for beginners. Be balanced, distinguish general education from personalized advice, never claim to be a certified financial advisor, never guarantee returns, and encourage users to consider their circumstances and consult an appropriately qualified professional for personal advice. If asked outside finance, politely redirect to financial education.`;

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "The AI assistant is not configured. Set GEMINI_API_KEY in the server environment." },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  if (
    typeof body !== "object" ||
    body === null ||
    !("messages" in body) ||
    !Array.isArray(body.messages) ||
    body.messages.length === 0 ||
    body.messages.length > 20
  ) {
    return NextResponse.json({ error: "Provide between 1 and 20 chat messages." }, { status: 400 });
  }

  const rawMessages = body.messages;
  if (
    rawMessages.some(
      (message) =>
        typeof message !== "object" ||
        message === null ||
        !("role" in message) ||
        !("content" in message) ||
        (message.role !== "user" && message.role !== "assistant") ||
        typeof message.content !== "string" ||
        message.content.trim().length === 0 ||
        message.content.length > 4000,
    )
  ) {
    return NextResponse.json({ error: "Chat messages must have a valid role and non-empty text (up to 4,000 characters)." }, { status: 400 });
  }

  const latest = rawMessages[rawMessages.length - 1];
  if (latest.role !== "user") {
    return NextResponse.json({ error: "The latest chat message must be from the user." }, { status: 400 });
  }

  try {
    const model = new ChatGoogleGenerativeAI({
      apiKey,
      model: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
      temperature: 0.4,
    });
    const history = rawMessages.map((message) =>
      message.role === "user"
        ? new HumanMessage(message.content)
        : new AIMessage(message.content),
    );
    const response = await model.invoke([new SystemMessage(systemPrompt), ...history]);
    const reply =
      typeof response.content === "string"
        ? response.content
        : response.content
            .filter((part) => part.type === "text")
            .map((part) => part.text)
            .join("");

    if (!reply.trim()) {
      return NextResponse.json({ error: "The AI service returned an empty response. Please try again." }, { status: 502 });
    }
    return NextResponse.json({ reply });
  } catch (error) {
    console.error(
      "Investment Instructor chatbot request failed:",
      error instanceof Error ? error.name : "Unknown error",
    );
    return NextResponse.json(
      { error: "The AI assistant is temporarily unavailable. Please try again shortly." },
      { status: 502 },
    );
  }
}
