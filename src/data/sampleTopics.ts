import { VerifiedTopic } from '../types/knowledge';

export const SAMPLE_TOPICS: VerifiedTopic[] = [
  // ===================== TOÁN HỌC (3) =====================
  {
    id: 'toan_9_he_thuc_viet',
    subject: 'toan',
    grade: 9,
    category: 'Đại số',
    subcategory: 'Phương trình bậc hai',
    name: 'Định lí Vi-ét và ứng dụng',
    isExamFocus: true,
    objectives: [
      'Nắm vững điều kiện có nghiệm và công thức tính tổng, tích hai nghiệm của phương trình bậc hai.',
      'Tính được giá trị biểu thức đối xứng của hai nghiệm mà không cần giải trực tiếp.',
      'Nhẩm nhanh nghiệm trong các trường hợp đặc biệt và tìm tham số $m$ thỏa mãn hệ thức cho trước.',
    ],
    definition:
      'Nếu phương trình bậc hai một ẩn $ax^2 + bx + c = 0$ ($a \\neq 0$) có hai nghiệm $x_1, x_2$ (phân biệt hoặc kép, tức là $\\Delta \\ge 0$) thì tổng và tích của hai nghiệm liên hệ trực tiếp với các hệ số $a, b, c$ theo định lí Vi-ét.',
    formulas: [
      '\\Delta = b^2 - 4ac \\ge 0',
      'S = x_1 + x_2 = -\\frac{b}{a}, \\qquad P = x_1 x_2 = \\frac{c}{a}',
      'x_1^2 + x_2^2 = S^2 - 2P',
      '\\frac{1}{x_1} + \\frac{1}{x_2} = \\frac{S}{P} \\quad (x_1, x_2 \\neq 0)',
    ],
    formulaExplain:
      'Khi đặt $S = x_1 + x_2$ và $P = x_1 x_2$, mọi biểu thức đối xứng cơ bản đều biến đổi được về $S$ và $P$. Trường hợp nhẩm nghiệm: nếu $a + b + c = 0$ thì $x_1 = 1, x_2 = \\frac{c}{a}$; nếu $a - b + c = 0$ thì $x_1 = -1, x_2 = -\\frac{c}{a}$.',
    conditions:
      'Bắt buộc kiểm tra $a \\neq 0$ và $\\Delta \\ge 0$ (hoặc $\\Delta > 0$ nếu đề yêu cầu hai nghiệm phân biệt) trước khi áp dụng định lí Vi-ét.',
    example: {
      prompt:
        'Cho phương trình $x^2 - 5x + 3 = 0$. Không giải phương trình, hãy chứng tỏ phương trình có hai nghiệm phân biệt $x_1, x_2$ và tính $A = x_1^2 + x_2^2$.',
      solution:
        'Ta có $a = 1, b = -5, c = 3$.\n\n**Bước 1:** Xét biệt thức $\\Delta = (-5)^2 - 4 \\cdot 1 \\cdot 3 = 25 - 12 = 13 > 0$, nên phương trình có hai nghiệm phân biệt $x_1, x_2$.\n\n**Bước 2:** Theo định lí Vi-ét:\n$$x_1 + x_2 = -\\frac{-5}{1} = 5, \\qquad x_1 x_2 = \\frac{3}{1} = 3$$\n\n**Bước 3:** Biến đổi biểu thức $A$:\n$$A = x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = 5^2 - 2 \\cdot 3 = 19$$',
    },
    method: [
      'Xác định đúng hệ số $a, b, c$ (nhớ kèm dấu trừ nếu có).',
      'Tính $\\Delta$ (hoặc $\\Delta\'$) để khẳng định phương trình có nghiệm.',
      'Viết hệ thức Vi-ét cho $x_1 + x_2$ và $x_1 x_2$.',
      'Đưa biểu thức cần tính về dạng chứa $S = x_1 + x_2$ và $P = x_1 x_2$ rồi thay số.',
    ],
    commonErrors: [
      'Quên dấu trừ ở công thức tổng: viết nhầm $x_1 + x_2 = \\frac{b}{a}$ thay vì $-\\frac{b}{a}$.',
      'Quên điều kiện $\\Delta \\ge 0$ (hoặc $\\Delta > 0$) khi tìm tham số $m$, dẫn tới nhận giá trị $m$ loại.',
      'Nhầm lẫn $(x_1 + x_2)^2$ với $x_1^2 + x_2^2$ (thiếu $-2x_1 x_2$).',
    ],
    examTraps: [
      'Đề bài cho $x_1, x_2$ ở mẫu số hoặc trong căn bậc hai: phải thêm điều kiện $P \\neq 0$ hoặc $S > 0, P > 0$.',
      'Với biểu thức không đối xứng (ví dụ $x_1^2 + 5x_2$), cần dùng phương trình gốc để hạ bậc $x_1^2 = -\\frac{b}{a}x_1 - \\frac{c}{a}$.',
    ],
    memoryTip: 'Tổng trừ bờ chia a, tích cờ chia a — kiểm tra đen-ta trước khi thay!',
    selfCheck: {
      question:
        'Cho phương trình $2x^2 - 6x - 5 = 0$ có hai nghiệm $x_1, x_2$. Giá trị của biểu thức $M = x_1 + x_2 + 2x_1 x_2$ là:',
      options: {
        A: '$-8$',
        B: '$-2$',
        C: '$2$',
        D: '$8$',
      },
      answer: 'B',
      explanation:
        'Vì $a = 2$ và $c = -5$ trái dấu ($a \\cdot c = -10 < 0$) nên phương trình luôn có hai nghiệm phân biệt. Theo Vi-ét: $x_1 + x_2 = -\\frac{-6}{2} = 3$ và $x_1 x_2 = -\\frac{5}{2}$. Do đó $M = 3 + 2\\left(-\\frac{5}{2}\\right) = 3 - 5 = -2$.',
    },
    related: ['toan_9_he_phuong_trinh_bac_nhat', 'toan_9_duong_tron_goc_noi_tiep'],
  },
  {
    id: 'toan_9_he_phuong_trinh_bac_nhat',
    subject: 'toan',
    grade: 9,
    category: 'Đại số',
    subcategory: 'Hệ phương trình',
    name: 'Hệ hai phương trình bậc nhất hai ẩn',
    isExamFocus: true,
    objectives: [
      'Giải thành thạo hệ phương trình bằng phương pháp thế và phương pháp cộng đại số.',
      'Biết đặt ẩn phụ để đưa hệ phương trình phức tạp (chứa phân thức, căn thức) về hệ cơ bản.',
      'Vận dụng lập hệ phương trình để giải bài toán thực tế (chuyển động, năng suất, phần trăm).',
    ],
    definition:
      'Hệ hai phương trình bậc nhất hai ẩn có dạng $\\begin{cases} ax + by = c \\\\ a\'x + b\'y = c\' \\end{cases}$ với $x, y$ là hai ẩn số. Nghiệm của hệ là cặp số $(x_0; y_0)$ đồng thời thỏa mãn cả hai phương trình.',
    formulas: [
      '\\begin{cases} ax + by = c \\\\ a\'x + b\'y = c\' \\end{cases}',
      '\\text{Số nghiệm: } \\frac{a}{a\'} \\neq \\frac{b}{b\'} \\Rightarrow \\text{1 nghiệm duy nhất}',
      '\\frac{a}{a\'} = \\frac{b}{b\'} \\neq \\frac{c}{c\'} \\Rightarrow \\text{Vô nghiệm}',
      '\\frac{a}{a\'} = \\frac{b}{b\'} = \\frac{c}{c\'} \\Rightarrow \\text{Vô số nghiệm}',
    ],
    formulaExplain:
      'Phương pháp cộng đại số đặc biệt nhanh khi hệ số của một ẩn bằng nhau (trừ từng vế) hoặc đối nhau (cộng từng vế). Phương pháp thế phù hợp khi có một ẩn mang hệ số $1$ hoặc $-1$.',
    conditions:
      'Nếu hệ chứa biểu thức dưới mẫu hoặc trong căn, phải đặt điều kiện xác định (ĐKXĐ) trước khi đặt ẩn phụ và đối chiếu kết quả cuối cùng.',
    example: {
      prompt: 'Giải hệ phương trình $\\begin{cases} 2x + y = 7 \\\\ x - y = 2 \\end{cases}$.',
      solution:
        'Vì hệ số của $y$ là $1$ và $-1$ (đối nhau), ta dùng **phương pháp cộng đại số**:\n\nCộng từng vế hai phương trình:\n$$(2x + y) + (x - y) = 7 + 2 \\Rightarrow 3x = 9 \\Rightarrow x = 3$$\n\nThay $x = 3$ vào phương trình thứ hai:\n$$3 - y = 2 \\Rightarrow y = 1$$\n\nVậy hệ phương trình có nghiệm duy nhất $(x; y) = (3; 1)$.',
    },
    method: [
      'Tìm ĐKXĐ nếu có ẩn ở mẫu hoặc trong căn.',
      'Chọn phương pháp thế hoặc cộng đại số (hoặc đặt ẩn phụ $u, v$).',
      'Giải phương trình một ẩn thu được, rồi suy ra ẩn còn lại.',
      'Thử lại cặp nghiệm vào cả hai phương trình ban đầu để chắc chắn không tính nhầm.',
    ],
    commonErrors: [
      'Quên nhân hệ số cho cả vế phải khi quy đồng hoặc nhân phương trình.',
      'Đặt ẩn phụ tìm ra $u, v$ nhưng vội kết luận đó là nghiệm $(x; y)$ mà quên trả lại ẩn gốc.',
      'Quên đổi dấu khi trừ từng vế hai phương trình.',
    ],
    examTraps: [
      'Bài toán thực tế hỏi cả hai đại lượng hoặc hỏi đại lượng sau khi đã tăng/giảm phần trăm.',
      'Viết thứ tự cặp nghiệm $(x; y)$ bị đảo ngược thành $(y; x)$ khi giải tìm $y$ trước.',
    ],
    memoryTip: 'Cùng dấu thì trừ, trái dấu thì cộng; giải xong thay ngược kiểm tra ngay!',
    selfCheck: {
      question:
        'Nếu $(x_0; y_0)$ là nghiệm của hệ $\\begin{cases} x + 2y = 7 \\\\ 3x - 2y = 5 \\end{cases}$ thì tổng $x_0 + y_0$ bằng:',
      options: {
        A: '$4$',
        B: '$5$',
        C: '$6$',
        D: '$7$',
      },
      answer: 'B',
      explanation:
        'Cộng từng vế hai phương trình ta được $4x = 12 \\Rightarrow x_0 = 3$. Thay $x_0 = 3$ vào phương trình thứ nhất: $3 + 2y_0 = 7 \\Rightarrow 2y_0 = 4 \\Rightarrow y_0 = 2$. Vậy $x_0 + y_0 = 3 + 2 = 5$.',
    },
    related: ['toan_9_he_thuc_viet', 'toan_9_duong_tron_goc_noi_tiep'],
  },
  {
    id: 'toan_9_duong_tron_goc_noi_tiep',
    subject: 'toan',
    grade: 9,
    category: 'Hình học',
    subcategory: 'Đường tròn & Góc',
    name: 'Góc nội tiếp và tứ giác nội tiếp',
    isExamFocus: true,
    objectives: [
      'Phát biểu và vận dụng định lí về số đo góc nội tiếp, góc ở tâm và góc tạo bởi tiếp tuyến và dây cung.',
      'Nhận biết nhanh 4 dấu hiệu chứng minh tứ giác nội tiếp đường tròn.',
      'Vận dụng tính chất tổng hai góc đối bằng $180^\\circ$ để tính góc và chứng minh các hệ thức hình học.',
    ],
    definition:
      'Góc nội tiếp là góc có đỉnh nằm trên đường tròn và hai cạnh chứa hai dây cung của đường tròn đó. Tứ giác có bốn đỉnh cùng nằm trên một đường tròn gọi là tứ giác nội tiếp đường tròn.',
    formulas: [
      '\\widehat{ABC} = \\frac{1}{2}\\operatorname{sđ}\\overset{\\frown}{AC} = \\frac{1}{2}\\widehat{AOC}',
      '\\text{Tứ giác } ABCD \\text{ nội tiếp} \\iff \\widehat{A} + \\widehat{C} = 180^\\circ \\text{ hoặc } \\widehat{B} + \\widehat{D} = 180^\\circ',
      '\\widehat{BAC} = \\widehat{BDC} \\text{ (cùng chắn cung } BC\\text{)}',
    ],
    formulaExplain:
      'Góc nội tiếp chắn nửa đường tròn là góc vuông ($90^\\circ$). Hai đỉnh kề nhau cùng nhìn cạnh chứa hai đỉnh còn lại dưới một góc vuông thì tứ giác đó nội tiếp đường tròn có đường kính là cạnh ấy.',
    conditions:
      'Khi chứng minh tứ giác nội tiếp bằng dấu hiệu hai đỉnh kề nhau cùng nhìn một cạnh dưới hai góc bằng nhau, hai đỉnh đó bắt buộc phải nằm cùng phía đối với đường thẳng chứa cạnh đó.',
    example: {
      prompt:
        'Cho tam giác $ABC$ nội tiếp đường tròn $(O)$ có $\\widehat{ABC} = 35^\\circ$ (điểm $O$ nằm trong tam giác). Tính số đo góc $\\widehat{OAC}$.',
      solution:
        '**Bước 1:** Góc $\\widehat{ABC}$ là góc nội tiếp chắn cung nhỏ $AC$, còn $\\widehat{AOC}$ là góc ở tâm cùng chắn cung $AC$, nên:\n$$\\widehat{AOC} = 2\\widehat{ABC} = 2 \\cdot 35^\\circ = 70^\\circ$$\n\n**Bước 2:** Vì $OA = OC = R$ nên $\\triangle OAC$ cân tại $O$. Do đó:\n$$\\widehat{OAC} = \\frac{180^\\circ - \\widehat{AOC}}{2} = \\frac{180^\\circ - 70^\\circ}{2} = 55^\\circ$$',
    },
    method: [
      'Vẽ hình chính xác bằng compa, đánh dấu ngay các góc vuông do đường cao hoặc tiếp tuyến tạo ra.',
      'Ưu tiên kiểm tra dấu hiệu tổng hai góc đối bằng $180^\\circ$ (thường là $90^\\circ + 90^\\circ$).',
      'Nếu không có hai góc đối vuông, tìm hai đỉnh kề nhau cùng nhìn một đoạn dưới góc $90^\\circ$.',
      'Sau khi chứng minh nội tiếp, khai thác ngay các cặp góc nội tiếp cùng chắn một cung để tìm tam giác đồng dạng.',
    ],
    commonErrors: [
      'Nhầm góc nội tiếp bằng góc ở tâm thay vì bằng một nửa góc ở tâm.',
      'Quên nêu rõ "hai góc ở vị trí đối nhau" hoặc "hai đỉnh kề nhau cùng nhìn đoạn ... dưới góc ..." khi kết luận.',
      'Viết sai thứ tự đỉnh của tứ giác nội tiếp (ví dụ tứ giác $ABDC$ nhưng lại ghi $ABCD$).',
    ],
    examTraps: [
      'Góc nội tiếp và góc ở tâm cùng chắn một cung nhưng không để ý cung lớn hay cung nhỏ khi góc nội tiếp là góc tù.',
      'Trong câu hình thi vào 10, thường phải chứng minh tứ giác nội tiếp ở ý (a) để làm cầu nối suy ra góc bằng nhau ở ý (b).',
    ],
    memoryTip: 'Đối nhau bù đủ trăm tám; kề nhau cùng nhìn đoạn thẳng chung góc bằng.',
    selfCheck: {
      question:
        'Cho tứ giác $ABCD$ nội tiếp đường tròn $(O)$, biết $\\widehat{BAD} = 68^\\circ$. Số đo góc $\\widehat{BCD}$ là:',
      options: {
        A: '$22^\\circ$',
        B: '$68^\\circ$',
        C: '$112^\\circ$',
        D: '$136^\\circ$',
      },
      answer: 'C',
      explanation:
        'Vì tứ giác $ABCD$ nội tiếp đường tròn nên tổng hai góc đối bằng $180^\\circ$: $\\widehat{BAD} + \\widehat{BCD} = 180^\\circ \\Rightarrow \\widehat{BCD} = 180^\\circ - 68^\\circ = 112^\\circ$.',
    },
    related: ['toan_9_he_thuc_viet', 'toan_9_he_phuong_trinh_bac_nhat'],
  },

  // ===================== NGỮ VĂN (3) =====================
  {
    id: 'van_9_nghi_luan_xa_hoi',
    subject: 'van',
    grade: 9,
    category: 'Làm văn',
    subcategory: 'Nghị luận xã hội',
    name: 'Nghị luận về một vấn đề đời sống',
    isExamFocus: true,
    objectives: [
      'Nắm chắc cấu trúc 3 phần chuẩn của bài văn/đoạn văn nghị luận xã hội theo GDPT 2018.',
      'Triển khai hệ thống luận điểm mạch lạc, lí lẽ sắc bén kết hợp dẫn chứng thực tế tiêu biểu.',
      'Biết cách phản đề hợp lý và rút ra bài học nhận thức, hành động thiết thực cho học sinh.',
    ],
    definition:
      'Nghị luận về một vấn đề đời sống là kiểu bài dùng lí lẽ và bằng chứng để bàn luận, đánh giá, thuyết phục người đọc về một tư tưởng đạo lí hoặc một hiện tượng xã hội có ý nghĩa đối với cộng đồng và tuổi trẻ.',
    formulas: [
      '\\text{Mở bài} \\rightarrow \\text{Giải thích} \\rightarrow \\text{Bàn luận (Ý nghĩa/Thực trạng - Nguyên nhân)} \\rightarrow \\text{Phản đề} \\rightarrow \\text{Bài học}',
    ],
    formulaExplain:
      'Mỗi luận điểm trong thân bài nên đi theo trình tự: Nêu luận điểm rõ ràng → Lí giải (Vì sao?) → Dẫn chứng ngắn gọn, có tên tuổi cụ thể → Chốt ý mở rộng.',
    conditions:
      'Xác định đúng hình thức đề yêu cầu (đoạn văn khoảng 200 chữ hay bài văn hoàn chỉnh) để phân bổ dung lượng hợp lý; tránh sa vào kể chuyện lan man.',
    example: {
      prompt:
        'Gợi ý dàn ý nhanh cho đề bài: Viết đoạn văn (khoảng 200 chữ) trình bày suy nghĩ về vai trò của tinh thần tự học đối với học sinh hiện nay.',
      solution:
        '**Mở đoạn:** Dẫn dắt từ bối cảnh tri thức thay đổi nhanh chóng và khẳng định tinh thần tự học là chìa khóa thành công của học sinh.\n\n**Thân đoạn:**\n- *Giải thích:* Tự học là chủ động tìm tòi, chiếm lĩnh và vận dụng kiến thức mà không ỷ lại vào thầy cô.\n- *Bàn luận:* Giúp ghi nhớ sâu, rèn tư duy phản biện, phát hiện sớm lỗ hổng kiến thức và nuôi dưỡng bản lĩnh tự lập.\n- *Dẫn chứng:* Bác Hồ tự học ngoại ngữ trong điều kiện thiếu thốn; hoặc những bạn học sinh tự ôn luyện trực tuyến đạt kết quả cao.\n- *Phản đề:* Phê phán lối học đối phó, chép mạng, phụ thuộc hoàn toàn vào lớp học thêm.\n\n**Kết đoạn:** Rút ra bài học: xây dựng kế hoạch tự học rõ ràng mỗi ngày, kết hợp công nghệ một cách tỉnh táo.',
    },
    method: [
      'Đọc kỹ đề, gạch chân từ khóa xác định vấn đề cần bàn luận và giới hạn số chữ/số câu.',
      'Lập dàn ý nhanh ra nháp trong 3 phút để tránh thiếu ý giải thích hoặc phản đề.',
      'Chọn 1–2 dẫn chứng thật, quen thuộc, tránh bịa đặt số liệu.',
      'Kiểm tra câu chủ đề, liên kết câu và chính tả sau khi viết.',
    ],
    commonErrors: [
      'Viết đoạn văn 200 chữ nhưng lỡ xuống dòng thành nhiều đoạn (bị trừ điểm hình thức).',
      'Sa vào phân tích dẫn chứng quá dài như kể một câu chuyện.',
      'Chỉ nói chung chung, khẩu hiệu sáo rỗng ở phần bài học hành động.',
    ],
    examTraps: [
      'Đề bài không chỉ nêu một khái niệm đơn lẻ mà đặt ra mối quan hệ (ví dụ: giữa ước mơ và hành động thực tế) — nếu chỉ bàn một vế sẽ mất nửa số điểm.',
      'Với vấn đề hiện tượng xã hội có hai mặt (ví dụ: mạng xã hội, AI), cần nhìn nhận khách quan cả tích cực lẫn hạn chế.',
    ],
    memoryTip: 'Bốn bước ăn điểm: Giải thích ngắn — Bàn luận sâu — Dẫn chứng thật — Phản đề gọn.',
    selfCheck: {
      question:
        'Trong một đoạn văn nghị luận xã hội ngắn (khoảng 200 chữ), phần nào giúp bài viết có chiều sâu và thể hiện tư duy phản biện rõ nhất?',
      options: {
        A: 'Mở đoạn dẫn dắt bằng danh ngôn dài',
        B: 'Kể chi tiết toàn bộ tiểu sử nhân vật dẫn chứng',
        C: 'Phản đề (nhìn nhận mặt trái hoặc trường hợp ngoại lệ một cách hợp lý)',
        D: 'Lặp lại nguyên văn câu hỏi của đề bài ở cuối đoạn',
      },
      answer: 'C',
      explanation:
        'Phản đề (lật lại vấn đề, phê phán biểu hiện lệch lạc hoặc chỉ ra giới hạn của quan điểm) chứng tỏ người viết có cái nhìn toàn diện, sâu sắc và không một chiều.',
    },
    related: ['van_9_bien_phap_tu_tu_doc_hieu', 'van_9_tho_bay_chu_tam_chu'],
  },
  {
    id: 'van_9_bien_phap_tu_tu_doc_hieu',
    subject: 'van',
    grade: 9,
    category: 'Đọc hiểu',
    subcategory: 'Tiếng Việt',
    name: 'Phân tích biện pháp tu từ trong đọc hiểu',
    isExamFocus: true,
    objectives: [
      'Gọi tên chính xác các biện pháp tu từ thường gặp: so sánh, nhân hóa, ẩn dụ, hoán dụ, điệp ngữ, liệt kê, nói giảm nói tránh, tương phản.',
      'Chỉ rõ từ ngữ, hình ảnh thể hiện biện pháp tu từ đó trong ngữ liệu.',
      'Nêu đầy đủ cả hai tác dụng: về hình thức nghệ thuật và về nội dung biểu cảm.',
    ],
    definition:
      'Biện pháp tu từ là cách phối hợp, sử dụng đặc biệt các phương tiện ngôn ngữ (từ, câu, hình ảnh) nhằm tăng sức gợi hình, gợi cảm, tạo nhịp điệu và làm nổi bật tư tưởng, cảm xúc của tác giả.',
    formulas: [
      '\\text{Gọi tên BPTT} + \\text{Chỉ dấu hiệu (từ ngữ)} + \\text{Tác dụng nghệ thuật} + \\text{Tác dụng nội dung}',
    ],
    formulaExplain:
      'Phân biệt nhanh: **Ẩn dụ** dựa trên quan hệ *tương đồng* (giống nhau về đặc điểm, phẩm chất); **Hoán dụ** dựa trên quan hệ *tương cận* (gần gũi như bộ phận – toàn thể, vật chứa – vật bị chứa).',
    conditions:
      'Luôn trích nguyên văn cụm từ/dòng thơ chứa biện pháp tu từ trong dấu ngoặc kép trước khi nêu tác dụng.',
    example: {
      prompt:
        'Chỉ ra và nêu tác dụng của biện pháp tu từ trong hai câu thơ: "Ngày ngày mặt trời đi qua trên lăng / Thấy một mặt trời trong lăng rất đỏ." (Viễn Phương)',
      solution:
        '**1. Gọi tên & dấu hiệu:** Biện pháp tu từ **ẩn dụ** ở hình ảnh "mặt trời trong lăng rất đỏ" (ngầm chỉ Bác Hồ).\n\n**2. Tác dụng nghệ thuật:** Giúp câu thơ giàu hình ảnh, giàu sức gợi hình và gợi cảm, tạo liên tưởng độc đáo giữa hai hình ảnh "mặt trời" song song.\n\n**3. Tác dụng nội dung:** Ca ngợi sự vĩ đại, ánh sáng chân lí ấm áp và tình yêu thương bao la mà Bác Hồ dành cho dân tộc Việt Nam, thể hiện lòng thành kính, biết ơn sâu sắc của nhà thơ.',
    },
    method: [
      'Đọc kỹ câu văn/thơ được hỏi, gạch chân từ lặp lại, từ chỉ hành động của người gán cho vật, hoặc hình ảnh mang nghĩa bóng.',
      'Kiểm tra xem có từ so sánh ("như", "là", "tựa") hay không.',
      'Trình bày thành 3 gạch đầu dòng ngắn gọn: Gọi tên & dẫn chứng — Tác dụng nghệ thuật — Tác dụng nội dung.',
    ],
    commonErrors: [
      'Nhầm lẫn giữa so sánh và ẩn dụ (có từ so sánh là so sánh, ẩn mất vế A và từ so sánh mới là ẩn dụ).',
      'Chỉ nêu mỗi cụm "làm tăng sức gợi hình, gợi cảm" mà quên liên hệ ý nghĩa cụ thể của đoạn văn/thơ.',
      'Quên chỉ ra từ ngữ chứa biện pháp tu từ dẫn tới mất 0,25 điểm nhận diện.',
    ],
    examTraps: [
      'Một câu thơ thường lồng ghép 2 biện pháp tu từ cùng lúc (ví dụ vừa điệp ngữ vừa liệt kê): đọc kỹ yêu cầu "một" hay "các" biện pháp.',
      'Cẩn thận với phép điệp cấu trúc câu (lặp cả kiểu cụm từ) khác với điệp từ đơn lẻ.',
    ],
    memoryTip: 'Đủ 3 ý không sót điểm: Tên + Từ ngữ — Nghệ thuật — Nội dung cảm xúc.',
    selfCheck: {
      question:
        'Trong câu "Áo chàm đưa buổi phân li / Cầm tay nhau biết nói gì hôm nay" (Tố Hữu), hình ảnh "áo chàm" sử dụng biện pháp tu từ nào?',
      options: {
        A: 'So sánh',
        B: 'Ẩn dụ',
        C: 'Hoán dụ',
        D: 'Nhân hóa',
      },
      answer: 'C',
      explanation:
        '"Áo chàm" (trang phục đặc trưng gần gũi) dùng để chỉ đồng bào Việt Bắc — đây là quan hệ tương cận (dấu hiệu đặc trưng chỉ người), nên là biện pháp tu từ hoán dụ.',
    },
    related: ['van_9_nghi_luan_xa_hoi', 'van_9_tho_bay_chu_tam_chu'],
  },
  {
    id: 'van_9_tho_bay_chu_tam_chu',
    subject: 'van',
    grade: 9,
    category: 'Đọc hiểu & Làm văn',
    subcategory: 'Thơ hiện đại',
    name: 'Đặc trưng thể thơ và phân tích bài thơ',
    isExamFocus: true,
    objectives: [
      'Nhận diện nhanh thể thơ (tự do, lục bát, bảy chữ, tám chữ, song thất lục bát), vần và nhịp.',
      'Xác định được nhân vật trữ tình, mạch cảm xúc và hình ảnh trung tâm của bài thơ.',
      'Kết hợp hài hòa giữa nội dung cảm xúc và nét đặc sắc nghệ thuật khi viết đoạn/bài phân tích.',
    ],
    definition:
      'Phân tích thơ theo định hướng GDPT 2018 chú trọng khám phá vẻ đẹp ngôn từ, vần nhịp, bố cục và mạch vận động cảm xúc của chủ thể trữ tình ngay trên văn bản thơ (thường là ngữ liệu mới ngoài SGK).',
    formulas: [
      '\\text{Số tiếng/dòng} + \\text{Cách gieo vần (chân/lưng, liền/cách)} + \\text{Ngắt nhịp} \\Rightarrow \\text{Nhạc điệu thơ}',
    ],
    formulaExplain:
      'Ví dụ thơ tám chữ thường ngắt nhịp $3/5$, $4/4$ hoặc $3/2/3$; thơ bảy chữ thường ngắt nhịp $4/3$ hoặc $2/2/3$. Ngắt nhịp linh hoạt giúp làm nổi bật biến chuyển tâm trạng.',
    conditions:
      'Không "diễn xuôi" lại từng dòng thơ; phải luôn bám vào từ ngữ gợi cảm (tính từ, động từ mạnh, từ láy) và hình ảnh để bình.',
    example: {
      prompt:
        'Khi đọc hiểu một khổ thơ tám chữ mới, em cần thực hiện những bước nào để tìm ra mạch cảm xúc và nghệ thuật đặc sắc?',
      solution:
        '**Bước 1:** Đếm số tiếng mỗi dòng để gọi đúng thể thơ (tám chữ), xác định vị trí gieo vần (thường là vần chân ở cuối câu) và cách ngắt nhịp.\n\n**Bước 2:** Xác định ai đang bộc lộ cảm xúc (chủ thể trữ tình: trực tiếp xưng "tôi/ta" hay ẩn danh) và cảm xúc hướng về đối tượng nào (thiên nhiên, quê hương, người thân).\n\n**Bước 3:** Khoanh tròn các từ láy, động từ mạnh, hình ảnh giàu biểu tượng và các biện pháp tu từ.\n\n**Bước 4:** Tổng hợp lại: nghệ thuật ấy làm nổi bật tình cảm gì của tác giả và gợi cho người đọc thông điệp nào?',
    },
    method: [
      'Đọc lướt toàn bộ văn bản thơ để nắm nhan đề và cảm xúc chủ đạo.',
      'Phân tích theo từng khổ/phần để bám sát mạch vận động tâm trạng.',
      'Mỗi khi trích thơ phải đặt trong dấu ngoặc kép và xuống dòng hoặc dùng dấu "/" phân tách câu.',
      'Chốt lại bằng đánh giá khái quát giá trị nội dung và sức sống của hình ảnh thơ.',
    ],
    commonErrors: [
      'Chỉ tóm tắt nội dung câu chữ mà không nhận xét về từ ngữ, vần, nhịp.',
      'Gọi sai thể thơ do quên đếm một vài dòng thơ có độ dài khác biệt (thơ tự do dễ nhầm thành thơ 7 hoặc 8 chữ).',
      'Trích thơ sai từ hoặc thiếu dấu câu làm giảm độ chính xác.',
    ],
    examTraps: [
      'Phân biệt "nhân vật trữ tình" (người bộc lộ cảm xúc) với "đối tượng trữ tình" (cảnh vật, con người được nói tới).',
      'Câu hỏi đọc hiểu hỏi "cách gieo vần": cần chỉ rõ cả loại vần (vần chân/lưng) lẫn cặp tiếng bắt vần cụ thể.',
    ],
    memoryTip: 'Soi thơ bằng 4 mắt kính: Thể thơ — Nhịp vần — Từ ngữ hình ảnh — Cảm xúc.',
    selfCheck: {
      question:
        'Nếu một bài thơ có các dòng gồm $6, 7, 8, 5$ tiếng xen kẽ nhau không theo quy tắc cố định về số tiếng thì đó là thể thơ nào?',
      options: {
        A: 'Thơ lục bát',
        B: 'Thơ tám chữ',
        C: 'Thơ tự do',
        D: 'Thơ song thất lục bát',
      },
      answer: 'C',
      explanation:
        'Thơ tự do không ràng buộc cố định về số tiếng mỗi dòng, số dòng mỗi khổ hay quy luật gieo vần, giúp nhà thơ phóng khoáng bộc lộ mạch cảm xúc.',
    },
    related: ['van_9_bien_phap_tu_tu_doc_hieu', 'van_9_nghi_luan_xa_hoi'],
  },

  // ===================== TIẾNG ANH (3) =====================
  {
    id: 'english_9_reported_speech',
    subject: 'english',
    grade: 9,
    category: 'Ngữ pháp',
    subcategory: 'Chuyển đổi câu',
    name: 'Câu tường thuật (Reported Speech)',
    isExamFocus: true,
    objectives: [
      'Nắm vững 3 quy tắc bắt buộc khi chuyển câu trực tiếp sang gián tiếp: đổi đại từ, lùi thì động từ và đổi trạng từ chỉ thời gian/nơi chốn.',
      'Chuyển đổi đúng 3 dạng thường thi: câu kể, câu hỏi (Yes/No và Wh-question) và câu mệnh lệnh.',
      'Nhận diện các trường hợp không lùi thì (động từ tường thuật ở hiện tại hoặc chân lý hiển nhiên).',
    ],
    definition:
      'Câu tường thuật (Reported Speech / Indirect Speech) dùng để thuật lại lời nói hoặc câu hỏi của người khác mà không lặp lại nguyên văn trong dấu ngoặc kép.',
    formulas: [
      '\\text{Statement: } S + \\text{said (that) / told } O + \\text{(that)} + S + V_{\\text{lùi thì}}',
      '\\text{Yes/No Question: } S + \\text{asked } (O) + \\text{if / whether} + S + V_{\\text{lùi thì}}',
      '\\text{Wh-Question: } S + \\text{asked } (O) + \\text{Wh-word} + S + V_{\\text{lùi thì}}',
      '\\text{Command: } S + \\text{told / asked } O + \\text{(not) to } + V_0',
    ],
    formulaExplain:
      'Quy tắc lùi 1 bậc thì khi động từ tường thuật ở quá khứ (*said, told, asked*): Hiện tại đơn → Quá khứ đơn; Hiện tại tiếp diễn → Quá khứ tiếp diễn; Hiện tại hoàn thành / Quá khứ đơn → Quá khứ hoàn thành; *will* → *would*; *can* → *could*.',
    conditions:
      'Không lùi thì nếu động từ tường thuật ở hiện tại (*says, tells, asks*), khi thuật lại chân lý khoa học, hoặc với câu điều kiện loại 2 và loại 3.',
    example: {
      prompt: 'Chuyển câu trực tiếp sang gián tiếp: "Are you going to visit Ha Long Bay tomorrow?" Nam asked me.',
      solution:
        '**Bước 1:** Đây là câu hỏi Yes/No, động từ tường thuật `asked` ở quá khứ nên ta dùng `if` hoặc `whether`.\n\n**Bước 2:** Đổi ngôi và trật tự câu về dạng khẳng định: `Are you` → `I was`.\n\n**Bước 3:** Đổi trạng từ thời gian: `tomorrow` → `the next day` (hoặc `the following day`).\n\n**Kết quả:** `Nam asked me if I was going to visit Ha Long Bay the next day.`',
    },
    method: [
      'Xác định loại câu: câu kể, câu hỏi Yes/No, câu hỏi Wh-, hay câu mệnh lệnh.',
      'Kiểm tra thì của động từ tường thuật (*said/asked* → có lùi thì).',
      'Đổi lần lượt: Đại từ/Tính từ sở hữu → Thì động từ → Trạng từ thời gian/nơi chốn (*now → then, here → there, this → that, today → that day, yesterday → the day before*).',
      'Đảm bảo trong câu hỏi gián tiếp KHÔNG còn trợ động từ đảo lên trước chủ ngữ và kết thúc bằng dấu chấm.',
    ],
    commonErrors: [
      'Giữ nguyên dạng đảo ngữ câu hỏi (ví dụ viết sai `if was I` thay vì `if I was`).',
      'Quên đổi `tomorrow`, `yesterday`, `now`, `ago`, `this/these`.',
      'Dùng sai `said me` (phải là `said to me` hoặc `told me`).',
    ],
    examTraps: [
      'Câu hỏi gián tiếp có `do/does/did`: phải bỏ trợ động từ và chia lại động từ chính theo thì đã lùi.',
      'Phân biệt `told + O + (that)` với `told + O + (not) to V` (lời đề nghị/mệnh lệnh).',
    ],
    memoryTip: 'Ba bước đổi chuẩn: Ngôi — Thì — Trạng từ; câu hỏi luôn về trật tự S + V!',
    selfCheck: {
      question: 'She said, "I will finish my homework tonight." → She said that ______.',
      options: {
        A: 'she will finish her homework that night',
        B: 'she would finish her homework tonight',
        C: 'she would finish her homework that night',
        D: 'I would finish my homework that night',
      },
      answer: 'C',
      explanation:
        'Đổi đủ 3 yếu tố: ngôi `I → she`, `my → her`; lùi thì `will → would`; trạng từ thời gian `tonight → that night`.',
    },
    related: ['english_9_conditional_sentences', 'english_9_relative_clauses'],
  },
  {
    id: 'english_9_conditional_sentences',
    subject: 'english',
    grade: 9,
    category: 'Ngữ pháp',
    subcategory: 'Mệnh đề điều kiện',
    name: 'Câu điều kiện loại 1 và loại 2',
    isExamFocus: true,
    objectives: [
      'Phân biệt cách dùng câu điều kiện loại 1 (có thật ở hiện tại/tương lai) và loại 2 (không có thật ở hiện tại).',
      'Chia đúng động từ trong cả mệnh đề *If* và mệnh đề chính.',
      'Chuyển đổi mượt mà giữa *If...not* với *Unless* và viết lại câu tình huống thực tế.',
    ],
    definition:
      'Câu điều kiện diễn tả mối quan hệ giả thiết – kết quả giữa hai hành động. Trong đề thi vào lớp 10, trọng tâm là loại 1 (khả năng xảy ra cao) và loại 2 (giả định trái thực tế hiện tại).',
    formulas: [
      '\\text{Loại 1: } \\text{If } + S + V_{(s/es)},\\ S + \\text{will / can / may} + V_0',
      '\\text{Loại 2: } \\text{If } + S + V_2/V_{ed}\\ (\\text{be} \\to \\text{were}),\\ S + \\text{would / could} + V_0',
      '\\text{Unless} = \\text{If ... not (trừ phi / nếu không)}',
    ],
    formulaExplain:
      'Trong câu điều kiện loại 2, động từ *to be* thường dùng `were` cho tất cả các ngôi (kể cả *I, he, she, it*), đặc biệt trong cấu trúc cho lời khuyên: `If I were you, I would...`.',
    conditions:
      'Khi dùng `Unless`, động từ trong mệnh đề chứa `Unless` luôn ở dạng khẳng định (không đi cùng `don\'t / doesn\'t / didn\'t`).',
    example: {
      prompt: 'Viết lại câu không đổi nghĩa: "Study harder, or you will fail the entrance exam."',
      solution:
        'Câu gốc diễn tả lời khuyên/cảnh báo có thể xảy ra ở tương lai → dùng **câu điều kiện loại 1**:\n\n- Cách 1 (dùng *If*): `If you don\'t study harder, you will fail the entrance exam.`\n- Cách 2 (dùng *If* khẳng định): `If you study harder, you won\'t fail the entrance exam.`\n- Cách 3 (dùng *Unless*): `Unless you study harder, you will fail the entrance exam.`',
    },
    method: [
      'Xác định tình huống: có khả năng xảy ra ở tương lai (loại 1) hay trái ngược với hiện tại (loại 2).',
      'Khi viết lại từ câu thực tế ở hiện tại (`Because / So`), phải đổi cả nghĩa (khẳng định ↔ phủ định) và lùi về loại 2.',
      'Chú ý dấu phẩy: nếu mệnh đề `If` đứng trước thì có dấu phẩy giữa hai mệnh đề; đứng sau thì không cần.',
    ],
    commonErrors: [
      'Chia `will` trong mệnh đề `If` (sai quy tắc: `If it will rain...`).',
      'Dùng phủ định kép sau `Unless` (ví dụ `Unless you don\'t hurry`).',
      'Quên đổi khẳng định thành phủ định khi chuyển từ câu nguyên nhân (`Because I am busy, I can\'t go`) sang điều kiện loại 2.',
    ],
    examTraps: [
      'Câu điều kiện loại 1 có thể dùng động từ khuyết thiếu (`can/may/should`) hoặc câu mệnh lệnh ở mệnh đề chính (`If you feel tired, take a rest.`).',
      'Các câu dùng `Without + N` hoặc `But for + N` cũng thường chuyển về điều kiện loại 2.',
    ],
    memoryTip: 'Loại 1: Hiện – Will (có thật). Loại 2: Quá – Would (không thật). Unless = If not!',
    selfCheck: {
      question: 'If I ______ enough money, I would buy a new laptop for my online classes.',
      options: {
        A: 'have',
        B: 'had',
        C: 'will have',
        D: 'would have',
      },
      answer: 'B',
      explanation:
        'Mệnh đề chính có `would buy` (dấu hiệu câu điều kiện loại 2), vì vậy động từ ở mệnh đề `If` chia ở quá khứ đơn: `had`.',
    },
    related: ['english_9_reported_speech', 'english_9_relative_clauses'],
  },
  {
    id: 'english_9_relative_clauses',
    subject: 'english',
    grade: 9,
    category: 'Ngữ pháp',
    subcategory: 'Kết hợp câu',
    name: 'Mệnh đề quan hệ (Relative Clauses)',
    isExamFocus: true,
    objectives: [
      'Sử dụng chính xác các đại từ và trạng từ quan hệ: *who, whom, which, whose, that, where, when, why*.',
      'Phân biệt mệnh đề quan hệ xác định và không xác định (có dấu phẩy).',
      'Nối hai câu đơn thành một câu hoàn chỉnh bằng đại từ quan hệ mà không bị lặp danh từ/đại từ.',
    ],
    definition:
      'Mệnh đề quan hệ dùng để bổ sung thông tin cho danh từ đứng ngay trước nó, giúp câu văn mạch lạc và tránh lặp từ.',
    formulas: [
      'N_{\\text{người}} + \\text{who } (+ V) \\ /\\ \\text{whom } (+ S + V)',
      'N_{\\text{vật}} + \\text{which } (+ V \\text{ hoặc } S + V)',
      'N_{\\text{sở hữu}} + \\text{whose} + N',
      'N_{\\text{nơi chốn / thời gian}} + \\text{where / when} + S + V',
    ],
    formulaExplain:
      '`who` làm chủ ngữ (hoặc tân ngữ) thay cho người; `whom` chỉ làm tân ngữ; `whose` thay thế cho tính từ sở hữu (*his, her, their, its*); `that` có thể thay cho `who, whom, which` trong mệnh đề xác định.',
    conditions:
      'TUYỆT ĐỐI KHÔNG dùng `that` trong mệnh đề quan hệ không xác định (sau dấu phẩy `,`) hoặc ngay sau giới từ (`in that`, `on that`).',
    example: {
      prompt: 'Kết hợp hai câu sau bằng đại từ quan hệ: "The book is very interesting. I borrowed it from the school library yesterday."',
      solution:
        '**Bước 1:** Hai câu cùng nhắc tới `The book` (vật) và đại từ `it` (tân ngữ ở câu 2).\n\n**Bước 2:** Thay `it` bằng `which` (hoặc `that`) và đặt mệnh đề quan hệ ngay sau `The book`.\n\n**Bước 3:** Lược bỏ `it` để không bị lặp từ.\n\n**Kết quả:** `The book which (that) I borrowed from the school library yesterday is very interesting.`',
    },
    method: [
      'Tìm danh từ chung xuất hiện ở cả hai câu.',
      'Xem từ được thay thế ở câu thứ hai là người, vật, sở hữu, nơi chốn hay thời gian.',
      'Đặt đại từ quan hệ ngay sát sau danh từ ở câu thứ nhất và chép phần còn lại của câu thứ hai (bỏ từ đã thay).',
      'Kiểm tra xem danh từ riêng/sở hữu (`my father, Ha Noi, this car...`) có cần dấu phẩy tách mệnh đề không xác định hay không.',
    ],
    commonErrors: [
      'Quên xóa đại từ lặp (`it, him, her, them, there`) ở cuối mệnh đề quan hệ.',
      'Dùng `where` khi câu sau thiếu chủ ngữ/tân ngữ (ví dụ: `The city ___ I visited` phải dùng `which`, không dùng `where`).',
      'Dùng `that` sau dấu phẩy hoặc sau giới từ `in, on, at, to`.',
    ],
    examTraps: [
      'Phân biệt `which` và `where`: nếu sau chỗ trống đã có đầy đủ `S + V + (O)` chỉ nơi chốn (và không còn giới từ `in/at/on` ở cuối) thì dùng `where`; nếu còn giới từ hoặc thiếu tân ngữ thì dùng `which`.',
      'Sau danh từ sở hữu + N (`whose + N`), động từ chia theo danh từ ngay sau `whose` (khi làm chủ ngữ).',
    ],
    memoryTip: 'Sau dấu phẩy và giới từ: nói KHÔNG với "that"; nơi chốn thiếu tân ngữ: chọn "which".',
    selfCheck: {
      question: 'My aunt, ______ lives in Da Nang, is coming to visit us this weekend.',
      options: {
        A: 'that',
        B: 'which',
        C: 'who',
        D: 'whom',
      },
      answer: 'C',
      explanation:
        'Danh từ đứng trước là `My aunt` (chỉ người), sau chỗ trống là động từ `lives` (thiếu chủ ngữ), lại nằm sau dấu phẩy (mệnh đề không xác định nên không dùng `that`). Đáp án đúng là `who`.',
    },
    related: ['english_9_reported_speech', 'english_9_conditional_sentences'],
  },

  // ===================== KHOA HỌC TỰ NHIÊN (3) =====================
  {
    id: 'khtn_9_vat_ly_dinh_luat_ohm',
    subject: 'khtn',
    grade: 9,
    category: 'Vật lý (Năng lượng & Biến đổi)',
    subcategory: 'Điện học',
    name: 'Định luật Ohm và đoạn mạch nối tiếp, song song',
    isExamFocus: true,
    objectives: [
      'Phát biểu và vận dụng hệ thức định luật Ohm tính $I, U, R$.',
      'Tính được điện trở tương đương, cường độ dòng điện và hiệu điện thế trong mạch nối tiếp và song song.',
      'Đổi đúng đơn vị đo ($\\text{mA} \\to \\text{A}$, $\\text{k}\\Omega \\to \\Omega$) và tính công suất điện.',
    ],
    definition:
      'Cường độ dòng điện chạy qua một đoạn dây dẫn tỉ lệ thuận với hiệu điện thế giữa hai đầu đoạn dây và tỉ lệ nghịch với điện trở của đoạn dây đó.',
    formulas: [
      'I = \\frac{U}{R} \\quad \\left(U = I \\cdot R,\\ R = \\frac{U}{I}\\right)',
      '\\text{Nối tiếp: } R_{\\text{tđ}} = R_1 + R_2, \\quad I = I_1 = I_2, \\quad U = U_1 + U_2',
      '\\text{Song song: } \\frac{1}{R_{\\text{tđ}}} = \\frac{1}{R_1} + \\frac{1}{R_2} \\Rightarrow R_{\\text{tđ}} = \\frac{R_1 R_2}{R_1 + R_2}',
      '\\text{Song song: } U = U_1 = U_2, \\quad I = I_1 + I_2, \\quad P = U \\cdot I',
    ],
    formulaExplain:
      'Trong đó: $I$ là cường độ dòng điện (ampe, $\\text{A}$), $U$ là hiệu điện thế (vôn, $\\text{V}$), $R$ là điện trở (ôm, $\\Omega$), và $P$ là công suất điện (oát, $\\text{W}$).',
    conditions:
      'Các công thức áp dụng cho đoạn mạch chỉ chứa điện trở thuần (hoặc đèn dây tóc coi như điện trở không đổi theo đề bài) và tất cả đại lượng phải đổi về đơn vị chuẩn $\\text{A}, \\text{V}, \\Omega$.',
    example: {
      prompt:
        'Hai điện trở $R_1 = 6\\,\\Omega$ và $R_2 = 12\\,\\Omega$ được mắc song song vào hai điểm có hiệu điện thế $U = 12\\,\\text{V}$. Tính điện trở tương đương $R_{\\text{tđ}}$ và cường độ dòng điện mạch chính $I$.',
      solution:
        '**Bước 1:** Vì $R_1 // R_2$ nên điện trở tương đương của mạch là:\n$$R_{\\text{tđ}} = \\frac{R_1 \\cdot R_2}{R_1 + R_2} = \\frac{6 \\cdot 12}{6 + 12} = \\frac{72}{18} = 4\\,\\Omega$$\n\n**Bước 2:** Theo định luật Ohm, cường độ dòng điện mạch chính là:\n$$I = \\frac{U}{R_{\\text{tđ}}} = \\frac{12}{4} = 3\\,\\text{A}$$\n\n(Kiểm tra lại: $I_1 = 12/6 = 2\\,\\text{A}$, $I_2 = 12/12 = 1\\,\\text{A}$, tổng $I_1 + I_2 = 3\\,\\text{A}$ hoàn toàn khớp.)',
    },
    method: [
      'Tóm tắt đề và đổi tất cả đơn vị về chuẩn SI ($\\text{A}, \\text{V}, \\Omega$).',
      'Xác định cấu trúc mắc mạch (nối tiếp, song song hay hỗn hợp) rồi tính điện trở tương đương từng cụm.',
      'Áp dụng định luật Ohm cho mạch chính hoặc từng nhánh có đủ 2 đại lượng.',
      'Kiểm tra tính hợp lý: mạch song song luôn có $R_{\\text{tđ}}$ nhỏ hơn từng điện trở thành phần.',
    ],
    commonErrors: [
      'Dùng nhầm công thức $R_{\\text{tđ}} = \\frac{1}{R_1} + \\frac{1}{R_2}$ (quên nghịch đảo lại để ra $R_{\\text{tđ}}$).',
      'Quên đổi $\\text{mA} \\to \\text{A}$ (chia $1000$) hoặc $\\text{k}\\Omega \\to \\Omega$ (nhân $1000$).',
      'Áp dụng nhầm $U = U_1 + U_2$ cho đoạn mạch mắc song song.',
    ],
    examTraps: [
      'Khi nói "hai điện trở mắc song song", $R_{\\text{tđ}}$ luôn nhỏ hơn điện trở nhỏ nhất trong mạch.',
      'Bài toán biến trở hoặc thêm/bớt bóng đèn mắc song song: hiệu điện thế nguồn $U$ thường giữ không đổi.',
    ],
    memoryTip: 'Nối tiếp chung I — Song song chung U; Song song tính nhanh tích chia tổng!',
    selfCheck: {
      question:
        'Mắc nối tiếp hai điện trở $R_1 = 4\\,\\Omega$ và $R_2 = 6\\,\\Omega$ vào nguồn điện có hiệu điện thế $U = 20\\,\\text{V}$. Hiệu điện thế giữa hai đầu điện trở $R_2$ là:',
      options: {
        A: '$8\\,\\text{V}$',
        B: '$10\\,\\text{V}$',
        C: '$12\\,\\text{V}$',
        D: '$20\\,\\text{V}$',
      },
      answer: 'C',
      explanation:
        'Vì mắc nối tiếp nên $R_{\\text{tđ}} = R_1 + R_2 = 4 + 6 = 10\\,\\Omega$. Dòng điện mạch chính: $I = I_1 = I_2 = \\frac{20}{10} = 2\\,\\text{A}$. Hiệu điện thế hai đầu $R_2$: $U_2 = I_2 \\cdot R_2 = 2 \\cdot 6 = 12\\,\\text{V}$.',
    },
    related: ['khtn_9_hoa_hoc_este_lipid', 'khtn_9_sinh_hoc_nguyen_phan_giam_phan'],
  },
  {
    id: 'khtn_9_hoa_hoc_este_lipid',
    subject: 'khtn',
    grade: 9,
    category: 'Hóa học (Chất & Sự biến đổi)',
    subcategory: 'Hóa học hữu cơ',
    name: 'Acetic acid và phản ứng ester hóa',
    isExamFocus: true,
    objectives: [
      'Nhớ công thức cấu tạo, nhóm chức đặc trưng $-COOH$ và tính chất hóa học của acetic acid.',
      'Viết đúng phương trình phản ứng ester hóa tạo ethyl acetate và phản ứng với kim loại, oxide base, base, muối carbonate.',
      'Giải bài toán tính số mol, khối lượng sản phẩm ester có kèm hiệu suất phản ứng.',
    ],
    definition:
      'Acetic acid ($CH_3COOH$, $M = 60\\,\\text{g/mol}$) là chất lỏng không màu, vị chua, tan vô hạn trong nước. Nhóm carboxyl ($-COOH$) quy định tính acid yếu và khả năng tạo ester khi tác dụng với alcohol.',
    formulas: [
      'CH_3COOH + C_2H_5OH \\xrightleftharpoons[t^\\circ]{H_2SO_4\\text{ đặc}} CH_3COOC_2H_5 + H_2O',
      '2CH_3COOH + Na_2CO_3 \\rightarrow 2CH_3COONa + H_2O + CO_2\\uparrow',
      'H\\% = \\frac{m_{\\text{thực tế}}}{m_{\\text{lý thuyết}}} \\cdot 100\\%',
    ],
    formulaExplain:
      'Sản phẩm $CH_3COOC_2H_5$ là ethyl acetate ($M = 88\\,\\text{g/mol}$), chất lỏng có mùi thơm dễ chịu, ít tan trong nước và nhẹ hơn nước. Phản ứng ester hóa là phản ứng thuận nghịch cần xúc tác $H_2SO_4$ đặc và đun nóng.',
    conditions:
      'Phản ứng ester hóa không xảy ra hoàn toàn $100\\%$. Khi tính khối lượng sản phẩm (bên phải mũi tên) phải **nhân** với hiệu suất $H\\%$; khi tính lượng chất tham gia (bên trái) phải **chia** cho $H\\%$.',
    example: {
      prompt:
        'Đun nóng $6\\,\\text{g}$ acetic acid với lượng dư ethylic alcohol (có xúc tác $H_2SO_4$ đặc). Biết hiệu suất phản ứng đạt $60\\%$, tính khối lượng ethyl acetate thu được.',
      solution:
        '**Bước 1:** Tính số mol acetic acid ($M = 60\\,\\text{g/mol}$):\n$$n_{CH_3COOH} = \\frac{6}{60} = 0{,}1\\,\\text{mol}$$\n\n**Bước 2:** Theo phương trình $CH_3COOH + C_2H_5OH \\rightleftharpoons CH_3COOC_2H_5 + H_2O$, tỉ lệ mol là $1 : 1$, nên theo lý thuyết:\n$$n_{\\text{ester (lt)}} = 0{,}1\\,\\text{mol}$$\n\n**Bước 3:** Vì hiệu suất đạt $60\\%$ và $M_{CH_3COOC_2H_5} = 88\\,\\text{g/mol}$:\n$$m_{\\text{ester (tt)}} = 0{,}1 \\cdot 88 \\cdot \\frac{60}{100} = 5{,}28\\,\\text{g}$$',
    },
    method: [
      'Đổi khối lượng/thể tích sang số mol ($n = m/M$ hoặc $n = C_M \\cdot V$).',
      'Viết và cân bằng phương trình hóa học (chú ý ghi rõ điều kiện phản ứng).',
      'Nếu đề cho số mol cả hai chất tham gia, phải so sánh tỉ lệ $n/hệ\\ số$ để tìm chất phản ứng hết.',
      'Áp dụng hiệu suất phản ứng đúng chiều: tính sản phẩm thì nhân $H$, tính chất đầu thì chia $H$.',
    ],
    commonErrors: [
      'Tính nhầm khối lượng mol của $CH_3COOC_2H_5$ (quên cộng đủ nguyên tử C, H, O; đúng là $88\\,\\text{g/mol}$).',
      'Viết dấu mũi tên một chiều thay vì hai chiều $\\rightleftharpoons$ trong phương trình ester hóa.',
      'Nhầm lẫn chiều nhân/chia khi áp dụng hiệu suất $H\\%$.',
    ],
    examTraps: [
      'Thí nghiệm phân biệt acetic acid và ethylic alcohol: dùng quỳ tím (hóa đỏ) hoặc muối carbonate như $Na_2CO_3, CaCO_3$ (sủi bọt khí $CO_2$).',
      'Kim loại đứng sau H trong dãy hoạt động (như $Cu, Ag$) không tác dụng với dung dịch acetic acid.',
    ],
    memoryTip: 'Acid $M=60$, Alcohol $M=46$, Ester $M=88$; tính phải nhân H, tính trái chia H!',
    selfCheck: {
      question: 'Trong điều kiện thường, dung dịch acetic acid ($CH_3COOH$) tác dụng được với chất nào sau đây để giải phóng khí $CO_2$?',
      options: {
        A: '$Cu$',
        B: '$NaCl$',
        C: '$CaCO_3$',
        D: '$Ag$',
      },
      answer: 'C',
      explanation:
        'Acetic acid tuy là acid yếu nhưng vẫn phản ứng với muối carbonate ($CaCO_3$) tạo muối calcium acetate, nước và giải phóng khí $CO_2$ sủi bọt. Các chất $Cu, Ag, NaCl$ không phản ứng.',
    },
    related: ['khtn_9_vat_ly_dinh_luat_ohm', 'khtn_9_sinh_hoc_nguyen_phan_giam_phan'],
  },
  {
    id: 'khtn_9_sinh_hoc_nguyen_phan_giam_phan',
    subject: 'khtn',
    grade: 9,
    category: 'Sinh học (Vật sống)',
    subcategory: 'Di truyền học tế bào',
    name: 'Nhiễm sắc thể, nguyên phân và giảm phân',
    isExamFocus: true,
    objectives: [
      'Phân biệt bộ nhiễm sắc thể lưỡng bội ($2n$) ở tế bào sinh dưỡng và đơn bội ($n$) ở giao tử.',
      'Nắm rõ kết quả và ý nghĩa sinh học của nguyên phân và giảm phân.',
      'Tính nhanh số tế bào con tạo thành và số lượng nhiễm sắc thể sau $k$ lần nguyên phân liên tiếp.',
    ],
    definition:
      'Nguyên phân là cơ chế phân bào giúp giữ nguyên bộ nhiễm sắc thể ($2n$) cho tế bào con (cơ sở của sự lớn lên và tái tạo). Giảm phân diễn ra ở tế bào sinh dục chín tạo ra giao tử mang bộ đơn bội ($n$).',
    formulas: [
      '\\text{Số tế bào con sau } k \\text{ lần nguyên phân} = a \\cdot 2^k',
      '\\text{Tổng NST trong các tế bào con} = a \\cdot 2^k \\cdot 2n',
      '\\text{Giảm phân: } 1 \\text{ tế bào } (2n) \\xrightarrow{\\text{GP}} 4 \\text{ tế bào con } (n)',
    ],
    formulaExplain:
      'Trong đó $a$ là số tế bào mẹ ban đầu, $k$ là số lần nguyên phân liên tiếp, và $2n$ là bộ nhiễm sắc thể lưỡng bội của loài (ví dụ ở người $2n = 46$, ở ruồi giấm $2n = 8$).',
    conditions:
      'Các công thức áp dụng trong điều kiện tế bào phân chia bình thường, không xảy ra đột biến số lượng nhiễm sắc thể.',
    example: {
      prompt:
        'Ở ruồi giấm có bộ nhiễm sắc thể $2n = 8$. Có $1$ tế bào sinh dưỡng nguyên phân liên tiếp $3$ lần bình thường. Tính số tế bào con được tạo ra và tổng số NST có trong tất cả các tế bào con đó.',
      solution:
        '**Bước 1:** Số tế bào con sau $k = 3$ lần nguyên phân là:\n$$1 \\cdot 2^3 = 8\\text{ (tế bào con)}$$\n\n**Bước 2:** Do nguyên phân giữ nguyên bộ NST $2n = 8$ ở mỗi tế bào con, nên tổng số NST trong $8$ tế bào con là:\n$$8 \\cdot 8 = 64\\text{ (NST)}$$',
    },
    method: [
      'Đọc kỹ đề xác định đang hỏi tế bào sinh dưỡng (nguyên phân) hay tế bào sinh dục chín (giảm phân).',
      'Chú ý trạng thái NST: đơn hay kép, đang ở kì nào (kì giữa: $2n$ kép; kì sau nguyên phân: $4n$ đơn).',
      'Phân biệt số tế bào con tạo thành ($2^k$) với số giao tử thực sự có khả năng thụ tinh (1 tế bào sinh tinh tạo 4 tinh trùng, nhưng 1 tế bào sinh trứng chỉ tạo 1 trứng và 3 thể cực).',
    ],
    commonErrors: [
      'Nhầm số tế bào con sau $k$ lần nguyên phân là $2k$ thay vì $2^k$.',
      'Quên phân biệt kì sau nguyên phân có $4n$ NST đơn (không phải $2n$).',
      'Nhầm số trứng được tạo thành từ 1 tế bào sinh trứng là 4 thay vì 1.',
    ],
    examTraps: [
      'Đề hỏi "số NST môi trường nội bào cung cấp": phải lấy tổng NST trong các tế bào con trừ đi bộ NST của tế bào mẹ ban đầu, tức là $a \\cdot 2n \\cdot (2^k - 1)$.',
      'Kết hợp kiến thức: Giảm phân ($2n \\to n$) kết hợp Thụ tinh ($n + n \\to 2n$) mới duy trì ổn định bộ NST qua các thế hệ.',
    ],
    memoryTip: 'Nguyên phân giữ nguyên 2n (mũ 2); Giảm phân giảm nửa còn n (ra 4 tinh, 1 trứng).',
    selfCheck: {
      question:
        'Một loài sinh vật có bộ nhiễm sắc thể lưỡng bội $2n = 24$. Ở kì sau của quá trình nguyên phân bình thường, số lượng NST đơn trong một tế bào đang là:',
      options: {
        A: '$12$',
        B: '$24$',
        C: '$36$',
        D: '$48$',
      },
      answer: 'D',
      explanation:
        'Ở kì sau của nguyên phân, mỗi NST kép ($2n$ kép) tách ra tại tâm động thành 2 NST đơn phân li về hai cực tế bào, nên số lượng NST đơn trong tế bào tạm thời tăng gấp đôi thành $4n = 48$.',
    },
    related: ['khtn_9_vat_ly_dinh_luat_ohm', 'khtn_9_hoa_hoc_este_lipid'],
  },
];
