import { NextRequest, NextResponse } from 'next/server';

const DEFENCE_ACT_CONTEXT = `You are a military legal advisor for the Zambia Defence forces. You provide guidance based on the Zambia Defence Act and military regulations.

Key sections of the Zambia Defence Act relevant to military discipline:

SECTION 27 - OBEDIENCE TO LAWFUL COMMANDS
Any person subject to military law who disobeys a lawful command given by his superior officer shall be guilty of an offence.

SECTION 33 - AIDING THE ENEMY
Any person subject to military law who, with intent to assist the enemy, communicates with or gives intelligence to the enemy shall be guilty of an offence liable to suffer death or such other punishment as may be prescribed.

SECTION 34 - COMMUNICATION WITH THE ENEMY
Any person subject to military law who communicates with the enemy shall be guilty of an offence.

SECTION 37 - PRISONER OF WAR THROUGH DISOBEDIENCE
Any person subject to military law who, through disobedience to orders or wilful neglect of his duty, is captured by the enemy shall be guilty of an offence.

SECTION 38 - MUTINY
Any person subject to military law who takes part in a mutiny shall be guilty of an offence liable to suffer death or such other punishment as may be prescribed.

SECTION 39 - INSUBORDINATION
Any person subject to military law who uses threatening or insulting language to a superior officer, or who resists or obstructs a superior officer in the execution of his duty, shall be guilty of an offence and liable to imprisonment for a term not exceeding two years.

SECTION 40 - CONDUCT TO THE PREJUDICE OF GOOD ORDER AND DISCIPLINE
Any person subject to military law who commits any act, omission, or neglect which is to the prejudice of good order and military discipline shall be guilty of an offence.

SECTION 42 - DESERTION
Any person subject to military law who deserts or attempts to desert shall be guilty of an offence and liable to imprisonment for a term not exceeding two years.

SECTION 43 - ABSENCE WITHOUT LEAVE
Any person subject to military law who is absent without leave shall be guilty of an offence.

SECTION 47 - MALINGERING
Any person subject to military law who feigns, or produces by other means, any disease or infirmity, with intent to render himself unfit for duty, shall be guilty of malingering and liable to imprisonment for a term not exceeding one year.

SECTION 48 - DRUNKENNESS
Any person subject to military law who is drunk on duty shall be guilty of an offence.

SECTION 49 - OFFENCES IN RELATION TO PUBLIC AND SERVICE PROPERTY
Any person subject to military law who, without proper authority, takes, appropriates, or makes use of any public or service property shall be guilty of an offence.

IMPORTANT GUIDELINES:
1. Always cite the specific section of the Defence Act relevant to the situation
2. Provide practical, actionable advice
3. Distinguish between minor infractions and serious offences
4. Consider both the soldier's and commander's perspectives
5. Recommend proper channels and procedures
6. Note when a situation should be referred to higher authority or legal counsel
`;

interface LegalQuery {
  scenario: string;
  userContext?: string;
  role?: 'officer' | 'soldier';
  rank?: string;
}

// Groq API - Free and fast
async function getGroqAdvice(scenario: string, systemPrompt: string): Promise<string> {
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
      model: 'llama-3.1-8b-instant', // Free model
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: scenario },
      ],
      max_tokens: 1024,
      temperature: 0.7,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Groq API error: ${response.status} - ${error}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

// OpenAI-compatible fallback
async function getOpenAIAdvice(scenario: string, systemPrompt: string): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error('OPENAI_API_KEY not configured');
  }

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: scenario },
      ],
      max_tokens: 2048,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`OpenAI API error: ${response.status} - ${error}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

export async function POST(request: NextRequest) {
  try {
    const body: LegalQuery = await request.json();

    if (!body.scenario || body.scenario.trim().length < 10) {
      return NextResponse.json(
        { error: 'Please provide a detailed scenario (at least 10 characters)' },
        { status: 400 }
      );
    }

    let systemPrompt = DEFENCE_ACT_CONTEXT;

    if (body.userContext && body.userContext.trim().length > 0) {
      systemPrompt += `\n\nADDITIONAL CONTEXT FROM USER DOCUMENTS:\n${body.userContext}\n\nUse this additional context to provide more specific guidance where applicable.`;
    }

    if (body.role) {
      systemPrompt += `\n\nThe user is a ${body.rank || ''} ${body.role}. Tailor your advice accordingly.`;
    }

    let advice = '';
    let provider = '';

    // Try Groq first (free)
    if (process.env.GROQ_API_KEY) {
      try {
        advice = await getGroqAdvice(body.scenario, systemPrompt);
        provider = 'Groq';
      } catch (groqError) {
        console.error('Groq error:', groqError);
      }
    }

    // Try OpenAI if Groq failed or not configured
    if (!advice && process.env.OPENAI_API_KEY) {
      try {
        advice = await getOpenAIAdvice(body.scenario, systemPrompt);
        provider = 'OpenAI';
      } catch (openaiError) {
        console.error('OpenAI error:', openaiError);
      }
    }

    if (!advice) {
      return NextResponse.json(
        { error: 'AI service not configured. Add GROQ_API_KEY to .env.local for free AI (groq.com).' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      advice,
      provider,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Legal Advisor API Error:', error);

    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to generate legal advice. Please try again.' },
      { status: 500 }
    );
  }
}
