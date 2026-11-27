/*
 * Wspólna inicjalizacja reveal.js dla wszystkich modułów.
 *
 * Każdy plik <modul>/index.html ustawia na <body> atrybut data-root
 * (ścieżka do katalogu głównego repo, np. ".."), a slajdy w HTML zawierają
 * tylko treść. Tło dodawane jest tutaj:
 *   - <section class="title">  -> slajd tytułowy / sekcji (duży kształt),
 *   - pozostałe <section>      -> subtelny kształt w tle.
 * Slajd może nadpisać tło własnym data-background-*.
 */
(function () {
  var root = document.body.getAttribute('data-root') || '.';
  var shapes = root + '/common/img/shapes/';
  var titleBg = shapes + 'Fixed_Shape_2_SVG/Fixed_Shape_2_CapgeminiBlue_RGB.svg';
  var contentBg = shapes + 'Fixed_Shape_3_SVG/Fixed_Shape_3_CapgeminiBlue_RGB.svg';

  document.querySelectorAll('.reveal .slides section').forEach(function (section) {
    // sekcje-kontenery (slajdy pionowe) nie dostają tła
    if (section.querySelector('section')) {
      return;
    }
    if (section.hasAttribute('data-background-image') || section.hasAttribute('data-background-color')) {
      return;
    }
    if (section.classList.contains('title')) {
      section.setAttribute('data-background-image', titleBg);
    } else {
      section.setAttribute('data-background-image', contentBg);
      section.setAttribute('data-background-size', 'auto 100%');
      section.setAttribute('data-background-position', 'left bottom');
      section.setAttribute('data-background-opacity', '0.14');
    }
  });

  Reveal.initialize({
    width: 1280,
    height: 800,
    margin: 0.04,
    hash: true,
    history: true,
    controls: true,
    progress: true,
    slideNumber: 'c/t',
    center: true,
    transition: 'slide',
    plugins: [RevealZoom, RevealNotes, RevealSearch, RevealHighlight],
  });
})();
