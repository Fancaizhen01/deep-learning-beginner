/**
 * 模型详情页：代码块、逐行解读、流程图、在线编辑器
 * 新布局：顶部函数详解表 + 代码区简洁注释（可展开函数介绍）
 */
(function () {
  var params = new URLSearchParams(window.location.search);
  var id = params.get('id');
  var container = document.getElementById('modelDetail');
  if (!id || !container) {
    container.innerHTML = '<p>请从模型库选择模型。</p>';
    return;
  }

  getModel(id)
    .then(function (model) {
      return getTerms().then(function (terms) {
        window.termsList = terms || [];
        renderModel(model, window.termsList);
        if (window.initTermClick) window.initTermClick();
      });
    })
    .catch(function (err) {
      container.innerHTML = '<p>加载失败：' + escapeHtml(err.message) + ' <a href="models.html">返回模型库</a></p>';
    });

  function escapeHtml(s) {
    if (!s) return '';
    var div = document.createElement('div');
    div.textContent = s;
    return div.innerHTML;
  }

  function wrapTermsInText(text, terms) {
    if (!text || !terms || !terms.length) return escapeHtml(text || '');
    var escaped = escapeHtml(text);
    var sorted = terms.slice().sort(function (a, b) {
      return (b.name || '').length - (a.name || '').length;
    });
    sorted.forEach(function (t) {
      var name = (t.name || '').trim();
      if (!name) return;
      var safe = escapeHtml(name);
      var span = '<span class="term-ref" data-term-id="' + escapeHtml(t.id || '') + '">' + safe + '</span>';
      escaped = escaped.split(safe).join(span);
    });
    return escaped;
  }

  // 收集所有函数详解（去重）
  function collectFunctionDetails(model) {
    var details = [];
    var seen = {};
    (model.codeBlocks || []).forEach(function (block) {
      (block.lines || []).forEach(function (line) {
        [line.functionDetail, line.functionDetail2].forEach(function (fd) {
          if (fd && fd.name && !seen[fd.name]) {
            seen[fd.name] = true;
            details.push(fd);
          }
        });
      });
    });
    return details;
  }

  function renderModel(model, terms) {
    var flowchartUrl = 'images/flowcharts/' + (model.flowchart || 'placeholder.svg');
    var html = '';

    // 头部：标题 + 简介
    html += '<div class="detail-header">';
    html += '<h1 class="page-title">' + escapeHtml(model.name) + '</h1>';
    html += '<p class="page-desc page-oneliner">' + escapeHtml(model.summary || '') + '</p>';
    
    // 函数速查表（简洁版）
    if (model.functionCheatsheet && model.functionCheatsheet.length) {
      html += '<div class="function-cheatsheet">';
      html += '<h3 class="function-cheatsheet-title">本模型必学函数速查表</h3>';
      html += '<ul class="function-cheatsheet-list">';
      model.functionCheatsheet.forEach(function (item) {
        html += '<li><span class="fc-name">' + escapeHtml(item.name || '') + '</span><span class="fc-brief">' + escapeHtml(item.brief || '') + '</span></li>';
      });
      html += '</ul></div>';
    }

    // 函数详解表（可折叠）
    var allDetails = collectFunctionDetails(model);
    if (allDetails.length) {
      html += '<div class="function-detail-panel">';
      html += '<div class="function-detail-header" onclick="this.parentElement.classList.toggle(\'expanded\')">';
      html += '<h3>📖 函数详解（点击展开）</h3>';
      html += '<span class="expand-icon">▼</span>';
      html += '</div>';
      html += '<div class="function-detail-content">';
      allDetails.forEach(function (fd) {
        html += '<div class="function-detail-card">';
        html += '<div class="fd-title">' + escapeHtml(fd.name || '') + '</div>';
        html += '<div class="fd-row"><span class="fd-label">中文意思</span>' + escapeHtml(fd.meaning || '') + '</div>';
        html += '<div class="fd-row"><span class="fd-label">作用</span>' + escapeHtml(fd.role || '') + '</div>';
        html += '<div class="fd-row"><span class="fd-label">一句话理解</span>' + escapeHtml(fd.oneLine || '') + '</div>';
        html += '<div class="fd-row"><span class="fd-label">必须写吗？</span>' + escapeHtml(fd.required || '') + '</div>';
        html += '</div>';
      });
      html += '</div></div>';
    }

    html += '<div class="detail-actions">';
    html += '<button type="button" class="btn btn-secondary" id="btnMarkLearned">标记已学</button>';
    html += '<div class="detail-notes"><label>我的笔记：</label><textarea id="modelNotes" rows="2" placeholder="在这里记笔记..."></textarea></div>';
    html += '</div>';
    html += '</div>';

    // 流程图
    html += '<div class="flowchart-box">';
    html += '<p class="flowchart-label">官方流程图</p>';
    html += '<img class="flowchart-thumb" src="' + escapeHtml(flowchartUrl) + '" alt="流程图" data-flowchart="' + escapeHtml(flowchartUrl) + '" onerror="this.onerror=null;this.src=\'images/flowcharts/placeholder.svg\';this.setAttribute(\'data-flowchart\',\'images/flowcharts/placeholder.svg\');">';
    html += '</div>';

    // 代码区
    html += '<div class="code-blocks">';
    (model.codeBlocks || []).forEach(function (block, blockIdx) {
      html += '<div class="code-block" data-block-index="' + blockIdx + '">';
      html += '<h3 class="code-block-title">' + escapeHtml(block.title || '') + '</h3>';
      var codeLines = (block.code || '').split('\n');
      var lines = block.lines || [];
      
      // 代码区：简洁布局
      html += '<div class="code-with-lines">';
      codeLines.forEach(function (line, i) {
        var lineNum = i + 1;
        var lineInfo = lines[i] || {};
        var comment = (lineInfo.comment || '').trim();
        var details = [];
        if (lineInfo.functionDetail) details.push(lineInfo.functionDetail);
        if (lineInfo.functionDetail2) details.push(lineInfo.functionDetail2);
        var hasDetail = details.length > 0;
        
        html += '<div class="code-line' + (hasDetail ? ' has-function-detail' : '') + '" data-line="' + lineNum + '">';
        html += '<span class="line-num">' + lineNum + '</span>';
        html += '<pre class="line-code">' + escapeHtml(line || ' ') + '</pre>';
        
        // 简短注释
        if (comment) {
          html += '<span class="line-comment">' + wrapTermsInText(comment, terms) + '</span>';
        }
        
        // 函数介绍按钮（可展开）
        if (hasDetail) {
          html += '<button type="button" class="btn-expand-detail" onclick="this.nextElementSibling.classList.toggle(\'show\')">📖</button>';
          html += '<div class="line-function-popup">';
          details.forEach(function (fd) {
            html += '<div class="popup-function-card">';
            html += '<div class="popup-title">' + escapeHtml(fd.name || '') + '</div>';
            html += '<div class="popup-row"><span>中文：</span>' + escapeHtml(fd.meaning || '') + '</div>';
            html += '<div class="popup-row"><span>作用：</span>' + escapeHtml(fd.role || '') + '</div>';
            html += '<div class="popup-row"><span>理解：</span>' + escapeHtml(fd.oneLine || '') + '</div>';
            html += '<div class="popup-row"><span>必须：</span>' + escapeHtml(fd.required || '') + '</div>';
            html += '</div>';
          });
          html += '</div>';
        }
        
        html += '</div>';
      });
      html += '</div>';
      
      // 运行区
      html += '<div class="code-run-area">';
      html += '<button type="button" class="btn btn-primary btn-run">运行代码</button>';
      html += '<div class="run-result-panel"><div class="run-result-header">运行结果</div><pre class="run-output" aria-label="运行结果"></pre></div>';
      html += '</div>';
      html += '</div>';
    });
    html += '</div>';

    container.innerHTML = html;

    loadNotes(model.id);
    document.getElementById('btnMarkLearned').addEventListener('click', function () { markLearned(model.id); });
    document.getElementById('modelNotes').addEventListener('change', function () { saveNotes(model.id, this.value); });
    document.getElementById('modelNotes').addEventListener('input', function () { saveNotes(model.id, this.value); });

    // 流程图弹窗
    container.querySelectorAll('.flowchart-thumb').forEach(function (img) {
      img.addEventListener('click', function () {
        var src = this.getAttribute('data-flowchart');
        var modal = document.getElementById('flowchartModal');
        var big = document.getElementById('flowchartImg');
        if (modal && big) {
          big.src = src;
          big.alt = '流程图';
          modal.style.display = 'flex';
        }
      });
    });

    var flowchartClose = document.getElementById('flowchartClose');
    if (flowchartClose) {
      flowchartClose.addEventListener('click', function () {
        document.getElementById('flowchartModal').style.display = 'none';
      });
    }
    var flowchartModal = document.getElementById('flowchartModal');
    if (flowchartModal) {
      flowchartModal.addEventListener('click', function (e) {
        if (e.target === flowchartModal) flowchartModal.style.display = 'none';
      });
    }

    // 运行代码
    if (window.initEditorForDetail) {
      window.initEditorForDetail(container, model);
    } else {
      container.querySelectorAll('.btn-run').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var block = this.closest('.code-block');
          var out = block.querySelector('.run-output');
          out.textContent = '请启动后端后使用「运行代码」功能。';
        });
      });
    }
  }

  function loadNotes(modelId) {
    try {
      var key = 'dl-notes-' + modelId;
      var saved = localStorage.getItem(key);
      var ta = document.getElementById('modelNotes');
      if (ta && saved != null) ta.value = saved;
    } catch (e) {}
  }

  function saveNotes(modelId, text) {
    try {
      localStorage.setItem('dl-notes-' + modelId, text);
    } catch (e) {}
  }

  function markLearned(modelId) {
    try {
      var raw = localStorage.getItem('dl-learned') || '[]';
      var arr = JSON.parse(raw);
      if (arr.indexOf(modelId) === -1) arr.push(modelId);
      localStorage.setItem('dl-learned', JSON.stringify(arr));
      alert('已标记为已学');
    } catch (e) {
      alert('标记失败');
    }
  }
})();
