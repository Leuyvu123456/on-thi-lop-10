/* verified-content-khtn9-vat-li.js - Verified Content Recovery (KHTN 9 – Vật lí, GDPT 2018)
 * 17 chuyên đề Vật lí 9. Mapped strictly by existing topic IDs without altering original IDs/schema.
 * Textbook references cite verified series/title/chapter only (chưa đối chiếu số trang bản in).
 */
window.App = window.App || {};
window.App.VerifiedContent = window.App.VerifiedContent || {};

Object.assign(window.App.VerifiedContent, {
  khtn_9_vat_li_co_nang: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Vật lí – Chương I: Năng lượng cơ học (Bài: Cơ năng)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Phân biệt và tính được động năng, thế năng trọng trường của vật.',
      'Vận dụng định luật bảo toàn và chuyển hóa cơ năng khi bỏ qua ma sát, lực cản không khí.'
    ],
    prerequisites: ['Khối lượng, tốc độ, độ cao và lực trọng trường (KHTN 6–8).'],
    definition: 'Cơ năng của một vật là tổng động năng và thế năng của vật đó: \\(W = W_đ + W_t\\). Khi chỉ có trọng lực (hoặc lực đàn hồi) sinh công và bỏ qua ma sát, lực cản, cơ năng của vật được bảo toàn.',
    formulas: [
      'Động năng: \\(W_đ = \\frac{1}{2}mv^2\\) (đơn vị: J)',
      'Thế năng trọng trường: \\(W_t = P \\cdot h = 10mh\\) (hoặc \\(mgh\\), đơn vị: J)',
      'Cơ năng: \\(W = W_đ + W_t\\)'
    ],
    formulaExplain: '\\(m\\) là khối lượng (kg), \\(v\\) là tốc độ (m/s), \\(h\\) là độ cao so với mốc thế năng (m), \\(P = 10m\\) là trọng lượng (N) (hay \\(g \\approx 9{,}8\\ \\text{m/s}^2\\)).',
    conditions: 'Phải đổi khối lượng về kg, tốc độ về m/s, độ cao về m. Định luật bảo toàn cơ năng chỉ đúng khi bỏ qua ma sát và lực cản.',
    example: {
      prompt: 'Một vật có khối lượng 2 kg được thả rơi tự do từ độ cao 5 m so với mặt đất (bỏ qua sức cản không khí, lấy \\(g = 10\\ \\text{m/s}^2\\)). Tính cơ năng của vật và tốc độ của vật khi chạm đất.',
      solution: 'Chọn mốc thế năng tại mặt đất.\n- Tại vị trí thả (\\(v = 0\\), \\(h = 5\\ \\text{m}\\)): \\(W_đ = 0\\), \\(W_t = mgh = 2 \\cdot 10 \\cdot 5 = 100\\ \\text{J}\\).\n- Cơ năng ban đầu: \\(W = W_đ + W_t = 100\\ \\text{J}\\).\n- Vì bỏ qua sức cản nên cơ năng bảo toàn. Khi chạm đất (\\(h = 0\\)): \\(W_t = 0 \\Rightarrow W_đ = 100\\ \\text{J}\\).\n- Tốc độ khi chạm đất: \\(\\frac{1}{2}mv^2 = 100 \\Rightarrow v^2 = \\frac{200}{2} = 100 \\Rightarrow v = 10\\ \\text{m/s}\\).'
    },
    steps: [
      'Chọn mốc thế năng (thường là mặt đất).',
      'Đổi tất cả đại lượng về đơn vị chuẩn SI (kg, m, m/s).',
      'Tính động năng, thế năng và cơ năng tại vị trí đã biết.',
      'Áp dụng bảo toàn cơ năng để tìm đại lượng chưa biết.'
    ],
    commonErrors: [
      'Quên đổi đơn vị từ g sang kg hoặc từ km/h sang m/s.',
      'Quên bình phương vận tốc \\(v^2\\) trong công thức động năng.'
    ],
    examTraps: ['Khi vật có ma sát với mặt phẳng, cơ năng KHÔNG bảo toàn vì một phần chuyển thành nhiệt năng.'],
    selfCheck: {
      question: 'Nếu tốc độ của vật tăng gấp đôi (khối lượng giữ nguyên) thì động năng tăng gấp mấy lần?',
      answer: 'Tăng gấp 4 lần, vì \\(W_đ\\) tỉ lệ với \\(v^2\\).'
    },
    exercises: ['Một quả bóng 0,5 kg ném thẳng đứng lên cao với tốc độ 10 m/s từ mặt đất. Tính độ cao cực đại bóng đạt được (bỏ qua lực cản).'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương I – Năng lượng cơ học (chưa đối chiếu số trang bản in).']
  },

  khtn_9_vat_li_cong: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Vật lí – Chương I: Năng lượng cơ học (Bài: Công và công suất)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Hiểu điều kiện để có công cơ học (có lực tác dụng và vật dịch chuyển theo phương không vuông góc với lực).',
      'Tính được công cơ học bằng công thức \\(A = F \\cdot s\\) và đổi đơn vị J, kJ, MJ.'
    ],
    prerequisites: ['Lực, quãng đường, trọng lượng (KHTN 6–8).'],
    definition: 'Công cơ học được thực hiện khi có lực tác dụng lên vật làm vật dịch chuyển một quãng đường theo phương của lực. Khi lực \\(F\\) cùng hướng dịch chuyển \\(s\\), công được tính bằng \\(A = F \\cdot s\\).',
    formulas: [
      '\\(A = F \\cdot s\\) (khi lực cùng hướng chuyển động)',
      'Đơn vị: \\(1\\ \\text{J} = 1\\ \\text{N} \\cdot 1\\ \\text{m}\\); \\(1\\ \\text{kJ} = 1000\\ \\text{J}\\); \\(1\\ \\text{MJ} = 10^6\\ \\text{J}\\)'
    ],
    formulaExplain: '\\(A\\) là công cơ học (J), \\(F\\) là độ lớn lực tác dụng (N), \\(s\\) là quãng đường dịch chuyển theo phương của lực (m).',
    conditions: 'Nếu vật đứng yên (\\(s = 0\\)) hoặc lực vuông góc với phương chuyển động (ví dụ: trọng lực khi kéo vật trên mặt ngang nhẵn) thì công của lực đó bằng 0.',
    example: {
      prompt: 'Một học sinh nâng thẳng đứng một thùng sách nặng 15 kg lên cao 1,2 m với tốc độ đều. Tính công tối thiểu học sinh đã thực hiện (lấy \\(g = 10\\ \\text{m/s}^2\\)).',
      solution: '- Trọng lượng thùng sách: \\(P = 10m = 10 \\cdot 15 = 150\\ \\text{N}\\).\n- Để nâng đều, lực nâng tối thiểu \\(F = P = 150\\ \\text{N}\\) cùng phương, cùng chiều độ dịch chuyển \\(s = h = 1{,}2\\ \\text{m}\\).\n- Công thực hiện: \\(A = F \\cdot s = 150 \\cdot 1{,}2 = 180\\ \\text{J}\\).'
    },
    steps: [
      'Xác định lực gây ra công và quãng đường theo đúng phương của lực.',
      'Đổi lực về N và quãng đường về m.',
      'Áp dụng \\(A = F \\cdot s\\) và kết luận đơn vị J (hoặc kJ).'
    ],
    commonErrors: [
      'Lấy khối lượng (kg) nhân trực tiếp với độ cao (m) mà quên nhân 10 để đổi ra trọng lượng (N).',
      'Tính nhầm công của trọng lực khi vật chỉ trượt theo phương nằm ngang.'
    ],
    examTraps: ['Một người xách xô nước đi đều trên đường nằm ngang thì trọng lực vuông góc với phương chuyển động nên công của trọng lực bằng 0.'],
    selfCheck: {
      question: 'Một lực 50 N đẩy vật dịch chuyển 4 m theo hướng lực thì sinh công bao nhiêu?',
      answer: '\\(A = 50 \\cdot 4 = 200\\ \\text{J}\\).'
    },
    exercises: ['Kéo một hòm gỗ trên sàn bằng lực ngang 120 N đi được 15 m. Tính công của lực kéo theo đơn vị kJ.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương I – Năng lượng cơ học (chưa đối chiếu số trang bản in).']
  },

  khtn_9_vat_li_cong_suat: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Vật lí – Chương I: Năng lượng cơ học (Bài: Công và công suất)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Hiểu công suất đặc trưng cho tốc độ thực hiện công (nhanh hay chậm).',
      'Vận dụng thành thạo công thức \\(\\mathcal{P} = \\frac{A}{t}\\) và hệ quả \\(\\mathcal{P} = F \\cdot v\\).'
    ],
    prerequisites: ['Công cơ học và tốc độ trung bình.'],
    definition: 'Công suất được đo bằng công thực hiện được trong một đơn vị thời gian: \\(\\mathcal{P} = \\frac{A}{t}\\). Đơn vị công suất là oát (W).',
    formulas: [
      '\\(\\mathcal{P} = \\frac{A}{t}\\)',
      'Khi vật chuyển động đều với lực cùng hướng vận tốc: \\(\\mathcal{P} = F \\cdot v\\)',
      'Đổi đơn vị: \\(1\\ \\text{W} = 1\\ \\text{J/s}\\); \\(1\\ \\text{kW} = 1000\\ \\text{W}\\); \\(1\\ \\text{MW} = 10^6\\ \\text{W}\\)'
    ],
    formulaExplain: '\\(\\mathcal{P}\\) là công suất (W), \\(A\\) là công thực hiện (J), \\(t\\) là thời gian thực hiện công (s), \\(v\\) là tốc độ (m/s).',
    conditions: 'Luôn đổi thời gian về giây (s), công về jun (J), tốc độ về m/s trước khi tính công suất ra W.',
    example: {
      prompt: 'Một máy bơm nước thực hiện công 72 kJ trong thời gian 2 phút. Tính công suất của máy bơm.',
      solution: '- Đổi đơn vị: \\(A = 72\\ \\text{kJ} = 72\\,000\\ \\text{J}\\); \\(t = 2\\ \\text{phút} = 120\\ \\text{s}\\).\n- Công suất máy bơm: \\(\\mathcal{P} = \\frac{A}{t} = \\frac{72\\,000}{120} = 600\\ \\text{W} = 0{,}6\\ \\text{kW}\\).'
    },
    steps: [
      'Đổi công về J, thời gian về s (hoặc vận tốc về m/s).',
      'Chọn công thức \\(\\mathcal{P} = A/t\\) hoặc \\(\\mathcal{P} = F \\cdot v\\).',
      'Tính toán và ghi đúng đơn vị W hoặc kW.'
    ],
    commonErrors: [
      'Để nguyên thời gian là phút hoặc giờ khi chia lấy công suất theo đơn vị W.',
      'Nhầm lẫn công suất (W) với công cơ học (J).'
    ],
    examTraps: ['Hai máy thực hiện cùng một công nhưng máy nào làm trong thời gian ngắn hơn thì có công suất lớn hơn.'],
    selfCheck: {
      question: 'Một ô tô chạy đều với tốc độ 15 m/s, lực kéo của động cơ là 800 N. Tính công suất động cơ.',
      answer: '\\(\\mathcal{P} = F \\cdot v = 800 \\cdot 15 = 12\\,000\\ \\text{W} = 12\\ \\text{kW}\\).'
    },
    exercises: ['Một cần cẩu nâng vật 400 kg lên cao 10 m trong 8 giây (g = 10 m/s²). Tính công suất tối thiểu của cần cẩu.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương I – Năng lượng cơ học (chưa đối chiếu số trang bản in).']
  },

  khtn_9_vat_li_khuc_xa_anh_sang: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Vật lí – Chương II: Ánh sáng (Bài: Khúc xạ ánh sáng)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Mô tả được hiện tượng khúc xạ ánh sáng và phân biệt tia tới, pháp tuyến, góc tới \\(i\\), góc khúc xạ \\(r\\).',
      'Vận dụng được định luật khúc xạ ánh sáng \\(n_1 \\sin i = n_2 \\sin r\\) (hay \\(\\frac{\\sin i}{\\sin r} = \\frac{n_2}{n_1}\\)).'
    ],
    prerequisites: ['Định luật phản xạ ánh sáng và sự truyền thẳng ánh sáng (KHTN 7).'],
    definition: 'Khúc xạ ánh sáng là hiện tượng tia sáng bị gãy khúc (đổi hướng truyền) tại mặt phân cách khi truyền xiên góc từ môi trường trong suốt này sang môi trường trong suốt khác.',
    formulas: [
      'Định luật khúc xạ: \\(n_1 \\sin i = n_2 \\sin r\\) hay \\(\\frac{\\sin i}{\\sin r} = \\frac{n_2}{n_1}\\)',
      'Chiết suất tuyệt đối: \\(n = \\frac{c}{v} \\ge 1\\) (với \\(c \\approx 3 \\cdot 10^8\\ \\text{m/s}\\))'
    ],
    formulaExplain: '\\(i\\) là góc tới (giữa tia tới và pháp tuyến), \\(r\\) là góc khúc xạ (giữa tia khúc xạ và pháp tuyến), \\(n_1, n_2\\) là chiết suất của môi trường tới và môi trường khúc xạ.',
    conditions: 'Nếu tia sáng truyền vuông góc với mặt phân cách (\\(i = 0^\\circ\\)) thì tia sáng truyền thẳng (\\(r = 0^\\circ\\)).',
    example: {
      prompt: 'Tia sáng truyền từ không khí (\\(n_1 = 1\\)) vào nước (\\(n_2 = \\frac{4}{3}\\)) với góc tới \\(i = 30^\\circ\\). Tính giá trị \\(\\sin r\\) và góc khúc xạ \\(r\\).',
      solution: 'Áp dụng định luật khúc xạ: \\(n_1 \\sin i = n_2 \\sin r\\).\nThay số: \\(1 \\cdot \\sin 30^\\circ = \\frac{4}{3} \\sin r \\Rightarrow \\sin r = \\frac{0{,}5 \\cdot 3}{4} = 0{,}375\\).\nDùng máy tính bấm \\(\\arcsin(0{,}375)\\), ta được \\(r \\approx 22^\\circ\\). Nhận xét: \\(r < i\\) vì ánh sáng đi từ môi trường chiết quang kém (không khí) sang môi trường chiết quang hơn (nước).'
    },
    steps: [
      'Vẽ pháp tuyến vuông góc với mặt phân cách tại điểm tới.',
      'Xác định đúng góc tới \\(i\\) và góc khúc xạ \\(r\\) (so với pháp tuyến, KHÔNG phải so với mặt phân cách).',
      'Áp dụng \\(n_1 \\sin i = n_2 \\sin r\\) và kiểm tra chiều gãy khúc (tăng/giảm chiết suất).'
    ],
    commonErrors: [
      'Lấy góc hợp bởi tia sáng và mặt phân cách làm góc tới \\(i\\) thay vì góc hợp với pháp tuyến.',
      'Nhầm chiều: ánh sáng từ không khí vào nước thì tia khúc xạ lệch GẦN pháp tuyến hơn (\\(r < i\\)).'
    ],
    examTraps: ['Nếu đề cho góc giữa tia tới và mặt nước là \\(30^\\circ\\) thì góc tới \\(i = 90^\\circ - 30^\\circ = 60^\\circ\\).'],
    selfCheck: {
      question: 'Tia sáng truyền xiên góc từ nước ra không khí thì góc khúc xạ \\(r\\) lớn hơn hay nhỏ hơn góc tới \\(i\\)?',
      answer: '\\(r > i\\), vì tia sáng đi từ môi trường chiết suất lớn (nước) sang môi trường chiết suất nhỏ (không khí).'
    },
    exercises: ['Chiếu tia sáng từ không khí vào thủy tinh (\\(n = 1{,}5\\)) với góc tới \\(45^\\circ\\). Tính góc khúc xạ.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương II – Ánh sáng (chưa đối chiếu số trang bản in).']
  },

  khtn_9_vat_li_phan_xa_toan_phan: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Vật lí – Chương II: Ánh sáng (Bài: Phản xạ toàn phần)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Nêu được 2 điều kiện cần và đủ để xảy ra hiện tượng phản xạ toàn phần.',
      'Tính được góc tới hạn \\(i_{th}\\) và giải thích ứng dụng trong cáp quang.'
    ],
    prerequisites: ['Khúc xạ ánh sáng và chiết suất (KHTN 9).'],
    definition: 'Phản xạ toàn phần là hiện tượng phản xạ toàn bộ tia sáng tới tại mặt phân cách giữa hai môi trường trong suốt (không còn tia khúc xạ).',
    formulas: [
      'Điều kiện 1: \\(n_1 > n_2\\) (truyền từ môi trường chiết suất lớn sang môi trường chiết suất nhỏ).',
      'Điều kiện 2: \\(i \\ge i_{th}\\), trong đó \\(\\sin i_{th} = \\frac{n_2}{n_1}\\).'
    ],
    formulaExplain: '\\(n_1\\) là chiết suất môi trường chứa tia tới, \\(n_2\\) là chiết suất môi trường thứ hai, \\(i_{th}\\) là góc tới hạn.',
    conditions: 'Chỉ có thể xảy ra phản xạ toàn phần khi ánh sáng đi từ môi trường chiết quang hơn sang kém chiết quang hơn (\\(n_1 > n_2\\)).',
    example: {
      prompt: 'Tính góc tới hạn phản xạ toàn phần khi ánh sáng truyền từ thủy tinh (\\(n_1 = 1{,}5\\)) ra không khí (\\(n_2 = 1\\)).',
      solution: 'Áp dụng công thức: \\(\\sin i_{th} = \\frac{n_2}{n_1} = \\frac{1}{1{,}5} = \\frac{2}{3} \\approx 0{,}6667\\).\nSuy ra \\(i_{th} \\approx 41{,}8^\\circ\\).\nVậy mọi tia sáng chiếu từ thủy tinh ra không khí với góc tới \\(i \\ge 41{,}8^\\circ\\) đều bị phản xạ toàn phần.'
    },
    steps: [
      'Kiểm tra xem \\(n_1 > n_2\\) hay không.',
      'Tính \\(\\sin i_{th} = n_2 / n_1\\) và tìm góc \\(i_{th}\\).',
      'So sánh góc tới \\(i\\) với \\(i_{th}\\) để kết luận có phản xạ toàn phần hay không.'
    ],
    commonErrors: [
      'Lấy ngược phân số \\(\\frac{n_1}{n_2} > 1\\) khiến không bấm được \\(\\arcsin\\).',
      'Quên kiểm tra điều kiện \\(n_1 > n_2\\).'
    ],
    examTraps: ['Ánh sáng truyền từ không khí vào nước (\\(n_1 < n_2\\)) KHÔNG BAO GIỜ xảy ra phản xạ toàn phần.'],
    selfCheck: {
      question: 'Trong sợi cáp quang, lõi có chiết suất lớn hơn hay nhỏ hơn lớp vỏ?',
      answer: 'Lõi có chiết suất lớn hơn lớp vỏ để tia sáng bị phản xạ toàn phần liên tục bên trong lõi.'
    },
    exercises: ['Tính góc tới hạn khi ánh sáng truyền từ nước (\\(n = 4/3\\)) ra không khí.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương II – Ánh sáng (chưa đối chiếu số trang bản in).']
  },

  khtn_9_vat_li_lang_kinh: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Vật lí – Chương II: Ánh sáng (Bài: Tán sắc ánh sáng qua lăng kính. Màu sắc)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Mô tả được cấu tạo hình học của lăng kính (đỉnh, đáy, góc chiết quang, hai mặt bên).',
      'Giải thích được đường đi của tia sáng đơn sắc khi qua lăng kính (bị lệch về phía đáy).'
    ],
    prerequisites: ['Khúc xạ ánh sáng (KHTN 9).'],
    definition: 'Lăng kính là một khối chất trong suốt, đồng chất (thường là thủy tinh hoặc nhựa) có dạng lăng trụ tam giác.',
    formulas: [
      'Mọi tia sáng đơn sắc khi truyền qua lăng kính đều bị khúc xạ hai lần (tại mặt bên thứ nhất và mặt bên thứ hai) và **lệch về phía đáy** của lăng kính.'
    ],
    formulaExplain: 'Ánh sáng đơn sắc có một màu nhất định (ví dụ đỏ, vàng, lục) khi qua lăng kính không bị đổi màu mà chỉ bị đổi hướng về phía đáy.',
    conditions: 'Giả thiết lăng kính có chiết suất lớn hơn môi trường đặt lăng kính (thường là không khí).',
    example: {
      prompt: 'Chiếu một tia sáng đơn sắc màu đỏ vào mặt bên của một lăng kính tam giác đặt trong không khí. Mô tả đường đi của tia sáng và giải thích vì sao tia ló không bị tách thành nhiều màu.',
      solution: 'Tại mặt bên thứ nhất, tia đỏ đi từ không khí vào thủy tinh (\\(n_2 > n_1\\)) nên bị khúc xạ lệch gần pháp tuyến (hướng về phía đáy). Tại mặt bên thứ hai, tia đỏ ra không khí (\\(n_2 < n_1\\)) nên lệch xa pháp tuyến (tiếp tục lệch về phía đáy). Vì tia đỏ là ánh sáng đơn sắc nên không bị tán sắc thành các màu khác.'
    },
    steps: [
      'Xác định đỉnh và đáy của lăng kính.',
      'Vẽ pháp tuyến tại điểm tới ở mặt bên thứ nhất, cho tia lệch gần pháp tuyến.',
      'Vẽ pháp tuyến tại mặt bên thứ hai, cho tia ló lệch xa pháp tuyến (về phía đáy).'
    ],
    commonErrors: [
      'Vẽ tia ló lệch lên phía đỉnh lăng kính.',
      'Cho rằng lăng kính tạo ra màu sắc mới cho ánh sáng đơn sắc.'
    ],
    examTraps: ['Lăng kính không tự tạo ra màu mà chỉ tách các ánh sáng màu đã có sẵn trong ánh sáng trắng.'],
    selfCheck: {
      question: 'Tia sáng đơn sắc đi qua lăng kính trong không khí sẽ lệch về phía đỉnh hay phía đáy?',
      answer: 'Lệch về phía đáy của lăng kính.'
    },
    exercises: ['So sánh độ lệch của tia sáng đơn sắc đỏ và tia sáng đơn sắc tím khi chiếu cùng góc tới qua một lăng kính.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương II – Ánh sáng (chưa đối chiếu số trang bản in).']
  },

  khtn_9_vat_li_tan_sac_anh_sang: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Vật lí – Chương II: Ánh sáng (Bài: Tán sắc ánh sáng qua lăng kính. Màu sắc)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Mô tả được hiện tượng tán sắc ánh sáng trắng qua lăng kính tạo thành dải màu quang phổ (đỏ đến tím).',
      'Giải thích được nguyên nhân: chiết suất của thủy tinh đối với các ánh sáng màu là khác nhau (\\(n_{\\text{đỏ}} < \\dots < n_{\\text{tím}}\\)).'
    ],
    prerequisites: ['Lăng kính và định luật khúc xạ ánh sáng.'],
    definition: 'Tán sắc ánh sáng là sự phân tách một chùm ánh sáng phức tạp (như ánh sáng trắng) thành các chùm ánh sáng đơn sắc khác nhau khi đi qua lăng kính.',
    formulas: [
      'Thứ tự dải màu từ ít lệch nhất đến lệch nhiều nhất: **Đỏ – Cam – Vàng – Lục – Lam – Chàm – Tím**.',
      'Chiết suất đối với các màu: \\(n_{\\text{đỏ}} < n_{\\text{cam}} < n_{\\text{vàng}} < n_{\\text{lục}} < n_{\\text{lam}} < n_{\\text{chàm}} < n_{\\text{tím}}\\)'
    ],
    formulaExplain: 'Ánh sáng trắng (như ánh sáng Mặt Trời) là hỗn hợp của vô số ánh sáng đơn sắc có màu biến thiên liên tục từ đỏ đến tím.',
    conditions: 'Dùng chùm sáng trắng hẹp chiếu vào lăng kính.',
    example: {
      prompt: 'Vì sao khi chiếu chùm ánh sáng Mặt Trời hẹp qua lăng kính, trên màn chắn sau lăng kính lại xuất hiện dải màu như cầu vồng với tia đỏ ở trên và tia tím ở dưới?',
      solution: 'Ánh sáng Mặt Trời là ánh sáng trắng gồm nhiều ánh sáng màu khác nhau. Khi đi qua lăng kính, chiết suất của thủy tinh đối với ánh sáng đỏ là nhỏ nhất nên tia đỏ bị lệch ít nhất (nằm gần đỉnh hơn); chiết suất đối với ánh sáng tím là lớn nhất nên tia tím bị lệch nhiều nhất (nằm gần đáy nhất). Do đó các tia sáng màu tách rời nhau tạo thành dải quang phổ liên tục từ đỏ đến tím.'
    },
    steps: [
      'Xác định nguồn sáng là ánh sáng trắng hay ánh sáng đơn sắc.',
      'Áp dụng quy tắc: đỏ lệch ít nhất, tím lệch nhiều nhất.',
      'Giải thích màu sắc của vật dựa trên ánh sáng mà vật phản xạ hoặc cho truyền qua.'
    ],
    commonErrors: [
      'Nhầm thứ tự màu làm tia tím lệch ít hơn tia đỏ.',
      'Nghĩ rằng lăng kính "nhuộm màu" ánh sáng trắng.'
    ],
    examTraps: ['Khi chiếu ánh sáng xanh lục qua lăng kính thì chỉ thu được ánh sáng xanh lục (không bị tán sắc).'],
    selfCheck: {
      question: 'Trong dải quang phổ ánh sáng trắng qua lăng kính, màu nào bị lệch nhiều nhất?',
      answer: 'Màu tím.'
    },
    exercises: ['Vì sao một chiếc lá cây màu xanh khi chiếu ánh sáng đỏ lại có màu gần như đen?'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương II – Ánh sáng (chưa đối chiếu số trang bản in).']
  },

  khtn_9_vat_li_thau_kinh_hoi_tu: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Vật lí – Chương II: Ánh sáng (Bài: Sự khúc xạ ánh sáng qua thấu kính)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Nhận dạng đặc điểm cấu tạo (rìa mỏng) và 3 tia sáng đặc biệt qua thấu kính hội tụ.',
      'Phân biệt các trường hợp tạo ảnh thật, ảnh ảo của thấu kính hội tụ theo vị trí vật.'
    ],
    prerequisites: ['Khúc xạ ánh sáng qua hai mặt cong.'],
    definition: 'Thấu kính hội tụ (TKHT) là khối chất trong suốt có phần rìa mỏng hơn phần giữa. Chùm tia sáng song song với trục chính chiếu vào TKHT sẽ cho chùm tia ló hội tụ tại tiêu điểm ảnh chính \\(F\'\\).',
    formulas: [
      'Tia tới qua quang tâm \\(O\\) → tia ló truyền thẳng.',
      'Tia tới song song trục chính → tia ló đi qua tiêu điểm \\(F\'\\).',
      'Tia tới đi qua tiêu điểm \\(F\\) → tia ló song song trục chính.'
    ],
    formulaExplain: 'Khoảng cách \\(OF = OF\' = f\\) gọi là tiêu cự của thấu kính hội tụ. Vật ở \\(d > f\\) cho ảnh thật (ngược chiều); vật ở \\(d < f\\) cho ảnh ảo (cùng chiều, lớn hơn vật).',
    conditions: 'Thấu kính đặt trong không khí, vật đặt vuông góc với trục chính.',
    example: {
      prompt: 'Nêu đặc điểm ảnh của một vật sáng đặt trước thấu kính hội tụ có tiêu cự \\(f = 12\\ \\text{cm}\\) trong hai trường hợp: (a) \\(d = 30\\ \\text{cm}\\); (b) \\(d = 8\\ \\text{cm}\\).',
      solution: '- (a) Vì \\(d = 30\\ \\text{cm} > 2f = 24\\ \\text{cm}\\): thấu kính hội tụ cho **ảnh thật, ngược chiều và nhỏ hơn vật** (nằm trong khoảng từ \\(f\\) đến \\(2f\\)).\n- (b) Vì \\(d = 8\\ \\text{cm} < f = 12\\ \\text{cm}\\): thấu kính hội tụ cho **ảnh ảo, cùng chiều và lớn hơn vật** (nằm cùng phía với vật).'
    },
    steps: [
      'So sánh khoảng cách vật \\(d\\) với \\(f\\) và \\(2f\\).',
      'Vẽ ít nhất 2 trong 3 tia sáng đặc biệt để xác định giao điểm.',
      'Kết luận tính chất ảnh: thật/ảo, cùng/ngược chiều, lớn/nhỏ hơn vật.'
    ],
    commonErrors: [
      'Nhầm lẫn TKHT luôn cho ảnh thật (quên trường hợp \\(d < f\\) cho ảnh ảo phóng đại như kính lúp).',
      'Kí hiệu ngược mũi tên hai đầu (\\(\\updownarrow\\) là TKHT, không phải nét chữ V ngược).'
    ],
    examTraps: ['Khi \\(d = 2f\\), TKHT cho ảnh thật, ngược chiều và **bằng vật** (\\(d\' = 2f\\)).'],
    selfCheck: {
      question: 'Kính lúp dùng để quan sát vật nhỏ là loại thấu kính gì và vật phải đặt ở đâu?',
      answer: 'Thấu kính hội tụ, vật phải đặt trong khoảng tiêu cự (\\(d < f\\)).'
    },
    exercises: ['Vật đặt cách TKHT 20 cm, tiêu cự 10 cm. Ảnh có đặc điểm gì và cách thấu kính bao nhiêu?'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương II – Ánh sáng (chưa đối chiếu số trang bản in).']
  },

  khtn_9_vat_li_thau_kinh_phan_ki: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Vật lí – Chương II: Ánh sáng (Bài: Sự khúc xạ ánh sáng qua thấu kính)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Nhận dạng đặc điểm cấu tạo (rìa dày) và các tia sáng đặc biệt qua thấu kính phân kì.',
      'Ghi nhớ ảnh của vật thật qua thấu kính phân kì luôn là ảnh ảo, cùng chiều, nhỏ hơn vật.'
    ],
    prerequisites: ['Thấu kính hội tụ (KHTN 9).'],
    definition: 'Thấu kính phân kì (TKPK) là khối chất trong suốt có phần rìa dày hơn phần giữa. Chùm tia tới song song trục chính cho chùm tia ló phân kì mà đường kéo dài đi qua tiêu điểm \\(F\\) cùng phía với tia tới.',
    formulas: [
      'Tia tới qua quang tâm \\(O\\) → tia ló truyền thẳng.',
      'Tia tới song song trục chính → tia ló có đường kéo dài đi qua tiêu điểm \\(F\\) cùng phía với vật.'
    ],
    formulaExplain: 'Tiêu điểm \\(F\\) nằm cùng phía với vật sáng, luôn tạo giao điểm của đường kéo dài nên ảnh qua TKPK luôn là ảnh ảo.',
    conditions: 'Áp dụng cho vật thật đặt trước TKPK trong không khí.',
    example: {
      prompt: 'Một vật sáng cao 4 cm đặt trước thấu kính phân kì tiêu cự 12 cm, cách thấu kính 12 cm. Tính chất và vị trí ảnh của vật như thế nào?',
      solution: 'Mọi vật thật đặt trước thấu kính phân kì đều cho **ảnh ảo, cùng chiều, nhỏ hơn vật** và luôn nằm trong khoảng tiêu cự (từ \\(O\\) đến \\(F\\)). Trường hợp đặc biệt \\(d = f = 12\\ \\text{cm}\\) cho ảnh ảo cách thấu kính \\(d\' = \\frac{f}{2} = 6\\ \\text{cm}\\) và cao bằng nửa vật (\\(h\' = 2\\ \\text{cm}\\)).'
    },
    steps: [
      'Vẽ tia qua quang tâm \\(O\\) truyền thẳng.',
      'Vẽ tia song song trục chính, nối đường kéo dài từ \\(F\\) qua điểm tới trên thấu kính.',
      'Lấy giao điểm của đường kéo dài với tia qua quang tâm (nét đứt).'
    ],
    commonErrors: [
      'Vẽ ảnh thật khi gặp TKPK.',
      'Vẽ tia ló qua TKPK cắt trục chính ở phía bên kia thấu kính.'
    ],
    examTraps: ['Cả TKHT (khi \\(d < f\\)) và TKPK đều cho ảnh ảo cùng chiều, nhưng TKHT cho ảnh **lớn hơn vật** còn TKPK luôn cho ảnh **nhỏ hơn vật**.'],
    selfCheck: {
      question: 'Làm sao phân biệt nhanh ảnh ảo tạo bởi TKHT và ảnh ảo tạo bởi TKPK?',
      answer: 'So sánh kích thước với vật: lớn hơn vật là TKHT, nhỏ hơn vật là TKPK.'
    },
    exercises: ['Người bị cận thị đeo kính có loại thấu kính nào để nhìn rõ vật ở xa?'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương II – Ánh sáng (chưa đối chiếu số trang bản in).']
  },

  khtn_9_vat_li_bai_toan_dung_anh_qua_thau_kinh: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Vật lí – Chương II: Ánh sáng (Bài: Thực hành đo tiêu cự & dựng ảnh qua thấu kính)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Dựng đúng hình ảnh \\(A\'B\'\\) của vật \\(AB\\) vuông góc trục chính bằng 2 tia đặc biệt.',
      'Vận dụng tam giác đồng dạng (hoặc công thức thấu kính) để tính \\(d\'\\) và chiều cao ảnh \\(h\'\\).'
    ],
    prerequisites: ['Hai cặp tam giác đồng dạng (Toán 8) và tính chất TKHT/TKPK.'],
    definition: 'Bài toán dựng ảnh qua thấu kính kết hợp hình vẽ quang học tỉ lệ với phương pháp tam giác đồng dạng (\\(\\triangle OAB \\sim \\triangle OA\'B\'\\) và \\(\\triangle F\'OI \\sim \\triangle F\'A\'B\'\\)) để tính vị trí và kích thước ảnh.',
    formulas: [
      'Công thức thấu kính hội tụ tạo ảnh thật: \\(\\frac{1}{f} = \\frac{1}{d} + \\frac{1}{d\'}\\); tỉ lệ chiều cao: \\(\\frac{h\'}{h} = \\frac{d\'}{d}\\).',
      'Công thức thấu kính hội tụ tạo ảnh ảo (\\(d < f\\)): \\(\\frac{1}{f} = \\frac{1}{d} - \\frac{1}{d\'}\\).',
      'Công thức thấu kính phân kì: \\(\\frac{1}{f} = \\frac{1}{d\'} - \\frac{1}{d}\\).'
    ],
    formulaExplain: '\\(d\\) là khoảng cách vật đến thấu kính, \\(d\'\\) là khoảng cách ảnh đến thấu kính, \\(f\\) là tiêu cự, \\(h\\) là chiều cao vật, \\(h\'\\) là chiều cao ảnh.',
    conditions: 'Nên chứng minh hai cặp tam giác đồng dạng trước khi suy ra tỉ lệ nếu bài thi tự luận yêu cầu chặt chẽ theo SGK.',
    example: {
      prompt: 'Đặt vật sáng \\(AB = 2\\ \\text{cm}\\) vuông góc với trục chính của TKHT có tiêu cự \\(f = 12\\ \\text{cm}\\), cách thấu kính \\(d = 36\\ \\text{cm}\\). Tính khoảng cách từ ảnh đến thấu kính và chiều cao ảnh.',
      solution: 'Vì \\(d = 36 > f = 12\\) nên ảnh \\(A\'B\'\\) là ảnh thật, ngược chiều.\nTừ \\(\\triangle OAB \\sim \\triangle OA\'B\'\\): \\(\\frac{A\'B\'}{AB} = \\frac{OA\'}{OA} = \\frac{d\'}{36}\\).\nTừ \\(\\triangle F\'OI \\sim \\triangle F\'A\'B\'\\): \\(\\frac{A\'B\'}{OI} = \\frac{F\'A\'}{F\'O} \\Rightarrow \\frac{A\'B\'}{AB} = \\frac{d\' - 12}{12}\\).\nSuy ra \\(\\frac{d\'}{36} = \\frac{d\' - 12}{12} \\Rightarrow d\' = 3(d\' - 12) \\Rightarrow 2d\' = 36 \\Rightarrow d\' = 18\\ \\text{cm}\\).\nChiều cao ảnh: \\(h\' = h \\cdot \\frac{d\'}{d} = 2 \\cdot \\frac{18}{36} = 1\\ \\text{cm}\\).'
    },
    steps: [
      'Vẽ hình đúng tỉ lệ, đánh dấu rõ \\(O, F, F\', A, B, I, A\', B\'\\).',
      'Ghi rõ ảnh nét liền (thật) hay nét đứt (ảo).',
      'Lập 2 cặp tam giác đồng dạng (hoặc công thức kiểm chứng) để giải \\(d\'\\) và \\(h\'\\).'
    ],
    commonErrors: [
      'Lập sai tỉ lệ cạnh tương ứng giữa hai tam giác đồng dạng.',
      'Dùng dấu \\(+\\) của ảnh thật cho bài toán ảnh ảo.'
    ],
    examTraps: ['Trong bài tự luận tuyển sinh, hãy dùng tam giác đồng dạng để trình bày đầy đủ và dùng công thức \\(\\frac{1}{f} = \\frac{1}{d} + \\frac{1}{d\'}\\) để thử lại đáp số!'],
    selfCheck: {
      question: 'Một TKHT có \\(f = 10\\ \\text{cm}\\), đặt vật ở \\(d = 15\\ \\text{cm}\\). Ảnh thật cách thấu kính bao nhiêu cm?',
      answer: '\\(\\frac{1}{d\'} = \\frac{1}{10} - \\frac{1}{15} = \\frac{1}{30} \\Rightarrow d\' = 30\\ \\text{cm}\\).'
    },
    exercises: ['Đặt vật cao 3 cm cách TKPK 20 cm, tiêu cự 20 cm. Dựng ảnh và tính chiều cao ảnh.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương II – Ánh sáng (chưa đối chiếu số trang bản in).']
  },

  khtn_9_vat_li_dien_tro: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Vật lí – Chương III: Điện (Bài: Điện trở. Định luật Ohm)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Hiểu ý nghĩa vật lí của điện trở (đặc trưng cho mức độ cản trở dòng điện của vật dẫn).',
      'Vận dụng công thức điện trở của dây dẫn \\(R = \\rho \\frac{l}{S}\\) và đổi đúng đơn vị \\(\\text{mm}^2 \\to \\text{m}^2\\).'
    ],
    prerequisites: ['Cường độ dòng điện, hiệu điện thế (KHTN 8).'],
    definition: 'Điện trở của một đoạn dây dẫn đặc trưng cho mức độ cản trở dòng điện chạy qua dây dẫn đó. Với một dây dẫn đồng chất tiết diện đều: \\(R = \\rho \\frac{l}{S}\\).',
    formulas: [
      '\\(R = \\frac{U}{I}\\) (đơn vị: \\(\\Omega\\), ôm)',
      '\\(R = \\rho \\frac{l}{S}\\)',
      'Đổi đơn vị: \\(1\\ \\text{k}\\Omega = 1000\\ \\Omega\\); \\(1\\ \\text{mm}^2 = 10^{-6}\\ \\text{m}^2\\)'
    ],
    formulaExplain: '\\(\\rho\\) là điện trở suất của vật liệu (\\(\\Omega\\cdot\\text{m}\\)), \\(l\\) là chiều dài dây (m), \\(S\\) là tiết diện ngang của dây (\\(\\text{m}^2\\)).',
    conditions: 'Tiết diện \\(S\\) phải đổi sang \\(\\text{m}^2\\) (nhân \\(10^{-6}\\) nếu cho \\(\\text{mm}^2\\)).',
    example: {
      prompt: 'Tính điện trở của một dây đồng dài 100 m có tiết diện \\(0{,}5\\ \\text{mm}^2\\), biết điện trở suất của đồng là \\(\\rho = 1{,}7 \\cdot 10^{-8}\\ \\Omega\\cdot\\text{m}\\).',
      solution: '- Đổi đơn vị: \\(S = 0{,}5\\ \\text{mm}^2 = 0{,}5 \\cdot 10^{-6}\\ \\text{m}^2\\).\n- Điện trở của dây: \\(R = \\rho \\frac{l}{S} = 1{,}7 \\cdot 10^{-8} \\cdot \\frac{100}{0{,}5 \\cdot 10^{-6}} = 3{,}4\\ \\Omega\\).'
    },
    steps: [
      'Đổi chiều dài về m, tiết diện về \\(\\text{m}^2\\).',
      'Thay vào công thức \\(R = \\rho \\frac{l}{S}\\).',
      'Rút gọn lũy thừa 10 cẩn thận và ghi đơn vị \\(\\Omega\\).'
    ],
    commonErrors: [
      'Quên đổi \\(\\text{mm}^2\\) sang \\(\\text{m}^2\\) (lệch kết quả \\(10^6\\) lần).',
      'Nhầm rằng tăng hiệu điện thế thì điện trở của dây dẫn cũng tăng (thực tế \\(R\\) không đổi ở nhiệt độ không đổi).'
    ],
    examTraps: ['Nếu gập đôi một sợi dây dẫn lại thì chiều dài giảm 2 lần và tiết diện tăng 2 lần nên điện trở giảm **4 lần**.'],
    selfCheck: {
      question: 'Nếu chiều dài dây dẫn tăng gấp 3 lần và tiết diện giảm một nửa (cùng vật liệu) thì điện trở thay đổi thế nào?',
      answer: 'Tăng gấp \\(3 \\div 0{,}5 = 6\\) lần.'
    },
    exercises: ['Một dây nicrôm dài 20 m, tiết diện 0,2 mm², \\(\\rho = 1{,}1 \\cdot 10^{-6}\\ \\Omega\\cdot\\text{m}\\). Tính điện trở của dây.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương III – Điện (chưa đối chiếu số trang bản in).']
  },

  khtn_9_vat_li_dinh_luat_ohm: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Vật lí – Chương III: Điện (Bài: Điện trở. Định luật Ohm)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Phát biểu đúng định luật Ohm và viết chính xác hệ thức \\(I = \\frac{U}{R}\\).',
      'Vận dụng tính toán linh hoạt 3 đại lượng \\(I, U, R\\) và đọc đồ thị \\(I - U\\).'
    ],
    prerequisites: ['Khái niệm điện trở, cường độ dòng điện (A), hiệu điện thế (V).'],
    definition: 'Cường độ dòng điện chạy qua một đoạn dây dẫn tỉ lệ thuận với hiệu điện thế đặt vào hai đầu dây và tỉ lệ nghịch với điện trở của nó.',
    formulas: [
      '\\(I = \\frac{U}{R}\\)',
      'Suy ra: \\(U = I \\cdot R\\) và \\(R = \\frac{U}{I}\\)'
    ],
    formulaExplain: '\\(I\\) là cường độ dòng điện (A), \\(U\\) là hiệu điện thế (V), \\(R\\) là điện trở (\\(\\Omega\\)).',
    conditions: 'Áp dụng cho đoạn mạch chỉ chứa điện trở thuần (vật dẫn ohmic) ở nhiệt độ không đổi.',
    example: {
      prompt: 'Đặt hiệu điện thế 12 V vào hai đầu một điện trở \\(R = 24\\ \\Omega\\). Tính cường độ dòng điện qua điện trở. Nếu tăng hiệu điện thế lên 18 V thì cường độ dòng điện bằng bao nhiêu?',
      solution: '- Khi \\(U_1 = 12\\ \\text{V}\\): \\(I_1 = \\frac{U_1}{R} = \\frac{12}{24} = 0{,}5\\ \\text{A}\\).\n- Khi \\(U_2 = 18\\ \\text{V}\\) (điện trở \\(R = 24\\ \\Omega\\) không đổi): \\(I_2 = \\frac{U_2}{R} = \\frac{18}{24} = 0{,}75\\ \\text{A}\\).'
    },
    steps: [
      'Đổi các đại lượng về đơn vị chuẩn: A, V, \\(\\Omega\\).',
      'Chọn công thức phù hợp trong bộ ba \\(I = U/R, U = IR, R = U/I\\).',
      'Tính và kiểm tra tính hợp lí (tăng U thì tăng I).'
    ],
    commonErrors: [
      'Quên đổi mA sang A (\\(1\\ \\text{A} = 1000\\ \\text{mA}\\)) hoặc k\\(\\Omega\\) sang \\(\\Omega\\).',
      'Lập ngược công thức thành \\(I = R/U\\).'
    ],
    examTraps: ['Cẩn thận câu trắc nghiệm: "Điện trở tỉ lệ thuận với hiệu điện thế" là SAI — \\(R\\) là đặc trưng của vật dẫn, không phụ thuộc \\(U, I\\).'],
    selfCheck: {
      question: 'Một điện trở \\(10\\ \\Omega\\) có dòng điện 0,6 A chạy qua. Hiệu điện thế hai đầu nó là bao nhiêu?',
      answer: '\\(U = I \\cdot R = 0{,}6 \\cdot 10 = 6\\ \\text{V}\\).'
    },
    exercises: ['Hiệu điện thế 9 V tạo dòng điện 300 mA qua bóng đèn. Tính điện trở của bóng đèn khi đó.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương III – Điện (chưa đối chiếu số trang bản in).']
  },

  khtn_9_vat_li_mach_dien_noi_tiep: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Vật lí – Chương III: Điện (Bài: Đoạn mạch nối tiếp)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Ghi nhớ 3 hệ thức đặc trưng của đoạn mạch mắc nối tiếp (\\(I, U, R_{tđ}\\)).',
      'Tính được điện trở tương đương, cường độ dòng điện và hiệu điện thế trên mỗi điện trở.'
    ],
    prerequisites: ['Định luật Ohm (KHTN 9).'],
    definition: 'Trong đoạn mạch gồm các điện trở mắc nối tiếp nhau, dòng điện chạy qua mọi điện trở đều có cùng một giá trị cường độ.',
    formulas: [
      'Cường độ dòng điện: \\(I = I_1 = I_2 = \\dots = I_n\\)',
      'Hiệu điện thế: \\(U = U_1 + U_2 + \\dots + U_n\\)',
      'Điện trở tương đương: \\(R_{tđ} = R_1 + R_2 + \\dots + R_n\\)',
      'Tỉ lệ chia áp: \\(\\frac{U_1}{U_2} = \\frac{R_1}{R_2}\\)'
    ],
    formulaExplain: 'Điện trở tương đương \\(R_{tđ}\\) của mạch nối tiếp luôn **lớn hơn** mỗi điện trở thành phần.',
    conditions: 'Các điện trở mắc thành một đường liên tiếp không có nhánh rẽ ở giữa.',
    example: {
      prompt: 'Hai điện trở \\(R_1 = 6\\ \\Omega\\) và \\(R_2 = 12\\ \\Omega\\) mắc nối tiếp vào nguồn điện \\(U = 9\\ \\text{V}\\). Tính \\(R_{tđ}\\), cường độ dòng điện mạch chính và hiệu điện thế mỗi điện trở.',
      solution: '- \\(R_{tđ} = R_1 + R_2 = 6 + 12 = 18\\ \\Omega\\).\n- Dòng điện mạch chính: \\(I = \\frac{U}{R_{tđ}} = \\frac{9}{18} = 0{,}5\\ \\text{A}\\). Vì nối tiếp nên \\(I_1 = I_2 = I = 0{,}5\\ \\text{A}\\).\n- \\(U_1 = I_1 R_1 = 0{,}5 \\cdot 6 = 3\\ \\text{V}\\); \\(U_2 = I_2 R_2 = 0{,}5 \\cdot 12 = 6\\ \\text{V}\\). (Kiểm tra: \\(3 + 6 = 9\\ \\text{V} = U\\)).'
    },
    steps: [
      'Tính \\(R_{tđ} = R_1 + R_2 + \\dots\\)',
      'Tính cường độ dòng điện chung \\(I = U / R_{tđ}\\).',
      'Tính từng \\(U_k = I \\cdot R_k\\) và kiểm tra tổng bằng \\(U\\).'
    ],
    commonErrors: [
      'Cộng nhầm nghịch đảo điện trở (nhầm với mạch song song).',
      'Cho rằng hiệu điện thế trên mỗi điện trở nối tiếp đều bằng \\(U\\).'
    ],
    examTraps: ['Nếu một bóng đèn trong mạch nối tiếp bị đứt dây tóc thì cả mạch hở, các bóng đèn còn lại đều tắt.'],
    selfCheck: {
      question: 'Ba điện trở 4 Ω, 6 Ω, 10 Ω mắc nối tiếp có điện trở tương đương bằng bao nhiêu?',
      answer: '\\(R_{tđ} = 4 + 6 + 10 = 20\\ \\Omega\\).'
    },
    exercises: ['Mạch nối tiếp gồm \\(R_1 = 10\\ \\Omega\\), \\(R_2 = 15\\ \\Omega\\) chịu hiệu điện thế 25 V. Tính \\(U_1, U_2\\).'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương III – Điện (chưa đối chiếu số trang bản in).']
  },

  khtn_9_vat_li_mach_dien_song_song: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Vật lí – Chương III: Điện (Bài: Đoạn mạch song song)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Ghi nhớ 3 hệ thức đặc trưng của đoạn mạch mắc song song (\\(U, I, R_{tđ}\\)).',
      'Giải thành thạo bài toán mạch song song và mạch hỗn hợp cơ bản.'
    ],
    prerequisites: ['Định luật Ohm và mạch điện nối tiếp (KHTN 9).'],
    definition: 'Trong đoạn mạch gồm các điện trở mắc song song, hiệu điện thế giữa hai đầu mỗi nhánh bằng nhau và bằng hiệu điện thế giữa hai đầu cả đoạn mạch.',
    formulas: [
      'Hiệu điện thế: \\(U = U_1 = U_2 = \\dots = U_n\\)',
      'Cường độ dòng điện: \\(I = I_1 + I_2 + \\dots + I_n\\)',
      'Điện trở tương đương: \\(\\frac{1}{R_{tđ}} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\dots + \\frac{1}{R_n}\\)',
      'Trường hợp 2 điện trở: \\(R_{tđ} = \\frac{R_1 R_2}{R_1 + R_2}\\)'
    ],
    formulaExplain: 'Điện trở tương đương của mạch song song luôn **nhỏ hơn** mỗi điện trở thành phần.',
    conditions: 'Hai đầu của mỗi nhánh đều nối chung vào cùng hai điểm nút của mạch.',
    example: {
      prompt: 'Hai điện trở \\(R_1 = 6\\ \\Omega\\) và \\(R_2 = 12\\ \\Omega\\) mắc song song vào nguồn \\(U = 12\\ \\text{V}\\). Tính \\(R_{tđ}\\), cường độ dòng điện qua mỗi nhánh và dòng điện mạch chính.',
      solution: '- \\(R_{tđ} = \\frac{R_1 R_2}{R_1 + R_2} = \\frac{6 \\cdot 12}{6 + 12} = 4\\ \\Omega\\).\n- Vì song song nên \\(U_1 = U_2 = U = 12\\ \\text{V}\\).\n- \\(I_1 = \\frac{12}{6} = 2\\ \\text{A}\\); \\(I_2 = \\frac{12}{12} = 1\\ \\text{A}\\).\n- Dòng điện mạch chính: \\(I = I_1 + I_2 = 2 + 1 = 3\\ \\text{A}\\) (kiểm tra: \\(12 / 4 = 3\\ \\text{A}\\)).'
    },
    steps: [
      'Tính \\(R_{tđ}\\) bằng công thức tích chia tổng (2 nhánh) hoặc cộng nghịch đảo.',
      'Dùng \\(U_k = U\\) để tính từng \\(I_k = U / R_k\\).',
      'Cộng các \\(I_k\\) để được \\(I\\) mạch chính và thử lại bằng \\(U / R_{tđ}\\).'
    ],
    commonErrors: [
      'Quên nghịch đảo lại kết quả sau khi tính \\(\\frac{1}{R_{tđ}} = \\frac{1}{R_1} + \\frac{1}{R_2}\\).',
      'Lấy tổng các điện trở cộng trực tiếp.'
    ],
    examTraps: ['Nếu mắc thêm một điện trở song song vào mạch thì điện trở tương đương của toàn mạch **giảm xuống**, còn dòng điện mạch chính **tăng lên**.'],
    selfCheck: {
      question: 'Hai điện trở giống hệt nhau \\(20\\ \\Omega\\) mắc song song có điện trở tương đương là bao nhiêu?',
      answer: '\\(R_{tđ} = \\frac{20}{2} = 10\\ \\Omega\\).'
    },
    exercises: ['Ba điện trở 6 Ω, 12 Ω, 12 Ω mắc song song. Tính điện trở tương đương.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương III – Điện (chưa đối chiếu số trang bản in).']
  },

  khtn_9_vat_li_cong_suat_dien: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Vật lí – Chương III: Điện (Bài: Năng lượng của dòng điện và công suất điện)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Vận dụng bộ công thức công suất điện \\(\\mathcal{P} = UI = I^2 R = \\frac{U^2}{R}\\) và năng lượng điện \\(W = \\mathcal{P}t\\).',
      'Tính được điện năng tiêu thụ theo đơn vị kWh (số điện) và tiền điện sinh hoạt.'
    ],
    prerequisites: ['Định luật Ohm và khái niệm công suất (KHTN 9).'],
    definition: 'Công suất điện của một đoạn mạch bằng tích hiệu điện thế giữa hai đầu đoạn mạch và cường độ dòng điện qua nó. Năng lượng điện tiêu thụ trong thời gian \\(t\\) là \\(W = \\mathcal{P} \\cdot t = UIt\\).',
    formulas: [
      '\\(\\mathcal{P} = U \\cdot I = I^2 R = \\frac{U^2}{R}\\) (đơn vị: W)',
      '\\(W = \\mathcal{P} \\cdot t = UIt\\) (đơn vị: J hoặc kWh)',
      'Đổi đơn vị: \\(1\\ \\text{kWh} = 3{,}6 \\cdot 10^6\\ \\text{J}\\)'
    ],
    formulaExplain: 'Trên thiết bị điện có ghi \\(U_{\\text{đm}} - \\mathcal{P}_{\\text{đm}}\\) (ví dụ: 220 V – 100 W). Thiết bị hoạt động bình thường khi mắc vào đúng hiệu điện thế định mức.',
    conditions: 'Nếu dùng đơn vị kWh thì \\(\\mathcal{P}\\) tính bằng **kW** và \\(t\\) tính bằng **giờ (h)**.',
    example: {
      prompt: 'Một bóng đèn có ghi 220 V – 100 W được thắp sáng bình thường trong 5 giờ mỗi ngày. Tính điện trở bóng đèn và điện năng tiêu thụ trong 30 ngày theo đơn vị kWh.',
      solution: '- Điện trở bóng đèn: \\(R = \\frac{U_{\\text{đm}}^2}{\\mathcal{P}_{\\text{đm}}} = \\frac{220^2}{100} = 484\\ \\Omega\\).\n- Đổi công suất: \\(\\mathcal{P} = 100\\ \\text{W} = 0{,}1\\ \\text{kW}\\).\n- Tổng thời gian: \\(t = 5 \\cdot 30 = 150\\ \\text{h}\\).\n- Điện năng tiêu thụ: \\(W = \\mathcal{P} \\cdot t = 0{,}1 \\cdot 150 = 15\\ \\text{kWh}\\) (15 số điện).'
    },
    steps: [
      'Từ giá trị định mức suy ra điện trở \\(R = U_{\\text{đm}}^2 / \\mathcal{P}_{\\text{đm}}\\) và dòng định mức.',
      'Đổi \\(\\mathcal{P}\\) về kW và \\(t\\) về h khi tính số điện (kWh).',
      'Áp dụng \\(W = \\mathcal{P} \\cdot t\\).'
    ],
    commonErrors: [
      'Quên đổi W sang kW khi tính ra kWh (sai gấp 1000 lần).',
      'Mắc đèn ở hiệu điện thế khác định mức nhưng vẫn lấy công suất định mức để tính điện năng.'
    ],
    examTraps: ['Nếu hiệu điện thế giảm đi một nửa thì công suất tiêu thụ (với điện trở không đổi) giảm đi **4 lần** (do \\(\\mathcal{P} = U^2/R\\)).'],
    selfCheck: {
      question: 'Một bàn là 220 V – 1100 W hoạt động bình thường cần cường độ dòng điện bao nhiêu?',
      answer: '\\(I = \\frac{\\mathcal{P}}{U} = \\frac{1100}{220} = 5\\ \\text{A}\\).'
    },
    exercises: ['Một ấm điện 220 V – 1500 W đun nước trong 10 phút. Tính điện năng tiêu thụ theo đơn vị J và kWh.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương III – Điện (chưa đối chiếu số trang bản in).']
  },

  khtn_9_vat_li_cam_ung_dien_tu: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Vật lí – Chương IV: Điện từ (Bài: Cảm ứng điện từ)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Nêu được điều kiện xuất hiện dòng điện cảm ứng trong cuộn dây dẫn kín.',
      'Giải thích được nguyên tắc hoạt động cơ bản của máy phát điện xoay chiều.'
    ],
    prerequisites: ['Từ trường và đường sức từ của nam châm (KHTN 7).'],
    definition: 'Hiện tượng xuất hiện dòng điện trong cuộn dây dẫn kín khi số đường sức từ xuyên qua tiết diện của cuộn dây đó **biến thiên** (tăng hoặc giảm) gọi là hiện tượng cảm ứng điện từ.',
    formulas: [
      'Điều kiện xuất hiện dòng điện cảm ứng: (1) Cuộn dây dẫn kín + (2) Số đường sức từ xuyên qua tiết diện cuộn dây biến thiên theo thời gian.'
    ],
    formulaExplain: 'Nếu nam châm và cuộn dây đứng yên tương đối với nhau thì số đường sức từ không đổi → không có dòng điện cảm ứng.',
    conditions: 'Chỉ cần một trong hai (cuộn dây hoặc nam châm) chuyển động làm thay đổi số đường sức từ qua tiết diện cuộn dây kín.',
    example: {
      prompt: 'Đưa một thanh nam châm thẳng lại gần rồi dừng lại bên trong một cuộn dây dẫn kín nối với điện kế. Quan sát kim điện kế và giải thích.',
      solution: '- Khi nam châm **chuyển động lại gần** cuộn dây: số đường sức từ xuyên qua tiết diện cuộn dây **tăng lên** → xuất hiện dòng điện cảm ứng, kim điện kế bị lệch.\n- Khi nam châm **dừng lại** trong cuộn dây: số đường sức từ **không đổi** → không có dòng điện cảm ứng, kim điện kế trở về số 0.'
    },
    steps: [
      'Kiểm tra xem cuộn dây có kín hay không.',
      'Xét xem số đường sức từ xuyên qua tiết diện cuộn dây có tăng/giảm (biến thiên) hay không.',
      'Kết luận có hay không có dòng điện cảm ứng.'
    ],
    commonErrors: [
      'Nghĩ rằng chỉ cần đặt nam châm thật mạnh bên trong cuộn dây là có dòng điện (sai, từ trường phải biến thiên).',
      'Quên điều kiện mạch dẫn phải kín.'
    ],
    examTraps: ['Nếu cuộn dây hở thì khi từ trường biến thiên vẫn không có dòng điện cảm ứng chạy trong dây.'],
    selfCheck: {
      question: 'Trong thí nghiệm cảm ứng điện từ, khi rút nhanh nam châm ra khỏi cuộn dây dẫn kín thì có dòng điện cảm ứng không?',
      answer: 'Có, vì số đường sức từ xuyên qua tiết diện cuộn dây giảm đi (biến thiên).'
    },
    exercises: ['Kể tên 2 thiết bị trong đời sống hoạt động dựa trên hiện tượng cảm ứng điện từ.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương IV – Điện từ (chưa đối chiếu số trang bản in).']
  },

  khtn_9_vat_li_dong_dien_xoay_chieu: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Vật lí – Chương IV: Điện từ (Bài: Dòng điện xoay chiều. Tác dụng của dòng điện xoay chiều)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Phân biệt dòng điện xoay chiều (AC) với dòng điện một chiều (DC).',
      'Nêu được cấu tạo, nguyên tắc hoạt động của máy phát điện xoay chiều và các tác dụng của dòng điện xoay chiều.'
    ],
    prerequisites: ['Hiện tượng cảm ứng điện từ (KHTN 9).'],
    definition: 'Dòng điện xoay chiều (AC) là dòng điện luân phiên đổi chiều theo thời gian. Lưới điện sinh hoạt tại Việt Nam là dòng điện xoay chiều có tần số \\(f = 50\\ \\text{Hz}\\) (đổi chiều 100 lần mỗi giây) và hiệu điện thế hiệu dụng \\(220\\ \\text{V}\\).',
    formulas: [
      'Số lần dòng điện xoay chiều đổi chiều trong 1 giây: \\(2f\\) (với \\(f = 50\\ \\text{Hz} \\Rightarrow 100\\) lần/giây).',
      'Cấu tạo chính máy phát điện xoay chiều: Nam châm (tạo từ trường) và cuộn dây dẫn (phần quay gọi là rôto, phần đứng yên gọi là stato).'
    ],
    formulaExplain: 'Dòng điện xoay chiều gây ra các tác dụng: nhiệt, phát sáng, từ và sinh lí. Không gây ra hiện tượng điện phân theo một chiều ổn định như dòng điện một chiều.',
    conditions: 'Khi đo dòng điện/hiệu điện thế xoay chiều phải dùng ampe kế / vôn kế xoay chiều (kí hiệu ~ hoặc AC).',
    example: {
      prompt: 'Tại sao máy phát điện xoay chiều dùng trong công nghiệp và xe đạp (đinamô) lại tạo ra dòng điện xoay chiều?',
      solution: 'Khi rôto quay, số đường sức từ xuyên qua tiết diện cuộn dây dẫn kín lần lượt **tăng lên rồi giảm xuống** luân phiên. Theo hiện tượng cảm ứng điện từ, khi số đường sức tăng thì dòng điện cảm ứng có một chiều, khi giảm thì đổi chiều ngược lại. Do đó dòng điện tạo ra luôn luân phiên đổi chiều (dòng điện xoay chiều).'
    },
    steps: [
      'Xác định vai trò của nam châm và cuộn dây (rôto / stato).',
      'Giải thích sự tăng/giảm luân phiên của số đường sức từ.',
      'Nêu đúng tác dụng và lưu ý an toàn điện.'
    ],
    commonErrors: [
      'Nhầm tần số 50 Hz là đổi chiều 50 lần/giây (đúng là **100 lần/giây**, vì mỗi chu kì đổi chiều 2 lần).',
      'Dùng pin/ắc quy để nói về dòng điện xoay chiều (pin/ắc quy là dòng điện một chiều DC).'
    ],
    examTraps: ['Dòng điện xoay chiều đổi chiều liên tục nhưng tác dụng nhiệt không đổi chiều nên bếp điện, bàn là vẫn nóng đều.'],
    selfCheck: {
      question: 'Một dòng điện xoay chiều có tần số 60 Hz sẽ đổi chiều bao nhiêu lần trong 1 giây?',
      answer: '\\(2 \\times 60 = 120\\) lần trong 1 giây.'
    },
    exercises: ['So sánh sự giống và khác nhau giữa hai cách cấu tạo máy phát điện xoay chiều (cuộn dây quay vs nam châm quay).'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương IV – Điện từ (chưa đối chiếu số trang bản in).']
  }
});
