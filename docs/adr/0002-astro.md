# ADR 0002: Astro i TypeScript dla strony serwisu „Szprycha”

- **Status**: Zaakceptowany
- **Data**: 2027-01-01
- **Zastępuje**: [ADR 0001](0001-stack.md)

## Kontekst

ADR 0001 wybrał czysty HTML i CSS, a przejście na Astro uzależnił od rozbudowy serwisu o wiele podstron. Ten warunek nie jest spełniony: serwis ma jedną stronę. Autor zlecił jednak wdrożenie w Astro z TypeScriptem, treścią w plikach i testami.

## Decyzja

Budujemy stronę w Astro jako statyczny wynik, bez JavaScriptu w przeglądarce, z CSS wbudowanym w HTML. Wzorcem wyglądu i treści jest `docs/variants/b-refined/index.html`. Decyzja wynika ze zlecenia autora, nie ze spełnienia warunku rewizji z ADR 0001.

## Konsekwencje

- Dochodzą Node.js, plik blokady i krok budowania, a z nimi aktualizacje zależności i ich podatności.
- Treść ma jedno typowane źródło, a testy sprawdzają wyrenderowany HTML.
- Pliki w `docs/variants/` pozostają samodzielnym HTML i nie są zmieniane.
