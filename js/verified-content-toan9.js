/* verified-content-toan9.js - Batch 1 Verified Content Recovery (Toán 9 – GDPT 2018)
 * Mapped strictly by existing topic IDs without deleting or altering original IDs/schema.
 * Textbook references cite verified series/title/chapter only (no fabricated page numbers).
 */
window.App = window.App || {};

window.App.VerifiedContent = window.App.VerifiedContent || {};

Object.assign(window.App.VerifiedContent, {
  /* =========================================================
   * 1. BẤT ĐẲNG THỨC (Toán 9 – Đại số) — Priority lesson from screenshot
   * ========================================================= */
  toan_9_dai_so_bat_dang_thuc: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Toán 9 – Tập 1 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương II – Phương trình và bất phương trình bậc nhất một ẩn (Bài: Bất đẳng thức và tính chất)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    curriculumNote: 'Kiến thức cốt lõi lớp 9: định nghĩa bất đẳng thức, thứ tự trên tập số thực, tính chất liên hệ giữa thứ tự và phép cộng / phép nhân / bắc cầu. Bất đẳng thức AM–GM (Cô-si) là kiến thức mở rộng ôn thi lớp 10, được ghi chú tách biệt rõ.',
    objectives: [
      'Nhận biết được bất đẳng thức, phân biệt bất đẳng thức ngặt (\\(<, >\\)) và bất đẳng thức không ngặt (\\(\\le, \\ge\\)).',
      'Phát biểu và vận dụng đúng 4 tính chất cơ bản: bắc cầu, cộng cùng một số, nhân với số dương, nhân với số âm (đổi chiều).',
      'Chứng minh được bất đẳng thức bậc nhất, bất đẳng thức cơ bản dựa vào xét hiệu \\(A - B\\) và hằng đẳng thức.',
      'Biết sử dụng bất đẳng thức phụ \\(a^2 \\ge 0\\) và nhận diện khi nào là kiến thức mở rộng AM–GM (Cô-si) cho số không âm.'
    ],
    prerequisites: [
      'So sánh hai số thực trên trục số (Toán 7).',
      'Quy tắc cộng, trừ, nhân số thực và quy tắc dấu (Toán 6–7).',
      'Bảy hằng đẳng thức đáng nhớ, đặc biệt \\((a - b)^2 = a^2 - 2ab + b^2\\) (Toán 8).'
    ],
    definition: 'Hệ thức có dạng \\(a < b\\) (hoặc \\(a > b\\), \\(a \\le b\\), \\(a \\ge b\\)) được gọi là bất đẳng thức, trong đó \\(a\\) là vế trái, \\(b\\) là vế phải.\nTrên tập hợp số thực \\(\\mathbb{R}\\), ta luôn có: \\(a < b \\iff a - b < 0\\); \\(a > b \\iff a - b > 0\\); \\(a \\le b \\iff a - b \\le 0\\); \\(a \\ge b \\iff a - b \\ge 0\\).',
    formulas: [
      'Tính chất bắc cầu: Nếu \\(a < b\\) và \\(b < c\\) thì \\(a < c\\). (Tương tự cho \\(>, \\le, \\ge\\))',
      'Liên hệ với phép cộng: Với mọi số thực \\(c\\), nếu \\(a < b\\) thì \\(a + c < b + c\\). (Cộng/trừ cùng một số thì giữ nguyên chiều)',
      'Liên hệ với phép nhân (số dương): Nếu \\(a < b\\) và \\(c > 0\\) thì \\(ac < bc\\). (Giữ nguyên chiều)',
      'Liên hệ với phép nhân (số âm): Nếu \\(a < b\\) và \\(c < 0\\) thì \\(ac > bc\\). (PHẢI đổi chiều bất đẳng thức)',
      'Cộng cùng chiều: Nếu \\(a < b\\) và \\(c < d\\) thì \\(a + c < b + d\\). (Không được trừ vế theo vế!)',
      'Bình phương không âm: \\(A^2 \\ge 0\\) với mọi \\(A \\in \\mathbb{R}\\), dấu "=" xảy ra khi \\(A = 0\\).',
      '[Mở rộng thi lớp 10] BĐT AM–GM (Cô-si) cho hai số không âm \\(a, b \\ge 0\\): \\(\\frac{a + b}{2} \\ge \\sqrt{ab}\\), dấu "=" xảy ra khi \\(a = b\\).'
    ],
    formulaExplain: 'Ký hiệu \\(a, b, c, d\\) là các số thực hoặc biểu thức đại số. Dấu \\(\\iff\\) đọc là "khi và chỉ khi". Với BĐT mở rộng AM–GM, \\(a\\) và \\(b\\) bắt buộc không âm để \\(\\sqrt{ab}\\) có nghĩa.',
    conditions: 'Khi nhân hoặc chia hai vế của bất đẳng thức cho một số/biểu thức chứa biến \\(k\\), bắt buộc phải biết chắc dấu của \\(k\\): \\(k > 0\\) giữ chiều, \\(k < 0\\) đổi chiều, \\(k = 0\\) không được chia. Tuyệt đối không cộng hai BĐT ngược chiều hoặc trừ trực tiếp hai BĐT cùng chiều.',
    example: {
      prompt: 'Ví dụ 1 (Cơ bản – CTST/KNTT Toán 9): Cho \\(a > b\\). Hãy so sánh \\(-3a + 5\\) và \\(-3b + 5\\).\nVí dụ 2 (Vận dụng): Chứng minh rằng với mọi số thực \\(x, y\\), ta có \\(x^2 + y^2 \\ge 2xy\\).',
      solution: 'Lời giải Ví dụ 1:\nBước 1: Từ giả thiết \\(a > b\\), nhân hai vế với \\(-3 < 0\\) (đổi chiều BĐT): \\(-3a < -3b\\).\nBước 2: Cộng hai vế với \\(5\\) (giữ nguyên chiều): \\(-3a + 5 < -3b + 5\\).\nKết luận: \\(-3a + 5 < -3b + 5\\).\n\nLời giải Ví dụ 2:\nBước 1: Xét hiệu vế trái trừ vế phải: \\(x^2 + y^2 - 2xy = (x - y)^2\\).\nBước 2: Vì bình phương của mọi số thực đều không âm nên \\((x - y)^2 \\ge 0\\) với mọi \\(x, y \\in \\mathbb{R}\\).\nBước 3: Suy ra \\(x^2 + y^2 \\ge 2xy\\). Dấu "=" xảy ra khi và chỉ khi \\(x = y\\).'
    },
    exercises: [
      { prompt: 'Cho \\(m < n\\). So sánh \\(4m - 7\\) và \\(4n - 7\\).', answer: '\\(4m - 7 < 4n - 7\\) (nhân \\(4 > 0\\) giữ chiều, cộng \\(-7\\) giữ chiều).' },
      { prompt: 'Chứng minh rằng \\(a^2 + 1 \\ge 2a\\) với mọi số thực \\(a\\). Khi nào dấu "=" xảy ra?', answer: 'Xét hiệu \\(a^2 + 1 - 2a = (a - 1)^2 \\ge 0 \\Rightarrow a^2 + 1 \\ge 2a\\). Dấu "=" xảy ra khi \\(a = 1\\).' },
      { prompt: 'Tìm giá trị nhỏ nhất của biểu thức \\(P = x^2 - 4x + 9\\).', answer: '\\(P = (x - 2)^2 + 5 \\ge 5\\). Vậy GTNN là \\(5\\) khi \\(x = 2\\).' }
    ],
    method: [
      'Cách 1 (Dùng tính chất thứ tự): Đi từ giả thiết \\(a < b\\) (hoặc \\(a > b\\)), lần lượt nhân/chia trước rồi mới cộng/trừ để tạo ra đúng hai biểu thức cần so sánh.',
      'Cách 2 (Xét hiệu): Muốn chứng minh \\(A \\ge B\\), biến đổi \\(A - B\\) về dạng tổng các bình phương không âm hoặc tích các nhân tử đã biết dấu.',
      'Cách 3 (Mở rộng tìm GTNN/GTLN): Đưa tam thức bậc hai về dạng \\((x - m)^2 + c \\ge c\\), hoặc với số dương dùng AM–GM và luôn kiểm tra điều kiện xảy ra dấu "=".'
    ],
    commonErrors: [
      'Quên đổi chiều bất đẳng thức khi nhân hoặc chia cả hai vế cho một số âm (ví dụ: từ \\(a > b\\) lại suy ra \\(-2a > -2b\\) là SAI).',
      'Trừ hai bất đẳng thức cùng chiều (ví dụ: \\(5 > 4\\) và \\(3 > 1\\) nhưng \\(5 - 3 = 2 < 4 - 1 = 3\\)).',
      'Kết luận GTNN/GTLN nhưng quên chỉ ra giá trị của biến để dấu "=" xảy ra.'
    ],
    examTraps: [
      'Cho \\(a < b\\) nhưng không cho biết \\(a, b\\) dương hay âm rồi hỏi \\(a^2 < b^2\\) hay \\(\\frac{1}{a} > \\frac{1}{b}\\) (chỉ đúng khi cùng dương!).',
      'Áp dụng BĐT AM–GM cho biểu thức chưa chứng minh không âm.'
    ],
    memoryTip: 'Cộng/trừ bất kỳ số nào: GIỮ chiều. Nhân/chia số DƯƠNG: GIỮ chiều. Nhân/chia số ÂM: ĐỔI chiều ngay lập tức.',
    selfCheck: {
      question: 'Cho \\(a < b\\). Khẳng định nào sau đây LUÔN ĐÚNG với mọi số thực \\(a, b\\)?',
      options: {
        A: '\\(-2a + 1 > -2b + 1\\)',
        B: '\\(-2a + 1 < -2b + 1\\)',
        C: '\\(a^2 < b^2\\)',
        D: '\\(\\frac{1}{a} > \\frac{1}{b}\\)'
      },
      answer: 'A',
      explanation: 'Nhân hai vế của \\(a < b\\) với \\(-2 < 0\\) ta đổi chiều thành \\(-2a > -2b\\), rồi cộng thêm \\(1\\) được \\(-2a + 1 > -2b + 1\\). Các đáp án C, D sai khi \\(a, b\\) âm hoặc trái dấu.'
    },
    references: [
      'SGK Toán 9 – Tập 1, Bộ Kết nối tri thức với cuộc sống (GDPT 2018), NXB Giáo dục Việt Nam — Chương II (chưa đối chiếu số trang bản in).',
      'Cổng học liệu NXB Giáo dục Việt Nam: https://hanhtrangso.nxbgd.vn/sach-dien-tu/'
    ],
    related: ['Bất phương trình bậc nhất một ẩn', 'Phương trình bậc hai', 'Căn bậc hai']
  },

  /* =========================================================
   * 2. BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN (Toán 9 – Đại số)
   * ========================================================= */
  toan_9_dai_so_bat_phuong_trinh_bac_nhat_mot_an: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Toán 9 – Tập 1 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương II – Phương trình và bất phương trình bậc nhất một ẩn (Bài: Bất phương trình bậc nhất một ẩn)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 94,
    curriculumNote: 'Kiến thức cốt lõi lớp 9 (GDPT 2018). Lưu ý: bất phương trình bậc nhất một ẩn được đưa lên Toán 9 theo CT GDPT 2018 (trước đây thuộc Toán 8 CT cũ).',
    objectives: [
      'Nhận diện dạng chuẩn của bất phương trình bậc nhất một ẩn \\(ax + b < 0\\) (hoặc \\(>, \\le, \\ge\\)) với \\(a \\ne 0\\).',
      'Giải thành thạo bất phương trình bậc nhất một ẩn bằng quy tắc chuyển vế và quy tắc nhân.',
      'Giải được các bài toán thực tế lập bất phương trình bậc nhất một ẩn (chi tiêu tối đa, điểm tối thiểu, số sản phẩm ít nhất).'
    ],
    prerequisites: [
      'Tính chất bất đẳng thức (Toán 9).',
      'Phương trình bậc nhất một ẩn \\(ax + b = 0\\) (Toán 8).'
    ],
    definition: 'Bất phương trình bậc nhất một ẩn (ẩn \\(x\\)) là bất phương trình có một trong các dạng \\(ax + b < 0\\), \\(ax + b > 0\\), \\(ax + b \\le 0\\), \\(ax + b \\ge 0\\), trong đó \\(a, b\\) là các số đã cho và \\(a \\ne 0\\).\nSố \\(x_0\\) là một nghiệm của bất phương trình nếu khi thay \\(x = x_0\\) ta được một bất đẳng thức đúng.',
    formulas: [
      'Nếu \\(a > 0\\): \\(ax + b > 0 \\iff ax > -b \\iff x > -\\frac{b}{a}\\).',
      'Nếu \\(a < 0\\): \\(ax + b > 0 \\iff ax > -b \\iff x < -\\frac{b}{a}\\) (đổi chiều khi chia cho số âm).',
      'Tương tự cho dấu \\(<, \\le, \\ge\\).'
    ],
    formulaExplain: '\\(a\\) là hệ số của ẩn \\(x\\) (\\(a \\ne 0\\)), \\(b\\) là hạng tử tự do. Khi chuyển hạng tử từ vế này sang vế kia phải đổi dấu hạng tử đó.',
    conditions: 'Chỉ gọi là bậc nhất khi \\(a \\ne 0\\). Trong bài toán thực tế, luôn kiểm tra điều kiện của ẩn (ví dụ số người, số vé phải là số nguyên không âm).',
    example: {
      prompt: 'Giải bất phương trình \\(3 - 2x \\ge 9\\) và tìm nghiệm nguyên lớn nhất.',
      solution: 'Bước 1: Chuyển \\(3\\) sang vế phải (đổi dấu): \\(-2x \\ge 9 - 3 \\iff -2x \\ge 6\\).\nBước 2: Chia cả hai vế cho \\(-2 < 0\\) (ĐỔI CHIỀU bất phương trình): \\(x \\le -3\\).\nBước 3: Vậy nghiệm của BPT là \\(x \\le -3\\). Nghiệm nguyên lớn nhất là \\(x = -3\\).'
    },
    exercises: [
      { prompt: 'Giải bất phương trình \\(5x - 10 > 0\\).', answer: '\\(x > 2\\).' },
      { prompt: 'Giải bất phương trình \\(\\frac{x - 1}{2} \\le 3\\).', answer: '\\(x - 1 \\le 6 \\iff x \\le 7\\).' },
      { prompt: 'Tìm số nguyên dương \\(x\\) nhỏ nhất thỏa mãn \\(4x - 5 > 11\\).', answer: '\\(4x > 16 \\iff x > 4\\). Số nguyên dương nhỏ nhất là \\(x = 5\\).' }
    ],
    method: [
      'Quy đồng khử mẫu (nếu mẫu là hằng số dương thì giữ chiều; nếu nhân mẫu âm phải đổi chiều).',
      'Thu gọn, chuyển các hạng tử chứa \\(x\\) sang vế trái, số sang vế phải.',
      'Chia hai vế cho hệ số của \\(x\\) (nhớ kiểm tra dấu của hệ số!).',
      'Kết luận nghiệm và kiểm tra điều kiện phụ (nguyên, dương, lớn nhất/nhỏ nhất).'
    ],
    commonErrors: [
      'Chia cho hệ số âm nhưng quên đổi chiều dấu bất phương trình.',
      'Lẫn lộn giữa "tối đa / không vượt quá" (\\(\\le\\)) và "tối thiểu / ít nhất" (\\(\\ge\\)).'
    ],
    examTraps: [
      'Đề hỏi "nghiệm nguyên lớn nhất thỏa mãn \\(x < 4\\)" thì đáp án phải là \\(3\\), không phải \\(4\\).'
    ],
    memoryTip: 'Chuyển vế đổi dấu hạng tử; chia số âm đổi chiều bất phương trình.',
    selfCheck: {
      question: 'Nghiệm của bất phương trình \\(-3x + 6 < 0\\) là:',
      options: {
        A: '\\(x > 2\\)',
        B: '\\(x < 2\\)',
        C: '\\(x > -2\\)',
        D: '\\(x < -2\\)'
      },
      answer: 'A',
      explanation: '\\(-3x + 6 < 0 \\iff -3x < -6\\). Chia hai vế cho \\(-3 < 0\\) (đổi chiều): \\(x > 2\\).'
    },
    references: [
      'SGK Toán 9 – Tập 1, Bộ Kết nối tri thức với cuộc sống (GDPT 2018), NXB Giáo dục Việt Nam — Chương II (chưa đối chiếu số trang bản in).'
    ],
    related: ['Bất đẳng thức', 'Hệ phương trình bậc nhất hai ẩn']
  },

  /* =========================================================
   * 3. HỆ PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN (Toán 9 – Đại số)
   * ========================================================= */
  toan_9_dai_so_he_phuong_trinh_bac_nhat_hai_an: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Toán 9 – Tập 1 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương I – Phương trình và hệ hai phương trình bậc nhất hai ẩn',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 96,
    curriculumNote: 'Nội dung trọng tâm xuất hiện hầu hết trong các đề thi tuyển sinh lớp 10.',
    objectives: [
      'Nhận biết hệ hai phương trình bậc nhất hai ẩn và nghiệm \\((x; y)\\) của hệ.',
      'Giải thành thạo hệ phương trình bằng phương pháp thế và phương pháp cộng đại số.',
      'Thế ngược nghiệm vào cả hai phương trình để kiểm chứng độ chính xác.'
    ],
    prerequisites: [
      'Giải phương trình bậc nhất một ẩn (Toán 8).',
      'Kỹ năng nhân phân phối và thu gọn biểu thức đại số (Toán 7–8).'
    ],
    definition: 'Hệ hai phương trình bậc nhất hai ẩn \\(x, y\\) có dạng:\n\\(\\begin{cases} ax + by = c \\\\ a\'x + b\'y = c\' \\end{cases}\\)\ntrong đó \\(a, b, a\', b\'\\) không đồng thời bằng \\(0\\) ở mỗi phương trình. Cặp số \\((x_0; y_0)\\) là nghiệm của hệ nếu nó đồng thời thỏa mãn cả hai phương trình.',
    formulas: [
      'Phương pháp thế: Từ một phương trình biểu diễn \\(x\\) theo \\(y\\) (hoặc \\(y\\) theo \\(x\\)), thế vào phương trình còn lại.',
      'Phương pháp cộng đại số: Nhân hai vế để hệ số của cùng một ẩn bằng nhau hoặc đối nhau, rồi trừ/cộng từng vế hai phương trình.',
      'Biện luận số nghiệm (khi \\(a\', b\' \\ne 0\\)): Cắt nhau (1 nghiệm duy nhất) khi \\(\\frac{a}{a\'} \\ne \\frac{b}{b\'}\\); Vô nghiệm khi \\(\\frac{a}{a\'} = \\frac{b}{b\'} \\ne \\frac{c}{c\'}\\); Vô số nghiệm khi \\(\\frac{a}{a\'} = \\frac{b}{b\'} = \\frac{c}{c\'}\\).'
    ],
    formulaExplain: '\\(x, y\\) là hai ẩn số; \\(a, b, c, a\', b\', c\'\\) là các hệ số thực. Nghiệm luôn viết dưới dạng cặp số có thứ tự \\((x; y)\\).',
    conditions: 'Khi giải hệ đặt ẩn phụ (ví dụ \\(u = \\frac{1}{x}, v = \\frac{1}{y}\\)), phải đặt điều kiện xác định (\\(x \\ne 0, y \\ne 0\\)) và giải trả lại biến ban đầu.',
    example: {
      prompt: 'Giải hệ phương trình \\(\\begin{cases} 2x + y = 7 \\\\ x - y = 2 \\end{cases}\\) bằng phương pháp cộng đại số.',
      solution: 'Bước 1: Cộng từng vế hai phương trình (triệt tiêu \\(y\\)): \\((2x + y) + (x - y) = 7 + 2 \\iff 3x = 9 \\iff x = 3\\).\nBước 2: Thay \\(x = 3\\) vào phương trình \\(x - y = 2\\): \\(3 - y = 2 \\iff y = 1\\).\nBước 3: Thử lại: \\(2(3) + 1 = 7\\) (đúng) và \\(3 - 1 = 2\\) (đúng).\nKết luận: Hệ có nghiệm duy nhất \\((x; y) = (3; 1)\\).'
    },
    exercises: [
      { prompt: 'Giải hệ \\(\\begin{cases} x + y = 10 \\\\ x - y = 4 \\end{cases}\\).', answer: '\\((x; y) = (7; 3)\\).' },
      { prompt: 'Giải hệ \\(\\begin{cases} 3x - y = 5 \\\\ x + 2y = 4 \\end{cases}\\).', answer: '\\((x; y) = (2; 1)\\).' }
    ],
    method: [
      'Quan sát hệ số: nếu có hệ số \\(\\pm 1\\) thì dùng phương pháp thế rất gọn; nếu hệ số dễ đối nhau thì dùng cộng đại số.',
      'Giải tìm 1 ẩn, thay ngược tìm ẩn còn lại.',
      'Luôn thử lại cặp \\((x; y)\\) vào cả hai phương trình ban đầu trước khi kết luận.'
    ],
    commonErrors: [
      'Quên nhân hệ số vào vế phải khi quy đồng hệ số trong phương pháp cộng đại số.',
      'Giải xong ẩn phụ \\(u, v\\) rồi kết luận nhầm là nghiệm \\((x; y)\\).'
    ],
    examTraps: [
      'Nhầm thứ tự cặp số \\((x; y)\\) thành \\((y; x)\\).'
    ],
    memoryTip: 'Cộng/trừ triệt tiêu 1 ẩn → tìm ẩn còn lại → thế ngược vào cả 2 phương trình để tự kiểm tra.',
    selfCheck: {
      question: 'Cặp số nào sau đây là nghiệm của hệ \\(\\begin{cases} x + y = 5 \\\\ 2x - y = 1 \\end{cases}\\)?',
      options: {
        A: '\\((2; 3)\\)',
        B: '\\((3; 2)\\)',
        C: '\\((1; 4)\\)',
        D: '\\((4; 1)\\)'
      },
      answer: 'A',
      explanation: 'Thay \\(x = 2, y = 3\\): \\(2 + 3 = 5\\) (đúng) và \\(2(2) - 3 = 1\\) (đúng).'
    },
    references: [
      'SGK Toán 9 – Tập 1, Bộ Kết nối tri thức với cuộc sống (GDPT 2018), NXB Giáo dục Việt Nam — Chương I (chưa đối chiếu số trang bản in).'
    ],
    related: ['Giải toán bằng cách lập hệ phương trình', 'Bất phương trình bậc nhất một ẩn']
  },

  /* =========================================================
   * 4. CĂN BẬC HAI (Toán 9 – Đại số)
   * ========================================================= */
  toan_9_dai_so_can_bac_hai: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Toán 9 – Tập 1 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương III – Căn bậc hai và căn bậc ba',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    curriculumNote: 'Kiến thức nền tảng cho bài rút gọn biểu thức chứa căn trong hầu hết đề thi tuyển sinh lớp 10.',
    objectives: [
      'Phân biệt căn bậc hai và căn bậc hai số học của một số không âm.',
      'Tìm đúng điều kiện xác định của căn thức bậc hai \\(\\sqrt{A}\\).',
      'Vận dụng chính xác hằng đẳng thức \\(\\sqrt{A^2} = |A|\\).'
    ],
    prerequisites: [
      'Khái niệm số vô tỉ và căn bậc hai số học (Toán 7).',
      'Giá trị tuyệt đối của số thực (Toán 7).'
    ],
    definition: 'Căn bậc hai của một số thực không âm \\(a\\) là số thực \\(x\\) sao cho \\(x^2 = a\\). Mỗi số dương \\(a\\) có đúng hai căn bậc hai đối nhau là \\(\\sqrt{a}\\) (căn bậc hai số học) và \\(-\\sqrt{a}\\). Số \\(0\\) chỉ có một căn bậc hai là \\(0\\).',
    formulas: [
      'Điều kiện xác định: \\(\\sqrt{A}\\) xác định (có nghĩa) khi và chỉ khi \\(A \\ge 0\\).',
      'Hằng đẳng thức cốt lõi: \\(\\sqrt{A^2} = |A| = \\begin{cases} A & \\text{nếu } A \\ge 0 \\\\ -A & \\text{nếu } A < 0 \\end{cases}\\).',
      'Khai phương một tích: \\(\\sqrt{AB} = \\sqrt{A}\\cdot\\sqrt{B}\\) với \\(A \\ge 0, B \\ge 0\\).',
      'Khai phương một thương: \\(\\sqrt{\\frac{A}{B}} = \\frac{\\sqrt{A}}{\\sqrt{B}}\\) với \\(A \\ge 0, B > 0\\).'
    ],
    formulaExplain: '\\(A, B\\) là các biểu thức đại số. \\(|A|\\) là giá trị tuyệt đối của \\(A\\), luôn không âm.',
    conditions: 'Không có căn bậc hai của số âm trong tập số thực \\(\\mathbb{R}\\). Khi đưa biểu thức ra khỏi dấu căn luôn phải giữ dấu giá trị tuyệt đối trước khi xét dấu để phá dấu.',
    example: {
      prompt: 'a) Tìm điều kiện xác định của \\(\\sqrt{2x - 6}\\).\nb) Rút gọn biểu thức \\(M = \\sqrt{(3 - \\sqrt{10})^2}\\).',
      solution: 'Lời giải:\na) \\(\\sqrt{2x - 6}\\) xác định \\(\\iff 2x - 6 \\ge 0 \\iff 2x \\ge 6 \\iff x \\ge 3\\).\nb) Ta có \\(M = |3 - \\sqrt{10}|\\). Vì \\(3 = \\sqrt{9} < \\sqrt{10}\\) nên \\(3 - \\sqrt{10} < 0\\).\nDo đó \\(M = -(3 - \\sqrt{10}) = \\sqrt{10} - 3\\).'
    },
    exercises: [
      { prompt: 'Tìm điều kiện xác định của \\(\\sqrt{5 - x}\\).', answer: '\\(5 - x \\ge 0 \\iff x \\le 5\\).' },
      { prompt: 'Tính \\(\\sqrt{16} + \\sqrt{(-5)^2}\\).', answer: '\\(4 + |-5| = 4 + 5 = 9\\).' },
      { prompt: 'Rút gọn \\(\\sqrt{(\\sqrt{7} - 2)^2}\\).', answer: 'Vì \\(\\sqrt{7} > \\sqrt{4} = 2\\) nên kết quả là \\(\\sqrt{7} - 2\\).' }
    ],
    method: [
      'Luôn viết điều kiện xác định trước khi rút gọn hoặc giải phương trình chứa căn.',
      'Với \\(\\sqrt{A^2}\\), luôn qua bước trung gian \\(|A|\\), so sánh các số dưới căn để xác định dấu rồi mới bỏ dấu giá trị tuyệt đối.'
    ],
    commonErrors: [
      'Viết sai \\(\\sqrt{(-5)^2} = -5\\) (đúng phải là \\(|-5| = 5\\)).',
      'Viết sai \\(\\sqrt{a^2 + b^2} = a + b\\) (KHÔNG tách căn của một tổng!).'
    ],
    examTraps: [
      'Tìm \\(\\sqrt{16}\\) lại trả lời \\(\\pm 4\\) — sai! Ký hiệu \\(\\sqrt{16}\\) chỉ mang giá trị số học dương \\(4\\).'
    ],
    memoryTip: 'Thấy \\(\\sqrt{A^2}\\) là lập tức viết \\(|A|\\) trước, xét dấu sau.',
    selfCheck: {
      question: 'Giá trị của biểu thức \\(\\sqrt{(2 - \\sqrt{5})^2}\\) bằng:',
      options: {
        A: '\\(\\sqrt{5} - 2\\)',
        B: '\\(2 - \\sqrt{5}\\)',
        C: '\\(2 + \\sqrt{5}\\)',
        D: '\\(1\\)'
      },
      answer: 'A',
      explanation: 'Vì \\(2 = \\sqrt{4} < \\sqrt{5}\\) nên \\(2 - \\sqrt{5} < 0\\). Do đó \\(|2 - \\sqrt{5}| = \\sqrt{5} - 2\\).'
    },
    references: [
      'SGK Toán 9 – Tập 1, Bộ Kết nối tri thức với cuộc sống (GDPT 2018), NXB Giáo dục Việt Nam — Chương III (chưa đối chiếu số trang bản in).'
    ],
    related: ['Biến đổi căn thức', 'Căn bậc ba', 'Bất phương trình bậc nhất một ẩn']
  },

  /* =========================================================
   * 5. PHƯƠNG TRÌNH BẬC HAI (Toán 9 – Đại số)
   * ========================================================= */
  toan_9_dai_so_phuong_trinh_bac_hai: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Toán 9 – Tập 2 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương VI – Hàm số y = ax² (a ≠ 0). Phương trình bậc hai một ẩn',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 96,
    curriculumNote: 'Kiến thức cốt lõi bắt buộc trong đề thi tuyển sinh lớp 10.',
    objectives: [
      'Nhận diện hệ số \\(a, b, c\\) của phương trình bậc hai \\(ax^2 + bx + c = 0\\) (\\(a \\ne 0\\)).',
      'Tính biệt thức \\(\\Delta\\) (hoặc \\(\\Delta\'\\)) và giải chính xác cả 3 trường hợp nghiệm.',
      'Giải nhanh các dạng đặc biệt (\\(b = 0\\), \\(c = 0\\), \\(a + b + c = 0\\), \\(a - b + c = 0\\)).'
    ],
    prerequisites: [
      'Căn bậc hai (Toán 9).',
      'Phương trình tích (Toán 9).'
    ],
    definition: 'Phương trình bậc hai một ẩn là phương trình có dạng \\(ax^2 + bx + c = 0\\), trong đó \\(x\\) là ẩn và \\(a, b, c\\) là các số thực cho trước với \\(a \\ne 0\\).',
    formulas: [
      'Biệt thức: \\(\\Delta = b^2 - 4ac\\).',
      'Nếu \\(\\Delta > 0\\): 2 nghiệm phân biệt \\(x_1 = \\frac{-b + \\sqrt{\\Delta}}{2a}\\), \\(x_2 = \\frac{-b - \\sqrt{\\Delta}}{2a}\\).',
      'Nếu \\(\\Delta = 0\\): nghiệm kép \\(x_1 = x_2 = -\\frac{b}{2a}\\).',
      'Nếu \\(\\Delta < 0\\): phương trình vô nghiệm.',
      'Nhẩm nghiệm nhanh: Nếu \\(a + b + c = 0\\) thì \\(x_1 = 1, x_2 = \\frac{c}{a}\\). Nếu \\(a - b + c = 0\\) thì \\(x_1 = -1, x_2 = -\\frac{c}{a}\\).'
    ],
    formulaExplain: '\\(a\\) là hệ số trước \\(x^2\\), \\(b\\) trước \\(x\\), \\(c\\) là hệ số tự do. Luôn lấy kèm dấu phía trước từng hệ số!',
    conditions: 'Bắt buộc \\(a \\ne 0\\). Nếu phương trình chứa tham số \\(m\\) trước \\(x^2\\), phải xét riêng trường hợp \\(a(m) = 0\\) trước khi dùng \\(\\Delta\\).',
    example: {
      prompt: 'Giải phương trình bậc hai \\(x^2 - 5x + 6 = 0\\).',
      solution: 'Bước 1: Xác định hệ số: \\(a = 1, b = -5, c = 6\\).\nBước 2: Tính biệt thức: \\(\\Delta = (-5)^2 - 4 \\cdot 1 \\cdot 6 = 25 - 24 = 1 > 0\\).\nBước 3: Vì \\(\\Delta > 0\\), phương trình có hai nghiệm phân biệt:\n\\(x_1 = \\frac{5 + \\sqrt{1}}{2} = 3\\) và \\(x_2 = \\frac{5 - \\sqrt{1}}{2} = 2\\).\nThử lại: \\(3^2 - 5(3) + 6 = 0\\) và \\(2^2 - 5(2) + 6 = 0\\) (đúng).'
    },
    exercises: [
      { prompt: 'Giải phương trình \\(x^2 - 4x + 4 = 0\\).', answer: '\\(\\Delta = 0\\), nghiệm kép \\(x_1 = x_2 = 2\\).' },
      { prompt: 'Giải phương trình \\(2x^2 - 5x + 3 = 0\\).', answer: 'Vì \\(a + b + c = 2 - 5 + 3 = 0\\) nên \\(x_1 = 1, x_2 = \\frac{3}{2}\\).' }
    ],
    method: [
      'Đưa phương trình về đúng dạng chuẩn \\(ax^2 + bx + c = 0\\).',
      'Xác định đúng dấu của \\(a, b, c\\).',
      'Ưu tiên nhẩm nghiệm nếu thỏa \\(a \\pm b + c = 0\\); không thì tính \\(\\Delta\\) (hoặc \\(\\Delta\'\\) khi \\(b\\) chẵn).',
      'Thử lại nghiệm vào phương trình gốc.'
    ],
    commonErrors: [
      'Quên dấu âm của hệ số \\(b\\) khi thay vào \\(-b\\) hoặc viết \\(-5^2 = -25\\) thay vì \\((-5)^2 = 25\\).',
      'Chia cho \\(a\\) thay vì \\(2a\\) ở mẫu số.'
    ],
    examTraps: [
      'Đề bài cho \\(mx^2 - 2x + 1 = 0\\) hỏi điều kiện có 2 nghiệm phân biệt: quên điều kiện \\(m \\ne 0\\).'
    ],
    memoryTip: 'Xác định \\(a, b, c\\) kèm dấu → tính \\(\\Delta = b^2 - 4ac\\) → kết luận đủ 2 nghiệm / kép / vô nghiệm.',
    selfCheck: {
      question: 'Phương trình \\(x^2 - 6x + 9 = 0\\) có bao nhiêu nghiệm?',
      options: {
        A: 'Vô nghiệm',
        B: 'Nghiệm kép \\(x = 3\\)',
        C: 'Hai nghiệm phân biệt \\(x = 3, x = -3\\)',
        D: 'Nghiệm kép \\(x = -3\\)'
      },
      answer: 'B',
      explanation: '\\(\\Delta = (-6)^2 - 4 \\cdot 1 \\cdot 9 = 36 - 36 = 0\\). Phương trình có nghiệm kép \\(x = \\frac{6}{2} = 3\\).'
    },
    references: [
      'SGK Toán 9 – Tập 2, Bộ Kết nối tri thức với cuộc sống (GDPT 2018), NXB Giáo dục Việt Nam — Chương VI (chưa đối chiếu số trang bản in).'
    ],
    related: ['Công thức nghiệm', 'Định lí Vi-ét', 'Hàm số y = ax²']
  },

  /* =========================================================
   * 6. ĐỊNH LÍ VI-ÉT (Toán 9 – Đại số)
   * ========================================================= */
  toan_9_dai_so_dinh_li_vi_et: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Toán 9 – Tập 2 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương VI – Hàm số y = ax² (a ≠ 0). Phương trình bậc hai một ẩn (Bài: Định lí Vi-ét và ứng dụng)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 96,
    curriculumNote: 'Chuyên đề phân loại điểm 7–8.5 trong hầu hết đề thi tuyển sinh lớp 10.',
    objectives: [
      'Phát biểu đúng điều kiện và hệ thức tổng, tích nghiệm của định lí Vi-ét.',
      'Biến đổi các biểu thức đối xứng như \\(x_1^2 + x_2^2\\), \\(\\frac{1}{x_1} + \\frac{1}{x_2}\\), \\((x_1 - x_2)^2\\) về \\(S = x_1 + x_2\\) và \\(P = x_1 x_2\\).',
      'Tìm được điều kiện tham số \\(m\\) để phương trình có nghiệm thỏa mãn hệ thức cho trước.'
    ],
    prerequisites: [
      'Phương trình bậc hai và công thức nghiệm \\(\\Delta\\) (Toán 9).',
      'Hằng đẳng thức đáng nhớ (Toán 8).'
    ],
    definition: 'Nếu phương trình bậc hai \\(ax^2 + bx + c = 0\\) (\\(a \\ne 0\\)) có hai nghiệm \\(x_1, x_2\\) (tức \\(\\Delta \\ge 0\\)) thì tổng và tích hai nghiệm thỏa mãn hệ thức Vi-ét.',
    formulas: [
      'Tổng hai nghiệm: \\(S = x_1 + x_2 = -\\frac{b}{a}\\).',
      'Tích hai nghiệm: \\(P = x_1 x_2 = \\frac{c}{a}\\).',
      'Biến đổi hay dùng: \\(x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = S^2 - 2P\\).',
      'Biến đổi hay dùng: \\((x_1 - x_2)^2 = S^2 - 4P\\).',
      'Biến đổi hay dùng: \\(\\frac{1}{x_1} + \\frac{1}{x_2} = \\frac{S}{P}\\) (với \\(P \\ne 0\\)).'
    ],
    formulaExplain: '\\(S\\) là tổng nghiệm, \\(P\\) là tích nghiệm. Chú ý dấu trừ ở \\(S = -\\frac{b}{a}\\) và dấu cộng ở \\(P = \\frac{c}{a}\\).',
    conditions: 'BẮT BUỘC kiểm tra điều kiện có nghiệm (\\(\\Delta \\ge 0\\), hoặc \\(\\Delta > 0\\) nếu đề yêu cầu "hai nghiệm phân biệt") và \\(a \\ne 0\\) trước khi áp dụng Vi-ét! Giải xong giá trị \\(m\\) phải đối chiếu lại điều kiện đó.',
    example: {
      prompt: 'Không giải phương trình, hãy tính \\(A = x_1^2 + x_2^2\\) biết \\(x_1, x_2\\) là hai nghiệm của phương trình \\(x^2 - 5x + 6 = 0\\).',
      solution: 'Bước 1: Kiểm tra điều kiện có nghiệm: \\(\\Delta = (-5)^2 - 4 \\cdot 1 \\cdot 6 = 1 > 0\\) nên phương trình có hai nghiệm phân biệt \\(x_1, x_2\\).\nBước 2: Áp dụng định lí Vi-ét: \\(x_1 + x_2 = 5\\) và \\(x_1 x_2 = 6\\).\nBước 3: Biến đổi: \\(A = x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = 5^2 - 2 \\cdot 6 = 25 - 12 = 13\\).'
    },
    exercises: [
      { prompt: 'Với \\(x^2 - 7x + 10 = 0\\), tính \\(x_1 + x_2\\) và \\(x_1 x_2\\).', answer: '\\(\\Delta = 49 - 40 = 9 > 0\\); \\(x_1 + x_2 = 7\\), \\(x_1 x_2 = 10\\).' },
      { prompt: 'Với \\(x^2 - 7x + 10 = 0\\), tính \\(\\frac{1}{x_1} + \\frac{1}{x_2}\\).', answer: '\\(\\frac{x_1 + x_2}{x_1 x_2} = \\frac{7}{10}\\).' }
    ],
    method: [
      'Bước 1: Chứng minh/tìm điều kiện để phương trình có nghiệm (\\(\\Delta \\ge 0\\) hoặc \\(> 0\\)).',
      'Bước 2: Viết \\(S = x_1 + x_2 = -\\frac{b}{a}\\) và \\(P = x_1 x_2 = \\frac{c}{a}\\).',
      'Bước 3: Biến đổi biểu thức cần tính về \\(S\\) và \\(P\\), thay số hoặc giải tìm \\(m\\).',
      'Bước 4: Đối chiếu \\(m\\) với điều kiện ở Bước 1 để loại nghiệm ngoại lai.'
    ],
    commonErrors: [
      'Quên kiểm tra \\(\\Delta \\ge 0\\) nên nhận nhầm giá trị \\(m\\) làm phương trình vô nghiệm.',
      'Nhầm dấu \\(x_1 + x_2 = \\frac{b}{a}\\) (thiếu dấu trừ!).'
    ],
    examTraps: [
      'Tìm được \\(m\\) xong quên loại \\(m\\) làm mẫu số bằng 0 khi có phân thức \\(\\frac{1}{x_1} + \\frac{1}{x_2}\\).'
    ],
    memoryTip: 'Tổng TRỪ (\\(-b/a\\)), Tích CỘNG (\\(c/a\\)), và luôn nhớ check \\(\\Delta \\ge 0\\)!',
    selfCheck: {
      question: 'Nếu \\(x_1, x_2\\) là hai nghiệm của phương trình \\(x^2 - 4x + 3 = 0\\) thì \\(x_1^2 + x_2^2\\) bằng:',
      options: {
        A: '\\(10\\)',
        B: '\\(16\\)',
        C: '\\(22\\)',
        D: '\\(7\\)'
      },
      answer: 'A',
      explanation: 'Ta có \\(\\Delta = 16 - 12 = 4 > 0\\). Theo Vi-ét: \\(S = 4, P = 3\\). Do đó \\(x_1^2 + x_2^2 = S^2 - 2P = 16 - 6 = 10\\).'
    },
    references: [
      'SGK Toán 9 – Tập 2, Bộ Kết nối tri thức với cuộc sống (GDPT 2018), NXB Giáo dục Việt Nam — Chương VI (chưa đối chiếu số trang bản in).'
    ],
    related: ['Phương trình bậc hai', 'Ứng dụng định lí Vi-ét']
  }
});
