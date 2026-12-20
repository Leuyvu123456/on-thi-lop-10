/* ui.js - Shared UI chrome: Toast, Confirm Modal, Sidebar Tree, Right Panel */
window.App = window.App || {};

window.App.UI = (function () {
  function toast(message, type) {
    var container = document.getElementById('toastContainer');
    if (!container) return;
    var el = document.createElement('div');
    el.className = 'toast ' + (type || 'info');
    el.textContent = message;
    container.appendChild(el);
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 3600);
  }

  function setTopbarTitle(title) {
    var el = document.getElementById('topbarTitle');
    if (el) el.textContent = title || window.App.Config.APP_NAME;
  }

  function renderMain(html) {
    var main = document.getElementById('mainContent');
    if (!main) return;
    main.innerHTML = html;
    main.removeAttribute('data-math-rendered');
    window.App.Utils.renderMathInElement(main);
  }

  function buildSidebarTree() {
    var container = document.getElementById('sidebarKnowledgeTree');
    if (!container) return;
    var Utils = window.App.Utils;
    var subjects = window.App.Config.SUBJECTS;
    var html = '<div class="nav-group-title" style="padding-left:6px;">CÂY KIẾN THỨC (6–9)</div>';

    for (var s = 0; s < subjects.length; s++) {
      var subj = subjects[s];
      html += '<div class="tree-node">' +
        '<button class="tree-btn" data-toggle-subj="' + subj.id + '">' +
          '<span class="tree-arrow" id="arrow-subj-' + subj.id + '">▸</span>' +
          '<span>' + subj.icon + ' ' + Utils.escapeHtml(subj.shortName) + '</span>' +
        '</button>' +
        '<div class="tree-children" id="children-subj-' + subj.id + '">';
      for (var g = 0; g < subj.grades.length; g++) {
        var gr = subj.grades[g];
        html += '<button class="tree-btn" data-nav-subj="' + subj.id + '" data-nav-grade="' + gr + '">' +
          '<span style="width:14px;"></span>Lớp ' + gr + (gr === 9 ? ' ★' : '') +
        '</button>';
      }
      html += '</div></div>';
    }
    container.innerHTML = html;

    var toggleBtns = container.querySelectorAll('[data-toggle-subj]');
    for (var i = 0; i < toggleBtns.length; i++) {
      toggleBtns[i].addEventListener('click', function () {
        var sid = this.getAttribute('data-toggle-subj');
        var ch = document.getElementById('children-subj-' + sid);
        var ar = document.getElementById('arrow-subj-' + sid);
        if (ch) ch.classList.toggle('open');
        if (ar) ar.classList.toggle('open');
      });
    }

    var navBtns = container.querySelectorAll('[data-nav-subj]');
    for (var j = 0; j < navBtns.length; j++) {
      navBtns[j].addEventListener('click', function () {
        var sid = this.getAttribute('data-nav-subj');
        var gr = this.getAttribute('data-nav-grade');
        window.App.Router.navigate('#' + sid + '/grade/' + gr);
      });
    }
  }

  function updateRightPanel(currentTopic) {
    var panel = document.getElementById('rightPanelContent');
    if (!panel) return;
    var Utils = window.App.Utils;
    var totalCount = window.App.Knowledge.countBySubject().total;

    Promise.all([
      window.App.Storage.getProgressMap(),
      window.App.DB.getAll('flashcards'),
      currentTopic ? window.App.Storage.getNote(currentTopic.id) : Promise.resolve(null)
    ]).then(function (results) {
      var progressMap = results[0];
      var cards = results[1];
      var noteObj = results[2];

      var learned = 0;
      for (var k in progressMap) {
        if (progressMap[k] && progressMap[k].status === 'mastered') learned++;
      }
      var pct = totalCount ? Math.round((learned / totalCount) * 100) : 0;

      var now = Date.now();
      var dueCount = cards.filter(function (c) { return !c.nextReview || c.nextReview <= now; }).length;

      var badge = document.getElementById('flashcardDueBadge');
      if (badge) {
        badge.textContent = dueCount;
        badge.style.display = dueCount > 0 ? 'inline-block' : 'none';
      }

      var html = '';
      html += '<div class="panel-block" style="border-color:rgba(70,95,255,0.4);background:rgba(70,95,255,0.08);">' +
        '<div class="panel-block-title" style="color:var(--text-primary);">Hỏi đáp nhanh cùng AI</div>' +
        '<div class="text-xs text-secondary mb-2">Mở khung chat nổi ngay tại trang này để hỏi công thức, lời giải hoặc tài liệu RAG.</div>' +
        '<div class="flex gap-2">' +
          '<button class="btn btn-sm btn-primary" id="rpOpenFloatingChat" style="flex:1;">💬 Hỏi đáp với AI</button>' +
          '<button class="btn btn-sm btn-secondary" id="rpOpenGuide" title="Hướng dẫn sử dụng">❓</button>' +
        '</div>' +
      '</div>';

      html += '<div class="panel-block">' +
        '<div class="panel-block-title">Tiến độ tổng thể</div>' +
        '<div class="flex justify-between text-sm mb-2"><span>Đã hoàn thành</span><strong>' + learned + '/' + totalCount + ' (' + pct + '%)</strong></div>' +
        '<div class="progress-bar"><div class="progress-fill" style="width:' + pct + '%;"></div></div>' +
      '</div>';

      html += '<div class="panel-block">' +
        '<div class="panel-block-title">Flashcard cần ôn</div>' +
        '<div class="flex items-center justify-between">' +
          '<span class="text-sm">' + (dueCount > 0 ? 'Có <strong>' + dueCount + '</strong> thẻ đến hạn.' : 'Không có thẻ đến hạn.') + '</span>' +
          '<button class="btn btn-sm btn-secondary" id="rpGoFlashcards">Ôn ngay</button>' +
        '</div>' +
      '</div>';

      var noteKey = currentTopic ? currentTopic.id : '__quick_note__';
      var noteLabel = currentTopic ? 'Ghi chú: ' + currentTopic.name : 'Ghi chú nhanh';
      html += '<div class="panel-block">' +
        '<div class="panel-block-title">' + Utils.escapeHtml(noteLabel.slice(0, 34)) + '</div>' +
        '<textarea class="form-textarea" id="rpQuickNote" style="min-height:92px;" placeholder="Ghi nhanh công thức, ý cần nhớ...">' + Utils.escapeHtml(noteObj ? noteObj.content : '') + '</textarea>' +
        '<div class="flex justify-between items-center mt-2">' +
          '<span class="text-xs text-muted" id="rpNoteStatus">Tự lưu cục bộ</span>' +
          '<button class="btn btn-sm btn-primary" id="rpSaveNote">Lưu</button>' +
        '</div>' +
      '</div>';

      if (currentTopic) {
        var rel = window.App.Knowledge.findRelatedTopics(currentTopic);
        if (rel.length) {
          html += '<div class="panel-block"><div class="panel-block-title">Kiến thức liên quan</div>';
          for (var i = 0; i < rel.length; i++) {
            var rt = rel[i];
            html += '<button class="tree-btn" style="padding:5px 6px;" data-rp-topic="' + Utils.escapeHtml(rt.id) + '" data-rp-subj="' + Utils.escapeHtml(rt.subject) + '">' +
              '• ' + Utils.escapeHtml(rt.name) + ' <span class="text-xs text-muted" style="margin-left:auto;">L' + rt.grade + '</span>' +
            '</button>';
          }
          html += '</div>';
        }
      }

      panel.innerHTML = html;

      var chatBtn = document.getElementById('rpOpenFloatingChat');
      if (chatBtn) chatBtn.addEventListener('click', function () {
        if (window.App.FloatingChat) window.App.FloatingChat.open();
      });
      var guideBtn = document.getElementById('rpOpenGuide');
      if (guideBtn) guideBtn.addEventListener('click', function () {
        window.App.Router.navigate('#guide');
      });
      var fcBtn = document.getElementById('rpGoFlashcards');
      if (fcBtn) fcBtn.addEventListener('click', function () { window.App.Router.navigate('#flashcards'); });

      var saveBtn = document.getElementById('rpSaveNote');
      var noteInput = document.getElementById('rpQuickNote');
      var noteStatus = document.getElementById('rpNoteStatus');
      if (saveBtn && noteInput) {
        saveBtn.addEventListener('click', function () {
          window.App.Storage.saveNote(noteKey, noteInput.value).then(function () {
            if (noteStatus) noteStatus.textContent = 'Đã lưu lúc ' + new Date().toLocaleTimeString('vi-VN');
            toast('Đã lưu ghi chú.', 'success');
          });
        });
      }

      if (!currentTopic) {
        window.App.Storage.getNote('__quick_note__').then(function (gn) {
          if (gn && noteInput && !noteInput.value) noteInput.value = gn.content || '';
        });
      }

      var relBtns = panel.querySelectorAll('[data-rp-topic]');
      for (var r = 0; r < relBtns.length; r++) {
        relBtns[r].addEventListener('click', function () {
          window.App.Router.navigate('#' + this.getAttribute('data-rp-subj') + '/topic/' + this.getAttribute('data-rp-topic'));
        });
      }
    });
  }

  function initChrome() {
    var sidebar = document.getElementById('sidebar');
    var backdrop = document.getElementById('mobileBackdrop');
    var toggleSidebar = document.getElementById('toggleSidebarBtn');
    var rightPanel = document.getElementById('rightPanel');
    var toggleRight = document.getElementById('toggleRightPanelBtn');
    var themeBtn = document.getElementById('themeToggleBtn');

    var savedTheme = window.App.Storage.getTheme();
    window.App.Storage.setTheme(savedTheme);
    if (themeBtn) themeBtn.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

    if (window.App.Storage.lsGet(window.App.Config.LOCAL_KEYS.SIDEBAR_COLLAPSED, '0') === '1' && sidebar) {
      sidebar.classList.add('collapsed');
    }
    if (window.App.Storage.lsGet(window.App.Config.LOCAL_KEYS.RIGHT_PANEL_HIDDEN, '0') === '1' && rightPanel) {
      rightPanel.classList.add('hidden');
    }

    if (toggleSidebar && sidebar) {
      toggleSidebar.addEventListener('click', function () {
        if (window.innerWidth <= 820) {
          sidebar.classList.toggle('mobile-open');
          if (backdrop) backdrop.classList.toggle('open');
        } else {
          sidebar.classList.toggle('collapsed');
          window.App.Storage.lsSet(window.App.Config.LOCAL_KEYS.SIDEBAR_COLLAPSED, sidebar.classList.contains('collapsed') ? '1' : '0');
        }
      });
    }

    if (backdrop && sidebar) {
      backdrop.addEventListener('click', function () {
        sidebar.classList.remove('mobile-open');
        backdrop.classList.remove('open');
      });
    }

    if (toggleRight && rightPanel) {
      toggleRight.addEventListener('click', function () {
        rightPanel.classList.toggle('hidden');
        window.App.Storage.lsSet(window.App.Config.LOCAL_KEYS.RIGHT_PANEL_HIDDEN, rightPanel.classList.contains('hidden') ? '1' : '0');
      });
    }

    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        var cur = window.App.Storage.getTheme();
        var next = window.App.Storage.setTheme(cur === 'dark' ? 'light' : 'dark');
        themeBtn.textContent = next === 'dark' ? '☀️' : '🌙';
      });
    }

    // Collapsible TailAdmin sidebar groups
    var groupToggles = document.querySelectorAll('[data-group-toggle]');
    for (var g = 0; g < groupToggles.length; g++) {
      groupToggles[g].addEventListener('click', function () {
        var grp = this.parentNode;
        if (grp) grp.classList.toggle('open');
      });
    }

    // Sidebar nav buttons
    var navItems = document.querySelectorAll('.nav-item[data-route]');
    for (var i = 0; i < navItems.length; i++) {
      navItems[i].addEventListener('click', function () {
        window.App.Router.navigate('#' + this.getAttribute('data-route'));
        if (window.innerWidth <= 820 && sidebar) {
          sidebar.classList.remove('mobile-open');
          if (backdrop) backdrop.classList.remove('open');
        }
      });
    }

    var settings = window.App.Storage.getSettings();
    document.documentElement.style.setProperty('--reading-font-size', (settings.readingFontSize || 16) + 'px');

    buildSidebarTree();
    updateRightPanel(null);
  }

  return {
    toast: toast,
    setTopbarTitle: setTopbarTitle,
    renderMain: renderMain,
    updateRightPanel: updateRightPanel,
    initChrome: initChrome
  };
})();
