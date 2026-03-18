/**
 * 全局：主题切换、当前页导航高亮、术语弹窗（阶段三接入 terms）
 */
(function () {
  const THEME_KEY = 'dl-site-theme';

  function getTheme() {
    return localStorage.getItem(THEME_KEY) || 'light';
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
    const btn = document.getElementById('themeBtn');
    if (btn) btn.textContent = theme === 'dark' ? '深色' : '浅色';
  }

  function initTheme() {
    const theme = getTheme();
    document.documentElement.setAttribute('data-theme', theme);
    const btn = document.getElementById('themeBtn');
    if (btn) {
      btn.textContent = theme === 'dark' ? '深色' : '浅色';
      btn.addEventListener('click', function () {
        const next = getTheme() === 'dark' ? 'light' : 'dark';
        setTheme(next);
      });
    }
  }

  function highlightNav() {
    const path = window.location.pathname || window.location.href;
    const name = path.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(function (a) {
      const href = (a.getAttribute('href') || '').split('?')[0];
      if (href === name || (name === '' && href === 'index.html')) {
        a.classList.add('active');
      } else {
        a.classList.remove('active');
      }
    });
  }

  window.showTermModal = function (id) {
    var list = window.termsList || [];
    var t = list.find(function (x) { return x.id === id; });
    if (!t) return;
    var modal = document.getElementById('termModal');
    if (modal) {
      var title = document.getElementById('termTitle');
      var body = document.getElementById('termBody');
      var codeWrap = document.getElementById('termCodeWrap');
      var codeEl = document.querySelector('#termCodeBlock code');
      if (title) title.textContent = t.name || '';
      if (body) body.textContent = t.explanation || '';
      if (codeWrap && codeEl) {
        if (t.codeExample) {
          codeEl.textContent = t.codeExample;
          codeWrap.style.display = 'block';
        } else {
          codeWrap.style.display = 'none';
        }
      }
      modal.style.display = 'flex';
    }
  };

  window.initTermClick = function () {
    document.querySelectorAll('.term-ref').forEach(function (el) {
      if (el._termBound) return;
      el._termBound = true;
      el.addEventListener('click', function (e) {
        e.preventDefault();
        if (window.showTermModal) window.showTermModal(el.getAttribute('data-term-id'));
      });
    });
    var modal = document.getElementById('termModal');
    if (modal) {
      var closeBtn = modal.querySelector('.modal-close');
      if (closeBtn && !closeBtn._bound) {
        closeBtn._bound = true;
        closeBtn.addEventListener('click', function () { modal.style.display = 'none'; });
      }
      if (!modal._bound) {
        modal._bound = true;
        modal.addEventListener('click', function (e) {
          if (e.target === modal) modal.style.display = 'none';
        });
      }
    }
  };

  initTheme();
  highlightNav();
})();
