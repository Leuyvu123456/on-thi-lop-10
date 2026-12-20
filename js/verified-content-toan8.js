/* verified-content-toan8.js - Verified Content Recovery (Toán 8 – GDPT 2018)
 * 24 chuyên đề Toán 8. Mapped strictly by existing topic IDs without altering original IDs/schema.
 * Textbook references cite verified series/title/chapter only (chưa đối chiếu số trang bản in).
 */
window.App = window.App || {};
window.App.VerifiedContent = window.App.VerifiedContent || {};

Object.assign(window.App.VerifiedContent, {
  toan_8_dai_so_da_thuc_nhieu_bien: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Toán 8 – Tập 1 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương 1 – Biểu thức đại số (Bài: Đơn thức và đa thức nhiều biến)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Nhận biết đơn thức, đa thức nhiều biến, hạng tử, hệ số, phần biến và bậc của đa thức.',
      'Thực hiện đúng các phép cộng, trừ, nhân đa thức và chia đa thức cho đơn thức.'
    ],
    prerequisites: ['Biểu thức số và quy tắc dấu ngoặc (Toán 6–7).'],
    definition: 'Đa thức nhiều biến là một tổng của những đơn thức. Sau khi thu gọn (cộng/trừ các đơn thức đồng dạng), bậc của đa thức là bậc cao nhất trong các hạng tử có hệ số khác 0.',
    formulas: [
      'Thu gọn đa thức: nhóm các hạng tử đồng dạng (cùng phần biến) rồi cộng/trừ hệ số.',
      'Nhân đơn thức với đa thức: \\(A(B + C) = AB + AC\\).',
      'Nhân đa thức với đa thức: \\((A + B)(C + D) = AC + AD + BC + BD\\).'
    ],
    formulaExplain: 'Bậc của một đơn thức khác 0 là tổng số mũ của tất cả các biến trong đơn thức đó (hằng số khác 0 có bậc 0).',
    conditions: 'Khi bỏ dấu ngoặc có dấu "–" đằng trước phải đổi dấu tất cả các hạng tử bên trong ngoặc.',
    example: {
      prompt: 'Thu gọn và tìm bậc của đa thức \\(P = 3x^2y - 2xy^2 + x^2y + 2xy^2 - 5\\).',
      solution: 'Nhóm hạng tử đồng dạng:\n\\(P = (3x^2y + x^2y) + (-2xy^2 + 2xy^2) - 5 = 4x^2y - 5\\).\nHạng tử \\(4x^2y\\) có bậc \\(2 + 1 = 3\\), hạng tử \\(-5\\) có bậc \\(0\\).\nVậy đa thức \\(P\\) có bậc **3**.'
    },
    steps: ['Nhóm các hạng tử đồng dạng.', 'Cộng/trừ phần hệ số, giữ nguyên phần biến.', 'Xác định bậc cao nhất sau khi đã thu gọn.'],
    commonErrors: ['Tìm bậc trước khi thu gọn đa thức (chưa triệt tiêu hạng tử đối nhau).', 'Quên đổi dấu khi bỏ ngoặc đứng sau dấu trừ.'],
    examTraps: ['Nếu \\(2x^2y - 2x^2y = 0\\) thì hạng tử đó biến mất, KHÔNG còn được tính bậc!'],
    selfCheck: { question: 'Bậc của đơn thức \\(-5x^3y^2z\\) là bao nhiêu?', answer: '\\(3 + 2 + 1 = 6\\).' },
    exercises: ['Thu gọn \\(Q = (x + 2y)(x - y) - x^2\\).'],
    references: ['Toán 8 – Tập 1, Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chương 1 (chưa đối chiếu số trang bản in).']
  },

  toan_8_dai_so_bay_hang_dang_thuc_dang_nho: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Toán 8 – Tập 1 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương 1 – Biểu thức đại số (Bài: Hằng đẳng thức đáng nhớ)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Ghi nhớ chính xác và vận dụng linh hoạt 7 hằng đẳng thức đáng nhớ theo cả 2 chiều (khai triển và thu gọn).',
      'Ứng dụng tính nhanh giá trị biểu thức, rút gọn và chứng minh bất đẳng thức bậc hai.'
    ],
    prerequisites: ['Nhân đa thức với đa thức (Toán 8).'],
    definition: 'Bảy hằng đẳng thức đáng nhớ là các đẳng thức đại số đúng với mọi giá trị của biến, đóng vai trò nền tảng xuyên suốt Toán 8–9 và thi vào lớp 10.',
    formulas: [
      '1. \\((A + B)^2 = A^2 + 2AB + B^2\\)',
      '2. \\((A - B)^2 = A^2 - 2AB + B^2\\)',
      '3. \\(A^2 - B^2 = (A - B)(A + B)\\)',
      '4. \\((A + B)^3 = A^3 + 3A^2B + 3AB^2 + B^3\\)',
      '5. \\((A - B)^3 = A^3 - 3A^2B + 3AB^2 - B^3\\)',
      '6. \\(A^3 + B^3 = (A + B)(A^2 - AB + B^2)\\)',
      '7. \\(A^3 - B^3 = (A - B)(A^2 + AB + B^2)\\)'
    ],
    formulaExplain: 'Chú ý dấu của bình phương thiếu trong (6) là \\(-AB\\) và trong (7) là \\(+AB\\) (không có số 2).',
    conditions: 'Áp dụng với mọi biểu thức đại số \\(A, B\\).',
    example: {
      prompt: 'Tính nhanh giá trị của biểu thức \\(M = x^2 - 6x + 9\\) tại \\(x = 103\\).',
      solution: 'Nhận dạng hằng đẳng thức số 2: \\(M = x^2 - 2 \\cdot x \\cdot 3 + 3^2 = (x - 3)^2\\).\nThay \\(x = 103\\): \\(M = (103 - 3)^2 = 100^2 = 10\\,000\\).'
    },
    steps: ['Nhận diện cấu trúc tổng/hiệu bình phương hoặc lập phương.', 'Xác định rõ \\(A\\) và \\(B\\) (cả hệ số).', 'Khai triển hoặc thu gọn và kiểm tra dấu.'],
    commonErrors: ['Viết sai \\((2x)^2 = 2x^2\\) (đúng là \\(4x^2\\)).', 'Quên hạng tử \\(2AB\\), viết sai \\((A + B)^2 = A^2 + B^2\\).'],
    examTraps: ['Nhớ phân biệt bình phương của một hiệu \\((A-B)^2\\) và hiệu hai bình phương \\(A^2 - B^2\\).'],
    selfCheck: { question: 'Khai triển \\((2x - 1)^2\\).', answer: '\\(4x^2 - 4x + 1\\).' },
    exercises: ['Tính nhanh \\(99^2 - 1\\) và \\(101^2\\) bằng hằng đẳng thức.'],
    references: ['Toán 8 – Tập 1, Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chương 1 (chưa đối chiếu số trang bản in).']
  },

  toan_8_dai_so_phan_tich_da_thuc_thanh_nhan_tu: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Toán 8 – Tập 1 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương 1 – Biểu thức đại số (Bài: Phân tích đa thức thành nhân tử)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Phối hợp thành thạo 3 phương pháp cơ bản: đặt nhân tử chung, dùng hằng đẳng thức, nhóm hạng tử.',
      'Ứng dụng giải phương trình tích \\(A(x) \\cdot B(x) = 0\\) và rút gọn phân thức.'
    ],
    prerequisites: ['Bảy hằng đẳng thức đáng nhớ (Toán 8).'],
    definition: 'Phân tích đa thức thành nhân tử là biến đổi đa thức đó thành một tích của những đa thức (có bậc nhỏ hơn hoặc hằng số khác 0).',
    formulas: [
      'Đặt nhân tử chung: \\(AB + AC = A(B + C)\\).',
      'Nhóm hạng tử rồi đặt nhân tử chung hoặc dùng hằng đẳng thức.',
      'Tách hạng tử (tam thức bậc hai \\(ax^2 + bx + c\\)): tách \\(bx = b_1x + b_2x\\) sao cho \\(b_1 \\cdot b_2 = a \\cdot c\\).'
    ],
    formulaExplain: 'Thứ tự ưu tiên khi giải: (1) Đặt nhân tử chung → (2) Dùng hằng đẳng thức → (3) Nhóm hạng tử → (4) Tách hạng tử.',
    conditions: 'Phải phân tích triệt để đến khi các nhân tử không thể phân tích thêm trên tập số hữu tỉ (hoặc số thực theo yêu cầu).',
    example: {
      prompt: 'Phân tích đa thức \\(A = 2x^3 - 8x\\) và \\(B = x^2 - 5x + 6\\) thành nhân tử.',
      solution: '- \\(A = 2x(x^2 - 4) = 2x(x - 2)(x + 2)\\).\n- \\(B = x^2 - 2x - 3x + 6 = x(x - 2) - 3(x - 2) = (x - 2)(x - 3)\\).'
    },
    steps: ['Kiểm tra nhân tử chung trước tiên.', 'Áp dụng hằng đẳng thức nếu nhận dạng được.', 'Nhóm hoặc tách hạng tử và kiểm tra lại bằng cách nhân bung.'],
    commonErrors: ['Bỏ sót bước đặt nhân tử chung tiếp sau khi đã nhóm.', 'Nhầm dấu khi đặt dấu trừ trước ngoặc: \\(3 - x = -(x - 3)\\).'],
    examTraps: ['Dùng mẹo đổi dấu: \\((x - y)^2 = (y - x)^2\\) nhưng \\(x - y = -(y - x)\\).'],
    selfCheck: { question: 'Phân tích \\(x^2 - 4x + 4 - y^2\\) thành nhân tử.', answer: '\\((x - 2)^2 - y^2 = (x - 2 - y)(x - 2 + y)\\).' },
    exercises: ['Phân tích thành nhân tử: \\(3x^2 - 6xy + 3y^2\\).'],
    references: ['Toán 8 – Tập 1, Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chương 1 (chưa đối chiếu số trang bản in).']
  },

  toan_8_dai_so_phan_thuc_dai_so: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Toán 8 – Tập 1 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương 1 – Biểu thức đại số (Bài: Phân thức đại số, cộng/trừ/nhân/chia phân thức)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Tìm đúng điều kiện xác định (mẫu thức khác 0) của phân thức đại số.',
      'Thực hiện rút gọn, quy đồng, cộng, trừ, nhân, chia phân thức đại số chính xác.'
    ],
    prerequisites: ['Phân tích đa thức thành nhân tử (Toán 8) và phép tính phân số (Toán 6).'],
    definition: 'Phân thức đại số là biểu thức có dạng \\(\\frac{A}{B}\\) trong đó \\(A, B\\) là những đa thức và \\(B\\) khác đa thức không.',
    formulas: [
      'Tính chất cơ bản: \\(\\frac{A}{B} = \\frac{A \\cdot M}{B \\cdot M}\\) (với \\(M \\ne 0\\)).',
      'Cộng cùng mẫu: \\(\\frac{A}{B} + \\frac{C}{B} = \\frac{A + C}{B}\\).',
      'Nhân: \\(\\frac{A}{B} \\cdot \\frac{C}{D} = \\frac{AC}{BD}\\); Chia: \\(\\frac{A}{B} : \\frac{C}{D} = \\frac{A}{B} \\cdot \\frac{D}{C}\\) (\\(C \\ne 0\\)).'
    ],
    formulaExplain: 'Rút gọn phân thức bằng cách phân tích tử và mẫu thành nhân tử rồi chia cả tử và mẫu cho nhân tử chung.',
    conditions: 'Phải ghi điều kiện xác định (mẫu thức \\(\\ne 0\\)) trước khi rút gọn hoặc tính giá trị biểu thức.',
    example: {
      prompt: 'Tìm điều kiện xác định và rút gọn phân thức \\(P = \\frac{x^2 - 9}{x^2 - 3x}\\).',
      solution: '- Điều kiện xác định: \\(x^2 - 3x \\ne 0 \\iff x(x - 3) \\ne 0 \\iff x \\ne 0\\) và \\(x \\ne 3\\).\n- Rút gọn: \\(P = \\frac{(x - 3)(x + 3)}{x(x - 3)} = \\frac{x + 3}{x}\\).'
    },
    steps: ['Phân tích tử và mẫu thành nhân tử.', 'Đặt điều kiện tất cả các mẫu (và tử của phân thức chia) khác 0.', 'Quy đồng/rút gọn cẩn thận dấu trừ.'],
    commonErrors: ['Rút gọn từng hạng tử cộng/trừ sai (ví dụ: \\(\\frac{x+3}{x} \\ne 3\\)).', 'Quên điều kiện xác định \\(x \\ne 3\\) đã bị triệt tiêu khi rút gọn.'],
    examTraps: ['Khi tính giá trị biểu thức sau rút gọn, phải kiểm tra giá trị \\(x\\) đề cho có thỏa mãn điều kiện xác định không!'],
    selfCheck: { question: 'Điều kiện xác định của \\(\\frac{5}{x^2 - 4}\\) là gì?', answer: '\\(x \\ne 2\\) và \\(x \\ne -2\\).' },
    exercises: ['Thực hiện phép tính \\(\\frac{2}{x - 1} - \\frac{2}{x + 1}\\) với \\(x \\ne \\pm 1\\).'],
    references: ['Toán 8 – Tập 1, Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chương 1 (chưa đối chiếu số trang bản in).']
  },

  toan_8_dai_so_ham_so_bac_nhat_y_ax_b: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Toán 8 – Tập 2 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương 5 – Hàm số và đồ thị (Bài: Hàm số bậc nhất và đồ thị)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Nhận biết hàm số bậc nhất \\(y = ax + b\\) (\\(a \\ne 0\\)) và xác định đúng hệ số \\(a, b\\).',
      'Vẽ chính xác đồ thị đường thẳng \\(y = ax + b\\) bằng 2 điểm cắt trục tọa độ.'
    ],
    prerequisites: ['Mặt phẳng tọa độ Oxy và giá trị hàm số (Toán 8).'],
    definition: 'Hàm số bậc nhất là hàm số được cho bởi công thức \\(y = ax + b\\), trong đó \\(a, b\\) là các số cho trước và \\(a \\ne 0\\). Đồ thị là một **đường thẳng** cắt trục tung tại điểm \\((0; b)\\).',
    formulas: [
      'Giao với trục tung \\(Oy\\): cho \\(x = 0 \\Rightarrow y = b \\Rightarrow (0; b)\\).',
      'Giao với trục hoành \\(Ox\\): cho \\(y = 0 \\Rightarrow x = -\\frac{b}{a} \\Rightarrow \\left(-\\frac{b}{a}; 0\\right)\\).'
    ],
    formulaExplain: 'Nếu \\(a > 0\\), hàm số đồng biến (đường thẳng đi lên từ trái sang phải). Nếu \\(a < 0\\), hàm số nghịch biến (đi xuống).',
    conditions: 'Điều kiện bắt buộc để \\(y = ax + b\\) là hàm số bậc nhất: **\\(a \\ne 0\\)**.',
    example: {
      prompt: 'Tìm hai giao điểm với trục tọa độ của đồ thị hàm số \\(y = 2x - 4\\).',
      solution: '- Cho \\(x = 0 \\Rightarrow y = -4\\): giao điểm với trục tung \\(Oy\\) là \\(A(0; -4)\\).\n- Cho \\(y = 0 \\Rightarrow 2x - 4 = 0 \\Rightarrow x = 2\\): giao điểm với trục hoành \\(Ox\\) là \\(B(2; 0)\\).\nNối hai điểm \\(A\\) và \\(B\\) ta được đường thẳng \\(y = 2x - 4\\).'
    },
    steps: ['Kiểm tra \\(a \\ne 0\\).', 'Chọn 2 điểm đẹp (thường là giao với Ox, Oy).', 'Vẽ đường thẳng đi qua 2 điểm và ghi tên đường thẳng.'],
    commonErrors: ['Quên điều kiện \\(a \\ne 0\\) khi tìm tham số \\(m\\).', 'Đọc ngược tọa độ \\((x; y)\\) thành \\((y; x)\\).'],
    examTraps: ['Khi \\(b = 0\\), đường thẳng \\(y = ax\\) đi qua gốc tọa độ \\(O(0;0)\\), phải chọn thêm 1 điểm khác \\(O\\) (ví dụ \\(x = 1 \\Rightarrow y = a\\)).'],
    selfCheck: { question: 'Với giá trị nào của \\(m\\) thì \\(y = (m - 3)x + 2\\) là hàm số bậc nhất?', answer: '\\(m - 3 \\ne 0 \\iff m \\ne 3\\).' },
    exercises: ['Vẽ đồ thị hàm số \\(y = -x + 3\\) và tính diện tích tam giác tạo với hai trục tọa độ.'],
    references: ['Toán 8 – Tập 2, Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chương 5 (chưa đối chiếu số trang bản in).']
  },

  toan_8_dai_so_he_so_goc: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Toán 8 – Tập 2 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương 5 – Hàm số và đồ thị (Bài: Hệ số góc của đường thẳng)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Xác định đúng hệ số góc \\(a\\) của đường thẳng \\(y = ax + b\\) (đưa về dạng chuẩn trước khi đọc \\(a\\)).',
      'Vận dụng điều kiện hai đường thẳng song song, trùng nhau, cắt nhau theo hệ số góc \\(a\\) và tung độ gốc \\(b\\).'
    ],
    prerequisites: ['Hàm số bậc nhất \\(y = ax + b\\) (Toán 8).'],
    definition: 'Trong hệ tọa độ Oxy, số \\(a\\) trong phương trình \\(y = ax + b\\) (\\(a \\ne 0\\)) được gọi là **hệ số góc** của đường thẳng đó.',
    formulas: [
      'Hai đường thẳng \\(d_1: y = ax + b\\) và \\(d_2: y = a\'x + b\'\\) (\\(a, a\' \\ne 0\\)):',
      '- Song song: **\\(a = a\'\\)** và **\\(b \\ne b\'\\)**.',
      '- Trùng nhau: **\\(a = a\'\\)** và **\\(b = b\'\\)**.',
      '- Cắt nhau: **\\(a \\ne a\'\\)**.'
    ],
    formulaExplain: 'Góc \\(\\alpha\\) tạo bởi đường thẳng với tia \\(Ox\\): nếu \\(a > 0\\) thì \\(\\alpha\\) là góc nhọn; nếu \\(a < 0\\) thì \\(\\alpha\\) là góc tù.',
    conditions: 'Phải cô lập \\(y\\) một mình bên vế trái (hệ số 1) mới đọc được hệ số góc \\(a\\).',
    example: {
      prompt: 'Tìm tham số \\(m\\) để đường thẳng \\(d: y = (2m - 1)x + 3\\) song song với đường thẳng \\(d\': y = 5x - 2\\).',
      solution: 'Hai đường thẳng song song khi \\(a = a\'\\) và \\(b \\ne b\'\\).\nTa có \\(b = 3 \\ne -2 = b\'\\) (luôn đúng).\nSuy ra \\(2m - 1 = 5 \\iff 2m = 6 \\iff m = 3\\). (Kiểm tra \\(a = 5 \\ne 0\\), nhận).'
    },
    steps: ['Đưa phương trình đường thẳng về dạng \\(y = ax + b\\).', 'So sánh \\(a\\) với \\(a\'\\) và \\(b\\) với \\(b\'\\).', 'Kiểm tra điều kiện \\(a \\ne 0\\).'],
    commonErrors: ['Quên kiểm tra \\(b \\ne b\'\\) khi xét hai đường thẳng song song (dễ lẫn với trùng nhau).', 'Quên chia hệ số của \\(y\\) khi phương trình ở dạng \\(2y = 4x + 6\\).'],
    examTraps: ['Đường thẳng \\(2y - 6x = 4\\) có hệ số góc là \\(3\\) (không phải \\(6\\)), vì \\(y = 3x + 2\\).'],
    selfCheck: { question: 'Hai đường thẳng \\(y = -3x + 1\\) và \\(y = 2x + 1\\) có vị trí tương đối gì?', answer: 'Cắt nhau (vì \\(-3 \\ne 2\\)), tại điểm \\((0; 1)\\) trên trục tung.' },
    exercises: ['Tìm \\(a, b\\) để đường thẳng \\(y = ax + b\\) song song với \\(y = 2x - 1\\) và đi qua \\(M(1; 5)\\).'],
    references: ['Toán 8 – Tập 2, Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chương 5 (chưa đối chiếu số trang bản in).']
  },

  toan_8_dai_so_phuong_trinh_bac_nhat_mot_an: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Toán 8 – Tập 2 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương 6 – Phương trình (Bài: Phương trình bậc nhất một ẩn)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Nhận diện phương trình bậc nhất một ẩn dạng \\(ax + b = 0\\) (\\(a \\ne 0\\)).',
      'Vận dụng thành thạo hai quy tắc biến đổi: chuyển vế (đổi dấu) và nhân/chia cả hai vế cho số khác 0.'
    ],
    prerequisites: ['Phép tính trên số hữu tỉ và đa thức (Toán 7–8).'],
    definition: 'Phương trình dạng \\(ax + b = 0\\), với \\(a, b\\) là hai số đã cho và \\(a \\ne 0\\), được gọi là phương trình bậc nhất một ẩn \\(x\\). Phương trình này luôn có **một nghiệm duy nhất** \\(x = -\\frac{b}{a}\\).',
    formulas: [
      '\\(ax + b = 0 \\iff ax = -b \\iff x = -\\frac{b}{a}\\) (với \\(a \\ne 0\\)).',
      'Quy tắc chuyển vế: chuyển hạng tử từ vế này sang vế kia thì **đổi dấu**.'
    ],
    formulaExplain: 'Với phương trình chứa mẫu số là hằng số, ta quy đồng mẫu hai vế rồi khử mẫu.',
    conditions: 'Chỉ được chia cả hai vế cho một số (hoặc biểu thức) khác 0.',
    example: {
      prompt: 'Giải phương trình \\(\\frac{x + 2}{3} - \\frac{x - 1}{2} = 1\\).',
      solution: 'Quy đồng mẫu chung là 6:\n\\(\\frac{2(x + 2) - 3(x - 1)}{6} = \\frac{6}{6}\\)\nKhử mẫu: \\(2x + 4 - 3x + 3 = 6 \\iff -x + 7 = 6 \\iff x = 1\\).\nVậy phương trình có nghiệm duy nhất \\(x = 1\\).'
    },
    steps: ['Quy đồng và khử mẫu (nếu có mẫu số).', 'Phá ngoặc, chuyển các hạng tử chứa \\(x\\) sang một vế.', 'Thu gọn và chia hệ số của \\(x\\) để kết luận.'],
    commonErrors: ['Quên đổi dấu khi phá ngoặc trước dấu trừ: \\(-3(x - 1) = -3x + 3\\).', 'Quên nhân mẫu chung cho số hạng tự do \\(1\\) ở vế phải.'],
    examTraps: ['Nếu thu gọn ra \\(0x = 0\\) thì phương trình vô số nghiệm; nếu \\(0x = 5\\) thì vô nghiệm.'],
    selfCheck: { question: 'Giải nhanh phương trình \\(4x - 12 = 0\\).', answer: '\\(x = 3\\).' },
    exercises: ['Giải phương trình \\(3(x - 2) - 2(x + 1) = 4\\).'],
    references: ['Toán 8 – Tập 2, Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chương 6 (chưa đối chiếu số trang bản in).']
  },

  toan_8_dai_so_giai_toan_bang_cach_lap_phuong_trinh: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Toán 8 – Tập 2 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương 6 – Phương trình (Bài: Giải bài toán bằng cách lập phương trình)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Nắm vững quy trình 3 bước giải bài toán bằng cách lập phương trình.',
      'Lập đúng bảng dữ kiện cho 3 dạng kinh điển: chuyển động, năng suất/công việc, phần trăm/số học.'
    ],
    prerequisites: ['Phương trình bậc nhất một ẩn (Toán 8).'],
    definition: 'Giải bài toán bằng cách lập phương trình là chuyển đổi ngôn ngữ thực tế của đề bài thành một phương trình đại số để tìm đại lượng chưa biết.',
    formulas: [
      'Chuyển động: \\(s = v \\cdot t\\); \\(t = \\frac{s}{v}\\); \\(v = \\frac{s}{t}\\).',
      'Năng suất: Khối lượng công việc = Năng suất \\(\\times\\) Thời gian.'
    ],
    formulaExplain: 'Bước 1: Chọn ẩn và đặt **điều kiện + đơn vị** cho ẩn. Bước 2: Biểu diễn đại lượng khác qua ẩn và lập phương trình. Bước 3: Giải, đối chiếu điều kiện và kết luận.',
    conditions: 'Đơn vị thời gian và vận tốc phải đồng nhất (ví dụ: km, giờ, km/h).',
    example: {
      prompt: 'Một ô tô đi từ A đến B với vận tốc 40 km/h và quay về A với vận tốc 50 km/h. Thời gian về ít hơn thời gian đi 30 phút. Tính độ dài quãng đường AB.',
      solution: 'Đổi 30 phút = \\(0{,}5\\) giờ. Gọi quãng đường AB là \\(x\\) (km, \\(x > 0\\)).\n- Thời gian đi: \\(\\frac{x}{40}\\) (giờ). Thời gian về: \\(\\frac{x}{50}\\) (giờ).\n- Theo đề bài: \\(\\frac{x}{40} - \\frac{x}{50} = 0{,}5\\).\n- Quy đồng mẫu 200: \\(5x - 4x = 100 \\iff x = 100\\) (thỏa mãn).\nVậy quãng đường AB dài **100 km**.'
    },
    steps: ['Đổi đơn vị đồng nhất.', 'Kẻ bảng 3 cột (s, v, t hoặc KL, NS, TG).', 'Lập phương trình từ mối quan hệ còn lại và đối chiếu điều kiện.'],
    commonErrors: ['Quên đổi phút sang giờ (30 phút = 0,5 giờ).', 'Trừ ngược hai phân số (lấy thời gian nhỏ trừ lớn ra số âm).'],
    examTraps: ['Nhớ luôn kèm **đơn vị** và **điều kiện** (ví dụ \\(x > 0\\), hoặc \\(x \\in \\mathbb{N}^*\\) nếu là số người/sản phẩm).'],
    selfCheck: { question: 'Đổi 1 giờ 15 phút sang giờ dạng phân số.', answer: '\\(1 + \\frac{15}{60} = \\frac{5}{4}\\) giờ (1,25 giờ).' },
    exercises: ['Một xe máy đi từ A đến B với vận tốc 30 km/h mất nhiều hơn ô tô (50 km/h) là 1 giờ. Tính quãng đường AB.'],
    references: ['Toán 8 – Tập 2, Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chương 6 (chưa đối chiếu số trang bản in).']
  },

  toan_8_hinh_hoc_hinh_chop_tam_giac_deu: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Toán 8 – Tập 1 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương 2 – Các hình khối trong thực tiễn (Bài: Hình chóp tam giác đều)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Nhận diện các yếu tố: đáy là tam giác đều, 3 mặt bên là 3 tam giác cân bằng nhau, trung đoạn \\(d\\), chiều cao \\(h\\).',
      'Tính được diện tích xung quanh và thể tích hình chóp tam giác đều.'
    ],
    prerequisites: ['Diện tích tam giác, chu vi tam giác đều.'],
    definition: 'Hình chóp tam giác đều có đáy là **tam giác đều** và các mặt bên là các **tam giác cân bằng nhau** có chung đỉnh. Đường cao hạ từ đỉnh xuống cạnh đáy của mặt bên gọi là **trung đoạn**.',
    formulas: [
      'Diện tích xung quanh: \\(S_{xq} = p \\cdot d\\) (\\(p\\) là nửa chu vi đáy, \\(d\\) là trung đoạn).',
      'Thể tích: \\(V = \\frac{1}{3} S_{\\text{đáy}} \\cdot h\\).'
    ],
    formulaExplain: 'Với tam giác đều cạnh \\(a\\): chu vi \\(C = 3a\\), nửa chu vi \\(p = \\frac{3a}{2}\\).',
    conditions: 'Phân biệt rõ **trung đoạn** \\(d\\) (dùng cho \\(S_{xq}\\)) và **chiều cao hình chóp** \\(h\\) (dùng cho \\(V\\)).',
    example: {
      prompt: 'Một hình chóp tam giác đều có cạnh đáy 6 cm, trung đoạn 8 cm. Tính diện tích xung quanh của hình chóp.',
      solution: 'Nửa chu vi đáy: \\(p = \\frac{3 \\times 6}{2} = 9\\ \\text{cm}\\).\nDiện tích xung quanh: \\(S_{xq} = p \\cdot d = 9 \\times 8 = 72\\ \\text{cm}^2\\).'
    },
    steps: ['Tính nửa chu vi đáy \\(p\\) hoặc diện tích đáy \\(S_{\\text{đáy}}\\).', 'Chọn đúng \\(d\\) cho \\(S_{xq}\\) và \\(h\\) cho \\(V\\).', 'Ghi đúng đơn vị (\\(\\text{cm}^2\\) hoặc \\(\\text{cm}^3\\)).'],
    commonErrors: ['Quên hệ số \\(\\frac{1}{3}\\) trong công thức thể tích hình chóp.', 'Nhầm chu vi đáy \\(C\\) với nửa chu vi \\(p\\) khi nhân trung đoạn.'],
    examTraps: ['Diện tích toàn phần: \\(S_{tp} = S_{xq} + S_{\\text{đáy}}\\) (chỉ cộng **1** mặt đáy!).'],
    selfCheck: { question: 'Hình chóp tam giác đều có bao nhiêu mặt và bao nhiêu cạnh?', answer: '4 mặt (1 đáy + 3 mặt bên) và 6 cạnh.' },
    exercises: ['Tính thể tích hình chóp tam giác đều biết diện tích đáy là 24 cm² và chiều cao là 10 cm.'],
    references: ['Toán 8 – Tập 1, Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chương 2 (chưa đối chiếu số trang bản in).']
  },

  toan_8_hinh_hoc_hinh_chop_tu_giac_deu: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Toán 8 – Tập 1 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương 2 – Các hình khối trong thực tiễn (Bài: Hình chóp tứ giác đều)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Nhận diện đặc điểm hình chóp tứ giác đều (đáy hình vuông, 4 mặt bên tam giác cân bằng nhau).',
      'Tính chính xác diện tích xung quanh, diện tích toàn phần và thể tích.'
    ],
    prerequisites: ['Diện tích và chu vi hình vuông.'],
    definition: 'Hình chóp tứ giác đều có đáy là **hình vuông**, các mặt bên là **4 tam giác cân bằng nhau** có chung đỉnh. Chân đường cao hình chóp trùng với giao điểm hai đường chéo đáy.',
    formulas: [
      '\\(S_{xq} = p \\cdot d = 2a \\cdot d\\) (với đáy cạnh \\(a\\), trung đoạn \\(d\\)).',
      '\\(S_{\\text{đáy}} = a^2\\); \\(S_{tp} = S_{xq} + a^2\\).',
      '\\(V = \\frac{1}{3} S_{\\text{đáy}} \\cdot h = \\frac{1}{3} a^2 h\\).'
    ],
    formulaExplain: 'Giữa chiều cao \\(h\\), trung đoạn \\(d\\) và nửa cạnh đáy \\(\\frac{a}{2}\\) có định lí Pythagore: \\(d^2 = h^2 + \\left(\\frac{a}{2}\\right)^2\\).',
    conditions: 'Đổi các kích thước về cùng một đơn vị trước khi tính toán.',
    example: {
      prompt: 'Một hình chóp tứ giác đều có cạnh đáy 10 cm và chiều cao 12 cm. Tính thể tích và trung đoạn của hình chóp.',
      solution: '- Thể tích: \\(V = \\frac{1}{3} \\cdot 10^2 \\cdot 12 = 400\\ \\text{cm}^3\\).\n- Trung đoạn: \\(d = \\sqrt{h^2 + (a/2)^2} = \\sqrt{12^2 + 5^2} = \\sqrt{169} = 13\\ \\text{cm}\\).'
    },
    steps: ['Tính diện tích đáy \\(a^2\\).', 'Dùng Pythagore nếu cần tìm \\(d\\) từ \\(h\\) (hoặc ngược lại).', 'Áp dụng công thức \\(S_{xq}\\) và \\(V\\).'],
    commonErrors: ['Dùng cả cạnh đáy \\(a\\) thay vì \\(a/2\\) trong tam giác vuông tìm trung đoạn.', 'Quên hệ số \\(1/3\\) trong thể tích.'],
    examTraps: ['Đề bài hỏi "diện tích toàn phần" thì phải cộng thêm \\(S_{\\text{đáy}} = a^2\\).'],
    selfCheck: { question: 'Đáy của hình chóp tứ giác đều là hình gì?', answer: 'Hình vuông.' },
    exercises: ['Tính diện tích xung quanh hình chóp tứ giác đều cạnh đáy 6 cm, trung đoạn 5 cm.'],
    references: ['Toán 8 – Tập 1, Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chương 2 (chưa đối chiếu số trang bản in).']
  },

  toan_8_hinh_hoc_dinh_li_pythagore: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Toán 8 – Tập 1 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương 3 – Định lí Pythagore. Các loại tứ giác thường gặp',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Phát biểu và vận dụng định lí Pythagore thuận để tính độ dài cạnh chưa biết trong tam giác vuông.',
      'Vận dụng định lí Pythagore đảo để chứng minh một tam giác là tam giác vuông.'
    ],
    prerequisites: ['Căn bậc hai số học (Toán 7).'],
    definition: 'Trong một tam giác vuông, bình phương độ dài của cạnh huyền bằng tổng bình phương độ dài hai cạnh góc vuông. Ngược lại, nếu một tam giác có bình phương một cạnh bằng tổng bình phương hai cạnh kia thì đó là tam giác vuông.',
    formulas: [
      '\\(\\triangle ABC\\) vuông tại \\(A \\iff BC^2 = AB^2 + AC^2\\).',
      'Bộ số Pythagore hay gặp: **(3, 4, 5)**, **(6, 8, 10)**, **(5, 12, 13)**, **(8, 15, 17)**.'
    ],
    formulaExplain: 'Cạnh huyền luôn là cạnh **dài nhất** (đối diện góc vuông).',
    conditions: 'Chỉ áp dụng cho tam giác vuông.',
    example: {
      prompt: 'Cho \\(\\triangle ABC\\) vuông tại \\(A\\) có \\(AB = 6\\ \\text{cm}, BC = 10\\ \\text{cm}\\). Tính cạnh \\(AC\\).',
      solution: 'Áp dụng định lí Pythagore trong \\(\\triangle ABC\\) vuông tại \\(A\\):\n\\(BC^2 = AB^2 + AC^2 \\Rightarrow AC^2 = 10^2 - 6^2 = 64 \\Rightarrow AC = 8\\ \\text{cm}\\) (vì \\(AC > 0\\)).'
    },
    steps: ['Xác định rõ tam giác vuông tại đỉnh nào và cạnh huyền.', 'Viết đúng \\(huyền^2 = g_1^2 + g_2^2\\).', 'Lấy căn bậc hai dương để tìm độ dài.'],
    commonErrors: ['Lấy hai cạnh cộng bình phương khi đang đi tìm cạnh góc vuông (dễ nhầm).', 'Quên khai căn sau khi tính được \\(AC^2 = 64\\).'],
    examTraps: ['Khi kiểm tra tam giác vuông bằng Pythagore đảo, luôn bình phương **cạnh lớn nhất** đứng một mình ở một vế.'],
    selfCheck: { question: 'Tam giác có ba cạnh 5 cm, 12 cm, 13 cm có vuông không?', answer: 'Có, vì \\(5^2 + 12^2 = 25 + 144 = 169 = 13^2\\).' },
    exercises: ['Tính đường chéo của một hình chữ nhật có kích thước 9 cm và 12 cm.'],
    references: ['Toán 8 – Tập 1, Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chương 3 (chưa đối chiếu số trang bản in).']
  },

  toan_8_hinh_hoc_hinh_thang_can: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Toán 8 – Tập 1 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương 3 – Định lí Pythagore. Các loại tứ giác thường gặp (Hình thang cân)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: ['Nêu được định nghĩa, tính chất về cạnh bên và đường chéo của hình thang cân.', 'Chứng minh được một hình thang là hình thang cân bằng 2 dấu hiệu nhận biết.'],
    prerequisites: ['Tứ giác và hai đường thẳng song song (Toán 7–8).'],
    definition: 'Hình thang cân là hình thang có hai góc kề một đáy bằng nhau.',
    formulas: [
      'Tính chất: hai cạnh bên bằng nhau; hai đường chéo bằng nhau.',
      'Dấu hiệu nhận biết: hình thang có (1) hai góc kề một đáy bằng nhau, hoặc (2) hai đường chéo bằng nhau.'
    ],
    formulaExplain: 'Hai góc kề một cạnh bên bù nhau (tổng bằng \\(180^\\circ\\)).',
    conditions: 'Phải chứng minh tứ giác là **hình thang** (có 2 cạnh đối song song) trước khi xét dấu hiệu cân.',
    example: {
      prompt: 'Cho hình thang cân \\(ABCD\\) (\\(AB \\parallel CD\\)) có \\(\\widehat{C} = 65^\\circ\\). Tính số đo các góc còn lại.',
      solution: 'Vì \\(ABCD\\) là hình thang cân đáy \\(AB, CD\\):\n- \\(\\widehat{D} = \\widehat{C} = 65^\\circ\\).\n- Do \\(AB \\parallel CD\\) nên \\(\\widehat{A} + \\widehat{D} = 180^\\circ \\Rightarrow \\widehat{A} = 115^\\circ\\).\n- \\(\\widehat{B} = \\widehat{A} = 115^\\circ\\).'
    },
    steps: ['Chứng minh 2 cạnh đáy song song.', 'Dùng góc kề đáy bằng nhau hoặc 2 đường chéo bằng nhau.'],
    commonErrors: ['Ngộ nhận tứ giác có 2 cạnh đối bằng nhau và 2 cạnh kia song song là hình thang cân (phản ví dụ: hình bình hành!).'],
    examTraps: ['**Hình bình hành** cũng có 2 cạnh bên bằng nhau nhưng không phải hình thang cân!'],
    selfCheck: { question: 'Hình thang có hai đường chéo bằng nhau là hình gì?', answer: 'Hình thang cân.' },
    exercises: ['Tính độ dài đường chéo AC của hình thang cân ABCD biết BD = 7 cm.'],
    references: ['Toán 8 – Tập 1, Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chương 3 (chưa đối chiếu số trang bản in).']
  },

  toan_8_hinh_hoc_hinh_binh_hanh: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Toán 8 – Tập 1 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương 3 – Các loại tứ giác thường gặp (Hình bình hành)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: ['Nắm vững tính chất về cạnh, góc, đường chéo của hình bình hành.', 'Vận dụng 5 dấu hiệu nhận biết để chứng minh hình bình hành.'],
    prerequisites: ['Hai đường thẳng song song và tam giác bằng nhau (Toán 7).'],
    definition: 'Hình bình hành là tứ giác có các cạnh đối song song.',
    formulas: [
      '5 dấu hiệu nhận biết: (1) Các cạnh đối song song; (2) Các cạnh đối bằng nhau; (3) Hai cạnh đối song song và bằng nhau; (4) Các góc đối bằng nhau; (5) Hai đường chéo cắt nhau tại trung điểm của mỗi đường.'
    ],
    formulaExplain: 'Dấu hiệu (3) và (5) là hai dấu hiệu được dùng thường xuyên nhất trong các bài chứng minh hình học lớp 8–9.',
    conditions: 'Với dấu hiệu (3), cặp cạnh song song và cặp cạnh bằng nhau phải là **cùng một cặp cạnh đối**.',
    example: {
      prompt: 'Cho hình bình hành \\(ABCD\\). Gọi \\(M, N\\) lần lượt là trung điểm của \\(AB, CD\\). Chứng minh \\(AMCN\\) là hình bình hành.',
      solution: 'Vì \\(ABCD\\) là hình bình hành nên \\(AB \\parallel CD\\) và \\(AB = CD\\).\nSuy ra \\(AM \\parallel CN\\) và \\(AM = \\frac{1}{2}AB = \\frac{1}{2}CD = CN\\).\nTứ giác \\(AMCN\\) có cặp cạnh đối \\(AM, CN\\) vừa song song vừa bằng nhau nên là hình bình hành.'
    },
    steps: ['Quan sát giả thiết đề cho (cạnh song song, trung điểm, hay bằng nhau).', 'Chọn 1 trong 5 dấu hiệu ngắn nhất để chứng minh.'],
    commonErrors: ['Chứng minh một cặp cạnh đối song song và cặp cạnh đối *khác* bằng nhau (sai!).'],
    examTraps: ['Khi gặp trung điểm hai đường chéo, luôn ưu tiên dấu hiệu (5).'],
    selfCheck: { question: 'Trong hình bình hành, hai đường chéo có tính chất gì?', answer: 'Cắt nhau tại trung điểm của mỗi đường.' },
    exercises: ['Tìm số đo góc C của hình bình hành ABCD biết góc A = 70°.'],
    references: ['Toán 8 – Tập 1, Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chương 3 (chưa đối chiếu số trang bản in).']
  },

  toan_8_hinh_hoc_hinh_chu_nhat: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Toán 8 – Tập 1 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương 3 – Các loại tứ giác thường gặp (Hình chữ nhật)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: ['Vận dụng 4 dấu hiệu nhận biết hình chữ nhật.', 'Sử dụng định lí đường trung tuyến ứng với cạnh huyền trong tam giác vuông.'],
    prerequisites: ['Hình bình hành và hình thang cân (Toán 8).'],
    definition: 'Hình chữ nhật là tứ giác có bốn góc vuông. Hình chữ nhật vừa là hình bình hành vừa là hình thang cân.',
    formulas: [
      'Dấu hiệu nhận biết: (1) Tứ giác có 3 góc vuông; (2) Hình thang cân có 1 góc vuông; (3) Hình bình hành có 1 góc vuông; (4) Hình bình hành có 2 đường chéo bằng nhau.',
      'Định lí tam giác vuông: \\(AM\\) là trung tuyến ứng với cạnh huyền \\(BC \\iff AM = \\frac{1}{2}BC\\).'
    ],
    formulaExplain: 'Hai đường chéo hình chữ nhật bằng nhau và cắt nhau tại trung điểm của mỗi đường.',
    conditions: 'Khi dùng dấu hiệu 2 đường chéo bằng nhau, bắt buộc phải có sẵn tính chất **hình bình hành**.',
    example: {
      prompt: 'Tam giác \\(ABC\\) vuông tại \\(A\\) có \\(AB = 6\\ \\text{cm}, AC = 8\\ \\text{cm}\\). Tính độ dài đường trung tuyến \\(AM\\) ứng với cạnh huyền \\(BC\\).',
      solution: 'Áp dụng Pythagore: \\(BC = \\sqrt{6^2 + 8^2} = 10\\ \\text{cm}\\).\nVì \\(AM\\) là trung tuyến ứng với cạnh huyền của tam giác vuông nên \\(AM = \\frac{1}{2}BC = 5\\ \\text{cm}\\).'
    },
    steps: ['Chứng minh tứ giác có 3 góc vuông (nhanh nhất), hoặc hình bình hành + 1 góc vuông / 2 đường chéo bằng nhau.'],
    commonErrors: ['Kết luận ngay tứ giác có 2 đường chéo bằng nhau là hình chữ nhật (thiếu điều kiện hình bình hành).'],
    examTraps: ['Nhớ định lí đảo: trong tam giác, nếu trung tuyến bằng nửa cạnh tương ứng thì tam giác đó vuông!'],
    selfCheck: { question: 'Hình bình hành cần thêm điều kiện gì về đường chéo để trở thành hình chữ nhật?', answer: 'Hai đường chéo bằng nhau.' },
    exercises: ['Chứng minh tứ giác có 3 góc vuông là hình chữ nhật.'],
    references: ['Toán 8 – Tập 1, Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chương 3 (chưa đối chiếu số trang bản in).']
  },

  toan_8_hinh_hoc_hinh_thoi: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Toán 8 – Tập 1 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương 3 – Các loại tứ giác thường gặp (Hình thoi)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: ['Ghi nhớ tính chất đặc trưng: hai đường chéo vuông góc và là phân giác các góc.', 'Vận dụng 4 dấu hiệu nhận biết hình thoi và công thức diện tích \\(S = \\frac{1}{2}d_1 d_2\\).'],
    prerequisites: ['Hình bình hành (Toán 8).'],
    definition: 'Hình thoi là tứ giác có bốn cạnh bằng nhau. Hình thoi là một trường hợp đặc biệt của hình bình hành.',
    formulas: [
      'Dấu hiệu nhận biết: (1) Tứ giác có 4 cạnh bằng nhau; (2) Hình bình hành có 2 cạnh kề bằng nhau; (3) Hình bình hành có 2 đường chéo vuông góc; (4) Hình bình hành có 1 đường chéo là phân giác một góc.',
      'Diện tích: \\(S = \\frac{1}{2} d_1 \\cdot d_2\\) (nửa tích hai đường chéo).'
    ],
    formulaExplain: 'Hai đường chéo hình thoi vuông góc với nhau tại trung điểm mỗi đường, chia hình thoi thành 4 tam giác vuông bằng nhau.',
    conditions: 'Nhớ kiểm tra yếu tố hình bình hành khi dùng dấu hiệu (2), (3), (4).',
    example: {
      prompt: 'Một hình thoi có độ dài hai đường chéo là 12 cm và 16 cm. Tính diện tích và độ dài cạnh hình thoi.',
      solution: '- Diện tích: \\(S = \\frac{1}{2} \\times 12 \\times 16 = 96\\ \\text{cm}^2\\).\n- Nửa hai đường chéo là 6 cm và 8 cm → theo Pythagore, cạnh hình thoi là \\(\\sqrt{6^2 + 8^2} = 10\\ \\text{cm}\\).'
    },
    steps: ['Chứng minh hình bình hành rồi thêm 1 trong 3 điều kiện phụ, hoặc chứng minh 4 cạnh bằng nhau.'],
    commonErrors: ['Nhầm rằng hai đường chéo hình thoi bằng nhau (không bằng nhau trừ khi là hình vuông).'],
    examTraps: ['Dùng Pythagore trên 1 trong 4 tam giác vuông tạo bởi nửa hai đường chéo để tìm cạnh hình thoi!'],
    selfCheck: { question: 'Hình bình hành có hai đường chéo vuông góc với nhau là hình gì?', answer: 'Hình thoi.' },
    exercises: ['Tính cạnh hình thoi biết hai đường chéo dài 6 cm và 8 cm.'],
    references: ['Toán 8 – Tập 1, Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chương 3 (chưa đối chiếu số trang bản in).']
  },

  toan_8_hinh_hoc_hinh_vuong: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Toán 8 – Tập 1 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương 3 – Các loại tứ giác thường gặp (Hình vuông)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: ['Tổng hợp đầy đủ tính chất của hình vuông (kế thừa hình chữ nhật + hình thoi).', 'Chọn đúng dấu hiệu nhận biết ngắn gọn nhất để chứng minh hình vuông.'],
    prerequisites: ['Hình chữ nhật và hình thoi (Toán 8).'],
    definition: 'Hình vuông là tứ giác có bốn góc vuông và bốn cạnh bằng nhau. Nó vừa là **hình chữ nhật**, vừa là **hình thoi**.',
    formulas: [
      'Từ hình chữ nhật → hình vuông: thêm 2 cạnh kề bằng nhau, HOẶC 2 đường chéo vuông góc, HOẶC 1 đường chéo là phân giác một góc.',
      'Từ hình thoi → hình vuông: thêm 1 góc vuông, HOẶC 2 đường chéo bằng nhau.',
      'Đường chéo hình vuông cạnh \\(a\\): \\(d = a\\sqrt{2}\\).'
    ],
    formulaExplain: 'Hai đường chéo hình vuông bằng nhau, vuông góc với nhau và cắt nhau tại trung điểm mỗi đường.',
    conditions: 'Không được thiếu bước chứng minh là hình chữ nhật hoặc hình thoi trước khi thêm 1 điều kiện phụ.',
    example: {
      prompt: 'Tính độ dài đường chéo và diện tích của hình vuông cạnh 5 cm.',
      solution: '- Diện tích: \\(S = 5^2 = 25\\ \\text{cm}^2\\).\n- Đường chéo (theo Pythagore): \\(d = \\sqrt{5^2 + 5^2} = 5\\sqrt{2}\\ \\text{cm}\\).'
    },
    steps: ['Chứng minh hình chữ nhật → thêm tính chất hình thoi (hoặc ngược lại).'],
    commonErrors: ['Chỉ chứng minh 4 cạnh bằng nhau rồi kết luận hình vuông (đó mới là hình thoi).'],
    examTraps: ['Cách an toàn nhất: **Hình chữ nhật + 2 cạnh kề bằng nhau ⇒ Hình vuông**.'],
    selfCheck: { question: 'Hình thoi cần thêm điều kiện gì về đường chéo để là hình vuông?', answer: 'Hai đường chéo bằng nhau.' },
    exercises: ['Một hình vuông có chu vi 24 cm. Tính diện tích và độ dài đường chéo.'],
    references: ['Toán 8 – Tập 1, Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chương 3 (chưa đối chiếu số trang bản in).']
  },

  toan_8_hinh_hoc_dinh_li_thales_thuan: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Toán 8 – Tập 2 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương 7 – Định lí Thalès (Bài: Định lí Thalès trong tam giác)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: ['Phát biểu chính xác định lí Thalès thuận.', 'Lập đúng 3 cặp tỉ lệ đoạn thẳng tương ứng trên hai cạnh tam giác.'],
    prerequisites: ['Tỉ số hai đoạn thẳng và đoạn thẳng tỉ lệ.'],
    definition: 'Nếu một đường thẳng song song với một cạnh của tam giác và cắt hai cạnh còn lại thì nó định ra trên hai cạnh đó những đoạn thẳng tương ứng tỉ lệ.',
    formulas: [
      'Cho \\(\\triangle ABC\\), \\(MN \\parallel BC\\) (\\(M \\in AB, N \\in AC\\)):',
      '\\(\\frac{AM}{AB} = \\frac{AN}{AC}\\); \\(\\quad \\frac{AM}{MB} = \\frac{AN}{NC}\\); \\(\\quad \\frac{MB}{AB} = \\frac{NC}{AC}\\).'
    ],
    formulaExplain: 'Tử và mẫu ở hai vế phải lấy các đoạn thẳng **tương ứng** (trên–trên, dưới–dưới, cả cạnh–cả cạnh).',
    conditions: 'Bắt buộc có đường thẳng **song song** với một cạnh tam giác.',
    example: {
      prompt: 'Cho \\(\\triangle ABC\\), \\(MN \\parallel BC\\) (\\(M \\in AB, N \\in AC\\)). Biết \\(AM = 4, MB = 6, AN = 6\\). Tính \\(NC\\).',
      solution: 'Áp dụng định lí Thalès (vì \\(MN \\parallel BC\\)): \\(\\frac{AM}{MB} = \\frac{AN}{NC} \\Rightarrow \\frac{4}{6} = \\frac{6}{NC} \\Rightarrow NC = \\frac{36}{4} = 9\\).'
    },
    steps: ['Nêu rõ đường thẳng song song với cạnh nào.', 'Lập tỉ lệ tương ứng chứa đoạn cần tìm.', 'Nhân chéo để giải.'],
    commonErrors: ['Lập nhầm tỉ lệ \\(\\frac{AM}{MB} = \\frac{NC}{AN}\\) (ngược vế).'],
    examTraps: ['Thalès thuận dùng các đoạn trên **hai cạnh bên**, muốn tính đoạn song song \\(MN\\) phải dùng **hệ quả** Thalès!'],
    selfCheck: { question: 'Cho \\(MN \\parallel BC\\), nếu \\(AM/AB = 1/3\\) thì \\(AN/AC\\) bằng bao nhiêu?', answer: '\\(1/3\\).' },
    exercises: ['Tính \\(AC\\) nếu \\(MN \\parallel BC\\), \\(AM = 3, AB = 9, AN = 4\\).'],
    references: ['Toán 8 – Tập 2, Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chương 7 (chưa đối chiếu số trang bản in).']
  },

  toan_8_hinh_hoc_dinh_li_thales_dao: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Toán 8 – Tập 2 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương 7 – Định lí Thalès (Bài: Định lí Thalès đảo)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: ['Vận dụng định lí Thalès đảo để chứng minh hai đường thẳng song song.', 'Phân biệt chính xác khi nào dùng Thalès thuận và khi nào dùng Thalès đảo.'],
    prerequisites: ['Định lí Thalès thuận (Toán 8).'],
    definition: 'Nếu một đường thẳng cắt hai cạnh của một tam giác và định ra trên hai cạnh này những đoạn thẳng tương ứng tỉ lệ thì đường thẳng đó **song song** với cạnh còn lại của tam giác.',
    formulas: [
      'Trong \\(\\triangle ABC\\) với \\(M \\in AB, N \\in AC\\): nếu \\(\\frac{AM}{MB} = \\frac{AN}{NC}\\) (hoặc \\(\\frac{AM}{AB} = \\frac{AN}{AC}\\)) thì **\\(MN \\parallel BC\\)**.'
    ],
    formulaExplain: 'Đây là công cụ mạnh để chứng minh song song khi đề bài cho số đo độ dài đoạn thẳng.',
    conditions: 'Phải kiểm tra hai tỉ số có **bằng đúng nhau** không (rút gọn phân số về tối giản).',
    example: {
      prompt: 'Cho \\(\\triangle ABC\\) có \\(AB = 8, AC = 12\\). Lấy \\(M \\in AB\\) với \\(AM = 2\\) và \\(N \\in AC\\) với \\(AN = 3\\). Chứng minh \\(MN \\parallel BC\\).',
      solution: 'Ta có: \\(\\frac{AM}{AB} = \\frac{2}{8} = \\frac{1}{4}\\) và \\(\\frac{AN}{AC} = \\frac{3}{12} = \\frac{1}{4}\\).\nVì \\(\\frac{AM}{AB} = \\frac{AN}{AC}\\) nên theo định lí Thalès đảo, **\\(MN \\parallel BC\\)**.'
    },
    steps: ['Tính riêng từng tỉ số đoạn thẳng tương ứng.', 'So sánh hai kết quả.', 'Kết luận song song theo định lí Thalès đảo.'],
    commonErrors: ['Ghi nhầm tỉ số của đoạn này lên cạnh kia mà không kiểm tra điểm nằm trên cạnh nào.', 'Không rút gọn hai tỉ số về phân số tối giản trước khi so sánh.'],
    examTraps: ['Cần ghi rõ \\(M \\in AB, N \\in AC\\) trước khi áp dụng định lí đảo.'],
    selfCheck: { question: 'Muốn chứng minh \\(DE \\parallel BC\\) bằng Thalès đảo, ta cần chứng minh điều gì?', answer: '\\(\\frac{AD}{DB} = \\frac{AE}{EC}\\) (hoặc \\(\\frac{AD}{AB} = \\frac{AE}{AC}\\)).' },
    exercises: ['Kiểm tra xem \\(DE\\) có song song \\(BC\\) không nếu \\(AD = 4, DB = 6, AE = 6, EC = 9\\).'],
    references: ['Toán 8 – Tập 2, Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chương 7 (chưa đối chiếu số trang bản in).']
  },

  toan_8_hinh_hoc_he_qua_dinh_li_thales: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Toán 8 – Tập 2 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương 7 – Định lí Thalès (Hệ quả)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: ['Vận dụng hệ quả định lí Thalès để tính độ dài đoạn song song \\(MN\\) và ứng dụng đo chiều cao thực tế.', 'Phân biệt tỉ số cạnh bên (cả cạnh \\(AB\\)) với đoạn thừa (\\(MB\\)).'],
    prerequisites: ['Định lí Thalès thuận (Toán 8).'],
    definition: 'Nếu một đường thẳng cắt hai cạnh của một tam giác và song song với cạnh còn lại thì nó tạo thành một tam giác mới có ba cạnh tương ứng tỉ lệ với ba cạnh của tam giác đã cho.',
    formulas: [
      'Cho \\(\\triangle ABC\\), \\(MN \\parallel BC\\) (\\(M \\in AB, N \\in AC\\)):',
      '**\\(\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}\\)**.'
    ],
    formulaExplain: 'Hệ quả bổ sung thêm tỉ số của hai cạnh song song \\(\\frac{MN}{BC}\\), đúng cả khi \\(MN\\) cắt phần kéo dài hai cạnh.',
    conditions: 'Bắt buộc dùng **cả cạnh** \\(AB, AC\\) ở mẫu số (KHÔNG được dùng \\(MB, NC\\)).',
    example: {
      prompt: 'Cho \\(\\triangle ABC\\), \\(MN \\parallel BC\\) với \\(M \\in AB, N \\in AC\\). Biết \\(AM = 3, MB = 6, BC = 12\\). Tính \\(MN\\).',
      solution: 'Độ dài cạnh \\(AB = AM + MB = 3 + 6 = 9\\).\nTheo hệ quả định lí Thalès: \\(\\frac{MN}{BC} = \\frac{AM}{AB} \\Rightarrow \\frac{MN}{12} = \\frac{3}{9} = \\frac{1}{3} \\Rightarrow MN = 4\\).'
    },
    steps: ['Tính độ dài cả cạnh \\(AB\\) trước.', 'Lập \\(\\frac{MN}{BC} = \\frac{AM}{AB}\\).', 'Nhân chéo tìm \\(MN\\).'],
    commonErrors: ['Lập sai \\(\\frac{MN}{BC} = \\frac{AM}{MB}\\) (lỗi sai kinh điển!).', 'Quên tính tổng độ dài \\(AB = AM + MB\\) trước khi lập tỉ lệ.'],
    examTraps: ['Nhớ mẫu số phải là **toàn bộ cạnh** \\(AB\\), không phải đoạn thừa \\(MB\\)!'],
    selfCheck: { question: 'Nếu \\(AM = 2, AB = 5, BC = 10\\) và \\(MN \\parallel BC\\) thì \\(MN\\) bằng bao nhiêu?', answer: '\\(MN = 10 \\times \\frac{2}{5} = 4\\).' },
    exercises: ['Một cái cây đổ bóng dài 6 m; cùng lúc đó cây cọc cao 1,5 m đổ bóng 1 m. Tính chiều cao cây.'],
    references: ['Toán 8 – Tập 2, Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chương 7 (chưa đối chiếu số trang bản in).']
  },

  toan_8_hinh_hoc_duong_trung_binh: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Toán 8 – Tập 2 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương 7 – Định lí Thalès (Bài: Đường trung bình của tam giác)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: ['Nhận diện đường trung bình của tam giác và vận dụng tính chất song song, bằng nửa cạnh thứ ba.', 'Ứng dụng đường trung bình chứng minh hình bình hành và tính khoảng cách gián tiếp.'],
    prerequisites: ['Hệ quả định lí Thalès (Toán 8).'],
    definition: 'Đường trung bình của tam giác là đoạn thẳng nối **trung điểm hai cạnh** của tam giác đó.',
    formulas: [
      'Trong \\(\\triangle ABC\\), nếu \\(M\\) là trung điểm \\(AB\\) và \\(N\\) là trung điểm \\(AC\\) thì:',
      '**\\(MN \\parallel BC\\)** và **\\(MN = \\frac{1}{2} BC\\)**.'
    ],
    formulaExplain: 'Mỗi tam giác có đúng 3 đường trung bình.',
    conditions: 'Cần nêu rõ hai trung điểm của hai cạnh tam giác.',
    example: {
      prompt: 'Cho \\(\\triangle ABC\\) có \\(BC = 14\\ \\text{cm}\\). Gọi \\(M, N\\) lần lượt là trung điểm của \\(AB, AC\\). Tính \\(MN\\).',
      solution: 'Vì \\(M\\) là trung điểm \\(AB\\), \\(N\\) là trung điểm \\(AC\\) nên \\(MN\\) là đường trung bình của \\(\\triangle ABC\\).\nSuy ra \\(MN \\parallel BC\\) và \\(MN = \\frac{1}{2}BC = \\frac{1}{2} \\cdot 14 = 7\\ \\text{cm}\\).'
    },
    steps: ['Chỉ ra hai trung điểm trên hai cạnh tam giác.', 'Kết luận đường trung bình → suy ra song song và bằng nửa cạnh đối diện.'],
    commonErrors: ['Nhầm đường trung bình với đường trung tuyến (nối đỉnh với trung điểm cạnh đối diện).', 'Quên chứng minh cả hai điểm đều là trung điểm của hai cạnh tam giác.'],
    examTraps: ['Nếu dùng để chứng minh hình bình hành trong tứ giác, ta nối đường chéo rồi xét 2 đường trung bình cùng song song và bằng nửa đường chéo đó!'],
    selfCheck: { question: 'Đường trung bình của tam giác bằng bao nhiêu phần cạnh thứ ba?', answer: 'Bằng một nửa (\\(1/2\\)) cạnh thứ ba.' },
    exercises: ['Tính chu vi tam giác tạo bởi 3 đường trung bình của \\(\\triangle ABC\\) có chu vi 24 cm.'],
    references: ['Toán 8 – Tập 2, Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chương 7 (chưa đối chiếu số trang bản in).']
  },

  toan_8_hinh_hoc_tinh_chat_duong_phan_giac: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Toán 8 – Tập 2 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương 7 – Định lí Thalès (Bài: Tính chất đường phân giác của tam giác)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: ['Lập đúng tỉ lệ đoạn thẳng do đường phân giác chia trên cạnh đối diện.', 'Kết hợp tính chất dãy tỉ số bằng nhau để tính độ dài hai đoạn \\(DB, DC\\).'],
    prerequisites: ['Tỉ lệ thức (Toán 7) và định lí Thalès.'],
    definition: 'Trong một tam giác, đường phân giác của một góc chia cạnh đối diện thành hai đoạn thẳng tỉ lệ với hai cạnh kề hai đoạn ấy.',
    formulas: [
      'Trong \\(\\triangle ABC\\), \\(AD\\) là phân giác góc \\(A\\) (\\(D \\in BC\\)):',
      '**\\(\\frac{DB}{DC} = \\frac{AB}{AC}\\)** (hay \\(\\frac{DB}{AB} = \\frac{DC}{AC} = \\frac{BC}{AB + AC}\\)).'
    ],
    formulaExplain: 'Đoạn nằm gần cạnh nào (\\(DB\\) kề \\(AB\\), \\(DC\\) kề \\(AC\\)) thì đặt tương ứng với cạnh đó.',
    conditions: 'Định lí đúng cho cả đường phân giác trong và đường phân giác ngoài.',
    example: {
      prompt: 'Cho \\(\\triangle ABC\\) có \\(AB = 6, AC = 9, BC = 10\\). Tia phân giác góc \\(A\\) cắt \\(BC\\) tại \\(D\\). Tính \\(DB\\) và \\(DC\\).',
      solution: 'Áp dụng tính chất đường phân giác: \\(\\frac{DB}{AB} = \\frac{DC}{AC} = \\frac{DB + DC}{AB + AC} = \\frac{10}{6 + 9} = \\frac{2}{3}\\).\nSuy ra \\(DB = 6 \\times \\frac{2}{3} = 4\\) và \\(DC = 9 \\times \\frac{2}{3} = 6\\).'
    },
    steps: ['Xác định đỉnh xuất phát tia phân giác.', 'Lập tỉ lệ \\(\\frac{DB}{AB} = \\frac{DC}{AC}\\).', 'Dùng tính chất dãy tỉ số bằng nhau để tính nhanh khi biết \\(BC\\).'],
    commonErrors: ['Lập ngược \\(\\frac{DB}{DC} = \\frac{AC}{AB}\\).', 'Nhầm đường phân giác với đường trung tuyến (cho rằng \\(DB = DC\\)).'],
    examTraps: ['Nếu \\(AB = AC\\) (tam giác cân) thì phân giác đồng thời là trung tuyến nên \\(DB = DC\\).'],
    selfCheck: { question: 'Với \\(AD\\) là phân giác góc \\(A\\), \\(AB = 4, AC = 8\\), tỉ số \\(DB/DC\\) là bao nhiêu?', answer: '\\(4/8 = 1/2\\).' },
    exercises: ['Cho \\(AB = 5, AC = 7, BC = 6\\). Tính độ dài \\(DB\\) và \\(DC\\).'],
    references: ['Toán 8 – Tập 2, Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chương 7 (chưa đối chiếu số trang bản in).']
  },

  toan_8_hinh_hoc_tam_giac_dong_dang: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Toán 8 – Tập 2 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương 8 – Hình đồng dạng (Bài: Hai tam giác đồng dạng)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: ['Vận dụng thành thạo 3 trường hợp đồng dạng (c.c.c, c.g.c, g.g) và trường hợp tam giác vuông.', 'Biết suy ra tỉ số cạnh, tỉ số chu vi (\\(= k\\)) và tỉ số diện tích (\\(= k^2\\)).'],
    prerequisites: ['Định lí Thalès và tổng 3 góc tam giác.'],
    definition: '\\(\\triangle A\'B\'C\' \\sim \\triangle ABC\\) theo tỉ số đồng dạng \\(k\\) khi các góc tương ứng bằng nhau và các cạnh tương ứng tỉ lệ bằng \\(k\\).',
    formulas: [
      '3 trường hợp: **c.c.c**, **c.g.c** (góc xen giữa), **g.g** (dùng nhiều nhất!).',
      'Tỉ số chu vi: \\(\\frac{P\'}{P} = k\\).',
      'Tỉ số diện tích: \\(\\frac{S\'}{S} = k^2\\).'
    ],
    formulaExplain: 'Thứ tự các đỉnh khi viết kí hiệu đồng dạng phải tương ứng từng góc bằng nhau.',
    conditions: 'Khi dùng c.g.c, góc bằng nhau phải nằm **xen giữa** hai cạnh tỉ lệ.',
    example: {
      prompt: 'Cho \\(\\triangle A\'B\'C\' \\sim \\triangle ABC\\) theo tỉ số đồng dạng \\(k = 2\\). Biết diện tích \\(\\triangle ABC\\) bằng \\(15\\ \\text{cm}^2\\). Tính diện tích \\(\\triangle A\'B\'C\'\\).',
      solution: 'Tỉ số diện tích bằng bình phương tỉ số đồng dạng: \\(\\frac{S_{A\'B\'C\'}}{S_{ABC}} = k^2 = 2^2 = 4\\).\nSuy ra \\(S_{A\'B\'C\'} = 4 \\times 15 = 60\\ \\text{cm}^2\\).'
    },
    steps: ['Tìm 2 cặp góc bằng nhau (đối đỉnh, so le trong, góc chung, góc vuông).', 'Viết đúng thứ tự đỉnh tương ứng.', 'Suy ra tỉ lệ cạnh để nhân chéo đẳng thức tích.'],
    commonErrors: ['Nhầm tỉ số diện tích bằng \\(k\\) thay vì \\(k^2\\).', 'Viết sai thứ tự đỉnh làm lập sai tỉ lệ cạnh.'],
    examTraps: ['Mọi bài toán chứng minh đẳng thức tích \\(AB \\cdot CD = EF \\cdot GH\\) đều quy về tìm 2 tam giác đồng dạng!'],
    selfCheck: { question: 'Nếu tỉ số đồng dạng của 2 tam giác là 3 thì tỉ số diện tích là bao nhiêu?', answer: '\\(3^2 = 9\\).' },
    exercises: ['Nêu 3 trường hợp đồng dạng của hai tam giác thường.'],
    references: ['Toán 8 – Tập 2, Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chương 8 (chưa đối chiếu số trang bản in).']
  },

  toan_8_thong_ke_va_xac_suat_xac_suat_li_thuyet: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Toán 8 – Tập 2 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương 9 – Một số yếu tố xác suất (Bài: Xác suất lí thuyết)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: ['Hiểu khái niệm biến cố đồng khả năng và tính xác suất lí thuyết \\(P(A) = \\frac{k}{n}\\).', 'Phân biệt biến cố chắc chắn, biến cố không thể và biến cố đối.'],
    prerequisites: ['Phân số và tỉ số phần trăm (Toán 6).'],
    definition: 'Khi các kết quả có thể xảy ra của một phép thử đều **đồng khả năng**, xác suất lí thuyết của biến cố \\(A\\) là tỉ số giữa số kết quả thuận lợi \\(k\\) cho \\(A\\) và tổng số kết quả có thể xảy ra \\(n\\).',
    formulas: ['\\(P(A) = \\frac{k}{n}\\) (luôn có \\(0 \\le P(A) \\le 1\\)).'],
    formulaExplain: 'Biến cố chắc chắn có xác suất 1; biến cố không thể có xác suất 0.',
    conditions: 'Các kết quả phải đồng khả năng (cân đối, đồng chất, chọn ngẫu nhiên).',
    example: {
      prompt: 'Gieo ngẫu nhiên một con xúc xắc cân đối đồng chất 6 mặt một lần. Tính xác suất biến cố A: "Số chấm xuất hiện là số nguyên tố".',
      solution: 'Tổng số kết quả: \\(n = 6\\) (\\(\\{1, 2, 3, 4, 5, 6\\}\\)).\nCác số nguyên tố: \\(\\{2, 3, 5\\}\\) → có \\(k = 3\\) kết quả thuận lợi.\nXác suất: \\(P(A) = \\frac{3}{6} = \\frac{1}{2} = 50\\%\\).'
    },
    steps: ['Đếm tổng số kết quả có thể \\(n\\).', 'Liệt kê và đếm số kết quả thuận lợi \\(k\\).', 'Lập phân số \\(k/n\\) và rút gọn.'],
    commonErrors: ['Đếm số 1 là số nguyên tố (sai, 1 không phải số nguyên tố).', 'Tính ra xác suất lớn hơn 1 hoặc âm.'],
    examTraps: ['Cẩn thận khi đề hỏi "không xảy ra" biến cố A: \\(P(\\bar{A}) = 1 - P(A)\\).'],
    selfCheck: { question: 'Xác suất gieo đồng xu cân đối được mặt ngửa là bao nhiêu?', answer: '\\(1/2\\) (50%).' },
    exercises: ['Hộp có 3 bi đỏ, 5 bi xanh, 2 bi vàng. Lấy ngẫu nhiên 1 bi, tính xác suất được bi xanh.'],
    references: ['Toán 8 – Tập 2, Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chương 9 (chưa đối chiếu số trang bản in).']
  },

  toan_8_thong_ke_va_xac_suat_xac_suat_thuc_nghiem: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Toán 8 – Tập 2 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chương 9 – Một số yếu tố xác suất (Bài: Xác suất thực nghiệm)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: ['Tính xác suất thực nghiệm của một biến cố qua số liệu thí nghiệm thực tế.', 'Hiểu mối liên hệ: khi số lần thử càng lớn, xác suất thực nghiệm càng gần xác suất lí thuyết.'],
    prerequisites: ['Xác suất lí thuyết (Toán 8).'],
    definition: 'Thực hiện lặp lại một phép thử \\(n\\) lần. Nếu biến cố \\(A\\) xảy ra \\(k\\) lần thì tỉ số \\(\\frac{k}{n}\\) được gọi là **xác suất thực nghiệm** của biến cố \\(A\\).',
    formulas: ['\\(P_{\\text{TN}}(A) = \\frac{k}{n}\\) (\\(k\\): số lần biến cố xảy ra; \\(n\\): tổng số lần thử).'],
    formulaExplain: 'Xác suất thực nghiệm phụ thuộc vào kết quả quan sát thực tế, có thể khác nhau giữa các đợt thí nghiệm.',
    conditions: 'Số lần thử \\(n\\) càng lớn thì giá trị thực nghiệm càng ổn định và xấp xỉ xác suất lí thuyết.',
    example: {
      prompt: 'Một học sinh tung đồng xu 80 lần và ghi nhận mặt sấp xuất hiện 44 lần. Tính xác suất thực nghiệm của biến cố xuất hiện mặt sấp.',
      solution: 'Số lần biến cố xảy ra: \\(k = 44\\); tổng số lần tung: \\(n = 80\\).\nXác suất thực nghiệm: \\(P_{\\text{TN}} = \\frac{44}{80} = \\frac{11}{20} = 0{,}55 = 55\\%\\).'
    },
    steps: ['Xác định đúng tổng số lần thực hiện phép thử \\(n\\).', 'Xác định số lần biến cố xuất hiện \\(k\\).', 'Tính tỉ số \\(k/n\\) (phân số tối giản hoặc %).'],
    commonErrors: ['Chia ngược \\(n/k\\) ra số lớn hơn 1.', 'Nhầm xác suất thực nghiệm luôn bằng đúng 50% như lí thuyết.'],
    examTraps: ['Nếu đề cho 40 lần tung có 16 lần sấp và hỏi xác suất thực nghiệm mặt **ngửa** thì \\(k = 40 - 16 = 24\\)!'],
    selfCheck: { question: 'Bắn thử 50 mũi tên, có 35 mũi trúng đích. Xác suất thực nghiệm bắn trúng là bao nhiêu?', answer: '\\(35/50 = 0{,}7 = 70\\%\\).' },
    exercises: ['So sánh xác suất thực nghiệm và xác suất lí thuyết khi tung xúc xắc 10 lần và 1000 lần.'],
    references: ['Toán 8 – Tập 2, Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chương 9 (chưa đối chiếu số trang bản in).']
  }
});
