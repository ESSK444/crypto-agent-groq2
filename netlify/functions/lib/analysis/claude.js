/**
 * ANALYSIS LAYER — Groq AI Client
 * Responsibility: call the Groq API and parse the structured response.
 * Groq is free to use — get a key at console.groq.com (no credit card needed).
 * Has no knowledge of data fetching or HTTP routing.
 */

const GROQ_URL   = "https://api.groq.com/openai/v1/chat/completions";
const MODEL      = "llama-3.3-70b-versatile"; // Fast, free, and capable
const MAX_TOKENS = 1500;

/**
 * Call Groq with a pre-built context string and return parsed JSON analysis.
 *
 * @param {string} systemPrompt
 * @param {string} contextBlock
 * @returns {Promise<object>}
 */
async function callClaude(systemPrompt, contextBlock) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) throw new Error("GROQ_API_KEY environment variable not set");

  const res = await fetch(GROQ_URL, {
    method:  "POST",
    headers: {
      "Content-Type":  "application/json",
      "Authorization": `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model:      MODEL,
      max_tokens: MAX_TOKENS,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user",   content: contextBlock  },
      ],
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Groq API error ${res.status}: ${body}`);
  }

  const data = await res.json();
  return parseGroqResponse(data);
}

/** Extract and parse the JSON payload from a Groq response object. */
function parseGroqResponse(data) {
  const raw     = data?.choices?.[0]?.message?.content ?? "{}";
  const cleaned = raw.replace(/```json\s*/gi, "").replace(/```\s*/g, "").trim();

  try {
    return JSON.parse(cleaned);
  } catch (err) {
    throw new Error(`Failed to parse Groq response as JSON: ${err.message}\nRaw: ${cleaned.slice(0, 200)}`);
  }
}

module.exports = { callClaude };
