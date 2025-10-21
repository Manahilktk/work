// contact.js
// Add this file and include it at the end of contact.html (just before </body>)

(function () {
    // helper: safe open (tries window.open then fallback to anchor)
    function openLink(url) {
      try {
        // open in new tab/window
        const w = window.open(url, "_blank");
        if (!w) {
          // popup blocked — try location change as fallback
          window.location.href = url;
        }
      } catch (e) {
        // ultimate fallback
        location.href = url;
      }
    }
  
    // Smooth scroll for nav links that point to anchors
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', function (ev) {
        const href = this.getAttribute('href');
        if (href.length > 1 && document.querySelector(href)) {
          ev.preventDefault();
          document.querySelector(href).scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  
    // Header shadow/glow on scroll
    const header = document.querySelector('.header');
    if (header) {
      const toggleHeader = () => {
        if (window.scrollY > 20) header.classList.add('scrolled');
        else header.classList.remove('scrolled');
      };
      window.addEventListener('scroll', toggleHeader, { passive: true });
      toggleHeader();
    }
  
    // Fade/slide reveal for elements with [data-animate] or .info-item / .contact-box
    const revealSelector = '.info-item, .contact-box, .footer-col, .section-title, .pin, .why-card';
    const revealEls = document.querySelectorAll(revealSelector);
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
      revealEls.forEach(el => {
        el.classList.add('will-reveal'); // initial state
        obs.observe(el);
      });
    } else {
      revealEls.forEach(el => el.classList.add('revealed'));
    }
  
    // Social icon click animations + open links safely
    const socialAnchors = document.querySelectorAll('.socials a, .footer-socials a');
    socialAnchors.forEach(a => {
      // ensure accessible
      a.setAttribute('role', 'button');
      a.setAttribute('tabindex', '0');
  
      // click handler
      a.addEventListener('click', (ev) => {
        // create quick ripple + scale animation
        ev.preventDefault();
        const el = a;
        el.classList.add('clicked');
        setTimeout(() => el.classList.remove('clicked'), 420);
  
        // tiny tooltip/confirm
        showTinyToast("Opening link...");
  
        // open the href safely
        const href = a.getAttribute('href');
        if (href) {
          openLink(href);
        }
      });
  
      // keyboard activation (Enter or Space)
      a.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          a.click();
        }
      });
    });
  
    // Tiny toast for quick feedback (re-usable)
    function showTinyToast(text = "Opening...") {
      let t = document.getElementById('tinyToastX');
      if (!t) {
        t = document.createElement('div');
        t.id = 'tinyToastX';
        t.style.position = 'fixed';
        t.style.right = '24px';
        t.style.bottom = '24px';
        t.style.padding = '8px 12px';
        t.style.borderRadius = '10px';
        t.style.background = 'rgba(0,0,0,0.65)';
        t.style.color = '#fff';
        t.style.fontSize = '13px';
        t.style.zIndex = 9999;
        t.style.boxShadow = '0 6px 20px rgba(2,8,20,0.4)';
        t.style.opacity = '0';
        t.style.transition = 'all .28s ease';
        document.body.appendChild(t);
      }
      t.textContent = text;
      requestAnimationFrame(() => {
        t.style.opacity = '1';
        t.style.transform = 'translateY(0)';
      });
      clearTimeout(t._hid);
      t._hid = setTimeout(() => {
        t.style.opacity = '0';
      }, 1800);
    }
  
    // Add small focus-visible styles (for keyboard users) - toggled class on body
    function handleFirstTab(e) {
      if (e.key === 'Tab') document.body.classList.add('has-tab-focus');
    }
    window.addEventListener('keydown', handleFirstTab, { once: true });
  
  })();
  
  