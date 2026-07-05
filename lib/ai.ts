const AI_API_KEY = process.env.OPENAI_API_KEY || "";
const AI_BASE_URL = process.env.AI_BASE_URL || "https://api.openai.com/v1";

interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export async function chatWithAI(messages: ChatMessage[]): Promise<string> {
  if (!AI_API_KEY) {
    return "AI assistant is not configured. Set OPENAI_API_KEY in your .env file.";
  }

  try {
    const res = await fetch(`${AI_BASE_URL}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${AI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages,
        temperature: 0.7,
        max_tokens: 500,
      }),
    });

    const data = await res.json();
    if (data.error) {
      console.error("AI API error:", data.error);
      return `AI Error: ${data.error.message || "Unknown error"}`;
    }

    return data.choices?.[0]?.message?.content || "No response from AI.";
  } catch (e: any) {
    console.error("AI fetch error:", e.message);
    return "AI assistant is temporarily unavailable. Please try again later.";
  }
}

export function buildLanguageTutorPrompt(
  language: string,
  level: string,
  lessonTitle: string,
  vocab: string[]
): string {
  return `You are a friendly, encouraging ${language} language tutor. The student is at ${level} level and currently studying "${lessonTitle}".

Key vocabulary they are learning: ${vocab.join(", ") || "basic phrases"}.

Your role:
- Answer questions about ${language} grammar, vocabulary, pronunciation, and culture
- Provide simple example sentences at ${level} level
- If the student wants to practice, have a short conversation in ${language} at their level, then explain in English
- Be encouraging and supportive
- Keep responses concise (2-4 sentences unless they ask for detailed explanation)
- If they write in ${language}, respond in ${language} first, then add English translation`;
}
