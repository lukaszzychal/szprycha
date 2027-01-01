# DESIGN.md — Kierunki graficzne serwisu rowerowego „Szprycha” (Gdynia)

Dokument definiuje trzy odrębne kierunki graficzne (`a`, `b`, `c`) dla jednostronicowej witryny demonstracyjnej fikcyjnego serwisu rowerowego „Szprycha” w Gdyni. Wszystkie warianty projektowane są od ekranu telefonu (**390 × 844 px**, z pełną obsługą od **360 px**) oraz z osobnymi decyzjami kompozycyjnymi dla ekranu biurkowego (**1440 px**). Każde ustawienie domyślne przeglądarki zastąpione jest świadomą decyzją projektową.

**Wdrażany wzorzec:** `docs/variants/b-refined/index.html` (wariant B po korekcie). Przy różnicach z opisem wariantu B w §4 wygrywa `b-refined`. Wdrożona strona różni się od wzorca tym, co opisuje §8; §8 wygrywa z `b-refined`.

---

## 1. Niezmienne fakty produktu (SSOT treści)

Wszystkie trzy warianty prezentują wyłącznie poniższe fakty, bez dopisywania zakresu przeglądów, gwarancji, odbioru z domu, wolnych terminów, opinii, liczb, lat doświadczenia ani imienia właścicielki:

- **Nazwa i miejsce**: Serwis rowerowy „Szprycha”, Gdynia.
- **Zakres**: Właścicielka naprawia rowery miejskie i cargo.
- **Czas przeglądu**: Przegląd trwa 2 dni robocze *(dotyczy wyłącznie przeglądu, nie pozostałych napraw)*.
- **Cennik**:
  - Przegląd podstawowy: **149 zł**
  - Przegląd pełny: **279 zł**
  - Centrowanie koła: **60 zł**
  - Wymiana dętki: **35 zł**
- **Godziny otwarcia**: pon–pt 9–17 (poniedziałek–piątek, 9:00–17:00).
- **Adres i kontakt (dane przykładowe)**: ul. Zmyślonej Szprychy 7, 81-000 Gdynia (nazwa jawnie wymyślona; w statycznych wariantach w `docs/variants/` został dawny adres); tel. `500 000 000` (`tel:500000000`); e-mail `serwis@szprycha.example` (`mailto:serwis@szprycha.example`).
- **Główne wezwanie do działania**: przycisk „Umów przegląd”. Na wdrożonej stronie prowadzi do przykładowej rezerwacji `#rezerwacja` (§8); w statycznych wariantach do sekcji kontaktu z linkami `tel:` i `mailto:`.
- **Oznaczenie demonstracyjne w stopce**: wyraźna informacja, że strona jest projektem demonstracyjnym, serwis „Szprycha” jest fikcyjny, a adres i dane kontaktowe są przykładowe.

---

## 2. Porównanie osi różnicujących warianty

Każda para wariantów (`A–B`, `A–C`, `B–C`) różni się w **4 osiach głównych** (wymagane minimum: 3 osie):

| Oś projektowa | Wariant A — Emaliowana tablica warsztatowa | Wariant B — Gdyński afisz modernistyczny | Wariant C — Papierowy kwit serwisowy |
| :--- | :--- | :--- | :--- |
| **1. Metafora** | Stalowa tablica narzędziowa i rama cargo malowana proszkowo | Miejski plakat w witrynie kamienicy białego modernizmu Gdyni | Kartonowa zawieszka serwisowa (Manila tag) przypinana do kierownicy |
| **2. Kolory i jasność** | Ciemny grafit stali (`#1C2023`), krem emalii (`#F4EFE6`), pomarańcz ostrzegawczy (`#FF7A3D`) | Jasny wapienny tynk (`#F6F3EB`), bałtycki granat (`#0F2742`), czerwień minii okrętowej (`#B8331D`) | Ciepły karton manila (`#F7F1E3`) na tekturze (`#DDD5C4`), zieleń ramy miejskiej (`#174D38`), mosiądz (`#6B5B3E`) |
| **3. Typografia** | Ciężki geometryczny sans-serif jako krój wiodący + tabularny monospace w cenach i parametrach | Klasyczny szeryf afiszowy o wysokim kontraście kresek (`Palatino`/`Georgia`) + humanistyczny sans | Maszynowy monospace jako krój wiodący nagłówków i rubryk kwitu + prosty bezszeryf pomocniczy |
| **4. Główny nośnik formy** | Konstrukcyjny rysunek techniczny SVG roweru cargo (Long John) i koła ze szprychami | Monumentalna typografia plakatowa, linie drukarskie i pojedynczy łuk architektoniczny *streamline* | Wykrój fizycznej zawieszki ze ściętymi narożami, mosiężnym oczkiem SVG, perforacją i pieczątką SVG |
| **5. Układ (390 px → 1440 px)** | Modułowe kasetony stalowe → na 1440 px asymetryczny dwukolumnowy pulpit warsztatowy `5:7` (1240 px) | Pionowy plakat → na 1440 px pełnoszerokościowa głowica + 3-kolumnowy afisz dzielony pionowymi liniami (1180 px) | Pojedyncza zawieszka z kuponem dolnym → na 1440 px wyśrodkowany kwit (960 px) z bocznym odcinkiem po pionowej perforacji |

