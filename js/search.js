/* search.js - Local Vietnamese diacritic-insensitive Global Search (Ctrl+K) */
window.App = window.App || {};

window.App.Search = (function () {
  var searchIndex = [];
  var indexed = false;

  function buildIndex() {
    if (indexed) return;
    var Utils = window.App.Utils;
    var topics = window.App.Knowledge.getAll();
    searchIndex = topics.map(function (t) {
      var blob = [
        t.name,
        t.category,
        t.subcategory,
        t.definition,
        (t.formulas || []).join(' '),
        (t.examTraps || []).join(' '),
        (t.method || []).join(' ')
      ].join(' ');
      return {
        topic: t,
        nameNorm: Utils.removeVietnameseTones(t.name),
        blobNorm: Utils.removeVietnameseTones(blob)
      };
    });
    indexed = true;
  }

  function query(rawTerm, limit) {
    buildIndex();
    var term = window.App.Utils.removeVietnameseTones(rawTerm || '');
    if (!term) return [];
    var tokens = term.split(/\s+/).filter(Boolean);
    var results = [];

    for (var i = 0; i < searchIndex.length; i++) {
      var entry = searchIndex[i];
      var score = 0;
      var matchedAll = true;
      for (var j = 0; j < tokens.length; j++) {
        var tk = tokens[j];
        if (entry.nameNorm.indexOf(tk) !== -1) {
          score += 10;
          if (entry.nameNorm.indexOf(tk) === 0) score += 4;
        } else if (entry.blobNorm.indexOf(tk) !== -1) {
          score += 3;
        } else {
          matchedAll = false;
          break;
        }
      }
      if (matchedAll) {
        if (entry.topic.grade === 9) score += 1;
        results.push({ topic: entry.topic, score: score });
      }
    }

    results.sort(function (a, b) { return b.score - a.score; });
    return results.slice(0, limit || 24).map(function (r) { return r.topic; });
  }

  function searchNotes(rawTerm) {
    var term = window.App.Utils.removeVietnameseTones(rawTerm || '');
    if (!term) return Promise.resolve([]);
    return window.App.DB.getAll('notes').then(function (notes) {
      return notes.filter(function (n) {
        return n.content && window.App.Utils.removeVietnameseTones(n.content).indexOf(term) !== -1;
      });
    });
  }

  function openModal() {
    var overlay = document.getElementById('searchModal');
    var input = document.getElementById('globalSearchInput');
    if (!overlay || !input) return;
    overlay.classList.remove('hidden');
    input.value = '';
    renderResults('');
    setTimeout(function () { input.focus(); }, 30);
  }

  function closeModal() {
    var overlay = document.getElementById('searchModal');
    if (overlay) overlay.classList.add('hidden');
  }

  function renderResults(term) {
    var box = document.getElementById('searchResultsContainer');
    if (!box) return;
    var Utils = window.App.Utils;
    if (!term || !term.trim()) {
      box.innerHTML = '<div class="empty-state" style="padding:20px 10px;">' +
        '<div class="text-sm text-secondary">Nhập từ khóa có dấu hoặc không dấu. Ví dụ: <code>he pt</code>, <code>viet</code>, <code>duong tron</code>, <code>ohm</code>, <code>an du</code></div>' +
        '</div>';
      return;
    }

    var matches = query(term, 20);
    searchNotes(term).then(function (noteMatches) {
      if (!matches.length && !noteMatches.length) {
        box.innerHTML = '<div class="empty-state" style="padding:20px 10px;">' +
          '<div class="text-sm text-secondary">Không tìm thấy chuyên đề hoặc ghi chú khớp với "' + Utils.escapeHtml(term) + '".</div>' +
          '</div>';
        return;
      }

      var html = '';
      if (matches.length) {
        html += '<div class="text-xs text-muted mb-2" style="font-weight:700;">CHUYÊN ĐỀ (' + matches.length + ')</div>';
        for (var i = 0; i < matches.length; i++) {
          var t = matches[i];
          var subj = Utils.getSubjectInfo(t.subject);
          html += '<button class="search-result-item" data-topic-id="' + Utils.escapeHtml(t.id) + '" data-subject="' + Utils.escapeHtml(t.subject) + '">' +
            '<div class="flex items-center justify-between gap-2">' +
              '<strong style="font-size:0.9rem;">' + Utils.escapeHtml(t.name) + '</strong>' +
              '<span class="badge badge-muted">' + Utils.escapeHtml(subj.shortName) + ' · Lớp ' + t.grade + '</span>' +
            '</div>' +
            '<div class="text-xs text-secondary">' + Utils.escapeHtml(t.category) + '</div>' +
          '</button>';
        }
      }

      if (noteMatches.length) {
        html += '<div class="text-xs text-muted mt-3 mb-2" style="font-weight:700;">GHI CHÚ CÁ NHÂN (' + noteMatches.length + ')</div>';
        for (var n = 0; n < noteMatches.length; n++) {
          var note = noteMatches[n];
          var tp = window.App.Knowledge.getById(note.id);
          if (!tp) continue;
          html += '<button class="search-result-item" data-topic-id="' + Utils.escapeHtml(tp.id) + '" data-subject="' + Utils.escapeHtml(tp.subject) + '">' +
            '<strong style="font-size:0.86rem;">Ghi chú: ' + Utils.escapeHtml(tp.name) + '</strong>' +
            '<div class="text-xs text-secondary">' + Utils.escapeHtml((note.content || '').slice(0, 110)) + '</div>' +
          '</button>';
        }
      }

      box.innerHTML = html;
      var btns = box.querySelectorAll('.search-result-item');
      for (var b = 0; b < btns.length; b++) {
        btns[b].addEventListener('click', function () {
          var tid = this.getAttribute('data-topic-id');
          var sid = this.getAttribute('data-subject');
          closeModal();
          window.App.Router.navigate('#' + sid + '/topic/' + tid);
        });
      }
    });
  }

  function init() {
    var input = document.getElementById('globalSearchInput');
    var debounced = window.App.Utils.debounce(function (val) {
      renderResults(val);
    }, 150);

    if (input) {
      input.addEventListener('input', function () {
        debounced(this.value);
      });
    }

    document.addEventListener('keydown', function (ev) {
      if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'k') {
        ev.preventDefault();
        openModal();
      } else if (ev.key === 'Escape') {
        closeModal();
      }
    });

    var trigger = document.getElementById('searchTriggerBtn');
    if (trigger) trigger.addEventListener('click', openModal);
    var closeBtn = document.getElementById('closeSearchModal');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    var overlay = document.getElementById('searchModal');
    if (overlay) {
      overlay.addEventListener('click', function (ev) {
        if (ev.target === overlay) closeModal();
      });
    }
  }

  return {
    init: init,
    query: query,
    openModal: openModal,
    closeModal: closeModal
  };
})();
