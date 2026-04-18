import { NextRequest, NextResponse } from 'next/server';

interface GenerateRequest {
  materialId: string;
  materialContent: string;
  materialTitle: string;
  contentType: 'all' | 'scenarios' | 'drills' | 'lessons';
}

// Groq API - Generate content using AI
async function generateWithGroq(prompt: string, systemPrompt: string): Promise<string> {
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
        { role: 'system', content: systemPrompt },
        { role: 'user', content: prompt },
      ],
      max_tokens: 2048,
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

// System prompts for each content type
const SCENARIO_SYSTEM_PROMPT = `You are an expert ZDF military training instructor. Generate interactive scenario-based learning scenarios from military document content.

Output format - JSON array of scenarios:
{
  "scenarios": [
    {
      "id": "gen-001",
      "title": "Scenario Title",
      "role": "officer|soldier|both",
      "difficulty": "easy|medium|hard",
      "category": "Category",
      "xp_multiplier": 1.0,
      "situation": "Detailed situation description",
      "choices": [
        {
          "id": "choice-a",
          "text": "Choice text",
          "is_correct": true/false,
          "consequence": "What happens if chosen",
          "reference": "Relevant regulation or source",
          "explanation": "Why this is right/wrong",
          "order": 1
        }
      ],
      "reference": "Relevant source or regulation",
      "learning_points": ["Point 1", "Point 2"]
    }
  ]
}

Generate 3-5 realistic military scenarios from the provided content. Each scenario should have 2-4 choices with realistic consequences.`;

const DRILL_SYSTEM_PROMPT = `You are an expert ZDF military training instructor. Generate drill/quiz questions from military document content.

Output format - JSON array:
{
  "questions": [
    {
      "id": "drill-001",
      "type": "recall",
      "question": "The question text",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctIndex": 0,
      "explanation": "Detailed explanation of the answer",
      "reference": "Relevant regulation or source",
      "category": "Topic Category"
    }
  ]
}

Generate 8-12 multiple choice questions. Each question should have 4 options with one correct answer. Mix difficulty levels.`;

const LESSON_SYSTEM_PROMPT = `You are an expert ZDF military training instructor. Generate structured study lessons from military document content.

Output format - JSON:
{
  "title": "Course Title",
  "description": "Brief course description",
  "chapters": [
    {
      "id": "ch-001",
      "title": "Chapter Title",
      "content": "Full chapter content with proper formatting...",
      "order": 1
    }
  ]
}

Generate 3-5 comprehensive chapters. Each chapter should have substantial content (300+ words) covering key topics. Include practical examples where appropriate.`;

export async function POST(request: NextRequest) {
  try {
    const body: GenerateRequest = await request.json();

    if (!body.materialContent || body.materialContent.trim().length < 100) {
      return NextResponse.json(
        { error: 'Material content is too short or empty' },
        { status: 400 }
      );
    }

    // Truncate content if too long (Groq has token limits)
    const truncatedContent = body.materialContent.length > 8000
      ? body.materialContent.substring(0, 8000) + '...'
      : body.materialContent;

    const result: any = {
      materialId: body.materialId,
      generatedAt: new Date().toISOString(),
    };

    // Generate content based on requested type
    if (body.contentType === 'all' || body.contentType === 'scenarios') {
      try {
        const response = await generateWithGroq(
          `Generate military training scenarios from this document content:\n\n${truncatedContent}`,
          SCENARIO_SYSTEM_PROMPT
        );

        // Parse JSON from response
        const jsonMatch = response.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]);
          result.scenarios = parsed.scenarios || [];
        }
      } catch (e) {
        console.error('Scenario generation failed:', e);
        result.scenarios = [];
      }
    }

    if (body.contentType === 'all' || body.contentType === 'drills') {
      try {
        const response = await generateWithGroq(
          `Generate drill questions from this document content:\n\n${truncatedContent}`,
          DRILL_SYSTEM_PROMPT
        );

        const jsonMatch = response.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]);
          result.drillQuestions = parsed.questions || [];
        }
      } catch (e) {
        console.error('Drill generation failed:', e);
        result.drillQuestions = [];
      }
    }

    if (body.contentType === 'all' || body.contentType === 'lessons') {
      try {
        const response = await generateWithGroq(
          `Generate study lessons from this document content:\n\nTitle: ${body.materialTitle}\n\n${truncatedContent}`,
          LESSON_SYSTEM_PROMPT
        );

        const jsonMatch = response.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]);
          result.lessons = parsed;
        }
      } catch (e) {
        console.error('Lesson generation failed:', e);
        result.lessons = null;
      }
    }

    // Store generated content
    const generatedContent = JSON.parse(localStorage.getItem('generatedContent') || '{}');
    generatedContent[body.materialId] = result;
    localStorage.setItem('generatedContent', JSON.stringify(generatedContent));

    return NextResponse.json({
      success: true,
      data: result,
    });

  } catch (error) {
    console.error('Content generation error:', error);

    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to generate content' },
      { status: 500 }
    );
  }
}