### Weryfikacja różnic w parach

- **Para A vs B**: różni się układem (split `5:7` vs 3-kolumnowy plakat z głowicą), typografią (sans + mono vs szeryf redakcyjny), kolorami (ciemny grafit + pomarańcz vs jasny tynk + granat + minia) oraz nośnikiem (schemat techniczny SVG roweru cargo vs czysta typografia afiszowa).
- **Para A vs C**: różni się układem (szeroki pulpit 1240 px vs wyśrodkowany kwit 960 px z odrywanym kuponem), typografią (sans jako krój główny vs monospace jako krój główny), kolorami (ciemna stal + pomarańcz vs jasny karton manila + zieleń Brunswick Green) oraz nośnikiem (rysunek techniczny vs artefakt papierowej zawieszki z perforacją i stemplem).
- **Para B vs C**: różni się układem (otwarty 3-kolumnowy plakat 1180 px vs zamknięta w obrysie zawieszka 960 px z perforacją), typografią (klasyczny szeryf afiszowy vs maszynowy monospace formularza), kolorami (chłodny granat i czerwień okrętowa na tynku vs leśna zieleń, oliwkowy tusz i mosiądz na kartonie manila) oraz nośnikiem (typografia plakatowa vs fizyczny kwit z oczkiem, pieczątką i piktogramami sylwetek rowerów).

---

## 3. Wariant A — „Emaliowana tablica warsztatowa” (`docs/variants/a/index.html`)

### Metafora
Stalowa ściana warsztatu mechanicznego z lakierowanymi proszkowo kasetonami, emaliowanymi tabliczkami znamionowymi i pomarańczowym oznaczeniem bezpieczeństwa znanym z ram użytkowych rowerów cargo. Forma jest zwarta, konstrukcyjna i oparta na widocznych spoinach (`1px solid`).

### Paleta ze źródła rzeczywistego
**Źródło**: wzornik przemysłowych lakierów proszkowych **RAL Classic** (standard malowania stalowych ram rowerowych i mebli warsztatowych). Wszystkie wartości HEX stanowią **przybliżenia sRGB** odpowiadających próbek fizycznych, skorygowane pod kątem wymogów kontrastu WCAG 2.2 AA:

| Token CSS | Rola | Wartość HEX | Odniesienie źródłowe (przybliżenie) | Obliczony kontrast WCAG 2.2 |
| :--- | :--- | :--- | :--- | :--- |
| `--color-bg` | Tło główne stali | `#1C2023` | Przybliżenie sRGB `RAL 7021 Schwarzgrau` | Bazowe tło ($L = 0.0140$) |
| `--color-surface` | Tło kasetonu / panelu | `#262C31` | Przybliżenie sRGB `RAL 7016 Anthrazitgrau` (przyciemnione) | Tło wtórne ($L = 0.0244$) |
| `--color-text` | Tekst główny (emalia) | `#F4EFE6` | Przybliżenie sRGB `RAL 9001 Cremeweiß` | **14.32 : 1** na `#1C2023`, **12.33 : 1** na `#262C31` |
| `--color-text-muted` | Tekst pomocniczy | `#C2BEB6` | Przybliżenie sRGB jasnego `RAL 7032 Kieselgrau` | **8.85 : 1** na `#1C2023`, **7.62 : 1** na `#262C31` |
| `--color-accent` | Akcent główny i tło CTA | `#FF7A3D` | Przybliżenie sRGB `RAL 2004 Reinorange` / `RAL 2008` | **6.33 : 1** na `#1C2023`, **5.45 : 1** na `#262C31` |
| `--color-accent-ink` | Tekst na przycisku CTA | `#14171A` | Przybliżenie głębokiej czerni lakierniczej `RAL 9004` | **6.94 : 1** na przycisku `#FF7A3D` |
| `--color-border-strong` | Obrysy aktywne i kontrolki | `#7A8691` | Przybliżenie sRGB `RAL 7031 Blaugrau` (rozjaśnione) | **4.42 : 1** na `#1C2023` (powyżej 3:1 dla UI) |
| `--color-border` | Spoiny konstrukcyjne siatki | `#434C54` | Przybliżenie stalowej spoiny `RAL 7024` | Separator strukturalny |

