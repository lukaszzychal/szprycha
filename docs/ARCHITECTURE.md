# Architektura

Jedna statyczna strona (Astro, TypeScript strict). Bez serwera, bazy i analityki. Jedyny skrypt w przeglądarce obsługuje przykładową rezerwację, która niczego nie wysyła ani nie zapisuje. Uzasadnienie: [ADR 0002](adr/0002-astro.md), [ADR 0003](adr/0003-demo-booking.md).

```text
src/content/site.ts     fakty, teksty powtarzalne i przykładowe zajęte godziny (jedno źródło)
src/lib/format.ts       czyste funkcje: cena, godziny, tel:, mailto: (błędna wartość przerywa build)
src/lib/calendar.ts     czyste funkcje: siatka miesiąca, dostępność dni i godzin
src/lib/booking.ts      czysta walidacja formularza
src/scripts/booking.ts  obsługa DOM rezerwacji
src/components/         Masthead, PriceList, Logistics (oddanie roweru i kontakt), Booking
src/pages/index.astro   dokument, sekcja otwierająca, stopka
src/styles/             poster.css (wariant b-refined) i booking.css, wbudowywane w HTML
tests/                  testy funkcji, wyrenderowanej strony i formularza (jsdom)
```

Testy strony budują ją w `tests/global-setup.ts` do katalogu tymczasowego, więc nie wymagają wcześniejszego `npm run build`.

Zasady:

- Zakresy godzin i skrót dni są zawijane w `.nowrap`; test wykrywa wystąpienie poza nim.
- Adres jest zapisany raz w `contact`; teksty używają go w mianowniku („pod adres …”), bez odmiany.
- Reguły rezerwacji są w `src/lib/`, a `src/scripts/` tylko łączy je z DOM.
