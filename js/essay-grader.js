/* essay-grader.js - Structured 10-Step Rubric-Based AI Essay Grader & Report Renderer */
window.App = window.App || {};

window.App.EssayGrader = (function () {
  function buildGradingPrompt(subjectId, promptText, studentAnswer, officialBarem) {
    var rubric = window.App.GradingRubrics.getRubric(subjectId);
    var criteriaText = rubric.criteria.map(function (c, i) {
      return (i + 1) + '. [' + c.id + '] ' + c.name + ' (tối đa ' + c.maxScore + ' điểm)';
    }).join('\n');

    var rulesText = rubric.rules.map(function (r) { return '- ' + r; }).join('\n');

    return [
      'Bạn là giám khảo chấm bài tự luận luyện thi tuyển sinh lớp 10 (chương trình GDPT 2018 Việt Nam).',
      'Thực hiện đúng 10 bước: đọc đề → xác định môn/dạng/thang điểm → lập hướng trả lời hợp lệ → đọc toàn bộ bài → đối chiếu từng tiêu chí rubric → ghi nhận điểm và phần thiếu → tính tổng điểm → kiểm tra nhất quán điểm và nhận xét.',
      '',
      'RUBRIC ÁP DỤNG: ' + rubric.name + ' (ID: ' + rubric.id + ')',
      criteriaText,
      '',
      'QUY TẮC BẮT BUỘC:',
      rulesText,
      officialBarem ? ('\nƯU TIÊN BAREM/ĐÁP ÁN CHÍNH THỨC SAU:\n' + officialBarem) : '',
      '',
      'ĐỀ BÀI:',
      promptText,
      '',
      'BÀI LÀM CỦA HỌC SINH:',
      studentAnswer,
      '',
      'BẮT BUỘC trả về JSON THUẦN đúng cấu trúc sau (không bọc văn bản ngoài JSON):',
      '{',
      '  "rubricId": "' + rubric.id + '",',
      '  "criterionScores": [',
      '    {"id": "ma_tieu_chi", "name": "Tên tiêu chí", "maxScore": 1.0, "score": 0.75, "comment": "căn cứ chấm điểm cụ thể"}',
      '  ],',
      '  "totalScore": 7.5,',
      '  "completionLevel": "Tốt | Khá | Đạt yêu cầu | Cần cố gắng",',
      '  "summary": "Đánh giá tổng quan ngắn gọn",',
      '  "strengths": ["Điểm làm tốt 1", "..."],',
      '  "weaknesses": ["Điểm chưa chính xác / còn thiếu 1", "..."],',
      '  "errorBreakdown": {"knowledge": "...", "reasoning": "...", "presentation": "..."},',
      '  "improvementSuggestions": ["Cách sửa lỗi cụ thể", "Kiến thức cần ôn lại", "Bài tập đề xuất tiếp theo"],',
      '  "confidenceLevel": "Cao | Trung bình | Thấp",',
      '  "confidenceReason": "Lý do mức độ tin cậy (không dùng để tăng/giảm điểm)"',
      '}',
      'Lưu ý: Dùng delimiter LaTeX \\( ... \\) cho công thức toán trong nhận xét. Kiểm tra kỹ tổng score của criterionScores bằng đúng totalScore!'
    ].join('\n');
  }

  function parseAndVerifyResult(rawText, subjectId) {
    var rubric = window.App.GradingRubrics.getRubric(subjectId);
    var cleaned = String(rawText || '').trim()
      .replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
    var first = cleaned.indexOf('{');
    var last = cleaned.lastIndexOf('}');
    if (first === -1 || last === -1 || last <= first) {
      throw new Error('Phản hồi chấm bài từ AI không phải JSON hợp lệ.');
    }
    var parsed = JSON.parse(cleaned.slice(first, last + 1));
    var list = Array.isArray(parsed.criterionScores) ? parsed.criterionScores : [];

    // Recompute sum deterministically in JavaScript to guarantee arithmetic accuracy!
    var sum = 0;
    var maxSum = 0;
    var verifiedCriteria = list.map(function (c) {
      var mx = Number(c.maxScore) || 0;
      var sc = Math.max(0, Math.min(mx, Number(c.score) || 0));
      sum += sc;
      maxSum += mx;
      return {
        id: c.id || '',
        name: c.name || '',
        maxScore: mx,
        score: Math.round(sc * 100) / 100,
        comment: c.comment || ''
      };
    });

    var computedTotal = Math.round(sum * 100) / 100;
    var aiTotal = Number(parsed.totalScore);
    var mismatchNote = '';
    if (!isNaN(aiTotal) && Math.abs(aiTotal - computedTotal) > 0.05) {
      mismatchNote = 'Đã tự động hiệu chỉnh tổng điểm theo cộng chính xác các tiêu chí (' + computedTotal + '/' + (maxSum || 10) + ').';
    }

    return {
      rubricId: parsed.rubricId || rubric.id,
      rubricName: rubric.name,
      criterionScores: verifiedCriteria,
      totalScore: computedTotal,
      maxTotal: Math.round((maxSum || 10) * 100) / 100,
      completionLevel: parsed.completionLevel || 'Đạt yêu cầu',
      summary: parsed.summary || '',
      strengths: Array.isArray(parsed.strengths) ? parsed.strengths : [],
      weaknesses: Array.isArray(parsed.weaknesses) ? parsed.weaknesses : [],
      errorBreakdown: parsed.errorBreakdown || {},
      improvementSuggestions: Array.isArray(parsed.improvementSuggestions) ? parsed.improvementSuggestions : [],
      confidenceLevel: parsed.confidenceLevel || 'Trung bình',
      confidenceReason: parsed.confidenceReason || '',
      mismatchNote: mismatchNote,
      gradedAt: Date.now()
    };
  }

  function gradeEssay(subjectId, promptText, studentAnswer, officialBarem) {
    var prompt = buildGradingPrompt(subjectId, promptText, studentAnswer, officialBarem);
    return window.App.Gemini.generateText(prompt, {
      expectJson: true,
      temperature: 0.2,
      maxOutputTokens: 2800
    }).then(function (raw) {
      return parseAndVerifyResult(raw, subjectId);
    });
  }

  /* Render standardized 5-section grading report (A–E) */
  function renderReportHtml(res) {
    var Utils = window.App.Utils;
    var confBadge = res.confidenceLevel === 'Cao' ? 'badge-success' :
                    (res.confidenceLevel === 'Thấp' ? 'badge-error' : 'badge-warning');

    var rows = (res.criterionScores || []).map(function (c) {
      return '<tr><td><strong>' + Utils.escapeHtml(c.name) + '</strong></td>' +
        '<td style="text-align:right;">' + c.maxScore + '</td>' +
        '<td style="text-align:right;font-weight:700;color:var(--color-primary);">' + c.score + '</td>' +
        '<td>' + Utils.escapeHtml(c.comment) + '</td></tr>';
    }).join('');

    return '<div class="ai-response-box">' +
      '<div class="flex items-center justify-between flex-wrap gap-2 mb-3">' +
        '<div><h3 style="margin:0;color:var(--color-primary);">A. Tổng kết: ' + res.totalScore + ' / ' + res.maxTotal + ' điểm</h3>' +
        '<div class="text-sm text-secondary">Mức độ hoàn thành: <strong>' + Utils.escapeHtml(res.completionLevel) + '</strong> • ' + Utils.escapeHtml(res.rubricName) + '</div></div>' +
        '<span class="badge ' + confBadge + '">Độ tin cậy: ' + Utils.escapeHtml(res.confidenceLevel) + '</span>' +
      '</div>' +
      (res.mismatchNote ? '<div class="alert alert-warning mb-3">' + Utils.escapeHtml(res.mismatchNote) + '</div>' : '') +
      '<p class="mb-3">' + Utils.escapeHtml(res.summary) + '</p>' +

      '<h4 class="mb-2">B. Bảng điểm Rubric</h4>' +
      '<table class="data-table mb-4"><thead><tr><th>Tiêu chí</th><th style="text-align:right;">Tối đa</th><th style="text-align:right;">Đạt</th><th>Nhận xét & căn cứ</th></tr></thead><tbody>' + rows + '</tbody></table>' +

      '<div class="grid grid-2 mb-3">' +
        '<div><h4 style="color:var(--color-success);margin-bottom:6px;">C. Phần làm tốt</h4><ul>' +
          (res.strengths || []).map(function (s) { return '<li>' + Utils.escapeHtml(s) + '</li>'; }).join('') +
        '</ul></div>' +
        '<div><h4 style="color:var(--color-warning);margin-bottom:6px;">Cần khắc phục / còn thiếu</h4><ul>' +
          (res.weaknesses || []).map(function (w) { return '<li>' + Utils.escapeHtml(w) + '</li>'; }).join('') +
        '</ul></div>' +
      '</div>' +

      '<h4 class="mb-2">D. Hướng dẫn cải thiện</h4><ul>' +
        (res.improvementSuggestions || []).map(function (s) { return '<li>' + Utils.escapeHtml(s) + '</li>'; }).join('') +
      '</ul>' +

      '<div class="text-xs text-muted mt-3"><strong>E. Độ tin cậy (' + Utils.escapeHtml(res.confidenceLevel) + '):</strong> ' +
        Utils.escapeHtml(res.confidenceReason || 'Độ tin cậy không dùng để tự động tăng hoặc giảm điểm.') +
      '</div>' +
    '</div>';
  }

  return {
    gradeEssay: gradeEssay,
    parseAndVerifyResult: parseAndVerifyResult,
    renderReportHtml: renderReportHtml
  };
})();
