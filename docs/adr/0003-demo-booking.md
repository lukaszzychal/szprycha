# ADR 0003: przykładowa rezerwacja z kalendarzem po stronie przeglądarki

- **Status**: Zaakceptowany
- **Data**: 2027-01-01
- **Zmienia**: [ADR 0002](0002-astro.md) (punkt „bez JavaScriptu w przeglądarce”)

## Kontekst

Autor zlecił, aby przycisk „Umów przegląd” prowadził do przykładowego formularza z kalendarzem na tej samej stronie. Formularz ma niczego nie wysyłać ani nie zapisywać.

## Decyzja

Jeden własny skrypt (TypeScript, budowany przez Astro), bez bibliotek kalendarza. Reguły są w czystych modułach z testami. Dzień i godzina to natywne pola radio. Formularz ma `method="dialog"`, więc poza oknem dialogowym przeglądarka go nie wysyła. Bez JavaScriptu zostają telefon i e-mail.

## Konsekwencje

- Strona nie jest już pojedynczym plikiem HTML: skrypt trafia do `dist/_astro/`, a hosting musi serwować go spod korzenia domeny.
- `jsdom` dochodzi jako zależność deweloperska do testów formularza.
- „Dziś” i minione godziny liczone są według zegara odwiedzającego.
- Prawdziwa rezerwacja wymagałaby backendu, ochrony danych i osobnej decyzji.
