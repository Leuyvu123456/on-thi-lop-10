/* exam-engine.js - AI Practice Room, Exam UI, Reload Recovery & Offline Speed Arena */
window.App = window.App || {};

window.App.ExamEngine = (function () {
  var timerId = null;

  var examKeyHandler = null;

  function detachExamKeys() {
    if (examKeyHandler) {
      document.removeEventListener('keydown', examKeyHandler);
      examKeyHandler = null;
    }
  }

  function shuffleArray(arr) {
    var out = arr.slice();
    for (var i = out.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = out[i]; out[i] = out[j]; out[j] = tmp;
    }
    return out;
  }

  /* Shuffle A/B/C/D options and accurately remap the correct answer key */
  function shuffleQuestionOptions(q) {
    if (!q || q.type !== 'multiple_choice' || !q.options) return q;
    var keys = ['A', 'B', 'C', 'D'].filter(function (k) { return q.options[k] !== undefined && q.options[k] !== null; });
    if (keys.length < 2) return q;
    var origAns = String(q.answer || '').trim().toUpperCase();
    var pairs = keys.map(function (k) { return { text: q.options[k], isRight: k === origAns }; });
    var mixed = shuffleArray(pairs);
    var newOpts = {};
    var newAns = origAns;
    for (var i = 0; i < mixed.length; i++) {
      var label = ['A', 'B', 'C', 'D'][i];
      newOpts[label] = mixed[i].text;
      if (mixed[i].isRight) newAns = label;
    }
    return Object.assign({}, q, { options: newOpts, answer: newAns });
  }

  function buildShuffledExam(exam, shuffleQ, shuffleOpt) {
    var qs = (exam.questions || []).map(function (q) {
      return shuffleOpt ? shuffleQuestionOptions(q) : q;
    });
    if (shuffleQ) qs = shuffleArray(qs);
    return Object.assign({}, exam, { questions: qs });
  }

  function stopTimer() {
    detachExamKeys();
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function renderPracticeSetup(params) {
    stopTimer();
    var Utils = window.App.Utils;
    window.App.UI.setTopbarTitle('Phòng luyện đề AI & Đề thi thử');
    window.App.UI.updateRightPanel(null);

    var preSubj = (params && params[0]) || 'toan';
    var preGrade = (params && params[1]) || '9';
    var preTopic = (params && params[2]) ? decodeURIComponent(params[2]) : '';

    var active = window.App.Storage.getActiveExamState();
    window.App.DB.getAll('exams').then(function (savedExams) {
      savedExams.sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });

      var html = '';
      if (active && active.examId) {
        html += '<div class="alert alert-warning mb-4" style="justify-content:space-between;align-items:center;">' +
          '<div><strong>Bạn đang có một bài thi chưa nộp!</strong> Tiến độ câu trả lời đã được tự động lưu.</div>' +
          '<div class="flex gap-2">' +
            '<button class="btn btn-sm btn-primary" id="resumeExamBtn">Tiếp tục làm</button>' +
            '<button class="btn btn-sm btn-secondary" id="discardActiveExamBtn">Bỏ qua</button>' +
          '</div>' +
        '</div>';
      }

      html += '<div class="card mb-4">' +
        '<div class="card-header"><div><div class="card-title">Cấu hình đề luyện tập AI (Tạo đề & kiểm định trước)</div>' +
        '<div class="card-subtitle">Gemini tạo đồng thời đề bài + đáp án chuẩn + lời giải + rubric và tự kiểm định trước khi mở phòng thi.</div></div></div>' +
        '<div class="grid grid-3">' +
          '<div class="form-group"><label class="form-label">Môn học</label>' +
            '<select class="form-select" id="exSubject">' +
              window.App.Config.SUBJECTS.map(function (s) {
                return '<option value="' + s.id + '" ' + (s.id === preSubj ? 'selected' : '') + '>' + s.name + '</option>';
              }).join('') +
            '</select></div>' +
          '<div class="form-group"><label class="form-label">Lớp trọng tâm</label>' +
            '<select class="form-select" id="exGrade">' +
              [6, 7, 8, 9].map(function (g) {
                return '<option value="' + g + '" ' + (String(g) === String(preGrade) ? 'selected' : '') + '>Lớp ' + g + (g === 9 ? ' (Trọng tâm thi 10)' : '') + '</option>';
              }).join('') +
            '</select></div>' +
          '<div class="form-group"><label class="form-label">Số lượng câu hỏi</label>' +
            '<select class="form-select" id="exCount">' +
              [5, 8, 10, 15, 20].map(function (n) {
                return '<option value="' + n + '" ' + (n === 5 ? 'selected' : '') + '>' + n + ' câu</option>';
              }).join('') +
            '</select></div>' +
        '</div>' +
        '<div class="grid grid-2">' +
          '<div class="form-group"><label class="form-label">Chuyên đề cụ thể (tùy chọn)</label>' +
            '<input class="form-input" id="exTopics" value="' + Utils.escapeHtml(preTopic) + '" placeholder="Để trống nếu muốn tổng hợp cả lớp, hoặc nhập cách nhau bằng dấu phẩy"></div>' +
          '<div class="form-group"><label class="form-label">Thời gian làm bài (phút)</label>' +
            '<input type="number" class="form-input" id="exDuration" value="15" min="5" max="120"></div>' +
        '</div>' +
        '<div class="grid grid-3">' +
          '<div class="form-group"><label class="form-label">Tỉnh / Thành phố (định hướng mô phỏng)</label>' +
            '<select class="form-select" id="exProvince">' +
              '<option value="">Chuẩn chung GDPT 2018</option>' +
              '<option value="TP. Hồ Chí Minh">TP. Hồ Chí Minh</option>' +
              '<option value="Hà Nội">Hà Nội</option>' +
              '<option value="Đà Nẵng">Đà Nẵng</option>' +
              '<option value="Hải Phòng">Hải Phòng</option>' +
              '<option value="Cần Thơ">Cần Thơ</option>' +
              '<option value="Nghệ An">Nghệ An</option>' +
              '<option value="Đồng Nai">Đồng Nai</option>' +
            '</select></div>' +
          '<div class="form-group"><label class="form-label">Năm tuyển sinh tham chiếu</label>' +
            '<select class="form-select" id="exYear">' +
              '<option value="2026">2026</option>' +
              '<option value="2025">2025</option>' +
              '<option value="2024">2024</option>' +
            '</select></div>' +
          '<div class="form-group" style="display:flex;align-items:flex-end;padding-bottom:8px;">' +
            '<label class="text-sm flex items-center gap-2" style="cursor:pointer;">' +
              '<input type="checkbox" id="exUseRagDocs"> Bám sát tài liệu trong Thư viện AI (RAG)' +
            '</label></div>' +
        '</div>' +
        '<div class="alert alert-info mb-3" style="font-size:0.78rem;padding:8px 12px;">Lưu ý: Đề do AI tạo là <strong>đề luyện tập mô phỏng</strong> theo GDPT 2018, không thay thế cấu trúc đề thi chính thức của Sở GD&amp;ĐT từng địa phương.</div>' +
        '<div class="form-group"><label class="form-label">Mức độ nhận thức</label>' +
          '<div class="flex flex-wrap gap-3 text-sm">' +
            '<label><input type="checkbox" class="ex-diff" value="recognize" checked> Nhận biết</label>' +
            '<label><input type="checkbox" class="ex-diff" value="understand" checked> Thông hiểu</label>' +
            '<label><input type="checkbox" class="ex-diff" value="apply" checked> Vận dụng</label>' +
            '<label><input type="checkbox" class="ex-diff" value="apply_high"> Vận dụng cao</label>' +
          '</div></div>' +
        '<div class="form-group"><label class="form-label">Hình thức câu hỏi</label>' +
          '<div class="flex flex-wrap gap-3 text-sm">' +
            '<label><input type="checkbox" class="ex-type" value="multiple_choice" checked> Trắc nghiệm (chấm JS cục bộ)</label>' +
            '<label><input type="checkbox" class="ex-type" value="fill_blank"> Điền đáp án ngắn</label>' +
            '<label><input type="checkbox" class="ex-type" value="essay"> Tự luận (có rubric)</label>' +
          '</div></div>' +
        '<div class="flex items-center gap-3 mt-3">' +
          '<button class="btn btn-primary" id="exGenerateBtn">✨ Sinh đề & Kiểm định</button>' +
          '<button class="btn btn-secondary" id="exCancelBtn" style="display:none;">Hủy yêu cầu</button>' +
          '<button class="btn btn-secondary" id="goArenaBtn">⚡ Đấu trường tốc độ (Offline)</button>' +
        '</div>' +
        '<div id="exGenStatus" class="mt-3"></div>' +
      '</div>';

      // Saved exams bank
      html += '<div class="card"><div class="card-header"><div class="card-title">Bộ đề AI đã tạo & lưu cục bộ (' + savedExams.length + ')</div></div>';
      if (!savedExams.length) {
        html += '<div class="empty-state" style="padding:20px 0;"><div class="text-sm text-secondary">Chưa có bộ đề nào. Hãy cấu hình phía trên để sinh đề đầu tiên (cần API Key trong Cài đặt).</div></div>';
      } else {
        html += '<table class="data-table"><thead><tr><th>Tên đề</th><th>Môn / Lớp</th><th>Số câu</th><th>Kiểm định</th><th>Hành động</th></tr></thead><tbody>';
        for (var i = 0; i < savedExams.length; i++) {
          var ex = savedExams[i];
          var sInfo = Utils.getSubjectInfo(ex.subject);
          var valBadge = ex.validation && ex.validation.passed
            ? '<span class="badge badge-success">Đạt kiểm định AI</span>'
            : '<span class="badge badge-warning">Cần xem lại</span>';
          html += '<tr><td><strong>' + Utils.escapeHtml(ex.title) + '</strong></td>' +
            '<td>' + Utils.escapeHtml(sInfo.shortName) + ' · L' + ex.grade + '</td>' +
            '<td>' + ex.questions.length + ' câu (' + ex.duration + 'p)</td>' +
            '<td>' + valBadge + '</td>' +
            '<td><button class="btn btn-sm btn-primary" data-start-exam="' + ex.id + '">Làm bài (Xáo đề)</button></td></tr>';
        }
        html += '</tbody></table>';
      }
      html += '</div>';

      window.App.UI.renderMain(html);

      var resumeBtn = document.getElementById('resumeExamBtn');
      if (resumeBtn) resumeBtn.addEventListener('click', function () { startExam(active.examId, true); });
      var discardBtn = document.getElementById('discardActiveExamBtn');
      if (discardBtn) discardBtn.addEventListener('click', function () {
        window.App.Storage.saveActiveExamState(null);
        if (window.App.Storage.recordDailyActivity) window.App.Storage.recordDailyActivity();
        if (window.App.Pomodoro) window.App.Pomodoro.updateStreakBadge();
        renderPracticeSetup(params);
      });

      document.getElementById('goArenaBtn').addEventListener('click', function () {
        window.App.Router.navigate('#speed-arena');
      });

      var startBtns = document.querySelectorAll('[data-start-exam]');
      for (var b = 0; b < startBtns.length; b++) {
        startBtns[b].addEventListener('click', function () {
          startExam(this.getAttribute('data-start-exam'), false);
        });
      }

      var genBtn = document.getElementById('exGenerateBtn');
      var cancelBtn = document.getElementById('exCancelBtn');
      var statusEl = document.getElementById('exGenStatus');

      cancelBtn.addEventListener('click', function () {
        window.App.Gemini.cancelActiveRequest();
        statusEl.innerHTML = '<div class="alert alert-warning">Đã hủy yêu cầu sinh đề.</div>';
        cancelBtn.style.display = 'none';
        genBtn.disabled = false;
      });

      genBtn.addEventListener('click', function () {
        var diffs = Array.prototype.slice.call(document.querySelectorAll('.ex-diff:checked')).map(function (c) { return c.value; });
        var types = Array.prototype.slice.call(document.querySelectorAll('.ex-type:checked')).map(function (c) { return c.value; });
        if (!diffs.length) { window.App.UI.toast('Chọn ít nhất 1 mức độ.', 'warning'); return; }
        if (!types.length) { window.App.UI.toast('Chọn ít nhất 1 hình thức câu hỏi.', 'warning'); return; }

        var rawTopics = document.getElementById('exTopics').value.trim();
        var cfg = {
          subject: document.getElementById('exSubject').value,
          grade: Number(document.getElementById('exGrade').value),
          count: Number(document.getElementById('exCount').value),
          duration: Number(document.getElementById('exDuration').value) || 15,
          province: (document.getElementById('exProvince') || {}).value || '',
          examYear: (document.getElementById('exYear') || {}).value || '',
          useRagDocs: Boolean((document.getElementById('exUseRagDocs') || {}).checked),
          topics: rawTopics ? rawTopics.split(',').map(function (x) { return x.trim(); }).filter(Boolean) : [],
          difficulties: diffs,
          questionTypes: types
        };

        genBtn.disabled = true;
        cancelBtn.style.display = 'inline-flex';
        window.App.QuestionGenerator.generateAndValidateExam(cfg, function (msg) {
          statusEl.innerHTML = '<div class="alert alert-info"><span class="spinner"></span><div>' + Utils.escapeHtml(msg) + '</div></div>';
        }).then(function (examRecord) {
          genBtn.disabled = false;
          cancelBtn.style.display = 'none';
          statusEl.innerHTML = '<div class="alert alert-success">✓ Đã tạo và lưu bộ đề "' + Utils.escapeHtml(examRecord.title) + '". Đang mở phòng thi...</div>';
          setTimeout(function () { startExam(examRecord.id, false); }, 500);
        }).catch(function (err) {
          genBtn.disabled = false;
          cancelBtn.style.display = 'none';
          statusEl.innerHTML = '<div class="alert alert-error"><div><strong>Không thể sinh đề:</strong> ' + Utils.escapeHtml(err.message) + '</div></div>';
        });
      });
    });
  }

  function startExam(examId, resume) {
    stopTimer();
    window.App.DB.get('exams', examId).then(function (exam) {
      if (!exam) {
        window.App.UI.toast('Không tìm thấy bộ đề.', 'error');
        renderPracticeSetup();
        return;
      }

      var runExam = (resume && window.App.Storage.getActiveExamState() && window.App.Storage.getActiveExamState().shuffledQuestions)
        ? Object.assign({}, exam, { questions: window.App.Storage.getActiveExamState().shuffledQuestions })
        : buildShuffledExam(exam, true, true);
      exam = runExam;
      var state = (resume && window.App.Storage.getActiveExamState()) || {
        examId: exam.id,
        answers: {},
        flags: {},
        currentIndex: 0,
        endTime: Date.now() + (exam.duration || 15) * 60 * 1000,
        shuffledQuestions: exam.questions
      };
      if (state.examId !== exam.id) {
        state = {
          examId: exam.id,
          answers: {},
          flags: {},
          currentIndex: 0,
          endTime: Date.now() + (exam.duration || 15) * 60 * 1000
        };
      }
      window.App.Storage.saveActiveExamState(state);

      function renderRoom() {
        var Utils = window.App.Utils;
        var q = exam.questions[state.currentIndex];
        var answeredCount = exam.questions.filter(function (it) { return state.answers[it.id] && String(state.answers[it.id]).trim() !== ''; }).length;
        var pct = Math.round((answeredCount / exam.questions.length) * 100);
        var secsLeft = Math.max(0, Math.floor((state.endTime - Date.now()) / 1000));

        window.App.UI.setTopbarTitle('Đang làm bài: ' + exam.title);

        var html = '<div class="card mb-3 flex items-center justify-between flex-wrap gap-3">' +
          '<div><h2 style="font-size:1.1rem;">' + Utils.escapeHtml(exam.title) + '</h2>' +
          '<div class="text-xs text-secondary">Đã trả lời: ' + answeredCount + '/' + exam.questions.length + ' câu • Đã xáo câu & đáp án • Phím tắt: A–D/1–4 chọn, ←/→ chuyển, F đánh dấu</div></div>' +
          '<div class="flex items-center gap-3">' +
            '<div class="exam-timer ' + (secsLeft < 60 ? 'urgent' : '') + '" id="examTimer">⏱ ' + Utils.formatTimer(secsLeft) + '</div>' +
            '<button class="btn btn-primary" id="submitExamBtn">Nộp bài</button>' +
          '</div>' +
        '</div>' +
        '<div class="progress-bar mb-4"><div class="progress-fill" style="width:' + pct + '%;"></div></div>' +
        '<div class="exam-layout">' +
          '<div class="question-card">' +
            '<div class="flex items-center justify-between">' +
              '<div class="flex items-center gap-2">' +
                '<span class="badge badge-primary">Câu ' + (state.currentIndex + 1) + '/' + exam.questions.length + '</span>' +
                '<span class="badge badge-muted">' + (q.points || 1) + ' điểm</span>' +
                '<span class="badge badge-accent">' + Utils.escapeHtml(window.App.Config.DIFFICULTY_LABELS[q.difficulty] || q.difficulty || 'Thông hiểu') + '</span>' +
              '</div>' +
              '<button class="btn btn-sm ' + (state.flags[q.id] ? 'btn-warning' : 'btn-secondary') + '" id="flagQBtn">' + (state.flags[q.id] ? '🚩 Đã đánh dấu' : '⚑ Xem lại sau') + '</button>' +
            '</div>' +
            '<div class="question-text">' + Utils.escapeHtml(q.question) + '</div>';

        // STRICT RULE: NEVER render answer key / solution during exam!
        if (q.type === 'multiple_choice' && q.options) {
          ['A', 'B', 'C', 'D'].forEach(function (k) {
            if (!q.options[k]) return;
            var sel = state.answers[q.id] === k;
            html += '<button class="exam-option ' + (sel ? 'selected' : '') + '" data-pick-opt="' + k + '">' +
              '<span class="exam-option-key">' + k + '</span>' +
              '<span>' + Utils.escapeHtml(q.options[k]) + '</span>' +
            '</button>';
          });
        } else if (q.type === 'fill_blank') {
          html += '<input class="form-input" id="fillAnsInput" value="' + Utils.escapeHtml(state.answers[q.id] || '') + '" placeholder="Nhập đáp án ngắn của bạn...">';
        } else {
          html += '<textarea class="form-textarea" id="essayAnsInput" style="min-height:160px;" placeholder="Trình bày lời giải / bài làm tự luận của bạn...">' + Utils.escapeHtml(state.answers[q.id] || '') + '</textarea>';
        }

        html += '<div class="flex justify-between mt-4">' +
            '<button class="btn btn-secondary" id="prevQBtn" ' + (state.currentIndex === 0 ? 'disabled' : '') + '>← Câu trước</button>' +
            '<button class="btn btn-primary" id="nextQBtn" ' + (state.currentIndex >= exam.questions.length - 1 ? 'disabled' : '') + '>Câu tiếp →</button>' +
          '</div>' +
        '</div>' +
        '<div class="card">' +
          '<div class="card-title text-sm">Danh sách câu hỏi</div>' +
          '<div class="question-nav-grid">';
        for (var i = 0; i < exam.questions.length; i++) {
          var iq = exam.questions[i];
          var cls = 'qnav-btn';
          if (i === state.currentIndex) cls += ' current';
          else if (state.flags[iq.id]) cls += ' flagged';
          else if (state.answers[iq.id] && String(state.answers[iq.id]).trim() !== '') cls += ' answered';
          html += '<button class="' + cls + '" data-jump-q="' + i + '">' + (i + 1) + '</button>';
        }
        html += '</div></div></div>';

        window.App.UI.renderMain(html);

        // Listeners
        var opts = document.querySelectorAll('[data-pick-opt]');
        for (var o = 0; o < opts.length; o++) {
          opts[o].addEventListener('click', function () {
            state.answers[q.id] = this.getAttribute('data-pick-opt');
            window.App.Storage.saveActiveExamState(state);
            renderRoom();
          });
        }
        var fi = document.getElementById('fillAnsInput');
        if (fi) fi.addEventListener('input', function () {
          state.answers[q.id] = this.value;
          window.App.Storage.saveActiveExamState(state);
        });
        var ei = document.getElementById('essayAnsInput');
        if (ei) ei.addEventListener('input', function () {
          state.answers[q.id] = this.value;
          window.App.Storage.saveActiveExamState(state);
        });

        document.getElementById('flagQBtn').addEventListener('click', function () {
          state.flags[q.id] = !state.flags[q.id];
          window.App.Storage.saveActiveExamState(state);
          renderRoom();
        });
        document.getElementById('prevQBtn').addEventListener('click', function () {
          if (state.currentIndex > 0) { state.currentIndex--; window.App.Storage.saveActiveExamState(state); renderRoom(); }
        });
        document.getElementById('nextQBtn').addEventListener('click', function () {
          if (state.currentIndex < exam.questions.length - 1) { state.currentIndex++; window.App.Storage.saveActiveExamState(state); renderRoom(); }
        });
        var jBtns = document.querySelectorAll('[data-jump-q]');
        for (var j = 0; j < jBtns.length; j++) {
          jBtns[j].addEventListener('click', function () {
            state.currentIndex = Number(this.getAttribute('data-jump-q'));
            window.App.Storage.saveActiveExamState(state);
            renderRoom();
          });
        }
        detachExamKeys();
        examKeyHandler = function (ev) {
          var tag = (ev.target && ev.target.tagName) ? ev.target.tagName.toUpperCase() : '';
          if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
          var k = ev.key.toUpperCase();
          var map = { '1': 'A', '2': 'B', '3': 'C', '4': 'D', 'A': 'A', 'B': 'B', 'C': 'C', 'D': 'D' };
          if (q.type === 'multiple_choice' && map[k] && q.options && q.options[map[k]]) {
            state.answers[q.id] = map[k];
            window.App.Storage.saveActiveExamState(state);
            renderRoom();
          } else if (ev.key === 'ArrowRight' && state.currentIndex < exam.questions.length - 1) {
            state.currentIndex++; window.App.Storage.saveActiveExamState(state); renderRoom();
          } else if (ev.key === 'ArrowLeft' && state.currentIndex > 0) {
            state.currentIndex--; window.App.Storage.saveActiveExamState(state); renderRoom();
          } else if (k === 'F') {
            state.flags[q.id] = !state.flags[q.id]; window.App.Storage.saveActiveExamState(state); renderRoom();
          }
        };
        document.addEventListener('keydown', examKeyHandler);

        document.getElementById('submitExamBtn').addEventListener('click', function () {
          if (confirm('Bạn chắc chắn muốn nộp bài ngay?')) finishExam();
        });
      }

      function finishExam() {
        stopTimer();
        var graded = window.App.Grading.gradeDeterministic(exam, state.answers);
        var attempt = {
          id: window.App.Utils.generateId('att'),
          examId: exam.id,
          title: exam.title,
          subject: exam.subject,
          grade: exam.grade,
          score10: graded.score10,
          earned: graded.earned,
          totalMax: graded.totalMax,
          details: graded.details,
          submittedAt: Date.now()
        };
        window.App.Storage.saveActiveExamState(null);
        if (window.App.Storage.recordDailyActivity) window.App.Storage.recordDailyActivity();
        if (window.App.Pomodoro) window.App.Pomodoro.updateStreakBadge();
        Promise.all([
          window.App.DB.put('attempts', attempt),
          window.App.Grading.recordMistakesFromAttempt(exam, graded)
        ]).then(function () {
          renderResult(exam, attempt);
        });
      }

      renderRoom();
      timerId = setInterval(function () {
        var secsLeft = Math.floor((state.endTime - Date.now()) / 1000);
        var el = document.getElementById('examTimer');
        if (el) {
          el.textContent = '⏱ ' + window.App.Utils.formatTimer(secsLeft);
          el.classList.toggle('urgent', secsLeft < 60);
        }
        if (secsLeft <= 0) {
          window.App.UI.toast('Hết giờ làm bài! Hệ thống tự động nộp bài.', 'warning');
          finishExam();
        }
      }, 1000);
    });
  }

  function renderResult(exam, attempt) {
    var Utils = window.App.Utils;
    window.App.UI.setTopbarTitle('Kết quả & Lời giải chi tiết');

    var html = '<div class="hero-banner">' +
      '<div><h1>Điểm của bạn: ' + attempt.score10 + ' / 10</h1>' +
      '<div class="hero-date">' + Utils.escapeHtml(exam.title) + ' • Đạt ' + attempt.earned + '/' + attempt.totalMax + ' điểm chấm tự động</div></div>' +
      '<div class="flex gap-2">' +
        '<button class="btn btn-secondary" id="resGoMistakes">Sổ tay lỗi sai</button>' +
        '<button class="btn btn-primary" id="resBackPractice">Về phòng luyện đề</button>' +
      '</div>' +
    '</div>';

    if (exam.validation && !exam.validation.passed) {
      html += '<div class="alert alert-warning mb-4"><strong>Lưu ý kiểm định:</strong> ' + Utils.escapeHtml(exam.validation.note || 'Có mục cần học sinh rà soát lại.') + '</div>';
    }

    for (var i = 0; i < attempt.details.length; i++) {
      var d = attempt.details[i];
      var badge = d.pendingAI
        ? '<span class="badge badge-accent">Tự luận (đối chiếu rubric)</span>'
        : (d.isCorrect ? '<span class="badge badge-success">✓ Đúng (+' + d.score + ')</span>' : '<span class="badge badge-error">✗ Sai (0/' + d.points + ')</span>');

      html += '<div class="card mb-3">' +
        '<div class="flex items-center justify-between mb-2"><strong>Câu ' + (i + 1) + '</strong>' + badge + '</div>' +
        '<p style="white-space:pre-wrap;">' + Utils.escapeHtml(d.question) + '</p>' +
        '<div class="text-sm mt-2"><strong>Bạn trả lời:</strong> ' + Utils.escapeHtml(d.userAnswer || '(Bỏ trống)') + '</div>' +
        '<div class="text-sm mt-2"><strong>Đáp án chuẩn:</strong> <span style="color:var(--color-success);font-weight:600;">' + Utils.escapeHtml(d.correctAnswer) + '</span></div>' +
        (d.rubric ? '<div class="text-sm text-secondary mt-2"><strong>Rubric:</strong> ' + Utils.escapeHtml(d.rubric) + '</div>' : '') +
        '<div class="formula-box mt-2" style="border-left-color:var(--color-secondary);white-space:pre-wrap;"><strong>Lời giải:</strong>\n' + Utils.escapeHtml(d.solution) + '</div>' +
      '</div>';
    }

    window.App.UI.renderMain(html);
    document.getElementById('resGoMistakes').addEventListener('click', function () { window.App.Router.navigate('#mistakes'); });
    document.getElementById('resBackPractice').addEventListener('click', function () { window.App.Router.navigate('#practice'); });
  }

  /* Offline Speed Arena powered by real self-check MCQs from Knowledge Base */
  function renderSpeedArena() {
    stopTimer();
    var Utils = window.App.Utils;
    window.App.UI.setTopbarTitle('⚡ Đấu trường tốc độ (Offline)');
    window.App.UI.updateRightPanel(null);

    var state = { subject: 'all', pool: [], idx: 0, score: 0, streak: 0, maxStreak: 0, correct: 0, total: 10, running: false, secsLeft: 90 };

    function renderSetup() {
      var html = '<div class="card">' +
        '<h1 style="font-size:1.35rem;margin-bottom:6px;">⚡ Đấu trường tốc độ</h1>' +
        '<p class="text-sm text-secondary mb-4">Hoạt động 100% offline từ kho câu hỏi tự kiểm tra. Trả lời nhanh và đúng liên tiếp để nhân điểm thưởng!</p>' +
        '<div class="grid grid-2 mb-4">' +
          '<div class="form-group"><label class="form-label">Chọn môn</label>' +
            '<select class="form-select" id="arenaSubj">' +
              '<option value="all">Tổng hợp 4 môn</option>' +
              window.App.Config.SUBJECTS.map(function (s) { return '<option value="' + s.id + '">' + s.name + '</option>'; }).join('') +
            '</select></div>' +
          '<div class="form-group"><label class="form-label">Số câu hỏi</label>' +
            '<select class="form-select" id="arenaCount"><option value="10">10 câu (90 giây)</option><option value="15">15 câu (120 giây)</option><option value="20">20 câu (180 giây)</option></select></div>' +
        '</div>' +
        '<button class="btn btn-primary" id="startArenaBtn">Bắt đầu ngay</button>' +
      '</div>';
      window.App.UI.renderMain(html);
      document.getElementById('startArenaBtn').addEventListener('click', function () {
        state.subject = document.getElementById('arenaSubj').value;
        state.total = Number(document.getElementById('arenaCount').value);
        state.secsLeft = state.total === 10 ? 90 : (state.total === 15 ? 120 : 180);
        var src = state.subject === 'all' ? window.App.Knowledge.getAll() : window.App.Knowledge.getBySubject(state.subject);
        var withMcq = src.filter(function (t) { return t.selfCheck && t.selfCheck.options && t.selfCheck.answer; });
        // Shuffle
        for (var i = withMcq.length - 1; i > 0; i--) {
          var j = Math.floor(Math.random() * (i + 1));
          var tmp = withMcq[i]; withMcq[i] = withMcq[j]; withMcq[j] = tmp;
        }
        state.pool = withMcq.slice(0, state.total);
        state.idx = 0; state.score = 0; state.streak = 0; state.maxStreak = 0; state.correct = 0; state.running = true;
        renderQuestion();
        timerId = setInterval(function () {
          state.secsLeft--;
          var el = document.getElementById('arenaTimer');
          if (el) el.textContent = Utils.formatTimer(state.secsLeft);
          if (state.secsLeft <= 0) finishArena();
        }, 1000);
      });
    }

    function renderQuestion() {
      var t = state.pool[state.idx];
      if (!t) { finishArena(); return; }
      var sc = t.selfCheck;
      if (!t._shuffledSc) {
        var sPairs = ['A', 'B', 'C', 'D'].filter(function (k) { return sc.options[k]; }).map(function (k) {
          return { text: sc.options[k], isRight: k === sc.answer };
        });
        var sMix = shuffleArray(sPairs);
        var sOpts = {};
        var sAns = sc.answer;
        for (var si = 0; si < sMix.length; si++) {
          var lb = ['A', 'B', 'C', 'D'][si];
          sOpts[lb] = sMix[si].text;
          if (sMix[si].isRight) sAns = lb;
        }
        t._shuffledSc = { question: sc.question, options: sOpts, answer: sAns, explanation: sc.explanation };
      }
      sc = t._shuffledSc;
      var html = '<div class="arena-scorebar">' +
        '<div class="arena-stat"><div class="arena-stat-val" id="arenaTimer">' + Utils.formatTimer(state.secsLeft) + '</div><div class="text-xs text-muted">Thời gian</div></div>' +
        '<div class="arena-stat"><div class="arena-stat-val" style="color:var(--color-primary);">' + state.score + '</div><div class="text-xs text-muted">Điểm</div></div>' +
        '<div class="arena-stat"><div class="arena-stat-val" style="color:var(--color-warning);">🔥 ' + state.streak + '</div><div class="text-xs text-muted">Chuỗi đúng</div></div>' +
        '<div class="arena-stat"><div class="arena-stat-val">' + (state.idx + 1) + '/' + state.pool.length + '</div><div class="text-xs text-muted">Câu hỏi</div></div>' +
      '</div>' +
      '<div class="question-card">' +
        '<span class="badge badge-muted mb-2">' + Utils.escapeHtml(Utils.getSubjectInfo(t.subject).shortName) + ' · Lớp ' + t.grade + ' · ' + Utils.escapeHtml(t.name) + '</span>' +
        '<div class="question-text">' + Utils.escapeHtml(sc.question) + '</div>' +
        ['A', 'B', 'C', 'D'].map(function (k) {
          return '<button class="exam-option" data-arena-opt="' + k + '"><span class="exam-option-key">' + k + '</span><span>' + Utils.escapeHtml(sc.options[k]) + '</span></button>';
        }).join('') +
      '</div>';
      window.App.UI.renderMain(html);
      var btns = document.querySelectorAll('[data-arena-opt]');
      for (var i = 0; i < btns.length; i++) {
        btns[i].addEventListener('click', function () {
          var pick = this.getAttribute('data-arena-opt');
          if (pick === sc.answer) {
            state.correct++;
            state.streak++;
            state.maxStreak = Math.max(state.maxStreak, state.streak);
            state.score += 10 + Math.min(20, state.streak * 2);
            window.App.UI.toast('Chính xác! +' + (10 + Math.min(20, state.streak * 2)) + ' điểm', 'success');
          } else {
            state.streak = 0;
            window.App.UI.toast('Chưa đúng! Đáp án: ' + sc.answer, 'error');
          }
          state.idx++;
          renderQuestion();
        });
      }
    }

    function finishArena() {
      stopTimer();
      var score10 = state.pool.length ? Math.round((state.correct / state.pool.length) * 100) / 10 : 0;
      window.App.DB.put('attempts', {
        id: Utils.generateId('arena'),
        title: 'Đấu trường tốc độ (' + (state.subject === 'all' ? 'Tổng hợp' : Utils.getSubjectInfo(state.subject).shortName) + ')',
        subject: state.subject === 'all' ? 'toan' : state.subject,
        grade: 9,
        score10: score10,
        earned: state.correct,
        totalMax: state.pool.length,
        submittedAt: Date.now()
      });

      window.App.UI.renderMain('<div class="card empty-state">' +
        '<div class="empty-state-icon">🏆</div>' +
        '<div class="empty-state-title">Hoàn thành Đấu trường tốc độ!</div>' +
        '<p class="text-sm text-secondary mb-4">Đúng <strong>' + state.correct + '/' + state.pool.length + '</strong> câu (' + score10 + '/10) • Điểm thưởng: <strong>' + state.score + '</strong> • Chuỗi đúng cao nhất: <strong>' + state.maxStreak + '</strong></p>' +
        '<button class="btn btn-primary" id="playAgainArena">Chơi lượt mới</button>' +
      '</div>');
      document.getElementById('playAgainArena').addEventListener('click', renderSetup);
    }

    renderSetup();
  }

  return {
    renderPracticeSetup: renderPracticeSetup,
    renderSpeedArena: renderSpeedArena,
    stopTimer: stopTimer
  };
})();
