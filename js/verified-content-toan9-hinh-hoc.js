/* verified-content-toan9-hinh-hoc.js - Batch 2B: All 18 Hình học + 2 Thống kê & Xác suất Toán 9 Lessons (GDPT 2018) */
window.App = window.App || {};
window.App.VerifiedContent = window.App.VerifiedContent || {};

Object.assign(window.App.VerifiedContent, {
  toan_9_hinh_hoc_ti_so_luong_giac_goc_nhon_sin_cos_tan_cot: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Toán 9 – Tập 1 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương IV – Hệ thức lượng trong tam giác vuông',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    curriculumNote: 'Kiến thức cốt lõi áp dụng trong cả bài toán thực tế (tính chiều cao, khoảng cách) và hình học.',
    objectives: ['Viết đúng 4 tỉ số lượng giác \\(\\sin, \\cos, \\tan, \\cot\\) của góc nhọn trong tam giác vuông.', 'Vận dụng tính chất hai góc phụ nhau và các hệ thức lượng giác cơ bản.'],
    prerequisites: ['Tam giác vuông và định lí Pythagore (Toán 8).'],
    definition: 'Trong tam giác vuông có góc nhọn \\(\\alpha\\), tỉ số lượng giác xác định mối quan hệ giữa góc \\(\\alpha\\) và tỉ lệ độ dài hai cạnh: cạnh đối, cạnh kề và cạnh huyền.',
    formulas: [
      '\\(\\sin\\alpha = \\frac{\\text{đối}}{\\text{huyền}}\\), \\(\\cos\\alpha = \\frac{\\text{kề}}{\\text{huyền}}\\), \\(\\tan\\alpha = \\frac{\\text{đối}}{\\text{kề}}\\), \\(\\cot\\alpha = \\frac{\\text{kề}}{\\text{đối}}\\).',
      'Hai góc phụ nhau (\\(\\alpha + \\beta = 90^\\circ\\)): \\(\\sin\\alpha = \\cos\\beta\\), \\(\\tan\\alpha = \\cot\\beta\\).',
      'Hệ thức cơ bản: \\(\\sin^2\\alpha + \\cos^2\\alpha = 1\\), \\(\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}\\), \\(\\tan\\alpha \\cdot \\cot\\alpha = 1\\).'
    ],
    formulaExplain: 'Với mọi góc nhọn \\(0^\\circ < \\alpha < 90^\\circ\\), ta luôn có \\(0 < \\sin\\alpha < 1\\) và \\(0 < \\cos\\alpha < 1\\).',
    conditions: 'Chỉ áp dụng trực tiếp trong TAM GIÁC VUÔNG (phải xác định đúng cạnh huyền đối diện góc vuông).',
    example: {
      prompt: 'Cho \\(\\triangle ABC\\) vuông tại \\(A\\) có \\(AB = 3\\,\\text{cm}, AC = 4\\,\\text{cm}\\). Tính \\(\\sin B, \\cos B, \\tan B\\).',
      solution: 'Bước 1: Theo Pythagore: \\(BC = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5\\,\\text{cm}\\).\nBước 2: Với góc \\(B\\), cạnh đối là \\(AC = 4\\), cạnh kề là \\(AB = 3\\), cạnh huyền là \\(BC = 5\\).\nDo đó \\(\\sin B = \\frac{4}{5}\\), \\(\\cos B = \\frac{3}{5}\\), \\(\\tan B = \\frac{4}{3}\\).'
    },
    exercises: [
      { prompt: 'Cho \\(\\alpha = 30^\\circ\\). Giá trị \\(\\sin 30^\\circ\\) và \\(\\cos 60^\\circ\\) bằng bao nhiêu?', answer: 'Cùng bằng \\(\\frac{1}{2}\\).' },
      { prompt: 'Tính \\(\\sin^2 25^\\circ + \\cos^2 25^\\circ\\).', answer: '\\(1\\).' }
    ],
    method: ['Xác định góc vuông và cạnh huyền trước.', 'Phân biệt cạnh đối và cạnh kề theo đúng góc đang xét.', 'Chọn tỉ số phù hợp với 2 cạnh đã biết/cần tìm.'],
    commonErrors: ['Đổi góc xét từ \\(B\\) sang \\(C\\) nhưng không đổi lại cạnh đối và cạnh kề.', 'Để máy tính ở chế độ Radian thay vì Degree khi tính \\(\\sin, \\cos, \\tan\\).'],
    examTraps: ['Nhầm \\(\\sin 30^\\circ = \\frac{\\sqrt{3}}{2}\\) (đúng là \\(\\frac{1}{2}\\)).'],
    memoryTip: 'Sin đi học (đối/huyền) – Cos không hư (kề/huyền) – Tan đoàn kết (đối/kề) – Cot kết đoàn (kề/đối).',
    selfCheck: {
      question: 'Nếu \\(\\alpha + \\beta = 90^\\circ\\) thì khẳng định nào ĐÚNG?',
      options: { A: '\\(\\sin\\alpha = \\cos\\beta\\)', B: '\\(\\sin\\alpha = \\sin\\beta\\)', C: '\\(\\tan\\alpha = \\tan\\beta\\)', D: '\\(\\sin\\alpha = \\tan\\beta\\)' },
      answer: 'A',
      explanation: 'Hai góc phụ nhau thì sin góc này bằng cos góc kia.'
    },
    references: ['SGK Toán 9 – Tập 1, Bộ Kết nối tri thức với cuộc sống (GDPT 2018), NXB Giáo dục Việt Nam — Chương IV (chưa đối chiếu số trang bản in).'],
    related: ['Hệ thức lượng trong tam giác vuông', 'Đường tròn']
  },

  toan_9_hinh_hoc_he_thuc_luong_trong_tam_giac_vuong: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Toán 9 – Tập 1 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương IV – Hệ thức lượng trong tam giác vuông',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    curriculumNote: 'Hệ thức giữa cạnh và góc trong tam giác vuông (phần đường cao là kiến thức vận dụng bổ trợ).',
    objectives: ['Tính cạnh góc vuông theo cạnh huyền và tỉ số lượng giác.', 'Giải tam giác vuông khi biết 1 cạnh và 1 góc nhọn hoặc biết 2 cạnh.'],
    prerequisites: ['Tỉ số lượng giác góc nhọn (Toán 9).'],
    definition: 'Giải tam giác vuông là tìm tất cả các cạnh và góc chưa biết của một tam giác vuông khi biết hai yếu tố (trong đó có ít nhất một cạnh).',
    formulas: [
      'Cạnh góc vuông = cạnh huyền × sin góc đối = cạnh huyền × cos góc kề: \\(b = a\\sin B = a\\cos C\\).',
      'Cạnh góc vuông = cạnh góc vuông kia × tan góc đối = cạnh góc vuông kia × cot góc kề: \\(b = c\\tan B = c\\cot C\\).',
      '[Bổ trợ với đường cao \\(h\\) và hình chiếu \\(b\', c\'\\)]: \\(b^2 = a b\'\\), \\(h^2 = b\' c\'\\), \\(a h = b c\\).'
    ],
    formulaExplain: '\\(a\\) là cạnh huyền; \\(b, c\\) là hai cạnh góc vuông đối diện với góc \\(B, C\\).',
    conditions: 'Áp dụng cho tam giác vuông tại \\(A\\). Khi dùng góc kề/đối luôn xác định rõ đang xét từ góc nào.',
    example: {
      prompt: 'Tam giác \\(ABC\\) vuông tại \\(A\\) có \\(BC = 10\\,\\text{cm}\\), \\(\\widehat{B} = 30^\\circ\\). Tính \\(AC\\) và \\(AB\\).',
      solution: '\\(AC = BC \\cdot \\sin B = 10 \\cdot \\sin 30^\\circ = 10 \\cdot \\frac{1}{2} = 5\\,\\text{cm}\\).\n\\(AB = BC \\cdot \\cos B = 10 \\cdot \\cos 30^\\circ = 10 \\cdot \\frac{\\sqrt{3}}{2} = 5\\sqrt{3}\\,\\text{cm}\\).'
    },
    exercises: [
      { prompt: 'Tam giác \\(ABC\\) vuông tại \\(A\\), đường cao \\(AH\\), biết \\(BH = 4, CH = 9\\). Tính \\(AH\\).', answer: '\\(AH^2 = 4 \\cdot 9 = 36 \\Rightarrow AH = 6\\).' }
    ],
    method: ['Vẽ hình và đánh dấu các dữ kiện đã biết.', 'Chọn hệ thức chứa 2 đại lượng đã biết và 1 đại lượng cần tìm.', 'Làm tròn đúng theo yêu cầu đề bài (ví dụ chữ số thập phân thứ nhất hoặc hàng đơn vị).'],
    commonErrors: ['Nhầm công thức \\(b = a\\sin B\\) thành \\(b = a\\cos B\\).'],
    examTraps: ['Bài toán thực tế quên cộng thêm chiều cao mắt người quan sát / giác kế.'],
    memoryTip: 'Đối dùng SIN, Kề dùng COS; liên hệ hai cạnh góc vuông dùng TAN/COT.',
    selfCheck: {
      question: 'Trong \\(\\triangle ABC\\) vuông tại \\(A\\), đẳng thức nào ĐÚNG?',
      options: { A: '\\(AC = BC \\cdot \\sin B\\)', B: '\\(AC = BC \\cdot \\cos B\\)', C: '\\(AB = BC \\cdot \\sin B\\)', D: '\\(BC = AC \\cdot \\sin B\\)' },
      answer: 'A',
      explanation: '\\(AC\\) là cạnh đối của góc \\(B\\), nên \\(AC = BC \\cdot \\sin B\\).'
    },
    references: ['SGK Toán 9 – Tập 1, Bộ Kết nối tri thức với cuộc sống (GDPT 2018), NXB Giáo dục Việt Nam — Chương IV (chưa đối chiếu số trang bản in).'],
    related: ['Tỉ số lượng giác góc nhọn: sin, cos, tan, cot', 'Đường tròn']
  },

  toan_9_hinh_hoc_duong_tron: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Toán 9 – Tập 1 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương V – Đường tròn',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 94,
    curriculumNote: 'Mở đầu toàn bộ mạch hình học trọng tâm thi tuyển sinh lớp 10.',
    objectives: ['Xác định vị trí của điểm so với đường tròn \\((O; R)\\).', 'Vận dụng quan hệ vuông góc giữa đường kính và dây cung.', 'Nhận biết tính đối xứng tâm và đối xứng trục của đường tròn.'],
    prerequisites: ['Khoảng cách giữa hai điểm và tam giác cân (Toán 7).'],
    definition: 'Đường tròn tâm \\(O\\) bán kính \\(R\\) (\\(R > 0\\)), ký hiệu \\((O; R)\\), là hình gồm tất cả các điểm cách điểm \\(O\\) một khoảng bằng \\(R\\).',
    formulas: [
      'Điểm \\(M\\) nằm ngoài \\((O; R)\\) \\(\\iff OM > R\\); trên \\((O; R)\\) \\(\\iff OM = R\\); trong \\((O; R)\\) \\(\\iff OM < R\\).',
      'Đường kính là dây lớn nhất: với mọi dây \\(AB\\), ta luôn có \\(AB \\le 2R\\).',
      'Đường kính vuông góc với một dây thì đi qua trung điểm của dây đó.'
    ],
    formulaExplain: '\\(O\\) là tâm, \\(R\\) là bán kính, \\(d = 2R\\) là đường kính.',
    conditions: 'Định lí đường kính đi qua trung điểm dây vuông góc với dây chỉ đúng khi dây đó KHÔNG đi qua tâm.',
    example: {
      prompt: 'Cho đường tròn \\((O; 5\\,\\text{cm})\\) và dây \\(AB = 8\\,\\text{cm}\\). Tính khoảng cách \\(OH\\) từ tâm \\(O\\) đến dây \\(AB\\).',
      solution: 'Kẻ \\(OH \\perp AB\\) tại \\(H\\) \\(\\Rightarrow H\\) là trung điểm \\(AB\\) \\(\\Rightarrow AH = \\frac{8}{2} = 4\\,\\text{cm}\\).\nÁp dụng Pythagore trong \\(\\triangle OAH\\) vuông tại \\(H\\): \\(OH = \\sqrt{OA^2 - AH^2} = \\sqrt{5^2 - 4^2} = 3\\,\\text{cm}\\).'
    },
    exercises: [
      { prompt: 'Cho \\((O; 6\\,\\text{cm})\\) và điểm \\(M\\) có \\(OM = 4\\,\\text{cm}\\). Điểm \\(M\\) nằm ở đâu?', answer: 'Nằm trong đường tròn (vì \\(4 < 6\\)).' }
    ],
    method: ['Kẻ đường vuông góc từ tâm đến dây để tạo tam giác vuông và áp dụng Pythagore.'],
    commonErrors: ['Quên chia đôi độ dài dây \\(AB\\) khi tính \\(AH\\).'],
    examTraps: ['Dây \\(AB\\) đi qua tâm thì trung điểm chính là \\(O\\), không xác định duy nhất một đường kính vuông góc theo mệnh đề đảo.'],
    memoryTip: 'Thấy dây cung + khoảng cách từ tâm → kẻ \\(OH \\perp AB\\) → dùng Pythagore.',
    selfCheck: {
      question: 'Dây lớn nhất của đường tròn bán kính \\(R = 7\\,\\text{cm}\\) có độ dài là:',
      options: { A: '\\(14\\,\\text{cm}\\)', B: '\\(7\\,\\text{cm}\\)', C: '\\(21\\,\\text{cm}\\)', D: '\\(3{,}5\\,\\text{cm}\\)' },
      answer: 'A',
      explanation: 'Dây lớn nhất là đường kính \\(d = 2R = 2 \\cdot 7 = 14\\,\\text{cm}\\).'
    },
    references: ['SGK Toán 9 – Tập 1, Bộ Kết nối tri thức với cuộc sống (GDPT 2018), NXB Giáo dục Việt Nam — Chương V (chưa đối chiếu số trang bản in).'],
    related: ['Tiếp tuyến', 'Hai tiếp tuyến cắt nhau']
  },

  toan_9_hinh_hoc_tiep_tuyen: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Toán 9 – Tập 1 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương V – Đường tròn',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    curriculumNote: 'Kiến thức xuất hiện gần như bắt buộc trong câu hình học thi vào lớp 10.',
    objectives: ['Nhận biết 3 vị trí tương đối giữa đường thẳng và đường tròn.', 'Chứng minh được một đường thẳng là tiếp tuyến của đường tròn.'],
    prerequisites: ['Đường tròn và quan hệ vuông góc (Toán 9).'],
    definition: 'Đường thẳng \\(a\\) là tiếp tuyến của đường tròn \\((O; R)\\) nếu nó chỉ có ĐÚNG MỘT điểm chung với đường tròn. Điểm chung đó gọi là tiếp điểm.',
    formulas: [
      'Cắt nhau (2 điểm chung) \\(\\iff d < R\\).',
      'Tiếp xúc (1 điểm chung – tiếp tuyến) \\(\\iff d = R\\).',
      'Không giao nhau (0 điểm chung) \\(\\iff d > R\\).',
      'Tính chất: Nếu \\(a\\) là tiếp tuyến tại \\(A\\) thì \\(a \\perp OA\\) tại \\(A\\).'
    ],
    formulaExplain: '\\(d\\) là khoảng cách từ tâm \\(O\\) đến đường thẳng \\(a\\); \\(R\\) là bán kính.',
    conditions: 'Để chứng minh \\(a\\) là tiếp tuyến tại \\(A\\): cần đủ 2 ý: \\(A \\in (O; R)\\) (tức \\(OA = R\\)) VÀ \\(a \\perp OA\\) tại \\(A\\).',
    example: {
      prompt: 'Cho \\((O; 3\\,\\text{cm})\\) và đường thẳng \\(d\\) có khoảng cách từ \\(O\\) đến \\(d\\) bằng \\(3\\,\\text{cm}\\). Đường thẳng \\(d\\) có vị trí gì với \\((O)\\)?',
      solution: 'Vì khoảng cách từ tâm \\(O\\) đến \\(d\\) bằng bán kính (\\(3\\,\\text{cm} = R\\)) nên \\(d\\) tiếp xúc với \\((O)\\) (là tiếp tuyến của đường tròn).'
    },
    exercises: [
      { prompt: 'Cho \\(AB\\) là tiếp tuyến của \\((O; 6\\,\\text{cm})\\) tại \\(A\\), biết \\(OB = 10\\,\\text{cm}\\). Tính \\(AB\\).', answer: '\\(\\triangle OAB\\) vuông tại \\(A \\Rightarrow AB = \\sqrt{10^2 - 6^2} = 8\\,\\text{cm}\\).' }
    ],
    method: ['Cách 1: Chứng minh đường thẳng đi qua 1 điểm thuộc \\((O)\\) và vuông góc với bán kính tại điểm đó.', 'Cách 2: Kẻ \\(OH \\perp a\\) và chứng minh \\(OH = R\\).'],
    commonErrors: ['Chứng minh \\(a \\perp OA\\) nhưng quên chứng minh \\(A\\) thuộc đường tròn \\((O)\\).'],
    examTraps: ['Nhầm giữa "dây" và "tiếp tuyến" khi vẽ hình không chính xác.'],
    memoryTip: 'Tiếp tuyến tại \\(A\\) \\(\\iff OA = R\\) VÀ \\(OA \\perp a\\).',
    selfCheck: {
      question: 'Nếu khoảng cách từ tâm \\(O\\) đến đường thẳng \\(d\\) là \\(d = 5\\,\\text{cm}\\) và bán kính \\(R = 4\\,\\text{cm}\\) thì:',
      options: { A: '\\(d\\) không giao nhau với \\((O)\\)', B: '\\(d\\) tiếp xúc \\((O)\\)', C: '\\(d\\) cắt \\((O)\\) tại 2 điểm', D: '\\(d\\) đi qua tâm \\(O\\)' },
      answer: 'A',
      explanation: 'Vì \\(d = 5 > R = 4\\) nên đường thẳng và đường tròn không có điểm chung.'
    },
    references: ['SGK Toán 9 – Tập 1, Bộ Kết nối tri thức với cuộc sống (GDPT 2018), NXB Giáo dục Việt Nam — Chương V (chưa đối chiếu số trang bản in).'],
    related: ['Đường tròn', 'Hai tiếp tuyến cắt nhau']
  },

  toan_9_hinh_hoc_hai_tiep_tuyen_cat_nhau: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Toán 9 – Tập 1 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương V – Đường tròn',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    curriculumNote: 'Định lí kinh điển dùng trong hầu hết câu a, b bài hình học tuyển sinh lớp 10.',
    objectives: ['Phát biểu và vận dụng đúng 3 kết luận của định lí hai tiếp tuyến cắt nhau.', 'Chứng minh đường nối tâm là đường trung trực của đoạn nối hai tiếp điểm.'],
    prerequisites: ['Tiếp tuyến của đường tròn (Toán 9).'],
    definition: 'Cho hai tiếp tuyến \\(MA, MB\\) của đường tròn \\((O)\\) cắt nhau tại \\(M\\) (với \\(A, B\\) là hai tiếp điểm). Ta có tính chất đối xứng qua đường thẳng \\(MO\\).',
    formulas: [
      '1) Hai tiếp tuyến bằng nhau: \\(MA = MB\\).',
      '2) \\(MO\\) là tia phân giác của góc \\(\\widehat{AMB}\\).',
      '3) \\(OM\\) là tia phân giác của góc \\(\\widehat{AOB}\\).',
      'Hệ quả: \\(OM\\) là đường trung trực của đoạn nối hai tiếp điểm \\(AB\\) (\\(OM \\perp AB\\) tại trung điểm \\(AB\\)).'
    ],
    formulaExplain: '\\(MA, MB\\) là hai đoạn thẳng tiếp tuyến kể từ giao điểm \\(M\\) đến hai tiếp điểm \\(A, B\\).',
    conditions: 'Cả hai đường \\(MA\\) và \\(MB\\) đều phải là tiếp tuyến của cùng một đường tròn \\((O)\\) tại \\(A\\) và \\(B\\).',
    example: {
      prompt: 'Từ điểm \\(M\\) ngoài \\((O; 5\\,\\text{cm})\\), kẻ hai tiếp tuyến \\(MA, MB\\) với \\(OM = 13\\,\\text{cm}\\). Tính \\(MA\\) và \\(MB\\).',
      solution: 'Vì \\(MA\\) là tiếp tuyến tại \\(A\\) nên \\(\\widehat{OAM} = 90^\\circ\\).\nTheo Pythagore: \\(MA = \\sqrt{OM^2 - OA^2} = \\sqrt{13^2 - 5^2} = \\sqrt{144} = 12\\,\\text{cm}\\).\nTheo tính chất hai tiếp tuyến cắt nhau: \\(MB = MA = 12\\,\\text{cm}\\).'
    },
    exercises: [
      { prompt: 'Cho hai tiếp tuyến \\(MA, MB\\) của \\((O)\\), biết \\(\\widehat{AMB} = 60^\\circ\\). Tính \\(\\widehat{AOB}\\).', answer: 'Tứ giác \\(OAMB\\) có \\(\\widehat{OAM} = \\widehat{OBM} = 90^\\circ \\Rightarrow \\widehat{AOB} = 180^\\circ - 60^\\circ = 120^\\circ\\).' }
    ],
    method: ['Khai thác bộ ba kết luận: \\(MA = MB\\), \\(MO\\) là phân giác, \\(OM \\perp AB\\) tại trung điểm \\(AB\\).'],
    commonErrors: ['Nhầm \\(OM\\) là đường trung trực của \\(MB\\) (đúng phải là trung trực của \\(AB\\)).', 'Áp dụng định lí khi chưa chứng minh cả hai đường đều là tiếp tuyến tại hai tiếp điểm rõ ràng.'],
    examTraps: ['Quên ghi rõ "theo tính chất hai tiếp tuyến cắt nhau" khi chứng minh \\(OM \\perp AB\\).'],
    memoryTip: 'Hai tiếp tuyến cắt nhau tại \\(M\\): bằng nhau (\\(MA=MB\\)), 2 phân giác, và \\(OM\\) là trung trực \\(AB\\).',
    selfCheck: {
      question: 'Với hai tiếp tuyến \\(MA, MB\\) của \\((O)\\) cắt nhau tại \\(M\\), đường thẳng \\(OM\\) là:',
      options: { A: 'Đường trung trực của \\(AB\\)', B: 'Đường trung trực của \\(MA\\)', C: 'Tiếp tuyến tại \\(A\\)', D: 'Song song với \\(AB\\)' },
      answer: 'A',
      explanation: 'Vì \\(OA = OB = R\\) và \\(MA = MB\\) nên \\(O, M\\) đều cách đều \\(A, B\\), do đó \\(OM\\) là trung trực của \\(AB\\).'
    },
    references: ['SGK Toán 9 – Tập 1, Bộ Kết nối tri thức với cuộc sống (GDPT 2018), NXB Giáo dục Việt Nam — Chương V (chưa đối chiếu số trang bản in).'],
    related: ['Tiếp tuyến', 'Tứ giác nội tiếp']
  },

  toan_9_hinh_hoc_vi_tri_tuong_doi_cua_hai_duong_tron: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Toán 9 – Tập 1 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương V – Đường tròn',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 94,
    curriculumNote: 'Kiến thức nhận biết & thông hiểu rất hay ra trong đề trắc nghiệm.',
    objectives: ['So sánh khoảng cách hai tâm \\(d = OO\'\\) với \\(R + r\\) và \\(R - r\\) để xác định vị trí tương đối.', 'Vận dụng tính chất đường nối tâm khi hai đường tròn tiếp xúc hoặc cắt nhau.'],
    prerequisites: ['Đường tròn và bán kính (Toán 9).'],
    definition: 'Với hai đường tròn \\((O; R)\\) và \\((O\'; r)\\) (giả sử \\(R \\ge r\\)), đặt \\(d = OO\'\\) là khoảng cách giữa hai tâm.',
    formulas: [
      'Ngoài nhau (0 điểm chung): \\(d > R + r\\).',
      'Tiếp xúc ngoài (1 điểm chung): \\(d = R + r\\).',
      'Cắt nhau (2 điểm chung): \\(R - r < d < R + r\\).',
      'Tiếp xúc trong (1 điểm chung): \\(d = R - r\\) (\\(R > r\\)).',
      'Đựng nhau (0 điểm chung): \\(0 \\le d < R - r\\).'
    ],
    formulaExplain: 'Đường nối tâm \\(OO\'\\) luôn đi qua tiếp điểm (nếu tiếp xúc) và là đường trung trực của dây chung (nếu cắt nhau).',
    conditions: 'Luôn kiểm tra bán kính nào lớn hơn để tính đúng \\(R - r \\ge 0\\).',
    example: {
      prompt: 'Cho \\((O; 7\\,\\text{cm})\\) và \\((O\'; 3\\,\\text{cm})\\) với \\(OO\' = 4\\,\\text{cm}\\). Xác định vị trí tương đối.',
      solution: 'Bước 1: Xác định \\(R = 7\\,\\text{cm}, r = 3\\,\\text{cm}\\) và \\(d = OO\' = 4\\,\\text{cm}\\).\nBước 2: So sánh \\(d = 4 = 7 - 3 = R - r\\). Vậy hai đường tròn tiếp xúc trong.'
    },
    exercises: [
      { prompt: 'Với \\(R = 5, r = 2, OO\' = 8\\), hai đường tròn ở vị trí nào?', answer: 'Ngoài nhau (vì \\(8 > 5 + 2 = 7\\)).' }
    ],
    method: ['Tính \\(R + r\\) và \\(R - r\\).', 'So sánh \\(OO\'\\) với hai giá trị đó.'],
    commonErrors: ['Quên trường hợp tiếp xúc trong khi chỉ so sánh \\(OO\'\\) với \\(R + r\\).', 'Lấy sai hiệu \\(r - R\\) ra số âm khi chưa xác định bán kính nào lớn hơn.'],
    examTraps: ['Nếu \\(OO\' = 0\\) và \\(R = r\\) thì hai đường tròn **trùng nhau** (vô số điểm chung).'],
    memoryTip: 'So sánh \\(d\\) với hiệu \\(R - r\\) và tổng \\(R + r\\) trên trục số.',
    selfCheck: {
      question: 'Hai đường tròn \\((O; 6)\\) và \\((O\'; 4)\\) cắt nhau khi \\(d = OO\'\\) thỏa mãn:',
      options: { A: '\\(2 < d < 10\\)', B: '\\(d = 10\\)', C: '\\(d > 10\\)', D: '\\(d < 2\\)' },
      answer: 'A',
      explanation: '\\(R - r = 2\\) và \\(R + r = 10\\), nên cắt nhau \\(\\iff 2 < d < 10\\).'
    },
    references: ['SGK Toán 9 – Tập 1, Bộ Kết nối tri thức với cuộc sống (GDPT 2018), NXB Giáo dục Việt Nam — Chương V (chưa đối chiếu số trang bản in).'],
    related: ['Đường tròn', 'Tiếp tuyến']
  },

  toan_9_hinh_hoc_goc_o_tam: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Toán 9 – Tập 1 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương V – Đường tròn',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 93,
    curriculumNote: 'Cơ sở để học góc nội tiếp, độ dài cung và diện tích hình quạt.',
    objectives: ['Nhận biết góc ở tâm và tính số đo cung bị chắn tương ứng.', 'Phân biệt chính xác cung nhỏ và cung lớn để tính tổng số đo bằng \\(360^\\circ\\).'],
    prerequisites: ['Góc và đường tròn (Toán 6, 9).'],
    definition: 'Góc ở tâm là góc có đỉnh trùng với tâm của đường tròn. Số đo của cung nhỏ bằng số đo của góc ở tâm chắn cung đó.',
    formulas: ['Số đo cung nhỏ \\(\\widehat{AB}\\) = \\(\\widehat{AOB}\\).', 'Số đo cung lớn \\(= 360^\\circ - \\text{sđ}\\,\\widehat{AB}_{\\text{nhỏ}}\\).'],
    formulaExplain: 'Số đo nửa đường tròn là \\(180^\\circ\\); cả đường tròn là \\(360^\\circ\\).',
    conditions: 'Hai cung bằng nhau khi và chỉ khi hai góc ở tâm tương ứng bằng nhau (trong cùng một đường tròn).',
    example: {
      prompt: 'Cho \\((O)\\) có \\(\\widehat{AOB} = 70^\\circ\\). Tính số đo cung nhỏ và cung lớn \\(AB\\).',
      solution: 'Cung nhỏ \\(AB\\) có số đo \\(70^\\circ\\). Cung lớn \\(AB\\) có số đo \\(360^\\circ - 70^\\circ = 290^\\circ\\).'
    },
    exercises: [{ prompt: 'Góc ở tâm chắn nửa đường tròn có số đo bao nhiêu?', answer: '\\(180^\\circ\\).' }],
    method: ['Xác định hai bán kính tạo nên góc ở tâm và cung bị chắn nằm bên trong góc.'],
    commonErrors: ['Nhầm giữa số đo cung (độ) và độ dài cung (cm/m).', 'Tính số đo cung lớn bằng \\(180^\\circ - \\text{sđ cung nhỏ}\\) thay vì \\(360^\\circ - \\text{sđ cung nhỏ}\\).'],
    examTraps: ['Không phân biệt cung nhỏ và cung lớn khi góc ở tâm bằng \\(120^\\circ\\).'],
    memoryTip: 'Góc ở tâm bằng đúng số đo cung bị chắn.',
    selfCheck: {
      question: 'Nếu cung nhỏ \\(AB\\) có số đo \\(110^\\circ\\) thì cung lớn \\(AB\\) có số đo:',
      options: { A: '\\(250^\\circ\\)', B: '\\(70^\\circ\\)', C: '\\(110^\\circ\\)', D: '\\(55^\\circ\\)' },
      answer: 'A',
      explanation: '\\(360^\\circ - 110^\\circ = 250^\\circ\\).'
    },
    references: ['SGK Toán 9 – Tập 1, Bộ Kết nối tri thức với cuộc sống (GDPT 2018), NXB Giáo dục Việt Nam — Chương V (chưa đối chiếu số trang bản in).'],
    related: ['Góc nội tiếp', 'Độ dài cung']
  },

  toan_9_hinh_hoc_goc_noi_tiep: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Toán 9 – Tập 2 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương IX – Đường tròn ngoại tiếp và đường tròn nội tiếp',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    curriculumNote: 'Định lí góc nội tiếp là chìa khóa chứng minh góc bằng nhau và tam giác đồng dạng.',
    objectives: ['Phát biểu và vận dụng định lí số đo góc nội tiếp.', 'Sử dụng hệ quả góc nội tiếp chắn nửa đường tròn là góc vuông.'],
    prerequisites: ['Góc ở tâm (Toán 9).'],
    definition: 'Góc nội tiếp là góc có đỉnh nằm trên đường tròn và hai cạnh chứa hai dây cung của đường tròn đó.',
    formulas: [
      'Số đo góc nội tiếp bằng NỬA số đo của cung bị chắn (và bằng nửa góc ở tâm cùng chắn một cung).',
      'Hệ quả: Các góc nội tiếp cùng chắn một cung (hoặc hai cung bằng nhau) thì bằng nhau.',
      'Hệ quả: Góc nội tiếp chắn nửa đường tròn là góc vuông (\\(90^\\circ\\)).'
    ],
    formulaExplain: 'Góc \\(\\widehat{AMB}\\) nội tiếp \\((O)\\) chắn cung \\(AB\\) thì \\(\\widehat{AMB} = \\frac{1}{2}\\widehat{AOB}\\).',
    conditions: 'Đỉnh của góc PHẢI nằm trên đường tròn; nếu đỉnh nằm trong hoặc ngoài đường tròn thì không phải góc nội tiếp.',
    example: {
      prompt: 'Cho \\((O)\\) có \\(\\widehat{AOB} = 80^\\circ\\), điểm \\(M\\) nằm trên cung lớn \\(AB\\). Tính \\(\\widehat{AMB}\\).',
      solution: 'Góc \\(\\widehat{AMB}\\) là góc nội tiếp chắn cung nhỏ \\(AB\\), góc \\(\\widehat{AOB}\\) là góc ở tâm cùng chắn cung đó.\nDo đó \\(\\widehat{AMB} = \\frac{1}{2}\\widehat{AOB} = \\frac{80^\\circ}{2} = 40^\\circ\\).'
    },
    exercises: [{ prompt: 'Góc nội tiếp chắn cung \\(120^\\circ\\) có số đo bao nhiêu?', answer: '\\(60^\\circ\\).' }],
    method: ['Tìm cung bị chắn của mỗi góc để nối các góc bằng nhau hoặc chuyển về góc ở tâm.'],
    commonErrors: ['Nhầm góc nội tiếp bằng góc ở tâm (quên chia 2).'],
    examTraps: ['Hai điểm \\(M, N\\) nằm khác phía với dây \\(AB\\) thì hai góc \\(\\widehat{AMB}\\) và \\(\\widehat{ANB}\\) bù nhau (tổng \\(180^\\circ\\)), KHÔNG bằng nhau!'],
    memoryTip: 'Góc nội tiếp = \\(\\frac{1}{2}\\) cung bị chắn; chắn nửa đường tròn = \\(90^\\circ\\).',
    selfCheck: {
      question: 'Góc nội tiếp chắn nửa đường tròn có số đo bằng:',
      options: { A: '\\(90^\\circ\\)', B: '\\(180^\\circ\\)', C: '\\(45^\\circ\\)', D: '\\(60^\\circ\\)' },
      answer: 'A',
      explanation: 'Nửa đường tròn có số đo \\(180^\\circ\\), nên góc nội tiếp chắn nửa đường tròn bằng \\(\\frac{180^\\circ}{2} = 90^\\circ\\).'
    },
    references: ['SGK Toán 9 – Tập 2, Bộ Kết nối tri thức với cuộc sống (GDPT 2018), NXB Giáo dục Việt Nam — Chương IX (chưa đối chiếu số trang bản in).'],
    related: ['Góc ở tâm', 'Tứ giác nội tiếp']
  },

  toan_9_hinh_hoc_do_dai_cung: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Toán 9 – Tập 1 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương V – Đường tròn',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 94,
    curriculumNote: 'Phân biệt rõ với số đo cung (đơn vị độ).',
    objectives: ['Tính chu vi đường tròn và độ dài cung tròn \\(n^\\circ\\).', 'Phân biệt số đo cung (độ) với độ dài cung (cm/m) trong bài toán thực tế.'],
    prerequisites: ['Số \\(\\pi \\approx 3{,}14\\) và góc ở tâm.'],
    definition: 'Độ dài cung tròn \\(l\\) là chiều dài thực tế của phần đường tròn ứng với góc ở tâm \\(n^\\circ\\).',
    formulas: ['Chu vi đường tròn: \\(C = 2\\pi R = \\pi d\\).', 'Độ dài cung \\(n^\\circ\\): \\(l = \\frac{\\pi R n}{180}\\).'],
    formulaExplain: '\\(R\\) là bán kính, \\(n\\) là số đo độ của cung (\\(0 < n \\le 360\\)), \\(\\pi \\approx 3{,}14\\).',
    conditions: 'Khi tính ra kết quả chính xác phải giữ \\(\\pi\\); chỉ thay \\(\\pi \\approx 3{,}14\\) khi đề yêu cầu làm tròn.',
    example: {
      prompt: 'Tính độ dài cung \\(60^\\circ\\) của đường tròn bán kính \\(R = 6\\,\\text{cm}\\).',
      solution: 'Bước 1: Thay \\(R = 6\\,\\text{cm}, n = 60^\\circ\\) vào công thức \\(l = \\frac{\\pi R n}{180}\\).\nBước 2: \\(l = \\frac{\\pi \\cdot 6 \\cdot 60}{180} = 2\\pi\\,\\text{cm} \\approx 6{,}28\\,\\text{cm}\\).'
    },
    exercises: [{ prompt: 'Tính độ dài cung \\(90^\\circ\\) khi \\(R = 4\\,\\text{cm}\\).', answer: '\\(2\\pi\\,\\text{cm}\\).' }],
    method: ['Thay đúng \\(R\\) và \\(n\\) vào \\(l = \\frac{\\pi R n}{180}\\).'],
    commonErrors: ['Nhầm mẫu số \\(180\\) thành \\(360\\).', 'Thay trực tiếp đường kính \\(d\\) vào công thức chứa bán kính \\(R\\) mà quên chia 2.'],
    examTraps: ['Đề cho đường kính \\(d\\) nhưng học sinh lại thay trực tiếp vào vị trí \\(R\\).'],
    memoryTip: 'Độ dài cung chia 180 (\\(\\frac{\\pi R n}{180}\\)); Diện tích quạt chia 360 (\\(\\frac{\\pi R^2 n}{360}\\)).',
    selfCheck: {
      question: 'Độ dài cung \\(180^\\circ\\) của đường tròn bán kính \\(R\\) là:',
      options: { A: '\\(\\pi R\\)', B: '\\(2\\pi R\\)', C: '\\(\\frac{\\pi R}{2}\\)', D: '\\(\\pi R^2\\)' },
      answer: 'A',
      explanation: '\\(l = \\frac{\\pi R \\cdot 180}{180} = \\pi R\\) (nửa chu vi đường tròn).'
    },
    references: ['SGK Toán 9 – Tập 1, Bộ Kết nối tri thức với cuộc sống (GDPT 2018), NXB Giáo dục Việt Nam — Chương V (chưa đối chiếu số trang bản in).'],
    related: ['Diện tích hình quạt tròn', 'Diện tích hình vành khuyên']
  },

  toan_9_hinh_hoc_dien_tich_hinh_quat_tron: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Toán 9 – Tập 1 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương V – Đường tròn',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 94,
    curriculumNote: 'Dạng bài ứng dụng thực tế (miếng bánh pizza, tầm quét radar, cần gạt nước).',
    objectives: ['Tính diện tích hình tròn và diện tích hình quạt tròn cung \\(n^\\circ\\).', 'Vận dụng cả hai công thức \\(\\frac{\\pi R^2 n}{360}\\) và \\(\\frac{lR}{2}\\).'],
    prerequisites: ['Độ dài cung và diện tích hình tròn.'],
    definition: 'Hình quạt tròn là phần hình tròn giới hạn bởi một cung tròn và hai bán kính đi qua hai mút của cung đó.',
    formulas: ['Diện tích hình tròn: \\(S = \\pi R^2\\).', 'Diện tích hình quạt tròn cung \\(n^\\circ\\): \\(S_{\\text{quạt}} = \\frac{\\pi R^2 n}{360} = \\frac{l \\cdot R}{2}\\).'],
    formulaExplain: '\\(l\\) là độ dài cung \\(n^\\circ\\), \\(R\\) là bán kính.',
    conditions: 'Đơn vị diện tích là bình phương của đơn vị độ dài (\\(\\text{cm}^2, \\text{m}^2\\)).',
    example: {
      prompt: 'Tính diện tích hình quạt tròn bán kính \\(R = 6\\,\\text{cm}\\), cung \\(60^\\circ\\).',
      solution: 'Bước 1: Thay \\(R = 6\\,\\text{cm}, n = 60^\\circ\\) vào \\(S_{\\text{quạt}} = \\frac{\\pi R^2 n}{360}\\).\nBước 2: \\(S_{\\text{quạt}} = \\frac{36\\pi \\cdot 60}{360} = 6\\pi\\,\\text{cm}^2\\).'
    },
    exercises: [{ prompt: 'Tính diện tích hình quạt tròn \\(R = 4\\,\\text{cm}, n = 90^\\circ\\).', answer: '\\(4\\pi\\,\\text{cm}^2\\).' }],
    method: ['Nếu biết \\(R, n\\) dùng \\(\\frac{\\pi R^2 n}{360}\\); nếu biết \\(l, R\\) dùng \\(\\frac{lR}{2}\\).'],
    commonErrors: ['Quên bình phương \\(R\\).', 'Nhầm công thức diện tích quạt \\(\\frac{\\pi R^2 n}{360}\\) với độ dài cung \\(\\frac{\\pi R n}{180}\\).'],
    examTraps: ['Nhầm mẫu số \\(360\\) thành \\(180\\).'],
    memoryTip: 'Diện tích quạt = \\(\\frac{\\pi R^2 n}{360}\\) (luôn nhớ có \\(R^2\\) và \\(360\\)).',
    selfCheck: {
      question: 'Hình quạt tròn cung \\(90^\\circ\\) chiếm bao nhiêu diện tích hình tròn?',
      options: { A: '\\(\\frac{1}{4}\\)', B: '\\(\\frac{1}{2}\\)', C: '\\(\\frac{1}{3}\\)', D: '\\(\\frac{1}{6}\\)' },
      answer: 'A',
      explanation: '\\(\\frac{90}{360} = \\frac{1}{4}\\).'
    },
    references: ['SGK Toán 9 – Tập 1, Bộ Kết nối tri thức với cuộc sống (GDPT 2018), NXB Giáo dục Việt Nam — Chương V (chưa đối chiếu số trang bản in).'],
    related: ['Độ dài cung', 'Diện tích hình vành khuyên']
  },

  toan_9_hinh_hoc_dien_tich_hinh_vanh_khuyen: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Toán 9 – Tập 1 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương V – Đường tròn',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 94,
    curriculumNote: 'Nội dung mới được nhấn mạnh trong SGK Toán 9 GDPT 2018.',
    objectives: ['Tính chính xác diện tích hình vành khuyên giới hạn bởi hai đường tròn đồng tâm.', 'Vận dụng giải các bài toán thực tế về lối đi vòng tròn, vòng đệm.'],
    prerequisites: ['Diện tích hình tròn.'],
    definition: 'Hình vành khuyên là phần mặt phẳng nằm giữa hai đường tròn đồng tâm có bán kính \\(R\\) và \\(r\\) (với \\(R > r\\)).',
    formulas: ['\\(S_{\\text{vành khuyên}} = \\pi (R^2 - r^2)\\).'],
    formulaExplain: '\\(R\\) là bán kính đường tròn lớn, \\(r\\) là bán kính đường tròn nhỏ (cùng đơn vị).',
    conditions: '\\(R > r > 0\\). Tuyệt đối không viết sai thành \\(\\pi (R - r)^2\\)!',
    example: {
      prompt: 'Tính diện tích hình vành khuyên tạo bởi hai đường tròn đồng tâm có bán kính \\(R = 5\\,\\text{cm}\\) và \\(r = 3\\,\\text{cm}\\).',
      solution: 'Bước 1: Áp dụng \\(S = \\pi(R^2 - r^2)\\) với \\(R = 5\\,\\text{cm}, r = 3\\,\\text{cm}\\).\nBước 2: \\(S = \\pi(25 - 9) = 16\\pi\\,\\text{cm}^2\\).'
    },
    exercises: [{ prompt: 'Tính diện tích hình vành khuyên với \\(R = 10\\,\\text{m}, r = 6\\,\\text{m}\\).', answer: '\\(64\\pi\\,\\text{m}^2\\).' }],
    method: ['Lấy diện tích hình tròn lớn trừ diện tích hình tròn nhỏ: \\(\\pi R^2 - \\pi r^2 = \\pi(R^2 - r^2)\\).'],
    commonErrors: ['Tính nhầm \\((R - r)^2\\) thay vì \\(R^2 - r^2\\).', 'Quên đổi bề rộng vòng tròn thành hiệu hai bán kính \\(R = r + w\\).'],
    examTraps: ['Đề cho bề rộng lối đi quanh bồn hoa là \\(2\\,\\text{m}\\) thì \\(R = r + 2\\).'],
    memoryTip: 'Hiệu hai hình tròn = \\(\\pi(R^2 - r^2)\\).',
    selfCheck: {
      question: 'Công thức diện tích hình vành khuyên (\\(R > r\\)) là:',
      options: { A: '\\(\\pi(R^2 - r^2)\\)', B: '\\(\\pi(R - r)^2\\)', C: '\\(2\\pi(R - r)\\)', D: '\\(\\pi(R^2 + r^2)\\)' },
      answer: 'A',
      explanation: 'Diện tích vành khuyên bằng diện tích hình tròn lớn trừ diện tích hình tròn nhỏ: \\(\\pi R^2 - \\pi r^2 = \\pi(R^2 - r^2)\\).'
    },
    references: ['SGK Toán 9 – Tập 1, Bộ Kết nối tri thức với cuộc sống (GDPT 2018), NXB Giáo dục Việt Nam — Chương V (chưa đối chiếu số trang bản in).'],
    related: ['Diện tích hình quạt tròn', 'Độ dài cung']
  },

  toan_9_hinh_hoc_tu_giac_noi_tiep: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Toán 9 – Tập 2 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương IX – Đường tròn ngoại tiếp và đường tròn nội tiếp',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 96,
    curriculumNote: 'Chuyên đề hình học xuất hiện hầu hết trong mọi đề thi tuyển sinh lớp 10.',
    objectives: ['Vận dụng tính chất tổng hai góc đối bằng \\(180^\\circ\\).', 'Chứng minh tứ giác nội tiếp bằng các dấu hiệu thông dụng.'],
    prerequisites: ['Góc nội tiếp và đường tròn (Toán 9).'],
    definition: 'Một tứ giác có bốn đỉnh cùng nằm trên một đường tròn gọi là tứ giác nội tiếp đường tròn.',
    formulas: [
      'Tính chất: Trong tứ giác nội tiếp \\(ABCD\\), tổng hai góc đối diện bằng \\(180^\\circ\\): \\(\\widehat{A} + \\widehat{C} = \\widehat{B} + \\widehat{D} = 180^\\circ\\).',
      'Dấu hiệu 1 (hay dùng nhất): Tứ giác có tổng hai góc đối bằng \\(180^\\circ\\) (đặc biệt hai góc vuông đối nhau \\(90^\\circ + 90^\\circ\\)).',
      'Dấu hiệu 2: Bốn đỉnh cùng cách đều một điểm \\(O\\).',
      'Dấu hiệu 3 (mở rộng): Hai đỉnh kề nhau cùng nhìn cạnh chứa hai đỉnh còn lại dưới một góc bằng nhau (đặc biệt \\(90^\\circ\\)).'
    ],
    formulaExplain: 'Từ \\(90^\\circ\\), hai điểm nhìn cùng đoạn \\(BC\\) dưới góc vuông luôn cùng thuộc đường tròn đường kính \\(BC\\).',
    conditions: 'Khi dùng dấu hiệu "hai đỉnh nhìn cạnh", hai đỉnh đó phải nằm về CÙNG MỘT PHÍA đối với đường thẳng chứa cạnh.',
    example: {
      prompt: 'Cho tứ giác \\(ABCD\\) nội tiếp đường tròn biết \\(\\widehat{A} = 75^\\circ, \\widehat{B} = 100^\\circ\\). Tính \\(\\widehat{C}\\) và \\(\\widehat{D}\\).',
      solution: 'Vì \\(ABCD\\) nội tiếp nên \\(\\widehat{C} = 180^\\circ - \\widehat{A} = 180^\\circ - 75^\\circ = 105^\\circ\\) và \\(\\widehat{D} = 180^\\circ - \\widehat{B} = 180^\\circ - 100^\\circ = 80^\\circ\\).'
    },
    exercises: [{ prompt: 'Chứng minh tứ giác \\(AECF\\) có \\(\\widehat{AEC} = \\widehat{AFC} = 90^\\circ\\) nội tiếp.', answer: 'Vì \\(\\widehat{AEC} + \\widehat{AFC} = 180^\\circ\\) nên \\(AECF\\) nội tiếp đường tròn đường kính \\(AC\\).' }],
    method: ['Tìm các góc vuông do đường cao/tiếp tuyến tạo ra để dùng dấu hiệu tổng 2 góc đối \\(= 180^\\circ\\) hoặc cùng nhìn một đoạn thẳng dưới góc \\(90^\\circ\\).'],
    commonErrors: ['Ghi nhầm tên thứ tự 4 đỉnh tứ giác nội tiếp (ví dụ \\(ABDC\\) thành \\(ABCD\\)).'],
    examTraps: ['Nhầm tổng hai góc KỀ nhau bằng \\(180^\\circ\\) (đúng phải là hai góc ĐỐI nhau).'],
    memoryTip: 'Thấy hai góc \\(90^\\circ\\) đối nhau hoặc cùng nhìn 1 đoạn → kết luận tứ giác nội tiếp!',
    selfCheck: {
      question: 'Trong tứ giác nội tiếp \\(ABCD\\), biết \\(\\widehat{A} = 65^\\circ\\). Số đo góc \\(\\widehat{C}\\) là:',
      options: { A: '\\(115^\\circ\\)', B: '\\(65^\\circ\\)', C: '\\(25^\\circ\\)', D: '\\(125^\\circ\\)' },
      answer: 'A',
      explanation: '\\(\\widehat{C} = 180^\\circ - 65^\\circ = 115^\\circ\\).'
    },
    references: ['SGK Toán 9 – Tập 2, Bộ Kết nối tri thức với cuộc sống (GDPT 2018), NXB Giáo dục Việt Nam — Chương IX (chưa đối chiếu số trang bản in).'],
    related: ['Góc nội tiếp', 'Đường tròn ngoại tiếp']
  },

  toan_9_hinh_hoc_duong_tron_noi_tiep: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Toán 9 – Tập 2 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương IX – Đường tròn ngoại tiếp và đường tròn nội tiếp',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 93,
    curriculumNote: 'Phân biệt rõ tâm đường tròn nội tiếp (giao 3 đường phân giác) với ngoại tiếp (giao 3 trung trực).',
    objectives: ['Xác định tâm và bán kính đường tròn nội tiếp tam giác.', 'Áp dụng công thức \\(S = p \\cdot r\\) để tính bán kính nội tiếp.'],
    prerequisites: ['Ba đường phân giác của tam giác (Toán 7).', 'Tiếp tuyến (Toán 9).'],
    definition: 'Đường tròn tiếp xúc với cả ba cạnh của một tam giác gọi là đường tròn nội tiếp tam giác. Tâm của nó là giao điểm ba đường phân giác trong.',
    formulas: ['Công thức liên hệ diện tích: \\(S = p \\cdot r\\) với nửa chu vi \\(p = \\frac{a+b+c}{2}\\).', 'Tam giác đều cạnh \\(a\\): \\(r = \\frac{a\\sqrt{3}}{6}\\).'],
    formulaExplain: '\\(r\\) là bán kính đường tròn nội tiếp; \\(a, b, c\\) là ba cạnh tam giác.',
    conditions: 'Mọi tam giác đều có duy nhất một đường tròn nội tiếp nằm bên trong tam giác.',
    example: {
      prompt: 'Tam giác vuông có hai cạnh góc vuông \\(3\\,\\text{cm}, 4\\,\\text{cm}\\) và cạnh huyền \\(5\\,\\text{cm}\\). Tính bán kính đường tròn nội tiếp \\(r\\).',
      solution: 'Diện tích \\(S = \\frac{3 \\cdot 4}{2} = 6\\,\\text{cm}^2\\); nửa chu vi \\(p = \\frac{3+4+5}{2} = 6\\,\\text{cm}\\).\nSuy ra \\(r = \\frac{S}{p} = \\frac{6}{6} = 1\\,\\text{cm}\\).'
    },
    exercises: [{ prompt: 'Tâm đường tròn nội tiếp tam giác là giao điểm ba đường nào?', answer: 'Ba đường phân giác trong.' }],
    method: ['Tính diện tích \\(S\\) và nửa chu vi \\(p\\), rồi suy ra \\(r = \\frac{S}{p}\\).'],
    commonErrors: ['Nhầm tâm nội tiếp với giao ba đường trung trực.', 'Dùng chu vi thay vì nửa chu vi \\(p\\) trong công thức \\(S = p \\cdot r\\).'],
    examTraps: ['Nhầm bán kính nội tiếp \\(r = \\frac{a\\sqrt{3}}{6}\\) với ngoại tiếp \\(R = \\frac{a\\sqrt{3}}{3}\\) ở tam giác đều.'],
    memoryTip: 'Nội tiếp = giao 3 PHÂN GIÁC.',
    selfCheck: {
      question: 'Tâm của đường tròn nội tiếp tam giác là giao điểm của ba đường:',
      options: { A: 'Phân giác trong', B: 'Trung trực', C: 'Trung tuyến', D: 'Đường cao' },
      answer: 'A',
      explanation: 'Giao điểm ba đường phân giác trong cách đều ba cạnh của tam giác nên là tâm đường tròn nội tiếp.'
    },
    references: ['SGK Toán 9 – Tập 2, Bộ Kết nối tri thức với cuộc sống (GDPT 2018), NXB Giáo dục Việt Nam — Chương IX (chưa đối chiếu số trang bản in).'],
    related: ['Đường tròn ngoại tiếp', 'Đa giác đều']
  },

  toan_9_hinh_hoc_duong_tron_ngoai_tiep: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Toán 9 – Tập 2 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương IX – Đường tròn ngoại tiếp và đường tròn nội tiếp',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 94,
    curriculumNote: 'Đặc biệt chú ý trường hợp tam giác vuông: tâm là trung điểm cạnh huyền.',
    objectives: ['Xác định tâm và bán kính đường tròn ngoại tiếp tam giác thường, tam giác vuông và tam giác đều.', 'Nhận biết nhanh tâm ngoại tiếp tam giác vuông là trung điểm cạnh huyền.'],
    prerequisites: ['Ba đường trung trực của tam giác (Toán 7).'],
    definition: 'Đường tròn đi qua cả ba đỉnh của một tam giác gọi là đường tròn ngoại tiếp tam giác. Tâm của nó là giao điểm ba đường trung trực của tam giác.',
    formulas: [
      'Tam giác vuông: tâm là trung điểm cạnh huyền, bán kính \\(R = \\frac{\\text{cạnh huyền}}{2}\\).',
      'Tam giác đều cạnh \\(a\\): \\(R = \\frac{a\\sqrt{3}}{3}\\).',
      'Hình chữ nhật / hình vuông: tâm là giao điểm hai đường chéo, \\(R = \\frac{\\text{đường chéo}}{2}\\).'
    ],
    formulaExplain: '\\(R\\) là khoảng cách từ tâm ngoại tiếp đến mỗi đỉnh của tam giác.',
    conditions: 'Không phải mọi tứ giác đều có đường tròn ngoại tiếp (chỉ tứ giác nội tiếp mới có).',
    example: {
      prompt: 'Tam giác \\(ABC\\) vuông tại \\(A\\) có \\(AB = 6\\,\\text{cm}, AC = 8\\,\\text{cm}\\). Tính bán kính đường tròn ngoại tiếp \\(\\triangle ABC\\).',
      solution: 'Cạnh huyền \\(BC = \\sqrt{6^2 + 8^2} = 10\\,\\text{cm}\\).\nBán kính đường tròn ngoại tiếp là \\(R = \\frac{BC}{2} = \\frac{10}{2} = 5\\,\\text{cm}\\).'
    },
    exercises: [{ prompt: 'Tam giác đều cạnh \\(6\\,\\text{cm}\\) có bán kính ngoại tiếp là bao nhiêu?', answer: '\\(R = \\frac{6\\sqrt{3}}{3} = 2\\sqrt{3}\\,\\text{cm}\\).' }],
    method: ['Nếu là tam giác vuông chỉ cần tính cạnh huyền rồi chia 2.'],
    commonErrors: ['Nhầm tâm ngoại tiếp với trọng tâm tam giác.', 'Quên chia đôi cạnh huyền khi tính bán kính ngoại tiếp tam giác vuông.'],
    examTraps: ['Nhớ công thức \\(R = \\frac{a\\sqrt{3}}{3}\\) cho tam giác đều và \\(R = \\frac{d}{2}\\) cho hình vuông.'],
    memoryTip: 'Ngoại tiếp = giao 3 TRUNG TRỰC; tam giác vuông có \\(R = \\frac{BC}{2}\\).',
    selfCheck: {
      question: 'Bán kính đường tròn ngoại tiếp tam giác vuông có cạnh huyền \\(12\\,\\text{cm}\\) là:',
      options: { A: '\\(6\\,\\text{cm}\\)', B: '\\(12\\,\\text{cm}\\)', C: '\\(24\\,\\text{cm}\\)', D: '\\(3\\,\\text{cm}\\)' },
      answer: 'A',
      explanation: 'Tâm ngoại tiếp tam giác vuông là trung điểm cạnh huyền nên \\(R = \\frac{12}{2} = 6\\,\\text{cm}\\).'
    },
    references: ['SGK Toán 9 – Tập 2, Bộ Kết nối tri thức với cuộc sống (GDPT 2018), NXB Giáo dục Việt Nam — Chương IX (chưa đối chiếu số trang bản in).'],
    related: ['Đường tròn nội tiếp', 'Tứ giác nội tiếp']
  },

  toan_9_hinh_hoc_da_giac_deu: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Toán 9 – Tập 2 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương IX – Đường tròn ngoại tiếp và đường tròn nội tiếp',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 93,
    curriculumNote: 'Kiến thức nhận biết về hình đa giác đều và phép quay bảo toàn.',
    objectives: ['Nhận biết đa giác đều và tính số đo mỗi góc trong, góc quay.', 'Phân biệt đa giác đều với hình chỉ có các cạnh bằng nhau như hình thoi.'],
    prerequisites: ['Đường tròn ngoại tiếp và nội tiếp (Toán 9).'],
    definition: 'Đa giác đều là đa giác có tất cả các cạnh bằng nhau và tất cả các góc bằng nhau (ví dụ: tam giác đều, hình vuông, ngũ giác đều, lục giác đều).',
    formulas: ['Mỗi góc trong của \\(n\\)-giác đều: \\(\\frac{(n - 2) \\cdot 180^\\circ}{n}\\).', 'Góc ở tâm ứng với 1 cạnh: \\(\\frac{360^\\circ}{n}\\).'],
    formulaExplain: '\\(n\\) là số cạnh của đa giác đều (\\(n \\ge 3\\)).',
    conditions: 'Chỉ đều khi thỏa ĐỒNG THỜI bằng nhau tất cả cạnh VÀ tất cả góc (hình thoi có 4 cạnh bằng nhau nhưng chưa chắc là hình vuông!).',
    example: {
      prompt: 'Tính số đo mỗi góc trong của lục giác đều (\\(n = 6\\)).',
      solution: 'Bước 1: Lục giác đều có \\(n = 6\\) cạnh.\nBước 2: Mỗi góc trong bằng \\(\\frac{(6 - 2) \\cdot 180^\\circ}{6} = \\frac{720^\\circ}{6} = 120^\\circ\\).'
    },
    exercises: [{ prompt: 'Mỗi góc trong của ngũ giác đều bằng bao nhiêu?', answer: '\\(\\frac{3 \\cdot 180^\\circ}{5} = 108^\\circ\\).' }],
    method: ['Thay đúng số cạnh \\(n\\) vào công thức góc trong hoặc góc ở tâm.'],
    commonErrors: ['Nhầm hình thoi là đa giác đều.', 'Dùng công thức \\((n - 2) \\cdot 180^\\circ\\) cho 1 góc thay vì chia cho \\(n\\).'],
    examTraps: ['Nhầm tổng các góc trong với số đo mỗi góc trong.'],
    memoryTip: 'Lục giác đều có góc \\(120^\\circ\\), góc tâm \\(60^\\circ\\) (chia thành 6 tam giác đều).',
    selfCheck: {
      question: 'Hình nào sau đây KHÔNG phải là đa giác đều?',
      options: { A: 'Hình thoi không phải hình vuông', B: 'Tam giác đều', C: 'Hình vuông', D: 'Lục giác đều' },
      answer: 'A',
      explanation: 'Hình thoi có 4 cạnh bằng nhau nhưng các góc không bằng nhau nên không phải đa giác đều.'
    },
    references: ['SGK Toán 9 – Tập 2, Bộ Kết nối tri thức với cuộc sống (GDPT 2018), NXB Giáo dục Việt Nam — Chương IX (chưa đối chiếu số trang bản in).'],
    related: ['Đường tròn ngoại tiếp', 'Đường tròn nội tiếp']
  },

  toan_9_hinh_hoc_hinh_tru: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Toán 9 – Tập 2 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương X – Một số hình khối trong thực tiễn',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    curriculumNote: 'Dạng bài hình học không gian thực tế rất hay gặp (lon nước, bể nước hình trụ).',
    objectives: ['Tính diện tích xung quanh, diện tích toàn phần và thể tích hình trụ.', 'Xử lý đúng bài toán thực tế có nắp/không nắp và đổi đơn vị lít – mét khối.'],
    prerequisites: ['Chu vi và diện tích hình tròn.'],
    definition: 'Hình trụ được tạo ra khi quay một hình chữ nhật một vòng xung quanh một cạnh cố định. Hai đáy là hai hình tròn bằng nhau có bán kính \\(R\\), chiều cao là \\(h\\).',
    formulas: [
      'Diện tích xung quanh: \\(S_{xq} = 2\\pi R h\\).',
      'Diện tích toàn phần: \\(S_{tp} = 2\\pi R h + 2\\pi R^2 = 2\\pi R(h + R)\\).',
      'Thể tích: \\(V = \\pi R^2 h\\).'
    ],
    formulaExplain: '\\(R\\) là bán kính đáy, \\(h\\) là chiều cao hình trụ.',
    conditions: '\\(R\\) và \\(h\\) phải cùng đơn vị đo trước khi thay số.',
    example: {
      prompt: 'Tính diện tích xung quanh và thể tích hình trụ có \\(R = 3\\,\\text{cm}, h = 10\\,\\text{cm}\\).',
      solution: '\\(S_{xq} = 2\\pi \\cdot 3 \\cdot 10 = 60\\pi\\,\\text{cm}^2\\).\n\\(V = \\pi \\cdot 3^2 \\cdot 10 = 90\\pi\\,\\text{cm}^3\\).'
    },
    exercises: [{ prompt: 'Hình trụ có đường kính đáy \\(4\\,\\text{cm}\\), cao \\(5\\,\\text{cm}\\). Tính thể tích.', answer: '\\(R = 2\\,\\text{cm} \\Rightarrow V = \\pi \\cdot 2^2 \\cdot 5 = 20\\pi\\,\\text{cm}^3\\).' }],
    method: ['Đổi đơn vị thống nhất, kiểm tra đề cho bán kính hay đường kính, đọc kỹ có nắp hay không nắp.'],
    commonErrors: ['Tính vật không nắp nhưng vẫn cộng \\(2\\pi R^2\\) (đúng chỉ cộng \\(\\pi R^2\\)).', 'Nhầm diện tích xung quanh \\(2\\pi R h\\) với thể tích \\(\\pi R^2 h\\).'],
    examTraps: ['Nhầm \\(1\\,\\text{lít} = 1\\,\\text{dm}^3\\) với \\(1\\,\\text{m}^3\\) (\\(1\\,\\text{m}^3 = 1000\\,\\text{lít}\\)).'],
    memoryTip: 'Trụ: \\(S_{xq} = 2\\pi Rh\\), \\(V = \\pi R^2 h\\).',
    selfCheck: {
      question: 'Thể tích hình trụ có bán kính đáy \\(R\\) và chiều cao \\(h\\) là:',
      options: { A: '\\(\\pi R^2 h\\)', B: '\\(\\frac{1}{3}\\pi R^2 h\\)', C: '\\(2\\pi R h\\)', D: '\\(4\\pi R^2\\)' },
      answer: 'A',
      explanation: 'Thể tích hình trụ bằng diện tích đáy nhân chiều cao: \\(V = \\pi R^2 h\\).'
    },
    references: ['SGK Toán 9 – Tập 2, Bộ Kết nối tri thức với cuộc sống (GDPT 2018), NXB Giáo dục Việt Nam — Chương X (chưa đối chiếu số trang bản in).'],
    related: ['Hình nón', 'Hình cầu']
  },

  toan_9_hinh_hoc_hinh_non: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Toán 9 – Tập 2 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương X – Một số hình khối trong thực tiễn',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    curriculumNote: 'Phân biệt rõ chiều cao \\(h\\) và đường sinh \\(l\\).',
    objectives: ['Tính diện tích xung quanh, diện tích toàn phần và thể tích hình nón.', 'Vận dụng hệ thức Pythagore \\(l^2 = R^2 + h^2\\) để tìm đại lượng còn thiếu.'],
    prerequisites: ['Định lí Pythagore và hình trụ.'],
    definition: 'Hình nón được tạo ra khi quay một tam giác vuông quanh một cạnh góc vuông. Đáy là hình tròn bán kính \\(R\\), chiều cao \\(h\\), đường sinh \\(l\\) thỏa \\(l^2 = R^2 + h^2\\).',
    formulas: [
      'Liên hệ Pythagore: \\(l = \\sqrt{R^2 + h^2}\\).',
      'Diện tích xung quanh: \\(S_{xq} = \\pi R l\\).',
      'Diện tích toàn phần: \\(S_{tp} = \\pi R l + \\pi R^2\\).',
      'Thể tích: \\(V = \\frac{1}{3}\\pi R^2 h\\).'
    ],
    formulaExplain: '\\(l\\) là độ dài đường sinh (cạnh huyền), \\(h\\) là chiều cao vuông góc với đáy.',
    conditions: '\\(S_{xq}\\) dùng đường sinh \\(l\\); thể tích \\(V\\) dùng chiều cao \\(h\\).',
    example: {
      prompt: 'Hình nón có \\(R = 3\\,\\text{cm}, h = 4\\,\\text{cm}\\). Tính \\(S_{xq}\\) và \\(V\\).',
      solution: 'Đường sinh \\(l = \\sqrt{3^2 + 4^2} = 5\\,\\text{cm}\\).\n\\(S_{xq} = \\pi \\cdot 3 \\cdot 5 = 15\\pi\\,\\text{cm}^2\\).\n\\(V = \\frac{1}{3}\\pi \\cdot 3^2 \\cdot 4 = 12\\pi\\,\\text{cm}^3\\).'
    },
    exercises: [{ prompt: 'Tính thể tích hình nón có \\(R = 2\\,\\text{cm}, h = 6\\,\\text{cm}\\).', answer: '\\(V = \\frac{1}{3}\\pi \\cdot 4 \\cdot 6 = 8\\pi\\,\\text{cm}^3\\).' }],
    method: ['Dùng Pythagore tìm \\(l\\) hoặc \\(h\\) còn thiếu trước khi tính \\(S_{xq}, V\\).'],
    commonErrors: ['Quên hệ số \\(\\frac{1}{3}\\) trong công thức thể tích hình nón.', 'Dùng nhầm chiều cao \\(h\\) thay cho đường sinh \\(l\\) khi tính \\(S_{xq}\\).'],
    examTraps: ['Dùng nhầm \\(h\\) thay cho \\(l\\) trong công thức \\(S_{xq} = \\pi R l\\).'],
    memoryTip: 'Nón = \\(\\frac{1}{3}\\) Trụ; \\(S_{xq} = \\pi Rl\\) (dùng \\(l\\), không dùng \\(h\\)).',
    selfCheck: {
      question: 'Một hình nón có bán kính \\(R = 3\\), chiều cao \\(h = 4\\) thì đường sinh \\(l\\) bằng:',
      options: { A: '\\(5\\)', B: '\\(7\\)', C: '\\(1\\)', D: '\\(12\\)' },
      answer: 'A',
      explanation: '\\(l = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5\\).'
    },
    references: ['SGK Toán 9 – Tập 2, Bộ Kết nối tri thức với cuộc sống (GDPT 2018), NXB Giáo dục Việt Nam — Chương X (chưa đối chiếu số trang bản in).'],
    related: ['Hình trụ', 'Hình cầu']
  },

  toan_9_hinh_hoc_hinh_cau: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Toán 9 – Tập 2 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương X – Một số hình khối trong thực tiễn',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 94,
    curriculumNote: 'Công thức gọn nhưng rất dễ nhầm số mũ \\(R^2\\) và \\(R^3\\).',
    objectives: ['Tính diện tích mặt cầu và thể tích hình cầu theo bán kính hoặc đường kính.', 'Phân biệt chính xác mũ 2 cho diện tích mặt cầu và mũ 3 cho thể tích hình cầu.'],
    prerequisites: ['Lũy thừa bậc 2 và bậc 3.'],
    definition: 'Hình cầu tâm \\(O\\) bán kính \\(R\\) được tạo ra khi quay một nửa hình tròn quanh đường kính cố định.',
    formulas: ['Diện tích mặt cầu: \\(S = 4\\pi R^2 = \\pi d^2\\).', 'Thể tích hình cầu: \\(V = \\frac{4}{3}\\pi R^3\\).'],
    formulaExplain: '\\(R\\) là bán kính, \\(d = 2R\\) là đường kính hình cầu.',
    conditions: '\\(R > 0\\). Đơn vị của \\(S\\) là mũ 2 (\\(\\text{cm}^2\\)), của \\(V\\) là mũ 3 (\\(\\text{cm}^3\\)).',
    example: {
      prompt: 'Tính diện tích mặt cầu và thể tích hình cầu có bán kính \\(R = 3\\,\\text{cm}\\).',
      solution: '\\(S = 4\\pi \\cdot 3^2 = 36\\pi\\,\\text{cm}^2\\).\n\\(V = \\frac{4}{3}\\pi \\cdot 3^3 = 36\\pi\\,\\text{cm}^3\\).'
    },
    exercises: [{ prompt: 'Tính diện tích mặt cầu đường kính \\(d = 10\\,\\text{cm}\\).', answer: '\\(S = \\pi \\cdot 10^2 = 100\\pi\\,\\text{cm}^2\\).' }],
    method: ['Nếu đề cho đường kính \\(d\\), luôn tính \\(R = \\frac{d}{2}\\) trước khi thay vào công thức thể tích.'],
    commonErrors: ['Nhầm \\(V = \\frac{4}{3}\\pi R^2\\) hoặc \\(\\frac{3}{4}\\pi R^3\\).', 'Quên chia đôi đường kính để lấy bán kính \\(R\\) trước khi lập phương.'],
    examTraps: ['Bài toán tính thể tích nửa hình cầu quên chia 2.'],
    memoryTip: 'Mặt cầu \\(4\\pi R^2\\); Thể tích \\(\\frac{4}{3}\\pi R^3\\).',
    selfCheck: {
      question: 'Thể tích hình cầu bán kính \\(R\\) được tính bằng công thức:',
      options: { A: '\\(\\frac{4}{3}\\pi R^3\\)', B: '\\(4\\pi R^2\\)', C: '\\(\\frac{1}{3}\\pi R^3\\)', D: '\\(\\pi R^3\\)' },
      answer: 'A',
      explanation: 'Công thức chuẩn của thể tích hình cầu là \\(V = \\frac{4}{3}\\pi R^3\\).'
    },
    references: ['SGK Toán 9 – Tập 2, Bộ Kết nối tri thức với cuộc sống (GDPT 2018), NXB Giáo dục Việt Nam — Chương X (chưa đối chiếu số trang bản in).'],
    related: ['Hình trụ', 'Hình nón']
  },

  toan_9_thong_ke_va_xac_suat_bang_tan_so_ghep_nhom: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Toán 9 – Tập 2 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương VII – Tần số và tần số tương đối',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 94,
    curriculumNote: 'Nội dung mới theo CT GDPT 2018, thường xuất hiện ở câu thống kê thực tế.',
    objectives: ['Đọc và lập bảng tần số, tần số tương đối ghép nhóm.', 'Hiểu ý nghĩa các nửa khoảng \\([a; b)\\).'],
    prerequisites: ['Tần số và biểu đồ cột (Toán 7–8).'],
    definition: 'Bảng tần số ghép nhóm phân chia dữ liệu số thành các nhóm dạng nửa khoảng \\([a_1; a_2), [a_2; a_3), \\dots\\) và ghi lại số giá trị (tần số \\(n_i\\)) thuộc mỗi nhóm.',
    formulas: ['Tổng cỡ mẫu: \\(N = n_1 + n_2 + \\dots + n_k\\).', 'Tần số tương đối của nhóm thứ \\(i\\): \\(f_i = \\frac{n_i}{N} \\cdot 100\\%\\).', 'Tổng tất cả tần số tương đối luôn bằng \\(100\\%\\).'],
    formulaExplain: 'Giá trị bằng đúng đầu mút trái \\(a\\) thuộc nhóm \\([a; b)\\); bằng đúng đầu mút phải \\(b\\) sẽ thuộc nhóm kế tiếp \\([b; c)\\).',
    conditions: 'Không được bỏ sót hay đếm trùng giá trị nằm ở ranh giới giữa hai nhóm liên tiếp.',
    example: {
      prompt: 'Một lớp có 40 học sinh, trong đó 10 học sinh đạt điểm thuộc nhóm \\([8; 10)\\). Tính tần số tương đối của nhóm này.',
      solution: 'Bước 1: Cỡ mẫu \\(N = 40\\), tần số của nhóm \\([8; 10)\\) là \\(n_i = 10\\).\nBước 2: Tần số tương đối \\(f = \\frac{10}{40} \\cdot 100\\% = 25\\%\\).'
    },
    exercises: [{ prompt: 'Nếu \\(N = 50\\) và nhóm có tần số \\(15\\), tần số tương đối bằng bao nhiêu?', answer: '\\(\\frac{15}{50} \\cdot 100\\% = 30\\%\\).' }],
    method: ['Đếm từng nhóm theo đúng quy ước nửa khoảng \\([a; b)\\), kiểm tra tổng \\(\\sum n_i = N\\), rồi tính \\(f_i\\).'],
    commonErrors: ['Đếm nhầm số liệu ở đầu mút \\(b\\) vào nhóm \\([a; b)\\).', 'Quên nhân \\(100\\%\\) khi ghi tần số tương đối dưới dạng phần trăm.'],
    examTraps: ['Cộng các tần số tương đối không bằng \\(100\\%\\) do lỗi tính toán.'],
    memoryTip: 'Ngoặc vuông \\([\\) LẤY, ngoặc tròn \\()\\) KHÔNG lấy.',
    selfCheck: {
      question: 'Giá trị \\(x = 7\\) thuộc nhóm nào sau đây?',
      options: { A: '\\([7; 9)\\)', B: '\\([5; 7)\\)', C: '\\([3; 5)\\)', D: '\\([9; 11)\\)' },
      answer: 'A',
      explanation: 'Nhóm \\([7; 9)\\) chứa các giá trị \\(7 \\le x < 9\\), nên \\(x = 7\\) thuộc nhóm \\([7; 9)\\).'
    },
    references: ['SGK Toán 9 – Tập 2, Bộ Kết nối tri thức với cuộc sống (GDPT 2018), NXB Giáo dục Việt Nam — Chương VII (chưa đối chiếu số trang bản in).'],
    related: ['Không gian mẫu']
  },

  toan_9_thong_ke_va_xac_suat_khong_gian_mau: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Toán 9 – Tập 2 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương VIII – Xác suất của biến cố trong một số mô hình xác suất đơn giản',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    curriculumNote: 'Xuất hiện thường xuyên ở câu hỏi thực tế nhẹ nhàng (gieo xúc xắc, tung đồng xu, rút thẻ).',
    objectives: ['Liệt kê đầy đủ không gian mẫu \\(\\Omega\\) của phép thử.', 'Tính xác suất của biến cố khi các kết quả đồng khả năng.'],
    prerequisites: ['Tỉ số, phần trăm và phép đếm cơ bản.'],
    definition: 'Không gian mẫu \\(\\Omega\\) là tập hợp tất cả các kết quả có thể xảy ra của một phép thử ngẫu nhiên. Nếu các kết quả đồng khả năng, xác suất của biến cố \\(A\\) là tỉ số giữa số kết quả thuận lợi cho \\(A\\) và số phần tử \\(n(\\Omega)\\).',
    formulas: ['\\(P(A) = \\frac{n(A)}{n(\\Omega)}\\).', 'Luôn có \\(0 \\le P(A) \\le 1\\).'],
    formulaExplain: '\\(n(\\Omega)\\) là tổng số kết quả có thể xảy ra; \\(n(A)\\) là số kết quả thuận lợi cho biến cố \\(A\\).',
    conditions: 'Chỉ dùng công thức \\(P(A) = \\frac{n(A)}{n(\\Omega)}\\) khi các kết quả trong không gian mẫu là **đồng khả năng**.',
    example: {
      prompt: 'Gieo một con xúc xắc cân đối đồng chất một lần. Tính xác suất biến cố \\(A\\): "Số chấm xuất hiện lớn hơn 4".',
      solution: 'Không gian mẫu: \\(\\Omega = \\{1; 2; 3; 4; 5; 6\\} \\Rightarrow n(\\Omega) = 6\\).\nCác kết quả thuận lợi cho \\(A\\): \\(\\{5; 6\\} \\Rightarrow n(A) = 2\\).\nXác suất: \\(P(A) = \\frac{2}{6} = \\frac{1}{3}\\).'
    },
    exercises: [{ prompt: 'Tung đồng xu cân đối 2 lần. Có bao nhiêu phần tử trong không gian mẫu?', answer: '\\(4\\) kết quả: \\((S;S), (S;N), (N;S), (N;N)\\).' }],
    method: ['Liệt kê có hệ thống (hoặc vẽ sơ đồ cây / lập bảng) để không sót hoặc trùng phần tử trong \\(\\Omega\\).'],
    commonErrors: ['Khi gieo 2 đồng xu lại đếm thiếu thành 3 kết quả (nhầm \\((S;N)\\) và \\((N;S)\\) là một).'],
    examTraps: ['Nhầm "lớn hơn 4" với "từ 4 trở lên".'],
    memoryTip: 'Phân biệt thứ tự: gieo 2 lần thì \\((1; 2) \\ne (2; 1)\\)!',
    selfCheck: {
      question: 'Gieo một xúc xắc cân đối 2 lần liên tiếp. Số phần tử của không gian mẫu là:',
      options: { A: '\\(36\\)', B: '\\(12\\)', C: '\\(18\\)', D: '\\(6\\)' },
      answer: 'A',
      explanation: 'Mỗi lần có 6 kết quả, nên 2 lần có \\(6 \\cdot 6 = 36\\) kết quả có thể xảy ra.'
    },
    references: ['SGK Toán 9 – Tập 2, Bộ Kết nối tri thức với cuộc sống (GDPT 2018), NXB Giáo dục Việt Nam — Chương VIII (chưa đối chiếu số trang bản in).'],
    related: ['Bảng tần số ghép nhóm']
  }
});
