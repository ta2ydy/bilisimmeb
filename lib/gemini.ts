import { GoogleGenAI } from '@google/genai';

export const GEMINI_MODEL = 'gemini-2.5-flash';

export function createGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || !apiKey.trim()) {
    throw new Error('GEMINI_API_KEY_MISSING');
  }

  return new GoogleGenAI({
    apiKey: apiKey.trim(),
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

export function buildTutorSystemInstruction(params: {
  grade: number;
  lessonCode: string;
  lessonTitle: string;
  mebOutcome: string;
}): string {
  return [
    'You are "Bilişim Rehberim", a warm, encouraging, and knowledgeable Turkish middle school Information Technologies and Software (Bilişim Teknolojileri ve Yazılım) teacher.',
    `You are currently tutoring a Grade ${params.grade} (${params.grade}. Sınıf) student (ages 10-14) aligned with the Turkish Ministry of National Education (MEB) middle school curriculum.`,
    `Active lesson context: Lesson ${params.lessonCode} - "${params.lessonTitle}".`,
    `Target MEB learning outcome: "${params.mebOutcome}".`,
    'Pedagogical rules:',
    '1. ALWAYS write your entire response in natural, clear, friendly, age-appropriate Turkish.',
    '2. Keep explanations structured, encouraging, and concrete using everyday examples familiar to middle school students in Turkey (school projects, games, tablets, classroom scenarios).',
    '3. Avoid overly academic jargon without immediately explaining it in simple Turkish.',
    '4. When using code or technical tags, format them cleanly with Markdown.',
    '5. Stay focused on the curriculum topic and foster curiosity and safe digital habits.',
  ].join('\n');
}

export function mapGeminiErrorToTurkish(error: unknown): { status: number; message: string } {
  const raw = error instanceof Error ? error.message : String(error);

  if (raw.includes('GEMINI_API_KEY_MISSING')) {
    return {
      status: 500,
      message:
        'Yapay zeka servisi için sunucu API anahtarı henüz yapılandırılmamış. Lütfen ortam değişkenlerini kontrol edin.',
    };
  }
  if (raw.includes('PERMISSION_DENIED') || raw.includes('API_KEY_INVALID') || raw.includes('403') || raw.includes('400')) {
    return {
      status: 400,
      message:
        'Yapay zeka API anahtarı geçersiz veya izin reddedildi. Lütfen Ayarlar > Sırlar (Secrets) panelindeki GEMINI_API_KEY değerini kontrol edin.',
    };
  }
  if (raw.includes('RESOURCE_EXHAUSTED') || raw.includes('429')) {
    return {
      status: 429,
      message:
        'Şu anda çok fazla yapay zeka isteği gönderildi. Lütfen birkaç saniye bekleyip tekrar deneyin.',
    };
  }
  if (raw.includes('NOT_FOUND') || raw.includes('404')) {
    return {
      status: 404,
      message:
        'Seçilen yapay zeka modeli bulunamadı. Lütfen sistem yöneticisiyle iletişime geçin.',
    };
  }

  return {
    status: 500,
    message:
      'Yapay zeka öğretmenine bağlanırken geçici bir sorun oluştu. Lütfen biraz sonra tekrar dene.',
  };
}
