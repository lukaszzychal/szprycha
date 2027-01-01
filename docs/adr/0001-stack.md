# ADR 0001: Wybór stosu technologicznego dla strony serwisu „Szprycha”

- **Status**: Zastąpiony przez [ADR 0002](0002-astro.md)
- **Data**: 2027-01-01

## Kontekst

Serwis rowerowy „Szprycha” w Gdyni (projekt demonstracyjny) potrzebuje jednostronicowej witryny informacyjnej. Strona ma prezentować zakres napraw (rowery miejskie i cargo), cennik czterech usług, czas trwania przeglądu (2 dni robocze), godziny otwarcia, instrukcję oddania roweru oraz bezpośredni kontakt telefoniczny (`tel:`) i mailowy (`mailto:`).

Wymagania wykluczają formularze kontaktowe, panel administracyjny, stan dynamiczny po stronie serwera oraz zewnętrzne zasoby sieciowe (CDN, zewnętrzne kroje pisma, zdjęcia). Na etapie wyboru kierunku graficznego każdy wariant musi działać jako samodzielny plik HTML z osadzonym arkuszem CSS, dostępny od szerokości 360 px i zgodny z WCAG 2.2 AA.

## Rozważane opcje

### Opcja 1: Czysty statyczny HTML i CSS (bez JavaScriptu i bez kroku budowania)

Pojedynczy, semantyczny dokument HTML5 z osadzonym lub lokalnym CSS, korzystający wyłącznie ze stosów krojów systemowych oraz własnej grafiki wektorowej SVG.

- **Zalety**: brak zależności (`node_modules`), zerowy czas kompilacji, brak powierzchni podatności w paczkach zewnętrznych, natychmiastowe renderowanie pierwszego ekranu (brak blokujących skryptów i zewnętrznych fontów), bezpośrednia zgodność z wymogiem samodzielnych plików wariantów (`docs/variants/*/index.html`).
- **Wady**: brak współdzielonych komponentów przy ewentualnej rozbudowie serwisu do wielu podstron.

### Opcja 2: Astro (generator stron statycznych — SSG)

Projekt oparty na komponentach `.astro` kompilowanych do statycznego HTML i CSS z domyślnym brakiem JavaScriptu po stronie klienta.

- **Zalety**: wygodny podział na komponenty, łatwe skalowanie do wielu podstron (np. osobnych stron usług lub artykułów), zachowanie zerowego narzutu JS w przeglądarce po zbudowaniu.
- **Wady**: wprowadza środowisko uruchomieniowe Node.js, plik blokady zależności, proces budowania oraz konfigurację bundlera dla strony składającej się z jednego widoku i kilkunastu stałych faktów.

### Opcja 3: Framework aplikacyjny SPA/SSR (np. Next.js / React)

Aplikacja komponentowa z hydracją po stronie klienta lub renderowaniem serwerowym.

- **Zalety**: przydatny w rozbudowanych aplikacjach z rezerwacją terminów na żywo, autoryzacją i zarządzaniem stanem.
- **Wady**: nadmiarowa złożoność (łamie zasadę YAGNI i KISS), niepotrzebny ładunek JavaScriptu przesyłany do przeglądarki przy treści całkowicie statycznej, wyższy koszt utrzymania i aktualizacji bezpieczeństwa.

## Decyzja

Wybieramy **Opcję 1: czysty statyczny HTML i CSS bez JavaScriptu**.

Jest to najprostsze rozwiązanie spełniające wszystkie wymagania biznesowe, wydajnościowe i dostępnościowe. Cała interakcja strony opiera się na natywnych mechanizmach przeglądarki: kotwicach wewnątrz dokumentu (`#cennik`, `#kontakt`), protokołach `tel:` i `mailto:`, semantycznych znacznikach HTML5 oraz zapytaniach medialnych CSS (`prefers-reduced-motion`, progi szerokości od 360 px do 1440 px).

## Konsekwencje

- Każdy wariant kierunku graficznego jest w pełni samowystarczalnym plikiem HTML z osadzonym CSS i wektorami SVG, gotowym do otwarcia bezpośrednio w przeglądarce bez serwera deweloperskiego.
- Brak zależności zewnętrznych eliminuje ryzyko CVE w łańcuchu dostaw i gwarantuje identyczne działanie offline.
- **Warunek rewizji decyzji**: jeżeli po wyborze kierunku graficznego zakres produktu rozszerzy się o wiele podstron wymagających wspólnego układu i powtarzalnych komponentów, właściwym krokiem migracji będzie przeniesienie wybranego HTML/CSS do **Astro** (Opcja 2) przy zachowaniu zerowego JS po stronie klienta.
