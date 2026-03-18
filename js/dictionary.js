/**
 * 词典页：列出全部术语、搜索、点击弹窗
 */
(function () {
  var container = document.getElementById('termList');
  var searchInput = document.getElementById('dictSearch');
  if (!container) return;

  function escapeHtml(s) {
    if (!s) return '';
    var div = document.createElement('div');
    div.textContent = s;
    return div.innerHTML;
  }

  function renderTerms(list) {
    if (!list || !list.length) {
      container.innerHTML = '<p class="text-muted">暂无术语</p>';
      return;
    }
    window.termsList = list;
    container.innerHTML = list.map(function (t) {
      return (
        '<div class="dict-item term-ref" data-term-id="' + escapeHtml(t.id || '') + '">' +
          '<strong>' + escapeHtml(t.name || '') + '</strong>' +
          '<p class="dict-item-desc">' + escapeHtml((t.explanation || '').slice(0, 80)) + (t.explanation && t.explanation.length > 80 ? '…' : '') + '</p>' +
        '</div>'
      );
    }).join('');
    if (window.initTermClick) window.initTermClick();
  }

  function filterTerms(list, q) {
    if (!q || !q.trim()) return list;
    var lower = q.trim().toLowerCase();
    return list.filter(function (t) {
      return (t.name && t.name.toLowerCase().indexOf(lower) >= 0) ||
             (t.explanation && t.explanation.toLowerCase().indexOf(lower) >= 0);
    });
  }

  var allTerms = [];
  getTerms()
    .then(function (list) {
      allTerms = list || [];
      renderTerms(allTerms);
    })
    .catch(function () {
      container.innerHTML = '<p style="color:var(--text-muted)">加载失败</p>';
    });

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      renderTerms(filterTerms(allTerms, this.value));
    });
  }
})();