### Kroje pisma i skala typograficzna
- **Krój główny (`--font-sans`)**: `system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif` — zwarty, techniczny bezszeryf do nagłówków i treści.
- **Krój techniczny (`--font-mono`)**: `ui-monospace, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace` z `font-variant-numeric: tabular-nums` — stosowany w cenach, kodach pozycji (`01`–`04`), godzinach otwarcia i czasie przeglądu (`2 DNI ROBOCZE`).
- **Skala (mobile 390 px → desktop 1440 px)**:
  - `h1`: `clamp(1.55rem, 1.25rem + 1.4vw, 2.5rem)`, `line-height: 1.15`, `font-weight: 800`, `letter-spacing: -0.02em`
  - `h2`: `clamp(1.15rem, 1.05rem + 0.5vw, 1.45rem)`, `line-height: 1.25`, `font-weight: 700`
  - Tekst podstawowy: `1rem` (`16px`), `line-height: 1.5`
  - Ceny w tabeli: `clamp(1.125rem, 1.05rem + 0.4vw, 1.375rem)`, `font-weight: 700`, wyrównanie tabularne do prawej
  - Etykiety znamionowe: `0.75rem` (`12px`), wersaliki, `letter-spacing: 0.08em`

### Siatka i układ
- **360 px – 390 px**: jednokolumnowa rama warsztatowa z marginesem bocznym `12px`–`16px`. Zwarty pasek nagłówka (`56px`), panel główny ze zintegrowanym poziomym rysunkiem SVG roweru cargo (`64px` wysokości), nagłówkiem `h1`, informacją o właścicielce i 2 dniach roboczych, pełnoszerokościowym przyciskiem „Umów przegląd” (`min-height: 48px`), a bezpośrednio pod nim — kasetonowa tabela cennika widoczna na pierwszym ekranie `390 × 844 px` bez przewijania.
- **1440 px**: wyśrodkowany pulpit warsztatowy (`max-width: 1240px`, padding `32px`), siatka CSS Grid **12 kolumn w podziale `5 : 7`** ze wspólnymi ściankami `1px`:
  - Lewa kolumna (5/12): tablica identyfikacyjna serwisu, powiększony rysunek konstrukcyjny SVG roweru cargo Long John z wymiarową osią koła, opis zakresu i główne CTA + instrukcja „Jak oddać rower”.
  - Prawa kolumna (7/12): pełnowymiarowa tablica cennika z kodami usług i czasem przeglądu oraz dolny moduł bezpośredniego kontaktu (`tel:` i `mailto:`) jako duże przyciski tabliczkowe.

### Ruch
- Zmiana stanu przycisków i wierszy cennika: przesunięcie akcentu bocznego i zmiana tła w `150ms cubic-bezier(0.2, 0, 0, 1)`.
- Brak ciągłych animacji w pętli. Pełne wyłączenie przejść i `scroll-behavior: smooth` dla `@media (prefers-reduced-motion: reduce)`.

---

## 4. Wariant B — „Gdyński afisz modernistyczny” (`docs/variants/b/index.html`)

### Metafora
Plakat użytkowy w witrynie parterowego lokalu w Śródmieściu Gdyni, zakorzeniony w architekturze gdyńskiego białego modernizmu lat 30. XX wieku: jasny mineralny tynk, głęboki granat Bałtyku, miniowa czerwień kadłubów statków i charakterystyczny pojedynczy zaokrąglony narożnik (*streamline* `28px`) zestawiony z ostrymi kątami prostymi i drukarskimi liniami podziału.

