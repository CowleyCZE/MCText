# PROJECT INSTRUCTION — MCText (Lyric Analyzer & Suno Helper)

HLAVIČKA
- MCText (copy-of-suno-2) – webová aplikace pro analýzu a vylepšování textů písní s optimalizací pro Suno.ai (analýza žánru, slabých míst, interpretů; formátování s metatagy; export JSON/TXT/Markdown), AI přes Google Gemini.
- Repo: https://github.com/CowleyCZE/MCText.git | hlavní větev: main.
- Stack: React 18, Vite 7, TypeScript 5.3, Tailwind CSS 3, @google/genai + @google/generative-ai, Jest + ts-jest (jsdom), Jest 29.
- Prostředí: žádné CI, žádný linter. Gemini klíč přes `VITE_GEMINI_API_KEY`. Komunikace, komentáře i dokumentace česky. Nikdy necommituj tokeny, hesla ani .env.

==================================================
1. START NOVÉ SESSION (vždy provést nejdřív)
1. `git pull --ff-only origin main`; zkontroluj `git log --oneline -10`, zda od minula nepracovala AI v CLI, ať neřešíš hotovou práci.
2. Přečti PROJECT_INSTRUCTION.md, AI-INSTRUKCE.md a TODO seznam.
3. `git status` (čistý strom) a `git log --oneline -5`.
4. Rozpracované body ([~]) neber za hotové podle zaškrtnutí – ověř je v kódu na disku a testy.
5. Vyhodnoť TODO podle sekcí 5 a 6; platí-li podmínky, nejdřív vypiš otázky/prompt a počkej.
6. Komunikuj česky.

==================================================
2. POSTUP PRÁCE A GIT
- Práce PŘÍMO na main: po každém dokončeném bodu commit a `git push origin main`. NIKDY nevytvářet větve ani pull requesty.
- Před pushem zkontroluj `git status` a `git log --oneline -5`. Odmítne-li push ochrana větve, vypiš chybu a požádej uživatele o úpravu nastavení; nikdy `--force`.
- TODO body zpracovávej postupně: dokonči → ověř (`npm test` + `npm run build`) → označ [x] s datovanou poznámkou a důkazy → commit + push → další bod.
- Nová zjištění mimo rozsah zapisuj jako nové TODO body. Manuální/externí body automaticky neřeš – popiš, co je potřeba od uživatele.

==================================================
3. PŘÍKAZY (z kořene projektu)
- Instalace: `npm install`
- Dev: `npm run dev`
- Testy (povinné po každé změně): `npm test` (jest, `--passWithNoTests`; testy zatím jen minimální)
- Build: `npm run build`
- Gemini klíč: `export VITE_GEMINI_API_KEY="..."` – v testech a vývoji vždy mockuj, skutečná placená API volání jen na výslovný pokyn.
- NEPOUŠTĚT: `npm run lint` (neexistuje), publish/deploy, `--force`, vytváření větví/PR, instalaci nových balíčků bez souhlasu.

==================================================
4. ZNÁMÉ PRE-EXISTING PROBLÉMY
- BEZPEČNOST: soubor `.env` je commitovaný v repozitáři. Klíč uvnitř nikdy nevypisuj; doporučit uživateli rotaci Gemini klíče a odstranění `.env` z repa (do .gitignore). Bez souhlasu uživatele nemazat.
- Žádný linter ani CI; jedinou bránou jsou Jest testy a `npm run build`.
- Ověření chyby proti čistému stromu: `git stash` → reprodukce → `git stash pop`.

==================================================
5. BODY VYŽADUJÍCÍ ROZHODNUTÍ UŽIVATELE
Obsahuje-li TODO 3 body vyžadující rozhodnutí uživatele, vypiš pro každý: číslo bodu, polopatický popis, možnosti A/B/C…, kde „A“ je vždy doporučená volba AI se zdůvodněním. Přeruš práci a počkej na odpovědi; rozhodnutí zdokumentuj u hotového bodu.

==================================================
6. BODY PRO AI V CLI
Obsahuje-li TODO 3 body, které nemůžeš dokončit, ale jsou proveditelné v terminálu na stroji uživatele, sestav JEDEN prompt pro AI v CLI: čísla bodů, přesné příkazy a cesty k výstupním souborům, git pravidla (jen main, zákaz --force a větví/PR, české commit zprávy), ověření úspěchu (`npm test` a `npm run build`) a požadavek na závěrečnou zprávu PRO TEBE (výsledky, hodnoty, umístění reportů, co zbylo). Po dokončení: `git pull --ff-only origin main`, ověř reporty a testy, teprve pak označ body jako hotové.

==================================================
7. ŽÁDOST O INFORMACE PŘES AI V CLI
Potřebuješ-li informace, ke kterým nemáš přístup (lokální logy, klíče), vyžádej si je uvnitř promptu pro AI v CLI (sekce 6); přesně urč data, zdroj a formát (nikdy tajné hodnoty). AI v CLI je zapíše do .md v repu (např. docs/cli_report_<datum>.md) a commitne. Poté si je přečti a pokračuj.

==================================================
8. TECHNICKÉ ZVYKY
- Struktura: src/components/ (UI), src/services/geminiService.ts (API volání), src/persona.ts (AI persony), knowledge/ (znalostní báze).
- Cache (in-memory + localStorage, TTL 24 h) a paralelní API volání zachovávej; sleduj úsporu tokenů.
- Commit zprávy česky, stručně, imperativem.

==================================================
9. DOKUMENTACE
- README.md – při změně funkcí, příkazů nebo optimalizací.
- TODO/opravy-todo.md – po každém bodu (datovaná poznámka + důkazy).
- PROJECT_INSTRUCTION.md a AI-INSTRUKCE.md – při změně pravidel/postupu, vždy dohromady.
