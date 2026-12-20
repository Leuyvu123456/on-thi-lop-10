/* knowledge-library.js - TailAdmin File Manager + Local Document Parsing + Keyword RAG */
window.App = window.App || {};

window.App.KnowledgeLibrary = (function () {
  var DEFAULT_FOLDERS = [
    { id: 'folder_toan', name: 'Toán học', subject: 'toan', icon: '📐' },
    { id: 'folder_van', name: 'Ngữ văn', subject: 'van', icon: '📖' },
    { id: 'folder_english', name: 'Tiếng Anh', subject: 'english', icon: '🌐' },
    { id: 'folder_khtn', name: 'Khoa học tự nhiên', subject: 'khtn', icon: '🔬' },
    { id: 'folder_past_exams', name: 'Đề thi các năm', subject: 'all', icon: '📝' },
    { id: 'folder_rubrics', name: 'Đáp án & hướng dẫn chấm', subject: 'all', icon: '✅' },
    { id: 'folder_extra', name: 'Tài liệu bổ sung', subject: 'all', icon: '📚' }
  ];

  var state = {
    folderId: 'all',
    subjectFilter: 'all',
    gradeFilter: 'all',
    typeFilter: 'all',
    query: '',
    previewDocId: null
  };

  var MAX_CHUNK_CHARS = 900;
  var CHUNK_OVERLAP = 120;

  function normalizeText(str) {
    if (!str) return '';
    return String(str)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function tokenize(str) {
    var norm = normalizeText(str);
    if (!norm) return [];
    var raw = norm.split(' ');
    var stop = {
      'va': 1, 'la': 1, 'cua': 1, 'cho': 1, 'cac': 1, 'voi': 1, 'mot': 1,
      'nhung': 1, 'trong': 1, 'khi': 1, 'nay': 1, 'that': 1, 'nhu': 1, 'co': 1,
      'duoc': 1, 'khong': 1, 'the': 1, 'and': 1, 'for': 1, 'with': 1, 'that': 1
    };
    var out = [];
    for (var i = 0; i < raw.length; i++) {
      var tok = raw[i];
      if (tok.length >= 2 && !stop[tok]) out.push(tok);
    }
    return out;
  }

  function chunkText(text, docMeta) {
    var source = String(text || '').replace(/\r\n/g, '\n').trim();
    if (!source) return [];

    // Support explicit page markers like [[PAGE:2]] injected by PDF parser
    var pageBlocks = source.split(/\[\[PAGE:(\d+)\]\]/);
    var segments = [];
    if (pageBlocks.length > 1) {
      if (pageBlocks[0].trim()) segments.push({ page: 1, text: pageBlocks[0].trim() });
      for (var p = 1; p < pageBlocks.length; p += 2) {
        var pgNo = Number(pageBlocks[p]) || 1;
        var pgText = (pageBlocks[p + 1] || '').trim();
        if (pgText) segments.push({ page: pgNo, text: pgText });
      }
    } else {
      segments.push({ page: 1, text: source });
    }

    var chunks = [];
    var chunkIndex = 0;
    for (var s = 0; s < segments.length; s++) {
      var seg = segments[s];
      var content = seg.text;
      var pos = 0;
      while (pos < content.length) {
        var end = Math.min(content.length, pos + MAX_CHUNK_CHARS);
        if (end < content.length) {
          var lastBreak = content.lastIndexOf('\n', end);
          var lastSpace = content.lastIndexOf(' ', end);
          var cut = lastBreak > pos + 300 ? lastBreak : (lastSpace > pos + 300 ? lastSpace : end);
          end = cut;
        }
        var slice = content.slice(pos, end).trim();
        if (slice) {
          chunks.push({
            id: (docMeta && docMeta.id ? docMeta.id : 'doc') + '_c' + chunkIndex,
            index: chunkIndex,
            page: seg.page,
            text: slice
          });
          chunkIndex++;
        }
        if (end >= content.length) break;
        pos = Math.max(pos + 1, end - CHUNK_OVERLAP);
      }
    }
    return chunks;
  }

  function scoreChunk(chunkTextStr, queryTokens) {
    if (!queryTokens.length) return 0;
    var normChunk = normalizeText(chunkTextStr);
    if (!normChunk) return 0;
    var score = 0;
    var matched = 0;
    for (var i = 0; i < queryTokens.length; i++) {
      var tok = queryTokens[i];
      var idx = normChunk.indexOf(tok);
      if (idx !== -1) {
        matched++;
        score += 2;
        // Count limited extra occurrences for relevance
        var extra = 0;
        while ((idx = normChunk.indexOf(tok, idx + tok.length)) !== -1 && extra < 4) {
          score += 0.5;
          extra++;
        }
      }
    }
    if (matched > 1) score += matched * 0.75;
    return score;
  }

  function retrieveRelevantChunks(query, options) {
    options = options || {};
    var limit = Math.max(1, Number(options.limit) || 5);
    var selectedDocIds = Array.isArray(options.selectedDocIds) ? options.selectedDocIds : [];
    var subject = options.subject || 'all';
    var mode = options.mode || 'all'; // 'all' | 'selected'

    return listDocs().then(function (docs) {
      var pool = docs.filter(function (d) {
        if (!d || !Array.isArray(d.chunks) || !d.chunks.length) return false;
        if (mode === 'selected') return selectedDocIds.indexOf(d.id) !== -1;
        if (selectedDocIds.length && mode !== 'all') return selectedDocIds.indexOf(d.id) !== -1;
        if (subject !== 'all' && d.subject && d.subject !== 'all' && d.subject !== subject) return false;
        return true;
      });

      if (!pool.length) return [];

      var qTokens = tokenize(query || '');
      var scored = [];

      for (var i = 0; i < pool.length; i++) {
        var doc = pool[i];
        for (var j = 0; j < doc.chunks.length; j++) {
          var ch = doc.chunks[j];
          var sc = qTokens.length ? scoreChunk(ch.text, qTokens) : (1 - j * 0.01);
          if (sc > 0) {
            scored.push({
              docId: doc.id,
              docName: doc.name,
              docType: doc.type,
              subject: doc.subject,
              grade: doc.grade,
              page: ch.page || 1,
              chunkIndex: ch.index,
              score: Number(sc.toFixed(2)),
              text: ch.text
            });
          }
        }
      }

      // If user explicitly picked specific documents and keyword query had 0 hits, return top chunks from selected docs
      if (!scored.length && mode === 'selected') {
        for (var k = 0; k < pool.length; k++) {
          var d2 = pool[k];
          for (var c2 = 0; c2 < Math.min(2, d2.chunks.length); c2++) {
            scored.push({
              docId: d2.id,
              docName: d2.name,
              docType: d2.type,
              subject: d2.subject,
              grade: d2.grade,
              page: d2.chunks[c2].page || 1,
              chunkIndex: d2.chunks[c2].index,
              score: 0.1,
              text: d2.chunks[c2].text
            });
          }
        }
      }

      scored.sort(function (a, b) { return b.score - a.score; });
      return scored.slice(0, limit);
    });
  }

  function formatContextForPrompt(chunks) {
    if (!chunks || !chunks.length) return '';
    return chunks.map(function (c, i) {
      return '[Tài liệu ' + (i + 1) + ': ' + c.docName + ' | Trang ' + c.page + ']\n' + c.text;
    }).join('\n\n---\n\n');
  }

  function ensureDefaultFolders() {
    if (!window.App.DB) return Promise.resolve(DEFAULT_FOLDERS.slice());
    return window.App.DB.getAll('libraryFolders').then(function (existing) {
      if (existing && existing.length) return existing;
      var tasks = DEFAULT_FOLDERS.map(function (f) {
        return window.App.DB.put('libraryFolders', Object.assign({}, f, { createdAt: Date.now() }));
      });
      return Promise.all(tasks).then(function () { return DEFAULT_FOLDERS.slice(); });
    });
  }

  function listDocs() {
    if (!window.App.DB) return Promise.resolve([]);
    return window.App.DB.getAll('libraryDocs').then(function (docs) {
      docs.sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
      return docs;
    });
  }

  function formatBytes(bytes) {
    var b = Number(bytes) || 0;
    if (b < 1024) return b + ' B';
    if (b < 1024 * 1024) return (b / 1024).toFixed(1) + ' KB';
    return (b / (1024 * 1024)).toFixed(2) + ' MB';
  }

  function detectFileType(file) {
    var name = (file && file.name ? file.name : '').toLowerCase();
    if (name.endsWith('.txt')) return 'txt';
    if (name.endsWith('.md') || name.endsWith('.markdown')) return 'md';
    if (name.endsWith('.pdf')) return 'pdf';
    if (name.endsWith('.docx')) return 'docx';
    if (name.endsWith('.jpg') || name.endsWith('.jpeg') || name.endsWith('.png')) return 'image';
    return 'other';
  }

  function readAsText(file) {
    return new Promise(function (resolve, reject) {
      var r = new FileReader();
      r.onload = function (e) { resolve(String(e.target.result || '')); };
      r.onerror = function () { reject(new Error('Không đọc được nội dung tệp văn bản.')); };
      r.readAsText(file, 'utf-8');
    });
  }

  function readAsArrayBuffer(file) {
    return new Promise(function (resolve, reject) {
      var r = new FileReader();
      r.onload = function (e) { resolve(e.target.result); };
      r.onerror = function () { reject(new Error('Không đọc được dữ liệu nhị phân của tệp.')); };
      r.readAsArrayBuffer(file);
    });
  }

  function readAsDataUrl(file) {
    return new Promise(function (resolve, reject) {
      var r = new FileReader();
      r.onload = function (e) { resolve(String(e.target.result || '')); };
      r.onerror = function () { reject(new Error('Không đọc được hình ảnh.')); };
      r.readAsDataURL(file);
    });
  }

  function extractFromPdf(file) {
    if (typeof window.pdfjsLib === 'undefined') {
      return Promise.resolve({
        text: '',
        status: 'offline_notice',
        note: 'PDF.js chưa tải được (môi trường offline hoặc chặn CDN). Tệp PDF được lưu metadata để quản lý; hãy kết nối mạng hoặc dán nội dung văn bản.'
      });
    }
    return readAsArrayBuffer(file).then(function (buf) {
      if (window.pdfjsLib.GlobalWorkerOptions && !window.pdfjsLib.GlobalWorkerOptions.workerSrc) {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
      }
      return window.pdfjsLib.getDocument({ data: buf }).promise.then(function (pdf) {
        var pages = [];
        var maxPages = Math.min(pdf.numPages, 40);
        var chain = Promise.resolve();
        for (var i = 1; i <= maxPages; i++) {
          (function (pgNo) {
            chain = chain.then(function () {
              return pdf.getPage(pgNo).then(function (page) {
                return page.getTextContent().then(function (tc) {
                  var str = tc.items.map(function (it) { return it.str; }).join(' ');
                  pages.push('[[PAGE:' + pgNo + ']]\n' + str);
                });
              });
            });
          })(i);
        }
        return chain.then(function () {
          var full = pages.join('\n\n').trim();
          var onlyMarkers = full.replace(/\[\[PAGE:\d+\]\]/g, '').trim();
          if (!onlyMarkers) {
            return {
              text: '',
              pageCount: pdf.numPages,
              status: 'scan_notice',
              note: 'PDF này có vẻ là bản scan/hình ảnh (không có lớp văn bản). Hệ thống không giả lập OCR tự động; hãy nhập ghi chú văn bản nếu muốn dùng cho RAG.'
            };
          }
          return {
            text: full,
            pageCount: pdf.numPages,
            status: 'ready',
            note: 'Đã trích xuất văn bản từ ' + maxPages + '/' + pdf.numPages + ' trang PDF bằng PDF.js.'
          };
        });
      });
    }).catch(function (err) {
      return {
        text: '',
        status: 'parse_error',
        note: 'Không thể trích xuất PDF cục bộ: ' + err.message
      };
    });
  }

  function extractFromDocx(file) {
    if (typeof window.mammoth === 'undefined') {
      return Promise.resolve({
        text: '',
        status: 'offline_notice',
        note: 'mammoth.js chưa tải được (môi trường offline hoặc chặn CDN). Tệp DOCX được lưu metadata; hãy kết nối mạng hoặc chuyển sang .TXT/.MD.'
      });
    }
    return readAsArrayBuffer(file).then(function (buf) {
      return window.mammoth.extractRawText({ arrayBuffer: buf }).then(function (res) {
        var txt = (res && res.value ? res.value : '').trim();
        return {
          text: txt,
          status: txt ? 'ready' : 'empty_notice',
          note: txt ? 'Đã trích xuất nội dung DOCX bằng mammoth.js.' : 'Tệp DOCX không có văn bản.'
        };
      });
    }).catch(function (err) {
      return {
        text: '',
        status: 'parse_error',
        note: 'Không thể đọc tệp DOCX: ' + err.message
      };
    });
  }

  function ingestFile(file, meta) {
    meta = meta || {};
    var maxMB = (window.App.Storage && window.App.Storage.getSettings().maxUploadMB) || 20;
    if (file.size > maxMB * 1024 * 1024) {
      return Promise.reject(new Error('Tệp "' + file.name + '" vượt quá giới hạn ' + maxMB + ' MB.'));
    }

    var type = detectFileType(file);
    var docId = window.App.Utils.generateId('doc');
    var promise;

    if (type === 'txt' || type === 'md') {
      promise = readAsText(file).then(function (txt) {
        return {
          text: txt,
          status: txt.trim() ? 'ready' : 'empty_notice',
          note: txt.trim() ? 'Đã trích xuất văn bản cục bộ (100% offline).' : 'Tệp văn bản trống.'
        };
      });
    } else if (type === 'pdf') {
      promise = extractFromPdf(file);
    } else if (type === 'docx') {
      promise = extractFromDocx(file);
    } else if (type === 'image') {
      promise = readAsDataUrl(file).then(function (dataUrl) {
        return {
          text: '',
          previewUrl: file.size <= 3 * 1024 * 1024 ? dataUrl : '',
          status: 'image_only',
          note: 'Ảnh đã được lưu xem trước cục bộ. Ứng dụng static không chạy OCR tự động trên trình duyệt — bạn có thể thêm tóm tắt văn bản thủ công ở khung chi tiết để AI truy xuất.'
        };
      });
    } else {
      promise = Promise.reject(new Error('Định dạng không hỗ trợ: ' + file.name + '. Hỗ trợ TXT, MD, PDF, DOCX, JPG, PNG.'));
    }

    return promise.then(function (res) {
      var chunks = res.text ? chunkText(res.text, { id: docId }) : [];
      var docRecord = {
        id: docId,
        name: file.name,
        type: type,
        size: file.size,
        folderId: meta.folderId || 'folder_extra',
        subject: meta.subject || 'all',
        grade: meta.grade || 'all',
        status: res.status,
        note: res.note || '',
        pageCount: res.pageCount || (chunks.length ? Math.max.apply(null, chunks.map(function (c) { return c.page || 1; })) : 0),
        rawText: res.text ? res.text.slice(0, 60000) : '',
        previewUrl: res.previewUrl || '',
        chunks: chunks,
        chunkCount: chunks.length,
        createdAt: Date.now(),
        updatedAt: Date.now()
      };
      return window.App.DB.put('libraryDocs', docRecord).then(function () { return docRecord; });
    });
  }

  function downloadDoc(doc) {
    var content = doc.rawText || ('Tài liệu: ' + doc.name + '\nGhi chú: ' + (doc.note || ''));
    var blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = doc.name.replace(/\.(pdf|docx|png|jpe?g)$/i, '') + '_extracted.txt';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 100);
  }

  function statusBadge(status) {
    if (status === 'ready') return '<span class="badge badge-success">Sẵn sàng RAG</span>';
    if (status === 'image_only') return '<span class="badge badge-info">Xem trước ảnh</span>';
    if (status === 'offline_notice' || status === 'scan_notice') return '<span class="badge badge-warning">Cần văn bản</span>';
    return '<span class="badge badge-muted">Metadata</span>';
  }

  function render() {
    window.App.UI.setTopbarTitle('Thư viện tài liệu AI (File Manager & RAG cục bộ)');
    window.App.UI.updateRightPanel(null);
    var Utils = window.App.Utils;

    Promise.all([ensureDefaultFolders(), listDocs()]).then(function (results) {
      var folders = results[0];
      var docs = results[1];

      var folderCounts = {};
      var totalSize = 0;
      var totalChunks = 0;
      for (var i = 0; i < docs.length; i++) {
        var d = docs[i];
        totalSize += (d.size || 0);
        totalChunks += (d.chunkCount || 0);
        folderCounts[d.folderId] = (folderCounts[d.folderId] || 0) + 1;
      }

      var filtered = docs.filter(function (d) {
        if (state.folderId !== 'all' && d.folderId !== state.folderId) return false;
        if (state.subjectFilter !== 'all' && d.subject !== state.subjectFilter) return false;
        if (state.gradeFilter !== 'all' && String(d.grade) !== String(state.gradeFilter)) return false;
        if (state.typeFilter !== 'all' && d.type !== state.typeFilter) return false;
        if (state.query) {
          var hay = normalizeText(d.name + ' ' + (d.rawText || '').slice(0, 400));
          if (hay.indexOf(normalizeText(state.query)) === -1) return false;
        }
        return true;
      });

      var previewDoc = state.previewDocId
        ? docs.filter(function (x) { return x.id === state.previewDocId; })[0] || null
        : null;

      var html = '<div class="lib-header-row">' +
        '<div>' +
          '<h1 class="page-heading">AI Knowledge Library</h1>' +
          '<div class="text-sm text-secondary">Quản lý tài liệu ôn thi cục bộ (IndexedDB) · Tự động chia nhỏ đoạn (chunking) cho AI Tutor & Sinh đề RAG.</div>' +
        '</div>' +
        '<div class="flex gap-2">' +
          '<span class="badge badge-info">' + docs.length + ' tệp · ' + totalChunks + ' chunks · ' + formatBytes(totalSize) + '</span>' +
        '</div>' +
      '</div>';

      // Upload Dropzone
      html += '<div class="lib-dropzone mb-4" id="libDropzone">' +
        '<div class="lib-dropzone-icon">📁</div>' +
        '<div class="lib-dropzone-title">Kéo thả nhiều tệp vào đây hoặc chọn từ máy</div>' +
        '<div class="text-xs text-secondary mb-3">Hỗ trợ native: <strong>TXT, MD</strong> · Trích xuất qua CDN khi có mạng: <strong>PDF (PDF.js), DOCX (mammoth.js)</strong> · Xem trước: <strong>JPG, PNG</strong></div>' +
        '<div class="flex flex-wrap gap-2 justify-center items-center mb-3">' +
          '<select class="form-select" id="libUploadFolder" style="width:auto;min-width:170px;">' +
            folders.map(function (f) {
              return '<option value="' + f.id + '" ' + (state.folderId === f.id ? 'selected' : '') + '>' + f.icon + ' ' + Utils.escapeHtml(f.name) + '</option>';
            }).join('') +
          '</select>' +
          '<select class="form-select" id="libUploadSubject" style="width:auto;">' +
            '<option value="all">Môn: Chung</option>' +
            window.App.Config.SUBJECTS.map(function (s) {
              return '<option value="' + s.id + '">' + Utils.escapeHtml(s.shortName) + '</option>';
            }).join('') +
          '</select>' +
          '<select class="form-select" id="libUploadGrade" style="width:auto;">' +
            '<option value="all">Khối: Tất cả</option>' +
            '<option value="6">Lớp 6</option><option value="7">Lớp 7</option><option value="8">Lớp 8</option><option value="9" selected>Lớp 9</option>' +
          '</select>' +
          '<label class="btn btn-primary btn-sm" style="cursor:pointer;">' +
            '⬆ Chọn tệp tải lên' +
            '<input type="file" id="libFileInput" multiple accept=".txt,.md,.pdf,.docx,.jpg,.jpeg,.png" style="display:none;">' +
          '</label>' +
          '<button class="btn btn-secondary btn-sm" id="libPasteNoteBtn">✚ Dán văn bản nhanh</button>' +
        '</div>' +
        '<div id="libUploadStatus"></div>' +
      '</div>';

      // Folders Grid
      html += '<div class="lib-folder-grid mb-4">' +
        '<button class="lib-folder-card ' + (state.folderId === 'all' ? 'active' : '') + '" data-folder-id="all">' +
          '<span class="lib-folder-icon">🗂</span>' +
          '<div class="lib-folder-meta"><div class="lib-folder-name">Tất cả tài liệu</div><div class="lib-folder-count">' + docs.length + ' tệp</div></div>' +
        '</button>' +
        folders.map(function (f) {
          var cnt = folderCounts[f.id] || 0;
          return '<button class="lib-folder-card ' + (state.folderId === f.id ? 'active' : '') + '" data-folder-id="' + f.id + '">' +
            '<span class="lib-folder-icon">' + f.icon + '</span>' +
            '<div class="lib-folder-meta"><div class="lib-folder-name">' + Utils.escapeHtml(f.name) + '</div><div class="lib-folder-count">' + cnt + ' tệp</div></div>' +
          '</button>';
        }).join('') +
      '</div>';

      // Filter Toolbar
      html += '<div class="card mb-4">' +
        '<div class="lib-toolbar mb-3">' +
          '<input class="form-input" id="libSearchInput" placeholder="Tìm tên tệp hoặc nội dung đã trích xuất..." value="' + Utils.escapeHtml(state.query) + '" style="flex:1;min-width:200px;">' +
          '<select class="form-select" id="libFilterSubject" style="width:auto;">' +
            '<option value="all">Mọi môn</option>' +
            window.App.Config.SUBJECTS.map(function (s) {
              return '<option value="' + s.id + '" ' + (state.subjectFilter === s.id ? 'selected' : '') + '>' + s.shortName + '</option>';
            }).join('') +
          '</select>' +
          '<select class="form-select" id="libFilterGrade" style="width:auto;">' +
            '<option value="all">Mọi lớp</option>' +
            [6, 7, 8, 9].map(function (g) {
              return '<option value="' + g + '" ' + (String(state.gradeFilter) === String(g) ? 'selected' : '') + '>Lớp ' + g + '</option>';
            }).join('') +
          '</select>' +
          '<select class="form-select" id="libFilterType" style="width:auto;">' +
            '<option value="all">Mọi định dạng</option>' +
            ['txt', 'md', 'pdf', 'docx', 'image'].map(function (t) {
              return '<option value="' + t + '" ' + (state.typeFilter === t ? 'selected' : '') + '>' + t.toUpperCase() + '</option>';
            }).join('') +
          '</select>' +
        '</div>';

      if (!filtered.length) {
        html += '<div class="empty-state" style="padding:28px 0;">' +
          '<div class="text-sm text-secondary">Chưa có tài liệu nào khớp bộ lọc. Hãy kéo thả tệp TXT/MD/PDF/DOCX hoặc dán văn bản ở phía trên.</div>' +
        '</div>';
      } else {
        html += '<div class="table-scroll"><table class="data-table"><thead><tr>' +
          '<th>Tên tài liệu</th><th>Loại</th><th>Môn / Lớp</th><th>Kích thước</th><th>Chunks</th><th>Trạng thái</th><th>Hành động</th>' +
        '</tr></thead><tbody>';
        for (var j = 0; j < filtered.length; j++) {
          var item = filtered[j];
          var subjLabel = item.subject && item.subject !== 'all' ? Utils.getSubjectInfo(item.subject).shortName : 'Chung';
          var gradeLabel = item.grade && item.grade !== 'all' ? 'L' + item.grade : '6–9';
          html += '<tr>' +
            '<td><button class="btn-link" data-preview-doc="' + item.id + '"><strong>' + Utils.escapeHtml(item.name) + '</strong></button></td>' +
            '<td><span class="badge badge-muted">' + item.type.toUpperCase() + '</span></td>' +
            '<td>' + Utils.escapeHtml(subjLabel) + ' · ' + gradeLabel + '</td>' +
            '<td>' + formatBytes(item.size) + '</td>' +
            '<td>' + (item.chunkCount || 0) + '</td>' +
            '<td>' + statusBadge(item.status) + '</td>' +
            '<td><div class="flex gap-1">' +
              '<button class="btn btn-sm btn-secondary" data-preview-doc="' + item.id + '" title="Xem">👁</button>' +
              '<button class="btn btn-sm btn-secondary" data-download-doc="' + item.id + '" title="Tải bản trích xuất">⬇</button>' +
              '<button class="btn btn-sm btn-danger" data-delete-doc="' + item.id + '" title="Xóa">✕</button>' +
            '</div></td>' +
          '</tr>';
        }
        html += '</tbody></table></div>';
      }
      html += '</div>';

      // Preview / Detail Panel
      if (previewDoc) {
        html += '<div class="card lib-preview-box" id="libPreviewCard">' +
          '<div class="card-header">' +
            '<div><div class="card-title">Chi tiết: ' + Utils.escapeHtml(previewDoc.name) + '</div>' +
            '<div class="card-subtitle">' + Utils.escapeHtml(previewDoc.note || '') + '</div></div>' +
            '<button class="btn btn-sm btn-ghost" id="libClosePreview">Đóng ✕</button>' +
          '</div>' +
          '<div class="grid grid-3 mb-3">' +
            '<div class="form-group"><label class="form-label">Đổi tên tài liệu</label><input class="form-input" id="libEditName" value="' + Utils.escapeHtml(previewDoc.name) + '"></div>' +
            '<div class="form-group"><label class="form-label">Thư mục</label><select class="form-select" id="libEditFolder">' +
              folders.map(function (f) {
                return '<option value="' + f.id + '" ' + (previewDoc.folderId === f.id ? 'selected' : '') + '>' + Utils.escapeHtml(f.name) + '</option>';
              }).join('') +
            '</select></div>' +
            '<div class="form-group"><label class="form-label">Môn học</label><select class="form-select" id="libEditSubject">' +
              '<option value="all" ' + (previewDoc.subject === 'all' ? 'selected' : '') + '>Chung</option>' +
              window.App.Config.SUBJECTS.map(function (s) {
                return '<option value="' + s.id + '" ' + (previewDoc.subject === s.id ? 'selected' : '') + '>' + Utils.escapeHtml(s.shortName) + '</option>';
              }).join('') +
            '</select></div>' +
          '</div>' +
          (previewDoc.previewUrl ? '<div class="mb-3"><img src="' + previewDoc.previewUrl + '" alt="Xem trước ảnh" style="max-height:280px;border-radius:10px;border:1px solid var(--border-color);"></div>' : '') +
          '<div class="form-group"><label class="form-label">Nội dung văn bản dùng cho RAG (' + (previewDoc.chunkCount || 0) + ' chunks)</label>' +
            '<textarea class="form-textarea" id="libEditText" style="min-height:170px;font-family:var(--font-mono);font-size:0.82rem;" placeholder="Nếu là ảnh scan hoặc PDF chưa có lớp văn bản, bạn có thể dán nội dung tóm tắt tại đây để AI trích xuất...">' + Utils.escapeHtml(previewDoc.rawText || '') + '</textarea>' +
          '</div>' +
          '<div class="flex gap-2">' +
            '<button class="btn btn-primary btn-sm" id="libSaveDocMeta">Lưu thay đổi & Tạo lại chunks</button>' +
            '<button class="btn btn-secondary btn-sm" id="libAskAiFromDoc">Hỏi AI với tài liệu này →</button>' +
          '</div>' +
        '</div>';
      }

      window.App.UI.renderMain(html);
      bindEvents(docs);
    });
  }

  function handleFiles(fileList) {
    if (!fileList || !fileList.length) return;
    var statusEl = document.getElementById('libUploadStatus');
    var folderId = (document.getElementById('libUploadFolder') || {}).value || 'folder_extra';
    var subject = (document.getElementById('libUploadSubject') || {}).value || 'all';
    var grade = (document.getElementById('libUploadGrade') || {}).value || 'all';

    var files = Array.prototype.slice.call(fileList);
    if (statusEl) {
      statusEl.innerHTML = '<div class="alert alert-info"><span class="spinner"></span><div>Đang xử lý ' + files.length + ' tệp cục bộ...</div></div>';
    }

    var results = [];
    var errors = [];
    var chain = Promise.resolve();
    files.forEach(function (f) {
      chain = chain.then(function () {
        return ingestFile(f, { folderId: folderId, subject: subject, grade: grade })
          .then(function (doc) { results.push(doc); })
          .catch(function (err) { errors.push(err.message); });
      });
    });

    chain.then(function () {
      if (errors.length) {
        window.App.UI.toast('Có ' + errors.length + ' tệp lỗi: ' + errors[0], 'warning');
      }
      if (results.length) {
        window.App.UI.toast('Đã thêm ' + results.length + ' tài liệu vào thư viện AI.', 'success');
        state.previewDocId = results[0].id;
      }
      render();
    });
  }

  function bindEvents(docs) {
    var dz = document.getElementById('libDropzone');
    var fi = document.getElementById('libFileInput');
    if (fi) {
      fi.addEventListener('change', function () { handleFiles(fi.files); });
    }
    if (dz) {
      dz.addEventListener('dragover', function (e) { e.preventDefault(); dz.classList.add('dragover'); });
      dz.addEventListener('dragleave', function () { dz.classList.remove('dragover'); });
      dz.addEventListener('drop', function (e) {
        e.preventDefault();
        dz.classList.remove('dragover');
        if (e.dataTransfer && e.dataTransfer.files) handleFiles(e.dataTransfer.files);
      });
    }

    var pasteBtn = document.getElementById('libPasteNoteBtn');
    if (pasteBtn) {
      pasteBtn.addEventListener('click', function () {
        var title = window.prompt('Nhập tên ghi chú/tài liệu:', 'Tài liệu ôn tập ' + new Date().toLocaleDateString('vi-VN'));
        if (!title) return;
        var docId = window.App.Utils.generateId('doc');
        var folderId = (document.getElementById('libUploadFolder') || {}).value || 'folder_extra';
        var subject = (document.getElementById('libUploadSubject') || {}).value || 'all';
        var grade = (document.getElementById('libUploadGrade') || {}).value || 'all';
        var doc = {
          id: docId,
          name: title.trim() + '.md',
          type: 'md',
          size: 0,
          folderId: folderId,
          subject: subject,
          grade: grade,
          status: 'empty_notice',
          note: 'Dán nội dung vào ô văn bản bên dưới rồi nhấn Lưu thay đổi.',
          rawText: '',
          chunks: [],
          chunkCount: 0,
          createdAt: Date.now(),
          updatedAt: Date.now()
        };
        window.App.DB.put('libraryDocs', doc).then(function () {
          state.previewDocId = doc.id;
          render();
        });
      });
    }

    var folderBtns = document.querySelectorAll('[data-folder-id]');
    for (var i = 0; i < folderBtns.length; i++) {
      folderBtns[i].addEventListener('click', function () {
        state.folderId = this.getAttribute('data-folder-id');
        render();
      });
    }

    var searchEl = document.getElementById('libSearchInput');
    if (searchEl) {
      var timer;
      searchEl.addEventListener('input', function () {
        clearTimeout(timer);
        var val = searchEl.value;
        timer = setTimeout(function () { state.query = val; render(); }, 180);
      });
    }

    var fsEl = document.getElementById('libFilterSubject');
    if (fsEl) fsEl.addEventListener('change', function () { state.subjectFilter = fsEl.value; render(); });
    var fgEl = document.getElementById('libFilterGrade');
    if (fgEl) fgEl.addEventListener('change', function () { state.gradeFilter = fgEl.value; render(); });
    var ftEl = document.getElementById('libFilterType');
    if (ftEl) ftEl.addEventListener('change', function () { state.typeFilter = ftEl.value; render(); });

    var prevBtns = document.querySelectorAll('[data-preview-doc]');
    for (var p = 0; p < prevBtns.length; p++) {
      prevBtns[p].addEventListener('click', function () {
        state.previewDocId = this.getAttribute('data-preview-doc');
        render();
      });
    }

    var dlBtns = document.querySelectorAll('[data-download-doc]');
    for (var d = 0; d < dlBtns.length; d++) {
      dlBtns[d].addEventListener('click', function () {
        var id = this.getAttribute('data-download-doc');
        var found = docs.filter(function (x) { return x.id === id; })[0];
        if (found) downloadDoc(found);
      });
    }

    var delBtns = document.querySelectorAll('[data-delete-doc]');
    for (var x = 0; x < delBtns.length; x++) {
      delBtns[x].addEventListener('click', function () {
        var id = this.getAttribute('data-delete-doc');
        if (!window.confirm('Xóa tài liệu này khỏi thư viện cục bộ?')) return;
        window.App.DB.remove('libraryDocs', id).then(function () {
          if (state.previewDocId === id) state.previewDocId = null;
          window.App.UI.toast('Đã xóa tài liệu.', 'success');
          render();
        });
      });
    }

    var closePrev = document.getElementById('libClosePreview');
    if (closePrev) closePrev.addEventListener('click', function () { state.previewDocId = null; render(); });

    var saveBtn = document.getElementById('libSaveDocMeta');
    if (saveBtn && state.previewDocId) {
      saveBtn.addEventListener('click', function () {
        var doc = docs.filter(function (z) { return z.id === state.previewDocId; })[0];
        if (!doc) return;
        doc.name = (document.getElementById('libEditName').value || doc.name).trim();
        doc.folderId = document.getElementById('libEditFolder').value;
        doc.subject = document.getElementById('libEditSubject').value;
        doc.rawText = document.getElementById('libEditText').value || '';
        doc.size = doc.size || doc.rawText.length;
        doc.chunks = doc.rawText.trim() ? chunkText(doc.rawText, { id: doc.id }) : [];
        doc.chunkCount = doc.chunks.length;
        if (doc.chunkCount > 0) doc.status = 'ready';
        doc.updatedAt = Date.now();
        window.App.DB.put('libraryDocs', doc).then(function () {
          window.App.UI.toast('Đã lưu và cập nhật ' + doc.chunkCount + ' chunks cho RAG.', 'success');
          render();
        });
      });
    }

    var askBtn = document.getElementById('libAskAiFromDoc');
    if (askBtn) {
      askBtn.addEventListener('click', function () {
        window.App.Router.navigate('#ai-assistant');
      });
    }
  }

  return {
    DEFAULT_FOLDERS: DEFAULT_FOLDERS,
    chunkText: chunkText,
    retrieveRelevantChunks: retrieveRelevantChunks,
    formatContextForPrompt: formatContextForPrompt,
    listDocs: listDocs,
    render: render
  };
})();
