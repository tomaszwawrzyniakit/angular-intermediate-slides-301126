# Angular Developer (Intermediate): Modern Angular — slajdy

Prezentacja reveal.js 4.3.1 (HTML, bez Markdown) do szkolenia „Angular Developer (Intermediate): Modern Angular”.
Przykłady kodu pochodzą z aplikacji warsztatowej **OpsBoard** (repo `angular-intermediate`).

## Uruchomienie

Otwórz `index.html` w przeglądarce albo serwuj katalog lokalnie:

```bash
npx http-server . -p 8000   # albo: python3 -m http.server 8000
```

Skróty: `S` notatki prowadzącego, `F` pełny ekran, `Esc` przegląd slajdów, `Ctrl+Shift+F` szukaj, `Alt+klik` zoom.
Bloki kodu z numerami linii podświetlają kolejne fragmenty przy przechodzeniu dalej.

## Struktura

| Katalog | Moduł |
|---|---|
| `index.html` | strona tytułowa, agenda, plan dni |
| `01-modern-angular/` | Standalone, CLI, routing, struktura, Angular 17 → 22 |
| `02-signals/` | signal, computed, effect, linkedSignal, inject, input/output/model, signal queries |
| `03-data/` | HttpClient, RxJS, toSignal/toObservable, resource(), httpResource(), błędy |
| `04-signal-forms/` | Signal Forms, walidacja, własne walidatory, applyEach, formularz wieloetapowy |
| `05-templates/` | @if/@for/@switch/@let, @defer, stany loading/empty/error, Angular Aria |
| `06-scaling/` | Local state first, Store, Signal Store, ViewModel, SSR/hydracja, zoneless, diagnostyka |
| `common/` | wspólny CSS (`common/css/common.css`), inicjalizacja (`common/js/deck.js`), grafiki |

Nowy slajd: dodaj `<section>` w pliku modułu. `<section class="title">` dostaje tło tytułowe, pozostałe tło treści (`common/js/deck.js`).
Kod w slajdzie wewnątrz `<script type="text/template">`, więc nie trzeba escapować `<` i `>`.
