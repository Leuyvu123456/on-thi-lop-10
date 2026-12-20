/* dashboard.js - TailAdmin-inspired Dark SaaS Control Center (100% REAL data, zero fake stats) */
window.App = window.App || {};

window.App.Dashboard = (function () {
  function buildBarChartSvg(items, maxVal) {
    if (!items.length) return '<div class="empty-state-desc">Chưa có dữ liệu thực tế.</div>';
    var w = 360;
    var h = 150;
    var barW = Math.max(24, Math.floor((w - 40) / items.length) - 16);
    var gap = 16;
    var startX = 24;
    var svg = '<svg class="chart-svg" viewBox="0 0 ' + w + ' ' + (h + 32) + '">';

    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var ratio = maxVal > 0 ? Math.min(1, it.value / maxVal) : 0;
      var bh = Math.round(ratio * (h - 24));
      var x = startX + i * (barW + gap);
      var y = h - bh;
      svg += '<rect x="' + x + '" y="' + y + '" width="' + barW + '" height="' + bh + '" rx="6" fill="' + it.color + '" opacity="0.9"></rect>';
      svg += '<text x="' + (x + barW / 2) + '" y="' + (y - 6) + '" text-anchor="middle" fill="var(--text-primary)" font-size="11" font-weight="600">' + it.display + '</text>';
      svg += '<text x="' + (x + barW / 2) + '" y="' + (h + 16) + '" text-anchor="middle" fill="var(--text-secondary)" font-size="11">' + window.App.Utils.escapeHtml(it.label) + '</text>';
    }
    svg += '</svg>';
    return svg;
  }

  function render() {
    window.App.UI.setTopbarTitle('Dashboard – Trung tâm điều hành học tập');
    window.App.UI.updateRightPanel(null);

    var Utils = window.App.Utils;
    var settings = window.App.Storage.getSettings();
    var examDate = window.App.Storage.getExamDate();
    var daysLeft = Utils.daysUntil(examDate);

    Promise.all([
      window.App.Storage.getProgressMap(),
      window.App.DB.getAll('attempts'),
      window.App.DB.getAll('mistakes'),
      window.App.DB.getAll('flashcards'),
      window.App.DB.getAll('libraryDocs')
    ]).then(function (results) {
      var progressMap = results[0];
      var attempts = results[1];
      var mistakes = results[2];
      var flashcards = results[3];
      var libraryDocs = results[4] || [];

      var subjects = window.App.Config.SUBJECTS;
      var allTopics = window.App.Knowledge.getAll();

      // Most recently visited topic
      var latestTopic = null;
      var latestTs = 0;
      var weakTopics = [];
      for (var k in progressMap) {
        if (!progressMap[k]) continue;
        if (progressMap[k].lastVisited > latestTs) {
          latestTs = progressMap[k].lastVisited;
          latestTopic = window.App.Knowledge.getById(k);
        }
        if (progressMap[k].unclear || progressMap[k].status === 'weak') {
          var wt = window.App.Knowledge.getById(k);
          if (wt) weakTopics.push(wt);
        }
      }

      var openMistakes = mistakes.filter(function (m) { return !m.resolved; }).length;
      var dueCards = flashcards.filter(function (c) { return !c.nextReview || c.nextReview <= Date.now(); }).length;
      var totalLearned = 0;
      for (var p in progressMap) {
        if (progressMap[p] && progressMap[p].status === 'mastered') totalLearned++;
      }
      var avgScoreAll = attempts.length
        ? (attempts.reduce(function (acc, a) { return acc + (Number(a.score10) || 0); }, 0) / attempts.length)
        : null;

      // TailAdmin SaaS Hero Banner
      var countdownHtml = '';
      if (daysLeft === null) {
        countdownHtml = '<div class="countdown-box">' +
          '<div><div class="countdown-label">Ngày thi tuyển sinh lớp 10</div><div class="text-sm" style="font-weight:600;">Chưa cài đặt</div></div>' +
          '<button class="btn btn-sm btn-primary" id="dashSetExamDateBtn">Cài ngày thi</button>' +
        '</div>';
      } else {
        countdownHtml = '<div class="countdown-box">' +
          '<div class="countdown-number">' + (daysLeft >= 0 ? daysLeft : 0) + '</div>' +
          '<div><div class="countdown-label">' + (daysLeft >= 0 ? 'ngày còn lại đến kỳ thi' : 'kỳ thi đã qua') + '</div>' +
          '<div class="text-xs text-muted">' + Utils.formatShortDate(examDate) + '</div></div>' +
          '<button class="btn btn-sm btn-secondary" id="dashSetExamDateBtn">Đổi</button>' +
        '</div>';
      }

      var html = '<div class="hero-banner">' +
        '<div class="hero-greeting">' +
          '<h1>Chào mừng trở lại, ' + Utils.escapeHtml(settings.studentName || 'bạn') + '</h1>' +
          '<div class="hero-date">Mục tiêu hôm nay: Tiến gần hơn đến kỳ thi tuyển sinh lớp 10. · ' + Utils.formatDateVi() + '</div>' +
          '<div class="flex flex-wrap gap-2 mt-3">' +
            (latestTopic
              ? '<button class="btn btn-primary btn-sm" id="dashContinueBtn">Tiếp tục: ' + Utils.escapeHtml(latestTopic.name) + ' →</button>'
              : '<button class="btn btn-primary btn-sm" id="dashStartToanBtn">Bắt đầu học Toán 9 →</button>') +
            '<button class="btn btn-secondary btn-sm" id="dashGoPracticeBtn">✨ Luyện đề AI</button>' +
            '<button class="btn btn-secondary btn-sm" id="dashGoLibraryBtn">📁 Thư viện tài liệu</button>' +
          '</div>' +
        '</div>' +
        countdownHtml +
      '</div>';

      // 6 Real KPI Cards (TailAdmin Grid)
      html += '<div class="kpi-grid-6 mb-4">' +
        '<div class="kpi-box"><div class="kpi-label">Chuyên đề hoàn thành</div><div class="kpi-value">' + totalLearned + '/' + allTopics.length + '</div><div class="kpi-sub">GDPT 2018 (Lớp 6–9)</div></div>' +
        '<div class="kpi-box"><div class="kpi-label">Lượt làm đề</div><div class="kpi-value">' + attempts.length + '</div><div class="kpi-sub">Đã lưu cục bộ</div></div>' +
        '<div class="kpi-box"><div class="kpi-label">Điểm trung bình</div><div class="kpi-value">' + (avgScoreAll !== null ? avgScoreAll.toFixed(1) : '—') + '</div><div class="kpi-sub">' + (attempts.length ? 'Thang điểm 10' : 'Chưa có bài nộp') + '</div></div>' +
        '<div class="kpi-box"><div class="kpi-label">Flashcard đến hạn</div><div class="kpi-value">' + dueCards + '</div><div class="kpi-sub">' + flashcards.length + ' thẻ trong bộ</div></div>' +
        '<div class="kpi-box"><div class="kpi-label">Lỗi chưa khắc phục</div><div class="kpi-value">' + openMistakes + '</div><div class="kpi-sub">Sổ tay lỗi sai</div></div>' +
        '<div class="kpi-box"><div class="kpi-label">Tài liệu AI Library</div><div class="kpi-value">' + libraryDocs.length + '</div><div class="kpi-sub">Sẵn sàng trích xuất RAG</div></div>' +
      '</div>';

      // 4 Subject Cards (Real stats)
      html += '<div class="grid grid-4 mb-4">';
      var subjScoreBars = [];
      for (var s = 0; s < subjects.length; s++) {
        var subj = subjects[s];
        var sTopics = window.App.Knowledge.getBySubject(subj.id);
        var sLearned = 0;
        for (var i = 0; i < sTopics.length; i++) {
          if (progressMap[sTopics[i].id] && progressMap[sTopics[i].id].status === 'mastered') sLearned++;
        }
        var sPct = sTopics.length ? Math.round((sLearned / sTopics.length) * 100) : 0;
        var sAttempts = attempts.filter(function (a) { return a.subject === subj.id; });
        var avg = sAttempts.length
          ? (sAttempts.reduce(function (acc, a) { return acc + (Number(a.score10) || 0); }, 0) / sAttempts.length)
          : null;
        var sMistakes = mistakes.filter(function (m) { return m.subject === subj.id && !m.resolved; }).length;

        subjScoreBars.push({
          label: subj.shortName,
          value: avg !== null ? avg : 0,
          display: avg !== null ? avg.toFixed(1) : '—',
          color: subj.color
        });

        html += '<div class="subject-card" data-open-subj="' + subj.id + '">' +
          '<div class="subject-card-top">' +
            '<div class="flex items-center gap-2"><span class="subject-dot" style="background:' + subj.color + ';"></span><strong>' + Utils.escapeHtml(subj.name) + '</strong></div>' +
            '<span class="badge badge-muted">' + sPct + '%</span>' +
          '</div>' +
          '<div class="progress-bar"><div class="progress-fill" style="width:' + sPct + '%;background:' + subj.color + ';"></div></div>' +
          '<div class="subject-stats-row"><span>Đã học</span><strong>' + sLearned + '/' + sTopics.length + '</strong></div>' +
          '<div class="subject-stats-row"><span>Chưa học</span><strong>' + (sTopics.length - sLearned) + '</strong></div>' +
          '<div class="subject-stats-row"><span>Điểm TB</span><strong>' + (avg !== null ? avg.toFixed(2) + '/10' : 'Chưa có bài') + '</strong></div>' +
          '<div class="subject-stats-row"><span>Lỗi chưa sửa</span><strong>' + sMistakes + '</strong></div>' +
        '</div>';
      }
      html += '</div>';

      // AI Suggestion / Weak Topics Strip
      html += '<div class="card mb-4">' +
        '<div class="card-header"><div><div class="card-title">Gợi ý học tập từ dữ liệu thực tế</div>' +
        '<div class="card-subtitle">Tổng hợp tự động từ các chuyên đề yếu, lỗi sai chưa sửa và tài liệu đã tải lên.</div></div>' +
        '<button class="btn btn-sm btn-primary" id="dashAskAiBtn">🤖 Hỏi AI Tutor</button></div>' +
        '<div class="grid grid-3">' +
          '<div class="panel-soft">' +
            '<div class="text-xs text-muted mb-1">CHUYÊN ĐỀ CẦN ÔN LẠI</div>' +
            (weakTopics.length
              ? '<div class="flex flex-wrap gap-1">' + weakTopics.slice(0, 4).map(function (t) {
                  return '<button class="badge badge-warning" style="cursor:pointer;" data-map-subj="' + t.subject + '" data-map-topic="' + t.id + '">' + Utils.escapeHtml(t.name) + '</button>';
                }).join('') + '</div>'
              : '<div class="text-sm text-secondary">Chưa đánh dấu chuyên đề yếu nào.</div>') +
          '</div>' +
          '<div class="panel-soft">' +
            '<div class="text-xs text-muted mb-1">FLASHCARD NGẮT QUÃNG</div>' +
            '<div class="text-sm">' + (dueCards > 0 ? 'Có <strong>' + dueCards + '</strong> thẻ cần ôn hôm nay.' : 'Không có thẻ đến hạn — sẵn sàng thêm thẻ mới.') + '</div>' +
          '</div>' +
          '<div class="panel-soft">' +
            '<div class="text-xs text-muted mb-1">NGUỒN TÀI LIỆU RAG</div>' +
            '<div class="text-sm">' + (libraryDocs.length > 0 ? 'Đã lưu <strong>' + libraryDocs.length + '</strong> tài liệu trong Knowledge Library.' : 'Tải đề thi các năm hoặc PDF/TXT để tạo đề chuẩn sát hơn.') + '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

      // Real Charts Row
      var gradeItems = [6, 7, 8, 9].map(function (g) {
        var gTopics = allTopics.filter(function (t) { return t.grade === g; });
        var gDone = gTopics.filter(function (t) { return progressMap[t.id] && progressMap[t.id].status === 'mastered'; }).length;
        var gPct = gTopics.length ? Math.round((gDone / gTopics.length) * 100) : 0;
        return { label: 'Lớp ' + g, value: gPct, display: gPct + '%', color: g === 9 ? '#8B5CF6' : '#465FFF' };
      });

      html += '<div class="grid grid-2 mb-4">' +
        '<div class="card">' +
          '<div class="card-header"><div><div class="card-title">So sánh điểm trung bình 4 môn</div><div class="card-subtitle">Chỉ tính từ các đề đã nộp thực tế</div></div></div>' +
          '<div class="chart-wrap">' + (attempts.length ? buildBarChartSvg(subjScoreBars, 10) : '<div class="empty-state" style="padding:22px 0;"><div class="text-sm text-secondary">Chưa có bài luyện đề nào được nộp. Hãy vào Luyện đề AI hoặc Đấu trường tốc độ để tạo dữ liệu thực.</div></div>') + '</div>' +
        '</div>' +
        '<div class="card">' +
          '<div class="card-header"><div><div class="card-title">Tỷ lệ hoàn thành theo khối lớp</div><div class="card-subtitle">Tính trực tiếp từ đánh dấu đã học</div></div></div>' +
          '<div class="chart-wrap">' + buildBarChartSvg(gradeItems, 100) + '</div>' +
        '</div>' +
      '</div>';

      // Knowledge Mastery Map
      html += '<div class="card">' +
        '<div class="card-header flex-wrap">' +
          '<div><div class="card-title">Bản đồ kiến thức (Knowledge Mastery Map 6–9)</div><div class="card-subtitle">Nhấn vào từng ô để mở ngay chuyên đề tương ứng</div></div>' +
          '<div class="mastery-legend">' +
            '<span class="legend-item"><span class="legend-swatch" style="background:var(--map-unlearned);"></span>Chưa học</span>' +
            '<span class="legend-item"><span class="legend-swatch" style="background:var(--map-learning);"></span>Đang học</span>' +
            '<span class="legend-item"><span class="legend-swatch" style="background:var(--map-mastered);"></span>Hoàn thành</span>' +
            '<span class="legend-item"><span class="legend-swatch" style="background:var(--map-review);"></span>Cần ôn lại</span>' +
            '<span class="legend-item"><span class="legend-swatch" style="background:var(--map-weak);"></span>Yếu</span>' +
          '</div>' +
        '</div>';

      for (var m = 0; m < subjects.length; m++) {
        var ms = subjects[m];
        var mList = window.App.Knowledge.getBySubject(ms.id);
        html += '<div class="mastery-subject-row">' +
          '<div class="flex items-center justify-between text-sm"><strong>' + ms.icon + ' ' + Utils.escapeHtml(ms.name) + '</strong><span class="text-xs text-muted">' + mList.length + ' chuyên đề</span></div>' +
          '<div class="mastery-grid">';
        for (var j = 0; j < mList.length; j++) {
          var t = mList[j];
          var pr = progressMap[t.id];
          var st = (pr && pr.status) ? pr.status : 'unlearned';
          if (pr && pr.unclear) st = 'weak';
          html += '<button class="mastery-cell status-' + st + '" title="' + Utils.escapeHtml(t.name + ' (Lớp ' + t.grade + ' - ' + t.category + ')') + '" data-map-subj="' + t.subject + '" data-map-topic="' + t.id + '"></button>';
        }
        html += '</div></div>';
      }
      html += '</div>';

      window.App.UI.renderMain(html);

      var setDateBtn = document.getElementById('dashSetExamDateBtn');
      if (setDateBtn) setDateBtn.addEventListener('click', function () { window.App.Router.navigate('#settings'); });
      var contBtn = document.getElementById('dashContinueBtn');
      if (contBtn && latestTopic) {
        contBtn.addEventListener('click', function () {
          window.App.Router.navigate('#' + latestTopic.subject + '/topic/' + latestTopic.id);
        });
      }
      var startToanBtn = document.getElementById('dashStartToanBtn');
      if (startToanBtn) startToanBtn.addEventListener('click', function () { window.App.Router.navigate('#toan/grade/9'); });
      var goPracticeBtn = document.getElementById('dashGoPracticeBtn');
      if (goPracticeBtn) goPracticeBtn.addEventListener('click', function () { window.App.Router.navigate('#practice'); });
      var goLibBtn = document.getElementById('dashGoLibraryBtn');
      if (goLibBtn) goLibBtn.addEventListener('click', function () { window.App.Router.navigate('#library'); });
      var askAiBtn = document.getElementById('dashAskAiBtn');
      if (askAiBtn) askAiBtn.addEventListener('click', function () { window.App.Router.navigate('#ai-assistant'); });

      var subjCards = document.querySelectorAll('[data-open-subj]');
      for (var c = 0; c < subjCards.length; c++) {
        subjCards[c].addEventListener('click', function () {
          window.App.Router.navigate('#' + this.getAttribute('data-open-subj'));
        });
      }

      var cells = document.querySelectorAll('[data-map-topic]');
      for (var z = 0; z < cells.length; z++) {
        cells[z].addEventListener('click', function () {
          window.App.Router.navigate('#' + this.getAttribute('data-map-subj') + '/topic/' + this.getAttribute('data-map-topic'));
        });
      }
    });
  }

  return { render: render };
})();
