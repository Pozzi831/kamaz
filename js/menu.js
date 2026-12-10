/* ===== КАМАЗ — всплывающее меню (бургер) ===== */
(function () {
  'use strict';

  var burger = document.querySelector('.burger');
  var overlay = document.querySelector('.menu-overlay');
  if (!burger || !overlay) return;

  var closeBtn = overlay.querySelector('.menu-close');
  var body = document.body;

  function isOpen() {
    return overlay.classList.contains('open');
  }

  function openMenu() {
    overlay.classList.add('open');
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', 'Закрыть меню');
    body.classList.add('menu-open');
    if (closeBtn) closeBtn.focus();
  }

  function closeMenu(restoreFocus) {
    overlay.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Открыть меню');
    body.classList.remove('menu-open');
    if (restoreFocus !== false) burger.focus();
  }

  burger.addEventListener('click', function () {
    if (isOpen()) closeMenu(false);
    else openMenu();
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', function () {
      closeMenu();
    });
  }

  /* Клик мимо содержимого (по подложке) — закрыть */
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) closeMenu();
  });

  /* Esc — закрыть */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && isOpen()) closeMenu();
  });

  /* Клик по пункту меню — закрыть (ссылка уведёт на страницу) */
  var links = overlay.querySelectorAll('a');
  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener('click', function () {
      closeMenu(false);
    });
  }

  /* Активный пункт: подсветить по текущему адресу */
  var page = location.pathname.split('/').pop();
  if (!page || page === '') page = 'index.html';

  var allNav = document.querySelectorAll('.main-nav a, .menu-overlay a, .site-footer .foot-nav a');
  for (var j = 0; j < allNav.length; j++) {
    var href = allNav[j].getAttribute('href');
    if (!href) continue;
    var target = href.split('?')[0].split('#')[0];
    if (target === page || (page === 'index.html' && (target === './' || target === ''))) {
      allNav[j].classList.add('is-active');
      if (allNav[j].closest('.main-nav, .menu-nav')) {
        allNav[j].setAttribute('aria-current', 'page');
      }
    }
  }
})();
