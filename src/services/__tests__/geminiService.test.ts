// Testy hlavních toků analýzy s falešným Gemini klientem (MCT-03).
// Běží bez sítě a bez API klíče: npm test
import {
  clearCache,
  getComprehensiveAnalysis,
  getImprovementSuggestions,
  getStyleOfMusic,
  getSunoFormattedLyrics,
} from '../geminiService';
import { createFakeGemini } from '../../test/fakeGemini';

beforeEach(() => clearCache());

describe('getComprehensiveAnalysis', () => {
  it('parsuje JSON odpověď a grounding atribuce', async () => {
    const { ai, calls } = createFakeGemini([
      JSON.stringify({
        genre: 'pop rock',
        weakSpots: [{ text: 'slabý verš', description: 'klišé', startIndex: 0, endIndex: 9 }],
        topArtists: ['Interpret A'],
        rankedGenres: ['pop rock', 'indie'],
      }),
    ]);
    const result = await getComprehensiveAnalysis(ai, 'slabý verš\nrefrén');
    expect(result.genre).toBe('pop rock');
    expect(result.weakSpots).toHaveLength(1);
    expect(result.topArtists.artists).toEqual(['Interpret A']);
    expect(result.topArtists.attributions?.[0].web?.title).toBe('Falešný zdroj');
    expect(result.rankedGenres).toEqual(['pop rock', 'indie']);
    expect(calls).toHaveLength(1);
    expect(calls[0].contents).toContain('slabý verš');
  });

  it('druhé volání stejného textu vezme z cache', async () => {
    const { ai, calls } = createFakeGemini([
      JSON.stringify({ genre: 'folk', weakSpots: [], topArtists: [], rankedGenres: [] }),
    ]);
    await getComprehensiveAnalysis(ai, 'text');
    await getComprehensiveAnalysis(ai, 'text');
    expect(calls).toHaveLength(1);
  });

  it('neplatný JSON vrátí fallback místo pádu', async () => {
    const { ai } = createFakeGemini(['tohle není json']);
    const result = await getComprehensiveAnalysis(ai, 'jiný text');
    expect(result.genre).toBe('Neznámý žánr');
    expect(result.weakSpots).toEqual([]);
  });
});

describe('getImprovementSuggestions', () => {
  it('vrátí pole návrhů i z odpovědi obalené v markdownu', async () => {
    const { ai } = createFakeGemini(['```json\n["návrh 1", "návrh 2"]\n```']);
    const result = await getImprovementSuggestions(ai, 'text', {
      text: 'slabý verš',
      description: 'klišé',
      startIndex: 0,
      endIndex: 9,
    });
    expect(result).toEqual(['návrh 1', 'návrh 2']);
  });
});

describe('limity výstupu', () => {
  it('getSunoFormattedLyrics ořízne přes 3000 znaků', async () => {
    const { ai } = createFakeGemini(['x'.repeat(4000)]);
    const result = await getSunoFormattedLyrics(ai, 'text', 'pop');
    expect(result.length).toBeLessThanOrEqual(3000);
    expect(result).toContain('[ZKRÁCENO]');
  });

  it('getStyleOfMusic ořízne přes 200 znaků', async () => {
    const { ai } = createFakeGemini(['y'.repeat(300)]);
    const result = await getStyleOfMusic(ai, 'pop');
    expect(result.length).toBeLessThanOrEqual(200);
  });
});
