/* Veranstaltungstechnik · Lichtenstern-Gymnasium
   Zwei kleine Funktionen: Mobiles Menü und Kalender erst nach Klick laden. */
(function () {
  'use strict';

  /* ---------- Mobiles Menü ---------- */
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  var list = document.getElementById('nav-list');

  if (header && toggle && list) {
    header.classList.add('has-js');

    var setOpen = function (open) {
      list.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };

    toggle.addEventListener('click', function () {
      setOpen(!list.classList.contains('is-open'));
    });

    list.addEventListener('click', function (event) {
      if (event.target.closest('a')) { setOpen(false); }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && list.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  /* ---------- Kalender: erst nach Zustimmung laden ---------- */
  var consent = document.getElementById('calendar-consent');
  var loadButton = document.getElementById('calendar-load');
  var frame = document.getElementById('calendar-frame');

  if (consent && loadButton && frame) {
    loadButton.addEventListener('click', function () {
      frame.src = frame.getAttribute('data-src');
      frame.hidden = false;
      consent.hidden = true;
    });
  }
})();
