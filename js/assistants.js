/* assistants.js - Rubric-based AI Essay Grader (All 4 Subjects), English 6-Step Fixer & Study Chat */
window.App = window.App || {};

window.App.Assistants = (function () {
  var activeTab = 'van';

  function render() {
    window.App.UI.setTopbarTitle('Trợ lý học tập AI (Chấm Rubric 10đ • Sửa Tiếng Anh • Hỏi đáp)');
    window.App.UI.updateRightPanel(null);

    var html = '<div class="tabs">' +
      '<button class="tab-btn ' + (activeTab === 'van' ? 'active' : '') + '" data-ai-tab="van">📝 Chấm tự luận theo Rubric (4 môn)</button>' +
      '<button class="tab-btn ' + (activeTab === 'english' ? 'active' : '') + '" data-ai-tab="english">🌐 Trợ lý Tiếng Anh AI (Sửa câu 6 bước)</button>' +
      '<button class="tab-btn ' + (activeTab === 'general' ? 'active' : '') + '" data-ai-tab="general">💬 Hỏi đáp học tập</button>' +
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
    window.App.DB.get('chatHistory', 'general_chat').then(function (rec) {
      var msgs = (rec && Array.isArray(rec.messages)) ? rec.messages : [];
      var html = '<div class="card">' +
        '<div class="card-header"><div><div class="card-title">Hỏi đáp học tập cùng Gemini</div><div class="card-subtitle">Lịch sử hội thoại được lưu cục bộ trên trình duyệt.</div></div>' +
        '<button class="btn btn-sm btn-secondary" id="clearChatBtn">Xóa lịch sử</button></div>' +
        '<div class="chat-log" id="chatLog">';
      if (!msgs.length) {
        html += '<div class="text-sm text-secondary" style="text-align:center;padding:24px 0;">Hãy đặt câu hỏi về Toán, Ngữ văn, Tiếng Anh hoặc KHTN lớp 6–9!</div>';
      } else {
        msgs.forEach(function (m) {
          html += '<div class="chat-msg ' + m.role + '">' + (m.role === 'assistant' ? Utils.renderMarkdown(m.text) : Utils.escapeHtml(m.text)) + '</div>';
        });
      }
      html += '</div>' +
        '<div class="flex gap-2">' +
          '<input class="form-input" id="chatInput" placeholder="Nhập câu hỏi của bạn...">' +
          '<button class="btn btn-primary" id="chatSendBtn">Gửi</button>' +
        '</div>' +
      '</div>';
      body.innerHTML = html;
      var log = document.getElementById('chatLog');
      if (log) {
        Utils.renderMathInElement(log);
        log.scrollTop = log.scrollHeight;
      }

      document.getElementById('clearChatBtn').addEventListener('click', function () {
        window.App.DB.put('chatHistory', { id: 'general_chat', messages: [] }).then(renderGeneralTab);
      });

      function send() {
        var input = document.getElementById('chatInput');
        var q = input.value.trim();
        if (!q) return;
        input.value = '';
        msgs.push({ role: 'user', text: q });
        log.innerHTML += '<div class="chat-msg user">' + Utils.escapeHtml(q) + '</div><div class="chat-msg assistant" id="chatTempLoading">Đang suy nghĩ...</div>';
        log.scrollTop = log.scrollHeight;

        var historySlice = msgs.slice(-8).map(function (m) {
          return { role: m.role === 'user' ? 'user' : 'model', parts: [{ text: m.text }] };
        });

        window.App.Gemini.generateText('', {
          contents: historySlice,
          systemInstruction: 'Bạn là gia sư AI luyện thi tuyển sinh lớp 10 tại Việt Nam (GDPT 2018). Dùng delimiter LaTeX \\( ... \\) cho công thức toán. Giải thích ngắn gọn, rõ ràng, chính xác.'
        }).then(function (reply) {
          msgs.push({ role: 'assistant', text: reply });
          window.App.DB.put('chatHistory', { id: 'general_chat', messages: msgs.slice(-30) }).then(renderGeneralTab);
        }).catch(function (err) {
          var tmp = document.getElementById('chatTempLoading');
          if (tmp) tmp.textContent = 'Lỗi: ' + err.message;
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
