/* math-renderer.js - Unified KaTeX + Safe Legacy Normalizer + Offline Unicode Fallback */
window.App = window.App || {};

window.App.MathRenderer = (function () {
  var SUPER_MAP = {
    '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
    '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
    '+': '⁺', '-': '⁻', '=': '⁼', '(': '⁽', ')': '⁾',
    'n': 'ⁿ', 'i': 'ⁱ', 'x': 'ˣ'
  };

  var SUB_MAP = {
    '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄',
    '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉',
    '+': '₊', '-': '₋', '=': '₌', '(': '₍', ')': '₎',
    'i': 'ᵢ', 'n': 'ₙ', 'x': 'ₓ', 'a': 'ₐ', 'e': 'ₑ'
  };

  var SYMBOL_MAP = [
    [/\\leq\b/g, ' ≤ '], [/\\le\b/g, ' ≤ '],
    [/\\geq\b/g, ' ≥ '], [/\\ge\b/g, ' ≥ '],
    [/\\neq\b/g, '≠'], [/\\ne\b/g, '≠'],
    [/\\approx\b/g, '≈'],
    [/\\equiv\b/g, '≡'],
    [/\\times\b/g, '×'], [/\\cdot\b/g, '·'], [/\\div\b/g, '÷'], [/\\pm\b/g, '±'],
    [/\\pi\b/g, 'π'], [/\\alpha\b/g, 'α'], [/\\beta\b/g, 'β'],
    [/\\gamma\b/g, 'γ'], [/\\Delta\b/g, 'Δ'], [/\\delta\b/g, 'δ'],
    [/\\theta\b/g, 'θ'], [/\\omega\b/g, 'ω'], [/\\Omega\b/g, 'Ω'],
    [/\\infty\b/g, '∞'],
    [/\\cap\b/g, ' ∩ '], [/\\cup\b/g, ' ∪ '], [/\\subset\b/g, '⊂'],
    [/\\in\b/g, '∈'], [/\\notin\b/g, '∉'], [/\\emptyset\b/g, '∅'],
    [/\\forall\b/g, '∀'], [/\\exists\b/g, '∃'],
    [/\\Rightarrow\b/g, '⇒'], [/\\rightarrow\b/g, '→'], [/\\to\b/g, '→'],
    [/\\Leftrightarrow\b/g, '⇔'],
    [/\\perp\b/g, '⊥'], [/\\parallel\b/g, '∥'], [/\\angle\b/g, '∠'],
    [/\\triangle\b/g, '△'], [/\\circ\b/g, '°'],
    [/\\sin\b/g, 'sin'], [/\\cos\b/g, 'cos'], [/\\tan\b/g, 'tan'], [/\\cot\b/g, 'cot'],
    [/\\log\b/g, 'log'], [/\\ln\b/g, 'ln'],
    [/\\sum\b/g, '∑'], [/\\prod\b/g, '∏'], [/\\int\b/g, '∫'],
    [/\\quad/g, '  '], [/\\qquad/g, '    '], [/\\,/g, ' '],
    [/\\left|\\right|\\left|\\right/g, '']
  ];

  // Recognizes definite LaTeX commands (never matches plain file paths or URLs)
  var DEFINITE_LATEX_RE = /\\(?:sqrt|frac|dfrac|tfrac|leq|le|geq|ge|neq|ne|approx|times|cdot|div|pm|pi|alpha|beta|Delta|delta|theta|Omega|infty|cap|cup|subset|in|notin|Rightarrow|Leftrightarrow|perp|parallel|angle|triangle|circ|sin|cos|tan|cot|sum|widehat|overline|begin|end|text)\b/;

  function toScript(str, map) {
    var out = '';
    for (var i = 0; i < str.length; i++) {
      var ch = str.charAt(i);
      if (!map[ch]) return null;
      out += map[ch];
    }
    return out;
  }

  /* Extract balanced brace content starting at index of '{' */
  function readBalanced(str, startIdx) {
    if (str.charAt(startIdx) !== '{') return null;
    var depth = 0;
    for (var i = startIdx; i < str.length; i++) {
      if (str.charAt(i) === '{') depth++;
      else if (str.charAt(i) === '}') {
        depth--;
        if (depth === 0) {
          return { content: str.slice(startIdx + 1, i), end: i };
        }
      }
    }
    return null;
  }

  /* Safe LaTeX -> readable Unicode converter for offline/fallback rendering */
  function latexToReadable(tex) {
    if (!tex) return '';
    var s = String(tex).trim();

    // Remove display/inline delimiters if passed in
    s = s.replace(/^\\\[|\\\]$/g, '')
         .replace(/^\\\(|\\\)$/g, '')
         .replace(/^\$\$|\$\$$/g, '')
         .replace(/^\$|\$$/g, '')
         .trim();

    // Clean \left, \right, \text{...}, \widehat{...}, \overline{...}
    s = s.replace(/\\(?:left|right)(?=[\(\)\[\]\{\}\|])/g, '');
    s = s.replace(/\\(?:text|mathrm|textbf)\{([^{}]*)\}/g, '$1');
    s = s.replace(/\\widehat\{([^{}]*)\}/g, '∠$1');
    s = s.replace(/\\overline\{([^{}]*)\}/g, '$1');

    // Convert \begin{cases}...\end{cases}
    s = s.replace(/\\begin\{cases\}([\s\S]*?)\\end\{cases\}/g, function (_, inner) {
      return '{ ' + inner.replace(/\\\\/g, ' ; ').replace(/&/g, ' ') + ' }';
    });

    // Iteratively convert nested \sqrt{...} and \frac{...}{...}
    var guard = 0;
    while (guard++ < 8) {
      var changed = false;

      // \sqrt{...}
      var sqIdx = s.indexOf('\\sqrt{');
      if (sqIdx !== -1) {
        var b = readBalanced(s, sqIdx + 5);
        if (b) {
          var inner = b.content.trim();
          var rep = /^[a-zA-Z0-9]$/.test(inner) ? '√' + inner : '√(' + inner + ')';
          s = s.slice(0, sqIdx) + rep + s.slice(b.end + 1);
          changed = true;
        }
      }

      // \frac{a}{b}, \dfrac{a}{b}, \tfrac{a}{b}
      var fm = s.match(/\\[dt]?frac\{/);
      if (fm) {
        var fIdx = fm.index;
        var brace1 = fIdx + fm[0].length - 1;
        var b1 = readBalanced(s, brace1);
        if (b1 && s.charAt(b1.end + 1) === '{') {
          var b2 = readBalanced(s, b1.end + 1);
          if (b2) {
            var num = b1.content.trim();
            var den = b2.content.trim();
            var fRep = (num === '1' && den === '2') ? '½' :
                       (num === '1' && den === '3') ? '⅓' :
                       (num === '1' && den === '4') ? '¼' :
                       ((/^[a-zA-Z0-9]+$/.test(num) ? num : '(' + num + ')') + '/' +
                        (/^[a-zA-Z0-9]+$/.test(den) ? den : '(' + den + ')'));
            s = s.slice(0, fIdx) + fRep + s.slice(b2.end + 1);
            changed = true;
          }
        }
      }

      if (!changed) break;
    }

    // \sum_{i=1}^{n}
    s = s.replace(/\\sum_\{([^{}]*)\}\^\{([^{}]*)\}/g, '∑($1 → $2) ');

    // Symbols
    for (var i = 0; i < SYMBOL_MAP.length; i++) {
      s = s.replace(SYMBOL_MAP[i][0], SYMBOL_MAP[i][1]);
    }

    // Superscripts ^{...} or ^x
    s = s.replace(/\^\{([^{}]+)\}/g, function (m, p1) {
      var u = toScript(p1.trim(), SUPER_MAP);
      return u !== null ? u : '^(' + p1 + ')';
    });
    s = s.replace(/\^([0-9n])/g, function (m, p1) {
      return SUPER_MAP[p1] || m;
    });

    // Subscripts _{...} or _x
    s = s.replace(/_\{([^{}]+)\}/g, function (m, p1) {
      var u = toScript(p1.trim(), SUB_MAP);
      return u !== null ? u : '_(' + p1 + ')';
    });
    s = s.replace(/_([0-9inax])/g, function (m, p1) {
      return SUB_MAP[p1] || m;
    });

    // Strip any stray unescaped braces around single terms
    s = s.replace(/\{([^{}]+)\}/g, '$1');
    return s.replace(/\s{2,}/g, ' ').trim();
  }

  /* Safe normalizer for legacy un-delimited LaTeX inside plain text (preserves code & paths) */
  function normalizeLegacyText(text) {
    if (!text || typeof text !== 'string') return text || '';
    // If already has explicit delimiters, preserve as-is
    if (/(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\$[^$\n]+\$)/.test(text)) {
      return text;
    }
    // Never touch obvious URLs or file paths
    if (/^(https?:\/\/|\.\/|\.\.\/|\/[a-z])/i.test(text.trim())) {
      return text;
    }
    // Wrap only when definite LaTeX commands exist
    if (DEFINITE_LATEX_RE.test(text)) {
      return '\\(' + text.trim() + '\\)';
    }
    return text;
  }

  /* Protect math expressions during Markdown rendering so \ and _ and * are NEVER corrupted */
  function extractMathPlaceholders(rawText) {
    var tokens = [];
    var text = String(rawText || '');

    function store(match) {
      var idx = tokens.length;
      tokens.push(match);
      return '%%MATH_TOK_' + idx + '%%';
    }

    // Protect block math first, then inline math
    text = text.replace(/\$\$[\s\S]+?\$\$/g, store);
    text = text.replace(/\\\[[\s\S]+?\\\]/g, store);
    text = text.replace(/\\\([\s\S]+?\\\)/g, store);
    text = text.replace(/\$(?!\s)[^$\n]+?(?<!\s)\$/g, store);
    return { text: text, tokens: tokens };
  }

  function restoreMathPlaceholders(html, tokens) {
    if (!tokens || !tokens.length) return html;
    return html.replace(/%%MATH_TOK_(\d+)%%/g, function (_, idx) {
      return window.App.Utils.escapeHtml(tokens[Number(idx)] || '');
    });
  }

  /* Check if a DOM node is inside code/pre/script/style/textarea/input */
  function isExcludedNode(node) {
    var el = node.nodeType === 1 ? node : node.parentNode;
    while (el) {
      var tag = (el.tagName || '').toUpperCase();
      if (tag === 'CODE' || tag === 'PRE' || tag === 'SCRIPT' || tag === 'STYLE' ||
          tag === 'TEXTAREA' || tag === 'INPUT' || (el.classList && el.classList.contains('katex'))) {
        return true;
      }
      el = el.parentNode;
    }
    return false;
  }

  /* Apply offline fallback rendering to a single container element */
  function applyOfflineFallback(rootEl) {
    if (!rootEl || typeof document === 'undefined') return;
    var walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, null, false);
    var nodes = [];
    var cur;
    while ((cur = walker.nextNode())) {
      if (cur.nodeValue && !isExcludedNode(cur)) {
        if (/(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\$[^$\n]+\$)/.test(cur.nodeValue) ||
            DEFINITE_LATEX_RE.test(cur.nodeValue)) {
          nodes.push(cur);
        }
      }
    }

    for (var i = 0; i < nodes.length; i++) {
      var tn = nodes[i];
      var val = tn.nodeValue;
      val = val.replace(/\$\$([\s\S]+?)\$\$/g, function (_, m) { return latexToReadable(m); });
      val = val.replace(/\\\[([\s\S]+?)\\\]/g, function (_, m) { return latexToReadable(m); });
      val = val.replace(/\\\(([\s\S]+?)\\\)/g, function (_, m) { return latexToReadable(m); });
      val = val.replace(/\$(?!\s)([^$\n]+?)(?<!\s)\$/g, function (_, m) { return latexToReadable(m); });
      if (DEFINITE_LATEX_RE.test(val)) {
        val = latexToReadable(val);
      }
      tn.nodeValue = val;
    }
  }

  /* Unified render entry point: KaTeX first, clean Unicode fallback offline */
  function render(rootEl, options) {
    if (!rootEl) return;
    var force = options && options.force;
    if (!force && rootEl.getAttribute('data-math-rendered') === '1') return;

    // Step 1: Safe legacy normalization for formula-box nodes without delimiters
    var formulaBoxes = rootEl.querySelectorAll('.formula-box');
    for (var i = 0; i < formulaBoxes.length; i++) {
      var fb = formulaBoxes[i];
      if (fb.querySelector('code')) continue; // skip code blocks
      if (fb.getAttribute('data-norm-done') === '1') continue;
      if (fb.childNodes.length === 1 && fb.firstChild.nodeType === 3) {
        var orig = fb.textContent || '';
        var norm = normalizeLegacyText(orig);
        if (norm !== orig) fb.textContent = norm;
      }
      fb.setAttribute('data-norm-done', '1');
    }

    // Step 2: Render via KaTeX if available online
    var katexReady = typeof window.renderMathInElement === 'function';
    if (katexReady) {
      try {
        window.renderMathInElement(rootEl, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '\\[', right: '\\]', display: true },
            { left: '\\(', right: '\\)', display: false },
            { left: '$', right: '$', display: false }
          ],
          ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code'],
          throwOnError: false,
          strict: false
        });
        // Catch any remaining un-delimited LaTeX in text nodes
        applyOfflineFallback(rootEl);
        rootEl.setAttribute('data-math-rendered', '1');
        return;
      } catch (err) {
        // Fall through to offline Unicode fallback
      }
    }

    // Step 3: Offline readable Unicode fallback (zero raw LaTeX left behind)
    applyOfflineFallback(rootEl);
    rootEl.setAttribute('data-math-rendered', '1');
  }

  /* Mandatory 10 test expressions from Upgrade Spec Part I.E */
  var TEST_EXPRESSIONS = [
    { label: 'Căn bậc hai đơn', latex: '\\(\\sqrt{N}\\)', expected: '√N' },
    { label: 'Căn tổng bình phương', latex: '\\(\\sqrt{a^2+b^2}\\)', expected: '√(a²+b²)' },
    { label: 'Phân số', latex: '\\(\\frac{a+b}{c}\\)', expected: '(a+b)/c' },
    { label: 'Phương trình bậc hai', latex: '\\(x^2-5x+6=0\\)', expected: 'x²-5x+6=0' },
    { label: 'Bất đẳng thức', latex: '\\(x\\leq 10\\)', expected: 'x ≤ 10' },
    { label: 'Giao tập hợp', latex: '\\(A\\cap B\\)', expected: 'A ∩ B' },
    { label: 'Diện tích hình tròn', latex: '\\(\\pi R^2\\)', expected: 'π R²' },
    { label: 'Hệ thức lượng giác', latex: '\\(\\sin^2 x+\\cos^2 x=1\\)', expected: 'sin² x + cos² x = 1' },
    { label: 'Lũy thừa lớn', latex: '\\(2^{10}\\)', expected: '2¹⁰' },
    { label: 'Tổng trung bình cộng', latex: '\\(\\frac{1}{n}\\sum_{i=1}^{n}x_i\\)', expected: '1/n ∑(i=1 → n) xᵢ' }
  ];

  function renderTestPage() {
    var Utils = window.App.Utils;
    window.App.UI.setTopbarTitle('Kiểm thử hiển thị công thức toán');
    var katexStatus = typeof window.renderMathInElement === 'function'
      ? '<span class="badge badge-success">KaTeX Online đã nạp</span>'
      : '<span class="badge badge-warning">Đang dùng Offline Unicode Fallback</span>';

    var html = '<div class="card mb-4">' +
      '<div class="card-header"><div><div class="card-title">Bộ kiểm thử hiển thị công thức (10 biểu thức bắt buộc)</div>' +
      '<div class="card-subtitle">Kiểm tra trong câu văn, bảng, block formula và bảo vệ code block.</div></div>' + katexStatus + '</div>' +
      '<table class="data-table"><thead><tr><th>#</th><th>Mô tả</th><th>Dạng render</th><th>Dạng fallback Unicode</th></tr></thead><tbody>';

    for (var i = 0; i < TEST_EXPRESSIONS.length; i++) {
      var item = TEST_EXPRESSIONS[i];
      html += '<tr><td>' + (i + 1) + '</td><td>' + Utils.escapeHtml(item.label) + '</td>' +
        '<td>' + Utils.escapeHtml(item.latex) + '</td>' +
        '<td><strong>' + Utils.escapeHtml(latexToReadable(item.latex)) + '</strong></td></tr>';
    }
    html += '</tbody></table></div>' +
      '<div class="grid grid-2">' +
        '<div class="card"><div class="card-title mb-2">Kiểm tra trong câu văn & công thức khối</div>' +
          '<p>Căn bậc hai của N là \\(\\sqrt{N}\\) với điều kiện \\(N \\geq 0\\). Phương trình bậc hai có dạng:</p>' +
          '<div class="formula-box">\\[ax^2 + bx + c = 0 \\quad (a \\neq 0)\\]</div>' +
        '</div>' +
        '<div class="card"><div class="card-title mb-2">Kiểm tra bảo vệ mã nguồn & đường dẫn</div>' +
          '<p>Đường dẫn tệp: <code>./js/math-renderer.js</code> (không bị biến dạng).</p>' +
          '<pre class="formula-box"><code>int a = 10 / 2; // không biến dấu / thành căn</code></pre>' +
        '</div>' +
      '</div>';

    var main = document.getElementById('mainContent');
    if (main) {
      main.innerHTML = html;
      main.removeAttribute('data-math-rendered');
      render(main, { force: true });
    }
  }

  return {
    render: render,
    latexToReadable: latexToReadable,
    normalizeLegacyText: normalizeLegacyText,
    extractMathPlaceholders: extractMathPlaceholders,
    restoreMathPlaceholders: restoreMathPlaceholders,
    TEST_EXPRESSIONS: TEST_EXPRESSIONS,
    renderTestPage: renderTestPage
  };
})();
