/* question-deduplicator.js - 4-Layer Question Deduplication Engine */
window.App = window.App || {};

window.App.QuestionDeduplicator = (function () {
  var HISTORY_STORE = 'questionHistory';

  /* Layer 1 normalization: lowercase, strip Vietnamese tones & punctuation */
  function normalizeExact(text) {
    return window.App.Utils.removeVietnameseTones(String(text || ''))
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /* Layer 2 template normalization: replace numbers with <NUM> to detect number-swap clones */
  function normalizeTemplate(text) {
    return normalizeExact(text)
      .replace(/\d+(?:[.,]\d+)?/g, ' NUM ')
      .replace(/\b(an|binh|chi|dung|hoa|lan|mai|minh|nam|phong|tuan|vy)\b/g, 'NAME')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function tokenize(text) {
    var norm = normalizeTemplate(text);
    if (!norm) return {};
    var parts = norm.split(' ');
    var set = {};
    for (var i = 0; i < parts.length; i++) {
      if (parts[i].length > 1) set[parts[i]] = true;
    }
    return set;
  }

  /* Jaccard similarity between two token sets (0..1) */
  function jaccardSimilarity(textA, textB) {
    var a = tokenize(textA);
    var b = tokenize(textB);
    var inter = 0;
    var union = 0;
    var k;
    for (k in a) {
      if (Object.prototype.hasOwnProperty.call(a, k)) {
        union++;
        if (b[k]) inter++;
      }
    }
    for (k in b) {
      if (Object.prototype.hasOwnProperty.call(b, k) && !a[k]) union++;
    }
    return union === 0 ? 0 : inter / union;
  }

  /* Load cross-exam question history (Layer 4) */
  function getHistory() {
    return window.App.DB.getAll(HISTORY_STORE).catch(function () { return []; });
  }

  /* Check one exam's questions across Layers 1, 2, 3, and 4 */
  function analyzeExamDuplicates(questions, historyList) {
    var hist = Array.isArray(historyList) ? historyList : [];
    var seenExact = {};
    var seenTemplates = [];
    var skillCounts = {};
    var issues = [];
    var duplicateIds = {};

    for (var i = 0; i < questions.length; i++) {
      var q = questions[i];
      var qText = q.question || q.content || '';
      var exactKey = normalizeExact(qText);
      var tplKey = normalizeTemplate(qText);

      // Layer 1: Exact duplicate within exam
      if (seenExact[exactKey]) {
        issues.push({ questionId: q.id, layer: 1, severity: 'error', reason: 'Trùng hoàn toàn nội dung với câu ' + seenExact[exactKey] });
        duplicateIds[q.id] = true;
      } else {
        seenExact[exactKey] = q.id;
      }

      // Layer 2: Semantic / number-swap clone within exam
      for (var t = 0; t < seenTemplates.length; t++) {
        var prev = seenTemplates[t];
        var sim = jaccardSimilarity(qText, prev.text);
        if (sim >= 0.78 && !duplicateIds[q.id]) {
          issues.push({
            questionId: q.id,
            layer: 2,
            severity: 'error',
            reason: 'Nghi trùng ngữ nghĩa/chỉ đổi số liệu với câu ' + prev.id + ' (độ tương đồng ' + Math.round(sim * 100) + '%)'
          });
          duplicateIds[q.id] = true;
          break;
        }
      }
      seenTemplates.push({ id: q.id, text: qText, tpl: tplKey });

      // Layer 3: Skill / solutionMethod concentration
      var skillKey = normalizeExact(q.skill || q.solutionMethod || '');
      if (skillKey) {
        skillCounts[skillKey] = (skillCounts[skillKey] || 0) + 1;
        if (skillCounts[skillKey] >= 3) {
          issues.push({
            questionId: q.id,
            layer: 3,
            severity: 'warning',
            reason: 'Lặp lại cùng kỹ năng/phương pháp giải "' + (q.skill || q.solutionMethod) + '" (' + skillCounts[skillKey] + ' câu trong cùng đề)'
          });
        }
      }

      // Layer 4: Cross-exam history check
      for (var h = 0; h < hist.length; h++) {
        var hr = hist[h];
        if (!hr || !hr.normalizedContent) continue;
        var hSim = jaccardSimilarity(qText, hr.normalizedContent);
        if (hSim >= 0.85) {
          issues.push({
            questionId: q.id,
            layer: 4,
            severity: 'warning',
            reason: 'Rất giống câu đã dùng trong đề trước (tương đồng ' + Math.round(hSim * 100) + '%)'
          });
          break;
        }
      }
    }

    return {
      ok: Object.keys(duplicateIds).length === 0,
      duplicateCount: Object.keys(duplicateIds).length,
      duplicateIds: Object.keys(duplicateIds),
      issues: issues,
      skillCounts: skillCounts
    };
  }

  /* Save validated questions into cross-exam history */
  function recordUsage(exam) {
    if (!exam || !Array.isArray(exam.questions)) return Promise.resolve();
    var now = Date.now();
    var writes = exam.questions.map(function (q) {
      var id = 'qh_' + exam.id + '_' + q.id;
      return window.App.DB.put(HISTORY_STORE, {
        id: id,
        questionId: q.id,
        examId: exam.id,
        subject: exam.subject,
        grade: exam.grade,
        topic: q.knowledge || q.topic || '',
        skill: q.skill || '',
        cognitiveLevel: q.cognitiveLevel || q.difficulty || 'understand',
        difficulty: q.difficulty || 'understand',
        questionType: q.type || 'multiple_choice',
        solutionMethod: q.solutionMethod || '',
        normalizedContent: normalizeExact(q.question || q.content || ''),
        lastUsedAt: now
      });
    });
    return Promise.all(writes);
  }

  /* Build a concise list of recent questions to instruct Gemini to avoid repeating */
  function buildAvoidPromptSummary(subject, limit) {
    return getHistory().then(function (hist) {
      var filtered = hist.filter(function (h) { return !subject || h.subject === subject; });
      filtered.sort(function (a, b) { return (b.lastUsedAt || 0) - (a.lastUsedAt || 0); });
      return filtered.slice(0, limit || 12).map(function (h) {
        return '- [' + (h.topic || 'Chung') + ' | ' + (h.skill || h.solutionMethod || 'kỹ năng chung') + '] ' + (h.normalizedContent || '').slice(0, 80);
      }).join('\n');
    });
  }

  return {
    normalizeExact: normalizeExact,
    normalizeTemplate: normalizeTemplate,
    jaccardSimilarity: jaccardSimilarity,
    getHistory: getHistory,
    analyzeExamDuplicates: analyzeExamDuplicates,
    recordUsage: recordUsage,
    buildAvoidPromptSummary: buildAvoidPromptSummary
  };
})();
