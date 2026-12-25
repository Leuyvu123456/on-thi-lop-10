import { TopicCatalogEntry } from '../types/knowledge';

/**
 * Danh mục đầy đủ môn Tiếng Anh Lớp 6–9 theo SGK Global Success (GDPT 2018)
 * kèm các chuyên đề ngữ pháp trọng tâm thi vào lớp 10.
 * Nguồn tham chiếu mục lục: https://taphuan.nxbgd.vn/tap-huan
 */
export const ENGLISH_CATALOG: TopicCatalogEntry[] = [
  // ===================== NGỮ PHÁP TRỌNG TÂM THI 10 (LỚP 9) =====================
  {
    id: 'english_9_reported_speech',
    subject: 'english',
    grade: 9,
    category: 'Ngữ pháp trọng tâm thi 10',
    subcategory: 'Chuyển đổi câu',
    name: 'Câu tường thuật (Reported Speech)',
    isExamFocus: true,
    objectives: [
      'Áp dụng đúng 3 quy tắc chuyển đổi: đại từ, lùi thì động từ và trạng từ thời gian/nơi chốn.',
      'Chuyển đổi chính xác câu kể, câu hỏi Yes/No, câu hỏi Wh- và câu mệnh lệnh.',
      'Nhận diện các trường hợp không lùi thì.',
    ],
    definition:
      'Câu tường thuật (Reported Speech) dùng để thuật lại lời nói hoặc câu hỏi của người khác mà không lặp lại nguyên văn trong dấu ngoặc kép.',
    formulas: [
      '\\text{Statement: } S + \\text{said (that) / told } O + \\text{(that)} + S + V_{\\text{lùi thì}}',
      '\\text{Yes/No: } S + \\text{asked } (O) + \\text{if / whether} + S + V_{\\text{lùi thì}}',
      '\\text{Wh-Question: } S + \\text{asked } (O) + \\text{Wh-word} + S + V_{\\text{lùi thì}}',
      '\\text{Command: } S + \\text{told / asked } O + \\text{(not) to } + V_0',
    ],
    formulaExplain:
      'Khi động từ tường thuật ở quá khứ (*said, told, asked*): Hiện tại đơn → Quá khứ đơn; Hiện tại tiếp diễn → Quá khứ tiếp diễn; *will* → *would*; *can* → *could*.',
    conditions:
      'Không lùi thì nếu động từ tường thuật ở hiện tại (*says, tells*) hoặc câu nói nêu chân lý hiển nhiên.',
    example: {
      prompt: 'Chuyển sang câu gián tiếp: "Are you going to visit Ha Long Bay tomorrow?" Nam asked me.',
      solution:
        'Đây là câu hỏi Yes/No nên dùng `if/whether`, đưa về trật tự khẳng định `I was` và đổi `tomorrow` → `the next day`:\n\n`Nam asked me if I was going to visit Ha Long Bay the next day.`',
    },
    method: [
      'Xác định loại câu: kể, hỏi Yes/No, hỏi Wh-, hay mệnh lệnh.',
      'Kiểm tra thì của động từ tường thuật.',
      'Đổi đại từ → Lùi thì → Đổi trạng từ thời gian/nơi chốn.',
      'Bỏ trợ động từ đảo ngữ và kết thúc câu hỏi gián tiếp bằng dấu chấm.',
    ],
    commonErrors: [
      'Giữ nguyên đảo ngữ câu hỏi (`if was I` thay vì `if I was`).',
      'Quên đổi `tomorrow`, `yesterday`, `now`, `tonight`.',
      'Dùng sai `said me` thay vì `told me`.',
    ],
    examTraps: [
      'Câu hỏi gián tiếp có `do/does/did`: phải bỏ trợ động từ và chia động từ chính theo thì đã lùi.',
    ],
    memoryTip: 'Ba bước chuẩn: Ngôi — Thì — Trạng từ; câu hỏi luôn về trật tự S + V!',
    selfCheck: {
      question: 'She said, "I will finish my homework tonight." → She said that ______.',
      options: {
        A: 'she will finish her homework that night',
        B: 'she would finish her homework tonight',
        C: 'she would finish her homework that night',
        D: 'I would finish my homework that night',
      },
      answer: 'C',
      explanation: 'Đổi đủ 3 yếu tố: `I → she`, `will → would`, `tonight → that night`.',
    },
    related: ['english_9_conditional_sentences', 'english_9_relative_clauses'],
  },
  {
    id: 'english_9_conditional_sentences',
    subject: 'english',
    grade: 9,
    category: 'Ngữ pháp trọng tâm thi 10',
    subcategory: 'Mệnh đề điều kiện',
    name: 'Câu điều kiện loại 1 và loại 2',
    isExamFocus: true,
    objectives: [
      'Phân biệt câu điều kiện loại 1 (có thật) và loại 2 (giả định không có thật ở hiện tại).',
      'Chia đúng động từ trong mệnh đề *If* và mệnh đề chính.',
      'Chuyển đổi chính xác giữa *If...not* và *Unless*.',
    ],
    definition:
      'Câu điều kiện diễn tả mối quan hệ giả thiết – kết quả giữa hai hành động. Trọng tâm thi vào 10 là loại 1 (khả năng xảy ra cao) và loại 2 (trái thực tế hiện tại).',
    formulas: [
      '\\text{Loại 1: } \\text{If } + S + V_{(s/es)},\\ S + \\text{will / can / may} + V_0',
      '\\text{Loại 2: } \\text{If } + S + V_2/V_{ed}\\ (\\text{be} \\to \\text{were}),\\ S + \\text{would / could} + V_0',
      '\\text{Unless} = \\text{If ... not}',
    ],
    formulaExplain:
      'Trong điều kiện loại 2, `to be` dùng `were` cho tất cả các ngôi (`If I were you...`).',
    conditions: 'Sau `Unless` luôn dùng động từ khẳng định (không dùng phủ định kép).',
    example: {
      prompt: 'Viết lại câu: "Study harder, or you will fail the entrance exam."',
      solution:
        '- `If you don\'t study harder, you will fail the entrance exam.`\n- `Unless you study harder, you will fail the entrance exam.`',
    },
    method: [
      'Xác định tình huống có thật (loại 1) hay trái hiện tại (loại 2).',
      'Nếu viết lại từ câu thực tế ở hiện tại (`Because / So`), đổi nghĩa khẳng định ↔ phủ định và lùi về loại 2.',
    ],
    commonErrors: [
      'Dùng `will` trong mệnh đề `If`.',
      'Dùng phủ định kép sau `Unless`.',
    ],
    examTraps: [
      'Mệnh đề chính loại 1 có thể là câu mệnh lệnh (`If you feel tired, take a rest.`).',
    ],
    memoryTip: 'Loại 1: Hiện – Will (có thật). Loại 2: Quá – Would (không thật). Unless = If not!',
    selfCheck: {
      question: 'If I ______ enough money, I would buy a new laptop for my online classes.',
      options: { A: 'have', B: 'had', C: 'will have', D: 'would have' },
      answer: 'B',
      explanation: 'Mệnh đề chính có `would buy` (loại 2) nên mệnh đề `If` chia quá khứ đơn: `had`.',
    },
    related: ['english_9_reported_speech', 'english_9_relative_clauses'],
  },
  {
    id: 'english_9_relative_clauses',
    subject: 'english',
    grade: 9,
    category: 'Ngữ pháp trọng tâm thi 10',
    subcategory: 'Kết hợp câu',
    name: 'Mệnh đề quan hệ (Relative Clauses)',
    isExamFocus: true,
    objectives: [
      'Dùng đúng `who, whom, which, whose, that, where, when, why`.',
      'Phân biệt mệnh đề xác định và không xác định (có dấu phẩy).',
      'Nối hai câu đơn mà không lặp lại danh từ/đại từ.',
    ],
    definition:
      'Mệnh đề quan hệ dùng để bổ sung thông tin cho danh từ đứng ngay trước nó, giúp câu văn mạch lạc và tránh lặp từ.',
    formulas: [
      'N_{\\text{người}} + \\text{who } (+ V) \\ /\\ \\text{whom } (+ S + V)',
      'N_{\\text{vật}} + \\text{which } (+ V / S + V)',
      'N_{\\text{sở hữu}} + \\text{whose} + N',
      'N_{\\text{nơi chốn / thời gian}} + \\text{where / when} + S + V',
    ],
    formulaExplain:
      '`that` thay được cho `who, whom, which` trong mệnh đề xác định nhưng không dùng sau dấu phẩy hoặc giới từ.',
    conditions:
      'Không dùng `that` sau dấu phẩy `,` (mệnh đề không xác định) hoặc ngay sau giới từ (`in, on, at, to`).',
    example: {
      prompt: 'Nối câu: "The book is very interesting. I borrowed it from the library yesterday."',
      solution:
        'Thay `it` bằng `which` (hoặc `that`) và lược bỏ `it`:\n\n`The book which (that) I borrowed from the library yesterday is very interesting.`',
    },
    method: [
      'Tìm danh từ chung ở hai câu.',
      'Chọn đại từ quan hệ phù hợp vai trò (người/vật/sở hữu/nơi chốn).',
      'Bỏ từ lặp (`it, him, her, them, there`) ở mệnh đề sau.',
    ],
    commonErrors: [
      'Quên xóa đại từ lặp ở cuối câu.',
      'Dùng `where` khi câu sau thiếu tân ngữ (phải dùng `which`).',
    ],
    examTraps: [
      'Nếu sau chỗ trống có `in/at/on` ở cuối câu chỉ nơi chốn → chọn `which`, không chọn `where`.',
    ],
    memoryTip: 'Sau dấu phẩy và giới từ: nói KHÔNG với "that"; nơi chốn thiếu tân ngữ: chọn "which".',
    selfCheck: {
      question: 'My aunt, ______ lives in Da Nang, is coming to visit us this weekend.',
      options: { A: 'that', B: 'which', C: 'who', D: 'whom' },
      answer: 'C',
      explanation: 'Danh từ chỉ người, thiếu chủ ngữ và nằm sau dấu phẩy → chọn `who`.',
    },
    related: ['english_9_reported_speech', 'english_9_conditional_sentences'],
  },

  // ===================== TIẾNG ANH 9 (GLOBAL SUCCESS — 12 UNITS) =====================
  { id: 'english_9_unit_1', subject: 'english', grade: 9, category: 'Global Success 9', subcategory: 'Units 1–6', name: 'Unit 1: Local Community (Từ hỏi + to V, Phrasal verbs)', isExamFocus: true },
  { id: 'english_9_unit_2', subject: 'english', grade: 9, category: 'Global Success 9', subcategory: 'Units 1–6', name: 'Unit 2: City Life (So sánh kép & Phrasal verbs)', isExamFocus: true },
  { id: 'english_9_unit_3', subject: 'english', grade: 9, category: 'Global Success 9', subcategory: 'Units 1–6', name: 'Unit 3: Healthy Living for Teens (Động từ khuyết thiếu trong điều kiện loại 1)', isExamFocus: true },
  { id: 'english_9_unit_4', subject: 'english', grade: 9, category: 'Global Success 9', subcategory: 'Units 1–6', name: 'Unit 4: Remembering the Past (Quá khứ tiếp diễn & Wish)', isExamFocus: true },
  { id: 'english_9_unit_5', subject: 'english', grade: 9, category: 'Global Success 9', subcategory: 'Units 1–6', name: 'Unit 5: Our Experiences (Thì Hiện tại hoàn thành)', isExamFocus: true },
  { id: 'english_9_unit_6', subject: 'english', grade: 9, category: 'Global Success 9', subcategory: 'Units 1–6', name: 'Unit 6: Vietnamese Lifestyle: Then and Now (V-ing & to V)', isExamFocus: true },
  { id: 'english_9_unit_7', subject: 'english', grade: 9, category: 'Global Success 9', subcategory: 'Units 7–12', name: 'Unit 7: Natural Wonders of the World (Câu hỏi Yes/No gián tiếp)', isExamFocus: true },
  { id: 'english_9_unit_8', subject: 'english', grade: 9, category: 'Global Success 9', subcategory: 'Units 7–12', name: 'Unit 8: Tourism (Đại từ quan hệ who, which, whose)', isExamFocus: true },
  { id: 'english_9_unit_9', subject: 'english', grade: 9, category: 'Global Success 9', subcategory: 'Units 7–12', name: 'Unit 9: World Englishes (Mệnh đề quan hệ xác định)', isExamFocus: true },
  { id: 'english_9_unit_10', subject: 'english', grade: 9, category: 'Global Success 9', subcategory: 'Units 7–12', name: 'Unit 10: Planet Earth (Mệnh đề quan hệ không xác định)', isExamFocus: true },
  { id: 'english_9_unit_11', subject: 'english', grade: 9, category: 'Global Success 9', subcategory: 'Units 7–12', name: 'Unit 11: Electronic Devices (suggest/advise/recommend + V-ing / that S (should) V)', isExamFocus: true },
  { id: 'english_9_unit_12', subject: 'english', grade: 9, category: 'Global Success 9', subcategory: 'Units 7–12', name: 'Unit 12: Career Choices (Mệnh đề trạng ngữ chỉ nguyên nhân, kết quả, nhượng bộ)', isExamFocus: true },

  // ===================== TIẾNG ANH 8 (GLOBAL SUCCESS — 12 UNITS) =====================
  { id: 'english_8_unit_1', subject: 'english', grade: 8, category: 'Global Success 8', subcategory: 'Units 1–6', name: 'Unit 1: Leisure Time (Verbs of liking + V-ing / to V)', isExamFocus: false },
  { id: 'english_8_unit_2', subject: 'english', grade: 8, category: 'Global Success 8', subcategory: 'Units 1–6', name: 'Unit 2: Life in the Countryside (So sánh hơn của trạng từ)', isExamFocus: false },
  { id: 'english_8_unit_3', subject: 'english', grade: 8, category: 'Global Success 8', subcategory: 'Units 1–6', name: 'Unit 3: Teenagers (Câu đơn và câu ghép với FANBOYS)', isExamFocus: false },
  { id: 'english_8_unit_4', subject: 'english', grade: 8, category: 'Global Success 8', subcategory: 'Units 1–6', name: 'Unit 4: Ethnic Groups of Viet Nam (Câu hỏi Yes/No & Wh-, Danh từ đếm được)', isExamFocus: false },
  { id: 'english_8_unit_5', subject: 'english', grade: 8, category: 'Global Success 8', subcategory: 'Units 1–6', name: 'Unit 5: Our Customs and Traditions (Mạo từ a, an, the & zero article)', isExamFocus: true },
  { id: 'english_8_unit_6', subject: 'english', grade: 8, category: 'Global Success 8', subcategory: 'Units 1–6', name: 'Unit 6: Lifestyles (Tương lai đơn & Điều kiện loại 1)', isExamFocus: true },
  { id: 'english_8_unit_7', subject: 'english', grade: 8, category: 'Global Success 8', subcategory: 'Units 7–12', name: 'Unit 7: Environmental Protection (Câu phức với mệnh đề trạng ngữ thời gian)', isExamFocus: true },
  { id: 'english_8_unit_8', subject: 'english', grade: 8, category: 'Global Success 8', subcategory: 'Units 7–12', name: 'Unit 8: Shopping (Trạng từ chỉ tần suất & Hiện tại đơn cho lịch trình)', isExamFocus: false },
  { id: 'english_8_unit_9', subject: 'english', grade: 8, category: 'Global Success 8', subcategory: 'Units 7–12', name: 'Unit 9: Natural Disasters (Thì Quá khứ tiếp diễn)', isExamFocus: true },
  { id: 'english_8_unit_10', subject: 'english', grade: 8, category: 'Global Success 8', subcategory: 'Units 7–12', name: 'Unit 10: Communication in the Future (Giới từ chỉ thời gian, nơi chốn & Đại từ sở hữu)', isExamFocus: false },
  { id: 'english_8_unit_11', subject: 'english', grade: 8, category: 'Global Success 8', subcategory: 'Units 7–12', name: 'Unit 11: Science and Technology (Câu tường thuật - Câu kể)', isExamFocus: true },
  { id: 'english_8_unit_12', subject: 'english', grade: 8, category: 'Global Success 8', subcategory: 'Units 7–12', name: 'Unit 12: Life on Other Planets (Câu tường thuật - Câu hỏi)', isExamFocus: true },

  // ===================== TIẾNG ANH 7 (GLOBAL SUCCESS — 12 UNITS) =====================
  { id: 'english_7_unit_1', subject: 'english', grade: 7, category: 'Global Success 7', subcategory: 'Units 1–6', name: 'Unit 1: Hobbies (Thì Hiện tại đơn & động từ chỉ sở thích)', isExamFocus: false },
  { id: 'english_7_unit_2', subject: 'english', grade: 7, category: 'Global Success 7', subcategory: 'Units 1–6', name: 'Unit 2: Healthy Living (Câu đơn - Simple sentences)', isExamFocus: false },
  { id: 'english_7_unit_3', subject: 'english', grade: 7, category: 'Global Success 7', subcategory: 'Units 1–6', name: 'Unit 3: Community Service (Thì Quá khứ đơn)', isExamFocus: true },
  { id: 'english_7_unit_4', subject: 'english', grade: 7, category: 'Global Success 7', subcategory: 'Units 1–6', name: 'Unit 4: Music and Arts (So sánh like, different from, (not) as...as)', isExamFocus: true },
  { id: 'english_7_unit_5', subject: 'english', grade: 7, category: 'Global Success 7', subcategory: 'Units 1–6', name: 'Unit 5: Food and Drink (Some, any, a lot of, lots of)', isExamFocus: false },
  { id: 'english_7_unit_6', subject: 'english', grade: 7, category: 'Global Success 7', subcategory: 'Units 1–6', name: 'Unit 6: A Visit to a School (Giới từ thời gian và nơi chốn at, in, on)', isExamFocus: false },
  { id: 'english_7_unit_7', subject: 'english', grade: 7, category: 'Global Success 7', subcategory: 'Units 7–12', name: 'Unit 7: Traffic (It indicating distance & should / shouldn\'t)', isExamFocus: false },
  { id: 'english_7_unit_8', subject: 'english', grade: 7, category: 'Global Success 7', subcategory: 'Units 7–12', name: 'Unit 8: Films (Although / Though / However)', isExamFocus: true },
  { id: 'english_7_unit_9', subject: 'english', grade: 7, category: 'Global Success 7', subcategory: 'Units 7–12', name: 'Unit 9: Festivals Around the World (Câu hỏi Yes/No)', isExamFocus: false },
  { id: 'english_7_unit_10', subject: 'english', grade: 7, category: 'Global Success 7', subcategory: 'Units 7–12', name: 'Unit 10: Energy Sources (Thì Hiện tại tiếp diễn)', isExamFocus: false },
  { id: 'english_7_unit_11', subject: 'english', grade: 7, category: 'Global Success 7', subcategory: 'Units 7–12', name: 'Unit 11: Travelling in the Future (Thì Tương lai đơn & Đại từ sở hữu)', isExamFocus: false },
  { id: 'english_7_unit_12', subject: 'english', grade: 7, category: 'Global Success 7', subcategory: 'Units 7–12', name: 'Unit 12: English-Speaking Countries (Mạo từ a, an, the)', isExamFocus: false },

  // ===================== TIẾNG ANH 6 (GLOBAL SUCCESS — 12 UNITS) =====================
  { id: 'english_6_unit_1', subject: 'english', grade: 6, category: 'Global Success 6', subcategory: 'Units 1–6', name: 'Unit 1: My New School (Thì Hiện tại đơn & trạng từ tần suất)', isExamFocus: false },
  { id: 'english_6_unit_2', subject: 'english', grade: 6, category: 'Global Success 6', subcategory: 'Units 1–6', name: 'Unit 2: My House (Sở hữu cách & giới từ chỉ nơi chốn)', isExamFocus: false },
  { id: 'english_6_unit_3', subject: 'english', grade: 6, category: 'Global Success 6', subcategory: 'Units 1–6', name: 'Unit 3: My Friends (Thì Hiện tại tiếp diễn)', isExamFocus: false },
  { id: 'english_6_unit_4', subject: 'english', grade: 6, category: 'Global Success 6', subcategory: 'Units 1–6', name: 'Unit 4: My Neighbourhood (Tính từ so sánh hơn)', isExamFocus: false },
  { id: 'english_6_unit_5', subject: 'english', grade: 6, category: 'Global Success 6', subcategory: 'Units 1–6', name: 'Unit 5: Natural Wonders of Viet Nam (Danh từ đếm được/không đếm được, must)', isExamFocus: false },
  { id: 'english_6_unit_6', subject: 'english', grade: 6, category: 'Global Success 6', subcategory: 'Units 1–6', name: 'Unit 6: Our Tet Holiday (Should / shouldn\'t, some / any)', isExamFocus: false },
  { id: 'english_6_unit_7', subject: 'english', grade: 6, category: 'Global Success 6', subcategory: 'Units 7–12', name: 'Unit 7: Television (Từ hỏi Wh- & liên từ and, but, so)', isExamFocus: false },
  { id: 'english_6_unit_8', subject: 'english', grade: 6, category: 'Global Success 6', subcategory: 'Units 7–12', name: 'Unit 8: Sports and Games (Thì Quá khứ đơn & câu mệnh lệnh)', isExamFocus: false },
  { id: 'english_6_unit_9', subject: 'english', grade: 6, category: 'Global Success 6', subcategory: 'Units 7–12', name: 'Unit 9: Cities of the World (Tính từ sở hữu & đại từ sở hữu)', isExamFocus: false },
  { id: 'english_6_unit_10', subject: 'english', grade: 6, category: 'Global Success 6', subcategory: 'Units 7–12', name: 'Unit 10: Our Houses in the Future (Thì Tương lai đơn & might)', isExamFocus: false },
  { id: 'english_6_unit_11', subject: 'english', grade: 6, category: 'Global Success 6', subcategory: 'Units 7–12', name: 'Unit 11: Our Greener World (Mạo từ & câu điều kiện loại 1)', isExamFocus: false },
  { id: 'english_6_unit_12', subject: 'english', grade: 6, category: 'Global Success 6', subcategory: 'Units 7–12', name: 'Unit 12: Robots (Tính từ so sánh nhất)', isExamFocus: false },
];
