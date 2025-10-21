// Universal Skillist form handler
// - sends form data to two Formspree endpoints
// - shows in-page popup on success/failure
// - supports any form that has id="contact-form"
// - drop this file and include <script src="skillist-form.js"></script> in pages

(function () {
    const PRIMARY_ENDPOINT = 'https://formspree.io/f/manpkjny'; // primary (working)
    const SECONDARY_ENDPOINT = 'https://formspree.io/f/mdkwjznn'; // secondary
  
    // find the main form by ID
    const form = document.getElementById('contact-form');
    const popup = document.getElementById('successPopup') || document.getElementById('successPopup') || document.querySelector('.success-popup') || document.getElementById('successPopup');
  
    function createPopupIfMissing() {
      if (popup) return;
      // create fallback popup at bottom-right
      const fallback = document.createElement('div');
      fallback.className = 'success-popup';
      fallback.id = 'successPopup';
      fallback.innerHTML = '<div class="success-inner"><strong>Thanks — application received</strong><div class="muted">Our team will contact you within 24 hours.</div></div>';
      document.body.appendChild(fallback);
      return fallback;
    }
  
    const activePopup = popup || createPopupIfMissing();
  
    function showPopup(options = {}) {
      const strong = activePopup.querySelector('strong') || activePopup.querySelector('.success-inner strong');
      const muted = activePopup.querySelector('.muted') || activePopup.querySelector('.success-inner .muted');
      if (strong && options.title) strong.textContent = options.title;
      if (muted && options.message) muted.textContent = options.message;
      if (options.danger) activePopup.style.background = 'linear-gradient(90deg,#ffb3b3,#ffdbb3)';
      activePopup.classList.add('show');
      setTimeout(() => {
        activePopup.classList.remove('show');
        if (options.danger) activePopup.style.background = '';
        if (strong) strong.textContent = 'Thanks — application received';
        if (muted) muted.textContent = 'We will contact you within 24 hours.';
      }, 5000);
    }
  
    // safe-guard: if no form found, do nothing
    if (!form) return;
  
    // prevent double submissions
    let submitting = false;
  
    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      if (submitting) return;
      submitting = true;
  
      // collect form data
      const original = new FormData(form);
      // helpful metadata
      original.append('_subject', 'New Lead — Skillist');
      original.append('_language', 'en');
  
      // send primary
      let okPrimary = false;
      try {
        const res1 = await fetch(PRIMARY_ENDPOINT, {
          method: 'POST',
          body: original,
          headers: { Accept: 'application/json' }
        });
        okPrimary = res1 && res1.ok;
      } catch (err) {
        console.warn('Primary send error', err);
      }
  
      // duplicate FormData for secondary request (FormData can be consumed once)
      const duplicate = new FormData(form);
      duplicate.append('_subject', 'New Lead — Skillist');
      duplicate.append('_language', 'en');
  
      let okSecondary = false;
      try {
        const res2 = await fetch(SECONDARY_ENDPOINT, {
          method: 'POST',
          body: duplicate,
          headers: { Accept: 'application/json' }
        });
        okSecondary = res2 && res2.ok;
      } catch (err) {
        console.warn('Secondary send error', err);
      }
  
      // success if either endpoint ok
      if (okPrimary || okSecondary) {
        form.reset();
        showPopup();
      } else {
        showPopup({ title: 'Error sending', message: 'Network/server problem. Try again later.', danger: true });
      }
  
      submitting = false;
    });
  
    // small reveal animation using IntersectionObserver for elements with [data-animate]
    const items = document.querySelectorAll('[data-animate]');
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            entry.target.style.transition = 'all .7s cubic-bezier(.2,.9,.3,1)';
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.14 });
  
      items.forEach((el) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(24px)';
        obs.observe(el);
      });
    } else {
      items.forEach((el) => { el.style.opacity = '1'; el.style.transform = 'none'; });
    }
  })();
   
  function sendToWhatsApp(event) {
    event.preventDefault();
  
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
  
    // add your WhatsApp numbers (without + sign)
    const numbers = ["923495314939", "923009876543"]; // <--- change these
  
    const text = `📩 *New Form Submission* \n\n👤 Name: ${name}\n📧 Email: ${email}\n💬 Message: ${message}\n\nSent from Munza Website`;
  
    // pehla number ke liye open karega
    const first = `https://wa.me/${numbers[0]}?text=${encodeURIComponent(text)}`;
    window.open(first, "_blank");
  
    // doosre number ke liye 3s delay ke baad open hoga
    setTimeout(() => {
      const second = `https://wa.me/${numbers[1]}?text=${encodeURIComponent(text)}`;
      window.open(second, "_blank");
    }, 3000);
  
    alert("Your details have been sent successfully! 🎉");
  }
  
  
