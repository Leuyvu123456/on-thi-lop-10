/* assistants.js - 3-Pane AI Tutor Workspace (Threads + RAG Context) + Rubric 10đ Essay Grader + English 6-Step Fixer */
window.App = window.App || {};

window.App.Assistants = (function () {
  var activeTab = 'general';
  var activeThreadId = null;
  var threadSearch = '';
  var tutorCtx = {
    subject: 'toan',
    grade: '9',
    mode: 'explain',
    ragMode: 'off', // 'off' | 'all' | 'selected'
    selectedDocIds: []
  };

  var MODE_LABELS = {
    explain: 'Giải thích dễ hiểu',
    hint: 'Gợi ý từng bước (không lộ đáp án ngay)',
    quiz: 'Tạo câu hỏi nhanh kiểm tra',
    review: 'Phân tích lỗi sai & bẫy đề thi'
  };

  function createThread(title) {
    var id = window.App.Utils.generateId('thr');
    var thread = {
      id: id,
      title: title || 'Cuộc trò chuyện mới',
      pinned: false,
      subject: tutorCtx.subject,
      grade: tutorCtx.grade,
      mode: tutorCtx.mode,
      messages: [],
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
    return window.App.DB.put('aiThreads', thread).then(function () { return thread; });
  }

  function loadThreads() {
    return window.App.DB.getAll('aiThreads').then(function (list) {
      list.sort(function (a, b) {
        if ((a.pinned ? 1 : 0) !== (b.pinned ? 1 : 0)) return b.pinned ? 1 : -1;
        return (b.updatedAt || 0) - (a.updatedAt || 0);
      });
      return list;
    });
  }

  function render() {
    window.App.UI.setTopbarTitle('AI Center – Trợ lý AI Tutor & Chấm tự luận Rubric');
    window.App.UI.updateRightPanel(null);

    var html = '<div class="tabs">' +
      '<button class="tab-btn ' + (activeTab === 'general' ? 'active' : '') + '" data-ai-tab="general">🤖 AI Tutor (3-Pane + RAG)</button>' +
      '<button class="tab-btn ' + (activeTab === 'van' ? 'active' : '') + '" data-ai-tab="van">📝 Chấm tự luận theo Rubric (4 môn)</button>' +
      '<button class="tab-btn ' + (activeTab === 'english' ? 'active' : '') + '" data-ai-tab="english">🌐 Sửa câu Tiếng Anh 6 bước</button>' +
    '</div><div id="aiTabBody"></div>';

    window.App.UI.renderMain(html);
    var tabs = document.querySelectorAll('[data-ai-tab]');
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener('click', function () {
        activeTab = this.getAttribute('data-ai-tab');
        render();
      });
    }

    if (activeTab === 'van') renderRubricGradingTab();
    else if (activeTab === 'english') renderEnglishTab();
    else renderGeneralTab();
  }

  function renderRubricGradingTab() {
    var Utils = window.App.Utils;
    var body = document.getElementById('aiTabBody');
    body.innerHTML = '<div class="card">' +
      '<div class="card-header"><div><div class="card-title">📝 Chấm bài tự luận khách quan theo Rubric 10 điểm</div>' +
      '<div class="card-subtitle">Tự động chọn đúng rubric theo môn (Toán, Ngữ văn, Tiếng Anh, KHTN), cộng kiểm chứng tổng điểm bằng JS cục bộ và báo cáo chuẩn 5 mục (A–E).</div></div></div>' +
      '<div class="grid grid-2">' +
        '<div class="form-group"><label class="form-label">Môn học / Rubric áp dụng</label>' +
          '<select class="form-select" id="grSubject">' +
            '<option value="van">Ngữ văn (7 tiêu chí / 10 điểm)</option>' +
            '<option value="toan">Toán học (6 tiêu chí / 10 điểm)</option>' +
            '<option value="english">Tiếng Anh (6 tiêu chí / 10 điểm)</option>' +
            '<option value="khtn">Khoa học tự nhiên (6 tiêu chí / 10 điểm)</option>' +
            '<option value="general">Rubric chung (6 tiêu chí / 10 điểm)</option>' +
          '</select></div>' +
        '<div class="form-group"><label class="form-label">Tải tệp bài làm (.txt - tùy chọn)</label><input type="file" accept=".txt" class="form-input" id="vanFileInput"></div>' +
      '</div>' +
      '<div class="form-group"><label class="form-label">Đề bài / Yêu cầu</label><input class="form-input" id="vanPromptInput" placeholder="Nhập đầy đủ đề bài hoặc câu hỏi tự luận..."></div>' +
      '<div class="form-group"><label class="form-label">Barem / Đáp án chính thức (nếu có — sẽ được ưu tiên hơn rubric mặc định)</label><textarea class="form-textarea" id="grBaremInput" style="min-height:64px;" placeholder="Để trống để dùng rubric chuẩn của hệ thống..."></textarea></div>' +
      '<div class="form-group"><label class="form-label">Bài làm của học sinh</label><textarea class="form-textarea" id="vanEssayInput" style="min-height:170px;" placeholder="Dán lời giải hoặc bài viết của bạn vào đây..."></textarea></div>' +
      '<button class="btn btn-primary" id="vanGradeBtn">✨ Chấm theo Rubric & Xuất báo cáo A–E</button>' +
      '<div id="vanOutput" class="mt-3"></div>' +
    '</div>';

    document.getElementById('vanFileInput').addEventListener('change', function (ev) {
      var file = ev.target.files && ev.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function (e) {
        document.getElementById('vanEssayInput').value = e.target.result || '';
        window.App.UI.toast('Đã đọc tệp ' + file.name, 'success');
      };
      reader.readAsText(file, 'utf-8');
    });

    document.getElementById('vanGradeBtn').addEventListener('click', function () {
      var subj = document.getElementById('grSubject').value;
      var p = document.getElementById('vanPromptInput').value.trim();
      var b = document.getElementById('grBaremInput').value.trim();
      var e = document.getElementById('vanEssayInput').value.trim();
      if (!p || !e) { window.App.UI.toast('Vui lòng nhập đề bài và nội dung bài làm.', 'warning'); return; }
      var out = document.getElementById('vanOutput');
      out.innerHTML = '<div class="alert alert-info"><span class="spinner"></span><div>Gemini đang thực hiện quy trình chấm 10 bước theo ' + Utils.escapeHtml(window.App.GradingRubrics.getRubric(subj).name) + '...</div></div>';

      window.App.EssayGrader.gradeEssay(subj, p, e, b).then(function (report) {
        out.innerHTML = window.App.EssayGrader.renderReportHtml(report);
        Utils.renderMathInElement(out);
        window.App.DB.put('essayGrades', Object.assign({ id: Utils.generateId('eg'), subject: subj, prompt: p }, report));
      }).catch(function (err) {
        out.innerHTML = '<div class="alert alert-error">' + Utils.escapeHtml(err.message) + '</div>';
      });
    });
  }

  function renderEnglishTab() {
    var Utils = window.App.Utils;
    var body = document.getElementById('aiTabBody');
    body.innerHTML = '<div class="card">' +
      '<div class="card-header"><div><div class="card-title">🌐 Trợ lý Tiếng Anh AI – Sửa lỗi câu 6 bước</div><div class="card-subtitle">Hiển thị: Câu gốc, Câu đã sửa, Vị trí lỗi, Quy tắc, Ví dụ tương tự & Bài tập củng cố.</div></div></div>' +
      '<div class="form-group"><label class="form-label">Câu hoặc đoạn văn tiếng Anh cần kiểm tra</label>' +
        '<textarea class="form-textarea" id="engSentenceInput" style="min-height:110px;" placeholder="Ví dụ: If I am you, I will study more harder."></textarea></div>' +
      '<button class="btn btn-primary" id="engCheckBtn">✨ Kiểm tra & sửa lỗi</button>' +
      '<div id="engOutput" class="mt-3"></div>' +
    '</div>';

    document.getElementById('engCheckBtn').addEventListener('click', function () {
      var s = document.getElementById('engSentenceInput').value.trim();
      if (!s) { window.App.UI.toast('Vui lòng nhập câu tiếng Anh.', 'warning'); return; }
      var out = document.getElementById('engOutput');
      out.innerHTML = '<div class="alert alert-info"><span class="spinner"></span><div>Đang kiểm tra ngữ pháp và cấu trúc...</div></div>';
      window.App.Gemini.generateText(window.App.AIPrompts.buildEnglishCorrection(s), { maxOutputTokens: 1800 })
        .then(function (reply) {
          out.innerHTML = '<div class="ai-response-box"><div class="ai-response-content">' + Utils.renderMarkdown(reply) + '</div></div>';
          Utils.renderMathInElement(out);
        })
        .catch(function (err) {
          out.innerHTML = '<div class="alert alert-error">' + Utils.escapeHtml(err.message) + '</div>';
        });
    });
  }

  function renderGeneralTab() {
    var Utils = window.App.Utils;
    var body = document.getElementById('aiTabBody');
    var libPromise = window.App.KnowledgeLibrary
      ? window.App.KnowledgeLibrary.listDocs()
      : Promise.resolve([]);

    Promise.all([loadThreads(), libPromise]).then(function (results) {
      var threads = results[0];
      var docs = results[1] || [];
      var readyDocs = docs.filter(function (d) { return d && d.chunkCount > 0; });

      if (!threads.length) {
        return createThread('Hỏi đáp ôn thi lớp 10').then(function (t) {
          activeThreadId = t.id;
          renderGeneralTab();
        });
      }

      var currentThread = threads.filter(function (t) { return t.id === activeThreadId; })[0] || threads[0];
      activeThreadId = currentThread.id;
      var msgs = Array.isArray(currentThread.messages) ? currentThread.messages : [];

      var visibleThreads = threadSearch
        ? threads.filter(function (t) { return (t.title || '').toLowerCase().indexOf(threadSearch.toLowerCase()) !== -1; })
        : threads;

      var html = '<div class="ai-3pane">' +
        // Left Pane: History Sidebar
        '<div class="ai-pane ai-threads-pane">' +
          '<button class="btn btn-primary btn-sm mb-2" id="aiNewThreadBtn" style="width:100%;">✚ Cuộc trò chuyện mới</button>' +
          '<input class="form-input mb-2" id="aiThreadSearch" placeholder="Tìm lịch sử..." value="' + Utils.escapeHtml(threadSearch) + '" style="font-size:0.8rem;padding:6px 10px;">' +
          '<div class="ai-thread-list">';
      for (var i = 0; i < visibleThreads.length; i++) {
        var tr = visibleThreads[i];
        html += '<div class="ai-thread-item ' + (tr.id === currentThread.id ? 'active' : '') + '" data-select-thread="' + tr.id + '">' +
          '<div class="ai-thread-title">' + (tr.pinned ? '📌 ' : '') + Utils.escapeHtml(tr.title || 'Không tên') + '</div>' +
          '<div class="ai-thread-actions">' +
            '<button class="ai-mini-btn" data-pin-thread="' + tr.id + '" title="Ghim">📌</button>' +
            '<button class="ai-mini-btn" data-rename-thread="' + tr.id + '" title="Đổi tên">✎</button>' +
            '<button class="ai-mini-btn" data-del-thread="' + tr.id + '" title="Xóa">✕</button>' +
          '</div>' +
        '</div>';
      }
      html += '</div></div>';

      // Center Pane: Main Chat
      html += '<div class="ai-pane ai-chat-pane">' +
        '<div class="ai-chat-head">' +
          '<div><strong>' + Utils.escapeHtml(currentThread.title) + '</strong>' +
          '<div class="text-xs text-secondary">' + Utils.escapeHtml(Utils.getSubjectInfo(tutorCtx.subject).shortName) + ' · Lớp ' + tutorCtx.grade + ' · ' + Utils.escapeHtml(MODE_LABELS[tutorCtx.mode] || tutorCtx.mode) + '</div></div>' +
          '<span class="badge badge-info" id="aiStatusBadge">Sẵn sàng</span>' +
        '</div>' +
        '<div class="chat-log" id="chatLog">';

      if (!msgs.length) {
        html += '<div class="empty-state" style="padding:36px 16px;">' +
          '<div class="text-sm text-secondary mb-2">Đặt câu hỏi về Toán, Ngữ văn, Tiếng Anh hoặc KHTN lớp 6–9.</div>' +
          '<div class="text-xs text-muted">Mẹo: Bật trích xuất tài liệu RAG ở khung bên phải để AI trả lời kèm trích dẫn từ PDF/TXT bạn đã tải lên.</div>' +
        '</div>';
      } else {
        msgs.forEach(function (m) {
          var citationsHtml = '';
          if (m.citations && m.citations.length) {
            citationsHtml = '<div class="ai-citations mt-2">' + m.citations.map(function (c) {
              return '<span class="badge badge-muted" style="font-size:0.68rem;">📄 ' + Utils.escapeHtml(c.docName) + ' (tr.' + c.page + ')</span>';
            }).join(' ') + '</div>';
          }
          html += '<div class="chat-msg ' + m.role + '">' +
            (m.role === 'assistant' ? Utils.renderMarkdown(m.text) : Utils.escapeHtml(m.text)) +
            citationsHtml +
          '</div>';
        });
      }
      html += '</div>' +
        '<div class="flex gap-2 mt-2">' +
          '<input class="form-input" id="chatInput" placeholder="Nhập câu hỏi (Enter để gửi)...">' +
          '<button class="btn btn-primary" id="chatSendBtn">Gửi</button>' +
        '</div>' +
      '</div>';

      // Right Pane: Context & RAG Panel
      html += '<div class="ai-pane ai-ctx-pane">' +
        '<div class="panel-block-title mb-2">Ngữ cảnh AI Tutor</div>' +
        '<div class="form-group"><label class="form-label">Môn học</label>' +
          '<select class="form-select" id="ctxSubject">' +
            window.App.Config.SUBJECTS.map(function (s) {
              return '<option value="' + s.id + '" ' + (tutorCtx.subject === s.id ? 'selected' : '') + '>' + s.name + '</option>';
            }).join('') +
          '</select></div>' +
        '<div class="form-group"><label class="form-label">Khối lớp</label>' +
          '<select class="form-select" id="ctxGrade">' +
            [6, 7, 8, 9].map(function (g) {
              return '<option value="' + g + '" ' + (String(tutorCtx.grade) === String(g) ? 'selected' : '') + '>Lớp ' + g + '</option>';
            }).join('') +
          '</select></div>' +
        '<div class="form-group"><label class="form-label">Chế độ hướng dẫn</label>' +
          '<select class="form-select" id="ctxMode">' +
            Object.keys(MODE_LABELS).map(function (mk) {
              return '<option value="' + mk + '" ' + (tutorCtx.mode === mk ? 'selected' : '') + '>' + MODE_LABELS[mk] + '</option>';
            }).join('') +
          '</select></div>' +
        '<div class="form-group"><label class="form-label">Nguồn tài liệu tham chiếu (RAG)</label>' +
          '<select class="form-select" id="ctxRagMode">' +
            '<option value="off" ' + (tutorCtx.ragMode === 'off' ? 'selected' : '') + '>Tắt (chỉ dùng kiến thức AI)</option>' +
            '<option value="all" ' + (tutorCtx.ragMode === 'all' ? 'selected' : '') + '>Tất cả tài liệu đã tải (' + readyDocs.length + ')</option>' +
            '<option value="selected" ' + (tutorCtx.ragMode === 'selected' ? 'selected' : '') + '>Chọn tài liệu cụ thể</option>' +
          '</select></div>';

      if (tutorCtx.ragMode === 'selected') {
        if (!readyDocs.length) {
          html += '<div class="text-xs text-muted mb-2">Chưa có tài liệu nào có văn bản. <a href="#library" style="color:var(--primary);">Mở Thư viện tài liệu →</a></div>';
        } else {
          html += '<div class="ai-doc-checklist mb-2">';
          readyDocs.forEach(function (d) {
            var checked = tutorCtx.selectedDocIds.indexOf(d.id) !== -1;
            html += '<label class="text-xs flex items-center gap-2 mb-1" style="cursor:pointer;">' +
              '<input type="checkbox" class="ctx-doc-cb" value="' + d.id + '" ' + (checked ? 'checked' : '') + '> ' +
              '<span>' + Utils.escapeHtml(d.name) + ' (' + d.chunkCount + 'c)</span>' +
            '</label>';
          });
          html += '</div>';
        }
      }

      html += '<button class="btn btn-secondary btn-sm mt-2" id="ctxGoLibrary" style="width:100%;">📁 Quản lý tài liệu RAG</button>' +
      '</div></div>';

      body.innerHTML = html;

      var log = document.getElementById('chatLog');
      if (log) {
        Utils.renderMathInElement(log);
        log.scrollTop = log.scrollHeight;
      }

      // Thread controls
      document.getElementById('aiNewThreadBtn').addEventListener('click', function () {
        createThread('Cuộc trò chuyện mới').then(function (t) {
          activeThreadId = t.id;
          renderGeneralTab();
        });
      });

      var searchEl = document.getElementById('aiThreadSearch');
      if (searchEl) {
        searchEl.addEventListener('input', function () {
          threadSearch = searchEl.value;
          renderGeneralTab();
        });
      }

      var selBtns = body.querySelectorAll('[data-select-thread]');
      for (var s = 0; s < selBtns.length; s++) {
        selBtns[s].addEventListener('click', function (ev) {
          if (ev.target && ev.target.closest && ev.target.closest('.ai-thread-actions')) return;
          activeThreadId = this.getAttribute('data-select-thread');
          renderGeneralTab();
        });
      }

      var pinBtns = body.querySelectorAll('[data-pin-thread]');
      for (var p = 0; p < pinBtns.length; p++) {
        pinBtns[p].addEventListener('click', function () {
          var id = this.getAttribute('data-pin-thread');
          var t = threads.filter(function (x) { return x.id === id; })[0];
          if (!t) return;
          t.pinned = !t.pinned;
          t.updatedAt = Date.now();
          window.App.DB.put('aiThreads', t).then(renderGeneralTab);
        });
      }

      var renBtns = body.querySelectorAll('[data-rename-thread]');
      for (var r = 0; r < renBtns.length; r++) {
        renBtns[r].addEventListener('click', function () {
          var id = this.getAttribute('data-rename-thread');
          var t = threads.filter(function (x) { return x.id === id; })[0];
          if (!t) return;
          var nextTitle = window.prompt('Đổi tên cuộc trò chuyện:', t.title);
          if (!nextTitle) return;
          t.title = nextTitle.trim();
          t.updatedAt = Date.now();
          window.App.DB.put('aiThreads', t).then(renderGeneralTab);
        });
      }

      var delBtns = body.querySelectorAll('[data-del-thread]');
      for (var dl = 0; dl < delBtns.length; dl++) {
        delBtns[dl].addEventListener('click', function () {
          var id = this.getAttribute('data-del-thread');
          if (!window.confirm('Xóa cuộc trò chuyện này?')) return;
          window.App.DB.remove('aiThreads', id).then(function () {
            if (activeThreadId === id) activeThreadId = null;
            renderGeneralTab();
          });
        });
      }

      // Context selectors
      document.getElementById('ctxSubject').addEventListener('change', function () { tutorCtx.subject = this.value; });
      document.getElementById('ctxGrade').addEventListener('change', function () { tutorCtx.grade = this.value; });
      document.getElementById('ctxMode').addEventListener('change', function () { tutorCtx.mode = this.value; });
      document.getElementById('ctxRagMode').addEventListener('change', function () {
        tutorCtx.ragMode = this.value;
        renderGeneralTab();
      });
      var docCbs = body.querySelectorAll('.ctx-doc-cb');
      for (var c = 0; c < docCbs.length; c++) {
        docCbs[c].addEventListener('change', function () {
          tutorCtx.selectedDocIds = Array.prototype.slice.call(body.querySelectorAll('.ctx-doc-cb:checked')).map(function (el) { return el.value; });
        });
      }
      document.getElementById('ctxGoLibrary').addEventListener('click', function () {
        window.App.Router.navigate('#library');
      });

      // Send message
      function send() {
        var input = document.getElementById('chatInput');
        var q = input.value.trim();
        if (!q) return;
        input.value = '';
        var badge = document.getElementById('aiStatusBadge');
        if (badge) badge.textContent = 'Đang xử lý...';

        msgs.push({ role: 'user', text: q });
        if (msgs.length === 1 && currentThread.title === 'Cuộc trò chuyện mới') {
          currentThread.title = q.slice(0, 38) + (q.length > 38 ? '…' : '');
        }
        log.innerHTML += '<div class="chat-msg user">' + Utils.escapeHtml(q) + '</div><div class="chat-msg assistant" id="chatTempLoading">Đang suy nghĩ...</div>';
        log.scrollTop = log.scrollHeight;

        var ragPromise = (tutorCtx.ragMode !== 'off' && window.App.KnowledgeLibrary)
          ? window.App.KnowledgeLibrary.retrieveRelevantChunks(q, {
              mode: tutorCtx.ragMode,
              selectedDocIds: tutorCtx.selectedDocIds,
              subject: tutorCtx.ragMode === 'all' ? 'all' : tutorCtx.subject,
              limit: 4
            })
          : Promise.resolve([]);

        ragPromise.then(function (chunks) {
          var ragText = (chunks && chunks.length && window.App.KnowledgeLibrary)
            ? window.App.KnowledgeLibrary.formatContextForPrompt(chunks)
            : '';

          var historySlice = msgs.slice(-8).map(function (m, idx, arr) {
            var contentText = m.text;
            if (idx === arr.length - 1 && m.role === 'user' && ragText) {
              contentText = 'TRÍCH ĐOẠN TÀI LIỆU THAM KHẢO:\n' + ragText + '\n\nCÂU HỎI HỌC SINH:\n' + m.text + '\n\n(Hãy ưu tiên bám sát tài liệu trên nếu liên quan và ghi rõ nguồn tài liệu/trang.)';
            }
            return { role: m.role === 'user' ? 'user' : 'model', parts: [{ text: contentText }] };
          });

          var sysPrompt = 'Bạn là gia sư AI luyện thi tuyển sinh lớp 10 tại Việt Nam (GDPT 2018). ' +
            'Môn: ' + Utils.getSubjectInfo(tutorCtx.subject).name + ', Lớp ' + tutorCtx.grade + '. ' +
            'Chế độ: ' + (MODE_LABELS[tutorCtx.mode] || tutorCtx.mode) + '. ' +
            'Dùng delimiter LaTeX \\( ... \\) cho công thức toán/khoa học. Giải thích ngắn gọn, rõ ràng, chính xác.';

          return window.App.Gemini.generateText('', {
            contents: historySlice,
            systemInstruction: sysPrompt
          }).then(function (reply) {
            var citations = (chunks || []).map(function (ch) {
              return { docName: ch.docName, page: ch.page };
            });
            msgs.push({ role: 'assistant', text: reply, citations: citations });
            currentThread.messages = msgs.slice(-40);
            currentThread.updatedAt = Date.now();
            return window.App.DB.put('aiThreads', currentThread).then(renderGeneralTab);
          });
        }).catch(function (err) {
          var tmp = document.getElementById('chatTempLoading');
          if (tmp) tmp.textContent = 'Lỗi: ' + err.message;
          if (badge) badge.textContent = 'Lỗi';
        });
      }

      document.getElementById('chatSendBtn').addEventListener('click', send);
      document.getElementById('chatInput').addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter') send();
      });
    });
  }

  return { render: render };
})();
