/**
 * 学习计划页：从 plan.json 拉取顺序，展示进度与笔记（localStorage）
 */
(function () {
  var LEARNED_KEY = 'dl-learned';
  var NOTES_PREFIX = 'dl-notes-';

  var progressEl = document.getElementById('planProgress');
  var listEl = document.getElementById('planList');
  if (!listEl) return;

  function getLearned() {
    try {
      var raw = localStorage.getItem(LEARNED_KEY) || '[]';
      return JSON.parse(raw);
    } catch (e) {
      return [];
    }
  }

  function getNote(modelId) {
    try {
      return localStorage.getItem(NOTES_PREFIX + modelId) || '';
    } catch (e) {
      return '';
    }
  }

  function escapeHtml(s) {
    if (!s) return '';
    var div = document.createElement('div');
    div.textContent = s;
    return div.innerHTML;
  }

  getPlan()
    .then(function (plan) {
      if (!plan || !plan.length) {
        listEl.innerHTML = '<p style="color:var(--text-muted)">暂无学习计划，请先配置 data/plan.json。</p>';
        return;
      }
      var learned = getLearned();
      var total = plan.length;
      var done = plan.filter(function (p) { return learned.indexOf(p.modelId) >= 0; }).length;
      var pct = total ? Math.round((done / total) * 100) : 0;

      if (progressEl) {
        progressEl.innerHTML =
          '<p><strong>学习进度</strong>：' + done + ' / ' + total + ' 个模型已学（' + pct + '%）</p>' +
          '<div class="progress-bar-wrap" style="height:8px;background:var(--border);border-radius:4px;overflow:hidden;margin-top:0.5rem">' +
          '<div class="progress-bar" style="height:100%;width:' + pct + '%;background:var(--accent);transition:width 0.3s"></div>' +
          '</div>';
      }

      listEl.innerHTML = plan.map(function (item) {
        var isLearned = learned.indexOf(item.modelId) >= 0;
        var note = getNote(item.modelId);
        return (
          '<div class="plan-item' + (isLearned ? ' plan-item-done' : '') + '">' +
            '<div class="plan-item-head">' +
              '<a href="model.html?id=' + encodeURIComponent(item.modelId) + '">' + escapeHtml(item.label || item.modelId) + '</a>' +
              (item.suggestedMinutes ? '<span class="plan-mins">约 ' + item.suggestedMinutes + ' 分钟</span>' : '') +
              (isLearned ? ' <span class="plan-badge">已学</span>' : '') +
            '</div>' +
            '<div class="plan-item-notes">' +
              '<label>笔记：</label>' +
              '<textarea class="plan-note-input" data-model-id="' + escapeHtml(item.modelId) + '" rows="2" placeholder="在这里记笔记...">' + escapeHtml(note) + '</textarea>' +
            '</div>' +
          '</div>'
        );
      }).join('');

      listEl.querySelectorAll('.plan-note-input').forEach(function (ta) {
        ta.addEventListener('input', function () {
          try {
            localStorage.setItem(NOTES_PREFIX + this.getAttribute('data-model-id'), this.value);
          } catch (e) {}
        });
      });
    })
    .catch(function () {
      listEl.innerHTML = '<p style="color:var(--text-muted)">加载学习计划失败</p>';
    });
})();