### Paleta ze źródła rzeczywistego
**Źródło**: materiałoznawstwo elewacji i szyldów portowych **Gdyńskiego Szlaku Modernizmu** (jasne wyprawy tynkowe kamienic Śródmieścia Gdyni, szare lastryko klatek schodowych, marynistyczny granat tablic portowych i farba podkładowa — minia żelazowa). Wszystkie wartości HEX są **przybliżeniami sRGB**:

| Token CSS | Rola | Wartość HEX | Odniesienie źródłowe (przybliżenie) | Obliczony kontrast WCAG 2.2 |
| :--- | :--- | :--- | :--- | :--- |
| `--color-bg` | Tło afiszu (tynk) | `#F6F3EB` | Przybliżenie sRGB jasnego tynku wapienno-piaskowego Gdyni | Bazowe tło ($L = 0.8970$) |
| `--color-surface` | Tło modułu (lastryko) | `#EAE4D6` | Przybliżenie sRGB jasnego kamienia lastryko | Tło wtórne ($L = 0.7784$) |
| `--color-ink` | Tekst główny i linie | `#0F2742` | Przybliżenie sRGB granatu bałtyckiego szyldów portowych | **13.63 : 1** na `#F6F3EB`, **11.93 : 1** na `#EAE4D6` |
| `--color-ink-muted` | Tekst pomocniczy | `#354F6B` | Przybliżenie sRGB łupkowego błękitu morskiego | **7.62 : 1** na `#F6F3EB`, **6.66 : 1** na `#EAE4D6` |
| `--color-accent` | Akcent CTA (minia) | `#B8331D` | Przybliżenie sRGB okrętowej czerwieni tlenkowej (minii) | **5.37 : 1** na `#F6F3EB`, **4.69 : 1** na `#EAE4D6` |
| `--color-accent-ink` | Tekst na przycisku CTA | `#FAF8F4` | Przybliżenie sRGB kredowej bieli papieru afiszowego | **5.63 : 1** na przycisku `#B8331D` |
| `--color-rule` | Linie architektoniczne | `#0F2742` / `#62778F` | Kontur drukarski i linia pomocnicza | **13.63 : 1** / **4.31 : 1** na `#F6F3EB` |

### Kroje pisma i skala typograficzna
- **Krój afiszowy (`--font-serif`)**: `"Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif` — klasyczny szeryf o wyraźnej strukturze, pełniący rolę głównego nośnika wizualnego w tytule, nagłówkach sekcji i kwotach cennika.
- **Krój użytkowy (`--font-sans`)**: `"Avenir Next", Avenir, "Segoe UI", "Helvetica Neue", Arial, sans-serif` — geometryczno-humanistyczny bezszeryf nawiązujący do modernistycznego liternictwa gdyńskich szyldów, używany w nawigacji, nadtytułach i tekstach informacyjnych.
- **Skala (mobile 390 px → desktop 1440 px)**:
  - Głowica / `h1`: `clamp(1.85rem, 1.35rem + 2.1vw, 3.35rem)`, `line-height: 1.08`, `font-weight: 700`
  - `h2`: `clamp(1.3rem, 1.15rem + 0.6vw, 1.75rem)`, `line-height: 1.2`
  - Tekst podstawowy: `1rem` (`16px`), `line-height: 1.55`
  - Kwoty przeglądów i napraw: `clamp(1.25rem, 1.1rem + 0.5vw, 1.6rem)`, krój szeryfowy z `font-variant-numeric: lining-nums tabular-nums`

### Siatka i układ
- **360 px – 390 px**: rama afiszu otoczona podwójną belką u góry (`4px` i `1px solid #0F2742`). Kompaktowa głowica z sygnetem koła (24 px SVG), szeryfowy tytuł `h1` określający naprawę rowerów miejskich i cargo, informacja o właścicielce i 2 dniach roboczych, przycisk „Umów przegląd” z charakterystycznym asymetrycznym zaokrągleniem *streamline* (`border-radius: 0 18px 0 0`) i bezpośrednio poniżej — afiszowy cennik z wykropkowanym prowadzeniem wzroku od usługi do ceny, mieszczący się w polu widzenia na `390 × 844 px`.
- **1440 px**: **układ trójkolumnowego plakatu redakcyjnego** (`max-width: 1180px`), poprzedzony pełnoszerokościową głowicą afiszową (masthead z nazwą „SZPRYCHA”, miastem i godzinami pracy):
  - Kolumna 1 (4/12): deklaracja zakresu („Rowery miejskie i cargo”), informacja o właścicielce i czasie przeglądu oraz główne CTA.
  - Kolumna 2 (4/12): pełny cennik czterech usług ujęty w moduł lastryko ze ściętym łukiem *streamline* (`border-radius: 0 32px 0 0`).
  - Kolumna 3 (4/12): instrukcja „Jak oddać rower” (3 ponumerowane kroki) oraz bezpośrednie karty kontaktu `tel:` i `mailto:`.
  Kolumny rozdzielone są pionowymi liniami drukarskimi `1.5px solid #0F2742`.

