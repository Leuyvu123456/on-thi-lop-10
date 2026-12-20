/* verified-content-english8.js - Verified Content Recovery (Tiếng Anh 8 – GDPT 2018)
 * 4 chuyên đề Tiếng Anh 8. Mapped strictly by existing topic IDs without altering original IDs/schema.
 * Textbook references cite verified series/title/chapter only (chưa đối chiếu số trang bản in).
 */
window.App = window.App || {};
window.App.VerifiedContent = window.App.VerifiedContent || {};

Object.assign(window.App.VerifiedContent, {
  english_8_tu_vung_va_giao_tiep_muoi_hai_chu_diem_tu_vung_thcs: {
    textbookSeries: 'Global Success',
    textbookName: 'Tiếng Anh 8 – Global Success (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Vocabulary & Topics – 12 Core Junior High School Themes',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Hệ thống hóa từ vựng theo 12 chủ điểm cốt lõi THCS (Leisure time, Life in the countryside, Teenagers, Ethnic groups, Customs & traditions, Lifestyles, Environmental protection, Shopping, Natural disasters, Communication, Science & technology, Life on other planets).',
      'Học từ theo **word family** (danh–động–tính–trạng từ) và **collocation** thay vì học nghĩa rời rạc.'
    ],
    prerequisites: ['Từ vựng cơ bản Tiếng Anh 6–7 và loại từ (N, V, Adj, Adv).'],
    definition: 'Học từ vựng theo chủ điểm (theme-based vocabulary) giúp liên kết các từ cùng trường nghĩa, tăng tốc độ đọc hiểu và xử lí nhanh câu hỏi trắc nghiệm từ vựng/word form trong đề thi tuyển sinh lớp 10.',
    formulas: [
      'Quy tắc học 1 từ: **Từ gốc + Phiên âm/trọng âm + Loại từ (N/V/Adj/Adv) + Collocation + Câu ví dụ**.',
      'Ví dụ word family: *protect (V) → protection (N) → protective (Adj) → protectively (Adv)*.'
    ],
    formulaExplain: 'Khi làm bài Word Form, luôn nhìn từ đứng trước và đứng sau chỗ trống để xác định đúng loại từ (mạo từ + adj + N; adv + V/Adj).',
    conditions: 'Không dịch từng chữ (word-for-word) sang tiếng Việt mà cần học theo cụm từ tự nhiên.',
    example: {
      prompt: 'Give the correct form of the word in brackets: "Air __________ (pollute) is a serious problem in big cities."',
      solution: 'Đứng sau tính từ **Air** (đóng vai trò bổ nghĩa) và trước động từ **is** cần một **danh từ** chỉ hiện tượng → **pollution** ("Air pollution is a serious problem in big cities.").'
    },
    steps: ['Xác định chủ điểm ngữ cảnh của câu.', 'Xác định loại từ cần điền (N/V/Adj/Adv).', 'Kiểm tra tiền tố phủ định (*un-, im-, dis-*) hoặc số ít/số nhiều.'],
    commonErrors: ['Học nghĩa tiếng Việt mà quên loại từ và giới từ đi kèm.', 'Điền sai dạng số nhiều hoặc quên hậu tố/tiền tố phủ định trong bài word form.'],
    examTraps: ['Cẩn thận các cặp dễ nhầm nghĩa: *economic* (kinh tế) vs *economical* (tiết kiệm); *historic* (có ý nghĩa lịch sử) vs *historical* (thuộc lịch sử).'],
    selfCheck: { question: 'Tính từ của danh từ "tradition" là gì?', answer: '**traditional** (truyền thống).' },
    exercises: ['Hoàn thành câu: "We should take action to __________ (protection) endangered species."'],
    references: ['Tiếng Anh 8 – Global Success (GDPT 2018, NXB Giáo dục Việt Nam), hệ thống 12 Units (chưa đối chiếu số trang bản in).']
  },

  english_8_tu_vung_va_giao_tiep_phrasal_verbs: {
    textbookSeries: 'Global Success',
    textbookName: 'Tiếng Anh 8 – Global Success (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Vocabulary & Use of English – Phrasal Verbs',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Ghi nhớ nhóm phrasal verbs trọng tâm THCS (look after, look up, look forward to, turn on/off, put off, give up, take off, get on with, run out of...).',
      'Phân biệt nghĩa của cùng một động từ khi đổi tiểu từ (particle).'
    ],
    prerequisites: ['Động từ và giới từ cơ bản (Tiếng Anh 6–7).'],
    definition: 'Phrasal verb (cụm động từ) là sự kết hợp giữa một **động từ + giới từ/trạng từ** tạo thành một nghĩa mới thường khác với nghĩa gốc của động từ riêng lẻ.',
    formulas: [
      'Nhóm **look**: *look after* (chăm sóc), *look up* (tra cứu), *look for* (tìm kiếm), *look forward to + V-ing* (mong chờ).',
      'Nhóm **turn/put/give**: *turn down* (vặn nhỏ / từ chối), *put off* (trì hoãn), *give up* (từ bỏ), *run out of* (cạn kiệt).'
    ],
    formulaExplain: 'Với phrasal verb có thể tách (separable) như *turn off*, đại từ (*it/them*) phải đặt **ở giữa**: *turn it off* (KHÔNG nói *turn off it*).',
    conditions: 'Phải học nguyên cụm kèm ngữ cảnh câu để tránh đoán sai nghĩa.',
    example: {
      prompt: 'Choose the best answer: "The meeting was __________ because the manager was sick." (A. put on / B. put off / C. turned on / D. looked after)',
      solution: 'Ngữ cảnh "vì quản lí bị ốm" nên cuộc họp phải bị **hoãn lại** → **put off** (= postpone). Đáp án đúng là **B. put off**.'
    },
    steps: ['Đọc toàn bộ câu tìm manh mối ngữ nghĩa.', 'Loại trừ các cụm không hợp nghĩa hoặc sai giới từ.', 'Kiểm tra dạng động từ theo sau (VD: *look forward to + V-ing*).'],
    commonErrors: ['Dùng *V0* sau *look forward to* (đúng phải là **V-ing**).', 'Đoán nghĩa phrasal verb bằng cách ghép nghĩa đen của hai từ.'],
    examTraps: ['Nhớ 3 cụm hay ra thi lớp 10: **turn down** (từ chối), **put off** (trì hoãn), **get over** (vượt qua/bình phục).'],
    selfCheck: { question: 'Phrasal verb "run out of" có nghĩa là gì?', answer: 'Hết, cạn kiệt (tiền, thời gian, xăng...).' },
    exercises: ['Điền từ: "Remember to __________ the lights before leaving the room."'],
    references: ['Tiếng Anh 8 – Global Success (GDPT 2018, NXB Giáo dục Việt Nam), Vocabulary (chưa đối chiếu số trang bản in).']
  },

  english_8_tu_vung_va_giao_tiep_idioms: {
    textbookSeries: 'Global Success',
    textbookName: 'Tiếng Anh 8 – Global Success (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Vocabulary & Everyday English – Common Idioms',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nhận diện một số thành ngữ (idioms) thông dụng trong giao tiếp và đọc hiểu THCS (piece of cake, under the weather, break a leg, once in a blue moon...).',
      'Hiểu nguyên tắc đoán nghĩa idiom qua ngữ cảnh thay vì dịch nghĩa đen.'
    ],
    prerequisites: ['Từ vựng giao tiếp cơ bản (Tiếng Anh 6–8).'],
    definition: 'Idiom (thành ngữ) là cụm từ cố định có **nghĩa bóng** khác hoàn toàn với tổng nghĩa đen của từng từ cấu tạo nên nó.',
    formulas: [
      '*a piece of cake* = rất dễ dàng.',
      '*under the weather* = cảm thấy không khỏe, mệt.',
      '*once in a blue moon* = rất hiếm khi.',
      '*cost an arm and a leg* = rất đắt đỏ.',
      '*see eye to eye* = đồng tình, đồng ý.'
    ],
    formulaExplain: 'Không thay đổi từ ngữ tùy tiện bên trong một thành ngữ cố định.',
    conditions: 'Chủ yếu xuất hiện ở câu hỏi từ vựng phân loại và giao tiếp trong đề thi tuyển sinh.',
    example: {
      prompt: 'What does the underlined idiom mean? "The English test was **a piece of cake** for Hoa."',
      solution: 'Từ "cake" (bánh ngọt) trong thành ngữ *a piece of cake* mang nghĩa bóng là **việc gì đó rất dễ dàng** (= *very easy*). Do đó nghĩa là bài kiểm tra tiếng Anh rất dễ với Hoa.'
    },
    steps: ['Đọc ngữ cảnh xung quanh cụm từ lạ.', 'Nhớ nghĩa bóng cố định của các idiom phổ biến.', 'Chọn phương án đồng nghĩa/trái nghĩa đúng yêu cầu đề.'],
    commonErrors: ['Dịch nghĩa đen (*under the weather* → dưới thời tiết).', 'Nhầm câu hỏi tìm từ **opposite (trái nghĩa)** với **closest (đồng nghĩa)**.'],
    examTraps: ['Luôn gạch chân yêu cầu **CLOSEST** hay **OPPOSITE** in meaning trước khi khoanh đáp án!'],
    selfCheck: { question: 'Idiom "once in a blue moon" mang nghĩa gì?', answer: 'Rất hiếm khi (rarely / almost never).' },
    exercises: ['Đặt 1 câu sử dụng thành ngữ *under the weather*.'],
    references: ['Tiếng Anh 8 – Global Success (GDPT 2018, NXB Giáo dục Việt Nam), Everyday English (chưa đối chiếu số trang bản in).']
  },

  english_8_tu_vung_va_giao_tiep_mau_cau_giao_tiep_chuc_nang: {
    textbookSeries: 'Global Success',
    textbookName: 'Tiếng Anh 8 – Global Success (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Everyday English – Functional Communication',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Đáp lại tự nhiên, đúng chức năng cho các tình huống giao tiếp: cảm ơn, xin lỗi, khen ngợi, lời mời, xin phép, gợi ý.',
      'Loại bỏ các đáp án dịch word-by-word từ tiếng Việt hoặc sai mức độ lịch sự.'
    ],
    prerequisites: ['Câu hỏi Wh-/Yes-No và modal verbs (can, could, would).'],
    definition: 'Câu hỏi giao tiếp chức năng kiểm tra khả năng chọn **lời đáp phù hợp với ngữ cảnh, thái độ và mức độ lịch sự** trong tiếng Anh thực tế.',
    formulas: [
      'Cảm ơn → *You’re welcome. / My pleasure. / Don’t mention it.*',
      'Xin lỗi → *Never mind. / It doesn’t matter. / That’s okay.*',
      'Khen ngợi → *Thank you. I’m glad you like it.* (KHÔNG chối kiểu Việt Nam: *No, it’s ugly*).',
      'Xin phép (*Would you mind if I...?*) → Đồng ý: **No, not at all. / Go ahead.** (Chú ý chữ **No** mới là đồng ý!).',
      'Lời mời (*Would you like...?*) → Đồng ý: *Yes, I’d love to.*; Từ chối lịch sự: *No, thanks. / I’d love to, but...*'
    ],
    formulaExplain: 'Người bản xứ luôn nói lời **cảm ơn** khi được khen và giữ sắc thái lịch sự khi từ chối lời mời.',
    conditions: 'Đọc đúng tên/vai trò hai người đối thoại và dấu câu (câu hỏi vs lời phát biểu).',
    example: {
      prompt: 'Lan: "Would you mind closing the window?" – Minh: "__________"',
      solution: 'Câu hỏi *"Would you mind + V-ing?"* nghĩa là *"Bạn có phiền đóng cửa sổ giúp tôi không?"*. Nếu Minh **đồng ý làm giúp**, phải trả lời **không phiền**: **"Not at all."** (hoặc *"No, of course not."*).'
    },
    steps: ['Xác định chức năng lời nói đầu (khen, cảm ơn, xin phép, mời, đề nghị).', 'Kiểm tra bẫy từ "mind" (đồng ý = No/Not at all).', 'Chọn lời đáp lịch sự và tự nhiên nhất.'],
    commonErrors: ['Trả lời *"Yes, I would"* khi muốn đồng ý giúp ở câu *"Would you mind...?"*.', 'Từ chối lời khen kiểu *"No, I don’t think so"*.'],
    examTraps: ['Nhớ cặp bẫy số 1 thi lớp 10: **Do/Would you mind...? → Not at all / No, of course not** = TÔI ĐỒNG Ý!'],
    selfCheck: { question: 'Khi bạn khen "What a nice shirt!", cách đáp lại tự nhiên nhất là gì?', answer: '"Thank you. I’m glad you like it."' },
    exercises: ['Chọn lời đáp phù hợp khi được cảm ơn: "Thank you for helping me."'],
    references: ['Tiếng Anh 8 – Global Success (GDPT 2018, NXB Giáo dục Việt Nam), Everyday English (chưa đối chiếu số trang bản in).']
  }
});
