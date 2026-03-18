/**
 * 在线代码编辑器封装：每个代码块可编辑、一键运行、结果展示
 * 使用 Ace 编辑器（CDN），若未加载则退化为 textarea
 */
(function () {
  // file:// 协议（直接双击打开）不走任何后端逻辑，只用本地数据
  if (window.location.protocol !== 'file:') {
    // 通过服务器访问时才尝试连接后端
    setApiBase(window.location.origin);
  }

  window.initEditorForDetail = function (container, model) {
    if (!container || !model) return;
    var blocks = container.querySelectorAll('.code-block');
    var blockIndex = 0;
    blocks.forEach(function (block) {
      var codeBlocks = model.codeBlocks || [];
      var blockData = codeBlocks[blockIndex];
      blockIndex++;
      var code = blockData ? (blockData.code || '') : '';
      var runBtn = block.querySelector('.btn-run');
      var outEl = block.querySelector('.run-output');
      if (!runBtn || !outEl) return;

      var editorWrap = document.createElement('div');
      editorWrap.className = 'editor-wrap';
      editorWrap.innerHTML = '<textarea class="code-textarea" rows="12" placeholder="# 在此编辑代码后点击运行"></textarea>';
      var textarea = editorWrap.querySelector('.code-textarea');
      textarea.value = code;
      block.querySelector('.code-run-area').insertBefore(editorWrap, runBtn);

      if (window.ace && window.ace.edit) {
        try {
          var editorDiv = document.createElement('div');
          editorDiv.className = 'ace-editor-inline';
          editorDiv.style.height = '280px';
          editorWrap.innerHTML = '';
          editorWrap.appendChild(editorDiv);
          var editor = ace.edit(editorDiv);
          editor.setTheme('ace/theme/tomorrow_night');
          editor.session.setMode('ace/mode/python');
          editor.setOptions({ fontSize: '14px', showPrintMargin: false });
          editor.setValue(code, -1);
          block._editor = editor;
        } catch (e) {
          editorWrap.innerHTML = '<textarea class="code-textarea" rows="12"></textarea>';
          editorWrap.querySelector('.code-textarea').value = code;
          block._editor = null;
        }
      } else {
        block._editor = null;
      }

      runBtn.addEventListener('click', function () {
        var codeToRun = block._editor ? block._editor.getValue() : (block.querySelector('.code-textarea') && block.querySelector('.code-textarea').value) || code;
        outEl.textContent = '运行中…';
        outEl.parentElement.classList.remove('run-result-error');
        runCode(codeToRun)
          .then(function (res) {
            var panel = outEl.closest('.run-result-panel');
            if (panel) panel.classList.remove('run-result-error');
            if (res.ok) {
              var out = (res.stdout || '').trim();
              var err = (res.stderr || '').trim();
              var html = '';
              if (out) html += escapeHtmlForPre(out);
              if (err) html += (html ? '\n\n' : '') + '<span class="run-result-stderr">[标准错误]\n' + escapeHtmlForPre(err) + '</span>';
              outEl.innerHTML = html || '<span class="run-result-empty">（无输出）</span>';
            } else {
              if (panel) panel.classList.add('run-result-error');
              outEl.innerHTML = '<span class="run-result-error-text">' + escapeHtmlForPre(res.error || res.stderr || '运行出错') + '</span>';
            }
          })
          .catch(function (err) {
            outEl.closest('.run-result-panel').classList.add('run-result-error');
            outEl.innerHTML = '<span class="run-result-error-text">请求失败：' + escapeHtmlForPre(err.message || String(err)) + '</span>';
          });
      });

      function escapeHtmlForPre(s) {
        if (!s) return '';
        return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      }
    });
  };
})();