### Ruch
- Subtelne wypełnienie tła i przesunięcie podkreślenia w czasie `180ms ease-out` przy `:hover` i `:focus-visible`.
- Całkowita redukcja ruchu i płynnego przewijania dla `@media (prefers-reduced-motion: reduce)`.

---

## 5. Wariant C — „Papierowy kwit serwisowy” (`docs/variants/c/index.html`)

### Metafora
Kartonowa zawieszka warsztatowa (Manila shipping tag) zakładana na kierownicę roweru przyjmowanego do naprawy: ciepły, niebielony brystol ze ściętymi górnymi narożami, wzmocnionym mosiężnym oczkiem u góry, zielonym tuszem pieczątki warsztatowej, rubrykami formularza i perforowanym odcinkiem kontaktowym dla właściciela roweru.

### Paleta ze źródła rzeczywistego
**Źródło**: fizyczny niebielony karton zawieszki magazynowej **Manila Tag (#5 Cellulose Kraft Tag)** z mosiężnym okuciem oczka oraz tradycyjny brytyjski lakier ram rowerów miejskich **BS 381C 226 Mid Brunswick Green**. Wszystkie wartości HEX są **przybliżeniami sRGB**:

| Token CSS | Rola | Wartość HEX | Odniesienie źródłowe (przybliżenie) | Obliczony kontrast WCAG 2.2 |
| :--- | :--- | :--- | :--- | :--- |
| `--color-desk` | Tło zewnętrzne (tektura stołu) | `#DDD5C4` | Przybliżenie sRGB surowej tektury podkładowej | Tło zewnętrzne ($L = 0.6696$) |
| `--color-paper` | Arkusz zawieszki Manila | `#F7F1E3` | Przybliżenie sRGB kartonu Manila Shipping Tag | Główne tło kwitu ($L = 0.8824$) |
| `--color-paper-alt` | Wyróżniona rubryka kwitu | `#EBE2CE` | Przybliżenie sRGB ciemniejszego tonu celulozy manila | Tło rubryki ($L = 0.7652$) |
| `--color-ink` | Tusz główny formularza | `#1B221D` | Przybliżenie sRGB ciemnego tuszu drukarskiego | **14.42 : 1** na `#F7F1E3`, **12.61 : 1** na `#EBE2CE` |
| `--color-ink-muted` | Tusz pomocniczy rubryk | `#3F4D43` | Przybliżenie sRGB oliwkowo-szarego tuszu stemplowego | **7.90 : 1** na `#F7F1E3`, **6.91 : 1** na `#EBE2CE` |
| `--color-stamp` | Zieleń rowerowa (CTA i stempel) | `#174D38` | Przybliżenie sRGB `BS 381C 226 Mid Brunswick Green` | **8.63 : 1** na `#F7F1E3`, **7.55 : 1** na `#EBE2CE` |
| `--color-stamp-ink` | Tekst na zielonym przycisku | `#F7F1E3` | Jasny karton w negatywie stempla | **8.63 : 1** na przycisku `#174D38` |
| `--color-brass` | Oczko zawieszki i linie rubryk | `#6B5B3E` | Przybliżenie sRGB patynowanego mosiądzu okucia | **5.84 : 1** na `#F7F1E3` (powyżej 4.5:1 i 3:1) |

### Kroje pisma i skala typograficzna
- **Krój wiodący formularza (`--font-mono`)**: `ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, "Liberation Mono", monospace` — prowadzi nagłówki, numery rubryk, nazwy pozycji cennika, ceny i pieczątki, budując autentyczny charakter wypisanego kwitu warsztatowego.
- **Krój pomocniczy (`--font-sans`)**: `"Trebuchet MS", "Segoe UI", system-ui, -apple-system, sans-serif` — stosowany w zdaniach wyjaśniających sposób oddania roweru oraz w nocie demonstracyjnej stopki dla zachowania płynnego czytania dłuższych fraz.
- **Skala (mobile 390 px → desktop 1440 px)**:
  - `h1`: `clamp(1.375rem, 1.15rem + 1vw, 2rem)`, `line-height: 1.22`, `font-weight: 700`, krój monospace
  - `h2` (nagłówki rubryk): `clamp(1.05rem, 1rem + 0.3vw, 1.25rem)`, wersaliki z numeracją rubryk (`RUBRYKA 01`–`03`)
  - Tekst podstawowy: `0.975rem`–`1rem`, `line-height: 1.5`
  - Ceny w polach kwitowych: `1.125rem`–`1.25rem`, `font-weight: 700`, `tabular-nums`

### Siatka i układ
- **360 px – 390 px**: wyśrodkowany arkusz zawieszki z widocznym wąskim brzegiem stołu (`8px`), górnymi narożami ściętymi pod kątem 45° oraz mosiężnym oczkiem SVG w osi symetrii. W górnej części arkusza znajdują się: rubryka zakresu z piktogramami SVG roweru miejskiego i cargo, pieczątka czasu przeglądu (`2 DNI ROBOCZE`), przycisk „Umów przegląd” oraz tabela rubryk cennika widoczna na pierwszym ekranie `390 × 844 px`. Dolna część oddzielona jest poziomą linią perforacji (`2px dashed #6B5B3E`) i zawiera „odcinek kontaktowy” z instrukcją oddania roweru, adresem oraz przyciskami `tel:` i `mailto:`.
- **1440 px**: na tle stołu `#DDD5C4` leży **poziomo rozbudowany arkusz zawieszki z bocznym odrywanym kuponem (`max-width: 980px`, układ `62% : 38%`)**:
  - Główny korpus zawieszki po lewej: pełna specyfikacja zakresu (rowery miejskie i cargo, naprawia właścicielka) oraz szczegółowa tabela kwitowa cennika z zaznaczonymi pozycjami.
  - Odcinek dla klienta po prawej (oddzielony pionową perforacją `2px dashed #6B5B3E` z półokrągłymi wcięciami nożycowymi na krawędziach): procedura oddania roweru pod adres `ul. Przykładowa 7`, godziny `pon–pt 9–17` oraz przyciski bezpośredniego połączenia i wiadomości e-mail.

### Ruch
- Efekt dociśnięcia stempla na przyciskach (`transform: translateY(1px)` w `120ms ease-out`, bez rozmytych cieni).
- Wyłączenie wszystkich przejść i płynnego przewijania dla `@media (prefers-reduced-motion: reduce)`.

---

## 6. Wspólne decyzje dostępności i ergonomii (360 px – 1440 px)

1. **Pierwszy ekran na 390 × 844 px**: w każdym wariancie suma wysokości nagłówka i sekcji otwierającej mieści się w przedziale `310–360 px`, dzięki czemu na ekranie telefonu bez przewijania widoczne są jednocześnie: zakres napraw (rowery miejskie i cargo), przycisk „Umów przegląd” oraz cennik przeglądów (149 zł i 279 zł).
2. **Obsługa od 360 px bez przewijania poziomego**: brak sztywnych szerokości przekraczających viewport, elastyczne tabele cennika, `overflow-wrap: anywhere` na adresie `serwis@szprycha.example` oraz skalowalne `viewBox` we wszystkich elementach SVG.
3. **Cele dotykowe i klawiatura**: każdy link i przycisk na stronie (włącznie z nawigacją, skip-linkiem, CTA oraz linkami `tel:` i `mailto:`) ma wymuszony rozmiar dotykowy co najmniej `44 × 44 px` (`min-height: 44px`, główne akcje `min-height: 48px`) oraz wyraźny obrys `:focus-visible` (`3px solid` z odsunięciem `3px` i kontrastem minimum `4.5:1`).
4. **Semantyka HTML5**: `<html lang="pl">`, działający link pomijania nawigacji (`.skip-link` do `#main-content`), poprawne regiony (`<header>`, `<nav>`, `<main>`, `<section aria-labelledby>`, `<footer>`), logiczna hierarchia `h1` → `h2`, powiązane nagłówki tabeli cennika (`<th scope="row">`, `<th scope="col">`).

---

## 7. Zakazy (wspólne dla wszystkich wariantów i kolejnych ról)

- **Zakaz dopisywania faktów**: nie wolno dodawać zakresu czynności w przeglądach, gwarancji, odbioru roweru od klienta, kalendarza wolnych terminów (wyjątek: przykładowy kalendarz z §8), lat doświadczenia, imienia właścicielki, liczby naprawionych rowerów ani opinii klientów.
- **Zakaz rozciągania czasu przeglądu na inne usługi**: informacja „2 dni robocze” dotyczy wyłącznie przeglądu — nie wolno przypisywać jej do centrowania koła ani wymiany dętki.
- **Zakaz estetyki „AI slop”**:
  - żadnych rozmytych, kolorowych plam w tle (`filter: blur()`, świecących kul, mesh-gradientów),
  - żadnych domyślnych palet szablonów SaaS (fioletów/indygo `#6366F1`, neonowych gradientów na tekście `background-clip: text`),
  - żadnych rzędów trzech identycznych białych kart z rozlanym cieniem `box-shadow` i okrągłą ikonką na pastelowym kółku,
  - żadnych znaków emoji (`🚲`, `🔧`, `📞`, `✨`) używanych zamiast typografii lub rysunku wektorowego SVG.
- **Zakaz korporacyjnego i reklamowego żargonu**: żadnych pustych haseł („Pasja do dwóch kółek”, „ kompleksowa obsługa na najwyższym poziomie”, „Twój rower w dobrych rękach”). Dopuszczalny jest wyłącznie konkretny język informacyjny.
- **Zakaz martwych i pozorowanych elementów UI**: żadnych formularzy udających wysyłkę, niedziałających pól wyboru terminu, przycisków `href="#"` ani hamburger-menu wymagającego JavaScriptu. Jedyny formularz bez backendu to rezerwacja z §8, wyraźnie oznaczona jako demonstracyjna.
- **Zakaz zasobów zewnętrznych i płatnych**: żadnych zapytań do Google Fonts, zewnętrznych CDN, skryptów analitycznych, zewnętrznych bibliotek ikon ani zdjęć stockowych lub generowanych płatnie.
- **Zakaz łamania dostępności**: nie wolno usuwać obrysu fokusu (`outline: none` bez widocznego `:focus-visible`), blokować powiększania strony w `meta viewport`, ustawiać rozmiaru pisma w sztywnych `px` ani pomijać obsługi `prefers-reduced-motion: reduce`.

---

## 8. Wdrożona strona: nagłówek i rezerwacja (poprawki autora)

### Nagłówek
- Bez menu i linków: sygnet, nazwa, miasto i godziny. Kotwice `#cennik`, `#kontakt` i `#rezerwacja` zostają.
- Poniżej `22.5em` miasto i godziny stoją w dwóch wierszach bez kropki; od `22.5em` w jednym wierszu z kropką.
- Od `48rem` nazwa jest przy lewej krawędzi, a miasto z godzinami przy prawej.
- „2 dni” łączy twarda spacja.

### Rezerwacja (`#rezerwacja`)
- Ostatnia sekcja `<main>`, na pełną szerokość afiszu; od `48rem` w dwóch kolumnach (usługa i dzień, potem godzina i dane). Ta sama paleta, kroje, linie drukarskie i narożnik *streamline* w podsumowaniu.
- Pola: usługa z cennika (z ceną), dzień, godzina, imię, telefon i e-mail (wystarczy jedno), opcjonalny opis do 500 znaków.
- Kalendarz miesiąca: poniedziałek pierwszy, weekendy i minione dni niedostępne, bieżący miesiąc i dwa następne, bez świąt. Godziny co pełną godzinę od 9:00 do 16:00; zajęte są stałe i przykładowe (według dnia tygodnia), dzisiejsze minione są niedostępne.
- Dzień i godzina to natywne pola radio (strzałki i spacja), nazwy dni czytane w całości. Stan niedostępny pokazują przekreślenie, przerywana ramka lub napis, nie sam kolor. Cele co najmniej `44 × 44 px` od 320 px; przy `max-width: 22.5em` kalendarz sięga w margines strony.
- Błędy stoją przy polach, fokus przechodzi do pierwszego błędnego pola. Po wysłaniu: podsumowanie i napis „To wersja demonstracyjna: nic nie zostało wysłane ani zapisane.”
- Niczego nie wysyła ani nie zapisuje (bez sieci, cookies i `localStorage`). Bez JavaScriptu sekcja pokazuje tylko telefon i e-mail.
