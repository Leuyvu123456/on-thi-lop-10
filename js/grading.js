/* grading.js - Deterministic local JS grading & mistake logging */
window.App = window.App || {};

window.App.Grading = (function () {
  function normalizeAns(val) {
    return String(val || '').trim().toLowerCase().replace(/\s+/g, ' ');
  }

  function gradeDeterministic(exam, userAnswers) {
    var totalMax = 0;
    var earned = 0;
    var details = [];
    var hasEssay = false;

    for (var i = 0; i < exam.questions.length; i++) {
      var q = exam.questions[i];
      var pts = Number(q.points) || 1;
      totalMax += pts;
      var uAns = userAnswers[q.id] || '';
      var isCorrect = false;
      var qScore = 0;
      var pendingAI = false;

      if (q.type === 'multiple_choice') {
        isCorrect = normalizeAns(uAns) === normalizeAns(q.answer);
        qScore = isCorrect ? pts : 0;
      } else if (q.type === 'fill_blank') {
        var accepted = [q.answer].concat(Array.isArray(q.acceptedAnswers) ? q.acceptedAnswers : []);
        var normU = normalizeAns(uAns);
        isCorrect = accepted.some(function (a) { return normalizeAns(a) === normU; });
        qScore = isCorrect ? pts : 0;
      } else {
        pendingAI = true;
        hasEssay = true;
      }

      earned += qScore;
      details.push({
        questionId: q.id,
        type: q.type,
        question: q.question,
        knowledge: q.knowledge || '',
        userAnswer: uAns,
        correctAnswer: q.answer,
        solution: q.solution || '',
        rubric: q.rubric || '',
        points: pts,
        score: qScore,
        isCorrect: isCorrect,
        pendingAI: pendingAI
      });
    }

    var score10 = totalMax > 0 ? Math.round(((earned / totalMax) * 10) * 100) / 100 : 0;
    return {
      earned: Math.round(earned * 100) / 100,
      totalMax: Math.round(totalMax * 100) / 100,
      score10: score10,
      hasEssay: hasEssay,
      details: details
    };
  }

  function recordMistakesFromAttempt(exam, gradedResult) {
    var wrong = gradedResult.details.filter(function (d) { return !d.pendingAI && !d.isCorrect; });
    if (!wrong.length) return Promise.resolve(0);

    var tasks = wrong.map(function (w) {
      var mistakeId = 'ms_' + exam.id + '_' + w.questionId;
      return window.App.DB.put('mistakes', {
        id: mistakeId,
        subject: exam.subject,
        grade: exam.grade,
        topicName: w.knowledge || exam.title,
        question: w.question,
        userAnswer: w.userAnswer || '(Bỏ trống)',
        correctAnswer: w.correctAnswer,
        cause: w.userAnswer ? 'Sai kiến thức / biến đổi' : 'Quản lí thời gian chưa tốt',
        date: Date.now(),
        count: 1,
        resolved: false
      });
    });
    return Promise.all(tasks).then(function () { return wrong.length; });
  }

  return {
    gradeDeterministic: gradeDeterministic,
    recordMistakesFromAttempt: recordMistakesFromAttempt
  };
})();
