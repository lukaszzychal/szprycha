# Architektura

Jedna statyczna strona (Astro, TypeScript strict). Bez serwera, bazy, formularzy, analityki i JavaScriptu w przeglądarce. Uzasadnienie: [ADR 0002](adr/0002-astro.md).

```text
src/content/site.ts     fakty i teksty powtarzalne (jedno źródło)
src/lib/format.ts       czyste funkcje: cena, godziny, tel:, mailto: (błędna wartość przerywa build)
src/components/         Masthead, PriceList, Logistics (oddanie roweru i kontakt)
src/pages/index.astro   dokument, sekcja otwierająca, stopka
src/styles/poster.css   style wariantu b-refined, wbudowywane w HTML
tests/                  testy funkcji i wyrenderowanej strony
```

Testy strony budują ją w `tests/global-setup.ts` do katalogu tymczasowego, więc nie wymagają wcześniejszego `npm run build`.

Zasady:

- Zakresy godzin i skrót dni są zawijane w `.nowrap`; test wykrywa wystąpienie poza nim.
- Forma odmieniona adresu w kroku II jest zapisana osobno w `handoffSteps`; przy zmianie adresu trzeba poprawić oba miejsca.
