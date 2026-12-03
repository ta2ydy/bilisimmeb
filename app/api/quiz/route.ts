import { NextRequest, NextResponse } from 'next/server';
import { Type } from '@google/genai';
import {
  buildTutorSystemInstruction,
  createGeminiClient,
  generateContentWithFallback,
  mapGeminiErrorToTurkish,
} from '@/lib/gemini';

interface QuizRequestBody {
  grade: number;
  lessonCode: string;
  lessonTitle: string;
  mebOutcome: string;
  lessonSummary: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as QuizRequestBody;
    const { grade, lessonCode, lessonTitle, mebOutcome, lessonSummary } = body;

    if (!grade || !lessonCode || !lessonTitle) {
      return NextResponse.json(
        { error: 'Test oluşturmak için ders bilgisi eksik.' },
        { status: 400 }
      );
    }

    const ai = createGeminiClient();
    const systemInstruction = buildTutorSystemInstruction({
      grade,
      lessonCode,
      lessonTitle,
      mebOutcome,
    });

    const quizPrompt = [
      `Generate exactly 4 grade-appropriate multiple-choice practice questions for Grade ${grade} Lesson ${lessonCode}: "${lessonTitle}".`,
      `Lesson summary: "${lessonSummary}".`,
      `Target MEB outcome: "${mebOutcome}".`,
      'Guidelines:',
      '- All questions, 4 options per question, and explanations MUST be written in natural, clear Turkish for middle school students.',
      '- Include at least 2 scenario-based or application questions rather than pure memorization.',
      '- Make sure each question has exactly 4 distinct options and a valid correctIndex between 0 and 3.',
      '- Explanations should clearly state why the correct option is right in 1-2 encouraging sentences.',
    ].join('\n');

    const response = await generateContentWithFallback(ai, {
      contents: quizPrompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: {
                type: Type.STRING,
                description: 'The multiple-choice question stem written in Turkish.',
              },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Exactly 4 answer choices written in Turkish.',
              },
              correctIndex: {
                type: Type.INTEGER,
                description: 'Zero-based index (0, 1, 2, or 3) of the correct option.',
              },
              explanation: {
                type: Type.STRING,
                description: 'Brief pedagogical explanation in Turkish telling why the answer is correct.',
              },
            },
            required: ['question', 'options', 'correctIndex', 'explanation'],
          },
        },
      },
    });

    const rawText = (response.text ?? '[]').trim();
    const parsed = JSON.parse(rawText);

    if (!Array.isArray(parsed) || parsed.length === 0) {
      return NextResponse.json(
        { error: 'Test soruları oluşturulamadı. Lütfen tekrar dene.' },
        { status: 500 }
      );
    }

    const normalized = parsed.slice(0, 4).map((item) => {
      const options = Array.isArray(item.options) ? item.options.slice(0, 4).map(String) : [];
      const idx = Number(item.correctIndex);
      return {
        question: String(item.question ?? ''),
        options,
        correctIndex: Number.isInteger(idx) && idx >= 0 && idx < options.length ? idx : 0,
        explanation: String(item.explanation ?? ''),
      };
    });

    return NextResponse.json({ questions: normalized });
  } catch (error) {
    const mapped = mapGeminiErrorToTurkish(error, 'api/quiz');
    return NextResponse.json({ error: mapped.message }, { status: mapped.status });
  }
}
