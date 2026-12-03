import { GoogleGenAI, type GenerateContentParameters, type GenerateContentResponse } from '@google/genai';

export const GEMINI_MODEL = 'gemini-4-hydrogen';
export const GEMINI_FALLBACK_MODELS = [
  GEMINI_MODEL,
  'gemini-3.1-flash-lite',
  'gemini-2.5-flash',
] as const;

export function resolveGeminiApiKey(): string | null {
  const raw =
    process.env.GEMINI_API_KEY ||
    process.env.VITE_GEMINI_API_KEY ||
    process.env.API_KEY ||
    '';
  const trimmed = raw.trim();
  if (
    !trimmed ||
    trimmed === 'MY_GEMINI_API_KEY' ||
    trimmed === 'your_api_key_here'
  ) {
    return null;
  }
  return trimmed;
}

export function createGeminiClient(): GoogleGenAI {
  const apiKey = resolveGeminiApiKey();
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY_MISSING');
  }

  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function getErrorStatus(error: unknown): number | undefined {
  if (typeof error === 'object' && error !== null && 'status' in error) {
    const status = (error as { status?: unknown }).status;
    if (typeof status === 'number') return status;
  }
  return undefined;
}

function isModelNotFoundError(error: unknown): boolean {
  const status = getErrorStatus(error);
  if (status === 404) return true;

  const raw = error instanceof Error ? error.message : String(error);
  const lower = raw.toLowerCase();
  return (
    raw.includes('NOT_FOUND') ||
    raw.includes('404') ||
    lower.includes('not found') ||
    lower.includes('no longer available') ||
    lower.includes('is not supported for')
  );
}

function isTransientUpstreamError(error: unknown): boolean {
  const status = getErrorStatus(error);
  if (status === 429 || status === 500 || status === 502 || status === 503 || status === 504) {
    return true;
  }

  const raw = error instanceof Error ? error.message : String(error);
  const lower = raw.toLowerCase();
  return (
    raw.includes('UNAVAILABLE') ||
    raw.includes('RESOURCE_EXHAUSTED') ||
    raw.includes('503') ||
    lower.includes('high demand') ||
    lower.includes('overloaded') ||
    lower.includes('fetch failed') ||
    lower.includes('econnreset') ||
    lower.includes('etimedout')
  );
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function generateContentWithFallback(
  ai: GoogleGenAI,
  params: Omit<GenerateContentParameters, 'model'>
): Promise<GenerateContentResponse> {
  let lastError: unknown;

  for (const model of GEMINI_FALLBACK_MODELS) {
    for (let attempt = 0; attempt < 2; attempt += 1) {
      try {
        return await ai.models.generateContent({
          ...params,
          model,
        });
      } catch (error) {
        lastError = error;
        const status = getErrorStatus(error);
        console.error(`[gemini] generateContent failed (model=${model}, attempt=${attempt + 1}):`, {
          status,
          message: error instanceof Error ? error.message : String(error),
        });

        if (isModelNotFoundError(error)) {
          break;
        }
        if (isTransientUpstreamError(error)) {
          if (attempt === 0) {
            await sleep(450);
            continue;
          }
          break;
        }
        throw error;
      }
    }
  }

  throw lastError;
}

export async function sendChatMessageWithFallback(
  ai: GoogleGenAI,
  params: {
    history: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }>;
    systemInstruction: string;
    message: string;
  }
): Promise<GenerateContentResponse> {
  let lastError: unknown;

  for (const model of GEMINI_FALLBACK_MODELS) {
    for (let attempt = 0; attempt < 2; attempt += 1) {
      try {
        const chat = ai.chats.create({
          model,
          history: params.history,
          config: { systemInstruction: params.systemInstruction },
        });
        return await chat.sendMessage({ message: params.message });
      } catch (error) {
        lastError = error;
        const status = getErrorStatus(error);
        console.error(`[gemini] chat.sendMessage failed (model=${model}, attempt=${attempt + 1}):`, {
          status,
          message: error instanceof Error ? error.message : String(error),
        });

        if (isModelNotFoundError(error)) {
          break;
        }
        if (isTransientUpstreamError(error)) {
          if (attempt === 0) {
            await sleep(450);
            continue;
          }
          break;
        }
        throw error;
      }
    }
  }

  throw lastError;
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

export function mapGeminiErrorToTurkish(
  error: unknown,
  routeName = 'api/gemini'
): { status: number; message: string } {
  const status = getErrorStatus(error);
  const raw = error instanceof Error ? error.message : String(error);

  console.error(`[${routeName}] Request error:`, {
    status,
    name: error instanceof Error ? error.name : typeof error,
    message: raw,
  });

  if (raw.includes('GEMINI_API_KEY_MISSING')) {
    return {
      status: 500,
      message:
        'Yapay zeka servisi için sunucu API anahtarı henüz yapılandırılmamış. Lütfen ortam değişkenlerini kontrol edin.',
    };
  }
  if (
    status === 400 ||
    status === 401 ||
    status === 403 ||
    raw.includes('PERMISSION_DENIED') ||
    raw.includes('API_KEY_INVALID') ||
    raw.includes('403') ||
    raw.includes('400')
  ) {
    return {
      status: status === 403 ? 403 : 400,
      message:
        'Yapay zeka API anahtarı geçersiz veya izin reddedildi. Lütfen Ayarlar > Sırlar (Secrets) panelindeki GEMINI_API_KEY değerini kontrol edin.',
    };
  }
  if (status === 429 || raw.includes('RESOURCE_EXHAUSTED') || raw.includes('429')) {
    return {
      status: 429,
      message:
        'Şu anda çok fazla yapay zeka isteği gönderildi. Lütfen birkaç saniye bekleyip tekrar deneyin.',
    };
  }
  if (
    status === 503 ||
    raw.includes('UNAVAILABLE') ||
    raw.includes('503') ||
    raw.toLowerCase().includes('high demand')
  ) {
    return {
      status: 503,
      message:
        'Yapay zeka servisi şu anda yoğun. Lütfen birkaç saniye bekleyip tekrar dene.',
    };
  }
  if (status === 404 || raw.includes('NOT_FOUND') || raw.includes('404')) {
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
