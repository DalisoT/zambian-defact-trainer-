import { NextRequest, NextResponse } from 'next/server';

interface SearchResult {
  type: 'scenario' | 'lesson' | 'drill' | 'material';
  id: string;
  title: string;
  excerpt: string;
  relevance: number;
  courseId?: string;
}

async function searchWithGroq(query: string, context: string): Promise<string> {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    throw new Error('GROQ_API_KEY not configured');
  }

  const systemPrompt = `You are a ZDF military knowledge assistant. Search the provided context to answer the user's question.

Provide a helpful, accurate response based on the context. If the answer isn't in the context, say so.

Format your response as:
ANSWER: [Your answer here]

RELEVANT_SECTIONS:
- [Key point 1]
- [Key point 2]
- [Key point 3]`;

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'llama-3.1-8b-instant',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: `Question: ${query}\n\nContext:\n${context.substring(0, 6000)}` },
      ],
      max_tokens: 1024,
      temperature: 0.5,
    }),
  });

  if (!response.ok) {
    throw new Error(`Groq API error: ${response.status}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { query } = body;

    if (!query || query.trim().length < 2) {
      return NextResponse.json(
        { error: 'Query must be at least 2 characters' },
        { status: 400 }
      );
    }

    // Build search context from materials and courses
    let context = '';

    // Add user uploaded materials
    if (typeof window !== 'undefined') {
      try {
        const materials = JSON.parse(localStorage.getItem('userMaterials') || '[]');
        materials.forEach((m: any) => {
          context += `Document: ${m.title}\n${m.content.substring(0, 2000)}\n\n`;
        });
      } catch {
        // localStorage not available
      }
    }

    // Add course content
    context += `
ZAMBIA DEFENCE ACT SECTIONS:
Section 27 - Obedience to Lawful Commands: Any person subject to military law who disobeys a lawful command given by his superior officer shall be guilty of an offence.

Section 33 - Aiding the Enemy: Any person subject to military law who, with intent to assist the enemy, communicates with or gives intelligence to the enemy shall be guilty of an offence.

Section 38 - Mutiny: Any person subject to military law who takes part in a mutiny shall be guilty of an offence.

Section 39 - Insubordination: Any person subject to military law who uses threatening or insulting language to a superior officer shall be guilty of an offence.

Section 40 - Conduct to the Prejudice of Good Order: Any person subject to military law who commits any act to the prejudice of good order and military discipline shall be guilty of an offence.

Section 42 - Desertion: Any person subject to military law who deserts or attempts to desert shall be guilty of an offence.

Section 43 - Absence Without Leave: Any person subject to military law who is absent without leave shall be guilty of an offence.

Section 47 - Malingering: Any person subject to military law who feigns disease to render himself unfit for duty shall be guilty of malingering.

Section 48 - Drunkenness: Any person subject to military law who is drunk on duty shall be guilty of an offence.
`;

    const answer = await searchWithGroq(query, context);

    return NextResponse.json({
      success: true,
      query,
      answer,
      provider: 'Groq',
      timestamp: new Date().toISOString(),
    });

  } catch (error) {
    console.error('Search error:', error);

    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Search failed' },
      { status: 500 }
    );
  }
}
