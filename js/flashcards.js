/* flashcards.js - Spaced Repetition + 61-Card Sample Deck + AI Flashcard Generator */
window.App = window.App || {};

window.App.Flashcards = (function () {
  var DAY_MS = 24 * 60 * 60 * 1000;
  var filterSubject = 'all';

  function computeNextReview(card, quality) {
    var interval = card.intervalDays || 0;
    var level = card.level || 0;
    if (quality === 0) {
      interval = 0;
      level = 0;
    } else if (quality === 1) {
      interval = Math.max(1, Math.round(interval * 1.2) || 1);
      level = Math.max(1, level);
    } else if (quality === 2) {
      interval = interval === 0 ? 1 : (interval === 1 ? 3 : Math.round(interval * 2));
      level += 1;
    } else {
      interval = interval === 0 ? 4 : Math.round(interval * 2.8);
      level += 2;
    }
    return {
      level: level,
      intervalDays: interval,
      nextReview: quality === 0 ? Date.now() + 5 * 60 * 1000 : Date.now() + interval * DAY_MS
    };
  }

  function loadSeedCards(existingCards) {
    var seeds = Array.isArray(window.App.FlashcardsSeed) ? window.App.FlashcardsSeed : [];
    var existingIds = {};
    (existingCards || []).forEach(function (c) { existingIds[c.id] = true; });
    var toAdd = seeds.filter(function (s) { return !existingIds[s.id]; });
    if (!toAdd.length) return Promise.resolve(0);
    var now = Date.now();
    var writes = toAdd.map(function (s) {
      return window.App.DB.put('flashcards', Object.assign({}, s, {
        level: 0,
        intervalDays: 0,
        nextReview: now,
        createdAt: now
      }));
    });
    return Promise.all(writes).then(function () { return toAdd.length; });
  }

  function generateAiCards(subj, grade, topicText, count) {
    var subjName = window.App.Utils.getSubjectInfo(subj).name;
    var prompt = [
      'Hãy tạo ' + count + ' thẻ Flashcard ngắn gọn, chính xác để ôn thi vào lớp 10.',
      'Môn: ' + subjName + ' | Lớp: ' + grade + ' | Chủ đề: ' + topicText,
      subj === 'english' ? 'Ưu tiên kèm phiên âm IPA, từ loại (n/v/adj/adv) và ví dụ ngắn dễ nhớ.' : 'Ưu tiên công thức, định nghĩa, bẫy hay sai và mẹo nhớ.',
      'BẮT BUỘC trả về JSON THUẦN dạng mảng:',
      '[{"question": "mặt trước ngắn gọn", "answer": "mặt sau chính xác", "formula": "ví dụ hoặc công thức phụ (có thể rỗng)"}]'
    ].join('\n');

    return window.App.Gemini.generateText(prompt, {
      expectJson: true,
      temperature: 0.3,
      maxOutputTokens: 2048
    }).then(function (raw) {
      var clean = String(raw || '').trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
      var start = clean.indexOf('[');
      var end = clean.lastIndexOf(']');
      if (start === -1 || end === -1 || end <= start) throw new Error('AI không trả về mảng JSON hợp lệ.');
      var arr = JSON.parse(clean.slice(start, end + 1));
      if (!Array.isArray(arr) || !arr.length) throw new Error('Danh sách thẻ AI trả về trống.');
      var now = Date.now();
      var writes = arr.filter(function (x) { return x && x.question && x.answer; }).map(function (x) {
        return window.App.DB.put('flashcards', {
          id: window.App.Utils.generateId('fc_ai'),
          subject: subj,
          grade: Number(grade),
          question: String(x.question).trim(),
          answer: String(x.answer).trim(),
          formula: x.formula ? String(x.formula).trim() : '',
          level: 0,
          intervalDays: 0,
          nextReview: now,
          createdAt: now
        });
      });
      return Promise.all(writes).then(function () { return writes.length; });
    });
  }

  function render() {
    window.App.UI.setTopbarTitle('Flashcard & Spaced Repetition');
    window.App.UI.updateRightPanel(null);
    var Utils = window.App.Utils;

    window.App.DB.getAll('flashcards').then(function (allCards) {
      var cards = filterSubject === 'all' ? allCards : allCards.filter(function (c) { return c.subject === filterSubject; });
      var now = Date.now();
      var due = cards.filter(function (c) { return !c.nextReview || c.nextReview <= now; });
      var flipped = false;
      var seedTotal = (window.App.FlashcardsSeed || []).length;

      function renderView() {
        var html = '<div class="card mb-4">' +
          '<div class="flex items-center justify-between flex-wrap gap-3">' +
            '<div><h1 style="font-size:1.3rem;">🗂 Flashcard & Spaced Repetition</h1>' +
            '<div class="text-sm text-secondary">Tổng: <strong>' + allCards.length + '</strong> thẻ • Đang lọc: <strong>' + cards.length + '</strong> • Đến hạn: <strong style="color:var(--color-warning);">' + due.length + '</strong></div></div>' +
            '<div class="flex flex-wrap gap-2">' +
              '<button class="btn btn-sm btn-secondary" id="loadSeedBtn">📥 Nạp bộ mẫu (' + seedTotal + ' thẻ)</button>' +
              '<button class="btn btn-sm btn-secondary" id="toggleAiCardBtn" style="border-color:var(--color-accent);color:var(--color-accent);">✨ AI tạo Flashcard</button>' +
              '<button class="btn btn-sm btn-primary" id="toggleNewCardBtn">+ Tự tạo thẻ</button>' +
            '</div>' +
          '</div>' +

          // Subject filter strip
          '<div class="flex flex-wrap gap-2 mt-3">' +
            ['all', 'english', 'toan', 'van', 'khtn'].map(function (sid) {
              var lbl = sid === 'all' ? 'Tất cả môn' : Utils.getSubjectInfo(sid).shortName;
              return '<button class="btn btn-sm ' + (filterSubject === sid ? 'btn-primary' : 'btn-ghost') + '" data-fc-filter="' + sid + '">' + lbl + '</button>';
            }).join('') +
          '</div>' +

          // Manual new card form
          '<div id="newCardForm" class="mt-4" style="display:none;border-top:1px solid var(--border-color);padding-top:14px;">' +
            '<div class="grid grid-2">' +
              '<div class="form-group"><label class="form-label">Môn học</label><select class="form-select" id="fcSubj">' +
                window.App.Config.SUBJECTS.map(function (s) { return '<option value="' + s.id + '">' + s.name + '</option>'; }).join('') +
              '</select></div>' +
              '<div class="form-group"><label class="form-label">Lớp</label><select class="form-select" id="fcGrade"><option value="9">Lớp 9</option><option value="8">Lớp 8</option><option value="7">Lớp 7</option><option value="6">Lớp 6</option></select></div>' +
            '</div>' +
            '<div class="form-group"><label class="form-label">Mặt trước (Câu hỏi / Từ vựng)</label><input class="form-input" id="fcQ" placeholder="VD: sustainable (adj)"></div>' +
            '<div class="form-group"><label class="form-label">Mặt sau (Đáp án / Nghĩa)</label><textarea class="form-textarea" id="fcA" style="min-height:76px;" placeholder="bền vững, không gây hại môi trường"></textarea></div>' +
            '<button class="btn btn-primary btn-sm" id="saveNewCardBtn">Lưu thẻ</button>' +
          '</div>' +

          // AI card generator form
          '<div id="aiCardForm" class="mt-4" style="display:none;border-top:1px solid var(--border-color);padding-top:14px;">' +
            '<div class="grid grid-3">' +
              '<div class="form-group"><label class="form-label">Môn học</label><select class="form-select" id="aiFcSubj">' +
                '<option value="english" selected>Tiếng Anh (ưu tiên từ vựng)</option>' +
                '<option value="toan">Toán học</option>' +
                '<option value="van">Ngữ văn</option>' +
                '<option value="khtn">Khoa học tự nhiên</option>' +
              '</select></div>' +
              '<div class="form-group"><label class="form-label">Lớp</label><select class="form-select" id="aiFcGrade"><option value="9">Lớp 9</option><option value="8">Lớp 8</option><option value="7">Lớp 7</option><option value="6">Lớp 6</option></select></div>' +
              '<div class="form-group"><label class="form-label">Số thẻ</label><select class="form-select" id="aiFcCount"><option value="6">6 thẻ</option><option value="10" selected>10 thẻ</option><option value="15">15 thẻ</option></select></div>' +
            '</div>' +
            '<div class="form-group"><label class="form-label">Chủ đề / Từ khóa</label><input class="form-input" id="aiFcTopic" placeholder="VD: Environment & Climate Change, Phrasal verbs, Hệ thức Vi-ét..."></div>' +
            '<button class="btn btn-primary btn-sm" id="runAiCardGenBtn">✨ Sinh & lưu Flashcard ngay</button>' +
            '<div id="aiCardGenStatus" class="mt-2"></div>' +
          '</div>' +
        '</div>';

        if (!due.length) {
          html += '<div class="card empty-state">' +
            '<div class="empty-state-icon">' + (allCards.length ? '🎉' : '📚') + '</div>' +
            '<div class="empty-state-title">' + (allCards.length ? 'Bạn đã ôn hết thẻ đến hạn ở bộ lọc này!' : 'Chưa có Flashcard nào') + '</div>' +
            '<p class="empty-state-desc">' + (allCards.length ? 'Chuyển sang môn khác hoặc tạo thêm thẻ mới bằng AI.' : 'Nhấn "Nạp bộ mẫu (' + seedTotal + ' thẻ)" để học ngay 45 từ vựng/phrasal verbs/idioms Tiếng Anh và công thức cốt lõi Toán/Lý/Hóa/Sinh/Văn!') + '</p>' +
            (!allCards.length ? '<button class="btn btn-primary" id="emptyLoadSeedBtn">📥 Nạp bộ ' + seedTotal + ' thẻ mẫu ngay</button>' : '') +
          '</div>';
        } else {
          var card = due[0];
          html += '<div class="flashcard-stage">' +
            '<div class="flashcard-box" id="flashcardBox">' +
              '<div class="flex justify-between items-center">' +
                '<span class="flashcard-face-label">' + (flipped ? 'MẶT SAU – ĐÁP ÁN' : 'MẶT TRƯỚC – CÂU HỎI / TỪ VỰNG') + '</span>' +
                '<span class="badge badge-muted">' + Utils.escapeHtml(Utils.getSubjectInfo(card.subject).shortName) + ' · L' + card.grade + '</span>' +
              '</div>' +
              '<div class="flashcard-content" style="white-space:pre-line;">' +
                Utils.escapeHtml(flipped ? (card.answer + (card.formula ? '\n\n💡 ' + card.formula : '')) : card.question) +
              '</div>' +
              '<div class="text-xs text-muted" style="text-align:center;">Nhấn vào thẻ để lật xem ' + (flipped ? 'mặt trước' : 'đáp án') + '</div>' +
            '</div>' +
          '</div>';

          if (flipped) {
            html += '<div class="srs-buttons">' +
              '<button class="btn btn-danger" data-srs="0">Chưa nhớ (5p)</button>' +
              '<button class="btn btn-warning" data-srs="1">Khó nhớ (1 ngày)</button>' +
              '<button class="btn btn-primary" data-srs="2">Đã nhớ</button>' +
              '<button class="btn btn-success" data-srs="3">Nhớ rất tốt</button>' +
            '</div>';
          }
        }

        window.App.UI.renderMain(html);

        // Filter pills
        var fBtns = document.querySelectorAll('[data-fc-filter]');
        for (var fb = 0; fb < fBtns.length; fb++) {
          fBtns[fb].addEventListener('click', function () {
            filterSubject = this.getAttribute('data-fc-filter');
            render();
          });
        }

        // Load sample deck
        function doSeed() {
          loadSeedCards(allCards).then(function (added) {
            window.App.UI.toast(added > 0 ? 'Đã nạp thêm ' + added + ' thẻ Flashcard mẫu!' : 'Tất cả thẻ mẫu đã có trong kho của bạn rồi.', added > 0 ? 'success' : 'info');
            render();
          });
        }
        document.getElementById('loadSeedBtn').addEventListener('click', doSeed);
        var eSeed = document.getElementById('emptyLoadSeedBtn');
        if (eSeed) eSeed.addEventListener('click', doSeed);

        // Toggle forms
        document.getElementById('toggleNewCardBtn').addEventListener('click', function () {
          var f = document.getElementById('newCardForm');
          var a = document.getElementById('aiCardForm');
          a.style.display = 'none';
          f.style.display = f.style.display === 'none' ? 'block' : 'none';
        });
        document.getElementById('toggleAiCardBtn').addEventListener('click', function () {
          var f = document.getElementById('newCardForm');
          var a = document.getElementById('aiCardForm');
          f.style.display = 'none';
          a.style.display = a.style.display === 'none' ? 'block' : 'none';
        });

        document.getElementById('saveNewCardBtn').addEventListener('click', function () {
          var q = document.getElementById('fcQ').value.trim();
          var a = document.getElementById('fcA').value.trim();
          if (!q || !a) { window.App.UI.toast('Vui lòng nhập đủ mặt trước và mặt sau.', 'warning'); return; }
          window.App.DB.put('flashcards', {
            id: Utils.generateId('fc'),
            subject: document.getElementById('fcSubj').value,
            grade: Number(document.getElementById('fcGrade').value),
            question: q,
            answer: a,
            formula: '',
            level: 0,
            intervalDays: 0,
            nextReview: Date.now(),
            createdAt: Date.now()
          }).then(function () {
            window.App.UI.toast('Đã tạo Flashcard mới!', 'success');
            render();
          });
        });

        document.getElementById('runAiCardGenBtn').addEventListener('click', function () {
          var subj = document.getElementById('aiFcSubj').value;
          var grade = document.getElementById('aiFcGrade').value;
          var count = Number(document.getElementById('aiFcCount').value);
          var topic = document.getElementById('aiFcTopic').value.trim();
          if (!topic) { window.App.UI.toast('Nhập chủ đề muốn tạo Flashcard nhé!', 'warning'); return; }
          var st = document.getElementById('aiCardGenStatus');
          st.innerHTML = '<div class="alert alert-info"><span class="spinner"></span><div>Gemini đang tạo ' + count + ' thẻ Flashcard cho "' + Utils.escapeHtml(topic) + '"...</div></div>';
          generateAiCards(subj, grade, topic, count).then(function (n) {
            window.App.UI.toast('Đã tạo thành công ' + n + ' thẻ Flashcard bằng AI!', 'success');
            filterSubject = subj;
            render();
          }).catch(function (err) {
            st.innerHTML = '<div class="alert alert-error">' + Utils.escapeHtml(err.message) + '</div>';
          });
        });

        var box = document.getElementById('flashcardBox');
        if (box) {
          box.addEventListener('click', function () {
            flipped = !flipped;
            renderView();
          });
        }

        var srsBtns = document.querySelectorAll('[data-srs]');
        for (var i = 0; i < srsBtns.length; i++) {
          srsBtns[i].addEventListener('click', function () {
            var qScore = Number(this.getAttribute('data-srs'));
            var cur = due[0];
            var upd = computeNextReview(cur, qScore);
            cur.level = upd.level;
            cur.intervalDays = upd.intervalDays;
            cur.nextReview = upd.nextReview;
            if (window.App.Storage.recordDailyActivity) window.App.Storage.recordDailyActivity();
            if (window.App.Pomodoro) window.App.Pomodoro.updateStreakBadge();
            window.App.DB.put('flashcards', cur).then(function () {
              flipped = false;
              due.shift();
              window.App.UI.updateRightPanel(null);
              renderView();
            });
          });
        }
      }

      renderView();
    });
  }

  return { render: render };
})();
