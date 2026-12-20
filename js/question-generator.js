/* question-generator.js - 10-Step Pipeline: Matrix -> Generate -> 4-Layer Dedup -> Difficulty Check -> AI Self-Validation */
window.App = window.App || {};

window.App.QuestionGenerator = (function () {
  function generateAndValidateExam(config, onProgress) {
    var progress = typeof onProgress === 'function' ? onProgress : function () {};
    var maxAttempts = 2;

    var matrixCounts = window.App.DifficultyAnalyzer
      ? window.App.DifficultyAnalyzer.buildTargetMatrix(config.count, config.difficulties)
      : null;

    var ragQuery = [config.subject, 'lop ' + config.grade, (config.topics || []).join(' '), config.province || ''].join(' ').trim();
    var ragPromise = (config.useRagDocs && window.App.KnowledgeLibrary)
      ? window.App.KnowledgeLibrary.retrieveRelevantChunks(ragQuery, {
          mode: 'all',
          subject: config.subject,
          limit: 4
        })
      : Promise.resolve([]);

    var prepPromise = Promise.all([
      window.App.QuestionDeduplicator ? window.App.QuestionDeduplicator.getHistory() : Promise.resolve([]),
      window.App.QuestionDeduplicator ? window.App.QuestionDeduplicator.buildAvoidPromptSummary(config.subject, 12) : Promise.resolve(''),
      ragPromise
    ]);

    return prepPromise.then(function (prep) {
      var historyList = prep[0] || [];
      var avoidSummary = prep[1] || '';
      var ragChunks = prep[2] || [];
      var ragContext = (ragChunks.length && window.App.KnowledgeLibrary)
        ? window.App.KnowledgeLibrary.formatContextForPrompt(ragChunks)
        : '';

      function runAttempt(attemptNo) {
        progress('Bước 1–3 (' + attemptNo + '/' + maxAttempts + '): Lập ma trận đề & sinh câu hỏi' + (ragChunks.length ? ' (kèm ' + ragChunks.length + ' đoạn RAG)' : '') + '...');
        var prompt = window.App.AIPrompts.buildExamGeneration(config, matrixCounts, avoidSummary, ragContext);

        var hasHighDiff = (config.difficulties || []).indexOf('apply_high') !== -1 || (config.difficulties || []).indexOf('apply') !== -1;
        var tokenBudget = Math.min(16384, Math.max(8192, (Number(config.count) || 5) * (hasHighDiff ? 1400 : 900)));

        return window.App.Gemini.generateText(prompt, {
          expectJson: true,
          returnMeta: true,
          temperature: 0.2,
          maxOutputTokens: tokenBudget
        }).then(function (resObj) {
          var rawText = typeof resObj === 'string' ? resObj : (resObj.text || '');
          var finishReason = (resObj && resObj.finishReason) ? resObj.finishReason : 'STOP';
          if (finishReason === 'MAX_TOKENS') {
            if (attemptNo < maxAttempts) {
              progress('Phản hồi bị cắt do vượt giới hạn token (MAX_TOKENS). Đang thử lại với lời giải gọn hơn...');
              return runAttempt(attemptNo + 1);
            }
            throw new Error('Phản hồi bị cắt giữa chừng do vượt giới hạn token (MAX_TOKENS). Hãy giảm số lượng câu hỏi hoặc bỏ bớt mức Vận dụng cao.');
          }
          progress('Bước 5: Kiểm tra JSON 4 lớp (cấu trúc, schema, đáp án, tổng điểm)...');
          var v = window.App.QuestionValidator.validateExamPayload(rawText, config.count);
          if (!v.ok) {
            if (attemptNo < maxAttempts) {
              progress('Phát hiện lỗi cấu trúc (' + v.errors[0] + '). Đang tạo lại...');
              return runAttempt(attemptNo + 1);
            }
            throw new Error('Đề thi chưa đạt kiểm định cấu trúc sau ' + maxAttempts + ' lần thử: ' + v.errors.join(' | '));
          }

          // Step 6 & 7: Difficulty analysis & 4-layer deduplication
          progress('Bước 6–7: Kiểm tra phân hóa độ khó & chống trùng lặp 4 lớp...');
          var dedupReport = window.App.QuestionDeduplicator
            ? window.App.QuestionDeduplicator.analyzeExamDuplicates(v.data.questions, historyList)
            : { ok: true, duplicateCount: 0, issues: [] };

          var diffReport = window.App.DifficultyAnalyzer
            ? window.App.DifficultyAnalyzer.analyzeDistribution(v.data.questions, config.difficulties)
            : { warnings: [] };

          if (!dedupReport.ok && attemptNo < maxAttempts) {
            progress('Phát hiện ' + dedupReport.duplicateCount + ' câu nghi trùng lặp trong đề. Đang sinh lại để tăng tính đa dạng...');
            return runAttempt(attemptNo + 1);
          }

          // Step 4: Independent AI self-validation (Stage B)
          progress('Bước 4 & 8: Gemini đang tự giải & kiểm định độc lập từng câu...');
          var valPrompt = window.App.AIPrompts.buildExamValidation(v.data);
          return window.App.Gemini.generateText(valPrompt, {
            expectJson: true,
            temperature: 0.0,
            maxOutputTokens: 2048
          }).then(function (valRaw) {
            var report = window.App.QuestionValidator.parseValidationReport(valRaw);
            // Auto-patch answers/solutions that Stage B explicitly corrected!
            if (Array.isArray(report.issues)) {
              report.issues.forEach(function (iss) {
                if (!iss || !iss.questionId || (!iss.correctedAnswer && !iss.correctedSolution)) return;
                for (var qi = 0; qi < v.data.questions.length; qi++) {
                  if (v.data.questions[qi].id === iss.questionId) {
                    if (iss.correctedAnswer) v.data.questions[qi].answer = iss.correctedAnswer;
                    if (iss.correctedSolution) v.data.questions[qi].solution = iss.correctedSolution;
                    iss.autoFixed = true;
                  }
                }
              });
            }
            var combinedIssues = (report.issues || []).concat(dedupReport.issues || []);
            if (diffReport.warnings && diffReport.warnings.length) {
              diffReport.warnings.forEach(function (w) {
                combinedIssues.push({ questionId: 'matrix', severity: 'warning', reason: w });
              });
            }

            var hasErrors = combinedIssues.some(function (it) { return it.severity === 'error' && !it.autoFixed; });
            var examId = window.App.Utils.generateId('exam');
            var examRecord = {
              id: examId,
              createdAt: Date.now(),
              title: v.data.title,
              province: config.province || '',
              examYear: config.examYear || '',
              ragUsedCount: ragChunks.length,

              subject: v.data.subject || config.subject,
              grade: Number(v.data.grade || config.grade),
              topics: v.data.topics || config.topics || [],
              duration: Number(v.data.duration || config.duration || 30),
              totalPoints: Number(v.data.totalPoints || v.sumPoints || 10),
              matrix: v.data.matrix || matrixCounts,
              difficultyReport: diffReport,
              dedupReport: { duplicateCount: dedupReport.duplicateCount },
              questions: v.data.questions,
              validation: {
                passed: Boolean(report.passed && !hasErrors),
                issues: combinedIssues,
                note: report.note || (hasErrors ? 'Phát hiện mục cần xem lại trước khi coi là đã xác minh.' : 'Đạt kiểm định đa lớp.')
              }
            };

            return window.App.DB.put('exams', examRecord).then(function () {
              if (window.App.QuestionDeduplicator) {
                return window.App.QuestionDeduplicator.recordUsage(examRecord).then(function () { return examRecord; });
              }
              return examRecord;
            });
          }).catch(function (valErr) {
            var examId = window.App.Utils.generateId('exam');
            var examRecord = {
              id: examId,
              createdAt: Date.now(),
              title: v.data.title,
              subject: v.data.subject || config.subject,
              grade: Number(v.data.grade || config.grade),
              topics: v.data.topics || config.topics || [],
              duration: Number(v.data.duration || config.duration || 30),
              totalPoints: Number(v.data.totalPoints || v.sumPoints || 10),
              matrix: v.data.matrix || matrixCounts,
              difficultyReport: diffReport,
              dedupReport: { duplicateCount: dedupReport.duplicateCount },
              questions: v.data.questions,
              validation: {
                passed: false,
                issues: [{ questionId: 'all', severity: 'warning', reason: 'Chưa hoàn tất kiểm định độc lập Giai đoạn B: ' + valErr.message }],
                note: 'Hãy rà soát lại đáp án sau khi nộp bài.'
              }
            };
            return window.App.DB.put('exams', examRecord).then(function () { return examRecord; });
          });
        });
      }

      return runAttempt(1);
    });
  }

  return {
    generateAndValidateExam: generateAndValidateExam
  };
})();
