/**
 * 模型库列表页：从 data/models.json 拉取并展示
 */
(function () {
  var container = document.getElementById('modelList');
  if (!container) return;

  getModels()
    .then(function (list) {
      container.innerHTML = list.map(function (m) {
        return (
          '<a href="model.html?id=' + encodeURIComponent(m.id) + '" class="card">' +
            '<h3>' + escapeHtml(m.name) + '</h3>' +
            '<p>' + escapeHtml(m.summary || '') + '</p>' +
          '</a>'
        );
      }).join('');
    })
    .catch(function (err) {
      container.innerHTML = '<p style="color:var(--text-muted)">加载失败：' + escapeHtml(err.message) + '</p>';
    });

  function escapeHtml(s) {
    if (!s) return '';
    var div = document.createElement('div');
    div.textContent = s;
    return div.innerHTML;
  }
})();
