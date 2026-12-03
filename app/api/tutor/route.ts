import { NextRequest, NextResponse } from 'next/server';
import {
  buildTutorSystemInstruction,
  createGeminiClient,
  GEMINI_MODEL,
  mapGeminiErrorToTurkish,
} from '@/lib/gemini';

interface ChatTurn {
  role: 'user' | 'model';
  text: string;
}

interface TutorRequestBody {
  mode: 'chat' | 'story' | 'notes' | 'scenario';
  grade: number;
  lessonCode: string;
  lessonTitle: string;
  mebOutcome: string;
  lessonSummary?: string;
  message?: string;
  history?: ChatTurn[];
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as TutorRequestBody;
    const { mode, grade, lessonCode, lessonTitle, mebOutcome, lessonSummary, message, history } = body;

    if (!grade || !lessonCode || !lessonTitle || !mebOutcome) {
      return NextResponse.json(
        { error: 'Ders bilgileri eksik gönderildi. Lütfen sayfayı yenileyip tekrar dene.' },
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

    if (mode === 'story') {
      const prompt = [
        `Explain the core concepts of Grade ${grade} Lesson ${lessonCode} ("${lessonTitle}") through a short, engaging everyday story or game analogy tailored to a Turkish middle school student.`,
        `Lesson summary for context: "${lessonSummary ?? lessonTitle}".`,
        'Requirements:',
        '- Write the entire story and takeaway in warm, vivid Turkish.',
        '- Keep it between 160 and 240 words.',
        '- End with a 2-sentence "Dersten Çıkarılacak Ana Fikir" summary.',
      ].join('\n');

      const response = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents: prompt,
        config: { systemInstruction },
      });

      return NextResponse.json({ reply: response.text ?? '' });
    }

    if (mode === 'notes') {
      const prompt = [
        `Create concise, exam-ready study notes for Grade ${grade} Lesson ${lessonCode} ("${lessonTitle}") aligned with Turkish MEB common written exams.`,
        `Lesson summary for context: "${lessonSummary ?? lessonTitle}".`,
        'Requirements:',
        '- Output everything in clear, student-friendly Turkish.',
        '- Use 5 to 6 crisp bullet points covering key definitions, differences, and common exam pitfalls.',
        '- Include a short "Yazılıda Dikkat Et!" tip at the end.',
      ].join('\n');

      const response = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents: prompt,
        config: { systemInstruction },
      });

      return NextResponse.json({ reply: response.text ?? '' });
    }

    if (mode === 'scenario') {
      const prompt = [
        `Generate ONE brand-new, realistic MEB-style open-ended written exam scenario question for Grade ${grade} Lesson ${lessonCode} ("${lessonTitle}").`,
        `Target MEB outcome: "${mebOutcome}".`,
        'Requirements:',
        '- Write the entire response in Turkish.',
        '- Format cleanly with two Markdown sections:',
        '  1. **Yeni Yazılı Senaryosu:** A realistic middle-school life or technology scenario ending with a clear open-ended question.',
        '  2. **Örnek Cevap Anahtarı:** A concise, full-credit model answer in Turkish.',
        '- Do not repeat trivial definitions; require applying the concept to the scenario.',
      ].join('\n');

      const response = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents: prompt,
        config: { systemInstruction },
      });

      return NextResponse.json({ reply: response.text ?? '' });
    }

    // Default: chat mode
    const cleanMessage = (message ?? '').trim();
    if (!cleanMessage) {
      return NextResponse.json(
        { error: 'Lütfen sormak istediğin soruyu yaz.' },
        { status: 400 }
      );
    }

    const formattedHistory = (history ?? [])
      .slice(-8)
      .map((turn) => ({
        role: turn.role,
        parts: [{ text: turn.text }],
      }));

    const chat = ai.chats.create({
      model: GEMINI_MODEL,
      history: formattedHistory,
      config: { systemInstruction },
    });

    const response = await chat.sendMessage({ message: cleanMessage });
    return NextResponse.json({ reply: response.text ?? '' });
  } catch (error) {
    const mapped = mapGeminiErrorToTurkish(error);
    return NextResponse.json({ error: mapped.message }, { status: mapped.status });
  }
}
