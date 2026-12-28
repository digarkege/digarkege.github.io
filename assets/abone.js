/* E-posta kaydı: formu Brevo'ya sayfadan ayrılmadan gönderir.
   Robot doğrulaması görünmez (reCAPTCHA v3); e-posta alanına ilk dokunulduğunda yüklenir. */
(function () {
  var forms = document.querySelectorAll('form.abone[data-sitekey]');
  if (!forms.length) return;

  var apiLoading = null;
  function loadCaptcha(sitekey) {
    if (!apiLoading) {
      apiLoading = new Promise(function (resolve, reject) {
        var s = document.createElement('script');
        s.src = 'https://www.google.com/recaptcha/api.js?render=' + encodeURIComponent(sitekey);
        s.async = true;
        s.onload = function () { window.grecaptcha.ready(resolve); };
        s.onerror = function () { apiLoading = null; reject(new Error('captcha')); };
        document.head.appendChild(s);
      });
    }
    return apiLoading;
  }

  function say(form, text, isError) {
    var el = form.querySelector('.abone-durum');
    el.textContent = text;
    el.classList.toggle('abone-hata', !!isError);
    el.hidden = !text;
  }

  forms.forEach(function (form) {
    var sitekey = form.dataset.sitekey;
    var button = form.querySelector('button[type="submit"]');

    form.addEventListener('focusin', function () {
      loadCaptcha(sitekey).catch(function () {});
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      button.disabled = true;
      say(form, 'Gönderiliyor…');

      loadCaptcha(sitekey)
        .then(function () { return window.grecaptcha.execute(sitekey, { action: 'submit' }); })
        .then(function (token) {
          var data = new FormData(form);
          data.set('g-recaptcha-response', token);
          return fetch(form.action + '?isAjax=1', { method: 'POST', body: data });
        })
        .then(function (response) { return response.json(); })
        .then(function (result) {
          if (!result || !result.success) throw new Error('rejected');
          if (result.redirect) { window.location.assign(result.redirect); return; }
          form.querySelectorAll('label, .abone-satir, .abone-not').forEach(function (el) { el.hidden = true; });
          say(form, 'Neredeyse tamam. Sana bir onay e-postası gönderdik. İçindeki bağlantıya tıklayınca kaydın tamamlanır. Gelmediyse spam klasörüne bak.');
        })
        .catch(function () {
          button.disabled = false;
          say(form, 'Kaydedemedik. Adresini kontrol edip yeniden dene ya da bize yaz: ' + form.dataset.email, true);
        });
    });
  });
})();
