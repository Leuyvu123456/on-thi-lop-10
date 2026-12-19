/* mistake-book.js - Smart Mistake Book & AI pattern analysis */
window.App = window.App || {};

window.App.MistakeBook = (function () {
  function render() {
    window.App.UI.setTopbarTitle('Sổ tay lỗi sai thông minh');
    window.App.UI.updateRightPanel(null);
    var Utils = window.App.Utils;

    window.App.DB.getAll('mistakes').then(function (mistakes) {
      mistakes.sort(function (a, b) { return (b.date || 0) - (a.date || 0); });
      var openList = mistakes.filter(function (m) { return !m.resolved; });

      var html = '<div class="card mb-4">' +
        '<div class="flex items-center justify-between flex-wrap gap-3">' +
          '<div><h1 style="font-size:1.3rem;">📕 Sổ tay lỗi sai thông minh</h1>' +
          '<div class="text-sm text-secondary">Tổng lỗi ghi nhận: <strong>' + mistakes.length + '</strong> • Chưa khắc phục: <strong style="color:var(--color-error);">' + openList.length + '</strong></div></div>' +
          '<button class="btn btn-primary btn-sm" id="aiAnalyzeMistakesBtn" ' + (openList.length ? '' : 'disabled') + '>✨ AI phân tích lỗi lặp lại</button>' +
        '</div>' +
        '<div id="mistakeAiBox" class="mt-3"></div>' +
      '</div>';

      if (!mistakes.length) {
        html += '<div class="card empty-state">' +
          '<div class="empty-state-icon">✅</div>' +
          '<div class="empty-state-title">Chưa có lỗi sai nào được ghi nhận</div>' +
          '<p class="empty-state-desc">Mọi câu trả lời sai trong Phòng luyện đề sẽ tự động lưu tại đây để bạn theo dõi và khắc phục triệt để.</p>' +
        '</div>';
      } else {
        html += '<div class="card"><table class="data-table"><thead><tr><th>Môn / Chuyên đề</th><th>Câu hỏi & Sai sót</th><th>Nguyên nhân</th><th>Trạng thái</th></tr></thead><tbody>';
        for (var i = 0; i < mistakes.length; i++) {
          var m = mistakes[i];
          var s = Utils.getSubjectInfo(m.subject);
          html += '<tr>' +
            '<td><strong>' + Utils.escapeHtml(s.shortName) + ' · L' + m.grade + '</strong><div class="text-xs text-secondary">' + Utils.escapeHtml(m.topicName) + '</div></td>' +
            '<td><div>' + Utils.escapeHtml((m.question || '').slice(0, 120)) + '</div><div class="text-xs mt-2"><span style="color:var(--color-error);">Sai: ' + Utils.escapeHtml(m.userAnswer) + '</span> → <span style="color:var(--color-success);">Đúng: ' + Utils.escapeHtml(m.correctAnswer) + '</span></div></td>' +
            '<td><span class="badge badge-muted">' + Utils.escapeHtml(m.cause || 'Chưa phân loại') + '</span></td>' +
            '<td><button class="btn btn-sm ' + (m.resolved ? 'btn-success' : 'btn-secondary') + '" data-toggle-mistake="' + m.id + '">' + (m.resolved ? '✓ Đã sửa' : 'Đánh dấu đã sửa') + '</button></td>' +
          '</tr>';
        }
        html += '</tbody></table></div>';
      }

      window.App.UI.renderMain(html);

      var btns = document.querySelectorAll('[data-toggle-mistake]');
      for (var b = 0; b < btns.length; b++) {
        btns[b].addEventListener('click', function () {
          var id = this.getAttribute('data-toggle-mistake');
          window.App.DB.get('mistakes', id).then(function (rec) {
            if (!rec) return;
            rec.resolved = !rec.resolved;
            window.App.DB.put('mistakes', rec).then(render);
          });
        });
      }

      var aiBtn = document.getElementById('aiAnalyzeMistakesBtn');
      if (aiBtn) {
        aiBtn.addEventListener('click', function () {
          var box = document.getElementById('mistakeAiBox');
          box.innerHTML = '<div class="alert alert-info"><span class="spinner"></span><div>Đang phân tích xu hướng lỗi sai với Gemini...</div></div>';
          window.App.Gemini.generateText(window.App.AIPrompts.buildMistakePatternAnalysis(openList), { maxOutputTokens: 1500 })
            .then(function (reply) {
              box.innerHTML = '<div class="ai-response-box"><div class="ai-response-content">' + Utils.renderMarkdown(reply) + '</div></div>';
            })
            .catch(function (err) {
              box.innerHTML = '<div class="alert alert-error">' + Utils.escapeHtml(err.message) + '</div>';
            });
        });
      }
    });
  }

  return { render: render };
})();
