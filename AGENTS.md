# AGENTS.md – MCText

> Stav: **pozastavený prototyp** (audit 26. 12. 2026). Jen minimální hygiena;
> nové funkce bez pokynu uživatele nepřidávat. Příbuzný projekt:
> `producer-ai` (novější editor po řádcích) – viz analýza sdílení editoru
> v producer-ai `docs/SDILENI-EDITORU-MCTEXT.md`.

Analyzátor textů písní a pomocník pro Suno.ai: určení žánru, slabá místa,
návrhy vylepšení, formátování pro Suno a „Style of Music“ přes Gemini.

## Struktura a příkazy

- `src/services/geminiService.ts` – všechny Gemini volání (SDK
  `@google/genai`), cache odpovědí, parsování JSON s fallbacky.
- `src/components/`, `src/knowledge/`, `src/persona.ts` – UI a znalostní texty.
- Spuštění: `npm install && npm run dev`; build: `npm run build`.
- Testy: `npm test` (Jest). Testy služby používají falešného klienta
  `src/test/fakeGemini.ts` – běží bez sítě a bez klíče, žádné placené volání.

## Klíče a tajemství – tvrdá pravidla

- API klíč patří **mimo repozitář**: lokálně do `.env` (je v `.gitignore`,
  vzor je `.env.example` bez hodnot), v nasazení do proměnných prostředí /
  secret manageru. Nikdy klíč necommitovat, nepsat do kódu, README ani
  tohoto souboru – ani částečně.
- Historicky byl v repozitáři commitnutý `.env` (audit MCT-01): soubor se
  odstraňuje přes PR a případný klíč musí rotovat vlastník účtu. Obsah
  `.env` nečíst.
- Před commitem zkontrolovat `git status`, že `.env` není mezi změnami;
  v repozitáři je pre-commit/gitleaks kontrola tajemství.
