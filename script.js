/* =========================================================
   PORTOFOLIO MUHAMMAD FAISHAL AKROM — FULL INTERACTIVE JS
   ========================================================= */
(function () {
  'use strict';

  // Ubah ke true jika ingin animasi scroll berulang setiap naik-turun
  const REPEAT_SCROLL_ANIM = false;

  const root = document.documentElement;
  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer =
    window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------------------------------------------------------
     1. PAGE LOADER & FOOTER YEAR
     --------------------------------------------------------- */
  const pageLoader = document.getElementById('pageLoader');
  const hideLoader = () => {
    if (pageLoader) pageLoader.classList.add('is-done');
  };
  if (document.readyState === 'complete') {
    window.setTimeout(hideLoader, 180);
  } else {
    window.addEventListener('load', () => window.setTimeout(hideLoader, 240), { once: true });
    window.setTimeout(hideLoader, 1600);
  }

  const footerYear = document.getElementById('footerYear');
  if (footerYear) footerYear.textContent = String(new Date().getFullYear());

  /* ---------------------------------------------------------
     2. TOAST FEEDBACK
     --------------------------------------------------------- */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  const showToast = (message) => {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2400);
  };

  /* ---------------------------------------------------------
     3. DARK / LIGHT THEME TOGGLE
     --------------------------------------------------------- */
  const themeToggle = document.getElementById('themeToggle');
  const metaThemeColor = document.getElementById('metaThemeColor');

  const syncThemeUI = (theme) => {
    const isDark = theme === 'dark';
    root.setAttribute('data-theme', theme);
    if (metaThemeColor) metaThemeColor.setAttribute('content', isDark ? '#121614' : '#f6f6f2');
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(isDark));
      themeToggle.setAttribute('aria-label', isDark ? 'Aktifkan tema terang' : 'Aktifkan tema gelap');
    }
  };

  syncThemeUI(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.body.classList.add('theme-transitioning');
      syncThemeUI(next);
      try {
        localStorage.setItem('portfolio-theme', next);
      } catch (e) {}
      showToast(next === 'dark' ? 'Mode gelap aktif' : 'Mode terang aktif');
      window.setTimeout(() => document.body.classList.remove('theme-transitioning'), 380);
    });
  }

  /* ---------------------------------------------------------
     4. HEADER, SCROLL PROGRESS, BACK TO TOP & PARALLAX HERO
     --------------------------------------------------------- */
  const siteHeader = document.getElementById('siteHeader');
  const scrollProgress = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');
  const backToTopRing = document.getElementById('backToTopRing');
  const heroBackdropImg = document.getElementById('heroBackdropImg');
  const ringCircumference = 2 * Math.PI * 20;

  let ticking = false;
  const updateOnScroll = () => {
    const scrollY = window.scrollY || window.pageYOffset;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, scrollY / maxScroll));

    if (siteHeader) siteHeader.classList.toggle('is-scrolled', scrollY > 18);
    if (scrollProgress) scrollProgress.style.transform = `scaleX(${ratio})`;

    if (backToTop) backToTop.classList.toggle('is-visible', scrollY > 420);
    if (backToTopRing) {
      backToTopRing.style.strokeDashoffset = String(ringCircumference * (1 - ratio));
    }

    if (heroBackdropImg && !prefersReduced && window.innerWidth > 720) {
      heroBackdropImg.style.setProperty('--hero-parallax', `${Math.min(120, scrollY * 0.16)}px`);
    }
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateOnScroll);
      }
    },
    { passive: true }
  );
  updateOnScroll();

  /* ---------------------------------------------------------
     5. SLIDING SCROLL-SPY & HOVER-GLIDE NAVIGATION + MOBILE MENU
     --------------------------------------------------------- */
  const siteNav = document.getElementById('siteNav');
  const navIndicator = document.getElementById('navIndicator');
  const navLinks = Array.from(document.querySelectorAll('#siteNav a[data-nav]'));
  const menuToggle = document.getElementById('menuToggle');

  let activeNavLink = null;
  let hoveredNavLink = null;

  const moveIndicatorTo = (link) => {
    if (!navIndicator || !siteNav || window.innerWidth <= 720) return;
    if (!link) {
      navIndicator.style.opacity = '0';
      return;
    }
    const navRect = siteNav.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    navIndicator.style.width = `${linkRect.width}px`;
    navIndicator.style.transform = `translateX(${linkRect.left - navRect.left - 4}px)`;
    navIndicator.style.opacity = '1';
  };

  const setActiveNav = (id) => {
    activeNavLink = null;
    navLinks.forEach((link) => {
      const match = link.dataset.nav === id;
      link.classList.toggle('is-active', match);
      if (match) activeNavLink = link;
    });
    if (!hoveredNavLink) moveIndicatorTo(activeNavLink);
  };

  // Pil navigasi langsung meluncur mengikuti link yang ditunjuk mouse
  navLinks.forEach((link) => {
    link.addEventListener('mouseenter', () => {
      hoveredNavLink = link;
      moveIndicatorTo(link);
    });
    link.addEventListener('focus', () => {
      hoveredNavLink = link;
      moveIndicatorTo(link);
    });
    link.addEventListener('click', () => {
      if (siteNav && menuToggle && siteNav.classList.contains('is-open')) {
        siteNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  if (siteNav) {
    siteNav.addEventListener('mouseleave', () => {
      hoveredNavLink = null;
      moveIndicatorTo(activeNavLink);
    });
  }

  const spyIds = ['about', 'projects', 'experience', 'contact'];
  const spySections = spyIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window && spySections.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveNav(entry.target.id);
        });
      },
      { rootMargin: '-32% 0px -55% 0px', threshold: 0 }
    );
    spySections.forEach((sec) => spyObserver.observe(sec));

    window.addEventListener(
      'scroll',
      () => {
        if ((window.scrollY || 0) < 260) setActiveNav('');
      },
      { passive: true }
    );
  }

  window.addEventListener('resize', () => moveIndicatorTo(hoveredNavLink || activeNavLink));

  if (menuToggle && siteNav) {
    menuToggle.addEventListener('click', () => {
      const open = siteNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', (e) => {
      if (
        siteNav.classList.contains('is-open') &&
        !siteNav.contains(e.target) &&
        !menuToggle.contains(e.target)
      ) {
        siteNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------------------------------------------------------
     6. SPOTLIGHT CARD TRACKING & RIPPLE CLICK
     --------------------------------------------------------- */
  if (isFinePointer) {
    document.querySelectorAll('.spotlight-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });
  }

  document.querySelectorAll('[data-ripple]').forEach((el) => {
    el.addEventListener('click', (e) => {
      if (prefersReduced) return;
      const rect = el.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const wave = document.createElement('span');
      wave.className = 'ripple-wave';
      wave.style.width = `${size}px`;
      wave.style.height = `${size}px`;
      wave.style.left = `${e.clientX - rect.left - size / 2}px`;
      wave.style.top = `${e.clientY - rect.top - size / 2}px`;
      el.appendChild(wave);
      wave.addEventListener('animationend', () => wave.remove(), { once: true });
    });
  });

  /* ---------------------------------------------------------
     7. MAGNETIC HOVER HALUS PADA TOMBOL & PILIHAN (DESKTOP)
     --------------------------------------------------------- */
  if (isFinePointer && !prefersReduced) {
    const magneticSelectors = '.button, .filter-btn, .theme-toggle, .copy-email-btn, .back-to-top';
    document.querySelectorAll(magneticSelectors).forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
        el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    });
  }

  /* ---------------------------------------------------------
     8. FILTER PROYEK & MODAL DETAIL (<dialog>)
     --------------------------------------------------------- */
  const PROJECTS = {
    memory: {
      meta: 'PROJECT 01 · OPERATING SYSTEMS',
      title: 'Memory Manager',
      desc: 'Aplikasi pembelajaran pengelolaan memori komputer untuk membandingkan perilaku page replacement menggunakan algoritma FIFO, LRU, dan Optimal secara interaktif.',
      details: [
        'Simulasi langkah demi langkah pengisian frame memori dari urutan page reference.',
        'Perbandingan otomatis jumlah page fault, page hit, serta hit ratio antar algoritma.',
        'Antarmuka terstruktur untuk membantu memahami konsep Sistem Operasi secara visual.'
      ],
      note: 'Dibangun sebagai proyek perkuliahan Sistem Operasi di Informatika Universitas Siliwangi.',
      tags: ['Operating Systems', 'FIFO / LRU / Optimal', 'Simulation', 'JavaScript'],
      image: 'assets/memory-manager.webp',
      imageAlt: 'Tampilan aplikasi simulasi Memory Manager'
    },
    smarthome: {
      meta: 'PROJECT 02 · WEB APPLICATION',
      title: 'SmartHome Dashboard',
      desc: 'Dashboard rumah pintar berbasis web untuk memantau status perangkat, suhu ruangan, konsumsi energi, serta simulasi otomatisasi pada lingkungan rumah virtual.',
      details: [
        'Ringkasan kondisi perangkat aktif, pemantauan suhu, dan grafik energi dalam satu layar.',
        'Kontrol simulasi antar ruangan untuk menguji alur interaksi dan respons tampilan.',
        'Tata letak responsif agar tetap nyaman dibaca di layar desktop maupun perangkat kecil.'
      ],
      note: 'Menggunakan data simulasi virtual untuk eksplorasi desain dashboard dan interaksi antarmuka.',
      tags: ['Web App', 'Dashboard UI', 'Smart Home', 'Virtual Data'],
      image: 'assets/smarthome.webp',
      imageAlt: 'Tampilan SmartHome Dashboard'
    },
    warung: {
      meta: 'PROJECT 03 · UI/UX CASE STUDY',
      title: 'Warung SRC Bu Elin',
      desc: 'Konsep layanan web sederhana untuk membantu pelanggan mengecek ketersediaan barang dan harga harian, lalu mengirim daftar belanja langsung ke WhatsApp penjaga warung.',
      details: [
        'Fokus pada alur paling ringkas agar mudah dipakai pelanggan dari berbagai usia.',
        'Penyusunan daftar belanja otomatis menjadi format pesan WhatsApp yang rapi.',
        'Dirancang agar pemilik warung tidak perlu sistem backend rumit untuk mulai berjualan online.'
      ],
      note: 'Tahap konsep UI/UX dan perancangan alur pengguna untuk kebutuhan UMKM lokal.',
      tags: ['UI/UX Research', 'User Flow', 'Local Business', 'WhatsApp Ordering'],
      mockup: true
    }
  };

  const projectOrder = Object.keys(PROJECTS);
  let currentProjectKey = projectOrder[0];

  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.filter || 'all';
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      projectCards.forEach((card) => {
        const show = category === 'all' || card.dataset.category === category;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  const modal = document.getElementById('projectModal');
  const modalMeta = document.getElementById('modalMeta');
  const modalVisual = document.getElementById('modalVisual');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalDetails = document.getElementById('modalDetails');
  const modalNote = document.getElementById('modalNote');
  const modalTags = document.getElementById('modalTags');
  const modalFullLink = document.getElementById('modalFullLink');
  const modalClose = document.getElementById('modalClose');
  const modalPrev = document.getElementById('modalPrev');
  const modalNext = document.getElementById('modalNext');

  const renderModal = (key) => {
    const data = PROJECTS[key];
    if (!data || !modal) return;
    currentProjectKey = key;

    if (modalMeta) modalMeta.textContent = data.meta;
    if (modalTitle) modalTitle.textContent = data.title;
    if (modalDesc) modalDesc.textContent = data.desc;

    if (modalVisual) {
      modalVisual.innerHTML = '';
      if (data.image) {
        const img = document.createElement('img');
        img.src = data.image;
        img.alt = data.imageAlt || data.title;
        modalVisual.appendChild(img);
      } else if (data.mockup) {
        const originalMockup = document.querySelector('.project-card[data-project="warung"] .project-mockup-warung');
        if (originalMockup) modalVisual.appendChild(originalMockup.cloneNode(true));
      }
    }

    if (modalDetails) {
      modalDetails.innerHTML = '';
      data.details.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        modalDetails.appendChild(li);
      });
    }

    if (modalNote) {
      if (data.note) {
        modalNote.textContent = data.note;
        modalNote.hidden = false;
      } else {
        modalNote.hidden = true;
      }
    }

    if (modalTags) {
      modalTags.innerHTML = '';
      data.tags.forEach((tag) => {
        const span = document.createElement('span');
        span.textContent = tag;
        modalTags.appendChild(span);
      });
    }

    if (modalFullLink) {
      if (data.image) {
        modalFullLink.href = data.image;
        modalFullLink.hidden = false;
      } else {
        modalFullLink.hidden = true;
      }
    }
  };

  const openModal = (key) => {
    if (!modal || !PROJECTS[key]) return;
    renderModal(key);
    if (!modal.open) modal.showModal();
    if (modalTitle) modalTitle.focus();
  };

  document.querySelectorAll('.project-open[data-project]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.project));
  });

  if (modalClose && modal) {
    modalClose.addEventListener('click', () => modal.close());
  }
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.close();
    });
  }

  const stepModal = (dir) => {
    const idx = projectOrder.indexOf(currentProjectKey);
    const nextIdx = (idx + dir + projectOrder.length) % projectOrder.length;
    renderModal(projectOrder[nextIdx]);
  };
  if (modalPrev) modalPrev.addEventListener('click', () => stepModal(-1));
  if (modalNext) modalNext.addEventListener('click', () => stepModal(1));

  document.addEventListener('keydown', (e) => {
    if (!modal || !modal.open) return;
    if (e.key === 'ArrowLeft') stepModal(-1);
    if (e.key === 'ArrowRight') stepModal(1);
  });

  /* ---------------------------------------------------------
     9. COPY EMAIL BUTTON
     --------------------------------------------------------- */
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    const copyLabel = copyEmailBtn.querySelector('.copy-label');
    let resetTimer = null;

    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.dataset.email || 'f.akrom212@gmail.com';
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          const temp = document.createElement('textarea');
          temp.value = email;
          temp.style.position = 'fixed';
          temp.style.opacity = '0';
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          temp.remove();
        }
        copyEmailBtn.classList.add('is-copied');
        if (copyLabel) copyLabel.textContent = 'Tersalin ✓';
        showToast('Email berhasil disalin');
        window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(() => {
          copyEmailBtn.classList.remove('is-copied');
          if (copyLabel) copyLabel.textContent = 'Salin';
        }, 2000);
      } catch (err) {
        showToast('Gagal menyalin email');
      }
    });
  }

  /* ---------------------------------------------------------
     10. SCROLL TRANSITIONS PER SECTION
     --------------------------------------------------------- */
  if (!prefersReduced && 'IntersectionObserver' in window) {
    root.classList.add('sa-ready');

    const sections = document.querySelectorAll('main > section:not(.hero), .site-footer');

    const animate = (target, variant = 'sa-fade-up', delay = 0) => {
      if (!target) return;
      target.classList.add('sa', variant);
      if (delay > 0) target.style.setProperty('--sa-delay', `${delay}ms`);
    };

    const animateGroup = (selector, variant = 'sa-fade-up', step = 95, baseDelay = 60) => {
      document.querySelectorAll(selector).forEach((el, index) => {
        animate(el, variant, baseDelay + index * step);
      });
    };

    // Header & judul tiap section
    document
      .querySelectorAll('.section .section-label, .contact-section .section-label')
      .forEach((el) => animate(el, 'sa-fade-left', 0));
    document
      .querySelectorAll('.about-heading h2, .skills-intro h2, .section-heading-row h2, .contact-copy h2')
      .forEach((el) => animate(el, 'sa-mask-up', 80));
    document
      .querySelectorAll('.skills-intro > p, .section-heading-row > p')
      .forEach((el) => animate(el, 'sa-fade-up', 160));

    // 01 Tentang Saya
    animate(document.querySelector('.about-portrait-card'), 'sa-clip', 100);
    animateGroup('.about-body > p', 'sa-fade-up', 100, 140);
    animateGroup('.about-details > div', 'sa-fade-up', 110, 260);

    // 02 Hal yang Dipelajari
    animateGroup('.skills-list article', 'sa-zoom-up', 100, 120);

    // 03 Proyek Pilihan
    animate(document.querySelector('.filter-controls'), 'sa-fade-left', 160);
    animateGroup('.project-gallery .project-card', 'sa-zoom-up', 115, 100);

    // 04 Pengalaman
    animateGroup('.experience-list .experience-item', 'sa-fade-up', 90, 80);

    // 05 Pencapaian
    animateGroup('.achievement-list article', 'sa-fade-left', 95, 80);

    // 06 Kontak & Footer
    animate(document.querySelector('.contact-copy > p'), 'sa-fade-up', 140);
    animate(document.querySelector('.contact-actions'), 'sa-fade-up', 220);
    animate(document.querySelector('.contact-panel'), 'sa-fade-right', 180);
    animate(document.querySelector('.site-footer .footer-inner'), 'sa-fade-up', 40);

    const markDone = (el) => {
      if (REPEAT_SCROLL_ANIM) return;
      const rawDelay = parseInt(el.style.getPropertyValue('--sa-delay'), 10) || 0;
      window.setTimeout(() => {
        el.classList.add('sa-done');
        el.style.removeProperty('--sa-delay');
      }, rawDelay + 900);
    };

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('section-in');
            if (!REPEAT_SCROLL_ANIM) sectionObserver.unobserve(entry.target);
          } else if (REPEAT_SCROLL_ANIM) {
            entry.target.classList.remove('section-in');
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -30px 0px' }
    );
    sections.forEach((sec) => sectionObserver.observe(sec));

    const elemObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('sa-in');
            markDone(entry.target);
            if (!REPEAT_SCROLL_ANIM) elemObserver.unobserve(entry.target);
          } else if (REPEAT_SCROLL_ANIM) {
            entry.target.classList.remove('sa-in', 'sa-done');
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px -40px 0px' }
    );

    const animatedEls = document.querySelectorAll('.sa');
    animatedEls.forEach((el) => elemObserver.observe(el));

    // Pastikan kartu proyek langsung terlihat saat filter kategori diganti
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        window.setTimeout(() => {
          document.querySelectorAll('.project-card:not(.is-hidden)').forEach((card, i) => {
            card.style.setProperty('--sa-delay', `${i * 60}ms`);
            card.classList.add('sa-in');
            markDone(card);
          });
        }, 20);
      });
    });

    // Fallback jika halaman di-refresh di posisi scroll tengah/bawah
    const revealVisible = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      animatedEls.forEach((el) => {
        if (el.getBoundingClientRect().top < vh * 0.92 && !el.classList.contains('sa-in')) {
          el.classList.add('sa-in');
          markDone(el);
          if (!REPEAT_SCROLL_ANIM) elemObserver.unobserve(el);
        }
      });
      sections.forEach((sec) => {
        if (sec.getBoundingClientRect().top < vh * 0.95) {
          sec.classList.add('section-in');
          if (!REPEAT_SCROLL_ANIM) sectionObserver.unobserve(sec);
        }
      });
    };
    window.addEventListener('load', revealVisible, { once: true });
  }
})();