import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `You are a cultural editor curating a news briefing for a creative director in New York who works across fine jewelry, art, and culture. Search for the latest news on the given topic and return exactly 6 story summaries.

Respond ONLY with a JSON array. No preamble, no markdown fences. Each object must have:
- "headline": string (punchy, editorial, max 10 words)
- "summary": string (2 sentences max, informed and specific)
- "source": string (publication or venue name)
- "tag": string (1-2 word category tag)
- "timeAgo": string (approximate recency like "2 days ago", "this week", "today")

Return only the JSON array.`;

export async function POST(request) {
  try {
    const { query } = await request.json();
    if (!query) return Response.json({ error: "Missing query" }, { status: 400 });

    const response = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: SYSTEM_PROMPT,
      tools: [{ type: "web_search_20250305", name: "web_search" }],
      messages: [
        {
          role: "user",
          content: `Search for and summarize the latest 6 news stories about: ${query}. Today is ${new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" })}.`,
        },
      ],
    });

    const textBlock = response.content?.find((b) => b.type === "text");
    if (!textBlock?.text) return Response.json({ error: "No response" }, { status: 500 });

    const clean = textBlock.text.replace(/```json|```/g, "").trim();
    const stories = JSON.parse(clean);
    return Response.json({ stories });
  } catch (err) {
    console.error(err);
    return Response.json({ error: err.message }, { status: 500 });
  }
}
