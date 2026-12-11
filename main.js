(function () {
  'use strict';

  /* ---------- Cookies ---------- */
  function setCookie(name, value, days) {
    var d = new Date();
    d.setTime(d.getTime() + days * 86400000);
    document.cookie = name + '=' + encodeURIComponent(value) + ';expires=' + d.toUTCString() + ';path=/;SameSite=Lax';
  }
  function getCookie(name) {
    var parts = document.cookie.split('; ');
    for (var i = 0; i < parts.length; i++) {
      var kv = parts[i].split('=');
      if (kv[0] === name) { return decodeURIComponent(kv[1]); }
    }
    return null;
  }
  var consented = function () { return getCookie('consent') === 'yes'; };

  var banner = document.getElementById('cookie-banner');
  if (getCookie('consent') === null) { banner.classList.remove('d-none'); }
  document.getElementById('cookie-accept').addEventListener('click', function () {
    setCookie('consent', 'yes', 180);
    setCookie('ab', variant, 30);
    banner.classList.add('d-none');
  });
  document.getElementById('cookie-decline').addEventListener('click', function () {
    setCookie('consent', 'no', 180);
    banner.classList.add('d-none');
  });

  /* ---------- A/B test on the hero button ---------- */
  var cta = document.getElementById('cta');
  var variant = consented() ? getCookie('ab') : null;
  if (variant !== 'a' && variant !== 'b') { variant = Math.random() < 0.5 ? 'a' : 'b'; }
  if (consented()) { setCookie('ab', variant, 30); }
  if (variant === 'b') {
    cta.textContent = 'Scopri i servizi';
    cta.setAttribute('href', '#servizi');
  }
  cta.setAttribute('data-variant', variant);
  cta.addEventListener('click', function () {
    console.log('A/B click, variant ' + variant); /* replace with real analytics later */
  });

  /* ---------- "Open now" badge ---------- */
  /* Hours as minutes from midnight; 0 = Sunday. Monday closed. */
  var hours = {
    0: [[480, 810], [930, 1140]],
    2: [[480, 750], [930, 1170]],
    3: [[480, 750], [930, 1170]],
    4: [[480, 750], [930, 1170]],
    5: [[480, 750], [930, 1170]],
    6: [[480, 780], [930, 1170]]
  };
  function isOpen(now) {
    var slots = hours[now.getDay()] || [];
    var m = now.getHours() * 60 + now.getMinutes();
    return slots.some(function (s) { return m >= s[0] && m < s[1]; });
  }
  var badge = document.getElementById('open-now');
  badge.textContent = isOpen(new Date()) ? 'Aperto ora' : 'Chiuso ora: vedi gli orari in fondo alla pagina';

  /* ---------- Order form (it is a mock-up: nothing is sent) ---------- */
  var form = document.getElementById('order-form');
  var dateInput = document.getElementById('date');
  var nowLocal = new Date();
  var yyyy = nowLocal.getFullYear();
  var mm = String(nowLocal.getMonth() + 1).padStart(2, '0');
  var dd = String(nowLocal.getDate()).padStart(2, '0');
  dateInput.min = yyyy + '-' + mm + '-' + dd;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    form.classList.add('was-validated');
    if (form.checkValidity()) {
      document.getElementById('form-ok').classList.remove('d-none');
      form.reset();
      form.classList.remove('was-validated');
    }
  });
})();
