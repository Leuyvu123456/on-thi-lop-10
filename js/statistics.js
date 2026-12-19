/* statistics.js - Capability Statistics & Personalized Study Roadmap */
window.App = window.App || {};

window.App.Statistics = (function () {
  function render() {
    window.App.UI.setTopbarTitle('Thống kê năng lực & Lộ trình ôn thi');
    window.App.UI.updateRightPanel(null);
    var Utils = window.App.Utils;
    var settings = window.App.Storage.getSettings();
    var examDate = window.App.Storage.getExamDate();
    var daysLeft = Utils.daysUntil(examDate);

    Promise.all([
      window.App.Storage.getProgressMap(),
      window.App.DB.getAll('attempts'),
      window.App.DB.getAll('mistakes')
    ]).then(function (results) {
      var progressMap = results[0];
      var attempts = results[1];
      var mistakes = results[2];
      var allTopics = window.App.Knowledge.getAll();

      // Priority weak & unlearned Grade 9 topics
      var weakTopics = allTopics.filter(function (t) {
        var p = progressMap[t.id];
        return p && (p.unclear || p.status === 'weak');
      });
      var unlearnedG9 = allTopics.filter(function (t) {
        var p = progressMap[t.id];
        return t.grade === 9 && (!p || p.status !== 'mastered');
      });

      var html = '<div class="card mb-4">' +
        '<h1 style="font-size:1.3rem;margin-bottom:6px;">📊 Thống kê năng lực thực tế</h1>' +
        '<div class="text-sm text-secondary">Mục tiêu điểm: <strong>' + settings.targetScore + '/10</strong> • Thời gian học mỗi ngày: <strong>' + settings.dailyMinutes + ' phút</strong> • ' +
        (daysLeft !== null ? 'Còn <strong>' + Math.max(0, daysLeft) + '</strong> ngày đến kỳ thi.' : 'Chưa đặt ngày thi (vào Cài đặt để thiết lập).') + '</div>' +
      '</div>';

      // Attempt history table
      html += '<div class="card mb-4"><div class="card-header"><div class="card-title">Lịch sử làm đề gần đây (' + attempts.length + ')</div></div>';
      if (!attempts.length) {
        html += '<div class="text-sm text-secondary">Chưa có bài kiểm tra nào được ghi nhận.</div>';
      } else {
        attempts.sort(function (a, b) { return (b.submittedAt || 0) - (a.submittedAt || 0); });
        html += '<table class="data-table"><thead><tr><th>Đề thi</th><th>Môn</th><th>Điểm /10</th><th>Ngày nộp</th></tr></thead><tbody>';
        attempts.slice(0, 15).forEach(function (a) {
          html += '<tr><td><strong>' + Utils.escapeHtml(a.title) + '</strong></td>' +
            '<td>' + Utils.escapeHtml(Utils.getSubjectInfo(a.subject).shortName) + '</td>' +
            '<td><span class="badge ' + (a.score10 >= 8 ? 'badge-success' : (a.score10 >= 5 ? 'badge-warning' : 'badge-error')) + '">' + a.score10 + '</span></td>' +
            '<td class="text-xs text-muted">' + Utils.formatShortDate(a.submittedAt) + '</td></tr>';
        });
        html += '</tbody></table>';
      }
      html += '</div>';

      // Personalized Roadmap (computed from real progress)
      html += '<div class="card"><div class="card-header"><div><div class="card-title">🗺 Lộ trình ôn thi cá nhân hóa (Ưu tiên thực tế)</div>' +
        '<div class="card-subtitle">Tự động ưu tiên chuyên đề bạn đánh dấu "Chưa hiểu" và kiến thức lớp 9 chưa hoàn thành.</div></div></div>';

      var dailyTopicPace = (daysLeft && daysLeft > 0)
        ? Math.max(1, Math.ceil((weakTopics.length + unlearnedG9.length) / daysLeft))
        : 2;

      html += '<div class="alert alert-info mb-3"><div>Khuyến nghị nhịp độ: <strong>' + dailyTopicPace + ' chuyên đề/ngày</strong> (~' + settings.dailyMinutes + ' phút/ngày). Hệ thống không tự đánh dấu hoàn thành khi bạn chưa học.</div></div>';

      if (weakTopics.length) {
        html += '<h3 style="font-size:0.92rem;color:var(--color-error);margin-bottom:8px;">Ưu tiên 1 — Chuyên đề yếu / chưa hiểu (' + weakTopics.length + ')</h3><div class="flex flex-wrap gap-2 mb-4">';
        weakTopics.slice(0, 16).forEach(function (t) {
          html += '<button class="btn btn-sm btn-danger" data-rm-subj="' + t.subject + '" data-rm-id="' + t.id + '">' + Utils.escapeHtml(t.name) + ' (L' + t.grade + ')</button>';
        });
        html += '</div>';
      }

      html += '<h3 style="font-size:0.92rem;color:var(--color-primary);margin-bottom:8px;">Ưu tiên 2 — Trọng tâm lớp 9 chưa hoàn thành (' + unlearnedG9.length + ')</h3><div class="flex flex-wrap gap-2">';
      unlearnedG9.slice(0, 20).forEach(function (t) {
        html += '<button class="btn btn-sm btn-secondary" data-rm-subj="' + t.subject + '" data-rm-id="' + t.id + '">' + Utils.escapeHtml(Utils.getSubjectInfo(t.subject).shortName) + ': ' + Utils.escapeHtml(t.name) + '</button>';
      });
      html += '</div></div>';

      window.App.UI.renderMain(html);

      var rBtns = document.querySelectorAll('[data-rm-id]');
      for (var i = 0; i < rBtns.length; i++) {
        rBtns[i].addEventListener('click', function () {
          window.App.Router.navigate('#' + this.getAttribute('data-rm-subj') + '/topic/' + this.getAttribute('data-rm-id'));
        });
      }
    });
  }

  return { render: render };
})();
