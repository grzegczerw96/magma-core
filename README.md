# Magma Core

Strona koncepcyjna fikcyjnej islandzkiej firmy geotermalnej: poszukiwania, odwierty do 5 km, elektrownie, ciepłownictwo. Strona jest odwiertem: po lewej szyna głębokości liczy metry od 0 do 5 100 m. Ciemna, kondensowana typografia (Big Shoulders Display, JetBrains Mono), akcent magmowy. Każda sekcja to jeden ekran albo zaplanowana wielokrotność (piny).

- Na żywo (wersja z 26.10.2026, starsza niż ten folder): https://grzegczerw96.github.io/magma-core/
- Figma: https://www.figma.com/design/c8YfwaN4nCzvFOPmeR1GgA/Magma-Core (strony: 00 · System, Magma Core, Design system, Fit tests)

## Uruchomienie

`python .claude/serwer.py 5182` w tym folderze, potem http://localhost:5182/. Serwer nie trzyma starych kopii plików, więc zwykłe odświeżenie pokazuje zmiany. Z `file://` fonty nie działają.

## Co gdzie jest

- `index.html` — cała strona (sekcje, szyna głębokości, menu, stopka); dane warstw, liczb i projektów w `window.SITE_DATA` na końcu pliku
- `css/base.css` — reset, jednostka sekcji `--u`, kontenery `.vp`, wspólne style ruchu; `@font-face`
- `css/style.css` — wygląd: tokeny w `.magma { … }` (kolory `--ink`, `--char`, `--char2`, `--ash`, `--bone`, `--magma`, szyna `--rail`, margines `--m`, rynna `--g`), typografia, komponenty, wersje tablet i telefon, formularze, szyna i pasek na żywo
- `js/core.js` — wspólny silnik: Lenis → ScrollTrigger, odsłanianie linii (SplitText), liczniki, paralaksa, hover, piny, menu, loader (`window.Site`)
- `js/main.js` — zachowanie tej strony (szyna głębokości, odwiert, poziomy pin projektów, akordeon, menu, loader)
- `js/vendor/` — GSAP 3.13 (ScrollTrigger, SplitText, CustomEase) i Lenis
- `fonts/` — Big Shoulders Display i JetBrains Mono (Google Fonts, OFL)
- `img/` — 15 zdjęć po gradingu (monochrom)

## Układ

Jednostka sekcji, wszystko w `em` od niej:

```
desktop ≥992   u = clamp(12px, min(100vw / 90,     100svh / 56.25), 40px)   ramka 1440×900
tablet 600–991 u = clamp(12px, min(100vw / 52.125, 100svh / 67.5),  40px)   ramka 834×1080
telefon <600   u = clamp(13px, min(100vw / 24.375, 100svh / 41.25), 18px)   ramka 390×660 (Safari 100svh)
```

Breakpointy to container queries na `.vp`. `prefers-reduced-motion` wyłącza płynne przewijanie, loader i odsłanianie.

## Zdjęcia

Pexels (licencja Pexels): plant-aerial 5469873 · plant-red 464390 · steam-erupt 31896523 · steam-vents 464395 · steam-field 11968565 · basalt-rocks 18199392 · basalt-close 37066100 · reykjanes 28467914 · drill-man 15391048 · drill-night 21047659 · worker-steam 29411310 · engineer 32845660 · keflavik 15202606 · fumarole-aerial 4338175 · snow-vent 6731385. Retusz: engineer (usunięte logo z kasku), drill-night (usunięta tablica rejestracyjna).

Marka, teksty i liczby są fikcyjne.
