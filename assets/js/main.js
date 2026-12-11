/* Veranstaltungstechnik · Lichtenstern-Gymnasium
   Mobiles Menü (ein-/ausklappen). */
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
})();
