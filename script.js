/* =============================================
   HIMAYA PORTFOLIO — script.js
============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Navbar scroll effect ---- */
  const nav = document.getElementById('mainNav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      nav.style.background = 'rgba(10, 9, 15, 0.97)';
      nav.style.boxShadow = '0 4px 30px rgba(139, 92, 246, 0.15)';
    } else {
      nav.style.background = 'rgba(10, 9, 15, 0.85)';
      nav.style.boxShadow = 'none';
    }
  });

  /* ---- Active nav link on scroll ---- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.classList.add('active');
          }
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => observer.observe(s));

  /* ---- Scroll reveal animation ---- */
  const revealEls = document.querySelectorAll(
    '.about-card, .info-card, .skill-category-card, .project-card, .cert-card, .contact-card, .progress-section'
  );

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(el);
  });

  /* ---- Progress bar animation on scroll ---- */
  const progressSection = document.querySelector('.progress-section');
  const bars = document.querySelectorAll('.purple-bar');

  if (progressSection) {
    const barObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        bars.forEach(bar => {
          const target = bar.style.width;
          bar.style.width = '0%';
          setTimeout(() => { bar.style.width = target; }, 200);
        });
        barObserver.disconnect();
      }
    }, { threshold: 0.3 });
    barObserver.observe(progressSection);
  }

  /* ---- Close mobile nav on link click ---- */
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      const collapse = document.getElementById('navMenu');
      if (collapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(collapse);
        if (bsCollapse) bsCollapse.hide();
      }
    });
  });

  /* ---- Skill pill hover particle effect ---- */
  document.querySelectorAll('.skill-pill').forEach(pill => {
    pill.addEventListener('mouseenter', () => {
      pill.style.boxShadow = '0 0 14px rgba(139, 92, 246, 0.5)';
    });
    pill.addEventListener('mouseleave', () => {
      pill.style.boxShadow = '';
    });
  });

  /* ---- Year in footer ---- */
  const footerSub = document.querySelector('.footer-sub');
  if (footerSub) {
    footerSub.textContent = `Designed & Built by Himaya Mindulee Pathirana © ${new Date().getFullYear()}`;
  }

});
