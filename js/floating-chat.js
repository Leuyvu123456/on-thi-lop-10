/* floating-chat.js - Right-side Floating "Hỏi đáp với AI" Drawer (always available, non-breaking) */
window.App = window.App || {};

window.App.FloatingChat = (function () {
  var THREAD_ID = 'floating_quick_chat';
  var isOpen = false;
  var useRag = true;
  var messages = [];
  var sending = false;

  var QUICK_PROMPTS = [
    { label: 'Giải thích dễ hiểu', text: 'Hãy giải thích thật dễ hiểu và ngắn gọn về nội dung mình đang hỏi:' },
    { label: 'Cho 1 ví dụ', text: 'Cho mình 1 ví dụ minh họa có lời giải ngắn gọn về:' },
    { label: 'Bẫy thi lớp 10', text: 'Nêu các bẫy thường gặp trong đề thi tuyển sinh lớp 10 liên quan đến:' },
    { label: 'Tạo câu hỏi nhanh', text: 'Tạo giúp mình 1 câu trắc nghiệm nhanh kèm đáp án về:' }
  ];

  function getPageContextHint() {
    var hash = (window.location.hash || '#dashboard').replace(/^#/, '');
    var parts = hash.split('/').filter(Boolean);
    if (parts[0] && ['toan', 'van', 'english', 'khtn'].indexOf(parts[0]) !== -1) {
      if (parts[1] === 'topic' && parts[2] && window.App.Knowledge) {
        var t = window.App.Knowledge.getById(parts[2]);
        if (t) return 'Chuyên đề đang xem: ' + t.name + ' (' + window.App.Utils.getSubjectInfo(t.subject).shortName + ' lớp ' + t.grade + ')';
      }
      return 'Đang học môn: ' + window.App.Utils.getSubjectInfo(parts[0]).name;
    }
    if (parts[0] === 'practice') return 'Đang ở Phòng luyện đề AI';
    if (parts[0] === 'library') return 'Đang ở Thư viện tài liệu AI';
    if (parts[0] === 'mistakes') return 'Đang ở Sổ tay lỗi sai';
    if (parts[0] === 'flashcards') return 'Đang ôn Flashcard';
    return 'Sẵn sàng hỏi đáp mọi môn lớp 6–9';
  }

  function loadHistory() {
    return window.App.DB.get('aiThreads', THREAD_ID).then(function (rec) {
      messages = (rec && Array.isArray(rec.messages)) ? rec.messages : [];
      return messages;
    });
  }

  function saveHistory() {
    return window.App.DB.put('aiThreads', {
      id: THREAD_ID,
      title: 'Hỏi đáp nhanh (Drawer)',
      pinned: false,
      messages: messages.slice(-30),
      updatedAt: Date.now()
    });
  }

  function renderMessages() {
    var box = document.getElementById('aiDrawerMessages');
    if (!box) return;
    var Utils = window.App.Utils;
    if (!messages.length) {
      box.innerHTML = '<div class="empty-state" style="padding:28px 10px;">' +
        '<div style="font-size:1.8rem;margin-bottom:8px;">🤖</div>' +
        '<div class="text-sm text-secondary mb-1">Chào bạn! Cần giải thích nhanh công thức, dịch câu hay phân tích đề?</div>' +
        '<div class="text-xs text-muted">Cửa sổ này nổi ngay trên trang hiện tại — bạn không cần thoát bài đang học.</div>' +
      '</div>';
      return;
    }

    var html = '';
    for (var i = 0; i < messages.length; i++) {
      var m = messages[i];
      var citeHtml = '';
      if (m.citations && m.citations.length) {
        citeHtml = '<div class="mt-1 flex flex-wrap gap-1">' + m.citations.map(function (c) {
          return '<span class="badge badge-muted" style="font-size:0.66rem;">📄 ' + Utils.escapeHtml(c.docName) + ' (tr.' + c.page + ')</span>';
        }).join('') + '</div>';
      }
      html += '<div class="chat-msg ' + m.role + '">' +
        (m.role === 'assistant' ? Utils.renderMarkdown(m.text) : Utils.escapeHtml(m.text)) +
        citeHtml +
      '</div>';
    }
    box.innerHTML = html;
    Utils.renderMathInElement(box);
    box.scrollTop = box.scrollHeight;
  }

  function setOpen(nextOpen) {
    isOpen = Boolean(nextOpen);
    var drawer = document.getElementById('aiDrawer');
    var backdrop = document.getElementById('aiDrawerBackdrop');
    var ctxEl = document.getElementById('aiDrawerCtx');
    if (drawer) drawer.classList.toggle('open', isOpen);
    if (backdrop) backdrop.classList.toggle('open', isOpen);
    if (isOpen) {
      if (ctxEl) ctxEl.textContent = getPageContextHint();
      loadHistory().then(renderMessages);
      var input = document.getElementById('aiDrawerInput');
      if (input) setTimeout(function () { input.focus(); }, 220);
    }
  }

  function sendMessage(rawText) {
    if (sending) return;
    var input = document.getElementById('aiDrawerInput');
    var q = (rawText !== undefined ? rawText : (input ? input.value : '')).trim();
    if (!q) return;
    if (input) input.value = '';

    var box = document.getElementById('aiDrawerMessages');
    var statusEl = document.getElementById('aiDrawerStatus');
    sending = true;
    if (statusEl) statusEl.textContent = 'Đang suy nghĩ...';

    messages.push({ role: 'user', text: q });
    renderMessages();

    var temp = document.createElement('div');
    temp.className = 'chat-msg assistant';
    temp.id = 'aiDrawerLoading';
    temp.textContent = 'Đang trả lời...';
    if (box) {
      box.appendChild(temp);
      box.scrollTop = box.scrollHeight;
    }

    var ragPromise = (useRag && window.App.KnowledgeLibrary)
      ? window.App.KnowledgeLibrary.retrieveRelevantChunks(q, { mode: 'all', subject: 'all', limit: 3 })
      : Promise.resolve([]);

    ragPromise.then(function (chunks) {
      var ragText = (chunks && chunks.length && window.App.KnowledgeLibrary)
        ? window.App.KnowledgeLibrary.formatContextForPrompt(chunks)
        : '';

      var pageHint = getPageContextHint();
      var historySlice = messages.slice(-8).map(function (m, idx, arr) {
        var contentText = m.text;
        if (idx === arr.length - 1 && m.role === 'user') {
          var extras = [];
          if (pageHint) extras.push('NGỮ CẢNH TRANG HIỆN TẠI: ' + pageHint);
          if (ragText) extras.push('TRÍCH ĐOẠN TÀI LIỆU THAM KHẢO:\n' + ragText);
          if (extras.length) {
            contentText = extras.join('\n\n') + '\n\nCÂU HỎI HỌC SINH:\n' + m.text;
          }
        }
        return { role: m.role === 'user' ? 'user' : 'model', parts: [{ text: contentText }] };
      });

      return window.App.Gemini.generateText('', {
        contents: historySlice,
        systemInstruction: 'Bạn là gia sư AI nhanh gọn cho học sinh ôn thi tuyển sinh lớp 10 (GDPT 2018 Việt Nam). Dùng delimiter LaTeX \\( ... \\) cho công thức toán/khoa học. Trả lời súc tích, rõ từng bước.'
      }).then(function (reply) {
        var citations = (chunks || []).map(function (ch) { return { docName: ch.docName, page: ch.page }; });
        messages.push({ role: 'assistant', text: reply, citations: citations });
        return saveHistory().then(function () {
          sending = false;
          if (statusEl) statusEl.textContent = 'Sẵn sàng';
          renderMessages();
        });
      });
    }).catch(function (err) {
      sending = false;
      if (statusEl) statusEl.textContent = 'Lỗi';
      var loading = document.getElementById('aiDrawerLoading');
      if (loading) loading.textContent = 'Lỗi: ' + err.message;
    });
  }

  function mount() {
    if (document.getElementById('aiFabBtn')) return;

    var fab = document.createElement('button');
    fab.type = 'button';
    fab.id = 'aiFabBtn';
    fab.className = 'ai-fab';
    fab.title = 'Mở khung hỏi đáp nhanh với AI';
    fab.innerHTML = '<span class="ai-fab-dot"></span><span>💬 Hỏi đáp với AI</span>';

    var backdrop = document.createElement('div');
    backdrop.id = 'aiDrawerBackdrop';
    backdrop.className = 'ai-drawer-backdrop';

    var drawer = document.createElement('aside');
    drawer.id = 'aiDrawer';
    drawer.className = 'ai-drawer';
    drawer.setAttribute('aria-label', 'Khung chat hỏi đáp với AI');
    drawer.innerHTML =
      '<div class="ai-drawer-header">' +
        '<div>' +
          '<div class="ai-drawer-title">💬 Hỏi đáp với AI</div>' +
          '<div class="ai-drawer-sub" id="aiDrawerCtx">Sẵn sàng hỏi đáp mọi môn lớp 6–9</div>' +
        '</div>' +
        '<div class="flex items-center gap-1">' +
          '<button type="button" class="btn btn-sm btn-ghost" id="aiDrawerClearBtn" title="Xóa lịch sử chat nhanh">🗑</button>' +
          '<button type="button" class="btn btn-sm btn-ghost" id="aiDrawerCloseBtn" title="Đóng (Esc)">✕</button>' +
        '</div>' +
      '</div>' +
      '<div class="ai-drawer-toolbar">' +
        '<label class="flex items-center gap-2" style="cursor:pointer;">' +
          '<input type="checkbox" id="aiDrawerRagToggle" checked> <span>Dùng tài liệu RAG</span>' +
        '</label>' +
        '<span class="badge badge-info" id="aiDrawerStatus" style="font-size:0.68rem;">Sẵn sàng</span>' +
      '</div>' +
      '<div class="ai-drawer-chips">' +
        QUICK_PROMPTS.map(function (qp, i) {
          return '<button type="button" class="ai-chip" data-quick-chip="' + i + '">' + qp.label + '</button>';
        }).join('') +
      '</div>' +
      '<div class="ai-drawer-messages" id="aiDrawerMessages"></div>' +
      '<div class="ai-drawer-footer">' +
        '<div class="ai-drawer-input-row">' +
          '<textarea class="form-textarea" id="aiDrawerInput" placeholder="Nhập câu hỏi... (Enter gửi, Shift+Enter xuống dòng)"></textarea>' +
          '<button type="button" class="btn btn-primary btn-sm" id="aiDrawerSendBtn">Gửi</button>' +
        '</div>' +
        '<div class="flex justify-between items-center mt-2 text-xs text-muted">' +
          '<span>Lưu cục bộ · hỗ trợ LaTeX</span>' +
          '<button type="button" class="btn-link" id="aiDrawerOpenFullBtn" style="font-size:0.75rem;">Mở AI Tutor đầy đủ →</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(fab);
    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);

    fab.addEventListener('click', function () { setOpen(!isOpen); });
    backdrop.addEventListener('click', function () { setOpen(false); });
    document.getElementById('aiDrawerCloseBtn').addEventListener('click', function () { setOpen(false); });

    document.getElementById('aiDrawerRagToggle').addEventListener('change', function () {
      useRag = Boolean(this.checked);
    });

    document.getElementById('aiDrawerClearBtn').addEventListener('click', function () {
      if (!messages.length) return;
      if (!window.confirm('Xóa lịch sử hỏi đáp nhanh?')) return;
      messages = [];
      saveHistory().then(renderMessages);
    });

    document.getElementById('aiDrawerOpenFullBtn').addEventListener('click', function () {
      setOpen(false);
      window.App.Router.navigate('#ai-assistant');
    });

    var chipBtns = drawer.querySelectorAll('[data-quick-chip]');
    for (var i = 0; i < chipBtns.length; i++) {
      chipBtns[i].addEventListener('click', function () {
        var idx = Number(this.getAttribute('data-quick-chip'));
        var input = document.getElementById('aiDrawerInput');
        if (input && QUICK_PROMPTS[idx]) {
          input.value = QUICK_PROMPTS[idx].text + ' ';
          input.focus();
        }
      });
    }

    document.getElementById('aiDrawerSendBtn').addEventListener('click', function () { sendMessage(); });
    document.getElementById('aiDrawerInput').addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' && !ev.shiftKey) {
        ev.preventDefault();
        sendMessage();
      }
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && isOpen) setOpen(false);
    });
  }

  function init() {
    mount();
  }

  return {
    init: init,
    open: function () { setOpen(true); },
    close: function () { setOpen(false); },
    toggle: function () { setOpen(!isOpen); }
  };
})();
