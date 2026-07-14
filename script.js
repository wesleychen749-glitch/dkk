document.addEventListener('DOMContentLoaded', function () {

  // Mobile nav toggle
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      links.classList.toggle('open');
    });
  }

  // FAQ accordion
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var q = item.querySelector('.faq-q');
    var a = item.querySelector('.faq-a');
    if (!q || !a) return;
    q.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function (openItem) {
        openItem.classList.remove('open');
        openItem.querySelector('.faq-a').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });

  // Office tabs on contact page
  document.querySelectorAll('.office-tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      document.querySelectorAll('.office-tab').forEach(function (t) { t.classList.remove('active'); });
      tab.classList.add('active');
      var target = tab.getAttribute('data-office');
      document.querySelectorAll('.office-panel').forEach(function (p) {
        p.style.display = (p.getAttribute('data-office') === target) ? 'block' : 'none';
      });
    });
  });

  // ---------------------------------------------------------------
  // Contact form — static-site friendly submission.
  // GitHub Pages has no server, so this posts to Formspree (free tier).
  // 1. Create a form at https://formspree.io
  // 2. Replace YOUR_FORM_ID below (and in contact.html's form action)
  // 3. Until you do that, the form falls back to opening the user's
  //    email client via mailto: so nothing is ever silently lost.
  // ---------------------------------------------------------------
  var form = document.getElementById('contactForm');
  if (form) {
    var alertBox = document.getElementById('formAlert');

    form.addEventListener('submit', function (e) {
      var required = form.querySelectorAll('[required]');
      var valid = true;
      required.forEach(function (field) {
        if (!field.value.trim()) {
          valid = false;
          field.style.borderColor = '#C0392B';
        } else {
          field.style.borderColor = '';
        }
      });
      if (!valid) {
        e.preventDefault();
        showAlert('error', 'Please fill in all required fields.');
        return;
      }

      var action = form.getAttribute('action') || '';
      var usesFormspree = action.indexOf('formspree.io') !== -1 && action.indexOf('YOUR_FORM_ID') === -1;

      if (usesFormspree) {
        e.preventDefault();
        var data = new FormData(form);
        fetch(action, {
          method: 'POST',
          body: data,
          headers: { 'Accept': 'application/json' }
        }).then(function (response) {
          if (response.ok) {
            showAlert('success', "Thanks! Your message has been sent — we'll get back to you shortly.");
            form.reset();
          } else {
            showAlert('error', 'Something went wrong. Please try again or email us directly.');
          }
        }).catch(function () {
          showAlert('error', 'Something went wrong. Please try again or email us directly.');
        });
      } else {
        // Fallback: no form backend configured yet — open a pre-filled email instead.
        e.preventDefault();
        var fn = form.querySelector('[name="first_name"]').value;
        var ln = form.querySelector('[name="last_name"]').value;
        var em = form.querySelector('[name="email"]').value;
        var ph = form.querySelector('[name="phone"]').value;
        var sv = form.querySelector('[name="service"]').value;
        var msg = form.querySelector('[name="message"]').value;
        var body = "Name: " + fn + " " + ln + "\nEmail: " + em + "\nPhone: " + ph + "\nInterested in: " + sv + "\n\nMessage:\n" + msg;
        window.location.href = "mailto:info@digiauxilio.com?subject=" + encodeURIComponent("New enquiry from " + fn + " " + ln) + "&body=" + encodeURIComponent(body);
        showAlert('success', "Opening your email app to send this message. (Connect Formspree in script.js for direct in-page submission.)");
      }
    });

    function showAlert(type, text) {
      if (!alertBox) return;
      alertBox.textContent = text;
      alertBox.className = 'alert ' + (type === 'success' ? 'alert-success' : 'alert-error');
      alertBox.style.display = 'block';
      alertBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

});
