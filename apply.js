/* Job application form (toopakkumine-massoor/ and en/massage-therapist-job/).
   Sends the answers by email to tiibetiteraapiad@gmail.com through FormSubmit (formsubmit.co).
   The very first submission sends FormSubmit's activation email to that inbox: click the link in it once. */
(function () {
  var ENDPOINT = 'https://formsubmit.co/ajax/tiibetiteraapiad@gmail.com';

  document.querySelectorAll('.apply-form').forEach(function (form) {
    var msg = form.querySelector('.af-msg');
    var btn = form.querySelector('button[type=submit]');
    var toggle = form.querySelector('.af-other-toggle');
    var other = form.querySelector('.af-other');
    var langBox = form.querySelector('fieldset');

    // "Other" checkbox enables the free-text language field
    toggle.addEventListener('change', function () {
      other.disabled = !toggle.checked;
      if (toggle.checked) other.focus(); else other.value = '';
    });

    form.addEventListener('input', function (e) { e.target.closest('label, fieldset').classList.remove('af-invalid'); });
    form.addEventListener('change', function (e) { var f = e.target.closest('fieldset'); if (f) f.classList.remove('af-invalid'); });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      msg.textContent = '';

      // Check required fields
      var firstBad = null;
      form.querySelectorAll('[required]').forEach(function (el) {
        var ok = el.value.trim() !== '' && el.checkValidity();
        el.closest('label').classList.toggle('af-invalid', !ok);
        if (!ok && !firstBad) firstBad = el;
      });
      var langKey = langBox.querySelector('input[type=checkbox][name]').name;
      var langs = Array.prototype.map.call(langBox.querySelectorAll('input[name="' + langKey + '"]:checked'), function (c) { return c.value; });
      if (toggle.checked && other.value.trim()) langs.push(other.value.trim());
      var langsOk = langs.length > 0;
      langBox.classList.toggle('af-invalid', !langsOk);
      if (!langsOk && !firstBad) firstBad = langBox.querySelector('input');
      if (firstBad) { firstBad.focus(); return; }

      // Build the email
      var data = {};
      new FormData(form).forEach(function (v, k) {
        if (k === langKey) return;
        data[k] = v;
      });
      delete data[other.name];
      data[langKey] = langs.join(', ');
      data._subject = form.dataset.subject;
      data._template = 'table';
      data._replyto = form.querySelector('input[type=email]').value.trim();

      btn.disabled = true;
      var label = btn.textContent;
      btn.textContent = form.dataset.sending;

      fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      }).then(function (r) { return r.json().then(function (j) { if (!r.ok || String(j.success) === 'false') throw j; }); })
        .then(function () {
          form.hidden = true;
          var done = form.parentNode.querySelector('.af-done');
          done.hidden = false;
          done.scrollIntoView({ behavior: 'smooth', block: 'center' });
        })
        .catch(function () {
          msg.textContent = form.dataset.error;
          btn.disabled = false;
          btn.textContent = label;
        });
    });
  });
})();
