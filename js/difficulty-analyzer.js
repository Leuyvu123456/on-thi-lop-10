/* difficulty-analyzer.js - Exam Matrix & Cognitive-Level Difficulty Analyzer */
window.App = window.App || {};

window.App.DifficultyAnalyzer = (function () {
  var DEFAULT_RATIO = {
    recognize: 0.20,
    understand: 0.30,
    apply: 0.30,
    apply_high: 0.20
  };

  /* Build target exam matrix counts from requested question count & selected levels */
  function buildTargetMatrix(totalCount, selectedLevels) {
    var count = Math.max(1, Number(totalCount) || 5);
    var levels = (Array.isArray(selectedLevels) && selectedLevels.length)
      ? selectedLevels
      : ['recognize', 'understand', 'apply', 'apply_high'];

    var rawWeightSum = 0;
    for (var i = 0; i < levels.length; i++) {
      rawWeightSum += DEFAULT_RATIO[levels[i]] || 0.25;
    }

    var target = {};
    var assigned = 0;
    for (var j = 0; j < levels.length; j++) {
      var lv = levels[j];
      var w = (DEFAULT_RATIO[lv] || 0.25) / rawWeightSum;
      var n = (j === levels.length - 1) ? (count - assigned) : Math.round(count * w);
      target[lv] = Math.max(0, n);
      assigned += target[lv];
    }
    return target;
  }

  /* Analyze actual distribution of generated questions */
  function analyzeDistribution(questions, targetLevels) {
    var list = Array.isArray(questions) ? questions : [];
    var counts = { recognize: 0, understand: 0, apply: 0, apply_high: 0 };

    for (var i = 0; i < list.length; i++) {
      var q = list[i];
      var lv = q.cognitiveLevel || q.difficulty || 'understand';
      if (counts[lv] !== undefined) counts[lv]++;
      else counts.understand++;
    }

    var total = list.length || 1;
    var pct = {
      recognize: Math.round((counts.recognize / total) * 100),
      understand: Math.round((counts.understand / total) * 100),
      apply: Math.round((counts.apply / total) * 100),
      apply_high: Math.round((counts.apply_high / total) * 100)
    };

    var warnings = [];
    if (list.length >= 5 && counts.apply + counts.apply_high === 0 &&
        (!targetLevels || targetLevels.indexOf('apply') !== -1 || targetLevels.indexOf('apply_high') !== -1)) {
      warnings.push('Đề thiếu câu hỏi Vận dụng / Vận dụng cao — độ phân hóa còn thấp.');
    }
    if (list.length >= 5 && pct.recognize > 55) {
      warnings.push('Tỷ lệ câu Nhận biết quá cao (' + pct.recognize + '%), cần tăng câu Thông hiểu và Vận dụng.');
    }

    return {
      counts: counts,
      percentages: pct,
      warnings: warnings,
      hasDifferentiation: (counts.apply + counts.apply_high) > 0
    };
  }

  return {
    DEFAULT_RATIO: DEFAULT_RATIO,
    buildTargetMatrix: buildTargetMatrix,
    analyzeDistribution: analyzeDistribution
  };
})();
