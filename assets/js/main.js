/* Small, dependency-free interactions for the academic portal. */
(function () {
  'use strict';

  var root = document.documentElement;
  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute('content', root.dataset.theme === 'dark' ? '#0e1116' : '#fbfbf9');
  }

  /* ── Theme ─────────────────────────────────────────────────────────────── */
  function applyTheme(theme) {
    root.dataset.theme = theme;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0e1116' : '#fbfbf9');
  }

  var toggle = document.querySelector('[data-theme-toggle]');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  prefersDark.addEventListener('change', function (e) {
    var saved = null;
    try { saved = localStorage.getItem('theme'); } catch (err) {}
    if (!saved) applyTheme(e.matches ? 'dark' : 'light');
  });

  /* ── Navbar shadow + mobile menu ───────────────────────────────────────── */
  var nav = document.querySelector('[data-nav]');
  if (nav) {
    var onScroll = function () {
      nav.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  var menuBtn = document.querySelector('[data-menu-toggle]');
  var panel = document.getElementById('mobile-menu');
  if (menuBtn && panel) {
    var setMenu = function (open) {
      panel.hidden = !open;
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.body.classList.toggle('menu-open', open);
    };
    menuBtn.addEventListener('click', function () {
      setMenu(panel.hidden);
    });
    panel.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !panel.hidden) {
        setMenu(false);
        menuBtn.focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 880 && !panel.hidden) setMenu(false);
    });
  }

  /* ── Scroll-spy for the one-page nav ───────────────────────────────────── */
  var spyLinks = Array.prototype.slice.call(document.querySelectorAll('[data-spy]'));
  if (spyLinks.length && 'IntersectionObserver' in window) {
    var byId = {};
    spyLinks.forEach(function (link) {
      byId[link.getAttribute('data-spy')] = link;
    });
    var sections = Object.keys(byId)
      .map(function (id) { return document.getElementById(id); })
      .filter(Boolean);

    var visible = {};
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible[entry.target.id] = entry.isIntersecting;
      });
      var activeId = null;
      sections.forEach(function (section) {
        if (visible[section.id]) activeId = section.id;
      });
      spyLinks.forEach(function (link) {
        link.classList.toggle('is-active', link.getAttribute('data-spy') === activeId);
      });
    }, { rootMargin: '-20% 0px -65% 0px', threshold: 0 });

    sections.forEach(function (section) { observer.observe(section); });
  }

  /* ── News: expand the scroll container ─────────────────────────────────── */
  var newsBtn = document.querySelector('[data-news-expand]');
  var newsList = document.querySelector('[data-news-list]');
  if (newsBtn && newsList) {
    var newsLabel = newsBtn.querySelector('[data-news-expand-label]');
    var newsLabelOriginal = newsLabel ? newsLabel.textContent : '';
    newsBtn.addEventListener('click', function () {
      var expanded = newsList.classList.toggle('is-expanded');
      newsBtn.classList.toggle('is-open', expanded);
      if (newsLabel) newsLabel.textContent = expanded ? 'Show fewer updates' : newsLabelOriginal;
      if (!expanded) newsList.scrollTop = 0;
    });
  }

  /* ── Hover-prefetch internal pages for faster navigation ───────────────── */
  if (window.matchMedia && window.matchMedia('(hover: hover)').matches) {
    var prefetched = {};
    document.addEventListener('pointerover', function (e) {
      var link = e.target.closest('a[href]');
      if (!link || link.target === '_blank' || link.hasAttribute('download')) return;
      var url;
      try { url = new URL(link.href, window.location.href); } catch (err) { return; }
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;
      if (prefetched[url.pathname]) return;
      prefetched[url.pathname] = true;
      var hint = document.createElement('link');
      hint.rel = 'prefetch';
      hint.as = 'document';
      hint.href = url.href;
      document.head.appendChild(hint);
    }, { passive: true });
  }

  /* ── Bilingual project pages ───────────────────────────────────────────── */
  var langButtons = Array.prototype.slice.call(document.querySelectorAll('[data-project-lang-btn]'));
  if (langButtons.length) {
    var setProjectLang = function (lang) {
      document.documentElement.setAttribute('data-project-lang', lang);
      langButtons.forEach(function (btn) {
        var active = btn.getAttribute('data-project-lang-btn') === lang;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
      try { localStorage.setItem('zz-project-lang', lang); } catch (e) {}
    };
    var storedLang = 'en';
    try { storedLang = localStorage.getItem('zz-project-lang') || 'en'; } catch (e) {}
    setProjectLang(storedLang === 'zh' ? 'zh' : 'en');
    langButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setProjectLang(btn.getAttribute('data-project-lang-btn'));
      });
    });
  }

  /* ── Project filters ───────────────────────────────────────────────────── */
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('[data-project-card]'));
  var empty = document.querySelector('[data-filter-empty]');
  if (filterButtons.length && cards.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.getAttribute('data-filter');
        filterButtons.forEach(function (other) {
          var active = other === btn;
          other.classList.toggle('is-active', active);
          other.setAttribute('aria-pressed', String(active));
        });
        var shown = 0;
        cards.forEach(function (card) {
          var tags = (card.getAttribute('data-tags') || '').split(/\s+/);
          var match = filter === 'all' || tags.indexOf(filter) !== -1;
          card.hidden = !match;
          if (match) shown++;
        });
        if (empty) empty.hidden = shown !== 0;
      });
    });
  }

  /* ── Copy BibTeX ───────────────────────────────────────────────────────── */
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy');
        resolve();
      } catch (e) {
        reject(e);
      } finally {
        document.body.removeChild(area);
      }
    });
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-copy-bibtex]');
    if (!btn) return;
    var body = btn.closest('.bibtex-body');
    var code = body && body.querySelector('pre code');
    if (!code) return;
    copyText(code.textContent).then(function () {
      var label = btn.querySelector('span');
      var original = label ? label.textContent : '';
      btn.classList.add('is-copied');
      if (label) label.textContent = 'Copied';
      window.setTimeout(function () {
        btn.classList.remove('is-copied');
        if (label) label.textContent = original;
      }, 1600);
    }).catch(function () {});
  });
})();
