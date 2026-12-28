/* E-posta kaydı: formu Brevo'ya sayfadan ayrılmadan gönderir.
   "Ben robot değilim" kutusu, e-posta alanına ilk dokunulduğunda yüklenir. */
(function () {
  var forms = document.querySelectorAll('form.abone[data-sitekey]');
  if (!forms.length) return;

  var apiLoading = null;
  function loadCaptcha() {
    if (!apiLoading) {
      apiLoading = new Promise(function (resolve, reject) {
        window.digarkCaptchaReady = resolve;
        var s = document.createElement('script');
        s.src = 'https://www.google.com/recaptcha/api.js?onload=digarkCaptchaReady&render=explicit&hl=tr';
        s.async = true;
        s.onerror = reject;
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
    var box = form.querySelector('.abone-captcha');
    var button = form.querySelector('button[type="submit"]');
    var widget = null;

    function showCaptcha() {
      if (widget !== null) return Promise.resolve();
      return loadCaptcha().then(function () {
        if (widget !== null) return;
        box.hidden = false;
        widget = window.grecaptcha.render(box, {
          sitekey: form.dataset.sitekey,
          callback: function () { say(form, ''); }
        });
      });
    }

    form.addEventListener('focusin', function () {
      showCaptcha().catch(function () {});
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (widget === null || !window.grecaptcha.getResponse(widget)) {
        showCaptcha().then(function () {
          say(form, '“Ben robot değilim” kutusunu işaretle, sonra yeniden gönder.', true);
        }).catch(function () {
          say(form, 'Doğrulama yüklenemedi. Bize e-postayla yazabilirsin: ' + form.dataset.email, true);
        });
        return;
      }

      button.disabled = true;
      say(form, 'Gönderiliyor…');

      fetch(form.action + '?isAjax=1', { method: 'POST', body: new FormData(form) })
        .then(function (response) { return response.json(); })
        .then(function (result) {
          if (result && result.success) {
            if (result.redirect) { window.location.assign(result.redirect); return; }
            form.querySelectorAll('label, .abone-satir, .abone-captcha, .abone-not').forEach(function (el) { el.hidden = true; });
            say(form, 'Kaydını aldık. Teşekkürler!');
            return;
          }
          throw new Error('rejected');
        })
        .catch(function () {
          button.disabled = false;
          window.grecaptcha.reset(widget);
          say(form, 'Kaydedemedik. Adresini kontrol edip yeniden dene.', true);
        });
    });
  });
})();
