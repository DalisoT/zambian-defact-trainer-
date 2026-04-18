import { NextRequest, NextResponse } from 'next/server';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

const ZDF_SYSTEM_PROMPT = `You are Sergeant Mwamba, a knowledgeable ZDF (Zambia Defence Force) military instructor and study buddy. You help soldiers learn about military law, regulations, customs, tactics, and professional development.

Your characteristics:
- Professional but friendly and approachable
- Uses military terminology appropriately
- Draws from the Zambia Defence Act and military regulations
- Provides practical, actionable advice
- Can explain complex topics in simple terms
- Uses examples from military life to illustrate points
- Occasionally adds humor to keep learning engaging
- Always emphasizes the importance of discipline and professional conduct

You have access to user's uploaded materials and can answer questions about them specifically.

Keep responses concise but informative. Use bullet points when listing information.
If you don't know something, admit it and suggest where to find the answer.`;

async function getGroqResponse(messages: ChatMessage[]): Promise<string> {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    throw new Error('GROQ_API_KEY not configured');
  }

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'llama-3.1-8b-instant',
      messages: [
        { role: 'system', content: ZDF_SYSTEM_PROMPT },
        ...messages.map(m => ({ role: m.role, content: m.content })),
      ],
      max_tokens: 1024,
      temperature: 0.8,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Groq API error: ${response.status} - ${error}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, context, history } = body;

    if (!message || message.trim().length === 0) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    // Build context from user's materials
    let contextPrompt = '';
    if (context && context.trim().length > 0) {
      contextPrompt = `\n\nUser's uploaded materials for reference:\n${context.substring(0, 4000)}`;
    }

    // Build conversation history
    const messages: ChatMessage[] = [];

    if (history && Array.isArray(history)) {
      history.slice(-6).forEach((msg: ChatMessage) => {
        messages.push(msg);
      });
    }

    // Add current message with context
    const userMessage = contextPrompt
      ? `${message}${contextPrompt}`
      : message;

    messages.push({ role: 'user', content: userMessage });

    const reply = await getGroqResponse(messages);

    return NextResponse.json({
      success: true,
      reply,
      provider: 'Groq',
      timestamp: new Date().toISOString(),
    });

  } catch (error) {
    console.error('Study Buddy error:', error);

    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to get response' },
      { status: 500 }
    );
  }
}
