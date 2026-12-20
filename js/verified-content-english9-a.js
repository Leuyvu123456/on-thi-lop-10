/* verified-content-english9-a.js - Batch 4A: English 9 Lessons 1–14 (GDPT 2018 – Global Success) */
window.App = window.App || {};
window.App.VerifiedContent = window.App.VerifiedContent || {};

Object.assign(window.App.VerifiedContent, {
  english_9_ngu_am_va_trong_am_quy_tac_trong_am_tu_hai_am_tiet: {
    textbookSeries: 'Global Success',
    textbookName: 'Tiếng Anh 9 – Global Success (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phonetics & Word Stress – Two-syllable words',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    curriculumNote: 'Câu hỏi trọng âm xuất hiện thường xuyên trong đề thi tuyển sinh lớp 10 (1–2 câu trắc nghiệm).',
    objectives: ['Phân biệt quy tắc trọng âm của danh từ/tính từ 2 âm tiết với động từ 2 âm tiết.', 'Nhận diện các ngoại lệ phổ biến trong đề thi vào 10.'],
    prerequisites: ['Nhận biết số lượng âm tiết và phân biệt từ loại (N, Adj, V).'],
    definition: 'Trọng âm của từ (word stress) là âm tiết được đọc mạnh, rõ và cao hơn các âm tiết còn lại. Trong từ điển, dấu phẩy trên (ˈ) đặt ngay trước âm tiết mang trọng âm.',
    formulas: [
      'Danh từ & Tính từ 2 âm tiết: đa số nhấn âm 1 (VD: ˈteacher, ˈhappy, ˈmarket, ˈcareful).',
      'Động từ 2 âm tiết: đa số nhấn âm 2 (VD: reˈlax, deˈcide, inˈvite, aˈgree).',
      'Ngoại lệ hay thi (nhấn âm 1 dù là động từ): ˈvisit, ˈlisten, ˈopen, ˈenter, ˈhappen, ˈpromise, ˈfinish, ˈanswer.',
      'Ngoại lệ danh từ/tính từ (nhấn âm 2): maˈchine, hoˈtel, adˈvice, eˈvent, poˈlice.'
    ],
    formulaExplain: 'Cặp từ vừa là danh từ vừa là động từ: ˈrecord (N) – reˈcord (V); ˈpresent (N/Adj) – preˈsent (V).',
    conditions: 'Quy tắc mang tính xu hướng đa số, luôn học thuộc nhóm ngoại lệ hay xuất hiện trong đề thi.',
    example: {
      prompt: 'Chọn từ có trọng âm khác với các từ còn lại: A. happy  B. listen  C. decide  D. visit',
      solution: 'Bước 1: ˈhappy (Adj, âm 1); ˈlisten (V ngoại lệ, âm 1); ˈvisit (V ngoại lệ, âm 1).\nBước 2: deˈcide (V thường, âm 2).\nĐáp án: C. decide.'
    },
    exercises: [{ prompt: 'Chọn từ trọng âm khác: A. teacher  B. hotel  C. market  D. careful', answer: 'B. hoˈtel (âm 2; các từ còn lại nhấn âm 1).' }],
    method: ['Xác định từ loại từng đáp án.', 'Áp dụng quy tắc N/Adj (âm 1), V (âm 2).', 'Kiểm tra lại danh sách ngoại lệ quen thuộc.'],
    commonErrors: ['Mặc định mọi động từ 2 âm tiết đều nhấn âm 2 (quên ˈvisit, ˈlisten, ˈopen).', 'Không phân biệt cách nhấn âm của từ vừa là danh từ vừa là động từ.'],
    examTraps: ['Các từ tận cùng bằng -er, -en, -ow, -y thường nhấn âm 1 dù là động từ (ˈanswer, ˈfollow).'],
    memoryTip: 'N/Adj 2 âm tiết → nhấn 1; Verb 2 âm tiết → nhấn 2 (trừ nhóm ˈvisit, ˈlisten, ˈopen).',
    selfCheck: {
      question: 'Từ nào sau đây có trọng âm rơi vào âm tiết thứ 2?',
      options: { A: 'invite', B: 'visit', C: 'happy', D: 'market' },
      answer: 'A',
      explanation: 'inˈvite là động từ 2 âm tiết theo quy tắc (âm 2); ˈvisit là động từ ngoại lệ (âm 1).'
    },
    references: ['SGK Tiếng Anh 9 – Global Success (GDPT 2018), NXB Giáo dục Việt Nam — Phần Pronunciation (chưa đối chiếu số trang bản in).'],
    related: ['Quy tắc trọng âm từ ba âm tiết', 'Trọng âm theo hậu tố']
  },

  english_9_ngu_am_va_trong_am_quy_tac_trong_am_tu_ba_am_tiet: {
    textbookSeries: 'Global Success',
    textbookName: 'Tiếng Anh 9 – Global Success (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phonetics & Word Stress – Three-syllable words',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 94,
    curriculumNote: 'Kết hợp với quy tắc hậu tố để xử lý nhanh các từ 3 âm tiết dài.',
    objectives: ['Xác định đúng trọng âm của từ 3 âm tiết dựa vào đuôi từ và độ mạnh của âm tiết.', 'Phân biệt âm yếu /ə/ không bao giờ nhận trọng âm.'],
    prerequisites: ['Quy tắc trọng âm từ 2 âm tiết.'],
    definition: 'Với từ 3 âm tiết, trọng âm thường ưu tiên rơi vào âm tiết chứa nguyên âm dài/nguyên âm đôi hoặc tuân theo quy tắc hậu tố; nguyên âm yếu /ə/ không bao giờ mang trọng âm chính.',
    formulas: [
      'Động từ/Danh từ tận cùng -ate, -ize, -fy, -y: thường nhấn âm 3 tính từ cuối (tức âm 1 của từ 3 âm tiết): ˈcelebrate, ˈorganize, ˈfamily, ˈhistory.',
      'Từ có đuôi mạnh như -tion, -sion, -ic: nhấn ngay trước hậu tố: deˈcision, eˈlectric, polˈlution.',
      'Ngoại lệ hay gặp (nhấn âm 2): imˈportant, deˈvelop, comˈputer, toˈmorrow, baˈnana.'
    ],
    formulaExplain: 'Dịch nghĩa và đọc tự nhiên từng từ giúp kiểm tra lại xem trọng âm có rơi vào âm yếu /ə/ hay không.',
    conditions: 'Không được đếm sai số lượng âm tiết (VD: "comfortable" có 3 hoặc 4 âm tiết tùy cách đọc, "interesting" thường đọc 3 âm tiết /ˈɪntrəstɪŋ/).',
    example: {
      prompt: 'Chọn từ có trọng âm khác: A. family  B. history  C. computer  D. celebrate',
      solution: 'ˈfamily (âm 1), ˈhistory (âm 1), ˈcelebrate (âm 1), comˈputer (âm 2).\nĐáp án: C. computer.'
    },
    exercises: [{ prompt: 'Trọng âm của "important" rơi vào âm tiết thứ mấy?', answer: 'Âm tiết thứ 2: imˈportant.' }],
    method: ['Kiểm tra hậu tố đặc biệt trước.', 'Loại trừ các âm tiết đọc nhẹ thành /ə/.'],
    commonErrors: ['Nhấn trọng âm vào tiền tố không mang nghĩa chính.', 'Đếm sai âm tiết chứa nguyên âm câm (VD: -ed không phát âm).'],
    examTraps: ['Nhóm từ ˈdifficult, ˈdifferent, ˈnational nhấn âm 1 trong khi imˈportant, exˈpensive nhấn âm 2.'],
    memoryTip: 'Âm /ə/ không bao giờ nhận trọng âm; đuôi -ate/-ize/-y ở từ 3 âm tiết thường nhấn âm 1.',
    selfCheck: {
      question: 'Từ nào có trọng âm rơi vào âm tiết thứ 1?',
      options: { A: 'celebrate', B: 'important', C: 'computer', D: 'tomorrow' },
      answer: 'A',
      explanation: 'ˈcelebrate (đuôi -ate) nhấn âm 1; ba từ còn lại nhấn âm 2.'
    },
    references: ['SGK Tiếng Anh 9 – Global Success (GDPT 2018), NXB Giáo dục Việt Nam — Phần Pronunciation (chưa đối chiếu số trang bản in).'],
    related: ['Trọng âm theo hậu tố', 'Trọng âm theo tiền tố']
  },

  english_9_ngu_am_va_trong_am_trong_am_theo_hau_to: {
    textbookSeries: 'Global Success',
    textbookName: 'Tiếng Anh 9 – Global Success (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phonetics & Word Stress – Suffixes',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    curriculumNote: 'Quy tắc hậu tố là mẹo nhanh và chính xác nhất trong bài thi trọng âm.',
    objectives: ['Phân biệt 3 nhóm hậu tố: nhận trọng âm, kéo trọng âm ngay trước nó, và không làm đổi trọng âm từ gốc.',
      'Áp dụng nhanh quy tắc hậu tố để xử lí câu hỏi trọng âm trong đề tuyển sinh lớp 10.'],
    prerequisites: ['Quy tắc trọng âm từ 2–3 âm tiết.'],
    definition: 'Hậu tố (suffix) là phần gắn vào cuối từ gốc. Tùy từng loại hậu tố, trọng âm có thể rơi thẳng vào chính nó, rơi ngay trước nó, hoặc giữ nguyên ở từ gốc.',
    formulas: [
      'Nhóm 1 – Nhấn CHÍNH hậu tố: -ee, -eer, -ese, -ette, -ique (VD: engiˈneer, Vietnamˈese, uˈnique, refuˈgee).',
      'Nhóm 2 – Nhấn NGAY TRƯỚC hậu tố: -tion, -sion, -ic, -ial, -ity (VD: eduˈcation, scienˈtific, possiˈbility).',
      'Nhóm 3 – KHÔNG đổi trọng âm từ gốc: -ful, -less, -ness, -ment, -ly, -able, -er, -ing (VD: ˈbeauty → ˈbeautiful, ˈhappy → ˈhappily).'
    ],
    formulaExplain: 'Nắm chắc 3 nhóm này giải được phần lớn câu hỏi trọng âm từ dài trong đề thi lớp 10.',
    conditions: 'Lưu ý ngoại lệ nhỏ: ˈtelevision, ˈArabic, ˈCatholic, ˈpolitics.',
    example: {
      prompt: 'Xác định trọng âm của: engineer, education, beautifully.',
      solution: '1. engiˈneer (đuôi -eer → nhấn chính nó, âm 3).\n2. eduˈcation (đuôi -tion → nhấn ngay trước nó, âm 3).\n3. ˈbeautifully (đuôi -ful, -ly không đổi trọng âm gốc ˈbeauty → âm 1).'
    },
    exercises: [{ prompt: 'Trọng âm của "scientific" rơi vào âm tiết nào?', answer: 'Âm 3: scienˈtific (ngay trước hậu tố -ic).' }],
    method: ['Nhìn đuôi từ trước khi đọc cả từ.', 'Xếp vào nhóm 1, 2 hay 3 để xác định vị trí trọng âm.'],
    commonErrors: ['Nhấn thẳng vào -tion thay vì âm ngay trước -tion.', 'Nghĩ thêm -ment/-ness sẽ dịch chuyển trọng âm.'],
    examTraps: ['Ngoại lệ ˈpolitics, ˈArabic dù có đuôi -ic.'],
    memoryTip: '-eer/-ese/-ique: nhấn CHÍNH nó. -tion/-ic/-ity: nhấn TRƯỚC nó. -ful/-less/-ly/-ment: GIỮ NGUYÊN.',
    selfCheck: {
      question: 'Từ nào có trọng âm rơi vào chính hậu tố cuối?',
      options: { A: 'Vietnamese', B: 'education', C: 'careful', D: 'happily' },
      answer: 'A',
      explanation: 'Hậu tố -ese luôn nhận trọng âm chính: Vietnamˈese.'
    },
    references: ['SGK Tiếng Anh 9 – Global Success (GDPT 2018), NXB Giáo dục Việt Nam — Phần Pronunciation (chưa đối chiếu số trang bản in).'],
    related: ['Trọng âm theo tiền tố', 'Quy tắc trọng âm từ ba âm tiết']
  },

  english_9_ngu_am_va_trong_am_trong_am_theo_tien_to: {
    textbookSeries: 'Global Success',
    textbookName: 'Tiếng Anh 9 – Global Success (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phonetics & Word Stress – Prefixes',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 94,
    curriculumNote: 'Giúp giải nhanh các từ phủ định hoặc từ ghép có tiền tố.',
    objectives: ['Áp dụng quy tắc tiền tố (un-, in-, im-, dis-, re-, mis-) không làm thay đổi trọng âm của từ gốc.',
      'Nhận diện một số trường hợp ngoại lệ phổ biến như ˈrecord (N) và reˈcord (V).'],
    prerequisites: ['Trọng âm theo hậu tố.'],
    definition: 'Tiền tố (prefix) là phần gắn vào đầu từ gốc để tạo nghĩa phủ định, lặp lại hoặc đối lập. Đa số tiền tố trong tiếng Anh KHÔNG nhận trọng âm chính.',
    formulas: [
      'un-, in-, im-, il-, ir-, dis-, re-, mis-, non- → trọng âm giữ ở từ gốc.',
      'Ví dụ: ˈhappy → unˈhappy; poˈlite → impoˈlite; aˈgree → disaˈgree; ˈwrite → reˈwrite; underˈstand → misunderˈstand.'
    ],
    formulaExplain: 'Tách tiền tố ra, tìm trọng âm của từ gốc còn lại rồi giữ nguyên vị trí đó.',
    conditions: 'Ngoại lệ: một số danh từ bắt đầu bằng tiền tố như ˈrecord, ˈpreview, ˈnonsense có thể nhấn ở tiền tố.',
    example: {
      prompt: 'Xác định trọng âm của "uncomfortable" và "disagree".',
      solution: '1. un- + ˈcomfortable → unˈcomfortable (âm 2).\n2. dis- + aˈgree → disaˈgree (âm 3).'
    },
    exercises: [{ prompt: 'Từ "impossible" nhấn âm tiết nào?', answer: 'Âm 2: imˈpossible (giữ trọng âm của ˈpossible).' }],
    method: ['Che tiền tố lại → đọc từ gốc → trả tiền tố vào và giữ nguyên trọng âm.'],
    commonErrors: ['Tự động nhấn vào tiền tố phủ định un-/im-.',
      'Không tách tiền tố ra để xác định trọng âm của từ gốc trước khi kết luận.'],
    examTraps: ['Nhầm trọng âm động từ có nghĩa lặp lại (reˈbuild) với danh từ (ˈrefund).'],
    memoryTip: 'Tiền tố phủ định un-/im-/dis-/re- → bỏ qua nó, nhấn vào từ gốc!',
    selfCheck: {
      question: 'Từ "disagree" nhấn vào âm tiết thứ mấy?',
      options: { A: 'Âm tiết thứ 3 (disaˈgree)', B: 'Âm tiết thứ 1', C: 'Âm tiết thứ 2', D: 'Cả 3 âm như nhau' },
      answer: 'A',
      explanation: 'dis- là tiền tố không nhận trọng âm; aˈgree nhấn âm 2 nên disaˈgree nhấn âm 3.'
    },
    references: ['SGK Tiếng Anh 9 – Global Success (GDPT 2018), NXB Giáo dục Việt Nam — Phần Pronunciation (chưa đối chiếu số trang bản in).'],
    related: ['Trọng âm theo hậu tố', 'Quy tắc trọng âm từ hai âm tiết']
  },

  english_9_ngu_phap_cot_loi_so_sanh_bang: {
    textbookSeries: 'Global Success',
    textbookName: 'Tiếng Anh 9 – Global Success (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Core Grammar – Comparisons (Equal)',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    curriculumNote: 'Rất hay gặp trong bài viết lại câu (sentence transformation) thi lớp 10.',
    objectives: ['Sử dụng đúng cấu trúc as ... as và not as/so ... as với tính từ và trạng từ.', 'Biết chuyển đổi giữa câu so sánh bằng phủ định và so sánh hơn.'],
    prerequisites: ['Phân biệt tính từ (Adj) và trạng từ (Adv).'],
    definition: 'So sánh bằng dùng để diễn tả hai người, vật hoặc hành động có mức độ tương đương (khẳng định) hoặc không tương đương (phủ định) nhau.',
    formulas: [
      'Khẳng định: S + V/be + as + adj/adv + as + N/pronoun.',
      'Phủ định: S + be not / aux not V + as/so + adj/adv + as + N/pronoun.',
      'Chuyển đổi hay thi: A is not as tall as B ⇔ B is taller than A.'
    ],
    formulaExplain: 'Giữa hai từ "as ... as" luôn giữ NGUYÊN DẠNG tính từ/trạng từ (không thêm -er hay more).',
    conditions: 'Dùng tính từ sau động từ nối (be, look, feel, seem...); dùng trạng từ sau động từ thường (run, speak, drive...).',
    example: {
      prompt: 'Viết lại câu không đổi nghĩa: "Nam is taller than Minh."',
      solution: 'Bước 1: Đảo chủ ngữ: Minh là người thấp hơn.\nBước 2: Dùng cấu trúc phủ định so sánh bằng: "Minh is not as/so tall as Nam."'
    },
    exercises: [{ prompt: 'Dịch sang tiếng Anh: "Lan chạy nhanh bằng chị gái cô ấy."', answer: 'Lan runs as fast as her sister.' }],
    method: ['Kiểm tra động từ trước chỗ trống là linking verb hay động từ thường để chọn adj/adv nguyên mẫu.'],
    commonErrors: ['Viết sai "as taller as" hoặc "as fastly as" (fast là cả tính từ lẫn trạng từ).'],
    examTraps: ['Dùng "so ... as" trong câu khẳng định (chỉ dùng "so ... as" trong câu phủ định).'],
    memoryTip: 'Giữa AS ... AS luôn để tính/trạng từ NGUYÊN BẢN.',
    selfCheck: {
      question: 'Chọn câu đúng ngữ pháp:',
      options: { A: 'This bag is as expensive as that one.', B: 'This bag is as more expensive as that one.', C: 'This bag is expensive as that one.', D: 'This bag is so expensive as that one.' },
      answer: 'A',
      explanation: 'Câu khẳng định dùng "as + adj nguyên mẫu + as".'
    },
    references: ['SGK Tiếng Anh 9 – Global Success (GDPT 2018), NXB Giáo dục Việt Nam — Phần Grammar Review (chưa đối chiếu số trang bản in).'],
    related: ['So sánh hơn', 'So sánh nhất']
  },

  english_9_ngu_phap_cot_loi_so_sanh_hon: {
    textbookSeries: 'Global Success',
    textbookName: 'Tiếng Anh 9 – Global Success (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Core Grammar – Comparative',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    curriculumNote: 'Chú ý cả trường hợp tính từ bất quy tắc và từ nhấn mạnh (much, a lot, far, a bit).',
    objectives: ['Hình thành đúng so sánh hơn với tính/trạng từ ngắn, dài và bất quy tắc.', 'Dùng đúng từ nhấn mạnh mức độ trước dạng so sánh hơn.'],
    prerequisites: ['So sánh bằng và nhận biết âm tiết.'],
    definition: 'So sánh hơn dùng để so sánh sự khác biệt về mức độ giữa HAI đối tượng (người, vật hoặc hành động).',
    formulas: [
      'Tính/trạng từ ngắn: adj/adv-er + than (VD: taller than, faster than).',
      'Tính/trạng từ dài: more + adj/adv + than (VD: more interesting than).',
      'Bất quy tắc: good/well → better; bad/badly → worse; far → farther/further; many/much → more; little → less.'
    ],
    formulaExplain: 'Có thể nhấn mạnh so sánh hơn bằng: much / far / a lot / a bit / slightly + so sánh hơn (KHÔNG dùng "very"!).',
    conditions: 'Không bao giờ dùng song song "more" và "-er" (sai: more taller).',
    example: {
      prompt: 'Điền dạng đúng: "Today is much ______ (hot) than yesterday."',
      solution: 'Bước 1: "hot" là tính từ ngắn 1 âm tiết kết thúc bởi 1 nguyên âm + 1 phụ âm → gấp đôi "t" rồi thêm -er.\nBước 2: Đáp án đúng là **hotter**.'
    },
    exercises: [{ prompt: 'Sửa lỗi: "She speaks English more better than me."', answer: 'Bỏ "more" → "She speaks English better than me."' }],
    method: ['Đếm âm tiết của từ, kiểm tra nhóm bất quy tắc và quy tắc gấp đôi phụ âm cuối.'],
    commonErrors: ['Dùng "more better", "more easier" (lỗi lặp so sánh hơn).', 'Dùng "very taller" thay vì "much taller".'],
    examTraps: ['Các tính từ 2 âm tiết tận cùng -y, -ow, -er, -le thường chia như tính từ ngắn (happier, narrower).'],
    memoryTip: 'Ngắn thêm -ER, dài thêm MORE; nhấn mạnh dùng MUCH/FAR, cấm dùng VERY.',
    selfCheck: {
      question: 'Chọn đáp án đúng: "Traveling by plane is ______ faster than by train."',
      options: { A: 'much', B: 'very', C: 'more', D: 'most' },
      answer: 'A',
      explanation: 'Dùng "much/far/a lot" để nhấn mạnh so sánh hơn ("faster"), không dùng "very" hay "more".'
    },
    references: ['SGK Tiếng Anh 9 – Global Success (GDPT 2018), NXB Giáo dục Việt Nam — Phần Grammar Review (chưa đối chiếu số trang bản in).'],
    related: ['So sánh nhất', 'So sánh kép']
  },

  english_9_ngu_phap_cot_loi_so_sanh_nhat: {
    textbookSeries: 'Global Success',
    textbookName: 'Tiếng Anh 9 – Global Success (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Core Grammar – Superlative',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    curriculumNote: 'Luôn kiểm tra mạo từ "the" và giới từ "in" (nơi chốn/tổ chức) vs "of" (tập hợp/khoảng thời gian).',
    objectives: ['Sử dụng đúng cấu trúc the + adj-est / the most + adj.', 'Chọn đúng giới từ in hoặc of theo sau so sánh nhất.'],
    prerequisites: ['So sánh hơn.'],
    definition: 'So sánh nhất dùng để xác định đối tượng đứng đầu về một tính chất trong một nhóm gồm từ BA đối tượng trở lên.',
    formulas: [
      'Từ ngắn: the + adj/adv-est (VD: the tallest, the happiest).',
      'Từ dài: the most + adj/adv (VD: the most beautiful).',
      'Bất quy tắc: the best, the worst, the farthest/furthest, the most, the least.'
    ],
    formulaExplain: 'Dùng **in** với nơi chốn/tập thể số ít (in the class, in the world); dùng **of** với số lượng/thời gian (of all, of the three, of the year).',
    conditions: 'Bỏ mạo từ "the" nếu đã có tính từ sở hữu đứng trước (my best friend).',
    example: {
      prompt: 'Chọn đáp án đúng: "Mount Everest is the ______ mountain in the world."',
      solution: '"high" là tính từ ngắn; sau "the" và phạm vi "in the world" dùng so sánh nhất → **highest**.'
    },
    exercises: [{ prompt: 'Sửa lỗi: "She is the most smartest student of the class."', answer: 'She is the smartest student in the class.' }],
    method: ['Tìm dấu hiệu phạm vi (in the world, of all, ever + present perfect) để nhận diện so sánh nhất.'],
    commonErrors: ['Quên mạo từ "the" trước so sánh nhất.', 'Nhầm dùng "than" thay vì "in/of".'],
    examTraps: ['"one of the + superlative + N SỐ NHIỀU" (one of the most famous cities — quên thêm "s" ở danh từ).'],
    memoryTip: 'So sánh nhất = THE + -EST / MOST + IN (nơi chốn) / OF (nhóm).',
    selfCheck: {
      question: 'Chọn câu đúng ngữ pháp:',
      options: { A: 'Ha Noi is one of the oldest cities in Viet Nam.', B: 'Ha Noi is one of the oldest city in Viet Nam.', C: 'Ha Noi is one of oldest cities in Viet Nam.', D: 'Ha Noi is one of the most oldest cities in Viet Nam.' },
      answer: 'A',
      explanation: 'Cấu trúc "one of the + so sánh nhất + danh từ số nhiều" (cities).'
    },
    references: ['SGK Tiếng Anh 9 – Global Success (GDPT 2018), NXB Giáo dục Việt Nam — Phần Grammar Review (chưa đối chiếu số trang bản in).'],
    related: ['So sánh hơn', 'So sánh kép']
  },

  english_9_ngu_phap_cot_loi_so_sanh_kep: {
    textbookSeries: 'Global Success',
    textbookName: 'Tiếng Anh 9 – Global Success (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Core Grammar – Double Comparatives (Unit: City Life)',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    curriculumNote: 'Điểm ngữ pháp trọng tâm trực tiếp trong chương trình Tiếng Anh 9 Global Success.',
    objectives: ['Sử dụng thành thạo cấu trúc The + so sánh hơn ..., the + so sánh hơn ... ("càng ... càng ...").', 'Viết đúng câu diễn tả sự tăng tiến dần (more and more / adj-er and adj-er).'],
    prerequisites: ['So sánh hơn (ngắn, dài, bất quy tắc).'],
    definition: 'So sánh kép (double comparative) diễn tả hai sự việc thay đổi tỉ lệ thuận hoặc nghịch với nhau ("càng ... càng ..."), hoặc một sự việc thay đổi tăng dần theo thời gian ("ngày càng ...").',
    formulas: [
      'Cấu trúc 1 ("càng ... càng ..."): The + comparative + S1 + V1, the + comparative + S2 + V2.',
      'Cấu trúc 2 ("ngày càng ..."): S + V + adj-er and adj-er (từ ngắn) / more and more + adj (từ dài).'
    ],
    formulaExplain: 'VD: "The more crowded the city gets, the more polluted the air becomes." (Thành phố càng đông đúc, không khí càng ô nhiễm.)',
    conditions: 'BẮT BUỘC có mạo từ "The" ở đầu CẢ HAI vế trong cấu trúc "càng ... càng ...".',
    example: {
      prompt: 'Hoàn thành câu: "The ______ (hard) you study, the ______ (good) results you will get."',
      solution: 'Vế 1: hard → harder. Vế 2: good → better (bất quy tắc).\nCâu hoàn chỉnh: "The harder you study, the better results you will get."'
    },
    exercises: [{ prompt: 'Dịch: "Trời càng ngày càng lạnh."', answer: 'It is getting colder and colder.' }],
    method: ['Nhận diện hai mệnh đề song song cách nhau bằng dấu phẩy và bắt đầu bằng "The".'],
    commonErrors: ['Quên chữ "the" ở vế thứ hai.', 'Dùng "the most" thay vì "the more" / "-er".'],
    examTraps: ['Nhầm dạng "The + comparative + N + S + V" (VD: The more time you spend...).'],
    memoryTip: 'Càng... càng... = THE + so sánh hơn, THE + so sánh hơn (không bao giờ dùng THE MOST!).',
    selfCheck: {
      question: 'Chọn đáp án đúng: "The closer the exam gets, ______ nervous I feel."',
      options: { A: 'the more', B: 'the most', C: 'more', D: 'most' },
      answer: 'A',
      explanation: 'Cấu trúc so sánh kép bắt buộc dùng "the + so sánh hơn" → "the more nervous".'
    },
    references: ['SGK Tiếng Anh 9 – Global Success (GDPT 2018), NXB Giáo dục Việt Nam — Grammar: Double Comparatives (chưa đối chiếu số trang bản in).'],
    related: ['So sánh hơn', 'So sánh nhất']
  },

  english_9_ngu_phap_cot_loi_modal_verbs: {
    textbookSeries: 'Global Success',
    textbookName: 'Tiếng Anh 9 – Global Success (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Core Grammar – Modal Verbs',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    curriculumNote: 'Động từ khuyết thiếu rất hay kết hợp với câu điều kiện loại 1 và câu bị động.',
    objectives: ['Dùng đúng sắc thái nghĩa của can, could, may, might, must, have to, should, ought to.', 'Phân biệt mustn’t (cấm đoán) và don’t have to (không cần thiết).'],
    prerequisites: ['Động từ nguyên mẫu không "to" (bare-V).'],
    definition: 'Động từ khuyết thiếu (modal verbs) là nhóm động từ đặc biệt đi trước động từ nguyên mẫu không "to" (V0) để diễn tả khả năng, sự cho phép, lời khuyên, sự bắt buộc hoặc suy đoán.',
    formulas: [
      'Khẳng định: S + modal + V0.',
      'Phủ định: S + modal + not + V0 (VD: mustn’t, shouldn’t, can’t).',
      'Bị động: S + modal + be + V3/ed.'
    ],
    formulaExplain: 'mustn’t = cấm không được làm; don’t/doesn’t have to = không bắt buộc phải làm.',
    conditions: 'Không thêm -s/-es cho modal verb ở ngôi thứ 3 số ít và KHÔNG dùng "to" sau can/could/must/should/may/might.',
    example: {
      prompt: 'Chọn mustn’t hoặc don’t have to: "You ______ touch that wire. It is very dangerous!"',
      solution: 'Vì hành động nguy hiểm nên mang nghĩa CẤM ĐOÁN → chọn **mustn’t**.'
    },
    exercises: [{ prompt: 'Chọn từ đúng: "It is Sunday tomorrow, so I ______ get up early."', answer: 'don’t have to (không bắt buộc).' }],
    method: ['Xác định sắc thái câu (lời khuyên / cấm đoán / không cần thiết / suy đoán) trước khi chọn từ.'],
    commonErrors: ['Viết sai "She cans swim" hoặc "You must to go".', 'Nhầm mustn’t với don’t have to.'],
    examTraps: ['Dùng "can’t be" cho suy đoán phủ định chắc chắn (không dùng "mustn’t be").'],
    memoryTip: 'Modal + V0 (nguyên mẫu trần). Cấm = mustn’t; Không cần = don’t have to.',
    selfCheck: {
      question: 'Chọn đáp án đúng: "Students ______ use phones during the final exam. It is strictly forbidden."',
      options: { A: 'mustn’t', B: 'don’t have to', C: 'should', D: 'might' },
      answer: 'A',
      explanation: 'Bị nghiêm cấm ("strictly forbidden") nên phải dùng "mustn’t".'
    },
    references: ['SGK Tiếng Anh 9 – Global Success (GDPT 2018), NXB Giáo dục Việt Nam — Grammar: Modal Verbs (chưa đối chiếu số trang bản in).'],
    related: ['Bare-V', 'Câu điều kiện loại 1']
  },

  english_9_ngu_phap_cot_loi_to_v: {
    textbookSeries: 'Global Success',
    textbookName: 'Tiếng Anh 9 – Global Success (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Core Grammar – To-infinitive (to-V)',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    curriculumNote: 'Kiến thức cốt lõi trong câu hỏi chọn dạng động từ (verb patterns) thi lớp 10.',
    objectives: ['Ghi nhớ nhóm động từ phổ biến theo sau là to-V.', 'Vận dụng cấu trúc adj + to-V và question word + to-V (chương trình Tiếng Anh 9).'],
    prerequisites: ['Phân biệt động từ nguyên mẫu và V-ing.'],
    definition: 'Động từ nguyên mẫu có "to" (to-V) thường đi sau một số động từ chỉ ý định/quyết định/yêu cầu, sau tính từ, sau từ để hỏi (what/how/where/when) hoặc dùng để chỉ mục đích.',
    formulas: [
      'V + to-V: decide, plan, want, hope, agree, refuse, promise, offer, manage, afford, expect.',
      'Từ để hỏi + to-V: I don’t know what to do / how to solve this problem.',
      'Tính từ + to-V: It is important to review every day.'
    ],
    formulaExplain: 'Phủ định của to-V là **not to-V** (đặt "not" trước "to").',
    conditions: 'Không dùng "why + to-V" (chỉ dùng who/what/where/when/how + to-V).',
    example: {
      prompt: 'Chọn đáp án đúng: "She decided ______ (take) an extra English class."',
      solution: 'Sau động từ **decide** luôn dùng **to-V** (phủ định là **not to-V**), không dùng V-ing → **to take**.'
    },
    exercises: [{ prompt: 'Chia động từ: "He promised ______ (not/be) late again."', answer: 'not to be.' }],
    method: ['Nhìn từ ngay trước chỗ trống (động từ, tính từ hay từ để hỏi) để xác định dạng động từ.'],
    commonErrors: ['Đặt "not" sai vị trí thành "to not V".', 'Dùng V-ing sau decide/want/promise.'],
    examTraps: ['Nhóm đổi nghĩa: remember/forget/stop + to-V (để làm gì / việc chưa xảy ra) khác với + V-ing (việc đã xảy ra).'],
    memoryTip: 'decide/plan/want/hope/promise/agree + TO-V; phủ định đặt NOT trước TO.',
    selfCheck: {
      question: 'Chọn đáp án đúng: "I don’t know ______ to start my presentation."',
      options: { A: 'how', B: 'why', C: 'because', D: 'although' },
      answer: 'A',
      explanation: 'Dùng từ để hỏi "how + to-V"; KHÔNG dùng "why + to-V".'
    },
    references: ['SGK Tiếng Anh 9 – Global Success (GDPT 2018), NXB Giáo dục Việt Nam — Grammar: Question words before to-infinitives (chưa đối chiếu số trang bản in).'],
    related: ['V-ing', 'Bare-V']
  },

  english_9_ngu_phap_cot_loi_v_ing: {
    textbookSeries: 'Global Success',
    textbookName: 'Tiếng Anh 9 – Global Success (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Core Grammar – Gerund (V-ing)',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    curriculumNote: 'Luôn kiểm tra song song với To-V trong đề thi tuyển sinh lớp 10.',
    objectives: ['Thuộc nhóm động từ và giới từ luôn theo sau là V-ing.', 'Phân biệt nghĩa của stop/remember/forget/try khi đi với V-ing và to-V.'],
    prerequisites: ['To-V.'],
    definition: 'Danh động từ (gerund – V-ing) đóng vai trò như một danh từ trong câu: làm chủ ngữ, đi sau giới từ (in, on, at, of, about, without...) hoặc sau một nhóm động từ cố định.',
    formulas: [
      'V + V-ing: enjoy, avoid, mind, finish, keep, suggest, practice, deny, admit, consider, miss.',
      'Giới từ + V-ing: interested in, good at, fond of, look forward to, give up + V-ing.',
      'Cụm cố định: spend time + V-ing; be worth + V-ing; can’t help + V-ing.'
    ],
    formulaExplain: 'Lưu ý chữ "to" trong **look forward to**, **be used to**, **get used to** là GIỚI TỪ nên theo sau phải là V-ing!',
    conditions: 'Khi thêm -ing cần nhớ quy tắc bỏ -e câm (make → making) hoặc gấp đôi phụ âm (stop → stopping).',
    example: {
      prompt: 'Chọn dạng đúng: "They look forward to ______ (meet) you next week."',
      solution: 'Cụm "look forward to" có "to" là giới từ → theo sau là **V-ing** → **meeting**.'
    },
    exercises: [{ prompt: 'Chia động từ: "Do you mind ______ (open) the window?"', answer: 'opening.' }],
    method: ['Kiểm tra xem trước chỗ trống có giới từ hoặc động từ nhóm V-ing (enjoy/avoid/mind/finish...) không.'],
    commonErrors: ['Thấy chữ "to" trong "look forward to" lại điền V0 thay vì V-ing.'],
    examTraps: ['"stop + V-ing" (dừng hẳn việc đang làm) khác với "stop + to-V" (dừng lại để làm việc khác).'],
    memoryTip: 'Sau MỌI giới từ + V-ing; enjoy/avoid/mind/finish/suggest + V-ing.',
    selfCheck: {
      question: 'Chọn đáp án đúng: "Nam avoids ______ junk food late at night."',
      options: { A: 'eating', B: 'to eat', C: 'eat', D: 'ate' },
      answer: 'A',
      explanation: 'Sau động từ "avoid" luôn dùng danh động từ V-ing.'
    },
    references: ['SGK Tiếng Anh 9 – Global Success (GDPT 2018), NXB Giáo dục Việt Nam — Grammar Review (chưa đối chiếu số trang bản in).'],
    related: ['To-V', 'Be used to']
  },

  english_9_ngu_phap_cot_loi_bare_v: {
    textbookSeries: 'Global Success',
    textbookName: 'Tiếng Anh 9 – Global Success (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Core Grammar – Bare Infinitive (V0)',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 94,
    curriculumNote: 'Nhớ kỹ ngoại lệ khi chuyển câu có make/let sang câu bị động.',
    objectives: ['Sử dụng đúng V0 sau modal verbs, make/let, had better, would rather và động từ tri giác.',
      'Phân biệt cấu trúc chủ động make + O + V0 với bị động be made + to-V.'],
    prerequisites: ['Modal verbs, To-V, V-ing.'],
    definition: 'Động từ nguyên mẫu không "to" (bare infinitive – V0) là dạng gốc của động từ, không chia thì, không thêm -s/-es/-ing/-ed và không có "to" đứng trước.',
    formulas: [
      'Modal verbs + V0 (can, must, should, may, might, will...).',
      'make / let + O + V0 (VD: She made me clean the room; Let me help you).',
      'had better / would rather + V0 (VD: You had better leave now).'
    ],
    formulaExplain: 'Chú ý: Khi "make + O + V0" chuyển sang bị động sẽ đổi thành **be made + to-V** (He was made to clean the room).',
    conditions: 'Không nhầm "would rather + V0" với "would like + to-V".',
    example: {
      prompt: 'Chọn đáp án đúng: "Our teacher lets us ______ (discuss) the question in pairs."',
      solution: 'Cấu trúc **let + O + V0** (động từ nguyên thể không có *to*) → **discuss**.'
    },
    exercises: [{ prompt: 'Sửa lỗi: "You had better to see a doctor."', answer: 'Bỏ "to" → "You had better see a doctor."' }],
    method: ['Nhìn cấu trúc make/let/had better/would rather/modal để chọn V0 ngay.'],
    commonErrors: ['Thêm "to" sau "make/let/had better".',
      'Quên chuyển sang **to-V** khi câu chứa **make** được viết ở dạng bị động (be made to-V).'],
    examTraps: ['"be made TO V" ở thể bị động (khác với chủ động "make O V0").'],
    memoryTip: 'Modal, make, let, had better, would rather → cộng thẳng V0.',
    selfCheck: {
      question: 'Chọn đáp án đúng: "My parents let me ______ to the concert on Saturday."',
      options: { A: 'go', B: 'to go', C: 'going', D: 'went' },
      answer: 'A',
      explanation: 'Cấu trúc "let + tân ngữ + V0" nên chọn "go".'
    },
    references: ['SGK Tiếng Anh 9 – Global Success (GDPT 2018), NXB Giáo dục Việt Nam — Grammar Review (chưa đối chiếu số trang bản in).'],
    related: ['Modal verbs', 'To-V']
  },

  english_9_ngu_phap_cot_loi_used_to: {
    textbookSeries: 'Global Success',
    textbookName: 'Tiếng Anh 9 – Global Success (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Core Grammar – Used to + V0',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    curriculumNote: 'Rất hay được kiểm tra phân biệt với "be used to + V-ing".',
    objectives: ['Dùng đúng used to + V0 ở câu khẳng định, phủ định và nghi vấn.', 'Phân biệt thói quen trong quá khứ đã chấm dứt với thói quen hiện tại.'],
    prerequisites: ['Thì quá khứ đơn (didn’t + V0, Did + S + V0?).'],
    definition: '**Used to + V0** diễn tả một thói quen, hành động lặp đi lặp lại hoặc trạng thái trong quá khứ mà **nay KHÔNG còn nữa**.',
    formulas: [
      'Khẳng định: S + used to + V0.',
      'Phủ định: S + didn’t use to + V0.',
      'Nghi vấn: Did + S + use to + V0?'
    ],
    formulaExplain: 'VD: "I used to live in the countryside." (Tôi từng sống ở quê — giờ không còn sống ở đó nữa.)',
    conditions: 'Khi đã có trợ động từ "did / didn’t", phải bỏ "-d" thành **use to**!',
    example: {
      prompt: 'Viết lại câu: "When I was small, I often rode my bike to school."',
      solution: 'Dùng "used to + V0": "When I was small, I used to ride my bike to school."'
    },
    exercises: [{ prompt: 'Sửa lỗi: "He didn’t used to like vegetables."', answer: 'He didn’t use to like vegetables.' }],
    method: ['Kiểm tra xem câu có trợ động từ didn’t/Did không để bỏ chữ -d ở "used".'],
    commonErrors: ['Viết sai "didn’t used to" hoặc "Did you used to".', 'Dùng V-ing sau "S + used to" (không có be/get).'],
    examTraps: ['Nhầm với cấu trúc bị động "be used to + V0" (được dùng để làm gì).'],
    memoryTip: 'Đã từng (quá khứ): S + used to + V0; có Did/didn’t thì bỏ -d!',
    selfCheck: {
      question: 'Chọn câu đúng ngữ pháp:',
      options: { A: 'Did she use to live in Da Nang?', B: 'Did she used to live in Da Nang?', C: 'Did she use to living in Da Nang?', D: 'Does she use to live in Da Nang?' },
      answer: 'A',
      explanation: 'Câu nghi vấn quá khứ dùng "Did + S + use to + V0?".'
    },
    references: ['SGK Tiếng Anh 9 – Global Success (GDPT 2018), NXB Giáo dục Việt Nam — Grammar Review (chưa đối chiếu số trang bản in).'],
    related: ['Be used to', 'V-ing']
  },

  english_9_ngu_phap_cot_loi_be_used_to: {
    textbookSeries: 'Global Success',
    textbookName: 'Tiếng Anh 9 – Global Success (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Core Grammar – Be/Get used to + V-ing/N',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    curriculumNote: 'Điểm bẫy kinh điển đối lập trực tiếp với "used to + V0".',
    objectives: ['Sử dụng đúng be/get used to + N/V-ing để chỉ sự quen với / đang dần quen với điều gì.',
      'Phân biệt rõ **be/get used to + V-ing** (thói quen hiện tại) với **used to + V0** (thói quen quá khứ).'],
    prerequisites: ['Used to + V0 và V-ing.'],
    definition: '**Be used to + N/V-ing** nghĩa là **đã quen với** một việc/môi trường nào đó. **Get used to + N/V-ing** nhấn mạnh quá trình **đang dần làm quen**.',
    formulas: [
      'S + be (am/is/are/was/were) + used to + N / V-ing.',
      'S + get (chia thì) + used to + N / V-ing.'
    ],
    formulaExplain: 'Khác với "used to + V0", ở đây "to" là GIỚI TỪ nên động từ theo sau bắt buộc thêm **-ing**.',
    conditions: 'Chú ý phân biệt với câu bị động "A knife is used to cut bread" (một con dao được dùng để cắt bánh mì → to-V).',
    example: {
      prompt: 'Chọn đáp án đúng: "After living here for a year, she is used to ______ (drive) on the left."',
      solution: 'Có **is used to** (đã quen với) → theo sau là **V-ing** → **driving**.'
    },
    exercises: [{ prompt: 'Chọn: "They are getting used to (wake / waking) up early."', answer: 'waking.' }],
    method: ['Nhìn trước "used to": nếu có **be / get** và chủ ngữ là người → chọn **V-ing / N**.'],
    commonErrors: ['Thấy "used to" là chọn ngay V0 mà không nhìn có "be/get" đứng trước.',
      'Nhầm nghĩa giữa *be used to + V-ing* (đã quen với) và *be used to + V0* (được dùng để làm gì).'],
    examTraps: ['Nếu chủ ngữ là đồ vật ("Scissors are used to ______ paper") thì đó là bị động → chọn V0 (cut)!'],
    memoryTip: 'S (người) + be/get used to + V-ING (quen với).',
    selfCheck: {
      question: 'Chọn đáp án đúng: "Minh is used to ______ in a noisy city."',
      options: { A: 'living', B: 'live', C: 'lived', D: 'to live' },
      answer: 'A',
      explanation: 'Chủ ngữ người + "is used to" (quen với) → bắt buộc dùng V-ing ("living").'
    },
    references: ['SGK Tiếng Anh 9 – Global Success (GDPT 2018), NXB Giáo dục Việt Nam — Grammar Review (chưa đối chiếu số trang bản in).'],
    related: ['Used to', 'V-ing']
  }
});
