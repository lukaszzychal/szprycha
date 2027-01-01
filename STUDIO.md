# Pamięć projektu

Decyzje przekazywane każdej roli. Możesz je edytować.

## Trzy kierunki graficzne (a, b, c) i DESIGN.md
- Wybrano czysty statyczny HTML i CSS bez JavaScriptu i bez zasobów zewnętrznych ([0001-stack.md](file:///Users/lukaszzychal/Projects/agent-ai-software/data/worktrees/d48817e6e87e/task-design-variants/docs/adr/0001-stack.md)); migracja do Astro jest przewidziana dopiero przy rozbudowie serwisu o wiele
- Ustalono wspólne kotwice w języku produktu (`#cennik`, `#kontakt`) oraz wspólny skip-link do `#main-content`, przy angielskich nazwach klas, tokenów CSS i komentarzy w kodzie.
- Każdy element interaktywny (`<a>` w nawigacji, skip-link, główne CTA „Umów przegląd”, linki `tel:500000000` i `mailto:serwis@szprycha.example`) ma wymuszone wymiary dotykowe minimum `44 × 44 px` (`min-height: 44px`–`52px`).
- Kolejność sekcji w drzewie DOM (`Zakres i CTA` → `Cennik` → `Jak oddać rower` → `Kontakt`) odpowiada porządkowi czytania i nawigacji klawiaturą zarówno w układzie jednokolumnowym (`360–390 px`), jak i w układach wielokolumnowych (`1440 px`).
- Czas realizacji `2 dni robocze` został oznaczony wyłącznie przy pozycjach przeglądów, tak aby nie odnosił się do centrowania koła ani wymiany dętki.
