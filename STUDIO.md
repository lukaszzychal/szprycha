# Pamięć projektu

Decyzje przekazywane każdej roli. Możesz je edytować.

## Trzy kierunki graficzne (a, b, c) i DESIGN.md
- Wybrano czysty statyczny HTML i CSS bez JavaScriptu i bez zasobów zewnętrznych ([0001-stack.md](file:///Users/lukaszzychal/Projects/agent-ai-software/data/worktrees/d48817e6e87e/task-design-variants/docs/adr/0001-stack.md)); migracja do Astro jest przewidziana dopiero przy rozbudowie serwisu o wiele
- Ustalono wspólne kotwice w języku produktu (`#cennik`, `#kontakt`) oraz wspólny skip-link do `#main-content`, przy angielskich nazwach klas, tokenów CSS i komentarzy w kodzie.
- Każdy element interaktywny (`<a>` w nawigacji, skip-link, główne CTA „Umów przegląd”, linki `tel:500000000` i `mailto:serwis@szprycha.example`) ma wymuszone wymiary dotykowe minimum `44 × 44 px` (`min-height: 44px`–`52px`).
- Kolejność sekcji w drzewie DOM (`Zakres i CTA` → `Cennik` → `Jak oddać rower` → `Kontakt`) odpowiada porządkowi czytania i nawigacji klawiaturą zarówno w układzie jednokolumnowym (`360–390 px`), jak i w układach wielokolumnowych (`1440 px`).
- Czas realizacji `2 dni robocze` został oznaczony wyłącznie przy pozycjach przeglądów, tak aby nie odnosił się do centrowania koła ani wymiany dętki.

## Wersje po korekcie anty-slop i strona porównawcza
- Zachowano w wersjach `a-refined`, `b-refined` i `c-refined` wspólny kontrakt nawigacji i dostępności z oryginałów (`#main-content`, `#cennik`, `#kontakt`, `tel:500000000`, `mailto:serwis@szprycha.example`, cele dotykowe `>= 44 × 44 px` oraz kolejność DOM: zakres i CTA → cennik → jak oddać rower → ko
- Dodano we wszystkich trzech wariantach po korekcie pośrednie progi RWD dla tabletów (`44rem`–`48rem`), eliminując rozciąganie przycisków CTA i kart kontaktu na pełną szerokość ekranu między telefonem a desktopem.
- Na stronie porównawczej [docs/variants/index.html](file:///Users/lukaszzychal/Projects/agent-ai-software/data/worktrees/d48817e6e87e/task-design-refine/docs/variants/index.html) zachowano pełną dostępność klawiaturową osadzonych `<iframe>` (unikalny `title`, brak `tabindex="-1"` łamiącego regułę `fr

## Bramki
- Bramka 1: kierunek graficzny (2027-01-01, zlecenie d48817e6e87e)

## Strona Szprycha w Astro według b-refined
- Wdrażany wzorzec to `b-refined`; paleta, kroje i progi `48rem` i `64rem` bez zmian.
- Zakresy godzin i skróty dni zawija klasa `.nowrap`; test wykrywa ich wystąpienie poza nią.
- Nowy próg `max-width: 18em` obsługuje powiększony tekst na wąskim ekranie.
- Fakty o produkcie zmienia się w `src/content/site.ts`. Odmieniony adres w kroku II jest tam zapisany osobno i trzeba go poprawiać razem z adresem.
- QA powinno zacząć od nagłówka przy 320, 360 i 390 px oraz powiększenia tekstu do 200%.

## Poprawki po Twoich uwagach, runda 1
- Nagłówek nie ma menu. Kotwice to `#cennik`, `#kontakt` i `#rezerwacja`.
- Godziny w formularzu są co pełną godzinę od 9:00 do 16:00, więc ostatni termin kończy się z zamknięciem warsztatu.
- Zajęte godziny są stałe dla każdego dnia tygodnia. Dzisiejsze godziny, które już minęły, są niedostępne.
- Telefon i e-mail to dwa osobne pola i wystarczy wypełnić jedno.
- Adres jest tylko w `contact`, więc uwaga z pamięci projektu o osobnej, odmienionej formie w kroku II jest nieaktualna.
- Statycznych wariantów w `docs/variants/` nie zmieniałem, mają więc dawny adres i menu.

## Bramki
- Plaster przyjęty (2027-01-01, zlecenie bd715ddb7755)
