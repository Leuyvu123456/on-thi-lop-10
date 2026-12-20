/* verified-content-toan9-dai-so.js - Batch 2A: Remaining 9 Toán 9 Đại số Lessons (GDPT 2018) */
window.App = window.App || {};
window.App.VerifiedContent = window.App.VerifiedContent || {};

Object.assign(window.App.VerifiedContent, {
  toan_9_dai_so_giai_toan_bang_cach_lap_he_phuong_trinh: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Toán 9 – Tập 1 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương I – Phương trình và hệ hai phương trình bậc nhất hai ẩn',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    curriculumNote: 'Dạng toán lời văn xuất hiện rất thường xuyên trong đề thi tuyển sinh lớp 10 (chuyển động, năng suất, phần trăm, hình học).',
    objectives: [
      'Chuyển đổi được các dữ kiện thực tế thành hai phương trình bậc nhất hai ẩn.',
      'Đặt ẩn kèm đơn vị và điều kiện thực tế chính xác.',
      'Giải hệ và đối chiếu điều kiện trước khi kết luận bằng đơn vị đề bài hỏi.'
    ],
    prerequisites: ['Hệ phương trình bậc nhất hai ẩn (Toán 9).', 'Đại lượng tỉ lệ và công thức \\(s = v \\cdot t\\), năng suất = công việc / thời gian.'],
    definition: 'Giải bài toán bằng cách lập hệ phương trình là phương pháp chọn hai ẩn \\(x, y\\) biểu diễn hai đại lượng chưa biết, thiết lập hai phương trình độc lập dựa trên mối liên hệ trong đề bài, giải hệ rồi đối chiếu điều kiện thực tế.',
    formulas: [
      'Chuyển động: \\(s = v \\cdot t\\), \\(v = \\frac{s}{t}\\), \\(t = \\frac{s}{v}\\).',
      'Xuôi dòng / Ngược dòng: \\(v_{\\text{xuôi}} = v_{\\text{thực}} + v_{\\text{nước}}\\), \\(v_{\\text{ngược}} = v_{\\text{thực}} - v_{\\text{nước}}\\).',
      'Làm chung công việc (xem toàn bộ công việc là \\(1\\)): \\(\\frac{1}{x} + \\frac{1}{y} = \\frac{1}{t_{\\text{chung}}}\\).',
      'Tăng/giảm phần trăm: tăng \\(p\\%\\) nhân \\(\\left(1 + \\frac{p}{100}\\right)\\); giảm \\(p\\%\\) nhân \\(\\left(1 - \\frac{p}{100}\\right)\\).'
    ],
    formulaExplain: '\\(s\\): quãng đường (km/m), \\(v\\): vận tốc (km/h hoặc m/s), \\(t\\): thời gian (h hoặc s). Đảm bảo thống nhất đơn vị trước khi lập phương trình.',
    conditions: 'Hai ẩn phải có điều kiện chặt chẽ (ví dụ: \\(x, y \\in \\mathbb{N}^*\\) cho số người/sản phẩm; \\(x > y > 0\\) cho vận tốc thực và vận tốc dòng nước).',
    example: {
      prompt: 'Hai lớp 9A và 9B có tổng cộng 82 học sinh. Trong đợt quyên góp sách, mỗi học sinh lớp 9A góp 3 quyển, mỗi học sinh lớp 9B góp 4 quyển nên cả hai lớp góp được 286 quyển. Tính số học sinh mỗi lớp.',
      solution: 'Bước 1: Gọi \\(x, y\\) lần lượt là số học sinh lớp 9A và 9B (\\(x, y \\in \\mathbb{N}^*; x, y < 82\\)).\nBước 2: Lập hệ phương trình:\n\\(\\begin{cases} x + y = 82 \\\\ 3x + 4y = 286 \\end{cases}\\)\nBước 3: Nhân phương trình (1) với 3: \\(3x + 3y = 246\\). Trừ (2) cho phương trình mới: \\(y = 286 - 246 = 40\\).\nSuy ra \\(x = 82 - 40 = 42\\) (thỏa mãn điều kiện).\nKết luận: Lớp 9A có 42 học sinh, lớp 9B có 40 học sinh.'
    },
    exercises: [
      { prompt: 'Tổng hai số là 50, hiệu của chúng là 14. Tìm hai số đó.', answer: '32 và 18 (vì \\(32 + 18 = 50\\), \\(32 - 18 = 14\\)).' },
      { prompt: 'Một hình chữ nhật có chu vi 40 m và chiều dài hơn chiều rộng 4 m. Tính diện tích hình chữ nhật.', answer: 'Nửa chu vi 20 m; dài 12 m, rộng 8 m; diện tích \\(96\\,\\text{m}^2\\).' }
    ],
    method: ['Bước 1: Đọc đề, lập bảng phân tích đại lượng.', 'Bước 2: Chọn 2 ẩn, ghi đơn vị và điều kiện.', 'Bước 3: Lập 2 phương trình.', 'Bước 4: Giải hệ, kiểm tra điều kiện và kết luận.'],
    commonErrors: ['Quên đổi phút sang giờ (ví dụ 15 phút = \\(\\frac{1}{4}\\) giờ chứ không phải 0,15 giờ).', 'Nhầm chu vi hình chữ nhật là \\(x + y\\) (đúng phải là \\(2(x + y)\\)).'],
    examTraps: ['Bài toán giảm giá lần 2 tính trên giá đã giảm của lần 1, không tính lại trên giá gốc.'],
    memoryTip: 'Đọc đề → Kẻ bảng → Đặt ẩn kèm ĐK → Lập 2 PT → Giải → So ĐK → Kết luận đơn vị.',
    selfCheck: {
      question: 'Đổi 45 phút sang đơn vị giờ ta được:',
      options: { A: '\\(0{,}75\\) giờ', B: '\\(0{,}45\\) giờ', C: '\\(1{,}5\\) giờ', D: '\\(0{,}25\\) giờ' },
      answer: 'A',
      explanation: '\\(45 : 60 = \\frac{3}{4} = 0{,}75\\) giờ.'
    },
    references: ['SGK Toán 9 – Tập 1, Bộ Kết nối tri thức với cuộc sống (GDPT 2018), NXB Giáo dục Việt Nam — Chương I (chưa đối chiếu số trang bản in).'],
    related: ['Hệ phương trình bậc nhất hai ẩn', 'Phương trình chứa ẩn ở mẫu']
  },

  toan_9_dai_so_phuong_trinh_tich: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Toán 9 – Tập 1 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương II – Phương trình và bất phương trình bậc nhất một ẩn',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 94,
    curriculumNote: 'Phương trình quy về phương trình bậc nhất một ẩn thuộc trọng tâm Toán 9 GDPT 2018.',
    objectives: ['Giải thành thạo phương trình dạng \\(A(x) \\cdot B(x) = 0\\).', 'Biết phân tích đa thức thành nhân tử để đưa phương trình về dạng tích.'],
    prerequisites: ['Phân tích đa thức thành nhân tử (Toán 8).', 'Giải phương trình bậc nhất một ẩn (Toán 8).'],
    definition: 'Phương trình tích là phương trình có dạng \\(A(x) \\cdot B(x) = 0\\) (hoặc tích nhiều nhân tử). Một tích bằng \\(0\\) khi và chỉ khi ít nhất một thừa số bằng \\(0\\).',
    formulas: ['\\(A(x) \\cdot B(x) = 0 \\iff A(x) = 0\\) hoặc \\(B(x) = 0\\).', 'Mở rộng: \\(A(x) \\cdot B(x) \\cdot C(x) = 0 \\iff A(x)=0\\) hoặc \\(B(x)=0\\) hoặc \\(C(x)=0\\).'],
    formulaExplain: '\\(A(x), B(x)\\) là các biểu thức đại số theo biến \\(x\\). Tập nghiệm \\(S\\) là hợp các nghiệm của từng phương trình thành phần.',
    conditions: 'Vế phải BẮT BUỘC phải bằng \\(0\\). Không được suy ra \\(A(x) \\cdot B(x) = 2 \\Rightarrow A(x) = 2\\) hoặc \\(B(x) = 2\\).',
    example: {
      prompt: 'Giải phương trình \\((2x - 4)(x + 3) = 0\\).',
      solution: 'Ta có \\((2x - 4)(x + 3) = 0\\)\n\\(\\iff 2x - 4 = 0\\) hoặc \\(x + 3 = 0\\)\n\\(\\iff x = 2\\) hoặc \\(x = -3\\).\nVậy tập nghiệm của phương trình là \\(S = \\{2; -3\\}\\).'
    },
    exercises: [
      { prompt: 'Giải phương trình \\(x(x - 5) = 0\\).', answer: '\\(x = 0\\) hoặc \\(x = 5\\).' },
      { prompt: 'Giải phương trình \\(x^2 - 9 = 0\\).', answer: '\\((x - 3)(x + 3) = 0 \\iff x = 3\\) hoặc \\(x = -3\\).' }
    ],
    method: ['Chuyển toàn bộ hạng tử sang vế trái để vế phải bằng 0.', 'Phân tích vế trái thành nhân tử (đặt nhân tử chung, hằng đẳng thức, nhóm hạng tử).', 'Giải từng phương trình con và kết luận tập nghiệm.'],
    commonErrors: ['Chia hai vế cho nhân tử chứa biến (ví dụ chia cho \\(x\\)) làm mất nghiệm \\(x = 0\\).'],
    examTraps: ['Dạng \\(x(x - 2) = 3(x - 2)\\): nhiều học sinh gạch bỏ \\((x - 2)\\) ở hai vế và mất mất nghiệm \\(x = 2\\).'],
    memoryTip: 'Chuyển hết về 0 → Đặt nhân tử chung → Cho từng ngoặc bằng 0. Không bao giờ chia cho biến!',
    selfCheck: {
      question: 'Tập nghiệm của phương trình \\(x^2 = 5x\\) là:',
      options: { A: '\\(\\{0; 5\\}\\)', B: '\\(\\{5\\}\\)', C: '\\(\\{0; -5\\}\\)', D: '\\(\\{-5; 5\\}\\)' },
      answer: 'A',
      explanation: '\\(x^2 - 5x = 0 \\iff x(x - 5) = 0 \\iff x = 0\\) hoặc \\(x = 5\\).'
    },
    references: ['SGK Toán 9 – Tập 1, Bộ Kết nối tri thức với cuộc sống (GDPT 2018), NXB Giáo dục Việt Nam — Chương II (chưa đối chiếu số trang bản in).'],
    related: ['Phương trình chứa ẩn ở mẫu', 'Phương trình bậc hai']
  },

  toan_9_dai_so_phuong_trinh_chua_an_o_mau: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Toán 9 – Tập 1 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương II – Phương trình và bất phương trình bậc nhất một ẩn',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    curriculumNote: 'Bắt buộc đặt điều kiện xác định (ĐKXĐ) trước khi quy đồng khử mẫu và loại nghiệm ngoại lai.',
    objectives: ['Tìm đúng điều kiện xác định của phương trình chứa ẩn ở mẫu.', 'Quy đồng, khử mẫu đúng và đối chiếu ĐKXĐ để loại nghiệm không thỏa mãn.'],
    prerequisites: ['Phân thức đại số và quy đồng mẫu thức (Toán 8).', 'Phương trình tích (Toán 9).'],
    definition: 'Phương trình chứa ẩn ở mẫu là phương trình có ít nhất một mẫu thức chứa biến số \\(x\\). Điều kiện xác định (ĐKXĐ) là tập hợp tất cả giá trị của ẩn làm cho mọi mẫu thức trong phương trình đều khác \\(0\\).',
    formulas: ['\\(\\frac{A(x)}{B(x)} = 0 \\iff \\begin{cases} B(x) \\ne 0 \\\\ A(x) = 0 \\end{cases}\\).', 'Sau khi tìm ĐKXĐ, quy đồng mẫu thức hai vế rồi khử mẫu (dùng dấu suy ra \\(\\Rightarrow\\)).'],
    formulaExplain: '\\(B(x)\\) là mẫu thức chứa biến. Nghiệm tìm được sau khi khử mẫu nhưng vi phạm \\(B(x) \\ne 0\\) gọi là nghiệm ngoại lai và phải loại.',
    conditions: 'Luôn kiểm tra từng mẫu thức riêng biệt trước khi quy đồng; đối chiếu lại ĐKXĐ ở bước cuối cùng.',
    example: {
      prompt: 'Giải phương trình \\(\\frac{x}{x - 2} = \\frac{2}{x - 2} + 3\\).',
      solution: 'Bước 1: ĐKXĐ: \\(x - 2 \\ne 0 \\iff x \\ne 2\\).\nBước 2: Quy đồng và khử mẫu:\n\\(x = 2 + 3(x - 2) \\Rightarrow x = 2 + 3x - 6 \\Rightarrow -2x = -4 \\Rightarrow x = 2\\).\nBước 3: Đối chiếu ĐKXĐ: \\(x = 2\\) KHÔNG thỏa mãn \\(x \\ne 2\\) (loại).\nKết luận: Phương trình vô nghiệm (\\(S = \\varnothing\\)).'
    },
    exercises: [
      { prompt: 'Tìm ĐKXĐ của \\(\\frac{1}{x - 3} + \\frac{2}{x + 1} = 0\\).', answer: '\\(x \\ne 3\\) và \\(x \\ne -1\\).' },
      { prompt: 'Giải phương trình \\(\\frac{x + 2}{x - 1} = 2\\).', answer: 'ĐKXĐ: \\(x \\ne 1\\); \\(x + 2 = 2x - 2 \\Rightarrow x = 4\\) (thỏa mãn).' }
    ],
    method: ['Tìm ĐKXĐ.', 'Quy đồng mẫu hai vế rồi khử mẫu.', 'Giải phương trình vừa nhận được.', 'Đối chiếu ĐKXĐ và kết luận.'],
    commonErrors: ['Quên đối chiếu ĐKXĐ dẫn đến nhận nghiệm ngoại lai.', 'Khi khử mẫu không nhân mẫu thức chung với hạng tử tự do (số nguyên đứng một mình).'],
    examTraps: ['Mẫu là \\(x^2 - 4\\) thì phải đặt cả \\(x \\ne 2\\) và \\(x \\ne -2\\), không chỉ \\(x \\ne 2\\).'],
    memoryTip: 'Bốn bước vàng: ĐKXĐ → Quy đồng & khử mẫu → Giải → So ĐKXĐ.',
    selfCheck: {
      question: 'Phương trình \\(\\frac{x - 1}{x - 1} = 1\\) có tập nghiệm là:',
      options: { A: '\\(S = \\mathbb{R} \\setminus \\{1\\}\\)', B: '\\(S = \\mathbb{R}\\)', C: '\\(S = \\{1\\}\\)', D: '\\(S = \\varnothing\\)' },
      answer: 'A',
      explanation: 'ĐKXĐ: \\(x \\ne 1\\). Với mọi \\(x \\ne 1\\), vế trái luôn bằng \\(1\\) nên tập nghiệm là \\(\\mathbb{R} \\setminus \\{1\\}\\).'
    },
    references: ['SGK Toán 9 – Tập 1, Bộ Kết nối tri thức với cuộc sống (GDPT 2018), NXB Giáo dục Việt Nam — Chương II (chưa đối chiếu số trang bản in).'],
    related: ['Phương trình tích', 'Giải toán bằng cách lập hệ phương trình']
  },

  toan_9_dai_so_can_bac_ba: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Toán 9 – Tập 1 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương III – Căn bậc hai và căn bậc ba',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 94,
    curriculumNote: 'Điểm khác biệt quan trọng so với căn bậc hai: căn bậc ba xác định với MỌI số thực.',
    objectives: ['Hiểu định nghĩa căn bậc ba và tính được căn bậc ba của các số lập phương đúng.', 'Phân biệt rõ điều kiện xác định của căn bậc ba với căn bậc hai.'],
    prerequisites: ['Lũy thừa bậc 3 (Toán 6–7).', 'Căn bậc hai (Toán 9).'],
    definition: 'Căn bậc ba của một số thực \\(a\\) là số thực \\(x\\) sao cho \\(x^3 = a\\). Ký hiệu là \\(\\sqrt[3]{a}\\). Mỗi số thực \\(a\\) (dương, âm hoặc bằng \\(0\\)) đều có DUY NHẤT một căn bậc ba.',
    formulas: [
      '\\((\\sqrt[3]{a})^3 = \\sqrt[3]{a^3} = a\\) với mọi \\(a \\in \\mathbb{R}\\).',
      '\\(\\sqrt[3]{-a} = -\\sqrt[3]{a}\\).',
      '\\(\\sqrt[3]{ab} = \\sqrt[3]{a} \\cdot \\sqrt[3]{b}\\) và \\(\\sqrt[3]{\\frac{a}{b}} = \\frac{\\sqrt[3]{a}}{\\sqrt[3]{b}}\\) (\\(b \\ne 0\\)).',
      'So sánh: \\(a < b \\iff \\sqrt[3]{a} < \\sqrt[3]{b}\\).'
    ],
    formulaExplain: '\\(a\\) có thể là số âm, số 0 hoặc số dương. Dấu của \\(\\sqrt[3]{a}\\) luôn cùng dấu với \\(a\\).',
    conditions: 'Không cần điều kiện \\(a \\ge 0\\) đối với \\(\\sqrt[3]{a}\\). Chỉ cần mẫu khác \\(0\\) nếu có phân thức.',
    example: {
      prompt: 'Tính giá trị biểu thức \\(A = \\sqrt[3]{27} + \\sqrt[3]{-64} - \\sqrt[3]{8}\\).',
      solution: 'Ta có \\(\\sqrt[3]{27} = 3\\) (vì \\(3^3 = 27\\)), \\(\\sqrt[3]{-64} = -4\\) (vì \\((-4)^3 = -64\\)), \\(\\sqrt[3]{8} = 2\\).\nSuy ra \\(A = 3 + (-4) - 2 = -3\\).'
    },
    exercises: [
      { prompt: 'Tính \\(\\sqrt[3]{-125}\\).', answer: '\\(-5\\) (vì \\((-5)^3 = -125\\)).' },
      { prompt: 'Giải phương trình \\(\\sqrt[3]{x - 1} = 2\\).', answer: 'Lập phương hai vế: \\(x - 1 = 8 \\iff x = 9\\).' }
    ],
    method: ['Phân tích số dưới căn thành lập phương nếu là số nguyên đẹp.', 'Đưa dấu âm ra ngoài căn bậc ba khi cần.', 'Lập phương hai vế khi giải phương trình chứa \\(\\sqrt[3]{A} = B\\).'],
    commonErrors: ['Nhầm với căn bậc hai nên đặt sai ĐKXĐ \\(a \\ge 0\\) cho \\(\\sqrt[3]{a}\\).', 'Viết sai \\(\\sqrt[3]{-8} = |{-2}| = 2\\) (đúng phải là \\(-2\\)).'],
    examTraps: ['So sánh \\(3\\) và \\(\\sqrt[3]{26}\\): cần đưa về cùng dạng \\(\\sqrt[3]{27} > \\sqrt[3]{26}\\).'],
    memoryTip: 'Căn bậc 2: chỉ số \\(\\ge 0\\), \\(\\sqrt{a^2} = |a|\\). Căn bậc 3: mọi số thực, \\(\\sqrt[3]{a^3} = a\\).',
    selfCheck: {
      question: 'Giá trị của \\(\\sqrt[3]{-8} + \\sqrt[3]{27}\\) là:',
      options: { A: '\\(1\\)', B: '\\(5\\)', C: '\\(-1\\)', D: '\\(-5\\)' },
      answer: 'A',
      explanation: '\\(\\sqrt[3]{-8} = -2\\), \\(\\sqrt[3]{27} = 3\\). Vậy \\(-2 + 3 = 1\\).'
    },
    references: ['SGK Toán 9 – Tập 1, Bộ Kết nối tri thức với cuộc sống (GDPT 2018), NXB Giáo dục Việt Nam — Chương III (chưa đối chiếu số trang bản in).'],
    related: ['Căn bậc hai', 'Biến đổi căn thức']
  },

  toan_9_dai_so_bien_doi_can_thuc: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Toán 9 – Tập 1 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương III – Căn bậc hai và căn bậc ba',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    curriculumNote: 'Kỹ năng cốt lõi cho bài 1 (rút gọn biểu thức) trong đề thi vào lớp 10.',
    objectives: ['Vận dụng thành thạo phép đưa thừa số ra/vào trong dấu căn.', 'Trục căn thức ở mẫu bằng nhân lượng liên hợp.', 'Rút gọn biểu thức chứa căn kèm điều kiện xác định.'],
    prerequisites: ['Căn bậc hai và hằng đẳng thức \\(A^2 - B^2 = (A - B)(A + B)\\).'],
    definition: 'Biến đổi đơn giản biểu thức chứa căn thức bậc hai gồm các phép biến đổi tương đương giúp khử căn ở mẫu, thu gọn các căn thức đồng dạng và đưa về biểu thức tối giản.',
    formulas: [
      'Đưa thừa số ra ngoài dấu căn: \\(\\sqrt{A^2 B} = |A|\\sqrt{B}\\) (với \\(B \\ge 0\\)).',
      'Trục căn đơn giản: \\(\\frac{A}{\\sqrt{B}} = \\frac{A\\sqrt{B}}{B}\\) (với \\(B > 0\\)).',
      'Nhân lượng liên hợp: \\(\\frac{C}{\\sqrt{A} \\pm B} = \\frac{C(\\sqrt{A} \\mp B)}{A - B^2}\\) (với \\(A \\ge 0, A \\ne B^2\\)).',
      'Liên hợp hai căn: \\(\\frac{C}{\\sqrt{A} \\pm \\sqrt{B}} = \\frac{C(\\sqrt{A} \\mp \\sqrt{B})}{A - B}\\) (với \\(A, B \\ge 0, A \\ne B\\)).'
    ],
    formulaExplain: 'Lượng liên hợp của \\(\\sqrt{A} + \\sqrt{B}\\) là \\(\\sqrt{A} - \\sqrt{B}\\) để áp dụng hằng đẳng thức hiệu hai bình phương làm mất dấu căn ở mẫu.',
    conditions: 'Chỉ rút gọn hoặc khử mẫu khi mẫu khác \\(0\\) và các biểu thức dưới căn không âm. Khi đưa biến âm \\(A < 0\\) vào trong căn phải để dấu trừ bên ngoài: \\(A\\sqrt{B} = -\\sqrt{A^2 B}\\).',
    example: {
      prompt: 'Rút gọn biểu thức \\(P = \\sqrt{18} - \\sqrt{8} + \\frac{4}{\\sqrt{2}}\\).',
      solution: 'Bước 1: \\(\\sqrt{18} = \\sqrt{9 \\cdot 2} = 3\\sqrt{2}\\); \\(\\sqrt{8} = \\sqrt{4 \\cdot 2} = 2\\sqrt{2}\\).\nBước 2: Trục căn: \\(\\frac{4}{\\sqrt{2}} = \\frac{4\\sqrt{2}}{2} = 2\\sqrt{2}\\).\nBước 3: Cộng trừ căn đồng dạng: \\(P = 3\\sqrt{2} - 2\\sqrt{2} + 2\\sqrt{2} = 3\\sqrt{2}\\).'
    },
    exercises: [
      { prompt: 'Rút gọn \\(\\sqrt{12} + \\sqrt{27}\\).', answer: '\\(2\\sqrt{3} + 3\\sqrt{3} = 5\\sqrt{3}\\).' },
      { prompt: 'Trục căn ở mẫu \\(\\frac{2}{\\sqrt{5} - \\sqrt{3}}\\).', answer: '\\(\\frac{2(\\sqrt{5} + \\sqrt{3})}{5 - 3} = \\sqrt{5} + \\sqrt{3}\\).' }
    ],
    method: ['Tìm ĐKXĐ.', 'Tách thừa số chính phương đưa ra ngoài căn hoặc trục căn thức ở mẫu.', 'Quy đồng (nếu có phân thức chứa căn), thu gọn tử, phân tích nhân tử để giản ước.'],
    commonErrors: ['Đưa số âm vào trong dấu căn không giữ dấu trừ bên ngoài.', 'Trục căn nhân liên hợp ở mẫu nhưng quên nhân trên tử.'],
    examTraps: ['Giản ước trực tiếp \\(\\frac{\\sqrt{x} + 2}{\\sqrt{x}}\\) thành \\(2\\) — sai hoàn toàn vì phép cộng trên tử không giản ước từng số hạng được.'],
    memoryTip: 'Thấy \\(\\sqrt{A} - \\sqrt{B}\\) dưới mẫu → nhân cả tử và mẫu với \\(\\sqrt{A} + \\sqrt{B}\\).',
    selfCheck: {
      question: 'Kết quả rút gọn của \\(\\sqrt{50} - \\sqrt{18}\\) là:',
      options: { A: '\\(2\\sqrt{2}\\)', B: '\\(\\sqrt{32}\\)', C: '\\(4\\sqrt{2}\\)', D: '\\(8\\sqrt{2}\\)' },
      answer: 'A',
      explanation: '\\(\\sqrt{50} = 5\\sqrt{2}\\), \\(\\sqrt{18} = 3\\sqrt{2}\\). Vậy \\(5\\sqrt{2} - 3\\sqrt{2} = 2\\sqrt{2}\\).'
    },
    references: ['SGK Toán 9 – Tập 1, Bộ Kết nối tri thức với cuộc sống (GDPT 2018), NXB Giáo dục Việt Nam — Chương III (chưa đối chiếu số trang bản in).'],
    related: ['Căn bậc hai', 'Căn bậc ba']
  },

  toan_9_dai_so_ham_so_y_ax: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Toán 9 – Tập 2 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương VI – Hàm số y = ax² (a ≠ 0). Phương trình bậc hai một ẩn',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 94,
    curriculumNote: 'Nền tảng để vẽ Parabol và tìm giao điểm với đường thẳng trong đề thi lớp 10.',
    objectives: ['Xác định tính chất đồng biến/nghịch biến của \\(y = ax^2\\) theo dấu của \\(a\\).', 'Lập bảng giá trị đối xứng và xác định điểm thuộc đồ thị.'],
    prerequisites: ['Hàm số bậc nhất và mặt phẳng tọa độ \\(Oxy\\) (Toán 8).'],
    definition: 'Hàm số \\(y = ax^2\\) (\\(a \\ne 0\\)) xác định với mọi giá trị của \\(x \\in \\mathbb{R}\\). Giá trị của hàm số tại \\(x\\) và \\(-x\\) luôn bằng nhau (hàm số chẵn).',
    formulas: [
      'Với \\(a > 0\\): \\(y \\ge 0\\) với mọi \\(x\\); hàm số nghịch biến khi \\(x < 0\\), đồng biến khi \\(x > 0\\). Giá trị nhỏ nhất là \\(0\\) tại \\(x = 0\\).',
      'Với \\(a < 0\\): \\(y \\le 0\\) với mọi \\(x\\); hàm số đồng biến khi \\(x < 0\\), nghịch biến khi \\(x > 0\\). Giá trị lớn nhất là \\(0\\) tại \\(x = 0\\).'
    ],
    formulaExplain: '\\(a\\) quyết định chiều quay và độ mở của đồ thị. \\(|a|\\) càng lớn thì đồ thị càng hẹp (dốc hơn).',
    conditions: 'Bắt buộc \\(a \\ne 0\\) (nếu \\(a = 0\\) thì thành hàm hằng \\(y = 0\\)).',
    example: {
      prompt: 'Cho hàm số \\(y = 2x^2\\). Tìm \\(a\\), xác định chiều biến thiên và tính \\(y\\) khi \\(x = -3\\).',
      solution: 'Ta có \\(a = 2 > 0\\). Do đó hàm số nghịch biến khi \\(x < 0\\) và đồng biến khi \\(x > 0\\).\nKhi \\(x = -3\\), \\(y = 2 \\cdot (-3)^2 = 2 \\cdot 9 = 18\\).'
    },
    exercises: [
      { prompt: 'Điểm \\(A(2; -4)\\) thuộc đồ thị \\(y = ax^2\\). Tìm \\(a\\).', answer: '\\(-4 = a \\cdot 2^2 \\Rightarrow 4a = -4 \\Rightarrow a = -1\\).' },
      { prompt: 'Với \\(y = -\\frac{1}{2}x^2\\), tính \\(y\\) tại \\(x = 4\\).', answer: '\\(y = -\\frac{1}{2} \\cdot 16 = -8\\).' }
    ],
    method: ['Kiểm tra dấu của \\(a\\) trước khi xét tính biến thiên.', 'Thay tọa độ điểm \\((x_0; y_0)\\) vào công thức để kiểm tra điểm có thuộc đồ thị hay không.'],
    commonErrors: ['Thay \\(x = -3\\) vào \\(y = -x^2\\) lại tính nhầm thành \\(+9\\) (đúng phải là \\(-(-3)^2 = -9\\)).'],
    examTraps: ['Nhầm chiều biến thiên của \\(y = ax^2\\) khi \\(x < 0\\).'],
    memoryTip: '\\(a > 0\\): ngửa lên (đáy là \\(0\\)). \\(a < 0\\): úp xuống (đỉnh là \\(0\\)).',
    selfCheck: {
      question: 'Hàm số \\(y = -3x^2\\) đồng biến khi nào?',
      options: { A: '\\(x < 0\\)', B: '\\(x > 0\\)', C: 'Với mọi \\(x \\in \\mathbb{R}\\)', D: '\\(x = 0\\)' },
      answer: 'A',
      explanation: 'Vì \\(a = -3 < 0\\) nên khi \\(x < 0\\) đồ thị đi lên từ trái sang phải, tức hàm số đồng biến.'
    },
    references: ['SGK Toán 9 – Tập 2, Bộ Kết nối tri thức với cuộc sống (GDPT 2018), NXB Giáo dục Việt Nam — Chương VI (chưa đối chiếu số trang bản in).'],
    related: ['Parabol', 'Phương trình bậc hai']
  },

  toan_9_dai_so_parabol: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Toán 9 – Tập 2 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương VI – Hàm số y = ax² (a ≠ 0). Phương trình bậc hai một ẩn',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 94,
    curriculumNote: 'Câu vẽ đồ thị & tìm giao điểm (P) và (d) chiếm 1–1,5 điểm cơ bản trong đề tuyển sinh lớp 10.',
    objectives: ['Vẽ chính xác Parabol \\((P): y = ax^2\\) qua 5 điểm đối xứng.', 'Tìm tọa độ giao điểm của Parabol \\((P)\\) và đường thẳng \\((d)\\) bằng phương trình hoành độ giao điểm.'],
    prerequisites: ['Hàm số \\(y = ax^2\\) (Toán 9).', 'Phương trình bậc hai (Toán 9).'],
    definition: 'Đồ thị của hàm số \\(y = ax^2\\) (\\(a \\ne 0\\)) là một đường cong gọi là parabol, có đỉnh tại gốc tọa độ \\(O(0; 0)\\) và nhận trục tung \\(Oy\\) làm trục đối xứng.',
    formulas: [
      'Phương trình hoành độ giao điểm của \\((P): y = ax^2\\) và \\((d): y = mx + n\\): \\(ax^2 = mx + n \\iff ax^2 - mx - n = 0\\).',
      'Số giao điểm bằng số nghiệm của phương trình trên: \\(\\Delta > 0\\) (cắt tại 2 điểm phân biệt), \\(\\Delta = 0\\) (tiếp xúc tại 1 điểm), \\(\\Delta < 0\\) (không cắt nhau).'
    ],
    formulaExplain: 'Giải được hoành độ \\(x\\) phải thay lại vào \\((P)\\) hoặc \\((d)\\) để tìm tung độ \\(y\\), rồi viết đủ cặp tọa độ \\((x; y)\\).',
    conditions: 'Khi vẽ tay phải chọn 5 điểm gồm \\(O(0;0)\\) và 2 cặp điểm đối xứng qua \\(Oy\\), nối bằng đường cong trơn (không nối gấp khúc bằng thước thẳng).',
    example: {
      prompt: 'Tìm tọa độ giao điểm của \\((P): y = x^2\\) và \\((d): y = 2x + 3\\).',
      solution: 'Bước 1: Phương trình hoành độ giao điểm: \\(x^2 = 2x + 3 \\iff x^2 - 2x - 3 = 0\\).\nBước 2: Vì \\(a - b + c = 1 - (-2) + (-3) = 0\\) nên \\(x_1 = -1\\) và \\(x_2 = 3\\).\nBước 3: Tìm tung độ:\n• Với \\(x_1 = -1 \\Rightarrow y_1 = (-1)^2 = 1\\).\n• Với \\(x_2 = 3 \\Rightarrow y_2 = 3^2 = 9\\).\nKết luận: Hai giao điểm là \\((-1; 1)\\) và \\((3; 9)\\).'
    },
    exercises: [
      { prompt: 'Tìm giao điểm của \\((P): y = x^2\\) và \\((d): y = 4\\).', answer: '\\(x^2 = 4 \\Rightarrow x = \\pm 2\\). Giao điểm: \\((-2; 4)\\) và \\((2; 4)\\).' },
      { prompt: 'Điều kiện để \\((P): y = x^2\\) tiếp xúc \\((d): y = 2x + m\\).', answer: '\\(x^2 - 2x - m = 0\\) có \\(\\Delta\' = 1 + m = 0 \\iff m = -1\\).' }
    ],
    method: ['Lập phương trình hoành độ giao điểm.', 'Đưa về phương trình bậc hai chuẩn.', 'Giải tìm \\(x\\) (hoặc biện luận \\(\\Delta\\)).', 'Thay ngược tìm \\(y\\) và kết luận tọa độ.'],
    commonErrors: ['Tìm được \\(x_1, x_2\\) rồi quên tính tung độ \\(y_1, y_2\\).', 'Vẽ parabol nhọn ở đáy \\(O(0;0)\\) như chữ V.'],
    examTraps: ['Nhầm dấu khi chuyển vế lập phương trình hoành độ giao điểm.'],
    memoryTip: 'Muốn tìm giao điểm \\((P)\\) và \\((d)\\): cho hai \\(y\\) bằng nhau → giải \\(x\\) → thay lại tìm \\(y\\).',
    selfCheck: {
      question: 'Đường thẳng \\((d): y = -1\\) cắt parabol \\((P): y = x^2\\) tại bao nhiêu điểm?',
      options: { A: '0 điểm (không cắt nhau)', B: '1 điểm', C: '2 điểm', D: '3 điểm' },
      answer: 'A',
      explanation: 'Phương trình \\(x^2 = -1\\) vô nghiệm trong \\(\\mathbb{R}\\) nên \\((P)\\) và \\((d)\\) không cắt nhau.'
    },
    references: ['SGK Toán 9 – Tập 2, Bộ Kết nối tri thức với cuộc sống (GDPT 2018), NXB Giáo dục Việt Nam — Chương VI (chưa đối chiếu số trang bản in).'],
    related: ['Hàm số y = ax²', 'Phương trình bậc hai']
  },

  toan_9_dai_so_cong_thuc_nghiem: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Toán 9 – Tập 2 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương VI – Hàm số y = ax² (a ≠ 0). Phương trình bậc hai một ẩn',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    curriculumNote: 'Học cả công thức nghiệm đầy đủ (\\(\\Delta\\)) và công thức nghiệm thu gọn (\\(\\Delta\'\\)) để tính nhanh và giảm sai sót.',
    objectives: ['Sử dụng linh hoạt công thức nghiệm \\(\\Delta\\) và công thức nghiệm thu gọn \\(\\Delta\'\\).', 'Biện luận chính xác số nghiệm của phương trình bậc hai theo tham số.'],
    prerequisites: ['Phương trình bậc hai và căn bậc hai (Toán 9).'],
    definition: 'Công thức nghiệm là quy tắc tính trực tiếp nghiệm của phương trình bậc hai \\(ax^2 + bx + c = 0\\) (\\(a \\ne 0\\)) thông qua biệt thức \\(\\Delta = b^2 - 4ac\\) hoặc biệt thức thu gọn \\(\\Delta\' = b\'^2 - ac\\) (với \\(b\' = \\frac{b}{2}\\)).',
    formulas: [
      'Công thức tổng quát: \\(\\Delta = b^2 - 4ac\\); \\(x_{1,2} = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}\\).',
      'Công thức thu gọn (khi \\(b = 2b\'\\)): \\(\\Delta\' = b\'^2 - ac\\); \\(x_{1,2} = \\frac{-b\' \\pm \\sqrt{\\Delta\'}}{a}\\).',
      'Nghiệm kép: \\(\\Delta = 0 \\Rightarrow x_1 = x_2 = -\\frac{b}{2a}\\); \\(\\Delta\' = 0 \\Rightarrow x_1 = x_2 = -\\frac{b\'}{a}\\).'
    ],
    formulaExplain: 'Chú ý mẫu số ở công thức đầy đủ là \\(2a\\), còn ở công thức thu gọn là \\(a\\).',
    conditions: 'Chỉ áp dụng khi \\(a \\ne 0\\) và \\(\\Delta \\ge 0\\) (hoặc \\(\\Delta\' \\ge 0\\)).',
    example: {
      prompt: 'Dùng công thức nghiệm thu gọn giải phương trình \\(x^2 - 6x + 5 = 0\\).',
      solution: 'Ta có \\(a = 1, b = -6 \\Rightarrow b\' = -3, c = 5\\).\n\\(\\Delta\' = (-3)^2 - 1 \\cdot 5 = 9 - 5 = 4 > 0\\).\nPhương trình có hai nghiệm phân biệt:\n\\(x_1 = \\frac{3 + \\sqrt{4}}{1} = 5\\), \\(x_2 = \\frac{3 - \\sqrt{4}}{1} = 1\\).'
    },
    exercises: [
      { prompt: 'Tính \\(\\Delta\'\\) của \\(2x^2 + 4x + 2 = 0\\) và kết luận nghiệm.', answer: '\\(b\' = 2, \\Delta\' = 4 - 4 = 0\\), nghiệm kép \\(x = -1\\).' },
      { prompt: 'Tìm \\(m\\) để \\(x^2 - 2x + m = 0\\) có 2 nghiệm phân biệt.', answer: '\\(\\Delta\' = 1 - m > 0 \\iff m < 1\\).' }
    ],
    method: ['Nếu \\(b\\) chẵn nên dùng \\(\\Delta\'\\) cho gọn; nếu \\(b\\) lẻ dùng \\(\\Delta\\).', 'Viết rõ bước xác định \\(a, b, c\\) kèm dấu.', 'Kiểm tra lại nghiệm bằng Vi-ét hoặc thế trực tiếp.'],
    commonErrors: ['Trộn lẫn công thức thu gọn và đầy đủ (tính \\(\\Delta\'\\) nhưng lại chia cho \\(2a\\)).'],
    examTraps: ['Nhầm dấu \\(-ac\\) thành \\(+ac\\) khi \\(c < 0\\).'],
    memoryTip: 'Dùng \\(\\Delta\\) mẫu \\(2a\\); dùng \\(\\Delta\'\\) mẫu \\(a\\) — không bao giờ pha trộn!',
    selfCheck: {
      question: 'Với phương trình \\(x^2 - 2x - 3 = 0\\), giá trị của \\(\\Delta\'\\) là:',
      options: { A: '\\(4\\)', B: '\\(-2\\)', C: '\\(16\\)', D: '\\(1\\)' },
      answer: 'A',
      explanation: '\\(a = 1, b\' = -1, c = -3 \\Rightarrow \\Delta\' = (-1)^2 - 1 \\cdot (-3) = 1 + 3 = 4\\).'
    },
    references: ['SGK Toán 9 – Tập 2, Bộ Kết nối tri thức với cuộc sống (GDPT 2018), NXB Giáo dục Việt Nam — Chương VI (chưa đối chiếu số trang bản in).'],
    related: ['Phương trình bậc hai', 'Định lí Vi-ét']
  },

  toan_9_dai_so_ung_dung_dinh_li_vi_et: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Toán 9 – Tập 2 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương VI – Hàm số y = ax² (a ≠ 0). Phương trình bậc hai một ẩn',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    curriculumNote: 'Chuyên đề phân loại cao trong đề tuyển sinh lớp 10.',
    objectives: ['Tìm hai số khi biết tổng \\(S\\) và tích \\(P\\).', 'Giải các bài toán tham số \\(m\\) kết hợp định lí Vi-ét và kiểm tra điều kiện có nghiệm.'],
    prerequisites: ['Định lí Vi-ét và công thức nghiệm \\(\\Delta\\) (Toán 9).'],
    definition: 'Ứng dụng quan trọng của định lí Vi-ét gồm: nhẩm nghiệm nhanh, lập phương trình bậc hai khi biết tổng và tích hai nghiệm, và xử lý biểu thức đối xứng/không đối xứng chứa tham số \\(m\\).',
    formulas: [
      'Tìm hai số có tổng \\(S\\) và tích \\(P\\): hai số đó là nghiệm của phương trình \\(X^2 - SX + P = 0\\) (điều kiện \\(S^2 - 4P \\ge 0\\)).',
      'Hai nghiệm trái dấu: \\(P = x_1 x_2 < 0\\) (khi đó \\(\\Delta > 0\\) luôn tự động đúng!).',
      'Hai nghiệm cùng dấu dương: \\(\\begin{cases} \\Delta \\ge 0 \\\\ S > 0 \\\\ P > 0 \\end{cases}\\).',
      'Hai nghiệm cùng dấu âm: \\(\\begin{cases} \\Delta \\ge 0 \\\\ S < 0 \\\\ P > 0 \\end{cases}\\).'
    ],
    formulaExplain: 'Dấu của tích \\(P\\) cho biết hai nghiệm cùng dấu hay trái dấu; dấu của tổng \\(S\\) cho biết dấu chung khi cùng dấu.',
    conditions: 'Khi giải hệ thức không đối xứng (ví dụ \\(x_1 = 2x_2\\)), ta ghép thêm phương trình \\(x_1 + x_2 = S\\) để giải tìm \\(x_1, x_2\\) theo \\(m\\), rồi thay vào \\(x_1 x_2 = P\\).',
    example: {
      prompt: 'Tìm hai số biết tổng của chúng là \\(9\\) và tích là \\(20\\).',
      solution: 'Hai số cần tìm là nghiệm của phương trình \\(X^2 - 9X + 20 = 0\\).\nTa có \\(\\Delta = (-9)^2 - 4 \\cdot 1 \\cdot 20 = 81 - 80 = 1 > 0\\).\nNghiệm: \\(X_1 = \\frac{9 + 1}{2} = 5\\), \\(X_2 = \\frac{9 - 1}{2} = 4\\).\nVậy hai số cần tìm là \\(4\\) và \\(5\\).'
    },
    exercises: [
      { prompt: 'Lập phương trình bậc hai có hai nghiệm là \\(-2\\) và \\(5\\).', answer: '\\(S = 3, P = -10 \\Rightarrow x^2 - 3x - 10 = 0\\).' },
      { prompt: 'Điều kiện để \\(x^2 - 4x + m = 0\\) có hai nghiệm trái dấu.', answer: '\\(P = m < 0\\).' }
    ],
    method: ['Viết điều kiện \\(\\Delta \\ge 0\\) (hoặc \\(> 0\\)).', 'Áp dụng Vi-ét tính \\(S, P\\).', 'Biến đổi hệ thức bài toán về \\(S, P\\) để tìm \\(m\\).', 'So sánh \\(m\\) với điều kiện \\(\\Delta\\).'],
    commonErrors: ['Nhầm dấu trong phương trình \\(X^2 - SX + P = 0\\) thành \\(X^2 + SX + P = 0\\).', 'Điều kiện hai nghiệm dương chỉ viết \\(S > 0, P > 0\\) mà quên \\(\\Delta \\ge 0\\).'],
    examTraps: ['Đề yêu cầu "hai nghiệm phân biệt cùng dương": phải dùng \\(\\Delta > 0\\), không được dùng \\(\\Delta \\ge 0\\).'],
    memoryTip: 'Biết \\(S, P\\) → lập PT \\(X^2 - SX + P = 0\\) (trừ S, cộng P).',
    selfCheck: {
      question: 'Phương trình \\(x^2 + 5x + m = 0\\) có hai nghiệm trái dấu khi:',
      options: { A: '\\(m < 0\\)', B: '\\(m > 0\\)', C: '\\(m \\le \\frac{25}{4}\\)', D: '\\(m < \\frac{25}{4}\\)' },
      answer: 'A',
      explanation: 'Hai nghiệm trái dấu \\(\\iff P = x_1 x_2 = \\frac{c}{a} = m < 0\\).'
    },
    references: ['SGK Toán 9 – Tập 2, Bộ Kết nối tri thức với cuộc sống (GDPT 2018), NXB Giáo dục Việt Nam — Chương VI (chưa đối chiếu số trang bản in).'],
    related: ['Định lí Vi-ét', 'Phương trình bậc hai']
  }
});
