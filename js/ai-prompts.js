/* ai-prompts.js - Structured Prompt Builder (Matrix 20/30/30/20, Dedup, LaTeX rules) */
window.App = window.App || {};

window.App.AIPrompts = {
  buildDeepExplain: function (topic) {
    var subj = window.App.Utils.getSubjectInfo(topic.subject);
    return [
      'Bạn là giáo viên luyện thi tuyển sinh lớp 10 tại Việt Nam (chương trình GDPT 2018).',
      'Hãy giải thích sâu chuyên đề sau cho học sinh lớp 9. KHÔNG bịa nội dung SGK hay quy định địa phương.',
      'QUY ƯỚC CÔNG THỨC: dùng delimiter LaTeX \\( ... \\) cho inline và \\[ ... \\] cho block. Giữ nguyên dấu \\ trong LaTeX.',
      'Môn học: ' + subj.name + ' | Lớp: ' + topic.grade + ' | Chủ đề: ' + topic.category,
      'Tên chuyên đề: ' + topic.name,
      'Kiến thức nền: ' + topic.definition,
      'Mục tiêu: ' + (topic.objectives || []).join('; '),
      '',
      'Trả lời đúng 9 mục rõ ràng bằng Markdown:',
      '1. Giải thích bản chất',
      '2. Cách hiểu đơn giản (trực quan)',
      '3. Ví dụ minh họa',
      '4. Phân tích từng bước',
      '5. Phương pháp ghi nhớ',
      '6. Lỗi sai thường gặp',
      '7. Bẫy trong bài thi tuyển sinh lớp 10',
      '8. Câu hỏi vận dụng',
      '9. Đáp án và lời giải chi tiết'
    ].join('\n');
  },

  buildExamTraps: function (topic) {
    var subj = window.App.Utils.getSubjectInfo(topic.subject);
    return [
      'Bạn là chuyên gia ra đề thi tuyển sinh lớp 10 môn ' + subj.name + '.',
      'Dùng delimiter LaTeX \\( ... \\) cho công thức toán/khoa học.',
      'Hãy chỉ ra các BẪY THƯỜNG GẶP khi học sinh làm bài về chuyên đề "' + topic.name + '" (lớp ' + topic.grade + ').',
      'Nêu tối thiểu 5 bẫy cụ thể, mỗi bẫy gồm: (a) Biểu hiện của bẫy, (b) Ví dụ ngắn, (c) Cách tránh mất điểm.'
    ].join('\n');
  },

  buildExamGeneration: function (cfg, matrixCounts, avoidSummary, ragContext) {
    var subj = window.App.Utils.getSubjectInfo(cfg.subject);
    var diffs = (cfg.difficulties || ['recognize', 'understand', 'apply', 'apply_high']).map(function (d) {
      return window.App.Config.DIFFICULTY_LABELS[d] || d;
    }).join(', ');
    var types = (cfg.questionTypes || ['multiple_choice']).join(', ');

    var matrixLines = '';
    if (matrixCounts) {
      var parts = [];
      for (var k in matrixCounts) {
        if (Object.prototype.hasOwnProperty.call(matrixCounts, k)) {
          parts.push((window.App.Config.DIFFICULTY_LABELS[k] || k) + ': ' + matrixCounts[k] + ' câu');
        }
      }
      matrixLines = '- Phân bổ ma trận đề bắt buộc: ' + parts.join(' | ');
    }

    return [
      'Bạn là chuyên gia xây dựng đề thi tuyển sinh lớp 10 môn ' + subj.name + ' (chương trình GDPT 2018 Việt Nam).',
      'Thực hiện đúng trình tự nội bộ: (1) Lập ma trận đề → (2) Sinh câu hỏi không trùng kỹ năng/ngữ nghĩa → (3) Tự giải và tạo đáp án chuẩn trước → (4) Kiểm chứng dữ kiện, độ khó và tổng điểm.',
      '',
      'CẤU HÌNH ĐỀ:',
      '- Môn: ' + subj.name + ' (mã: ' + cfg.subject + ')',
      '- Lớp trọng tâm: ' + cfg.grade,
      '- Chuyên đề: ' + (cfg.topics && cfg.topics.length ? cfg.topics.join('; ') : 'Tổng hợp theo lớp'),
      '- Mức độ: ' + diffs,
      matrixLines,
      '- Số lượng câu hỏi: ' + cfg.count,
      '- Thời gian dự kiến: ' + cfg.duration + ' phút',
      '- Hình thức câu hỏi: ' + types,
      cfg.province ? ('- Định hướng địa phương: ' + cfg.province + ' (chỉ mô phỏng phong cách luyện tập GDPT 2018, KHÔNG tự bịa quy định chính thức của Sở GD&ĐT)') : '',
      cfg.examYear ? ('- Năm tuyển sinh tham chiếu: ' + cfg.examYear) : '',
      ragContext ? ('\nTÀI LIỆU THAM KHẢO TỪ THƯ VIỆN NGƯỜI DÙNG (hãy bám sát cấu trúc/dạng bài/kiến thức từ đoạn trích này):\n' + ragContext) : '',
      avoidSummary ? ('\nTRÁNH TRÙNG LẶP VỚI CÁC CÂU ĐÃ DÙNG GẦN ĐÂY (không chỉ đổi số liệu hay tên nhân vật!):\n' + avoidSummary) : '',
      '',
      'QUY ƯỚC CÔNG THỨC: Dùng delimiter LaTeX \\\\( ... \\\\) cho inline và \\\\[ ... \\\\] cho block (nhớ escape đúng dấu gạch chéo trong JSON!).',
      'CHỐNG TRÙNG LẶP: Mỗi câu phải kiểm tra một kỹ năng/dạng bài/cách giải KHÁC nhau. Câu vận dụng cao phải có suy luận thực chất.',
      '',
      'BẮT BUỘC trả về JSON THUẦN (không bọc giải thích ngoài JSON) theo đúng cấu trúc:',
      '{',
      '  "title": "Tên đề luyện tập",',
      '  "subject": "' + cfg.subject + '",',
      '  "grade": ' + Number(cfg.grade) + ',',
      '  "topics": ["..."],',
      '  "duration": ' + Number(cfg.duration) + ',',
      '  "totalPoints": 10,',
      '  "matrix": {"recognize": 1, "understand": 2, "apply": 1, "apply_high": 1},',
      '  "questions": [',
      '    {',
      '      "id": "q1",',
      '      "type": "multiple_choice | fill_blank | essay",',
      '      "difficulty": "recognize | understand | apply | apply_high",',
      '      "cognitiveLevel": "recognize | understand | apply | apply_high",',
      '      "skill": "tên kỹ năng cụ thể được kiểm tra",',
      '      "solutionMethod": "phương pháp giải chính",',
      '      "question": "Nội dung câu hỏi đầy đủ dữ kiện",',
      '      "options": {"A": "...", "B": "...", "C": "...", "D": "..."},',
      '      "answer": "B (hoặc đáp án chuẩn ngắn cho fill_blank; hoặc dàn ý chuẩn cho essay)",',
      '      "acceptedAnswers": ["các cách ghi đáp án tương đương nếu có"],',
      '      "rubric": "tiêu chí chấm chi tiết (bắt buộc cho essay)",',
      '      "solution": "lời giải ngắn gọn, rõ từng bước chính xác (tránh lan man để không bị cắt JSON)",',
      '      "knowledge": "tên chuyên đề liên quan",',
      '      "points": 2',
      '    }',
      '  ]',
      '}',
      'Quy tắc bắt buộc: Chỉ tạo options A,B,C,D cho câu multiple_choice. Không để đáp án bị lộ trong đề. Tổng points của các câu phải bằng totalPoints. Không tạo câu trùng nội dung hoặc chỉ thay số liệu.'
    ].join('\n');
  },

  buildExamValidation: function (examJson) {
    return [
      'Bạn là kiểm định viên độc lập cho đề thi tuyển sinh lớp 10.',
      'QUAN TRỌNG: Hãy TỰ GIẢI ĐỘC LẬP từ đầu từng câu bằng cách thế ngược nghiệm/đáp án vào đề bài (đặc biệt Toán/KHTN), kiểm tra 4 phương án A/B/C/D KHÔNG được trùng nhau và CHỈ có ĐÚNG 1 đáp án đúng. Nếu câu nào sai đáp án hoặc lời giải, PHẢI trả về correctedAnswer và correctedSolution:',
      '',
      JSON.stringify(examJson),
      '',
      'Kiểm tra: (1) Đủ dữ kiện không? (2) Có mơ hồ hoặc nhiều đáp án đúng không? (3) Đáp án và lời giải có chính xác không? (4) Có câu nào trùng ngữ nghĩa/chỉ thay số liệu không? (5) Độ khó và phân hóa có hợp lý không? (6) Đáp án có lộ trong đề không?',
      'Trả về JSON THUẦN đúng cấu trúc:',
      '{',
      '  "passed": true,',
      '  "issues": [',
      '    {"questionId": "q1", "severity": "error | warning", "reason": "mô tả lỗi", "correctedAnswer": "đáp án đúng nếu phát hiện sai (tùy chọn)", "correctedSolution": "lời giải đúng nếu cần sửa (tùy chọn)"}',
      '  ],',
      '  "note": "nhận xét ngắn gọn"',
      '}'
    ].join('\n');
  },

  buildLiteratureEssayGrading: function (promptText, essayText) {
    return window.App.EssayGrader
      ? '' // handled by EssayGrader.gradeEssay('van', ...)
      : ('Chấm bài Ngữ văn:\nĐề: ' + promptText + '\nBài: ' + essayText);
  },

  buildEnglishCorrection: function (sentence) {
    return [
      'Bạn là giáo viên Tiếng Anh luyện thi vào lớp 10.',
      'Hãy kiểm tra ngữ pháp, từ loại, Word Formation và sửa câu sau cho học sinh:',
      '"' + sentence + '"',
      '',
      'Trả lời đúng 6 mục:',
      '1. Câu gốc',
      '2. Câu đã sửa (hoặc xác nhận đã đúng)',
      '3. Vị trí lỗi',
      '4. Quy tắc ngữ pháp liên quan',
      '5. Ví dụ tương tự',
      '6. Bài tập củng cố (1 câu có đáp án ở cuối)'
    ].join('\n');
  },

  buildMistakePatternAnalysis: function (mistakes) {
    var summary = mistakes.slice(0, 25).map(function (m, i) {
      return (i + 1) + '. [' + m.subject + ' - Lớp ' + m.grade + ' - ' + m.topicName + '] Nguyên nhân: ' + m.cause + ' | Sai ' + m.count + ' lần | Câu: ' + (m.question || '').slice(0, 90);
    }).join('\n');
    return [
      'Dưới đây là danh sách lỗi sai gần đây của học sinh ôn thi vào lớp 10:',
      summary,
      '',
      'Hãy phân tích:',
      '1. Các dạng yếu kiến thức lặp lại nhiều nhất.',
      '2. Nguyên nhân gốc rễ.',
      '3. Kế hoạch khắc phục 4 bước cụ thể (nên học lại chuyên đề nào, luyện dạng nào, kiểm tra lại sau bao lâu).'
    ].join('\n');
  }
};
