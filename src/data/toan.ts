import { TopicCatalogEntry } from '../types/knowledge';

/**
 * Danh mục đầy đủ môn Toán Lớp 6–9 theo SGK GDPT 2018 (Kết nối tri thức với cuộc sống).
 * Nguồn tham chiếu mục lục: https://taphuan.nxbgd.vn/tap-huan
 */
export const TOAN_CATALOG: TopicCatalogEntry[] = [
  // ===================== TOÁN LỚP 9 =====================
  // Chương I: Phương trình và hệ hai phương trình bậc nhất hai ẩn
  {
    id: 'toan_9_pt_va_he_hai_pt',
    subject: 'toan',
    grade: 9,
    category: 'Chương I: Phương trình và hệ PT bậc nhất hai ẩn',
    subcategory: 'Đại số',
    name: 'Khái niệm phương trình và hệ hai phương trình bậc nhất hai ẩn',
    isExamFocus: true,
  },
  {
    id: 'toan_9_he_phuong_trinh_bac_nhat',
    subject: 'toan',
    grade: 9,
    category: 'Chương I: Phương trình và hệ PT bậc nhất hai ẩn',
    subcategory: 'Đại số',
    name: 'Giải hệ hai phương trình bậc nhất hai ẩn',
    isExamFocus: true,
    objectives: [
      'Giải thành thạo hệ phương trình bằng phương pháp thế và phương pháp cộng đại số.',
      'Biết đặt ẩn phụ để đưa hệ phương trình phức tạp (chứa phân thức, căn thức) về hệ cơ bản.',
      'Vận dụng giải nhanh các câu hỏi tìm tham số liên quan đến nghiệm của hệ phương trình.',
    ],
    definition:
      'Hệ hai phương trình bậc nhất hai ẩn có dạng $\\begin{cases} ax + by = c \\\\ a\'x + b\'y = c\' \\end{cases}$ với $x, y$ là hai ẩn số. Nghiệm của hệ là cặp số $(x_0; y_0)$ đồng thời thỏa mãn cả hai phương trình.',
    formulas: [
      '\\begin{cases} ax + by = c \\\\ a\'x + b\'y = c\' \\end{cases}',
      '\\frac{a}{a\'} \\neq \\frac{b}{b\'} \\Rightarrow \\text{Hệ có nghiệm duy nhất}',
      '\\frac{a}{a\'} = \\frac{b}{b\'} \\neq \\frac{c}{c\'} \\Rightarrow \\text{Hệ vô nghiệm}',
      '\\frac{a}{a\'} = \\frac{b}{b\'} = \\frac{c}{c\'} \\Rightarrow \\text{Hệ vô số nghiệm}',
    ],
    formulaExplain:
      'Phương pháp cộng đại số nhanh khi hệ số một ẩn bằng nhau (trừ từng vế) hoặc đối nhau (cộng từng vế). Phương pháp thế gọn khi có một ẩn mang hệ số $1$ hoặc $-1$.',
    conditions:
      'Nếu hệ chứa ẩn ở mẫu hoặc trong căn bậc hai, bắt buộc đặt điều kiện xác định (ĐKXĐ) trước khi biến đổi và đối chiếu nghiệm cuối cùng.',
    example: {
      prompt: 'Giải hệ phương trình $\\begin{cases} 2x + y = 7 \\\\ x - y = 2 \\end{cases}$.',
      solution:
        'Cộng từng vế hai phương trình (do hệ số của $y$ đối nhau):\n$$(2x + y) + (x - y) = 7 + 2 \\Rightarrow 3x = 9 \\Rightarrow x = 3$$\n\nThay $x = 3$ vào phương trình thứ hai:\n$$3 - y = 2 \\Rightarrow y = 1$$\n\nVậy hệ phương trình có nghiệm duy nhất $(x; y) = (3; 1)$.',
    },
    method: [
      'Đặt ĐKXĐ nếu có ẩn ở mẫu hoặc trong căn.',
      'Chọn phương pháp thế, cộng đại số hoặc đặt ẩn phụ.',
      'Giải phương trình một ẩn rồi tìm ẩn còn lại.',
      'Thử lại cặp nghiệm vào cả hai phương trình ban đầu.',
    ],
    commonErrors: [
      'Quên nhân hệ số cho cả vế phải khi quy đồng hoặc nhân phương trình.',
      'Đặt ẩn phụ tìm ra $(u; v)$ nhưng quên trả lại ẩn gốc $(x; y)$.',
      'Quên đổi dấu khi trừ từng vế hai phương trình.',
    ],
    examTraps: [
      'Viết ngược thứ tự cặp nghiệm $(x; y)$ thành $(y; x)$ khi giải tìm $y$ trước.',
      'Trong bài toán tìm tham số $m$, quên kiểm tra mẫu số khác $0$ khi dùng tỉ số.',
    ],
    memoryTip: 'Cùng dấu thì trừ, trái dấu thì cộng; giải xong thay ngược kiểm tra ngay!',
    selfCheck: {
      question:
        'Nếu $(x_0; y_0)$ là nghiệm của hệ $\\begin{cases} x + 2y = 7 \\\\ 3x - 2y = 5 \\end{cases}$ thì tổng $x_0 + y_0$ bằng:',
      options: { A: '$4$', B: '$5$', C: '$6$', D: '$7$' },
      answer: 'B',
      explanation:
        'Cộng từng vế hai phương trình: $4x = 12 \\Rightarrow x_0 = 3$. Thay vào $3 + 2y_0 = 7 \\Rightarrow y_0 = 2$. Vậy $x_0 + y_0 = 5$.',
    },
    related: ['toan_9_lap_he_pt', 'toan_9_he_thuc_viet'],
  },
  {
    id: 'toan_9_lap_he_pt',
    subject: 'toan',
    grade: 9,
    category: 'Chương I: Phương trình và hệ PT bậc nhất hai ẩn',
    subcategory: 'Đại số',
    name: 'Giải bài toán bằng cách lập hệ phương trình',
    isExamFocus: true,
  },

  // Chương II: Phương trình và bất phương trình bậc nhất một ẩn
  {
    id: 'toan_9_pt_quy_ve_bac_nhat',
    subject: 'toan',
    grade: 9,
    category: 'Chương II: Phương trình và bất PT bậc nhất một ẩn',
    subcategory: 'Đại số',
    name: 'Phương trình quy về phương trình bậc nhất một ẩn',
    isExamFocus: true,
  },
  {
    id: 'toan_9_bat_dang_thuc',
    subject: 'toan',
    grade: 9,
    category: 'Chương II: Phương trình và bất PT bậc nhất một ẩn',
    subcategory: 'Đại số',
    name: 'Bất đẳng thức và tính chất',
    isExamFocus: false,
  },
  {
    id: 'toan_9_bat_pt_bac_nhat',
    subject: 'toan',
    grade: 9,
    category: 'Chương II: Phương trình và bất PT bậc nhất một ẩn',
    subcategory: 'Đại số',
    name: 'Bất phương trình bậc nhất một ẩn',
    isExamFocus: true,
  },

  // Chương III: Căn bậc hai và căn bậc ba
  {
    id: 'toan_9_can_bac_hai_thuc',
    subject: 'toan',
    grade: 9,
    category: 'Chương III: Căn bậc hai và căn bậc ba',
    subcategory: 'Đại số',
    name: 'Căn bậc hai và căn thức bậc hai',
    isExamFocus: true,
  },
  {
    id: 'toan_9_khai_can_nhan_chia',
    subject: 'toan',
    grade: 9,
    category: 'Chương III: Căn bậc hai và căn bậc ba',
    subcategory: 'Đại số',
    name: 'Khai căn bậc hai với phép nhân và phép chia',
    isExamFocus: true,
  },
  {
    id: 'toan_9_rut_gon_bieu_thuc_can',
    subject: 'toan',
    grade: 9,
    category: 'Chương III: Căn bậc hai và căn bậc ba',
    subcategory: 'Đại số',
    name: 'Biến đổi đơn giản và rút gọn biểu thức chứa căn thức bậc hai',
    isExamFocus: true,
  },
  {
    id: 'toan_9_can_bac_ba',
    subject: 'toan',
    grade: 9,
    category: 'Chương III: Căn bậc hai và căn bậc ba',
    subcategory: 'Đại số',
    name: 'Căn bậc ba và căn thức bậc ba',
    isExamFocus: false,
  },

  // Chương IV: Hệ thức lượng trong tam giác vuông
  {
    id: 'toan_9_ti_so_luong_giac',
    subject: 'toan',
    grade: 9,
    category: 'Chương IV: Hệ thức lượng trong tam giác vuông',
    subcategory: 'Hình học',
    name: 'Tỉ số lượng giác của góc nhọn',
    isExamFocus: true,
  },
  {
    id: 'toan_9_he_thuc_canh_goc',
    subject: 'toan',
    grade: 9,
    category: 'Chương IV: Hệ thức lượng trong tam giác vuông',
    subcategory: 'Hình học',
    name: 'Một số hệ thức giữa cạnh và góc trong tam giác vuông',
    isExamFocus: true,
  },

  // Chương V: Đường tròn
  {
    id: 'toan_9_mo_dau_duong_tron',
    subject: 'toan',
    grade: 9,
    category: 'Chương V: Đường tròn',
    subcategory: 'Hình học',
    name: 'Mở đầu về đường tròn',
    isExamFocus: false,
  },
  {
    id: 'toan_9_cung_va_day',
    subject: 'toan',
    grade: 9,
    category: 'Chương V: Đường tròn',
    subcategory: 'Hình học',
    name: 'Cung và dây của một đường tròn',
    isExamFocus: true,
  },
  {
    id: 'toan_9_do_dai_cung_quat_tron',
    subject: 'toan',
    grade: 9,
    category: 'Chương V: Đường tròn',
    subcategory: 'Hình học',
    name: 'Độ dài cung tròn, diện tích hình quạt tròn và hình vành khuyên',
    isExamFocus: true,
  },
  {
    id: 'toan_9_vi_tri_duong_thang_duong_tron',
    subject: 'toan',
    grade: 9,
    category: 'Chương V: Đường tròn',
    subcategory: 'Hình học',
    name: 'Vị trí tương đối của đường thẳng và đường tròn (Tiếp tuyến)',
    isExamFocus: true,
  },
  {
    id: 'toan_9_vi_tri_hai_duong_tron',
    subject: 'toan',
    grade: 9,
    category: 'Chương V: Đường tròn',
    subcategory: 'Hình học',
    name: 'Vị trí tương đối của hai đường tròn',
    isExamFocus: false,
  },

  // Chương VI: Hàm số y = ax^2 & Phương trình bậc hai
  {
    id: 'toan_9_ham_so_ax2',
    subject: 'toan',
    grade: 9,
    category: 'Chương VI: Hàm số y = ax² và Phương trình bậc hai',
    subcategory: 'Đại số',
    name: 'Hàm số y = ax² (a ≠ 0) và đồ thị parabol',
    isExamFocus: true,
  },
  {
    id: 'toan_9_phuong_trinh_bac_hai',
    subject: 'toan',
    grade: 9,
    category: 'Chương VI: Hàm số y = ax² và Phương trình bậc hai',
    subcategory: 'Đại số',
    name: 'Phương trình bậc hai một ẩn',
    isExamFocus: true,
  },
  {
    id: 'toan_9_he_thuc_viet',
    subject: 'toan',
    grade: 9,
    category: 'Chương VI: Hàm số y = ax² và Phương trình bậc hai',
    subcategory: 'Đại số',
    name: 'Định lí Vi-ét và ứng dụng',
    isExamFocus: true,
    objectives: [
      'Nắm vững điều kiện có nghiệm và công thức tổng, tích hai nghiệm của phương trình bậc hai.',
      'Tính được giá trị biểu thức đối xứng của hai nghiệm mà không cần giải trực tiếp.',
      'Nhẩm nghiệm nhanh và tìm tham số $m$ thỏa mãn hệ thức cho trước.',
    ],
    definition:
      'Nếu phương trình bậc hai $ax^2 + bx + c = 0$ ($a \\neq 0$) có hai nghiệm $x_1, x_2$ ($\\Delta \\ge 0$) thì tổng và tích hai nghiệm liên hệ trực tiếp với các hệ số $a, b, c$ theo định lí Vi-ét.',
    formulas: [
      '\\Delta = b^2 - 4ac \\ge 0',
      'S = x_1 + x_2 = -\\frac{b}{a}, \\qquad P = x_1 x_2 = \\frac{c}{a}',
      'x_1^2 + x_2^2 = S^2 - 2P',
      '\\frac{1}{x_1} + \\frac{1}{x_2} = \\frac{S}{P} \\quad (x_1, x_2 \\neq 0)',
    ],
    formulaExplain:
      'Nếu $a + b + c = 0$ thì $x_1 = 1, x_2 = \\frac{c}{a}$; nếu $a - b + c = 0$ thì $x_1 = -1, x_2 = -\\frac{c}{a}$.',
    conditions:
      'Bắt buộc kiểm tra $a \\neq 0$ và $\\Delta \\ge 0$ (hoặc $\\Delta > 0$ khi yêu cầu hai nghiệm phân biệt) trước khi áp dụng định lí Vi-ét.',
    example: {
      prompt:
        'Cho phương trình $x^2 - 5x + 3 = 0$. Không giải phương trình, hãy chứng tỏ phương trình có hai nghiệm phân biệt $x_1, x_2$ và tính $A = x_1^2 + x_2^2$.',
      solution:
        'Ta có $\\Delta = (-5)^2 - 4 \\cdot 1 \\cdot 3 = 13 > 0$, nên phương trình có hai nghiệm phân biệt $x_1, x_2$.\n\nTheo định lí Vi-ét: $x_1 + x_2 = 5$ và $x_1 x_2 = 3$.\n\n$$A = x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = 5^2 - 2 \\cdot 3 = 19$$',
    },
    method: [
      'Xác định đúng hệ số $a, b, c$ (kèm dấu).',
      'Tính $\\Delta$ hoặc $\\Delta\'$ để khẳng định có nghiệm.',
      'Viết hệ thức Vi-ét cho $x_1 + x_2$ và $x_1 x_2$.',
      'Biến đổi biểu thức về $S, P$ rồi thay số.',
    ],
    commonErrors: [
      'Quên dấu trừ ở tổng: viết nhầm $x_1 + x_2 = \\frac{b}{a}$.',
      'Quên điều kiện $\\Delta \\ge 0$ khi tìm tham số $m$.',
      'Nhầm $(x_1 + x_2)^2$ với $x_1^2 + x_2^2$.',
    ],
    examTraps: [
      'Khi $x_1, x_2$ ở mẫu hoặc trong căn, phải thêm điều kiện $P \\neq 0$ hoặc $S > 0, P > 0$.',
      'Với biểu thức không đối xứng, dùng phương trình gốc để hạ bậc.',
    ],
    memoryTip: 'Tổng trừ bờ chia a, tích cờ chia a — kiểm tra đen-ta trước khi thay!',
    selfCheck: {
      question:
        'Cho phương trình $2x^2 - 6x - 5 = 0$ có hai nghiệm $x_1, x_2$. Giá trị $M = x_1 + x_2 + 2x_1 x_2$ là:',
      options: { A: '$-8$', B: '$-2$', C: '$2$', D: '$8$' },
      answer: 'B',
      explanation:
        'Do $a \\cdot c = -10 < 0$ nên phương trình có 2 nghiệm phân biệt. Theo Vi-ét: $x_1 + x_2 = 3$, $x_1 x_2 = -\\frac{5}{2}$. Do đó $M = 3 + 2(-\\frac{5}{2}) = -2$.',
    },
    related: ['toan_9_phuong_trinh_bac_hai', 'toan_9_ham_so_ax2'],
  },
  {
    id: 'toan_9_lap_pt_bac_hai',
    subject: 'toan',
    grade: 9,
    category: 'Chương VI: Hàm số y = ax² và Phương trình bậc hai',
    subcategory: 'Đại số',
    name: 'Giải bài toán bằng cách lập phương trình bậc hai',
    isExamFocus: true,
  },

  // Chương VII & VIII: Thống kê và Xác suất
  {
    id: 'toan_9_tan_so_bieu_do',
    subject: 'toan',
    grade: 9,
    category: 'Chương VII: Tần số và tần số tương đối',
    subcategory: 'Thống kê & Xác suất',
    name: 'Bảng tần số và biểu đồ tần số',
    isExamFocus: false,
  },
  {
    id: 'toan_9_tan_so_tuong_doi',
    subject: 'toan',
    grade: 9,
    category: 'Chương VII: Tần số và tần số tương đối',
    subcategory: 'Thống kê & Xác suất',
    name: 'Bảng tần số tương đối và biểu đồ tần số tương đối',
    isExamFocus: true,
  },
  {
    id: 'toan_9_tan_so_ghep_nhom',
    subject: 'toan',
    grade: 9,
    category: 'Chương VII: Tần số và tần số tương đối',
    subcategory: 'Thống kê & Xác suất',
    name: 'Bảng và biểu đồ tần số tương đối ghép nhóm',
    isExamFocus: false,
  },
  {
    id: 'toan_9_phep_thu_khong_gian_mau',
    subject: 'toan',
    grade: 9,
    category: 'Chương VIII: Xác suất của biến cố',
    subcategory: 'Thống kê & Xác suất',
    name: 'Phép thử ngẫu nhiên và không gian mẫu',
    isExamFocus: true,
  },
  {
    id: 'toan_9_xac_suat_bien_co',
    subject: 'toan',
    grade: 9,
    category: 'Chương VIII: Xác suất của biến cố',
    subcategory: 'Thống kê & Xác suất',
    name: 'Xác suất của biến cố liên quan tới phép thử',
    isExamFocus: true,
  },

  // Chương IX & X: Đường tròn ngoại tiếp/nội tiếp & Hình khối
  {
    id: 'toan_9_duong_tron_goc_noi_tiep',
    subject: 'toan',
    grade: 9,
    category: 'Chương IX: Đường tròn ngoại tiếp và nội tiếp',
    subcategory: 'Hình học',
    name: 'Góc nội tiếp và tứ giác nội tiếp',
    isExamFocus: true,
    objectives: [
      'Phát biểu và vận dụng định lí về số đo góc nội tiếp, góc ở tâm.',
      'Nhận biết nhanh 4 dấu hiệu chứng minh tứ giác nội tiếp đường tròn.',
      'Vận dụng tính chất tổng hai góc đối bằng $180^\\circ$ để tính góc và chứng minh đồng dạng.',
    ],
    definition:
      'Góc nội tiếp có đỉnh nằm trên đường tròn và hai cạnh chứa hai dây cung. Tứ giác có bốn đỉnh cùng nằm trên một đường tròn gọi là tứ giác nội tiếp.',
    formulas: [
      '\\widehat{ABC} = \\frac{1}{2}\\operatorname{sđ}\\overset{\\frown}{AC} = \\frac{1}{2}\\widehat{AOC}',
      'ABCD \\text{ nội tiếp} \\iff \\widehat{A} + \\widehat{C} = 180^\\circ \\text{ hoặc } \\widehat{B} + \\widehat{D} = 180^\\circ',
      '\\widehat{BAC} = \\widehat{BDC} \\text{ (cùng chắn cung } BC\\text{)}',
    ],
    formulaExplain:
      'Góc nội tiếp chắn nửa đường tròn bằng $90^\\circ$. Hai đỉnh kề cùng nhìn đoạn chứa hai đỉnh còn lại dưới góc $90^\\circ$ thì tứ giác nội tiếp đường tròn đường kính là đoạn đó.',
    conditions:
      'Khi dùng dấu hiệu hai đỉnh kề cùng nhìn một cạnh dưới hai góc bằng nhau, hai đỉnh đó phải nằm cùng phía đối với đường thẳng chứa cạnh.',
    example: {
      prompt:
        'Cho tam giác $ABC$ nội tiếp $(O)$ có $\\widehat{ABC} = 35^\\circ$ ($O$ nằm trong tam giác). Tính $\\widehat{OAC}$.',
      solution:
        'Góc ở tâm cùng chắn cung nhỏ $AC$: $\\widehat{AOC} = 2\\widehat{ABC} = 70^\\circ$.\n\nVì $\\triangle OAC$ cân tại $O$ ($OA = OC = R$):\n$$\\widehat{OAC} = \\frac{180^\\circ - 70^\\circ}{2} = 55^\\circ$$',
    },
    method: [
      'Đánh dấu ngay các góc vuông do đường cao hoặc tiếp tuyến tạo ra.',
      'Ưu tiên dấu hiệu tổng hai góc đối bằng $180^\\circ$ (thường gặp $90^\\circ + 90^\\circ$).',
      'Sau khi chứng minh nội tiếp, khai thác ngay các góc nội tiếp cùng chắn một cung.',
    ],
    commonErrors: [
      'Nhầm góc nội tiếp bằng góc ở tâm thay vì bằng một nửa.',
      'Viết sai thứ tự đỉnh của tứ giác nội tiếp.',
    ],
    examTraps: [
      'Không phân biệt cung lớn và cung nhỏ khi góc nội tiếp là góc tù.',
    ],
    memoryTip: 'Đối nhau bù đủ trăm tám; kề nhau cùng nhìn đoạn thẳng chung góc bằng.',
    selfCheck: {
      question:
        'Cho tứ giác $ABCD$ nội tiếp $(O)$, biết $\\widehat{BAD} = 68^\\circ$. Số đo góc $\\widehat{BCD}$ là:',
      options: { A: '$22^\\circ$', B: '$68^\\circ$', C: '$112^\\circ$', D: '$136^\\circ$' },
      answer: 'C',
      explanation:
        'Vì tứ giác $ABCD$ nội tiếp nên $\\widehat{BCD} = 180^\\circ - 68^\\circ = 112^\\circ$.',
    },
    related: ['toan_9_ngoai_tiep_noi_tiep', 'toan_9_vi_tri_duong_thang_duong_tron'],
  },
  {
    id: 'toan_9_ngoai_tiep_noi_tiep',
    subject: 'toan',
    grade: 9,
    category: 'Chương IX: Đường tròn ngoại tiếp và nội tiếp',
    subcategory: 'Hình học',
    name: 'Đường tròn ngoại tiếp và đường tròn nội tiếp tam giác',
    isExamFocus: true,
  },
  {
    id: 'toan_9_da_giac_deu',
    subject: 'toan',
    grade: 9,
    category: 'Chương IX: Đường tròn ngoại tiếp và nội tiếp',
    subcategory: 'Hình học',
    name: 'Đa giác đều và phép quay',
    isExamFocus: false,
  },
  {
    id: 'toan_9_hinh_tru_hinh_non',
    subject: 'toan',
    grade: 9,
    category: 'Chương X: Một số hình khối trong thực tiễn',
    subcategory: 'Hình học',
    name: 'Hình trụ và hình nón (Diện tích xung quanh, thể tích)',
    isExamFocus: true,
  },
  {
    id: 'toan_9_hinh_cau',
    subject: 'toan',
    grade: 9,
    category: 'Chương X: Một số hình khối trong thực tiễn',
    subcategory: 'Hình học',
    name: 'Hình cầu (Diện tích mặt cầu, thể tích)',
    isExamFocus: true,
  },

  // ===================== TOÁN LỚP 8 =====================
  { id: 'toan_8_don_thuc', subject: 'toan', grade: 8, category: 'Chương I: Đa thức', subcategory: 'Đại số', name: 'Đơn thức', isExamFocus: false },
  { id: 'toan_8_da_thuc', subject: 'toan', grade: 8, category: 'Chương I: Đa thức', subcategory: 'Đại số', name: 'Đa thức nhiều biến', isExamFocus: false },
  { id: 'toan_8_cong_tru_da_thuc', subject: 'toan', grade: 8, category: 'Chương I: Đa thức', subcategory: 'Đại số', name: 'Phép cộng và phép trừ đa thức', isExamFocus: false },
  { id: 'toan_8_nhan_da_thuc', subject: 'toan', grade: 8, category: 'Chương I: Đa thức', subcategory: 'Đại số', name: 'Phép nhân đa thức', isExamFocus: true },
  { id: 'toan_8_chia_da_thuc_don_thuc', subject: 'toan', grade: 8, category: 'Chương I: Đa thức', subcategory: 'Đại số', name: 'Phép chia đa thức cho đơn thức', isExamFocus: false },

  { id: 'toan_8_hdt_binh_phuong', subject: 'toan', grade: 8, category: 'Chương II: Hằng đẳng thức đáng nhớ', subcategory: 'Đại số', name: 'Hiệu hai bình phương, bình phương của tổng và hiệu', isExamFocus: true },
  { id: 'toan_8_hdt_lap_phuong', subject: 'toan', grade: 8, category: 'Chương II: Hằng đẳng thức đáng nhớ', subcategory: 'Đại số', name: 'Lập phương của một tổng hoặc một hiệu', isExamFocus: false },
  { id: 'toan_8_hdt_tong_hieu_lap_phuong', subject: 'toan', grade: 8, category: 'Chương II: Hằng đẳng thức đáng nhớ', subcategory: 'Đại số', name: 'Tổng và hiệu hai lập phương', isExamFocus: false },
  { id: 'toan_8_phan_tich_nhan_tu', subject: 'toan', grade: 8, category: 'Chương II: Hằng đẳng thức đáng nhớ', subcategory: 'Đại số', name: 'Phân tích đa thức thành nhân tử', isExamFocus: true },

  { id: 'toan_8_tu_giac', subject: 'toan', grade: 8, category: 'Chương III: Tứ giác', subcategory: 'Hình học', name: 'Tứ giác và tổng các góc', isExamFocus: false },
  { id: 'toan_8_hinh_thang_can', subject: 'toan', grade: 8, category: 'Chương III: Tứ giác', subcategory: 'Hình học', name: 'Hình thang cân', isExamFocus: false },
  { id: 'toan_8_hinh_binh_hanh', subject: 'toan', grade: 8, category: 'Chương III: Tứ giác', subcategory: 'Hình học', name: 'Hình bình hành', isExamFocus: true },
  { id: 'toan_8_hinh_chu_nhat', subject: 'toan', grade: 8, category: 'Chương III: Tứ giác', subcategory: 'Hình học', name: 'Hình chữ nhật', isExamFocus: true },
  { id: 'toan_8_hinh_thoi_vuong', subject: 'toan', grade: 8, category: 'Chương III: Tứ giác', subcategory: 'Hình học', name: 'Hình thoi và hình vuông', isExamFocus: true },

  { id: 'toan_8_dinh_li_thales', subject: 'toan', grade: 8, category: 'Chương IV: Định lí Thalès', subcategory: 'Hình học', name: 'Định lí Thalès trong tam giác', isExamFocus: true },
  { id: 'toan_8_duong_trung_binh', subject: 'toan', grade: 8, category: 'Chương IV: Định lí Thalès', subcategory: 'Hình học', name: 'Đường trung bình của tam giác', isExamFocus: true },
  { id: 'toan_8_duong_phan_giac_tam_giac', subject: 'toan', grade: 8, category: 'Chương IV: Định lí Thalès', subcategory: 'Hình học', name: 'Tính chất đường phân giác của tam giác', isExamFocus: true },

  { id: 'toan_8_du_lieu_phan_loai', subject: 'toan', grade: 8, category: 'Chương V: Dữ liệu và biểu đồ', subcategory: 'Thống kê & Xác suất', name: 'Thu thập và phân loại dữ liệu', isExamFocus: false },
  { id: 'toan_8_bieu_dien_bieu_do', subject: 'toan', grade: 8, category: 'Chương V: Dữ liệu và biểu đồ', subcategory: 'Thống kê & Xác suất', name: 'Biểu diễn dữ liệu bằng bảng và biểu đồ', isExamFocus: false },
  { id: 'toan_8_phan_tich_thong_ke', subject: 'toan', grade: 8, category: 'Chương V: Dữ liệu và biểu đồ', subcategory: 'Thống kê & Xác suất', name: 'Phân tích số liệu thống kê dựa vào biểu đồ', isExamFocus: false },

  { id: 'toan_8_phan_thuc_dai_so', subject: 'toan', grade: 8, category: 'Chương VI: Phân thức đại số', subcategory: 'Đại số', name: 'Phân thức đại số và tính chất cơ bản', isExamFocus: true },
  { id: 'toan_8_cong_tru_phan_thuc', subject: 'toan', grade: 8, category: 'Chương VI: Phân thức đại số', subcategory: 'Đại số', name: 'Phép cộng và phép trừ phân thức đại số', isExamFocus: true },
  { id: 'toan_8_nhan_chia_phan_thuc', subject: 'toan', grade: 8, category: 'Chương VI: Phân thức đại số', subcategory: 'Đại số', name: 'Phép nhân và phép chia phân thức đại số', isExamFocus: true },

  { id: 'toan_8_pt_bac_nhat_mot_an', subject: 'toan', grade: 8, category: 'Chương VII: Phương trình và hàm số bậc nhất', subcategory: 'Đại số', name: 'Phương trình bậc nhất một ẩn', isExamFocus: true },
  { id: 'toan_8_lap_pt_bac_nhat', subject: 'toan', grade: 8, category: 'Chương VII: Phương trình và hàm số bậc nhất', subcategory: 'Đại số', name: 'Giải bài toán bằng cách lập phương trình', isExamFocus: true },
  { id: 'toan_8_ham_so_bac_nhat', subject: 'toan', grade: 8, category: 'Chương VII: Phương trình và hàm số bậc nhất', subcategory: 'Đại số', name: 'Hàm số bậc nhất và đồ thị y = ax + b', isExamFocus: true },
  { id: 'toan_8_he_so_goc', subject: 'toan', grade: 8, category: 'Chương VII: Phương trình và hàm số bậc nhất', subcategory: 'Đại số', name: 'Hệ số góc của đường thẳng', isExamFocus: true },

  { id: 'toan_8_xac_suat_ti_so', subject: 'toan', grade: 8, category: 'Chương VIII: Mở đầu về xác suất', subcategory: 'Thống kê & Xác suất', name: 'Tính xác suất của biến cố bằng tỉ số', isExamFocus: false },

  { id: 'toan_8_tam_giac_dong_dang', subject: 'toan', grade: 8, category: 'Chương IX: Tam giác đồng dạng', subcategory: 'Hình học', name: 'Hai tam giác đồng dạng và ba trường hợp đồng dạng', isExamFocus: true },
  { id: 'toan_8_dinh_li_pythagore', subject: 'toan', grade: 8, category: 'Chương IX: Tam giác đồng dạng', subcategory: 'Hình học', name: 'Định lí Pythagore và ứng dụng', isExamFocus: true },
  { id: 'toan_8_dong_dang_tam_giac_vuong', subject: 'toan', grade: 8, category: 'Chương IX: Tam giác đồng dạng', subcategory: 'Hình học', name: 'Các trường hợp đồng dạng của hai tam giác vuông', isExamFocus: true },

  { id: 'toan_8_hinh_chop_deu', subject: 'toan', grade: 8, category: 'Chương X: Một số hình khối trong thực tiễn', subcategory: 'Hình học', name: 'Hình chóp tam giác đều và hình chóp tứ giác đều', isExamFocus: false },

  // ===================== TOÁN LỚP 7 =====================
  { id: 'toan_7_so_huu_ti', subject: 'toan', grade: 7, category: 'Chương I: Số hữu tỉ', subcategory: 'Số & Đại số', name: 'Tập hợp các số hữu tỉ và các phép tính', isExamFocus: false },
  { id: 'toan_7_luy_thua_so_huu_ti', subject: 'toan', grade: 7, category: 'Chương I: Số hữu tỉ', subcategory: 'Số & Đại số', name: 'Lũy thừa với số mũ tự nhiên của một số hữu tỉ', isExamFocus: false },
  { id: 'toan_7_quy_tac_chuyen_ve', subject: 'toan', grade: 7, category: 'Chương I: Số hữu tỉ', subcategory: 'Số & Đại số', name: 'Thứ tự thực hiện phép tính và quy tắc chuyển vế', isExamFocus: false },

  { id: 'toan_7_so_vo_ti_can_bac_hai', subject: 'toan', grade: 7, category: 'Chương II: Số thực', subcategory: 'Số & Đại số', name: 'Số vô tỉ và căn bậc hai số học', isExamFocus: true },
  { id: 'toan_7_tap_hop_so_thuc', subject: 'toan', grade: 7, category: 'Chương II: Số thực', subcategory: 'Số & Đại số', name: 'Tập hợp các số thực và giá trị tuyệt đối', isExamFocus: false },

  { id: 'toan_7_goc_dac_biet_phan_giac', subject: 'toan', grade: 7, category: 'Chương III: Góc và đường thẳng song song', subcategory: 'Hình học', name: 'Góc ở vị trí đặc biệt và tia phân giác của một góc', isExamFocus: false },
  { id: 'toan_7_duong_thang_song_song', subject: 'toan', grade: 7, category: 'Chương III: Góc và đường thẳng song song', subcategory: 'Hình học', name: 'Hai đường thẳng song song, dấu hiệu nhận biết và tiên đề Euclid', isExamFocus: true },
  { id: 'toan_7_dinh_li_chung_minh', subject: 'toan', grade: 7, category: 'Chương III: Góc và đường thẳng song song', subcategory: 'Hình học', name: 'Định lí và chứng minh định lí', isExamFocus: false },

  { id: 'toan_7_tong_goc_tam_giac', subject: 'toan', grade: 7, category: 'Chương IV: Tam giác bằng nhau', subcategory: 'Hình học', name: 'Tổng các góc trong một tam giác', isExamFocus: true },
  { id: 'toan_7_tam_giac_bang_nhau', subject: 'toan', grade: 7, category: 'Chương IV: Tam giác bằng nhau', subcategory: 'Hình học', name: 'Các trường hợp bằng nhau của tam giác (c.c.c, c.g.c, g.c.g)', isExamFocus: true },
  { id: 'toan_7_tam_giac_vuong_bang_nhau', subject: 'toan', grade: 7, category: 'Chương IV: Tam giác bằng nhau', subcategory: 'Hình học', name: 'Các trường hợp bằng nhau của tam giác vuông', isExamFocus: true },
  { id: 'toan_7_tam_giac_can_trung_truc', subject: 'toan', grade: 7, category: 'Chương IV: Tam giác bằng nhau', subcategory: 'Hình học', name: 'Tam giác cân và đường trung trực của đoạn thẳng', isExamFocus: true },

  { id: 'toan_7_bieu_do_quat_doan_thang', subject: 'toan', grade: 7, category: 'Chương V: Thu thập và biểu diễn dữ liệu', subcategory: 'Thống kê & Xác suất', name: 'Biểu đồ hình quạt tròn và biểu đồ đoạn thẳng', isExamFocus: false },

  { id: 'toan_7_ti_le_thuc', subject: 'toan', grade: 7, category: 'Chương VI: Tỉ lệ thức và đại lượng tỉ lệ', subcategory: 'Số & Đại số', name: 'Tỉ lệ thức và tính chất của dãy tỉ số bằng nhau', isExamFocus: true },
  { id: 'toan_7_ti_le_thuan_nghich', subject: 'toan', grade: 7, category: 'Chương VI: Tỉ lệ thức và đại lượng tỉ lệ', subcategory: 'Số & Đại số', name: 'Đại lượng tỉ lệ thuận và tỉ lệ nghịch', isExamFocus: false },

  { id: 'toan_7_da_thuc_mot_bien', subject: 'toan', grade: 7, category: 'Chương VII: Biểu thức đại số và đa thức một biến', subcategory: 'Số & Đại số', name: 'Biểu thức đại số và đa thức một biến', isExamFocus: false },
  { id: 'toan_7_phep_tinh_da_thuc_mot_bien', subject: 'toan', grade: 7, category: 'Chương VII: Biểu thức đại số và đa thức một biến', subcategory: 'Số & Đại số', name: 'Cộng, trừ, nhân, chia đa thức một biến', isExamFocus: false },

  { id: 'toan_7_bien_co_xac_suat', subject: 'toan', grade: 7, category: 'Chương VIII: Làm quen với biến cố và xác suất', subcategory: 'Thống kê & Xác suất', name: 'Làm quen với biến cố và xác suất của biến cố', isExamFocus: false },

  { id: 'toan_7_quan_he_canh_goc', subject: 'toan', grade: 7, category: 'Chương IX: Quan hệ giữa các yếu tố trong tam giác', subcategory: 'Hình học', name: 'Quan hệ góc và cạnh đối diện, bất đẳng thức tam giác', isExamFocus: true },
  { id: 'toan_7_duong_dong_quy', subject: 'toan', grade: 7, category: 'Chương IX: Quan hệ giữa các yếu tố trong tam giác', subcategory: 'Hình học', name: 'Sự đồng quy của ba đường trung tuyến, phân giác, trung trực, đường cao', isExamFocus: true },

  { id: 'toan_7_hinh_khoi_thuc_tien', subject: 'toan', grade: 7, category: 'Chương X: Một số hình khối trong thực tiễn', subcategory: 'Hình học', name: 'Hình hộp chữ nhật, lập phương và lăng trụ đứng', isExamFocus: false },

  // ===================== TOÁN LỚP 6 =====================
  { id: 'toan_6_tap_hop_so_tu_nhien', subject: 'toan', grade: 6, category: 'Chương I: Tập hợp các số tự nhiên', subcategory: 'Số & Đại số', name: 'Tập hợp, ghi số và thứ tự trong tập hợp số tự nhiên', isExamFocus: false },
  { id: 'toan_6_luy_thua_thu_tu', subject: 'toan', grade: 6, category: 'Chương I: Tập hợp các số tự nhiên', subcategory: 'Số & Đại số', name: 'Lũy thừa với số mũ tự nhiên và thứ tự thực hiện phép tính', isExamFocus: false },

  { id: 'toan_6_dau_hieu_chia_het', subject: 'toan', grade: 6, category: 'Chương II: Tính chia hết trong số tự nhiên', subcategory: 'Số & Đại số', name: 'Quan hệ chia hết, dấu hiệu chia hết và số nguyên tố', isExamFocus: false },
  { id: 'toan_6_ucln_bcnn', subject: 'toan', grade: 6, category: 'Chương II: Tính chia hết trong số tự nhiên', subcategory: 'Số & Đại số', name: 'Ước chung lớn nhất (ƯCLN) và Bội chung nhỏ nhất (BCNN)', isExamFocus: false },

  { id: 'toan_6_so_nguyen_phep_tinh', subject: 'toan', grade: 6, category: 'Chương III: Số nguyên', subcategory: 'Số & Đại số', name: 'Tập hợp số nguyên, cộng trừ nhân chia và quy tắc dấu ngoặc', isExamFocus: false },

  { id: 'toan_6_hinh_phang_chu_vi_dien_tich', subject: 'toan', grade: 6, category: 'Chương IV: Một số hình phẳng trong thực tiễn', subcategory: 'Hình học', name: 'Các hình phẳng cơ bản, chu vi và diện tích tứ giác', isExamFocus: false },
  { id: 'toan_6_tinh_doi_xung', subject: 'toan', grade: 6, category: 'Chương V: Tính đối xứng của hình phẳng', subcategory: 'Hình học', name: 'Hình có trục đối xứng và hình có tâm đối xứng', isExamFocus: false },

  { id: 'toan_6_phan_so', subject: 'toan', grade: 6, category: 'Chương VI: Phân số', subcategory: 'Số & Đại số', name: 'Mở rộng phân số, so sánh và các phép tính với phân số', isExamFocus: false },
  { id: 'toan_6_so_thap_phan_phan_tram', subject: 'toan', grade: 6, category: 'Chương VII: Số thập phân', subcategory: 'Số & Đại số', name: 'Số thập phân, làm tròn và bài toán tỉ số phần trăm', isExamFocus: false },

  { id: 'toan_6_diem_duong_thang_doan', subject: 'toan', grade: 6, category: 'Chương VIII: Những hình học cơ bản', subcategory: 'Hình học', name: 'Điểm, đường thẳng, tia, đoạn thẳng và trung điểm', isExamFocus: false },
  { id: 'toan_6_goc_so_do_goc', subject: 'toan', grade: 6, category: 'Chương VIII: Những hình học cơ bản', subcategory: 'Hình học', name: 'Góc và số đo góc', isExamFocus: false },

  { id: 'toan_6_thong_ke_xac_suat', subject: 'toan', grade: 6, category: 'Chương IX: Dữ liệu và xác suất thực nghiệm', subcategory: 'Thống kê & Xác suất', name: 'Bảng thống kê, biểu đồ cột và xác suất thực nghiệm', isExamFocus: false },
];
