/* dashboard.js - Mobile-first, Accessible Control Center (v3.3 - 100% REAL data, zero fake stats) */
window.App = window.App || {};

window.App.Dashboard = (function () {
  function helpTip(text, label) {
    var Utils = window.App.Utils;
    return '<button type="button" class="help-tip" data-tip="' + Utils.escapeHtml(text) + '" aria-label="' + Utils.escapeHtml(label || text) + '">?</button>';
  }

  function buildBarChartSvg(items, maxVal, chartTitle) {
    if (!items.length) return '<div class="empty-state-desc">Chưa có dữ liệu thực tế.</div>';
    var Utils = window.App.Utils;
    var w = 360;
    var h = 150;
    var barW = Math.max(24, Math.floor((w - 40) / items.length) - 16);
    var gap = 16;
    var startX = 24;
    var summary = items.map(function (it) { return it.label + ': ' + it.display; }).join(', ');
    var ariaLabel = (chartTitle ? chartTitle + '. ' : '') + summary;
    var svg = '<svg class="chart-svg" role="img" aria-label="' + Utils.escapeHtml(ariaLabel) + '" viewBox="0 0 ' + w + ' ' + (h + 32) + '">';

    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var ratio = maxVal > 0 ? Math.min(1, it.value / maxVal) : 0;
      var bh = Math.round(ratio * (h - 24));
      var x = startX + i * (barW + gap);
      var y = h - bh;
      svg += '<rect x="' + x + '" y="' + y + '" width="' + barW + '" height="' + bh + '" rx="6" fill="' + it.color + '" opacity="0.9"></rect>';
      svg += '<text x="' + (x + barW / 2) + '" y="' + (y - 6) + '" text-anchor="middle" fill="var(--text-primary)" font-size="11" font-weight="600">' + Utils.escapeHtml(String(it.display)) + '</text>';
      svg += '<text x="' + (x + barW / 2) + '" y="' + (h + 16) + '" text-anchor="middle" fill="var(--text-secondary)" font-size="11">' + Utils.escapeHtml(it.label) + '</text>';
    }
    svg += '</svg>';
    return svg;
  }

  function render() {
    window.App.UI.setTopbarTitle('Dashboard – Trung tâm học tập');
    window.App.UI.updateRightPanel(null);

    var Utils = window.App.Utils;
    var settings = window.App.Storage.getSettings();
    var examDate = window.App.Storage.getExamDate();
    var daysLeft = Utils.daysUntil(examDate);
    var isDesktop = typeof window !== 'undefined' && window.innerWidth >= 820;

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

      // Most recently visited topic & weak topics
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

      // 1. Hero Banner (focused, clear primary CTA)
      var countdownHtml = '';
      if (daysLeft === null) {
        countdownHtml = '<div class="countdown-box">' +
          '<div><div class="countdown-label">Ngày thi lớp 10</div><div class="text-sm" style="font-weight:600;">Chưa cài đặt</div></div>' +
          '<button type="button" class="btn btn-sm btn-primary" id="dashSetExamDateBtn">Cài ngày thi</button>' +
        '</div>';
      } else {
        countdownHtml = '<div class="countdown-box">' +
          '<div class="countdown-number">' + (daysLeft >= 0 ? daysLeft : 0) + '</div>' +
          '<div><div class="countdown-label">' + (daysLeft >= 0 ? 'ngày còn lại' : 'kỳ thi đã qua') + '</div>' +
          '<div class="text-xs text-muted">' + Utils.formatShortDate(examDate) + '</div></div>' +
          '<button type="button" class="btn btn-sm btn-secondary" id="dashSetExamDateBtn" aria-label="Đổi ngày thi lớp 10">Đổi</button>' +
        '</div>';
      }

      var html = '<div class="hero-banner">' +
        '<div class="hero-greeting">' +
          '<h1>Chào mừng trở lại, ' + Utils.escapeHtml(settings.studentName || 'bạn') + '</h1>' +
          '<div class="hero-date">' + Utils.formatDateVi() + '</div>' +
          '<div class="flex flex-wrap items-center gap-2 mt-3">' +
            (latestTopic
              ? '<button type="button" class="btn btn-primary btn-sm" id="dashContinueBtn">Tiếp tục: ' + Utils.escapeHtml(latestTopic.name) + ' →</button>'
              : '<button type="button" class="btn btn-primary btn-sm" id="dashStartToanBtn">Bắt đầu học Toán 9 →</button>') +
            '<span class="inline-flex items-center">' +
              '<button type="button" class="btn btn-secondary btn-sm" id="dashGoPracticeBtn">✨ Luyện đề AI</button>' +
              helpTip('Tự động tạo đề luyện tập theo GDPT 2018 và chấm điểm ngay.', 'Giải thích Luyện đề AI') +
            '</span>' +
          '</div>' +
        '</div>' +
        countdownHtml +
      '</div>';

      // 2. Primary 3 KPIs (reduced cognitive load)
      html += '<div class="kpi-grid-primary" role="region" aria-label="Chỉ số học tập chính">' +
        '<div class="kpi-box"><div class="kpi-label">Chuyên đề hoàn thành</div><div class="kpi-value">' + totalLearned + '/' + allTopics.length + '</div><div class="kpi-sub">Lớp 6–9 (GDPT 2018)</div></div>' +
        '<div class="kpi-box"><div class="kpi-label">Flashcard đến hạn</div><div class="kpi-value">' + dueCards + '</div><div class="kpi-sub">' + flashcards.length + ' thẻ trong bộ</div></div>' +
        '<div class="kpi-box"><div class="kpi-label">Lỗi chưa khắc phục</div><div class="kpi-value">' + openMistakes + '</div><div class="kpi-sub">Trong sổ tay lỗi sai</div></div>' +
      '</div>';

      // 3. Actionable Suggestion Cards (explicit CTA inside EVERY card + tooltips)
      html += '<div class="card mb-4">' +
        '<div class="card-header"><div><div class="card-title">Hôm nay nên làm gì?</div>' +
        '<div class="card-subtitle">Gợi ý trực tiếp từ tiến độ học và dữ liệu của bạn.</div></div>' +
        '<button type="button" class="btn btn-sm btn-secondary" id="dashAskAiBtn">🤖 Hỏi AI Tutor</button></div>' +
        '<div class="grid grid-3">' +
          '<div class="panel-soft suggestion-card">' +
            '<div>' +
              '<div class="text-xs text-muted mb-1">CHUYÊN ĐỀ CẦN ÔN LẠI</div>' +
              (weakTopics.length
                ? '<div class="flex flex-wrap gap-1 mb-2">' + weakTopics.slice(0, 3).map(function (t) {
                    return '<button type="button" class="badge badge-warning" style="cursor:pointer;" data-map-subj="' + t.subject + '" data-map-topic="' + t.id + '">' + Utils.escapeHtml(t.name) + '</button>';
                  }).join('') + '</div>'
                : '<div class="text-sm text-secondary mb-2">Chưa có chuyên đề yếu — hãy bắt đầu ôn Toán 9 trọng tâm.</div>') +
            '</div>' +
            '<button type="button" class="btn btn-sm btn-primary suggestion-cta" id="dashCtaReviewBtn">' + (weakTopics.length ? 'Bắt đầu ôn tập ngay →' : 'Mở Toán 9 ngay →') + '</button>' +
          '</div>' +

          '<div class="panel-soft suggestion-card">' +
            '<div>' +
              '<div class="text-xs text-muted mb-1">FLASHCARD NGẮT QUÃNG' +
                helpTip('Lặp lại ngắt quãng (SRS): tự động nhắc ôn thẻ đúng lúc bạn sắp quên để nhớ lâu hơn.', 'Giải thích Flashcard ngắt quãng') +
              '</div>' +
              '<div class="text-sm mb-2">' + (dueCards > 0 ? 'Có <strong>' + dueCards + '</strong> thẻ cần ôn hôm nay.' : 'Chưa có thẻ đến hạn — sẵn sàng tạo thẻ ôn nhanh.') + '</div>' +
            '</div>' +
            '<button type="button" class="btn btn-sm btn-secondary suggestion-cta" id="dashCtaFlashcardBtn">Ôn flashcard ngay →</button>' +
          '</div>' +

          '<div class="panel-soft suggestion-card">' +
            '<div>' +
              '<div class="text-xs text-muted mb-1">NGUỒN TÀI LIỆU RAG' +
                helpTip('RAG: AI tìm ý chính từ đề thi/tài liệu PDF, TXT bạn tải lên để tạo câu hỏi sát thực tế hơn.', 'Giải thích RAG') +
              '</div>' +
              '<div class="text-sm mb-2">' + (libraryDocs.length > 0 ? 'Đã có <strong>' + libraryDocs.length + '</strong> tài liệu sẵn sàng trích xuất.' : 'Tải đề thi cũ hoặc PDF/TXT để AI bám sát đề trường bạn.') + '</div>' +
            '</div>' +
            '<button type="button" class="btn btn-sm btn-secondary suggestion-cta" id="dashCtaLibraryBtn">Mở thư viện tài liệu →</button>' +
          '</div>' +
        '</div>' +
      '</div>';

      // 4. Subject Summary Cards (keyboard accessible)
      html += '<div class="grid grid-4 mb-4" role="region" aria-label="Tiến độ 4 môn học">';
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

        html += '<div class="subject-card" role="button" tabindex="0" aria-label="Mở môn ' + Utils.escapeHtml(subj.name) + ', đã học ' + sLearned + ' trên ' + sTopics.length + ' chuyên đề (' + sPct + '%)" data-open-subj="' + subj.id + '">' +
          '<div class="subject-card-top">' +
            '<div class="flex items-center gap-2"><span class="subject-dot" aria-hidden="true" style="background:' + subj.color + ';"></span><strong>' + Utils.escapeHtml(subj.name) + '</strong></div>' +
            '<span class="badge badge-muted">' + sPct + '%</span>' +
          '</div>' +
          '<div class="progress-bar" role="progressbar" aria-valuenow="' + sPct + '" aria-valuemin="0" aria-valuemax="100" aria-label="Tiến độ ' + Utils.escapeHtml(subj.name) + '"><div class="progress-fill" style="width:' + sPct + '%;background:' + subj.color + ';"></div></div>' +
          '<div class="subject-stats-row"><span>Đã học</span><strong>' + sLearned + '/' + sTopics.length + '</strong></div>' +
          '<div class="subject-stats-row"><span>Điểm TB</span><strong>' + (avg !== null ? avg.toFixed(1) + '/10' : 'Chưa có') + '</strong></div>' +
          '<div class="subject-stats-row"><span>Lỗi chưa sửa</span><strong>' + sMistakes + '</strong></div>' +
        '</div>';
      }
      html += '</div>';

      // 5. Progressive Disclosure: Secondary KPIs & Charts
      var gradeItems = [6, 7, 8, 9].map(function (g) {
        var gTopics = allTopics.filter(function (t) { return t.grade === g; });
        var gDone = gTopics.filter(function (t) { return progressMap[t.id] && progressMap[t.id].status === 'mastered'; }).length;
        var gPct = gTopics.length ? Math.round((gDone / gTopics.length) * 100) : 0;
        return { label: 'Lớp ' + g, value: gPct, display: gPct + '%', color: g === 9 ? '#8B5CF6' : '#465FFF' };
      });

      html += '<details class="dash-disclosure"' + (isDesktop ? ' open' : '') + '>' +
        '<summary>Xem thêm chỉ số &amp; biểu đồ phân tích</summary>' +
        '<div class="dash-disclosure-body">' +
          '<div class="kpi-grid-secondary mb-4">' +
            '<div class="kpi-box"><div class="kpi-label">Lượt làm đề</div><div class="kpi-value">' + attempts.length + '</div><div class="kpi-sub">Đã lưu trên máy</div></div>' +
            '<div class="kpi-box"><div class="kpi-label">Điểm trung bình</div><div class="kpi-value">' + (avgScoreAll !== null ? avgScoreAll.toFixed(1) : '—') + '</div><div class="kpi-sub">' + (attempts.length ? 'Thang điểm 10' : 'Chưa có bài nộp') + '</div></div>' +
            '<div class="kpi-box"><div class="kpi-label">Tài liệu thư viện</div><div class="kpi-value">' + libraryDocs.length + '</div><div class="kpi-sub">Hỗ trợ tạo đề RAG</div></div>' +
          '</div>' +
          '<div class="grid grid-2">' +
            '<div class="panel-soft">' +
              '<div class="text-sm font-semibold mb-1">Điểm trung bình 4 môn</div>' +
              '<div class="text-xs text-muted mb-2">Chỉ tính từ các đề đã nộp thực tế</div>' +
              '<div class="chart-wrap">' + (attempts.length ? buildBarChartSvg(subjScoreBars, 10, 'Biểu đồ điểm trung bình 4 môn') : '<div class="empty-state" style="padding:18px 0;"><div class="text-sm text-secondary mb-2">Chưa có bài luyện đề nào được nộp.</div><button type="button" class="btn btn-sm btn-secondary" id="dashEmptyPracticeBtn">Làm đề đầu tiên →</button></div>') + '</div>' +
            '</div>' +
            '<div class="panel-soft">' +
              '<div class="text-sm font-semibold mb-1">Tỷ lệ hoàn thành theo khối lớp</div>' +
              '<div class="text-xs text-muted mb-2">Tính trực tiếp từ chuyên đề đã học</div>' +
              '<div class="chart-wrap">' + buildBarChartSvg(gradeItems, 100, 'Biểu đồ tỷ lệ hoàn thành theo khối lớp') + '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</details>';

      // 6. Progressive Disclosure: 392-cell Knowledge Mastery Map (collapsed on mobile by default)
      html += '<details class="dash-disclosure"' + (isDesktop ? ' open' : '') + '>' +
        '<summary>Bản đồ kiến thức 6–9 (' + allTopics.length + ' chuyên đề)</summary>' +
        '<div class="dash-disclosure-body">' +
          '<div class="mastery-legend mb-2">' +
            '<span class="legend-item"><span class="legend-swatch" aria-hidden="true" style="background:var(--map-unlearned);"></span>Chưa học</span>' +
            '<span class="legend-item"><span class="legend-swatch" aria-hidden="true" style="background:var(--map-learning);"></span>Đang học</span>' +
            '<span class="legend-item"><span class="legend-swatch" aria-hidden="true" style="background:var(--map-mastered);"></span>Hoàn thành</span>' +
            '<span class="legend-item"><span class="legend-swatch" aria-hidden="true" style="background:var(--map-review);"></span>Cần ôn lại</span>' +
            '<span class="legend-item"><span class="legend-swatch" aria-hidden="true" style="background:var(--map-weak);"></span>Yếu</span>' +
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
          var labelText = t.name + ' (Lớp ' + t.grade + ' - ' + t.category + ')';
          html += '<button type="button" class="mastery-cell status-' + st + '" title="' + Utils.escapeHtml(labelText) + '" aria-label="' + Utils.escapeHtml(labelText) + '" data-map-subj="' + t.subject + '" data-map-topic="' + t.id + '"></button>';
        }
        html += '</div></div>';
      }
      html += '</div></details>';

      window.App.UI.renderMain(html);

      // Event bindings
      function bindNav(id, route) {
        var el = document.getElementById(id);
        if (el) el.addEventListener('click', function () { window.App.Router.navigate(route); });
      }
      bindNav('dashSetExamDateBtn', '#settings');
      bindNav('dashStartToanBtn', '#toan/grade/9');
      bindNav('dashGoPracticeBtn', '#practice');
      bindNav('dashAskAiBtn', '#ai-assistant');
      bindNav('dashCtaFlashcardBtn', '#flashcards');
      bindNav('dashCtaLibraryBtn', '#library');
      bindNav('dashEmptyPracticeBtn', '#practice');

      var reviewCta = document.getElementById('dashCtaReviewBtn');
      if (reviewCta) {
        reviewCta.addEventListener('click', function () {
          if (weakTopics.length) {
            window.App.Router.navigate('#' + weakTopics[0].subject + '/topic/' + weakTopics[0].id);
          } else {
            window.App.Router.navigate('#toan/grade/9');
          }
        });
      }

      var contBtn = document.getElementById('dashContinueBtn');
      if (contBtn && latestTopic) {
        contBtn.addEventListener('click', function () {
          window.App.Router.navigate('#' + latestTopic.subject + '/topic/' + latestTopic.id);
        });
      }

      // Keyboard-accessible subject cards
      var subjCards = document.querySelectorAll('[data-open-subj]');
      for (var c = 0; c < subjCards.length; c++) {
        (function (card) {
          var go = function () { window.App.Router.navigate('#' + card.getAttribute('data-open-subj')); };
          card.addEventListener('click', go);
          card.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              go();
            }
          });
        })(subjCards[c]);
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
