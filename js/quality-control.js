/* quality-control.js - Real Content Quality Audit Dashboard (#quality-control) */
window.App = window.App || {};

window.App.QualityControl = (function () {
  var state = {
    subject: 'all',
    grade: 'all',
    status: 'all',
    query: '',
    selectedId: null
  };

  var PLACEHOLDER_PATTERNS = [
    /Quy tắc cốt lõi của/i,
    /Bài tập minh họa áp dụng kiến thức/i,
    /là nội dung trọng tâm thuộc mạch/i,
    /Xác định dữ kiện và yêu cầu đề bài liên quan đến/i,
    /Chọn đúng định nghĩa\/công thức và kiểm tra điều kiện/i,
    /Trình bày phép tính\/lập luận rõ ràng và kết luận/i,
    /Nhầm lẫn dấu, đơn vị hoặc điều kiện áp dụng khi làm bài về/i,
    /cần được đối chiếu đúng đơn vị, điều kiện xác định và ngữ cảnh/i,
    /Áp dụng đúng phạm vi kiến thức lớp/i
  ];

  function auditTopic(topic) {
    if (!topic) return { status: 'UNVERIFIED', score: 0, issues: ['Không có dữ liệu bài học.'] };
    var blob = JSON.stringify({
      definition: topic.definition,
      formulas: topic.formulas,
      formulaExplain: topic.formulaExplain,
      conditions: topic.conditions,
      example: topic.example,
      commonErrors: topic.commonErrors
    });

    var hits = 0;
    var issues = [];
    for (var i = 0; i < PLACEHOLDER_PATTERNS.length; i++) {
      if (PLACEHOLDER_PATTERNS[i].test(blob)) hits++;
    }

    var hasRealFormula = Array.isArray(topic.formulas) && topic.formulas.some(function (f) {
      return f && !/Quy tắc cốt lõi của/i.test(String(f));
    });
    var hasRealExample = topic.example && topic.example.prompt && !/Bài tập minh họa áp dụng kiến thức/i.test(topic.example.prompt);
    var hasRefs = Array.isArray(topic.references) && topic.references.length > 0;
    var hasSelfCheck = topic.selfCheck && topic.selfCheck.question && !/bước quan trọng cần làm trước khi áp dụng công thức/i.test(topic.selfCheck.question);

    if (hits > 0) issues.push('Chứa ' + hits + ' mẫu câu placeholder chung chung.');
    if (!hasRealFormula) issues.push('Thiếu công thức/quy tắc cụ thể.');
    if (!hasRealExample) issues.push('Thiếu ví dụ có dữ kiện thực tế.');
    if (!hasRefs) issues.push('Thiếu nguồn tham khảo đối chiếu.');
    if (!hasSelfCheck) issues.push('Câu hỏi tự kiểm tra còn là mẫu chung.');

    // Calculate deterministic 100-point score
    var score = 0;
    if (hits === 0) score += 30; // accuracy/non-placeholder base
    if (Array.isArray(topic.objectives) && topic.objectives.length >= 2 && hits === 0) score += 20;
    if (hasRealExample && topic.example.solution && topic.example.solution.length > 60) score += 15;
    if (topic.textbookName && topic.chapter) score += 15;
    if (Array.isArray(topic.commonErrors) && topic.commonErrors.length >= 2 && hits === 0) score += 10;
    if (hasRefs) score += 5;
    if (hasRealFormula && hasSelfCheck) score += 5;

    var status = 'PLACEHOLDER';
    if (topic.verificationStatus === 'VERIFIED' && hits === 0 && hasRealFormula && hasRealExample && hasRefs && score >= 90) {
      status = 'VERIFIED';
    } else if (hits >= 2 || (!hasRealFormula && !hasRealExample)) {
      status = 'PLACEHOLDER';
    } else if (score >= 75) {
      status = 'NEEDS_REVISION';
    } else {
      status = 'UNVERIFIED';
    }

    return {
      status: status,
      score: Math.min(100, score),
      issues: issues,
      placeholderHits: hits,
      hasRealFormula: hasRealFormula,
      hasRealExample: hasRealExample,
      hasRefs: hasRefs
    };
  }

  function statusBadge(status) {
    if (status === 'VERIFIED') return '<span class="badge badge-success">VERIFIED</span>';
    if (status === 'NEEDS_REVISION') return '<span class="badge badge-warning">NEEDS_REVISION</span>';
    if (status === 'PLACEHOLDER') return '<span class="badge badge-danger">PLACEHOLDER</span>';
    if (status === 'INCORRECT') return '<span class="badge badge-danger">INCORRECT</span>';
    return '<span class="badge badge-muted">UNVERIFIED</span>';
  }

  function render() {
    window.App.UI.setTopbarTitle('Content Quality Control – Kiểm định kho kiến thức 6–9');
    window.App.UI.updateRightPanel(null);
    var Utils = window.App.Utils;
    var all = window.App.Knowledge.getAll();

    var rows = all.map(function (t) {
      return { topic: t, audit: auditTopic(t) };
    });

    var counts = { total: rows.length, VERIFIED: 0, NEEDS_REVISION: 0, PLACEHOLDER: 0, INCORRECT: 0, UNVERIFIED: 0 };
    var bySubjGrade = {};
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      counts[r.audit.status] = (counts[r.audit.status] || 0) + 1;
      var k = r.topic.subject + '|' + r.topic.grade;
      if (!bySubjGrade[k]) {
        bySubjGrade[k] = { subject: r.topic.subject, grade: r.topic.grade, total: 0, VERIFIED: 0, NEEDS_REVISION: 0, PLACEHOLDER: 0, INCORRECT: 0, UNVERIFIED: 0 };
      }
      bySubjGrade[k].total++;
      bySubjGrade[k][r.audit.status]++;
    }

    var pctVerified = counts.total ? ((counts.VERIFIED / counts.total) * 100).toFixed(1) : '0.0';

    var filtered = rows.filter(function (r) {
      if (state.subject !== 'all' && r.topic.subject !== state.subject) return false;
      if (state.grade !== 'all' && String(r.topic.grade) !== String(state.grade)) return false;
      if (state.status !== 'all' && r.audit.status !== state.status) return false;
      if (state.query) {
        var q = state.query.toLowerCase();
        if ((r.topic.name || '').toLowerCase().indexOf(q) === -1 && (r.topic.id || '').toLowerCase().indexOf(q) === -1) return false;
      }
      return true;
    });

    var html = '<div class="hero-banner mb-4">' +
      '<div class="hero-greeting">' +
        '<h1>CONTENT QUALITY CONTROL</h1>' +
        '<div class="hero-date">Báo cáo kiểm định thực tế toàn bộ ' + counts.total + ' chuyên đề GDPT 2018 (không tô hồng tiến độ).</div>' +
      '</div>' +
      '<div class="countdown-box">' +
        '<div class="countdown-number">' + pctVerified + '%</div>' +
        '<div><div class="countdown-label">tỷ lệ VERIFIED thực tế</div><div class="text-xs text-muted">' + counts.VERIFIED + '/' + counts.total + ' bài đạt chuẩn</div></div>' +
      '</div>' +
    '</div>';

    // 6 Real Audit KPIs
    html += '<div class="kpi-grid-6 mb-4">' +
      '<div class="kpi-box"><div class="kpi-label">Tổng bài học</div><div class="kpi-value">' + counts.total + '</div><div class="kpi-sub">4 môn · Lớp 6–9</div></div>' +
      '<div class="kpi-box"><div class="kpi-label">Đã kiểm định (VERIFIED)</div><div class="kpi-value" style="color:#34D399;">' + counts.VERIFIED + '</div><div class="kpi-sub">Đạt ≥90đ &amp; có nguồn</div></div>' +
      '<div class="kpi-box"><div class="kpi-label">Cần sửa (NEEDS_REV)</div><div class="kpi-value" style="color:#FBBF24;">' + counts.NEEDS_REVISION + '</div><div class="kpi-sub">75–89 điểm</div></div>' +
      '<div class="kpi-box"><div class="kpi-label">Nội dung mẫu (PLACEHOLDER)</div><div class="kpi-value" style="color:#F87171;">' + counts.PLACEHOLDER + '</div><div class="kpi-sub">Cần biên soạn lại</div></div>' +
      '<div class="kpi-box"><div class="kpi-label">Sai kiến thức (INCORRECT)</div><div class="kpi-value">' + counts.INCORRECT + '</div><div class="kpi-sub">Cảnh báo nghiêm trọng</div></div>' +
      '<div class="kpi-box"><div class="kpi-label">Chưa xác minh (UNVERIFIED)</div><div class="kpi-value">' + counts.UNVERIFIED + '</div><div class="kpi-sub">Thiếu nguồn đối chiếu</div></div>' +
    '</div>';

    // Matrix Summary Table
    var matrixKeys = Object.keys(bySubjGrade).sort();
    html += '<div class="card mb-4">' +
      '<div class="card-header"><div class="card-title">Bảng tổng hợp kiểm định theo Môn &amp; Lớp</div></div>' +
      '<div class="table-scroll"><table class="data-table"><thead><tr>' +
        '<th>Môn</th><th>Lớp</th><th>Tổng</th><th>Đạt</th><th>Cần sửa</th><th>Mẫu</th><th>Sai</th><th>Chưa xác minh</th>' +
      '</tr></thead><tbody>' +
      matrixKeys.map(function (k) {
        var m = bySubjGrade[k];
        return '<tr><td>' + Utils.escapeHtml(Utils.getSubjectInfo(m.subject).shortName) + '</td><td>' + m.grade + '</td><td>' + m.total + '</td>' +
          '<td><strong>' + m.VERIFIED + '</strong></td><td>' + m.NEEDS_REVISION + '</td><td>' + m.PLACEHOLDER + '</td><td>' + m.INCORRECT + '</td><td>' + m.UNVERIFIED + '</td></tr>';
      }).join('') +
      '</tbody></table></div></div>';

    // Filter Toolbar + Detail List
    html += '<div class="card mb-4">' +
      '<div class="lib-toolbar mb-3">' +
        '<input class="form-input" id="qcSearch" placeholder="Tìm tên bài hoặc ID..." value="' + Utils.escapeHtml(state.query) + '" style="flex:1;min-width:180px;">' +
        '<select class="form-select" id="qcSubject" style="width:auto;">' +
          '<option value="all">Mọi môn</option>' +
          window.App.Config.SUBJECTS.map(function (s) {
            return '<option value="' + s.id + '" ' + (state.subject === s.id ? 'selected' : '') + '>' + s.shortName + '</option>';
          }).join('') +
        '</select>' +
        '<select class="form-select" id="qcGrade" style="width:auto;">' +
          '<option value="all">Mọi lớp</option>' +
          [6, 7, 8, 9].map(function (g) {
            return '<option value="' + g + '" ' + (String(state.grade) === String(g) ? 'selected' : '') + '>Lớp ' + g + '</option>';
          }).join('') +
        '</select>' +
        '<select class="form-select" id="qcStatus" style="width:auto;">' +
          '<option value="all">Mọi trạng thái</option>' +
          ['VERIFIED', 'NEEDS_REVISION', 'PLACEHOLDER', 'INCORRECT', 'UNVERIFIED'].map(function (st) {
            return '<option value="' + st + '" ' + (state.status === st ? 'selected' : '') + '>' + st + '</option>';
          }).join('') +
        '</select>' +
      '</div>' +
      '<div class="text-xs text-muted mb-2">Hiển thị ' + Math.min(filtered.length, 60) + '/' + filtered.length + ' bài khớp bộ lọc.</div>' +
      '<div class="table-scroll"><table class="data-table"><thead><tr>' +
        '<th>Bài học</th><th>Môn/Lớp</th><th>Trạng thái</th><th>Điểm</th><th>Vấn đề chính</th><th>Hành động</th>' +
      '</tr></thead><tbody>' +
      filtered.slice(0, 60).map(function (r) {
        var t = r.topic;
        var a = r.audit;
        var hasBackup = Boolean(window.App.Knowledge.getOriginalById && window.App.Knowledge.getOriginalById(t.id) && window.App.VerifiedContent && window.App.VerifiedContent[t.id]);
        return '<tr>' +
          '<td><strong>' + Utils.escapeHtml(t.name) + '</strong><div class="text-xs text-muted">' + Utils.escapeHtml(t.id) + '</div></td>' +
          '<td>' + Utils.escapeHtml(Utils.getSubjectInfo(t.subject).shortName) + ' · L' + t.grade + '</td>' +
          '<td>' + statusBadge(a.status) + '</td>' +
          '<td><strong>' + a.score + '/100</strong></td>' +
          '<td class="text-xs text-secondary">' + Utils.escapeHtml(a.issues.length ? a.issues[0] : 'Đạt chuẩn kiểm định nội bộ') + '</td>' +
          '<td><div class="flex gap-1 flex-wrap">' +
            '<button class="btn btn-sm btn-primary" data-qc-open="' + t.subject + '|' + t.id + '">Xem bài</button>' +
            '<button class="btn btn-sm btn-secondary" data-qc-compare="' + t.id + '">' + (hasBackup ? 'So sánh' : 'Chi tiết') + '</button>' +
          '</div></td>' +
        '</tr>';
      }).join('') +
      '</tbody></table></div></div>';

    if (state.selectedId) {
      var cur = window.App.Knowledge.getById(state.selectedId);
      var orig = window.App.Knowledge.getOriginalById ? window.App.Knowledge.getOriginalById(state.selectedId) : null;
      if (cur) {
        var curAudit = auditTopic(cur);
        html += '<div class="card mb-4" id="qcDetailBox">' +
          '<div class="card-header"><div><div class="card-title">So sánh &amp; Kiểm định: ' + Utils.escapeHtml(cur.name) + '</div>' +
          '<div class="card-subtitle">Trạng thái: ' + curAudit.status + ' · Điểm: ' + curAudit.score + '/100</div></div>' +
          '<button class="btn btn-sm btn-ghost" id="qcCloseDetail">Đóng ✕</button></div>' +
          '<div class="grid grid-2">' +
            '<div class="panel-soft"><div class="text-xs text-muted mb-1">BẢN GỐC BAN ĐẦU (BACKUP)</div>' +
              '<div class="text-xs"><strong>Định nghĩa:</strong> ' + Utils.escapeHtml((orig || cur).definition || '') + '</div>' +
              '<div class="text-xs mt-2"><strong>Công thức:</strong> ' + Utils.escapeHtml(((orig || cur).formulas || []).join(' | ')) + '</div>' +
            '</div>' +
            '<div class="panel-soft"><div class="text-xs text-muted mb-1">BẢN HIỆN TẠI</div>' +
              '<div class="text-xs"><strong>Định nghĩa:</strong> ' + Utils.escapeHtml(cur.definition || '') + '</div>' +
              '<div class="text-xs mt-2"><strong>Nguồn:</strong> ' + Utils.escapeHtml((cur.references || ['Chưa có nguồn tham khảo']).join('; ')) + '</div>' +
              '<div class="text-xs mt-2"><strong>Lỗi còn lại:</strong> ' + Utils.escapeHtml(curAudit.issues.length ? curAudit.issues.join(' • ') : 'Không phát hiện lỗi placeholder.') + '</div>' +
            '</div>' +
          '</div></div>';
      }
    }

    window.App.UI.renderMain(html);

    document.getElementById('qcSubject').addEventListener('change', function () { state.subject = this.value; render(); });
    document.getElementById('qcGrade').addEventListener('change', function () { state.grade = this.value; render(); });
    document.getElementById('qcStatus').addEventListener('change', function () { state.status = this.value; render(); });
    var sq = document.getElementById('qcSearch');
    if (sq) {
      var timer;
      sq.addEventListener('input', function () {
        clearTimeout(timer);
        var val = sq.value;
        timer = setTimeout(function () { state.query = val; render(); }, 180);
      });
    }

    var openBtns = document.querySelectorAll('[data-qc-open]');
    for (var o = 0; o < openBtns.length; o++) {
      openBtns[o].addEventListener('click', function () {
        var parts = this.getAttribute('data-qc-open').split('|');
        window.App.Router.navigate('#' + parts[0] + '/topic/' + parts[1]);
      });
    }

    var cmpBtns = document.querySelectorAll('[data-qc-compare]');
    for (var c = 0; c < cmpBtns.length; c++) {
      cmpBtns[c].addEventListener('click', function () {
        state.selectedId = this.getAttribute('data-qc-compare');
        render();
      });
    }

    var closeDetail = document.getElementById('qcCloseDetail');
    if (closeDetail) closeDetail.addEventListener('click', function () { state.selectedId = null; render(); });
  }

  return {
    auditTopic: auditTopic,
    render: render
  };
})();
