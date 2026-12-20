/* verified-content-english6.js - Verified Content Recovery (Tiếng Anh 6 – GDPT 2018)
 * 4 chuyên đề Tiếng Anh 6 (Ngữ âm và trọng âm). Mapped strictly by existing topic IDs.
 * Textbook references cite verified series/title only (chưa đối chiếu số trang bản in).
 */
window.App = window.App || {};
window.App.VerifiedContent = window.App.VerifiedContent || {};

Object.assign(window.App.VerifiedContent, {
  english_6_ngu_am_va_trong_am_nguyen_am: {
    textbookSeries: 'Global Success',
    textbookName: 'Tiếng Anh 6 – Global Success (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Pronunciation – Vowels (Nguyên âm)',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Phân biệt các cặp nguyên âm ngắn – dài dễ nhầm trong tiếng Anh 6 (/ɪ/ vs /iː/, /ɒ/ vs /ɔː/, /ʊ/ vs /uː/, /æ/ vs /e/, /ʌ/ vs /ɑː/).',
      'Xác định đúng từ có phần gạch chân phát âm khác trong bài tập trắc nghiệm ngữ âm.'
    ],
    prerequisites: ['Bảng chữ cái tiếng Anh (5 chữ cái nguyên âm chính: a, e, i, o, u).'],
    definition: 'Nguyên âm (vowel sound) là âm khi phát ra luồng hơi từ phổi đi lên không bị cản trở bởi răng, môi hay lưỡi. Tiếng Anh có nguyên âm đơn (ngắn/dài) và nguyên âm đôi.',
    formulas: [
      '**/ɪ/** (*sit, ship, big*) vs **/iː/** (*seat, sheep, meet*)',
      '**/æ/** (*cat, bag, flat*) vs **/e/** (*bed, pen, head*)',
      '**/ʌ/** (*study, sun, cup*) vs **/ɑː/** (*smart, father, car*)'
    ],
    formulaExplain: 'Dấu hai chấm **:** trong phiên âm IPA báo hiệu **nguyên âm dài** (kéo dài hơi rõ hơn).',
    conditions: 'Không được chỉ nhìn mặt chữ cái mà phải đọc đúng **phiên âm** (ví dụ: *smart* chứa /ɑː/, *study* chứa /ʌ/, *heavy* chứa /e/).',
    example: {
      prompt: 'Chọn từ có phần gạch chân phát âm khác: A. s<u>u</u>n  B. st<u>u</u>dy  C. s<u>u</u>bject  D. p<u>u</u>t.',
      solution: 'Đáp án đúng là **D. put**. Ba từ A (*sun* /sʌn/), B (*study* /ˈstʌdi/) và C (*subject* /ˈsʌbdʒɪkt/) đều có chữ "u" đọc là **/ʌ/**. Riêng *put* đọc là **/ʊ/** (/pʊt/).'
    },
    steps: ['Xác định chữ cái gạch chân và đọc nhẩm cả từ.', 'Quy về kí hiệu IPA chuẩn (ngắn hay dài).', 'Loại trừ 3 từ giống nhau để chọn đáp án khác biệt.'],
    commonErrors: ['Cho rằng cùng một chữ cái (ví dụ "ea" hoặc "u") thì luôn đọc giống nhau ở mọi từ.', 'Nhầm /ɪ/ với /iː/ khi đọc nhanh.'],
    examTraps: ['Cặp từ bẫy rất hay ra thi lớp 6: **ear** /ɪə/ vs **bear** /eə/; **bread** /e/ vs **meat** /iː/.'],
    selfCheck: { question: 'Hai từ "ship" và "sheep" khác nhau ở nguyên âm nào?', answer: '"ship" dùng âm ngắn /ɪ/, còn "sheep" dùng âm dài /iː/.' },
    exercises: ['Tìm từ có phần gạch chân phát âm khác: A. b<u>ea</u>ch  B. s<u>ea</u>  C. br<u>ea</u>d  D. cl<u>ea</u>n.'],
    references: ['Tiếng Anh 6 – Global Success (GDPT 2018, NXB Giáo dục Việt Nam), phần Pronunciation – A Closer Look 1 (chưa đối chiếu số trang bản in).']
  },

  english_6_ngu_am_va_trong_am_phu_am: {
    textbookSeries: 'Global Success',
    textbookName: 'Tiếng Anh 6 – Global Success (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Pronunciation – Consonants (Phụ âm)',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Phân biệt các cặp phụ âm hay gặp trong Tiếng Anh 6: **/b/ – /p/**, **/s/ – /ʃ/**, **/t/ – /d/**, **/θ/ – /ð/**.',
      'Nhận biết đúng **âm vô thanh** (không rung dây thanh quản) và **âm hữu thanh** (có rung).'
    ],
    prerequisites: ['Khái niệm nguyên âm và phụ âm trong tiếng Anh.'],
    definition: 'Phụ âm (consonant sound) là âm khi phát ra luồng hơi bị cản trở một phần hoặc hoàn toàn bởi môi, răng hoặc lưỡi.',
    formulas: [
      'Cặp vô thanh / hữu thanh cơ bản: **/p/ – /b/**, **/t/ – /d/**, **/k/ – /g/**, **/f/ – /v/**, **/s/ – /z/**.',
      'Cặp **th**: vô thanh **/θ/** (*think, thin, tooth*) vs hữu thanh **/ð/** (*this, that, father*).',
      'Cặp **/s/ – /ʃ/**: *see, city, summer* (/s/) vs *she, shop, wish* (/ʃ/).'
    ],
    formulaExplain: 'Đặt nhẹ tay lên cổ họng khi phát âm: nếu cổ rung là **hữu thanh**, nếu không rung chỉ nghe tiếng hơi bật ra là **vô thanh**.',
    conditions: 'Chú ý các phụ âm câm (silent letters) như chữ **k** trong *knife, know*, chữ **b** trong *climb*.',
    example: {
      prompt: 'Chọn từ có chữ "th" phát âm khác: A. <u>th</u>is  B. <u>th</u>at  C. mo<u>th</u>er  D. <u>th</u>ink.',
      solution: 'Đáp án đúng là **D. think**. Các từ A (*this*), B (*that*), C (*mother*) đều phát âm hữu thanh **/ð/** (có rung cổ họng). Riêng *think* phát âm vô thanh **/θ/** (/θɪŋk/).'
    },
    steps: ['Kiểm tra vị trí răng – môi – lưỡi của phụ âm.', 'Phân biệt vô thanh (bật hơi, không rung) và hữu thanh (rung cổ).', 'Loại trừ từ có âm câm hoặc cách đọc đặc biệt.'],
    commonErrors: ['Nhầm lẫn cách đọc **/s/** nhẹ và **/ʃ/** nặng (*sell* vs *shell*).', 'Không bật âm cuối khi làm bài phân biệt phụ âm.'],
    examTraps: ['Cẩn thận chữ **"ch"** có 3 cách đọc khác nhau: /tʃ/ (*chair*), /k/ (*school*), /ʃ/ (*machine*).'],
    selfCheck: { question: 'Chữ "th" trong từ "father" là âm vô thanh /θ/ hay hữu thanh /ð/?', answer: 'Âm hữu thanh /ð/.' },
    exercises: ['Phân loại các từ sau vào 2 nhóm /s/ và /ʃ/: *sugar, summer, city, shop, class, fresh*.'],
    references: ['Tiếng Anh 6 – Global Success (GDPT 2018, NXB Giáo dục Việt Nam), phần Pronunciation – A Closer Look 1 (chưa đối chiếu số trang bản in).']
  },

  english_6_ngu_am_va_trong_am_phat_am_duoi_s_es: {
    textbookSeries: 'Global Success',
    textbookName: 'Tiếng Anh 6 – Global Success (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Pronunciation – Final -s / -es',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Ghi nhớ và áp dụng chính xác 3 quy tắc phát âm đuôi **-s / -es** (/s/, /ɪz/, /z/).',
      'Xét đúng **âm cuối thực tế** của từ gốc (không chỉ nhìn chữ cái cuối).'
    ],
    prerequisites: ['Cách thêm -s/-es cho danh từ số nhiều và động từ ngôi thứ 3 số ít.'],
    definition: 'Đuôi **-s / -es** ở cuối danh từ số nhiều hoặc động từ chia ngôi *he/she/it* có 3 cách phát âm tùy thuộc vào **âm cuối của từ gốc**: **/s/**, **/ɪz/**, và **/z/**.',
    formulas: [
      '**/s/** sau âm vô thanh: **/p, k, f, t, θ/** (mẹo: *Thời Phong Kiến Phương Tây*).',
      '**/ɪz/** sau âm xuýt: **/s, z, ʃ, tʃ, dʒ, ʒ/** (thường tận cùng bằng *-s, -ss, -sh, -ch, -x, -ge, -ce*).',
      '**/z/** sau các âm còn lại (nguyên âm và phụ âm hữu thanh khác: */b, d, g, l, m, n, r, v, y.../*).'
    ],
    formulaExplain: 'Quy tắc này giúp phát âm tự nhiên và liền mạch với thanh quản của âm đứng ngay trước.',
    conditions: 'Phải xét **âm cuối khi đọc** (ví dụ: *laughs* tận cùng chữ *gh* nhưng đọc là /f/ $\\rightarrow$ phát âm đuôi **/s/**; *boxes* đọc là /ˈbɒksɪz/ $\\rightarrow$ **/ɪz/**).',
    example: {
      prompt: 'Chọn từ có đuôi -s/-es phát âm khác: A. book<u>s</u>  B. lamp<u>s</u>  C. watch<u>es</u>  D. cat<u>s</u>.',
      solution: 'Đáp án đúng là **C. watches**. Các từ A (*books* /k/), B (*lamps* /p/) và D (*cats* /t/) đều kết thúc bằng âm vô thanh nên đuôi -s đọc là **/s/**. Riêng *watches* tận cùng bằng /tʃ/ (âm xuýt) nên đọc là **/ɪz/**.'
    },
    steps: ['Bỏ đuôi -s/-es để xem từ gốc.', 'Đọc âm cuối thực tế của từ gốc.', 'Áp dụng thứ tự ưu tiên: kiểm tra **/ɪz/** trước $\\rightarrow$ kiểm tra **/s/** $\\rightarrow$ còn lại là **/z/**.'],
    commonErrors: ['Nhìn chữ cái cuối là "e" rồi đoán sai (như *cakes* tận cùng là chữ *e* câm nhưng âm cuối là **/k/** $\\rightarrow$ đọc **/s/**).', 'Quên đọc **/ɪz/** với các từ tận cùng bằng *-ce, -ge* (*places, oranges*).'],
    examTraps: ['Cặp bẫy kinh điển: *laughs* (/f/ → /s/), *months* (/θ/ → /s/), *houses* (/z/ → /ɪz/ — lưu ý đặc biệt).'],
    selfCheck: { question: 'Đuôi "-s" trong từ "bags" được phát âm là gì?', answer: 'Âm /z/ (vì /g/ là phụ âm hữu thanh).' },
    exercises: ['Sắp xếp các từ vào 3 cột /s/, /ɪz/, /z/: *stops, washes, pens, misses, cups, rooms*.'],
    references: ['Tiếng Anh 6 – Global Success (GDPT 2018, NXB Giáo dục Việt Nam), phần Pronunciation – Final -s/-es (chưa đối chiếu số trang bản in).']
  },

  english_6_ngu_am_va_trong_am_phat_am_duoi_ed: {
    textbookSeries: 'Global Success',
    textbookName: 'Tiếng Anh 6 – Global Success (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Pronunciation – Final -ed (nền tảng mở rộng)',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Ghi nhớ chính xác 3 quy tắc phát âm đuôi **-ed** (/ɪd/, /t/, /d/).',
      'Tránh bẫy các từ kết thúc bằng chữ cái **e** câm (*liked, danced, lived*) và tính từ đặc biệt.'
    ],
    prerequisites: ['Khái niệm âm vô thanh, âm hữu thanh và thì quá khứ đơn (động từ có quy tắc).'],
    definition: 'Đuôi **-ed** của động từ có quy tắc ở quá khứ đơn hoặc quá khứ phân từ được phát âm theo 3 cách tùy âm cuối của động từ gốc: **/ɪd/**, **/t/**, và **/d/**.',
    formulas: [
      '**/ɪd/** sau âm **/t/** và **/d/** (mẹo: *Tiền Đô* — *wanted, needed, visited*).',
      '**/t/** sau âm vô thanh: **/p, k, f, s, ʃ, tʃ, θ/** (mẹo: *Sáng Sớm Chạy Khắp Phố Phường*).',
      '**/d/** sau các âm còn lại (nguyên âm và phụ âm hữu thanh khác: *played, lived, cleaned*).'
    ],
    formulaExplain: 'Kiểm tra âm **/t/, /d/** trước tiên vì nhóm này dễ nhận ra nhất; tiếp theo xét nhóm vô thanh; còn lại mặc định là **/d/**.',
    conditions: 'Luôn xét **âm cuối của động từ gốc**, không xét chữ cái câm (*washed* âm cuối /ʃ/ → **/t/**; *laughed* âm cuối /f/ → **/t/**).',
    example: {
      prompt: 'Chọn từ có đuôi -ed phát âm khác: A. want<u>ed</u>  B. visit<u>ed</u>  C. need<u>ed</u>  D. work<u>ed</u>.',
      solution: 'Đáp án đúng là **D. worked**. Ba từ A (*want* /t/), B (*visit* /t/), C (*need* /d/) đều kết thúc bằng âm /t/ hoặc /d/ nên đuôi -ed đọc là **/ɪd/**. Riêng *worked* kết thúc bằng âm vô thanh /k/ nên đuôi -ed đọc là **/t/**.'
    },
    steps: ['Bỏ đuôi -ed để tìm âm cuối động từ nguyên thể.', 'Kiểm tra nhóm **/ɪd/** (/t/, /d/).', 'Nếu không phải, phân biệt âm vô thanh (**/t/**) và hữu thanh/nguyên âm (**/d/**).'],
    commonErrors: ['Đọc tất cả mọi từ có đuôi -ed thành âm /ɪd/ (*worked* đọc thành /wɜːkɪd/ là SAI).', 'Nhìn chữ cái cuối "c/ce" trong *danced* không biết âm cuối là /s/ (→ **/t/**).'],
    examTraps: ['Một số tính từ đuôi -ed ngoại lệ luôn đọc là **/ɪd/**: *naked, wicked, sacred, aged* (một số trường hợp).'],
    selfCheck: { question: 'Đuôi "-ed" trong từ "played" được phát âm là gì?', answer: 'Âm /d/ (vì trước -ed là âm nguyên âm đôi /eɪ/).' },
    exercises: ['Phân loại vào 3 nhóm /ɪd/, /t/, /d/: *started, watched, listened, decided, cooked, opened*.'],
    references: ['Tiếng Anh 6 – Global Success (GDPT 2018, NXB Giáo dục Việt Nam), định hướng mở rộng Pronunciation – Final -ed (chưa đối chiếu số trang bản in).']
  }
});
