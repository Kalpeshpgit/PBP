export default async function handler(req, res) {
  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Basic rate limiting via Vercel edge — allow all origins but restrict method
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  const { prompt } = req.body;

  if (!prompt || typeof prompt !== 'string' || prompt.trim().length === 0) {
    return res.status(400).json({ error: 'A prompt is required.' });
  }

  if (prompt.length > 2000) {
    return res.status(400).json({ error: 'Prompt too long. Please keep it under 2000 characters.' });
  }

  const systemPrompt = `You are an expert in Perspective-Based Prompting (PBP) — a framework coined by [Your Name] at Synergy Technologies. PBP embeds three distinct perspectives into any prompt to create balanced, resilient AI outputs.

The Trinity of Perspectives:
- The Optimist: focuses on possibilities, best-case outcomes, ambition, what could go right
- The Realist: focuses on what is practically achievable, feasible constraints, data and resource reality
- The Pessimist: focuses on risks, blind spots, what could go wrong, failure modes

Respond ONLY with a JSON object (no markdown, no backticks):
{"optimist":"2-3 sentences reframing the prompt from the Optimist lens","realist":"2-3 sentences reframing the prompt from the Realist lens","pessimist":"2-3 sentences reframing the prompt from the Pessimist lens","pbp":"4-6 sentence unified PBP prompt weaving all three perspectives into one balanced actionable prompt an AI agent or human can act on"}`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 1000,
        system: systemPrompt,
        messages: [{ role: 'user', content: `Transform this prompt using PBP: "${prompt.trim()}"` }],
      }),
    });

    if (!response.ok) {
      const err = await response.json();
      console.error('Anthropic API error:', err);
      return res.status(502).json({ error: 'AI service error. Please try again.' });
    }

    const data = await response.json();
    const text = data.content.map(i => i.text || '').join('');
    const parsed = JSON.parse(text.replace(/```json|```/g, '').trim());

    return res.status(200).json(parsed);

  } catch (err) {
    console.error('Proxy error:', err);
    return res.status(500).json({ error: 'Something went wrong. Please try again.' });
  }
}
