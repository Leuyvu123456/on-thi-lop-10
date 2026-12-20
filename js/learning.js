/* learning.js - Subject Catalog (lazy rendered) & 14-Field Theory Reader */
window.App = window.App || {};

window.App.Learning = (function () {
  function renderSubjectCatalog(subjectId, activeGrade) {
    var Utils = window.App.Utils;
    var subj = Utils.getSubjectInfo(subjectId);
    var grade = activeGrade || '9';
    window.App.UI.setTopbarTitle(subj.icon + ' ' + subj.name + ' – Kho kiến thức');
    window.App.UI.updateRightPanel(null);

    window.App.Storage.getProgressMap().then(function (progressMap) {
      var groups = window.App.Knowledge.getGroupedByCategory(subjectId, grade);
      var allSubj = window.App.Knowledge.getBySubject(subjectId);

      var html = '<div class="card mb-4">' +
        '<div class="flex items-center justify-between flex-wrap gap-3">' +
          '<div>' +
            '<h1 style="font-size:1.35rem;">' + subj.icon + ' ' + Utils.escapeHtml(subj.name) + '</h1>' +
            '<div class="text-sm text-secondary mt-2">' + Utils.escapeHtml(subj.description) + ' • Tổng: ' + allSubj.length + ' chuyên đề</div>' +
          '</div>' +
          '<button class="btn btn-primary btn-sm" id="catPracticeSubjBtn">Tạo đề ' + Utils.escapeHtml(subj.shortName) + ' với AI</button>' +
        '</div>' +
      '</div>';

      // Grade tabs
      html += '<div class="tabs">';
      var tabs = [
        { val: 'all', label: 'Tất cả (6–9)' },
        { val: '6', label: 'Lớp 6' },
        { val: '7', label: 'Lớp 7' },
        { val: '8', label: 'Lớp 8' },
        { val: '9', label: 'Lớp 9 ★ Trọng tâm' }
      ];
      for (var t = 0; t < tabs.length; t++) {
        var tb = tabs[t];
        html += '<button class="tab-btn ' + (String(grade) === tb.val ? 'active' : '') + '" data-grade-tab="' + tb.val + '">' + tb.label + '</button>';
      }
      html += '</div>';

      var keys = Object.keys(groups);
      if (!keys.length) {
        html += '<div class="empty-state">Không có chuyên đề nào trong bộ lọc này.</div>';
      } else {
        for (var k = 0; k < keys.length; k++) {
          var gName = keys[k];
          var list = groups[gName];
          html += '<div class="mb-4">' +
            '<div class="flex items-center justify-between mb-2">' +
              '<h3 style="font-size:0.98rem;">' + Utils.escapeHtml(gName) + '</h3>' +
              '<span class="badge badge-muted">' + list.length + ' mục</span>' +
            '</div>' +
            '<div class="topic-list-grid">';
          for (var i = 0; i < list.length; i++) {
            var item = list[i];
            var pr = progressMap[item.id];
            var statusBadge = '<span class="badge badge-muted">Chưa học</span>';
            if (pr && pr.unclear) statusBadge = '<span class="badge badge-error">Chưa hiểu</span>';
            else if (pr && pr.status === 'mastered') statusBadge = '<span class="badge badge-success">Đã học</span>';
            else if (pr && pr.status === 'learning') statusBadge = '<span class="badge badge-primary">Đang học</span>';

            html += '<button class="topic-item-card" data-open-topic="' + Utils.escapeHtml(item.id) + '">' +
              '<div class="topic-item-name">' + (pr && pr.favorite ? '⭐ ' : '') + Utils.escapeHtml(item.name) + '</div>' +
              '<div class="topic-item-meta"><span>Lớp ' + item.grade + (item.isExamFocus ? ' • Trọng tâm' : '') + '</span>' + statusBadge + '</div>' +
            '</button>';
          }
          html += '</div></div>';
        }
      }

      window.App.UI.renderMain(html);

      var pBtn = document.getElementById('catPracticeSubjBtn');
      if (pBtn) pBtn.addEventListener('click', function () {
        window.App.Router.navigate('#practice/' + subjectId + '/' + (grade === 'all' ? '9' : grade));
      });

      var tabBtns = document.querySelectorAll('[data-grade-tab]');
      for (var tbIdx = 0; tbIdx < tabBtns.length; tbIdx++) {
        tabBtns[tbIdx].addEventListener('click', function () {
          renderSubjectCatalog(subjectId, this.getAttribute('data-grade-tab'));
        });
      }

      var cards = document.querySelectorAll('[data-open-topic]');
      for (var c = 0; c < cards.length; c++) {
        cards[c].addEventListener('click', function () {
          window.App.Router.navigate('#' + subjectId + '/topic/' + this.getAttribute('data-open-topic'));
        });
      }
    });
  }

  function renderTopicReader(subjectId, topicId) {
    var Utils = window.App.Utils;
    var topic = window.App.Knowledge.getById(topicId);
    if (!topic) {
      renderSubjectCatalog(subjectId, '9');
      return;
    }
    var subj = Utils.getSubjectInfo(topic.subject);
    window.App.UI.setTopbarTitle(topic.name + ' – ' + subj.shortName + ' ' + topic.grade);
    window.App.Storage.saveTopicProgress(topic.id, {}).then(function (progress) {
      window.App.UI.updateRightPanel(topic);
      renderTopicContent(topic, subj, progress);
    });
  }

  function renderRichText(str) {
    var Utils = window.App.Utils;
    if (str == null) return '';
    var text = String(str);
    var mathBlocks = [];
    // Protect KaTeX display & inline math before escaping / markdown conversion
    text = text.replace(/\$\$[\s\S]+?\$\$|\$[^$\n]+?\$/g, function (m) {
      var idx = mathBlocks.length;
      mathBlocks.push(m);
      return '@@MATHBLOCK_' + idx + '@@';
    });
    // Safe HTML escape
    text = Utils.escapeHtml(text);
    // Allow safe <u>...</u> used for phonics underline highlights
    text = text.replace(/&lt;u&gt;([\s\S]*?)&lt;\/u&gt;/g, '<u>$1</u>');
    // Inline Markdown: bold, italic, code
    text = text.replace(/\*\*([^*]+?)\*\*/g, '<strong>$1</strong>');
    text = text.replace(/(^|[^*\w])\*([^*\n]+?)\*(?!\*)/g, '$1<em>$2</em>');
    text = text.replace(/`([^`]+?)`/g, '<code>$1</code>');
    // Restore KaTeX math blocks
    text = text.replace(/@@MATHBLOCK_(\d+)@@/g, function (_, idx) {
      return Utils.escapeHtml(mathBlocks[Number(idx)]);
    });
    return text;
  }

  function renderList(arr) {
    return '<ul>' + (arr || []).map(function (x) { return '<li>' + renderRichText(x) + '</li>'; }).join('') + '</ul>';
  }

  function renderTopicContent(topic, subj, progress) {
    var Utils = window.App.Utils;
    var related = window.App.Knowledge.findRelatedTopics(topic);
    var isMastered = progress && progress.status === 'mastered';
    var isFav = progress && progress.favorite;
    var isUnclear = progress && progress.unclear;

    var html = '<div class="topic-reader">' +
      // Breadcrumb
      '<div class="breadcrumb">' +
        '<a href="#dashboard">Dashboard</a><span class="breadcrumb-sep">/</span>' +
        '<a href="#' + topic.subject + '/grade/' + topic.grade + '">' + Utils.escapeHtml(subj.name) + ' – Lớp ' + topic.grade + '</a><span class="breadcrumb-sep">/</span>' +
        '<span>' + Utils.escapeHtml(topic.category) + '</span>' +
      '</div>' +

      // Header card & 9 required action buttons
      '<div class="topic-header-card">' +
        '<div class="flex items-center justify-between flex-wrap gap-2 mb-2">' +
          '<div class="flex items-center gap-2">' +
            '<span class="badge badge-primary">' + subj.icon + ' ' + Utils.escapeHtml(subj.shortName) + ' · Lớp ' + topic.grade + '</span>' +
            (topic.isExamFocus ? '<span class="badge badge-accent">★ Trọng tâm thi lớp 10</span>' : '') +
            (topic.verificationStatus === 'VERIFIED'
              ? '<span class="badge badge-success">✓ Đã kiểm định</span>'
              : '<span class="badge badge-warning">⚠ Cần kiểm định / Nội dung mẫu</span>') +
            (isMastered ? '<span class="badge badge-success">✓ Đã học</span>' : '') +
          '</div>' +
          '<div class="flex items-center gap-2">' +
            '<button class="btn btn-sm btn-ghost" id="fontDecBtn" title="Giảm cỡ chữ">A-</button>' +
            '<button class="btn btn-sm btn-ghost" id="fontIncBtn" title="Tăng cỡ chữ">A+</button>' +
          '</div>' +
        '</div>' +
        '<h1 class="topic-title">' + Utils.escapeHtml(topic.name) + '</h1>' +
        '<div class="topic-actions-bar">' +
          '<button class="btn btn-sm ' + (isMastered ? 'btn-success' : 'btn-primary') + '" id="btnMarkLearned">' + (isMastered ? '✓ Đã hoàn thành' : 'Đánh dấu đã học') + '</button>' +
          '<button class="btn btn-sm btn-secondary" id="btnFav">' + (isFav ? '⭐ Đã yêu thích' : '☆ Yêu thích') + '</button>' +
          '<button class="btn btn-sm btn-secondary" id="btnAddFlashcard">+ Thêm Flashcard</button>' +
          '<button class="btn btn-sm btn-secondary" id="btnFocusNote">✎ Ghi chú</button>' +
          '<button class="btn btn-sm ' + (isUnclear ? 'btn-danger' : 'btn-secondary') + '" id="btnUnclear">' + (isUnclear ? '⚠ Đã đánh dấu chưa hiểu' : 'Đánh dấu chưa hiểu') + '</button>' +
          '<button class="btn btn-sm btn-secondary" id="btnAiExplain" style="border-color:var(--color-accent);color:var(--color-accent);">✨ AI giải thích sâu</button>' +
          '<button class="btn btn-sm btn-warning" id="btnAiTraps">🎯 AI chỉ ra bẫy thi</button>' +
          '<button class="btn btn-sm btn-secondary" id="btnGenTopicQuiz">⚡ Tạo bài tập</button>' +
        '</div>' +
      '</div>' +

      // AI dynamic output area
      '<div id="topicAiOutput"></div>' +

      // 14 pedagogical fields
      '<div class="theory-section"><div class="theory-section-title">1. Mục tiêu cần đạt</div>' + renderList(topic.objectives) + '</div>' +
      '<div class="theory-section"><div class="theory-section-title">2. Khái niệm và định nghĩa</div><p style="white-space:pre-line;">' + renderRichText(topic.definition) + '</p></div>' +
      '<div class="theory-section"><div class="theory-section-title">3. Công thức / Quy tắc trọng tâm</div>' +
        (topic.formulas || []).map(function (f) { return '<div class="formula-box">' + renderRichText(f) + '</div>'; }).join('') +
        '<p class="text-sm text-secondary mt-2"><strong>Giải thích thành phần:</strong> ' + renderRichText(topic.formulaExplain) + '</p>' +
        '<p class="text-sm text-secondary mt-2"><strong>Điều kiện áp dụng:</strong> ' + renderRichText(topic.conditions) + '</p>' +
      '</div>' +
      '<div class="theory-section"><div class="theory-section-title">4. Ví dụ minh họa có lời giải</div>' +
        '<p><strong>Đề bài:</strong> ' + renderRichText(topic.example.prompt) + '</p>' +
        '<div class="formula-box" style="border-left-color:var(--color-secondary);white-space:pre-line;">' + renderRichText(topic.example.solution) + '</div>' +
      '</div>' +
      '<div class="theory-section"><div class="theory-section-title">5. Phương pháp giải bài tập</div>' + renderList(topic.method) + '</div>' +
      (Array.isArray(topic.exercises) && topic.exercises.length
        ? '<div class="theory-section"><div class="theory-section-title">5b. Bài tập tự luyện có đáp án</div>' +
            topic.exercises.map(function (ex, idx) {
              return '<div class="panel-soft mb-2"><div class="text-sm"><strong>Bài ' + (idx + 1) + ':</strong> ' + renderRichText(ex.prompt) + '</div>' +
                '<div class="text-xs text-secondary mt-1"><strong>Đáp án:</strong> ' + renderRichText(ex.answer) + '</div></div>';
            }).join('') +
          '</div>'
        : '') +
      (Array.isArray(topic.references) && topic.references.length
        ? '<div class="theory-section"><div class="theory-section-title">Nguồn tham khảo &amp; Phạm vi chương trình</div>' +
            (topic.curriculumNote ? '<p class="text-sm text-secondary mb-2">' + Utils.escapeHtml(topic.curriculumNote) + '</p>' : '') +
            (topic.textbookName ? '<p class="text-xs text-muted mb-1"><strong>Sách:</strong> ' + Utils.escapeHtml(topic.textbookName) + (topic.chapter ? ' — ' + Utils.escapeHtml(topic.chapter) : '') + '</p>' : '') +
            renderList(topic.references) +
          '</div>'
        : '') +
      '<div class="grid grid-2 mb-3">' +
        '<div class="theory-section" style="margin-bottom:0;"><div class="theory-section-title" style="color:var(--color-error);">6. Lỗi sai phổ biến</div>' + renderList(topic.commonErrors) + '</div>' +
        '<div class="theory-section" style="margin-bottom:0;"><div class="theory-section-title" style="color:var(--color-warning);">7. Bẫy thường gặp trong đề thi</div><div class="trap-box">' + renderList(topic.examTraps) + '</div></div>' +
      '</div>' +
      '<div class="theory-section"><div class="theory-section-title" style="color:var(--color-secondary);">8. Mẹo ghi nhớ</div><div class="tip-box">' + renderRichText(topic.memoryTip) + '</div></div>';

    // Self-check MCQ
    if (topic.selfCheck && topic.selfCheck.options) {
      html += '<div class="theory-section"><div class="theory-section-title">9. Câu hỏi tự kiểm tra nhanh</div>' +
        '<div class="self-check-box">' +
          '<p><strong>' + renderRichText(topic.selfCheck.question) + '</strong></p>';
      ['A', 'B', 'C', 'D'].forEach(function (optKey) {
        if (!topic.selfCheck.options[optKey]) return;
        html += '<button class="self-check-option" data-sc-opt="' + optKey + '"><strong>' + optKey + '.</strong> ' + renderRichText(topic.selfCheck.options[optKey]) + '</button>';
      });
      html += '<div id="selfCheckFeedback" class="mt-3 text-sm"></div></div></div>';
    }

    // Related topics
    if (related.length) {
      html += '<div class="theory-section"><div class="theory-section-title">10. Kiến thức tiên quyết & liên quan</div>' +
        '<div class="flex flex-wrap gap-2">';
      for (var r = 0; r < related.length; r++) {
        html += '<button class="btn btn-sm btn-secondary" data-rel-subj="' + related[r].subject + '" data-rel-id="' + related[r].id + '">' + Utils.escapeHtml(related[r].name) + ' (Lớp ' + related[r].grade + ')</button>';
      }
      html += '</div></div>';
    }

    html += '</div>';
    window.App.UI.renderMain(html);

    // Bind font size controls
    var curSize = window.App.Storage.getSettings().readingFontSize || 16;
    document.getElementById('fontIncBtn').addEventListener('click', function () {
      curSize = Math.min(22, curSize + 1);
      document.documentElement.style.setProperty('--reading-font-size', curSize + 'px');
      window.App.Storage.saveSettings({ readingFontSize: curSize });
    });
    document.getElementById('fontDecBtn').addEventListener('click', function () {
      curSize = Math.max(13, curSize - 1);
      document.documentElement.style.setProperty('--reading-font-size', curSize + 'px');
      window.App.Storage.saveSettings({ readingFontSize: curSize });
    });

    // Action buttons
    document.getElementById('btnMarkLearned').addEventListener('click', function () {
      var nextStatus = isMastered ? 'learning' : 'mastered';
      if (window.App.Storage.recordDailyActivity) window.App.Storage.recordDailyActivity();
      if (window.App.Pomodoro) window.App.Pomodoro.updateStreakBadge();
      window.App.Storage.saveTopicProgress(topic.id, { status: nextStatus, unclear: false, completedAt: nextStatus === 'mastered' ? Date.now() : null }).then(function (p) {
        window.App.UI.toast(nextStatus === 'mastered' ? 'Đã đánh dấu hoàn thành chuyên đề!' : 'Đã chuyển về trạng thái đang học.', 'success');
        window.App.UI.updateRightPanel(topic);
        renderTopicContent(topic, subj, p);
      });
    });

    document.getElementById('btnFav').addEventListener('click', function () {
      window.App.Storage.saveTopicProgress(topic.id, { favorite: !isFav }).then(function (p) {
        window.App.UI.toast(!isFav ? 'Đã lưu vào yêu thích.' : 'Đã bỏ yêu thích.', 'info');
        renderTopicContent(topic, subj, p);
      });
    });

    document.getElementById('btnUnclear').addEventListener('click', function () {
      window.App.Storage.saveTopicProgress(topic.id, { unclear: !isUnclear, status: !isUnclear ? 'weak' : 'learning' }).then(function (p) {
        window.App.UI.toast(!isUnclear ? 'Đã đánh dấu chưa hiểu — sẽ ưu tiên trong Lộ trình ôn tập.' : 'Đã bỏ đánh dấu chưa hiểu.', 'warning');
        renderTopicContent(topic, subj, p);
      });
    });

    document.getElementById('btnAddFlashcard').addEventListener('click', function () {
      var card = {
        id: Utils.generateId('fc'),
        subject: topic.subject,
        grade: topic.grade,
        topicId: topic.id,
        topicName: topic.name,
        question: 'Nêu định nghĩa và công thức/quy tắc cốt lõi của: ' + topic.name,
        answer: topic.definition,
        formula: (topic.formulas || []).join('\n'),
        explanation: topic.memoryTip || '',
        level: 0,
        intervalDays: 0,
        nextReview: Date.now(),
        createdAt: Date.now()
      };
      window.App.DB.put('flashcards', card).then(function () {
        window.App.UI.toast('Đã thêm Flashcard từ chuyên đề "' + topic.name + '".', 'success');
        window.App.UI.updateRightPanel(topic);
      });
    });

    document.getElementById('btnFocusNote').addEventListener('click', function () {
      var rp = document.getElementById('rightPanel');
      if (rp && rp.classList.contains('hidden')) rp.classList.remove('hidden');
      var ni = document.getElementById('rpQuickNote');
      if (ni) ni.focus();
    });

    document.getElementById('btnGenTopicQuiz').addEventListener('click', function () {
      window.App.Router.navigate('#practice/' + topic.subject + '/' + topic.grade + '/' + encodeURIComponent(topic.name));
    });

    // AI Explain & AI Traps
    function runTopicAi(mode) {
      var out = document.getElementById('topicAiOutput');
      if (!out) return;
      var prompt = mode === 'explain'
        ? window.App.AIPrompts.buildDeepExplain(topic)
        : window.App.AIPrompts.buildExamTraps(topic);
      var title = mode === 'explain' ? '✨ AI Giải thích sâu' : '🎯 AI Phân tích bẫy thi';
      out.innerHTML = '<div class="ai-response-box"><div class="flex items-center gap-2"><span class="spinner"></span><strong>' + title + ' — Đang gọi Gemini...</strong></div></div>';
      window.App.Gemini.generateText(prompt, { maxOutputTokens: 2048 }).then(function (reply) {
        out.innerHTML = '<div class="ai-response-box">' +
          '<div class="flex items-center justify-between mb-2"><strong>' + title + '</strong><button class="btn btn-sm btn-ghost" id="closeAiOutBtn">Đóng</button></div>' +
          '<div class="ai-response-content">' + Utils.renderMarkdown(reply) + '</div>' +
        '</div>';
        Utils.renderMathInElement(out);
        var cb = document.getElementById('closeAiOutBtn');
        if (cb) cb.addEventListener('click', function () { out.innerHTML = ''; });
      }).catch(function (err) {
        out.innerHTML = '<div class="alert alert-error mt-3"><div><strong>Không gọi được AI:</strong> ' + Utils.escapeHtml(err.message) + '</div></div>';
      });
    }

    document.getElementById('btnAiExplain').addEventListener('click', function () { runTopicAi('explain'); });
    document.getElementById('btnAiTraps').addEventListener('click', function () { runTopicAi('traps'); });

    // Self-check MCQ interaction
    var scBtns = document.querySelectorAll('[data-sc-opt]');
    for (var i = 0; i < scBtns.length; i++) {
      scBtns[i].addEventListener('click', function () {
        var picked = this.getAttribute('data-sc-opt');
        var correct = topic.selfCheck.answer;
        for (var j = 0; j < scBtns.length; j++) {
          scBtns[j].classList.remove('correct', 'wrong');
          if (scBtns[j].getAttribute('data-sc-opt') === correct) scBtns[j].classList.add('correct');
        }
        var fb = document.getElementById('selfCheckFeedback');
        if (picked === correct) {
          fb.innerHTML = '<div class="alert alert-success">✓ Chính xác! ' + renderRichText(topic.selfCheck.explanation) + '</div>';
        } else {
          this.classList.add('wrong');
          fb.innerHTML = '<div class="alert alert-error">✗ Chưa đúng (bạn chọn ' + picked + ', đáp án là ' + correct + '). ' + renderRichText(topic.selfCheck.explanation) + '</div>';
        }
      });
    }

    var relBtns = document.querySelectorAll('[data-rel-id]');
    for (var r = 0; r < relBtns.length; r++) {
      relBtns[r].addEventListener('click', function () {
        window.App.Router.navigate('#' + this.getAttribute('data-rel-subj') + '/topic/' + this.getAttribute('data-rel-id'));
      });
    }
  }

  return {
    renderSubjectCatalog: renderSubjectCatalog,
    renderTopicReader: renderTopicReader
  };
})();
