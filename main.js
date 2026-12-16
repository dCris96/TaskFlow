    document.addEventListener('DOMContentLoaded', () => {
      /* 1. Sombra dinámica en Navbar al hacer scroll (listener pasivo) */
      const navbar = document.getElementById('navbar');
      window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 12);
      }, { passive: true });

      /* Menú Móvil Desplegable */
      const menuToggle = document.getElementById('menuToggle');
      const mobileMenu = document.getElementById('mobileMenu');
      const mobileLinks = document.querySelectorAll('.mobile-link');

      function toggleMobileMenu(forceState) {
        const willOpen = typeof forceState === 'boolean'
          ? forceState
          : !mobileMenu.classList.contains('is-open');

        menuToggle.classList.toggle('is-active', willOpen);
        mobileMenu.classList.toggle('is-open', willOpen);
        menuToggle.setAttribute('aria-expanded', String(willOpen));
        mobileMenu.setAttribute('aria-hidden', String(!willOpen));
        menuToggle.setAttribute('aria-label', willOpen ? 'Close menu' : 'Open menu');
      }

      menuToggle.addEventListener('click', () => toggleMobileMenu());

      // Cerrar al tocar cualquier enlace del menú
      mobileLinks.forEach(link => {
        link.addEventListener('click', () => toggleMobileMenu(false));
      });

      // Cerrar al tocar fuera del header o presionar Escape
      document.addEventListener('click', (e) => {
        if (mobileMenu.classList.contains('is-open') && !navbar.contains(e.target)) {
          toggleMobileMenu(false);
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
          toggleMobileMenu(false);
        }
      });

      // Si el usuario gira el dispositivo o agranda la ventana a desktop, reseteamos el estado
      window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && mobileMenu.classList.contains('is-open')) {
          toggleMobileMenu(false);
        }
      }, { passive: true });

      /* 2. IntersectionObserver para revelados suaves y barra de progreso 78% */
      const progressBar = document.getElementById('progressBar');
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            if (entry.target.contains(progressBar)) {
              progressBar.classList.add('animate-bar');
            }
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.14 });

      document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

      /* 3. Efecto 3D Tilt ligero con requestAnimationFrame en el Dashboard Mockup */
      const mockup = document.getElementById('dashboardMockup');
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (mockup && !prefersReducedMotion && window.innerWidth > 992) {
        let rafId = null;
        mockup.addEventListener('mousemove', (e) => {
          if (rafId) cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(() => {
            const rect = mockup.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            mockup.style.transform = `rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
          });
        });

        mockup.addEventListener('mouseleave', () => {
          if (rafId) cancelAnimationFrame(rafId);
          mockup.style.transform = 'rotateY(0deg) rotateX(0deg)';
        });
      }

      /* 4. Toggle de Precios (Monthly / Yearly) con interpolación numérica suave */
      const billingToggle = document.getElementById('billingToggle');
      const labelMonthly = document.getElementById('labelMonthly');
      const labelYearly = document.getElementById('labelYearly');
      const priceElements = document.querySelectorAll('.price-amount');
      const billingNotes = document.querySelectorAll('[data-note]');
      let isYearly = false;

      function animatePrice(el, start, end, duration = 280) {
        if (prefersReducedMotion) {
          el.textContent = end;
          return;
        }
        const startTime = performance.now();
        function step(now) {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3); // Cubic ease-out
          el.textContent = Math.round(start + (end - start) * eased);
          if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      }

      function updateBilling(yearlyState) {
        isYearly = yearlyState;
        billingToggle.setAttribute('aria-checked', String(isYearly));
        labelMonthly.classList.toggle('active', !isYearly);
        labelYearly.classList.toggle('active', isYearly);

        priceElements.forEach(el => {
          const currentVal = parseInt(el.textContent, 10);
          const targetVal = parseInt(isYearly ? el.dataset.yearly : el.dataset.monthly, 10);
          animatePrice(el, currentVal, targetVal);
        });

        billingNotes.forEach(note => {
          note.textContent = isYearly ? 'Billed annually (Save 20%)' : 'Billed monthly';
        });
      }

      billingToggle.addEventListener('click', () => updateBilling(!isYearly));
      labelMonthly.addEventListener('click', () => { if (isYearly) updateBilling(false); });
      labelYearly.addEventListener('click', () => { if (!isYearly) updateBilling(true); });

      /* 5. Acordeón de FAQ (Cierra los demás suavemente al abrir uno nuevo) */
      const faqItems = document.querySelectorAll('.faq-item');

      faqItems.forEach(item => {
        const trigger = item.querySelector('.faq-trigger');
        trigger.addEventListener('click', () => {
          const isOpen = item.classList.contains('is-open');

          faqItems.forEach(other => {
            other.classList.remove('is-open');
            other.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
          });

          if (!isOpen) {
            item.classList.add('is-open');
            trigger.setAttribute('aria-expanded', 'true');
          }
        });
      });
    });