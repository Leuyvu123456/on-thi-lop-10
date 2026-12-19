/* utils.js - Pure helper utilities (ES5/ES6 classic script) */
window.App = window.App || {};

window.App.Utils = {
  escapeHtml: function (str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  },

  removeVietnameseTones: function (str) {
    if (!str) return '';
    return String(str)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase()
      .trim();
  },

  generateId: function (prefix) {
    var p = prefix || 'id';
    return p + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
  },

  debounce: function (fn, delay) {
    var timer = null;
    return function () {
      var args = arguments;
      var ctx = this;
      clearTimeout(timer);
      timer = setTimeout(function () {
        fn.apply(ctx, args);
      }, delay || 200);
    };
  },

  formatDateVi: function (dateInput) {
    var d = dateInput ? new Date(dateInput) : new Date();
    if (isNaN(d.getTime())) return '';
    var days = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];
    var dd = String(d.getDate()).padStart(2, '0');
    var mm = String(d.getMonth() + 1).padStart(2, '0');
    var yyyy = d.getFullYear();
    return days[d.getDay()] + ', ' + dd + '/' + mm + '/' + yyyy;
  },

  formatShortDate: function (dateInput) {
    var d = new Date(dateInput);
    if (isNaN(d.getTime())) return '';
    return String(d.getDate()).padStart(2, '0') + '/' +
      String(d.getMonth() + 1).padStart(2, '0') + '/' +
      d.getFullYear();
  },

  daysUntil: function (dateStr) {
    if (!dateStr) return null;
    var target = new Date(dateStr + 'T00:00:00');
    if (isNaN(target.getTime())) return null;
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  },

  formatTimer: function (seconds) {
    var s = Math.max(0, Math.floor(seconds));
    var m = Math.floor(s / 60);
    var r = s % 60;
    return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
  },

  getSubjectInfo: function (subjectId) {
    var list = window.App.Config.SUBJECTS;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === subjectId) return list[i];
    }
    return list[0];
  },

  /* Safe lightweight Markdown-to-HTML renderer for AI responses */
  renderMarkdown: function (md) {
    if (!md) return '';
    var protectedMath = (window.App.MathRenderer && window.App.MathRenderer.extractMathPlaceholders)
      ? window.App.MathRenderer.extractMathPlaceholders(md)
      : { text: md, tokens: [] };
    var text = this.escapeHtml(protectedMath.text);

    // Code blocks
    text = text.replace(/```[\w-]*\n([\s\S]*?)```/g, function (_, code) {
      return '<pre class="formula-box"><code>' + code + '</code></pre>';
    });

    // Headings
    text = text.replace(/^###\s+(.+)$/gm, '<h4>$1</h4>');
    text = text.replace(/^##\s+(.+)$/gm, '<h3>$1</h3>');
    text = text.replace(/^#\s+(.+)$/gm, '<h3>$1</h3>');

    // Bold & inline code
    text = text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    text = text.replace(/`([^`]+)`/g, '<code class="math-fallback">$1</code>');

    // Lists & paragraphs
    var lines = text.split('\n');
    var html = '';
    var inUl = false;
    var inOl = false;

    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (/^[-*]\s+/.test(line)) {
        if (inOl) { html += '</ol>'; inOl = false; }
        if (!inUl) { html += '<ul>'; inUl = true; }
        html += '<li>' + line.replace(/^[-*]\s+/, '') + '</li>';
      } else if (/^\d+\.\s+/.test(line)) {
        if (inUl) { html += '</ul>'; inUl = false; }
        if (!inOl) { html += '<ol>'; inOl = true; }
        html += '<li>' + line.replace(/^\d+\.\s+/, '') + '</li>';
      } else {
        if (inUl) { html += '</ul>'; inUl = false; }
        if (inOl) { html += '</ol>'; inOl = false; }
        if (line === '') {
          html += '';
        } else if (/^<(h3|h4|pre)/.test(line)) {
          html += line;
        } else {
          html += '<p>' + line + '</p>';
        }
      }
    }
    if (inUl) html += '</ul>';
    if (inOl) html += '</ol>';
    if (window.App.MathRenderer && window.App.MathRenderer.restoreMathPlaceholders) {
      html = window.App.MathRenderer.restoreMathPlaceholders(html, protectedMath.tokens);
    }
    return html;
  },

  /* Render math inside a DOM element via unified MathRenderer (KaTeX + offline fallback) */
  renderMathInElement: function (el) {
    if (!el) return;
    if (window.App.MathRenderer && typeof window.App.MathRenderer.render === 'function') {
      window.App.MathRenderer.render(el, { force: true });
    }
  }
};
