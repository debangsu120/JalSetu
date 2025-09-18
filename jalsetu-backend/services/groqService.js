import fetch from "cross-fetch";

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";

export async function generateResponse(query) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return {
      text: "Groq API key is not set. Please configure GROQ_API_KEY in .env.",
      model: "groq-llm",
      meta: { mocked: true },
    };
  }

  const body = {
    model: process.env.GROQ_MODEL || "llama-3.1-8b-instant",
    messages: [
      { role: "system", content: "You are a helpful assistant for groundwater and aquifer information." },
      { role: "user", content: query }
    ],
    temperature: 0.2
  };

  const res = await fetch(GROQ_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Groq API error: ${res.status} ${text}`);
  }

  const data = await res.json();
  const content = data?.choices?.[0]?.message?.content || "";
  return {
    text: content,
    model: body.model,
    usage: data?.usage,
  };
}


