# Szprycha

Jednostronicowa strona fikcyjnego serwisu rowerowego „Szprycha” w Gdyni. **Projekt demonstracyjny**: adres i dane kontaktowe są przykładowe.

Astro i TypeScript (strict), strona w pełni statyczna, bez JavaScriptu w przeglądarce.

## Wymagania

Node.js 22.12 lub nowszy (zalecany 22.19 lub nowszy: jedna z zależności Astro, `undici`, deklaruje taki próg i npm ostrzega na starszych wersjach).

## Uruchomienie

```sh
npm ci --ignore-scripts
npm run dev
```

## Skrypty

| Skrypt | Działanie |
| --- | --- |
| `npm run dev` | serwer deweloperski |
| `npm run lint` | ESLint, w tym reguły dostępności dla `.astro` |
| `npm run typecheck` | `astro check` |
| `npm test` | Vitest; sam buduje stronę do katalogu tymczasowego i sprawdza wynikowy HTML |
| `npm run build` | statyczna strona w `dist/` |
| `npm run preview` | podgląd zbudowanej strony |

Skrypty `dev`, `build`, `preview` i `typecheck` wyłączają telemetrię Astro składnią powłoki POSIX (macOS, Linux; w Windows przez WSL lub Git Bash ustawiony jako `script-shell`).

## Treść

Ceny, godziny, kontakt i kroki oddania roweru są w `src/content/site.ts`.

## Hosting

Zawartość `dist/` można umieścić na dowolnym hostingu plików statycznych. Repozytorium niczego nie wdraża.
