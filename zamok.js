/* Экран предоплаты поверх сайта: сайт виден размытым, пользоваться им нельзя, пока не внесена предоплата.
   Снять: удалить строку <script src="zamok.js"></script> из index.html и выложить.
   Посмотреть сайт без экрана на своём устройстве: открыть адрес с ?k=sv350 (запоминается в этом браузере). */
(function () {
  var CENA = '$350';
  var SVYAZ = 'https://t.me/svettut_est';
  try {
    if (/[?&]k=sv350\b/.test(location.search)) localStorage.setItem('zamok-off', '1');
    if (localStorage.getItem('zamok-off') === '1') return;
  } catch (e) {}

  // Открыт для просмотра до этого времени (её просьба 23.11: открыть клиенту на 12 часов, потом закрыть).
  // После него экран встаёт сам, даже если страница уже открыта. Чтобы снова открыть, поставить новое время.
  var OTKRYT_DO = 0; // 01.12 закрыт снова: правки и работа по предоплате
  var zhdat = OTKRYT_DO - Date.now();
  if (zhdat > 0) { setTimeout(zapustit, zhdat); return; }
  zapustit();

  function zapustit() {
    var css = '' +
      'html.zamok, html.zamok body{overflow:hidden!important;height:100%!important}' +
      '.zamok-sloy{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:24px;' +
      'background:rgba(12,7,7,.62);-webkit-backdrop-filter:blur(16px) saturate(.85);backdrop-filter:blur(16px) saturate(.85);' +
      'font-family:"Gilroy",system-ui,-apple-system,"Segoe UI",sans-serif;color:#f7efe4;-webkit-font-smoothing:antialiased}' +
      '.zamok-karta{width:100%;max-width:440px;padding:40px 32px 32px;border-radius:20px;text-align:center;' +
      'background:rgba(22,14,14,.86);box-shadow:0 0 0 1px rgba(255,255,255,.12) inset,0 40px 90px -30px rgba(0,0,0,.9)}' +
      '.zamok-sloy *{box-sizing:border-box;text-transform:none;letter-spacing:normal;text-shadow:none}' +
      '.zamok-metka{display:block;font-size:12px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:#e6c78f;margin:0 0 14px}' +
      '.zamok-zag{display:block;font-family:Georgia,"Times New Roman",serif;font-weight:400;font-size:34px;line-height:1.1;margin:0;color:#f7efe4}' +
      '.zamok-tekst{display:block;margin:16px 0 0;font-size:17px;line-height:1.55;color:rgba(247,239,228,.82)}' +
      '.zamok-cena{display:block;margin:22px 0 4px;font-family:Georgia,"Times New Roman",serif;font-size:56px;line-height:1;color:#fff}' +
      '.zamok-pod{display:block;font-size:14px;color:rgba(247,239,228,.6)}' +
      '.zamok-knopka{display:flex;align-items:center;justify-content:center;width:100%;min-height:58px;margin-top:26px;border-radius:12px;' +
      'background:linear-gradient(180deg,#fffaf1,#f0e2c8);color:#22130f;font-size:16px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;text-decoration:none;' +
      'box-shadow:0 16px 36px -14px rgba(230,199,143,.55)}' +
      '.zamok-knopka:active{transform:translateY(1px)}' +
      '.zamok-razmyto{filter:blur(12px) saturate(.8)!important;pointer-events:none!important;user-select:none!important}' +
      '.zamok-niz{display:block;margin:16px 0 0;font-size:14px;line-height:1.5;color:rgba(247,239,228,.6)}' +
      '@media (max-width:420px){.zamok-karta{padding:32px 22px 24px}.zamok-zag{font-size:29px}.zamok-cena{font-size:48px}}';
    var st = document.createElement('style'); st.textContent = css;
    (document.head || document.documentElement).appendChild(st);
    document.documentElement.classList.add('zamok');

    function postavit() {
      if (document.querySelector('.zamok-sloy')) return;
      var sloy = document.createElement('div');
      sloy.className = 'zamok-sloy';
      sloy.setAttribute('role', 'dialog');
      sloy.setAttribute('aria-modal', 'true');
      sloy.setAttribute('aria-label', 'Предоплата за правки и запуск сайта');
      sloy.innerHTML =
        '<div class="zamok-karta">' +
          '<span class="zamok-metka" style="text-transform:uppercase;letter-spacing:.2em">Работа на паузе</span>' +
          '<div class="zamok-zag">Правки и запуск по предоплате</div>' +
          '<div class="zamok-tekst">Чтобы продолжить правки и открыть сайт для ваших клиентов, внесите предоплату.</div>' +
          '<span class="zamok-cena">' + CENA + '</span>' +
          '<span class="zamok-pod">предоплата</span>' +
          '<a class="zamok-knopka" style="text-transform:uppercase;letter-spacing:.04em" href="' + SVYAZ + '" target="_blank" rel="noopener">Внести предоплату</a>' +
          '<div class="zamok-niz">После предоплаты откроем сайт и продолжим работу.</div>' +
        '</div>';
      document.body.appendChild(sloy);
      // всё под экраном недоступно: ни нажать, ни перейти клавишей Tab
      Array.prototype.forEach.call(document.body.children, function (el) { if (el !== sloy && el.tagName !== 'SCRIPT' && el.tagName !== 'STYLE') { el.inert = true; el.setAttribute('aria-hidden', 'true'); el.classList.add('zamok-razmyto'); } });
      window.scrollTo(0, 0);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', postavit); else postavit();
  }
})();
