/* question-validator.js - Mandatory 5-layer JSON & Exam Validator (NO eval) */
window.App = window.App || {};

window.App.QuestionValidator = (function () {
  /* Layer 1: Clean string, strip markdown fences, detect truncation */
  function layer1Clean(rawText) {
    if (!rawText || typeof rawText !== 'string') {
      return { ok: false, error: 'Phản hồi rỗng từ AI.' };
    }
    var cleaned = rawText.trim();
    cleaned = cleaned.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();

    // Extract outermost JSON object if wrapped in stray text
    var firstBrace = cleaned.indexOf('{');
    var lastBrace = cleaned.lastIndexOf('}');
    if (firstBrace === -1 || lastBrace === -1 || lastBrace <= firstBrace) {
      return { ok: false, error: 'JSON bị thiếu dấu ngoặc đóng hoặc không đúng định dạng đối tượng JSON (có thể bị cắt do giới hạn token).' };
    }
    cleaned = cleaned.slice(firstBrace, lastBrace + 1);
    return { ok: true, text: cleaned };
  }

  /* Layer 2: Safe JSON.parse with try/catch (NO eval) */
  function layer2Parse(cleanedText) {
    function checkObj(parsed) {
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return { ok: false, error: 'Dữ liệu JSON phải là một đối tượng (object).' };
      }
      return { ok: true, data: parsed };
    }
    try {
      return checkObj(JSON.parse(cleanedText));
    } catch (e1) {
      // Safe repair pass: escape stray single backslashes before LaTeX commands
      // (ignores valid JSON escapes \", \\, \/, \b, \f, \n, \r, \t, \uXXXX)
      try {
        var repaired = cleanedText
          .replace(/\\(?!["\\\/bfnrtu]|u[0-9a-fA-F]{4})/g, '\\\\')
          .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, ' ');
        return checkObj(JSON.parse(repaired));
      } catch (e2) {
        return { ok: false, error: 'JSON không hợp lệ: ' + e1.message };
      }
    }
  }

  /* Layer 3: Schema check */
  function layer3Schema(data, expectedCount) {
    var errors = [];
    if (!data.title || typeof data.title !== 'string') errors.push('Thiếu trường title.');
    if (!Array.isArray(data.questions) || data.questions.length === 0) {
      errors.push('Mảng questions rỗng hoặc không tồn tại.');
      return { ok: false, errors: errors };
    }
    if (expectedCount && Math.abs(data.questions.length - expectedCount) > 2) {
      errors.push('Số lượng câu hỏi (' + data.questions.length + ') lệch quá xa cấu hình yêu cầu (' + expectedCount + ').');
    }

    for (var i = 0; i < data.questions.length; i++) {
      var q = data.questions[i];
      if (!q || typeof q !== 'object') {
        errors.push('Câu #' + (i + 1) + ' không phải đối tượng hợp lệ.');
        continue;
      }
      if (!q.id) errors.push('Câu #' + (i + 1) + ' thiếu id.');
      if (!q.question || typeof q.question !== 'string') errors.push('Câu #' + (i + 1) + ' thiếu nội dung câu hỏi.');
      if (!q.type) errors.push('Câu #' + (i + 1) + ' thiếu type.');
      if (q.answer === undefined || q.answer === null || String(q.answer).trim() === '') {
        errors.push('Câu #' + (i + 1) + ' thiếu đáp án chuẩn (answer).');
      }
      if (typeof q.points !== 'number' || q.points <= 0) {
        errors.push('Câu #' + (i + 1) + ' có điểm số (points) không hợp lệ.');
      }
    }
    return { ok: errors.length === 0, errors: errors };
  }

  /* Layer 4: Business rules check */
  function layer4Business(data) {
    var errors = [];
    var seenIds = {};
    var sumPoints = 0;

    for (var i = 0; i < data.questions.length; i++) {
      var q = data.questions[i];
      if (seenIds[q.id]) {
        errors.push('Trùng mã câu hỏi (id): ' + q.id);
      }
      seenIds[q.id] = true;
      sumPoints += Number(q.points) || 0;

      if (q.type === 'multiple_choice') {
        if (!q.options || typeof q.options !== 'object') {
          errors.push('Câu trắc nghiệm ' + q.id + ' thiếu options.');
        } else {
          var keys = ['A', 'B', 'C', 'D'];
          for (var k = 0; k < keys.length; k++) {
            if (!q.options[keys[k]]) errors.push('Câu ' + q.id + ' thiếu phương án ' + keys[k] + '.');
          }
          var ans = String(q.answer || '').trim().toUpperCase();
          if (keys.indexOf(ans) === -1) {
            errors.push('Đáp án của câu trắc nghiệm ' + q.id + ' không thuộc A/B/C/D.');
          }
        }
      } else if (q.type === 'essay') {
        if (!q.rubric || String(q.rubric).trim().length < 5) {
          errors.push('Câu tự luận ' + q.id + ' thiếu rubric/tiêu chí chấm.');
        }
      }

      if (!q.solution || String(q.solution).trim().length < 3) {
        errors.push('Câu ' + q.id + ' thiếu lời giải chi tiết (solution).');
      }
    }

    if (typeof data.totalPoints === 'number' && Math.abs(sumPoints - data.totalPoints) > 0.25) {
      errors.push('Tổng điểm các câu (' + sumPoints.toFixed(2) + ') không khớp totalPoints (' + data.totalPoints + ').');
    }

    return { ok: errors.length === 0, errors: errors, sumPoints: sumPoints };
  }

  function validateExamPayload(rawText, expectedCount) {
    var l1 = layer1Clean(rawText);
    if (!l1.ok) return { ok: false, layer: 1, errors: [l1.error] };

    var l2 = layer2Parse(l1.text);
    if (!l2.ok) return { ok: false, layer: 2, errors: [l2.error] };

    var l3 = layer3Schema(l2.data, expectedCount);
    if (!l3.ok) return { ok: false, layer: 3, errors: l3.errors, data: l2.data };

    var l4 = layer4Business(l2.data);
    if (!l4.ok) return { ok: false, layer: 4, errors: l4.errors, data: l2.data };

    return { ok: true, data: l2.data, sumPoints: l4.sumPoints };
  }

  function parseValidationReport(rawText) {
    var l1 = layer1Clean(rawText);
    if (!l1.ok) return { passed: false, issues: [{ questionId: 'all', severity: 'warning', reason: l1.error }], note: 'Không parse được báo cáo kiểm định.' };
    var l2 = layer2Parse(l1.text);
    if (!l2.ok) return { passed: false, issues: [{ questionId: 'all', severity: 'warning', reason: l2.error }], note: 'Không parse được JSON kiểm định.' };
    return {
      passed: Boolean(l2.data.passed),
      issues: Array.isArray(l2.data.issues) ? l2.data.issues : [],
      note: l2.data.note || ''
    };
  }

  return {
    validateExamPayload: validateExamPayload,
    parseValidationReport: parseValidationReport
  };
})();
