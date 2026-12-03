import { NextRequest, NextResponse } from 'next/server';
import { Type } from '@google/genai';
import {
  buildTutorSystemInstruction,
  createGeminiClient,
  generateContentWithFallback,
  mapGeminiErrorToTurkish,
} from '@/lib/gemini';

interface EvaluateRequestBody {
  grade: number;
  lessonCode: string;
  lessonTitle: string;
  mebOutcome: string;
  question: string;
  sampleAnswer: string;
  evaluationFocus: string;
  studentAnswer: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as EvaluateRequestBody;
    const {
      grade,
      lessonCode,
      lessonTitle,
      mebOutcome,
      question,
      sampleAnswer,
      evaluationFocus,
      studentAnswer,
    } = body;

    if (!studentAnswer || studentAnswer.trim().length < 3) {
      return NextResponse.json(
        { error: 'Değerlendirme yapabilmem için önce cevabını yazmalısın.' },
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

    const evaluationPrompt = [
      `Evaluate the following Grade ${grade} Turkish middle school student's answer to an open-ended MEB written exam scenario question.`,
      `Scenario Question (in Turkish): "${question}"`,
      `Reference Model Answer (in Turkish): "${sampleAnswer}"`,
      `Key Evaluation Rubric Focus (in English): "${evaluationFocus}"`,
      `Student's Submitted Answer (in Turkish): "${studentAnswer.trim()}"`,
      '',
      'Grading Rubric (0 to 10 points):',
      '- 9-10: Accurate, complete, addresses all parts of the scenario with clear reasoning.',
      '- 6-8: Mostly correct understanding, missing minor details or reasoning depth.',
      '- 3-5: Partial understanding or vague explanation; misses a key concept.',
      '- 0-2: Off-topic, incorrect, or blank/non-meaningful response.',
      '',
      'Output all feedback text, strengths, and improvement tips in warm, encouraging, age-appropriate Turkish.',
    ].join('\n');

    const response = await generateContentWithFallback(ai, {
      contents: evaluationPrompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: {
              type: Type.INTEGER,
              description: 'Numeric rubric score from 0 to 10.',
            },
            feedback: {
              type: Type.STRING,
              description: 'Constructive overall summary feedback in warm Turkish for a middle school student.',
            },
            strengths: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'List of 1 to 3 positive points in the student answer, written in Turkish.',
            },
            improvements: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'List of 1 to 2 actionable hints or missing concepts to improve the answer, written in Turkish.',
            },
          },
          required: ['score', 'feedback', 'strengths', 'improvements'],
        },
      },
    });

    const rawText = (response.text ?? '{}').trim();
    const parsed = JSON.parse(rawText);
    const clampedScore = Math.max(0, Math.min(10, Math.round(Number(parsed.score) || 0)));

    return NextResponse.json({
      score: clampedScore,
      feedback: String(parsed.feedback ?? ''),
      strengths: Array.isArray(parsed.strengths) ? parsed.strengths.map(String) : [],
      improvements: Array.isArray(parsed.improvements) ? parsed.improvements.map(String) : [],
    });
  } catch (error) {
    const mapped = mapGeminiErrorToTurkish(error, 'api/evaluate');
    return NextResponse.json({ error: mapped.message }, { status: mapped.status });
  }
}
