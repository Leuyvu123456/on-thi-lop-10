/* grading-rubrics.js - Standardized 10-point Rubrics for Essay Grading */
window.App = window.App || {};

window.App.GradingRubrics = (function () {
  var RUBRICS = {
    general: {
      id: 'rubric_general_v1',
      name: 'Rubric chung (10 điểm)',
      totalPoints: 10.0,
      rules: [
        'Không chấm theo độ dài bài viết.',
        'Không chấm theo mức độ giống văn mẫu.',
        'Không trừ điểm hai lần cho cùng một lỗi.',
        'Chấp nhận cách giải và cách diễn đạt khác nếu có căn cứ hợp lý.'
      ],
      criteria: [
        { id: 'req', name: 'Hiểu đúng yêu cầu đề bài', maxScore: 1.0 },
        { id: 'content', name: 'Kiến thức và nội dung chuyên môn', maxScore: 3.0 },
        { id: 'reasoning', name: 'Lập luận, tư duy và phương pháp giải quyết', maxScore: 2.5 },
        { id: 'logic', name: 'Tính đầy đủ và logic của bài làm', maxScore: 1.5 },
        { id: 'expression', name: 'Diễn đạt, trình bày và sử dụng thuật ngữ', maxScore: 1.0 },
        { id: 'accuracy', name: 'Độ chính xác và hoàn thiện', maxScore: 1.0 }
      ]
    },
    toan: {
      id: 'rubric_toan_v1',
      name: 'Rubric chấm tự luận Toán (10 điểm)',
      totalPoints: 10.0,
      rules: [
        'Không chỉ so sánh đáp án cuối cùng; cho điểm thành phần từng bước đúng.',
        'Chấp nhận phương pháp giải khác nếu đúng và hợp lý.',
        'Sai sót tính toán nhỏ không tự động làm mất toàn bộ điểm.',
        'Tránh trừ điểm lặp lại cho cùng một lỗi kéo theo ở các bước sau.',
        'Thiếu điều kiện hoặc kết luận trừ điểm tương ứng.',
        'Không cho điểm tối đa nếu chỉ ghi đáp số mà không trình bày lời giải.'
      ],
      criteria: [
        { id: 'req', name: 'Xác định đúng yêu cầu và điều kiện', maxScore: 1.0 },
        { id: 'method', name: 'Chọn phương pháp giải phù hợp', maxScore: 1.5 },
        { id: 'transform', name: 'Biến đổi và lập luận toán học', maxScore: 3.0 },
        { id: 'calc', name: 'Tính toán chính xác', maxScore: 2.0 },
        { id: 'present', name: 'Trình bày các bước rõ ràng', maxScore: 1.5 },
        { id: 'conclusion', name: 'Kết luận, kiểm tra điều kiện', maxScore: 1.0 }
      ]
    },
    van: {
      id: 'rubric_van_v1',
      name: 'Rubric chấm tự luận Ngữ văn (10 điểm)',
      totalPoints: 10.0,
      rules: [
        'Không bắt buộc viết giống văn mẫu.',
        'Chấp nhận cách diễn đạt và cảm nhận khác nếu hợp lý, có căn cứ.',
        'Phân biệt lỗi kiến thức văn học, lỗi lập luận và lỗi diễn đạt.',
        'Không tự bịa dẫn chứng hoặc gán sai nội dung tác phẩm.',
        'Với nghị luận văn học, xem xét cả nội dung, chủ đề và đặc sắc nghệ thuật.'
      ],
      criteria: [
        { id: 'req', name: 'Xác định đúng vấn đề, yêu cầu đề', maxScore: 1.0 },
        { id: 'ideas', name: 'Nội dung và luận điểm', maxScore: 2.0 },
        { id: 'analysis', name: 'Phân tích, cảm nhận và chiều sâu lập luận', maxScore: 2.5 },
        { id: 'evidence', name: 'Dẫn chứng phù hợp, chính xác', maxScore: 1.5 },
        { id: 'structure', name: 'Bố cục và liên kết đoạn', maxScore: 1.0 },
        { id: 'lang', name: 'Diễn đạt, dùng từ, ngữ pháp', maxScore: 1.0 },
        { id: 'creative', name: 'Sáng tạo và dấu ấn riêng hợp lý', maxScore: 1.0 }
      ]
    },
    english: {
      id: 'rubric_english_v1',
      name: 'Rubric chấm viết Tiếng Anh (10 điểm)',
      totalPoints: 10.0,
      rules: [
        'Chấp nhận cách diễn đạt khác nếu đúng ngữ pháp và tự nhiên.',
        'Không trừ điểm lặp lại cho cùng một lỗi.',
        'Phân biệt lỗi làm thay đổi nghĩa và lỗi nhỏ không ảnh hưởng nghĩa.'
      ],
      criteria: [
        { id: 'req', name: 'Hoàn thành đúng yêu cầu đề', maxScore: 1.0 },
        { id: 'vocab', name: 'Từ vựng', maxScore: 2.0 },
        { id: 'grammar', name: 'Ngữ pháp và cấu trúc câu', maxScore: 2.5 },
        { id: 'coherence', name: 'Tổ chức ý và tính liên kết', maxScore: 1.5 },
        { id: 'fluency', name: 'Diễn đạt tự nhiên, phù hợp ngữ cảnh', maxScore: 2.0 },
        { id: 'mechanics', name: 'Chính tả và dấu câu', maxScore: 1.0 }
      ]
    },
    khtn: {
      id: 'rubric_khtn_v1',
      name: 'Rubric chấm tự luận KHTN (10 điểm)',
      totalPoints: 10.0,
      rules: [
        'Chấp nhận phương pháp khoa học tương đương.',
        'Kiểm tra đơn vị và điều kiện áp dụng công thức.',
        'Không chấp nhận kết luận đúng nếu lập luận mâu thuẫn kiến thức khoa học.',
        'Phân biệt lỗi tính toán với lỗi hiểu sai bản chất.'
      ],
      criteria: [
        { id: 'req', name: 'Xác định đúng vấn đề khoa học', maxScore: 1.0 },
        { id: 'knowledge', name: 'Kiến thức và nguyên lý khoa học', maxScore: 2.5 },
        { id: 'formula', name: 'Lựa chọn công thức, quy luật hoặc phương pháp', maxScore: 2.0 },
        { id: 'explain', name: 'Lập luận và giải thích hiện tượng', maxScore: 2.0 },
        { id: 'calc', name: 'Tính toán, đơn vị và kết quả', maxScore: 1.5 },
        { id: 'present', name: 'Trình bày và kết luận', maxScore: 1.0 }
      ]
    }
  };

  function getRubric(subjectId) {
    return RUBRICS[subjectId] || RUBRICS.general;
  }

  function listRubrics() {
    return RUBRICS;
  }

  return {
    getRubric: getRubric,
    listRubrics: listRubrics
  };
})();
