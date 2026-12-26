// Falešný Gemini klient pro testy (MCT-03). Žádná síť, žádný klíč.
// Odpovídá tvaru @google/genai používanému v src/services/geminiService.ts:
// ai.models.generateContent({ model, contents, config }) -> { text, candidates }

export interface FakeGeminiCall {
  model: string;
  contents: string;
  config?: unknown;
}

export type FakeResponder = (call: FakeGeminiCall) => string;

export function createFakeGemini(responder: FakeResponder | string[]) {
  const calls: FakeGeminiCall[] = [];
  const queue = Array.isArray(responder) ? [...responder] : null;
  const ai = {
    models: {
      generateContent: async (call: FakeGeminiCall) => {
        calls.push(call);
        const text = queue ? (queue.shift() ?? '') : (responder as FakeResponder)(call);
        return {
          text,
          candidates: [
            {
              groundingMetadata: {
                groundingChunks: [
                  { web: { uri: 'https://example.invalid/zdroj', title: 'Falešný zdroj' } },
                ],
              },
            },
          ],
        };
      },
    },
  };
  // Typ služby očekává GoogleGenAI; fake implementuje jen použitou část API.
  return { ai: ai as never, calls };
}
