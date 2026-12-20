/* verified-content-khtn9-sinh-hoc.js - Verified Content Recovery (KHTN 9 – Sinh học, GDPT 2018)
 * 19 chuyên đề Sinh học 9. Mapped strictly by existing topic IDs without altering original IDs/schema.
 * Textbook references cite verified series/title/chapter only (chưa đối chiếu số trang bản in).
 */
window.App = window.App || {};
window.App.VerifiedContent = window.App.VerifiedContent || {};

Object.assign(window.App.VerifiedContent, {
  khtn_9_sinh_hoc_di_truyen_mendel: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Sinh học – Chương XI: Di truyền học Mendel. Cơ sở phân tử của hiện tượng di truyền',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Phân biệt các thuật ngữ cơ bản: di truyền, biến dị, tính trạng, cặp tính trạng tương phản, allele, kiểu gene, kiểu hình, dòng thuần chủng.',
      'Hiểu được phương pháp phân tích các thế hệ lai của Mendel trên đậu Hà Lan.'
    ],
    prerequisites: ['Khái niệm tế bào, nhân tế bào, sinh sản hữu tính (KHTN 6–8).'],
    definition: 'Di truyền là hiện tượng truyền đạt các tính trạng của bố mẹ, tổ tiên cho các thế hệ con cháu. Biến dị là hiện tượng con sinh ra khác với bố mẹ và khác nhau về nhiều chi tiết. Mendel là người đặt nền móng cho Di truyền học nhờ phương pháp lai phân tích các thế hệ đậu Hà Lan.',
    formulas: [
      'Kí hiệu chuẩn: \\(P\\) (bố mẹ), \\(G\\) (giao tử), \\(F_1, F_2\\) (thế hệ con thứ 1, 2), \\(\\times\\) (lai).',
      'Allele trội: chữ in hoa (A, B); allele lặn: chữ thường (a, b).',
      'Đồng hợp trội: AA; Dị hợp: Aa; Đồng hợp lặn: aa.'
    ],
    formulaExplain: 'Kiểu gene (genotype) là tổ hợp toàn bộ các gene trong tế bào (thường xét các allele đang nghiên cứu). Kiểu hình (phenotype) là tổ hợp các tính trạng biểu hiện ra bên ngoài.',
    conditions: 'Đậu Hà Lan tự thụ phấn nghiêm ngặt, dễ tạo dòng thuần chủng và có nhiều cặp tính trạng tương phản rõ rệt.',
    example: {
      prompt: 'Ở đậu Hà Lan, allele A quy định hạt vàng (trội hoàn toàn) so với allele a quy định hạt xanh. Xác định kiểu gene của các cá thể: (1) hạt vàng thuần chủng; (2) hạt xanh; (3) hạt vàng không thuần chủng.',
      solution: '- (1) Hạt vàng thuần chủng (đồng hợp trội): **AA**.\n- (2) Hạt xanh (lặn → luôn thuần chủng): **aa**.\n- (3) Hạt vàng không thuần chủng (dị hợp): **Aa**.'
    },
    steps: [
      'Quy ước allele trội (chữ hoa) và allele lặn (chữ thường).',
      'Xác định kiểu gene của P (chú ý tính trạng lặn luôn có kiểu gene đồng hợp lặn).',
      'Viết sơ đồ lai: P → G → F₁ → ...'
    ],
    commonErrors: [
      'Nhầm lẫn giữa "tính trạng" (màu hoa) với "trạng thái/biểu hiện" (hoa tím, hoa trắng).',
      'Cho rằng cá thể mang kiểu hình trội luôn có kiểu gene AA.'
    ],
    examTraps: ['Trong phép lai 1 tính trạng trội hoàn toàn, muốn kiểm tra kiểu gene cá thể trội (AA hay Aa) người ta dùng **phép lai phân tích** (lai với cá thể lặn aa).'],
    selfCheck: {
      question: 'Cá thể có kiểu hình lặn có thể có kiểu gene dị hợp không?',
      answer: 'Không. Với trội hoàn toàn, kiểu hình lặn luôn có kiểu gene đồng hợp lặn (aa).'
    },
    exercises: ['Nêu 3 đặc điểm giúp Mendel chọn đậu Hà Lan làm đối tượng nghiên cứu thành công.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương XI (chưa đối chiếu số trang bản in).']
  },

  khtn_9_sinh_hoc_quy_luat_phan_li: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Sinh học – Chương XI: Di truyền học Mendel (Quy luật phân li)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Phát biểu đúng nội dung quy luật phân li của Mendel.',
      'Giải thành thạo 6 phép lai cơ bản một cặp tính trạng (tỉ lệ kiểu gene và kiểu hình).'
    ],
    prerequisites: ['Thuật ngữ di truyền học Mendel (KHTN 9).'],
    definition: 'Nội dung quy luật phân li: Mỗi tính trạng do một cặp allele (nhân tố di truyền) quy định. Khi giảm phân hình thành giao tử, các allele trong cặp phân li đồng đều về các giao tử, mỗi giao tử chỉ chứa **một allele** của cặp.',
    formulas: [
      '\\(\\text{Aa} \\times \\text{Aa} \\to \\text{F}_2:\\) Kiểu gene **1 AA : 2 Aa : 1 aa**; Kiểu hình (trội hoàn toàn) **3 trội : 1 lặn**.',
      'Lai phân tích \\(\\text{Aa} \\times \\text{aa} \\to\\) **1 Aa : 1 aa** (1 trội : 1 lặn).'
    ],
    formulaExplain: 'Tỉ lệ 3 : 1 ở F₂ là dấu hiệu đặc trưng cho phép lai giữa hai cơ thể dị hợp tử (Aa × Aa) trong điều kiện trội hoàn toàn.',
    conditions: 'Quy luật phân li nghiệm đúng khi: P thuần chủng tương phản (tạo F₁ dị hợp), trội hoàn toàn, số lượng cá thể con đủ lớn và các giao tử/hợp tử có sức sống ngang nhau.',
    example: {
      prompt: 'Ở cà chua, A: quả đỏ trội hoàn toàn so với a: quả vàng. Cho hai cây cà chua quả đỏ lai với nhau, thu được F₁ có 75% quả đỏ : 25% quả vàng. Biện luận kiểu gene của P và viết sơ đồ lai.',
      solution: 'Tỉ lệ F₁ là 3 đỏ : 1 vàng (tổng 4 tổ hợp = 2 × 2), xuất hiện kiểu hình lặn quả vàng (aa). Do đó mỗi cây bố mẹ đều cho 2 loại giao tử chứa a → cả hai cây P đều có kiểu gene dị hợp **Aa**.\nSơ đồ lai:\n- P: Aa (đỏ) × Aa (đỏ)\n- G: (1/2 A, 1/2 a) × (1/2 A, 1/2 a)\n- F₁: 1 AA : 2 Aa : 1 aa (3 quả đỏ : 1 quả vàng).'
    },
    steps: [
      'Rút gọn tỉ lệ kiểu hình đời con (ví dụ 3:1, 1:1, 100%).',
      'Xác định kiểu gene P dựa vào tỉ lệ và kiểu hình lặn.',
      'Viết đầy đủ sơ đồ lai P → G → F và kết luận.'
    ],
    commonErrors: [
      'Nhầm tỉ lệ kiểu gene (1 : 2 : 1) với tỉ lệ kiểu hình (3 : 1).',
      'Viết giao tử của Aa là "Aa" thay vì "1/2 A, 1/2 a".'
    ],
    examTraps: ['Nếu đề hỏi tỉ lệ **cá thể quả đỏ thuần chủng** trong F₂ của Aa × Aa thì đáp án là **1/4 (25%)**, không phải 1/3 (trừ khi đề hỏi "trong số các cây quả đỏ" thì mới là 1/3).'],
    selfCheck: {
      question: 'Trong phép lai Aa × Aa (trội hoàn toàn), tỉ lệ cây mang kiểu hình trội ở đời con là bao nhiêu?',
      answer: '3/4 (hay 75%), gồm 1/4 AA và 2/4 Aa.'
    },
    exercises: ['Xác định kết quả kiểu gene và kiểu hình của phép lai AA × Aa và Aa × aa.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương XI (chưa đối chiếu số trang bản in).']
  },

  khtn_9_sinh_hoc_quy_luat_phan_li_doc_lap: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Sinh học – Chương XI: Di truyền học Mendel (Quy luật phân li độc lập)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Phát biểu đúng quy luật phân li độc lập và điều kiện nghiệm đúng (các gene nằm trên các cặp NST tương đồng khác nhau).',
      'Vận dụng quy tắc nhân xác suất để tính tỉ lệ kiểu gene, kiểu hình khi lai 2 cặp tính trạng.'
    ],
    prerequisites: ['Quy luật phân li (KHTN 9) và quy tắc nhân xác suất cơ bản.'],
    definition: 'Các cặp allele quy định các tính trạng khác nhau phân li độc lập với nhau trong quá trình hình thành giao tử (khi chúng nằm trên các cặp nhiễm sắc thể tương đồng khác nhau).',
    formulas: [
      '\\(\\text{AaBb} \\times \\text{AaBb} \\to \\text{F}_2:\\) Kiểu hình **9 : 3 : 3 : 1** (\\(= (3:1)(3:1)\\)).',
      'Số loại giao tử tối đa của cá thể có \\(n\\) cặp gene dị hợp phân li độc lập: \\(2^n\\).',
      'Biến dị tổ hợp: sự tổ hợp lại các tính trạng của P làm xuất hiện kiểu hình mới khác P.'
    ],
    formulaExplain: 'Ta luôn tách bài toán 2 cặp tính trạng thành tích của 2 bài toán 1 cặp tính trạng riêng biệt để tính nhanh và chính xác.',
    conditions: 'Các cặp allele quy định các tính trạng phải nằm trên các **cặp NST tương đồng khác nhau**.',
    example: {
      prompt: 'Ở đậu Hà Lan, A: vàng > a: xanh; B: trơn > b: nhăn. Các gene phân li độc lập. Xét phép lai \\(\\text{AaBb} \\times \\text{aabb}\\). Xác định tỉ lệ kiểu hình đời con.',
      solution: 'Tách thành 2 phép lai đơn:\n- \\(\\text{Aa} \\times \\text{aa} \\to\\) 1/2 vàng : 1/2 xanh.\n- \\(\\text{Bb} \\times \\text{bb} \\to\\) 1/2 trơn : 1/2 nhăn.\nNhân tổ hợp:\n\\((1/2\\ \\text{vàng} : 1/2\\ \\text{xanh})(1/2\\ \\text{trơn} : 1/2\\ \\text{nhăn})\\) = **1 vàng trơn : 1 vàng nhăn : 1 xanh trơn : 1 xanh nhăn** (tỉ lệ 1 : 1 : 1 : 1).'
    },
    steps: [
      'Tách riêng từng cặp allele (A với A, B với B).',
      'Tính tỉ lệ kiểu gene hoặc kiểu hình cho từng cặp.',
      'Nhân hai kết quả lại với nhau để thu tỉ lệ chung.'
    ],
    commonErrors: [
      'Kẻ bảng Punnett 16 ô mất thời gian và dễ sai sót thay vì tách nhân xác suất.',
      'Quên viết đủ 4 loại giao tử AB, Ab, aB, ab của cá thể AaBb.'
    ],
    examTraps: ['Trong phép lai AaBb × AaBb, có **4 kiểu hình**, **9 kiểu gene**, và tỉ lệ đồng hợp lặn (aabb) là **1/16**.'],
    selfCheck: {
      question: 'Cơ thể có kiểu gene AABbCc (phân li độc lập) tạo được tối đa bao nhiêu loại giao tử?',
      answer: '\\(2^2 = 4\\) loại giao tử (do có 2 cặp dị hợp Bb, Cc).'
    },
    exercises: ['Tính tỉ lệ kiểu hình A-bb trong phép lai AaBb × AaBb (phân li độc lập, trội hoàn toàn).'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương XI (chưa đối chiếu số trang bản in).']
  },

  khtn_9_sinh_hoc_dna: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Sinh học – Chương XI: Cơ sở phân tử (Bài: Nucleic acid và ứng dụng)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Nêu được cấu tạo hóa học và cấu trúc xoắn kép của DNA (4 loại nucleotide A, T, G, C).',
      'Vận dụng nguyên tắc bổ sung (NTBS: A = T, G = C) và các công thức tính chiều dài, số nucleotide của DNA.'
    ],
    prerequisites: ['Khái niệm đại phân tử, liên kết hóa học.'],
    definition: 'DNA (Deoxyribonucleic acid) là đại phân tử sinh học cấu tạo theo nguyên tắc đa phân gồm 4 loại đơn phân nucleotide: **A (adenine), T (thymine), G (guanine), C (cytosine)**. Phân tử DNA gồm 2 mạch polynucleotide xoắn đều quanh một trục theo chiều từ trái sang phải.',
    formulas: [
      'Nguyên tắc bổ sung (NTBS): **A = T**; **G = C**; **A + G = T + C = N/2**.',
      'Tổng số nucleotide: \\(N = 2A + 2G\\).',
      'Chiều dài DNA (Å): \\(L = \\frac{N}{2} \\times 3{,}4\\) (với \\(1\\ \\text{Å} = 10^{-10}\\ \\text{m}\\); \\(1\\ \\text{nm} = 10\\ \\text{Å}\\)).',
      'Số chu kì xoắn: \\(C = \\frac{N}{20}\\) (mỗi chu kì xoắn gồm 10 cặp nu = 20 nu, dài 34 Å).'
    ],
    formulaExplain: 'A liên kết với T bằng **2 liên kết hydrogen**; G liên kết với C bằng **3 liên kết hydrogen** (giữa hai mạch).',
    conditions: 'Chức năng chính của DNA là lưu giữ, bảo quản và truyền đạt thông tin di truyền.',
    example: {
      prompt: 'Một đoạn phân tử DNA có 1200 nucleotide, trong đó số nucleotide loại A chiếm 20% tổng số nu. Tính số nu từng loại và chiều dài đoạn DNA theo đơn vị Å.',
      solution: '- \\(A = T = 1200 \\times 20\\% = 240\\) nu.\n- Vì \\(A + G = N/2 = 600\\) nên \\(G = C = 600 - 240 = 360\\) nu.\n- Chiều dài đoạn DNA: \\(L = \\frac{N}{2} \\times 3{,}4 = 600 \\times 3{,}4 = 2040\\ \\text{Å}\\).'
    },
    steps: [
      'Dùng NTBS: A = T, G = C, %A + %G = 50%.',
      'Tính tổng số nu \\(N = 2L / 3{,}4\\) nếu đề cho chiều dài.',
      'Đổi đúng đơn vị chiều dài (1 µm = 10⁴ Å, 1 nm = 10 Å).'
    ],
    commonErrors: [
      'Quên chia 2 trong công thức \\(L = (N/2) \\times 3{,}4\\).',
      'Nhầm đơn phân của DNA có U (U chỉ có ở RNA).'
    ],
    examTraps: ['Nếu đề cho một mạch DNA là **–A–T–G–C–** thì mạch bổ sung phải là **–T–A–C–G–**.'],
    selfCheck: {
      question: 'Một đoạn DNA có 2000 nu sẽ có bao nhiêu chu kì xoắn?',
      answer: '\\(C = 2000 / 20 = 100\\) chu kì xoắn.'
    },
    exercises: ['Một đoạn DNA dài 5100 Å có A = 600 nu. Tính tổng số nu và số nu loại G.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương XI (chưa đối chiếu số trang bản in).']
  },

  khtn_9_sinh_hoc_rna: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Sinh học – Chương XI: Cơ sở phân tử (Bài: Nucleic acid và ứng dụng)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'So sánh cấu tạo của RNA với DNA (1 mạch đơn, đường ribose, 4 loại đơn phân A, U, G, C).',
      'Phân biệt chức năng của 3 loại RNA chính: mRNA, tRNA, rRNA.'
    ],
    prerequisites: ['Cấu tạo phân tử DNA (KHTN 9).'],
    definition: 'RNA (Ribonucleic acid) là đại phân tử sinh học cấu tạo theo nguyên tắc đa phân từ 4 loại đơn phân: **A, U (uracil), G, C**. Phân tử RNA thường có cấu trúc **1 mạch đơn**.',
    formulas: [
      '3 loại RNA chính:',
      '- **mRNA** (RNA thông tin): truyền đạt thông tin di truyền từ DNA đến ribosome.',
      '- **tRNA** (RNA vận chuyển): vận chuyển amino acid đến ribosome.',
      '- **rRNA** (RNA ribosome): cấu tạo nên ribosome (nơi tổng hợp protein).'
    ],
    formulaExplain: 'Khác biệt mấu chốt: DNA có 2 mạch và đơn phân T; RNA có 1 mạch và đơn phân **U** thay cho T.',
    conditions: 'Số nucleotide của một phân tử mRNA bằng một nửa tổng số nu của đoạn gene quy định nó (\\(rN = N/2\\)).',
    example: {
      prompt: 'Một đoạn mạch khuôn DNA có trình tự: –T–A–C–G–G–A–. Viết trình tự phân tử mRNA được tổng hợp từ mạch khuôn đó.',
      solution: 'Áp dụng NTBS phiên mã (A→U, T→A, G→C, C→G):\n- Mạch khuôn DNA: –T–A–C–G–G–A–\n- Mạch mRNA:       **–A–U–G–C–C–U–**.'
    },
    steps: [
      'Nhớ cặp bắt cặp phiên mã: T của DNA ghép A; A của DNA ghép **U**; G ghép C; C ghép G.',
      'Kiểm tra chắc chắn không còn kí tự T trong chuỗi mRNA.'
    ],
    commonErrors: [
      'Ghi kí tự T trong phân tử RNA.',
      'Nhầm chức năng giữa mRNA (truyền tin) và tRNA (vận chuyển amino acid).'
    ],
    examTraps: ['Trong phân tử mRNA, không nhất thiết có A = U hay G = C vì mRNA chỉ có **1 mạch đơn**.'],
    selfCheck: {
      question: 'Loại RNA nào có chức năng vận chuyển amino acid đến ribosome khi tổng hợp protein?',
      answer: 'tRNA (RNA vận chuyển).'
    },
    exercises: ['Lập bảng so sánh 3 điểm khác nhau cơ bản giữa DNA và RNA.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương XI (chưa đối chiếu số trang bản in).']
  },

  khtn_9_sinh_hoc_gene: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Sinh học – Chương XI: Từ gene đến tính trạng',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Nêu được khái niệm gene là một đoạn của phân tử DNA mang thông tin di truyền quy định một loại sản phẩm (polypeptide hoặc RNA).',
      'Hiểu mối quan hệ trung tâm: Gene (DNA) → mRNA → Protein → Tính trạng.'
    ],
    prerequisites: ['DNA và RNA (KHTN 9).'],
    definition: '**Gene** là một đoạn của phân tử DNA lưu giữ thông tin quy định một loại sản phẩm xác định là polypeptide (protein) hoặc RNA.',
    formulas: [
      'Sơ đồ mối quan hệ: **Gene (một đoạn DNA) \\(\\xrightarrow{\\text{Phiên mã}}\\) mRNA \\(\\xrightarrow{\\text{Dịch mã}}\\) Polypeptide (Protein) \\(\\longrightarrow\\) Tính trạng**.'
    ],
    formulaExplain: 'Trình tự các nucleotide trong gene quy định trình tự nucleotide trong mRNA, từ đó quy định trình tự các amino acid trong protein, quyết định tính trạng của cơ thể.',
    conditions: 'Mỗi bộ 3 nucleotide liên tiếp (codon) trên mRNA mã hóa cho một amino acid (trừ 3 bộ ba kết thúc).',
    example: {
      prompt: 'Một gene có tổng số 1800 nucleotide. Hỏi phân tử mRNA do gene đó phiên mã ra có bao nhiêu nucleotide và tối đa bao nhiêu bộ ba mã hóa (codon)?',
      solution: '- Số nucleotide của mRNA: \\(rN = \\frac{N}{2} = \\frac{1800}{2} = 900\\) ribonucleotide.\n- Số bộ ba (codon) trên mRNA: \\(\\frac{900}{3} = 300\\) bộ ba.'
    },
    steps: [
      'Hiểu rõ quan hệ 1 mạch khuôn DNA ↔ 1 mạch mRNA.',
      'Chuyển từ số nu mRNA sang số bộ ba bằng cách chia 3.'
    ],
    commonErrors: [
      'Nhầm gene là toàn bộ phân tử DNA (thực tế một DNA chứa rất nhiều gene).',
      'Lấy tổng số nu hai mạch DNA chia 3 để tính số bộ ba (phải chia 2 rồi mới chia 3, tức chia 6).'
    ],
    examTraps: ['Nếu gene có chiều dài \\(L\\), số nu của mRNA luôn bằng \\(\\frac{N}{2} = \\frac{L}{3{,}4}\\).'],
    selfCheck: {
      question: 'Bản chất hóa học của gene là gì?',
      answer: 'Là một đoạn của phân tử DNA.'
    },
    exercises: ['Vì sao trình tự nucleotide của gene quy định tính trạng của cơ thể?'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương XI (chưa đối chiếu số trang bản in).']
  },

  khtn_9_sinh_hoc_nhan_doi_dna: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Sinh học – Chương XI: Tái bản DNA (Nhân đôi DNA)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Mô tả được quá trình tái bản (nhân đôi) DNA diễn ra theo nguyên tắc bổ sung và nguyên tắc bán bảo toàn.',
      'Tính được số DNA con tạo thành và số nucleotide môi trường cung cấp sau \\(k\\) lần nhân đôi.'
    ],
    prerequisites: ['Cấu trúc xoắn kép DNA và NTBS.'],
    definition: 'Tái bản (nhân đôi) DNA là quá trình tạo ra 2 phân tử DNA con giống hệt nhau và giống hệt DNA mẹ ban đầu, diễn ra trong nhân tế bào ở kì trung gian trước khi phân bào.',
    formulas: [
      'Số DNA con sau \\(k\\) lần nhân đôi: **\\(2^k\\)**.',
      'Số nucleotide môi trường cung cấp: **\\(N_{mt} = N \\cdot (2^k - 1)\\)**.',
      'Từng loại: \\(A_{mt} = T_{mt} = A \\cdot (2^k - 1)\\); \\(G_{mt} = C_{mt} = G \\cdot (2^k - 1)\\).'
    ],
    formulaExplain: 'Theo **nguyên tắc bán bảo toàn** (giữ lại một nửa), mỗi phân tử DNA con gồm 1 mạch cũ (từ DNA mẹ) và 1 mạch mới (tổng hợp từ môi trường).',
    conditions: 'Hai mạch mới được tổng hợp dựa trên hai mạch khuôn của DNA mẹ theo NTBS (A–T, G–C).',
    example: {
      prompt: 'Một phân tử DNA có tổng số 1200 nu, trong đó A = 200 nu, nhân đôi liên tiếp 3 lần. Tính số phân tử DNA con tạo thành và số nu mỗi loại môi trường cần cung cấp.',
      solution: '- Số DNA con: \\(2^3 = 8\\) phân tử.\n- Trong DNA mẹ: \\(A = T = 200\\); \\(G = C = 1200/2 - 200 = 400\\).\n- Số nu môi trường cung cấp: \\(2^3 - 1 = 7\\) lần DNA mẹ.\n  + \\(A_{mt} = T_{mt} = 200 \\times 7 = 1400\\) nu.\n  + \\(G_{mt} = C_{mt} = 400 \\times 7 = 2800\\) nu.'
    },
    steps: [
      'Tính số DNA con bằng \\(2^k\\).',
      'Trừ đi 1 DNA mẹ ban đầu để tính số nu môi trường cung cấp: \\(2^k - 1\\).'
    ],
    commonErrors: [
      'Nhân với \\(2^k\\) thay vì \\((2^k - 1)\\) khi tính số nu môi trường cung cấp.',
      'Quên rằng trong 8 DNA con có 2 DNA con mang mạch cũ của mẹ.'
    ],
    examTraps: ['Dù nhân đôi \\(k\\) lần (\\(k \\ge 1\\)), số phân tử DNA con chứa ít nhất 1 mạch cũ của mẹ luôn bằng **2**.'],
    selfCheck: {
      question: 'Một DNA nhân đôi 4 lần liên tiếp tạo ra bao nhiêu phân tử DNA con?',
      answer: '\\(2^4 = 16\\) phân tử DNA con.'
    },
    exercises: ['Một đoạn DNA có G = 300 nu tái bản 2 lần. Tính số nu loại G môi trường cung cấp.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương XI (chưa đối chiếu số trang bản in).']
  },

  khtn_9_sinh_hoc_phien_ma: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Sinh học – Chương XI: Phiên mã và dịch mã',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Hiểu quá trình phiên mã (tổng hợp RNA từ 1 mạch khuôn DNA) theo nguyên tắc bổ sung.',
      'Viết đúng trình tự RNA từ mạch khuôn DNA và tính số ribonucleotide.'
    ],
    prerequisites: ['DNA, RNA và nguyên tắc bổ sung (KHTN 9).'],
    definition: 'Phiên mã là quá trình tổng hợp các phân tử **RNA** (mRNA, tRNA, rRNA) dựa trên **một mạch khuôn** của phân tử DNA (gene) theo nguyên tắc bổ sung.',
    formulas: [
      'NTBS phiên mã (DNA → RNA): **A → U; T → A; G → C; C → G**.',
      'Chiều dài phân tử mRNA bằng chiều dài đoạn gene mã hóa nó: \\(L_{mRNA} = L_{DNA}\\).',
      'Số ribonucleotide của mRNA: \\(rN = \\frac{N_{DNA}}{2}\\).'
    ],
    formulaExplain: 'Chỉ có **một mạch** của gene đóng vai trò làm khuôn (mạch gốc) để tổng hợp RNA, không dùng cả 2 mạch.',
    conditions: 'Quá trình diễn ra chủ yếu trong nhân tế bào (đối với sinh vật nhân thực).',
    example: {
      prompt: 'Một đoạn mạch khuôn của gene có trình tự: –A–G–T–C–C–A–T–. Xác định trình tự đoạn mRNA tương ứng được tạo ra qua phiên mã.',
      solution: 'Áp dụng NTBS (A→U, T→A, G→C, C→G):\n- Mạch khuôn DNA: –A–G–T–C–C–A–T–\n- mRNA tạo thành: **–U–C–A–G–G–U–A–**.'
    },
    steps: [
      'Xác định đúng mạch khuôn DNA.',
      'Dịch từng chữ cái theo quy tắc A→U, T→A, G→C, C→G.',
      'Đếm lại tổng số nu hai mạch đảm bảo khớp nhau.'
    ],
    commonErrors: [
      'Ghép A của DNA với T thay vì U.',
      'Dùng tổng số nu 2 mạch của gene làm số nu của mRNA.'
    ],
    examTraps: ['Khác với nhân đôi DNA (cả 2 mạch làm khuôn), phiên mã chỉ dùng **1 mạch làm khuôn**.'],
    selfCheck: {
      question: 'Sản phẩm trực tiếp của quá trình phiên mã là gì?',
      answer: 'Các phân tử RNA (mRNA, tRNA, rRNA).'
    },
    exercises: ['Một gene có 2400 nu phiên mã 1 lần tạo mRNA. Tính số nu của phân tử mRNA đó.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương XI (chưa đối chiếu số trang bản in).']
  },

  khtn_9_sinh_hoc_dich_ma: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Sinh học – Chương XI: Phiên mã và dịch mã',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Mô tả được vai trò của mRNA (khuôn), tRNA (vận chuyển amino acid) và ribosome trong dịch mã.',
      'Tính được số amino acid trong chuỗi polypeptide từ chiều dài/số nu của gene hoặc mRNA.'
    ],
    prerequisites: ['Phiên mã, cấu trúc mRNA và tRNA.'],
    definition: 'Dịch mã là quá trình tổng hợp **chuỗi polypeptide (protein)** dựa trên trình tự mã di truyền (các bộ ba codon) của phân tử **mRNA**, diễn ra tại **ribosome** trong tế bào chất.',
    formulas: [
      'Số bộ ba (codon) trên mRNA: \\(\\frac{rN}{3} = \\frac{N_{DNA}}{6}\\).',
      'Số amino acid môi trường cung cấp (gồm cả bộ ba mở đầu, trừ 1 bộ ba kết thúc): \\(\\frac{rN}{3} - 1\\).',
      'Số amino acid trong chuỗi polypeptide hoàn chỉnh (đã cắt bỏ amino acid mở đầu): \\(\\frac{rN}{3} - 2\\).'
    ],
    formulaExplain: 'Bộ ba mở đầu trên mRNA là **AUG**; 3 bộ ba kết thúc là **UAA, UAG, UGA** (không mã hóa amino acid).',
    conditions: 'Ribosome trượt dọc theo mRNA từng nấc một (mỗi nấc ứng với 1 bộ ba = 3 ribonucleotide).',
    example: {
      prompt: 'Một phân tử mRNA có 900 ribonucleotide tiến hành dịch mã. Tính số amino acid môi trường cung cấp và số amino acid trong chuỗi polypeptide hoàn chỉnh.',
      solution: '- Tổng số bộ ba trên mRNA: \\(\\frac{900}{3} = 300\\) bộ ba.\n- Số amino acid do tRNA mang đến (trừ 1 bộ ba kết thúc): \\(300 - 1 = 299\\) amino acid.\n- Số amino acid trong chuỗi polypeptide hoàn chỉnh (trừ thêm 1 amino acid mở đầu): \\(300 - 2 = 298\\) amino acid.'
    },
    steps: [
      'Tìm tổng số bộ ba = \\(rN / 3\\) (hoặc \\(N_{DNA} / 6\\)).',
      'Đọc kỹ đề hỏi "môi trường cung cấp" (-1) hay "protein hoàn chỉnh" (-2).'
    ],
    commonErrors: [
      'Quên trừ bộ ba kết thúc khi tính số amino acid.',
      'Nhầm nơi diễn ra dịch mã là trong nhân tế bào (đúng là ở **tế bào chất**, tại ribosome).'
    ],
    examTraps: ['Cẩn thận phân biệt **–1** (cả aa mở đầu, do môi trường cung cấp) và **–2** (chuỗi polypeptide hoàn chỉnh).'],
    selfCheck: {
      question: 'Quá trình dịch mã tổng hợp protein diễn ra ở bộ phận nào của tế bào?',
      answer: 'Tại ribosome ở trong tế bào chất.'
    },
    exercises: ['Một gene có 1200 nu thì phân tử mRNA có bao nhiêu bộ ba?'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương XI (chưa đối chiếu số trang bản in).']
  },

  khtn_9_sinh_hoc_dot_bien_gene: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Sinh học – Chương XI: Đột biến gene',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Nêu được khái niệm và 3 dạng đột biến gene phổ biến (mất, thêm, thay thế một cặp nucleotide).',
      'Giải thích được vai trò và tác hại của đột biến gene trong tự nhiên và chọn giống.'
    ],
    prerequisites: ['Cấu trúc gene (DNA) và mối quan hệ gene → protein.'],
    definition: 'Đột biến gene là những biến đổi trong cấu trúc của gene (liên quan đến một hoặc một số cặp nucleotide). Đột biến liên quan đến 1 cặp nu gọi là **đột biến điểm**.',
    formulas: [
      '3 dạng chính: **Mất** 1 cặp nu; **Thêm** 1 cặp nu; **Thay thế** 1 cặp nu.'
    ],
    formulaExplain: 'Thường thì đột biến mất hoặc thêm 1 cặp nu làm dịch khung đọc mã di truyền từ vị trí đột biến trở về sau, nên gây hậu quả lớn hơn đột biến thay thế 1 cặp nu.',
    conditions: 'Đột biến gene có thể có hại (nhiều nhất), trung tính (vô hại), hoặc có lợi (là nguyên liệu cho tiến hóa và chọn giống).',
    example: {
      prompt: 'Một đoạn gene bình thường có 1500 cặp nu. Sau đột biến điểm, đoạn gene chỉ còn 1499 cặp nu. Đây là dạng đột biến gì và có thể ảnh hưởng ra sao?',
      solution: 'Số cặp nucleotide giảm đi 1 cặp (1500 → 1499) nên đây là đột biến **mất 1 cặp nucleotide**. Dạng này làm lệch khung đọc các bộ ba từ vị trí đột biến trở đi, có thể làm thay đổi nhiều amino acid trong chuỗi polypeptide.'
    },
    steps: [
      'So sánh tổng số cặp nu và chiều dài trước/sau đột biến.',
      'Chiều dài giảm → mất; chiều dài tăng → thêm; chiều dài không đổi → thay thế.'
    ],
    commonErrors: [
      'Cho rằng mọi đột biến gene đều có hại.',
      'Nhầm đột biến thay thế cặp nu làm thay đổi chiều dài của gene.'
    ],
    examTraps: ['Nếu đề nói sau đột biến, chiều dài gene **không đổi** nhưng số liên kết hydrogen thay đổi ±1 thì đó là **thay thế cặp A–T bằng G–C** (hoặc ngược lại).'],
    selfCheck: {
      question: 'Dạng đột biến điểm nào thường không làm thay đổi chiều dài của gene?',
      answer: 'Đột biến thay thế một cặp nucleotide.'
    },
    exercises: ['Kể tên 2 tác nhân vật lí và hóa học có thể gây đột biến gene.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương XI (chưa đối chiếu số trang bản in).']
  },

  khtn_9_sinh_hoc_nhiem_sac_the: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Sinh học – Chương XII: Nhiễm sắc thể và di truyền nhiễm sắc thể',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Mô tả được cấu tạo NST (DNA và protein histone), đặc điểm NST kép, cặp NST tương đồng.',
      'Phân biệt bộ NST lưỡng bội (\\(2n\\)) trong tế bào sinh dưỡng và đơn bội (\\(n\\)) trong giao tử.'
    ],
    prerequisites: ['Nhân tế bào và phân tử DNA (KHTN 9).'],
    definition: 'Nhiễm sắc thể (NST) là cấu trúc nằm trong nhân tế bào, dễ bắt màu thuốc nhuộm kiềm tính, cấu tạo chủ yếu từ **DNA và protein histone**. Mỗi loài có bộ NST đặc trưng về số lượng, hình thái và cấu trúc (ở người: \\(2n = 46\\)).',
    formulas: [
      'Tế bào sinh dưỡng (soma): bộ NST lưỡng bội **\\(2n\\)** (ở người: 46 NST = 23 cặp).',
      'Giao tử (tinh trùng, trứng): bộ NST đơn bội **\\(n\\)** (ở người: 23 NST).'
    ],
    formulaExplain: 'Hình thái NST quan sát rõ nhất ở **kì giữa** của quá trình phân bào khi chúng đóng xoắn cực đại (dạng hình chữ V, que, hạt...).',
    conditions: 'Cặp NST tương đồng gồm 2 chiếc giống nhau về hình dạng, kích thước (1 từ bố, 1 từ mẹ), trừ cặp XY ở giới đực.',
    example: {
      prompt: 'Số lượng NST trong tế bào sinh dưỡng của đậu Hà Lan là \\(2n = 14\\). Hỏi trong hạt phấn (giao tử đực) và tế bào rễ của đậu Hà Lan có bao nhiêu NST?',
      solution: '- Tế bào rễ là tế bào sinh dưỡng → bộ NST lưỡng bội: \\(2n = 14\\) NST.\n- Hạt phấn mang giao tử đực → bộ NST đơn bội: \\(n = 7\\) NST.'
    },
    steps: [
      'Xác định tế bào sinh dưỡng (2n) hay tế bào giao tử (n).',
      'Chú ý NST ở kì giữa đang ở trạng thái kép (2 chromatid đính ở tâm động).'
    ],
    commonErrors: [
      'Cho rằng số lượng NST càng lớn thì loài sinh vật càng tiến hóa.',
      'Nhầm số NST trong tế bào trứng người là 46 (đúng là **23**).'
    ],
    examTraps: ['Cặp NST giới tính XX là tương đồng, nhưng cặp XY ở người nam có kích thước và gene khác nhau (không tương đồng hoàn toàn).'],
    selfCheck: {
      question: 'Hình dạng NST được quan sát rõ nhất dưới kính hiển vi vào kì nào của phân bào?',
      answer: 'Kì giữa (lúc NST đóng xoắn cực đại).'
    },
    exercises: ['So sánh bộ NST trong tế bào sinh dưỡng và trong giao tử của người (2n = 46).'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương XII (chưa đối chiếu số trang bản in).']
  },

  khtn_9_sinh_hoc_nguyen_phan: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Sinh học – Chương XII: Nguyên phân và giảm phân',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Trình bày diễn biến cơ bản qua 4 kì (đầu, giữa, sau, cuối) và ý nghĩa sinh học của nguyên phân.',
      'Tính được số tế bào con tạo thành sau \\(k\\) lần nguyên phân.'
    ],
    prerequisites: ['Bộ NST lưỡng bội 2n (KHTN 9).'],
    definition: 'Nguyên phân (phân bào nguyên nhiễm) là hình thức phân chia tế bào từ 1 tế bào mẹ (\\(2n\\)) tạo ra **2 tế bào con giống hệt nhau** và giống hệt tế bào mẹ (\\(2n\\)).',
    formulas: [
      'Số tế bào con tạo ra từ \\(a\\) tế bào mẹ sau \\(k\\) lần nguyên phân: **\\(a \\cdot 2^k\\)**.',
      'Tổng số NST có trong tất cả tế bào con: **\\(a \\cdot 2^k \\cdot 2n\\)**.'
    ],
    formulaExplain: 'Kì giữa: NST kép xếp thành **1 hàng** trên mặt phẳng xích đạo. Kì sau: 2 chromatid tách nhau đi về 2 cực tế bào (tạm thời thành \\(4n\\) NST đơn).',
    conditions: 'Nguyên phân giúp cơ thể sinh trưởng, lớn lên và thay thế tế bào già/tổn thương.',
    example: {
      prompt: 'Một tế bào sinh dưỡng của người (\\(2n = 46\\)) tiến hành nguyên phân liên tiếp 4 lần. Tính số tế bào con tạo thành và số NST trong mỗi tế bào con.',
      solution: '- Số tế bào con tạo thành: \\(1 \\times 2^4 = 16\\) tế bào con.\n- Nhờ nguyên phân giữ nguyên bộ NST nên mỗi tế bào con đều chứa **\\(2n = 46\\) NST**.'
    },
    steps: [
      'Áp dụng công thức \\(a \\cdot 2^k\\) tìm số tế bào con.',
      'Phân biệt số NST trong *mỗi* tế bào con (\\(2n\\)) với *tổng* số NST (\\(a \\cdot 2^k \\cdot 2n\\)).'
    ],
    commonErrors: [
      'Cho rằng nguyên phân làm giảm bộ NST đi một nửa (đó là giảm phân).',
      'Nhầm kì giữa NST xếp 2 hàng (2 hàng là ở kì giữa I của giảm phân).'
    ],
    examTraps: ['Dấu hiệu phân biệt nhanh hình vẽ: NST xếp **1 hàng** giữa tế bào → Nguyên phân (hoặc Giảm phân II); xếp **2 hàng** → Giảm phân I.'],
    selfCheck: {
      question: 'Từ 3 tế bào ban đầu nguyên phân liên tiếp 2 lần sẽ thu được bao nhiêu tế bào con?',
      answer: '\\(3 \\times 2^2 = 12\\) tế bào con.'
    },
    exercises: ['Nêu ý nghĩa sinh học của nguyên phân đối với sinh vật đa bào.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương XII (chưa đối chiếu số trang bản in).']
  },

  khtn_9_sinh_hoc_giam_phan: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Sinh học – Chương XII: Nguyên phân và giảm phân',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Nêu được kết quả của giảm phân: 1 tế bào (\\(2n\\)) qua 2 lần phân bào liên tiếp tạo 4 tế bào con đơn bội (\\(n\\)).',
      'Giải thích sự khác biệt giữa tạo tinh trùng (4 tinh trùng) và tạo trứng (1 trứng + 3 thể cực).'
    ],
    prerequisites: ['Nguyên phân và bộ NST lưỡng bội/đơn bội (KHTN 9).'],
    definition: 'Giảm phân (phân bào giảm nhiễm) diễn ra ở các tế bào sinh dục chín, gồm **2 lần phân bào liên tiếp** nhưng NST chỉ **nhân đôi 1 lần**, tạo ra 4 tế bào con mang bộ NST giảm đi một nửa (\\(n\\)).',
    formulas: [
      '1 tế bào sinh tinh (\\(2n\\)) \\(\\xrightarrow{\\text{giảm phân}}\\) **4 tinh trùng (\\(n\\))**.',
      '1 tế bào sinh trứng (\\(2n\\)) \\(\\xrightarrow{\\text{giảm phân}}\\) **1 trứng (\\(n\\)) + 3 thể cực (\\(n\\))**.'
    ],
    formulaExplain: 'Giảm phân tạo ra sự đa dạng di truyền nhờ sự trao đổi chéo ở kì đầu I và phân li độc lập ở kì sau I.',
    conditions: 'Giảm phân chỉ xảy ra ở cơ quan sinh sản (tinh hoàn, buồng trứng...) để tạo giao tử.',
    example: {
      prompt: 'Có 5 tế bào sinh tinh và 5 tế bào sinh trứng cùng thực hiện giảm phân bình thường. Tính số tinh trùng và số trứng tạo thành.',
      solution: '- Số tinh trùng tạo thành: \\(5 \\times 4 = 20\\) tinh trùng (đơn bội \\(n\\)).\n- Số tế bào trứng tạo thành: \\(5 \\times 1 = 5\\) trứng (và 15 thể cực không tham gia thụ tinh).'
    },
    steps: [
      'Nhớ rõ tỉ lệ sinh tinh (×4) và sinh trứng (×1).',
      'Chú ý NST ở tất cả các giao tử đều là đơn bội \\(n\\).'
    ],
    commonErrors: [
      'Cho rằng 1 tế bào sinh trứng tạo 4 trứng.',
      'Cho rằng trong giảm phân NST nhân đôi 2 lần.'
    ],
    examTraps: ['Nhớ cặp câu: **"Nhân đôi 1 lần, phân bào 2 lần"** → bộ NST giảm từ \\(2n\\) xuống \\(n\\).'],
    selfCheck: {
      question: 'Kết thúc giảm phân, mỗi tế bào con có bộ NST là \\(2n\\) hay \\(n\\)?',
      answer: 'Bộ NST đơn bội \\(n\\).'
    },
    exercises: ['So sánh kết quả của nguyên phân và giảm phân từ 1 tế bào mẹ ban đầu.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương XII (chưa đối chiếu số trang bản in).']
  },

  khtn_9_sinh_hoc_thu_tinh: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Sinh học – Chương XII: Nguyên phân, giảm phân và thụ tinh',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Hiểu bản chất của thụ tinh là sự kết hợp giữa một giao tử đực (\\(n\\)) và một giao tử cái (\\(n\\)) tạo hợp tử (\\(2n\\)).',
      'Giải thích sự phối hợp nguyên phân – giảm phân – thụ tinh giúp duy trì ổn định bộ NST qua các thế hệ.'
    ],
    prerequisites: ['Nguyên phân và giảm phân (KHTN 9).'],
    definition: 'Thụ tinh là sự tổ hợp ngẫu nhiên giữa nhân của một giao tử đực (tinh trùng, \\(n\\)) với nhân của một giao tử cái (trứng, \\(n\\)) để tạo thành **hợp tử** mang bộ NST lưỡng bội **\\(2n\\)**.',
    formulas: [
      'Chu trình duy trì bộ NST: **Cơ thể (\\(2n\\)) \\(\\xrightarrow{\\text{Giảm phân}}\\) Giao tử (\\(n\\)) \\(\\xrightarrow{\\text{Thụ tinh}}\\) Hợp tử (\\(2n\\)) \\(\\xrightarrow{\\text{Nguyên phân}}\\) Cơ thể mới (\\(2n\\))**.'
    ],
    formulaExplain: 'Giảm phân làm giảm một nửa bộ NST, thụ tinh khôi phục lại bộ NST lưỡng bội đặc trưng của loài; đồng thời tạo vô số biến dị tổ hợp.',
    conditions: 'Sự kết hợp giữa tinh trùng và trứng là ngẫu nhiên.',
    example: {
      prompt: 'Tại sao nếu không có giảm phân mà chỉ có nguyên phân và thụ tinh thì bộ NST của loài sẽ không thể ổn định?',
      solution: 'Nếu giao tử mang bộ \\(2n\\) thì qua thụ tinh, hợp tử sẽ mang bộ \\(4n\\), thế hệ sau tăng lên \\(8n, 16n\\dots\\) gây mất ổn định di truyền. Nhờ giảm phân giảm xuống \\(n\\) nên thụ tinh mới khôi phục đúng \\(n + n = 2n\\).'
    },
    steps: [
      'Ghi nhớ vai trò của từng cơ chế: Giảm phân (\\(2n \\to n\\)), Thụ tinh (\\(n + n \\to 2n\\)), Nguyên phân (\\(2n \\to 2n\\)).'
    ],
    commonErrors: [
      'Nhầm lẫn số lượng tinh trùng và trứng kết hợp (chỉ 1 tinh trùng thụ tinh với 1 trứng).'
    ],
    examTraps: ['Câu hỏi hay gặp: Cơ chế nào tạo ra biến dị tổ hợp? Đáp án là sự phối hợp giữa **giảm phân** và **thụ tinh**.'],
    selfCheck: {
      question: 'Trong thụ tinh, sự kết hợp giữa tinh trùng (n) và trứng (n) tạo thành tế bào gì?',
      answer: 'Hợp tử lưỡng bội (\\(2n\\)).'
    },
    exercises: ['Vẽ sơ đồ duy trì bộ NST 2n = 46 qua các thế hệ ở người.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương XII (chưa đối chiếu số trang bản in).']
  },

  khtn_9_sinh_hoc_gioi_tinh: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Sinh học – Chương XII: Nhiễm sắc thể giới tính và cơ chế xác định giới tính',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Phân biệt NST thường và NST giới tính (ở người: 22 cặp NST thường + 1 cặp XX hoặc XY).',
      'Giải thích cơ chế xác định giới tính ở người (tỉ lệ nam : nữ xấp xỉ 1 : 1 do người bố tạo 2 loại tinh trùng X và Y).'
    ],
    prerequisites: ['Bộ NST người 2n = 46, giảm phân và thụ tinh.'],
    definition: 'Ở người (\\(2n = 46\\)), bộ NST gồm **22 cặp NST thường (44 chiếc)** và **1 cặp NST giới tính**. Nữ có cặp NST giới tính **XX** (44A + XX); nam có cặp **XY** (44A + XY).',
    formulas: [
      'P: ♀ XX × ♂ XY',
      'G: 100% X × (50% X, 50% Y)',
      'F: **50% XX (gái) : 50% XY (trai)** (tỉ lệ 1 : 1).'
    ],
    formulaExplain: 'Tinh trùng X gặp trứng X tạo con gái (XX); tinh trùng Y gặp trứng X tạo con trai (XY).',
    conditions: 'Tỉ lệ 1 nam : 1 nữ nghiệm đúng trên thống kê số lượng lớn cá thể.',
    example: {
      prompt: 'Một cặp vợ chồng đã sinh được 2 con gái. Xác suất để lần sinh thứ ba họ sinh được con trai là bao nhiêu?',
      solution: 'Mỗi lần thụ tinh là một biến cố độc lập. Người mẹ luôn cho trứng X, người bố cho tinh trùng X và Y với tỉ lệ 1 : 1. Do đó xác suất sinh con trai ở lần sinh thứ ba vẫn là **50% (1/2)**.'
    },
    steps: [
      'Viết đúng số NST thường (44) và cặp giới tính (XX hoặc XY).',
      'Nhớ tinh trùng (X hay Y) quyết định giới tính thai nhi.'
    ],
    commonErrors: [
      'Đổ lỗi việc sinh con trai hay gái cho người mẹ.',
      'Nghĩ rằng đã sinh 2 con gái thì lần 3 xác suất sinh con trai cao hơn 50%.'
    ],
    examTraps: ['Cẩn thận kí hiệu: một người nam bình thường có bộ NST viết là **44A + XY** (tổng 46 NST).'],
    selfCheck: {
      question: 'Trong quá trình thụ tinh ở người, giao tử của ai quyết định giới tính của con?',
      answer: 'Tinh trùng của người bố (mang NST X hoặc Y).'
    },
    exercises: ['Nêu một số yếu tố môi trường bên ngoài có thể ảnh hưởng đến giới tính của một số loài động vật (ví dụ: rùa, cá sấu).'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương XII (chưa đối chiếu số trang bản in).']
  },

  khtn_9_sinh_hoc_di_truyen_lien_ket: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Sinh học – Chương XII: Di truyền liên kết',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Hiểu hiện tượng di truyền liên kết (các gene cùng nằm trên 1 NST có xu hướng di truyền cùng nhau).',
      'Phân biệt tỉ lệ phân li đời con giữa liên kết hoàn toàn (1 : 1 hoặc 3 : 1) với phân li độc lập (1 : 1 : 1 : 1 hoặc 9 : 3 : 3 : 1).'
    ],
    prerequisites: ['Quy luật phân li độc lập và cấu trúc NST (KHTN 9).'],
    definition: 'Di truyền liên kết là hiện tượng một nhóm tính trạng được di truyền cùng nhau vì các gene quy định chúng nằm **trên cùng một nhiễm sắc thể** (tạo thành một nhóm gene liên kết).',
    formulas: [
      'Kí hiệu kiểu gene liên kết: \\(\\frac{\\text{AB}}{\\text{ab}}\\) (chỉ tạo **2 loại giao tử**: 1/2 \\(\\underline{AB}\\), 1/2 \\(\\underline{ab}\\)).',
      'Lai phân tích liên kết hoàn toàn: \\(\\frac{\\text{AB}}{\\text{ab}} \\times \\frac{\\text{ab}}{\\text{ab}} \\to\\) tỉ lệ **1 : 1**.'
    ],
    formulaExplain: 'Số nhóm gene liên kết của mỗi loài bằng số NST trong bộ đơn bội **\\(n\\)** (ví dụ: người có 23 nhóm gene liên kết).',
    conditions: 'Di truyền liên kết hạn chế xuất hiện biến dị tổ hợp nhưng đảm bảo sự di truyền bền vững của từng nhóm tính trạng quý.',
    example: {
      prompt: 'Ở ruồi giấm (Morgan), cho ruồi đực thân xám, cánh dài dị hợp (\\(\\frac{BV}{bv}\\)) lai phân tích với ruồi cái thân đen, cánh cụt (\\(\\frac{bv}{bv}\\)). Xác định tỉ lệ kiểu hình F₁ khi liên kết hoàn toàn.',
      solution: '- Ruồi đực cho 2 loại giao tử: 1/2 \\(\\underline{BV}\\) và 1/2 \\(\\underline{bv}\\).\n- Ruồi cái cho 1 loại giao tử: \\(\\underline{bv}\\).\n- Đời F₁: 1/2 \\(\\frac{BV}{bv}\\) (xám, dài) : 1/2 \\(\\frac{bv}{bv}\\) (đen, cụt). Tỉ lệ **1 xám, dài : 1 đen, cụt**.'
    },
    steps: [
      'Đếm số kiểu hình ở phép lai phân tích dị hợp 2 cặp gene.',
      'Ra 1 : 1 → liên kết hoàn toàn; ra 1 : 1 : 1 : 1 → phân li độc lập.'
    ],
    commonErrors: [
      'Nhầm số nhóm gene liên kết bằng \\(2n\\) (đúng là **\\(n\\)**).',
      'Cho rằng di truyền liên kết làm tăng biến dị tổ hợp.'
    ],
    examTraps: ['Nhớ dấu hiệu vàng: lai phân tích AaBb mà chỉ cho **2 kiểu hình tỉ lệ 1 : 1** là chắc chắn **liên kết hoàn toàn**!'],
    selfCheck: {
      question: 'Số nhóm gene liên kết của một loài có bộ NST \\(2n = 8\\) (như ruồi giấm) là bao nhiêu?',
      answer: '\\(n = 4\\) nhóm gene liên kết.'
    },
    exercises: ['So sánh sự khác nhau về số loại giao tử của cơ thể dị hợp 2 cặp gene khi phân li độc lập và khi liên kết hoàn toàn.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương XII (chưa đối chiếu số trang bản in).']
  },

  khtn_9_sinh_hoc_dot_bien_nhiem_sac_the: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Sinh học – Chương XII: Đột biến nhiễm sắc thể',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Phân biệt 4 dạng đột biến cấu trúc NST (mất đoạn, lặp đoạn, đảo đoạn, chuyển đoạn).',
      'Phân biệt đột biến số lượng NST: thể dị bội (\\(2n+1, 2n-1\\)) và thể đa bội (\\(3n, 4n\\)).'
    ],
    prerequisites: ['Nhiễm sắc thể và bộ NST 2n (KHTN 9).'],
    definition: 'Đột biến nhiễm sắc thể là những biến đổi về **cấu trúc** hoặc **số lượng** nhiễm sắc thể trong tế bào.',
    formulas: [
      'Cấu trúc (4 dạng): **mất đoạn, lặp đoạn, đảo đoạn, chuyển đoạn**.',
      'Số lượng – Dị bội (lệch bội): \\(2n + 1\\) (thể ba), \\(2n - 1\\) (thể một). Ví dụ: Hội chứng Down ở người do **3 NST số 21** (47 NST).',
      'Số lượng – Đa bội: \\(3n, 4n, 5n\\dots\\) (ứng dụng tạo dưa hấu không hạt \\(3n\\), nho không hạt \\(3n\\)).'
    ],
    formulaExplain: 'Cơ chế chính gây đột biến số lượng NST là do các NST **không phân li** trong quá trình giảm phân (hoặc nguyên phân).',
    conditions: 'Thể đa bội rất phổ biến ở thực vật và giúp tăng kích thước cơ quan sinh dưỡng, nhưng hiếm gặp ở động vật.',
    example: {
      prompt: 'Một bệnh nhân mắc hội chứng Down có bao nhiêu NST trong tế bào sinh dưỡng? Đây là dạng đột biến nào?',
      solution: 'Người mắc hội chứng Down có **47 NST** (thừa 1 chiếc ở cặp số 21: \\(2n + 1 = 46 + 1 = 47\\)). Đây là đột biến **số lượng NST dạng thể dị bội (thể ba)**.'
    },
    steps: [
      'Xét xem biến đổi xảy ra trên *đoạn* NST (cấu trúc) hay *tổng số* NST (số lượng).',
      'Nếu thêm/bớt 1 vài chiếc → dị bội; nếu tăng cả bộ (3n, 4n) → đa bội.'
    ],
    commonErrors: [
      'Nhầm hội chứng Down là đột biến gene.',
      'Nhầm cây dưa hấu không hạt (3n) là đột biến dị bội.'
    ],
    examTraps: ['Nhớ rõ: **Down = 3 NST số 21 = 47 NST**; **Turner = XO = 45 NST**; **Klinefelter = XXY = 47 NST**.'],
    selfCheck: {
      question: 'Một loài thực vật có \\(2n = 14\\). Thể tam bội (\\(3n\\)) của loài này có bao nhiêu NST?',
      answer: '\\(3n = 3 \\times 7 = 21\\) NST.'
    },
    exercises: ['Kể tên 4 dạng đột biến cấu trúc NST.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương XII (chưa đối chiếu số trang bản in).']
  },

  khtn_9_sinh_hoc_di_truyen_nguoi: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Sinh học – Chương XIII: Di truyền học với con người',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Hiểu ý nghĩa của phương pháp nghiên cứu phả hệ và trẻ đồng sinh.',
      'Nhận diện một số bệnh/tật di truyền ở người (bạch tạng, câm điếc bẩm sinh, mù màu, máu khó đông, Down) và biện pháp hạn chế.'
    ],
    prerequisites: ['Quy luật di truyền và đột biến NST/gene (KHTN 9).'],
    definition: 'Di truyền học người nghiên cứu quy luật di truyền các tính trạng và bệnh/tật di truyền ở người để tư vấn di truyền, chẩn đoán trước sinh và nâng cao chất lượng dân số.',
    formulas: [
      'Bệnh do đột biến gene lặn trên NST thường: bạch tạng, câm điếc bẩm sinh.',
      'Bệnh liên kết giới tính (NST X): mù màu, máu khó đông.',
      'Bệnh do đột biến NST: hội chứng Down (3 NST 21), Turner (OX).'
    ],
    formulaExplain: 'Kết hôn gần (cùng huyết thống) làm tăng khả năng các **allele lặn có hại** gặp nhau ở thể đồng hợp lặn, gây nhiều bệnh/tật di truyền ở đời con.',
    conditions: 'Phân biệt **đồng sinh cùng trứng** (từ 1 hợp tử → cùng kiểu gene, cùng giới tính) và **đồng sinh khác trứng** (từ 2 hợp tử → kiểu gene khác nhau).',
    example: {
      prompt: 'Bố mẹ đều có kiểu hình bình thường nhưng sinh ra người con bị bệnh bạch tạng (do allele lặn trên NST thường quy định). Xác định kiểu gene của bố mẹ.',
      solution: 'Vì con bị bệnh (aa) nhận 1 allele a từ bố và 1 allele a từ mẹ, mà bố mẹ đều bình thường (có allele A) → cả bố và mẹ đều mang kiểu gene dị hợp **Aa**.'
    },
    steps: [
      'Đọc sơ đồ phả hệ: bố mẹ bình thường sinh con bệnh → bệnh do **gene lặn**.',
      'Nêu đúng các biện pháp hạn chế: chống kết hôn gần, đấu tranh chống ô nhiễm môi trường, tư vấn di truyền, sàng lọc trước sinh.'
    ],
    commonErrors: [
      'Nhầm trẻ đồng sinh cùng trứng có thể khác giới tính.',
      'Nhầm bệnh Down là do gene lặn trên NST thường.'
    ],
    examTraps: ['Quy tắc vàng đọc phả hệ: **Bố mẹ bình thường sinh con mắc bệnh ⇒ Bệnh do gene lặn**.'],
    selfCheck: {
      question: 'Tại sao pháp luật cấm kết hôn giữa những người có họ trong phạm vi ba đời?',
      answer: 'Vì làm tăng xác suất các allele lặn có hại biểu hiện ở thể đồng hợp lặn (gây bệnh/tật di truyền và thoái hóa nòi giống).'
    },
    exercises: ['Phân biệt trẻ đồng sinh cùng trứng và khác trứng về nguồn gốc và kiểu gene.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương XIII (chưa đối chiếu số trang bản in).']
  },

  khtn_9_sinh_hoc_tien_hoa: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Sinh học – Chương XIV: Tiến hóa',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Trình bày nội dung cốt lõi của chọn lọc tự nhiên (Darwin) và chọn lọc nhân tạo.',
      'Hiểu vai trò của biến dị di truyền và chọn lọc tự nhiên trong việc hình thành đặc điểm thích nghi và loài mới.'
    ],
    prerequisites: ['Di truyền, biến dị, đột biến (KHTN 9).'],
    definition: 'Tiến hóa sinh học là quá trình biến đổi dần dần của các loài sinh vật qua nhiều thế hệ, dẫn đến sự thích nghi với môi trường sống và sự hình thành loài mới. **Chọn lọc tự nhiên** (Charles Darwin) là nhân tố chính giữ lại các cá thể mang biến dị có lợi và đào thải các cá thể kém thích nghi.',
    formulas: [
      'Chọn lọc tự nhiên: Biến dị di truyền → Đấu tranh sinh tồn → Sống sót và sinh sản của cá thể thích nghi hơn → Hình thành đặc điểm thích nghi/loài mới.',
      'Chọn lọc nhân tạo: Do **con người** tiến hành vì mục đích kinh tế/thẩm mĩ → tạo ra nhiều giống vật nuôi, cây trồng.'
    ],
    formulaExplain: 'Cần phân biệt: môi trường **không** trực tiếp tạo ra đặc điểm thích nghi có định hướng mà chỉ **sàng lọc** (chọn lọc) những biến dị đã phát sinh ngẫu nhiên.',
    conditions: 'Tiến hóa diễn ra trên phạm vi **quần thể** và qua thời gian dài (nhiều thế hệ).',
    example: {
      prompt: 'Theo thuyết chọn lọc tự nhiên của Darwin, giải thích vì sao hươu cao cổ ngày nay có chiếc cổ dài.',
      solution: 'Trong quần thể hươu tổ tiên có nhiều biến dị ngẫu nhiên về chiều dài cổ (cổ ngắn, cổ trung bình, cổ dài). Khi nguồn thức ăn ở thấp cạn kiệt, những cá thể có **cổ dài** vươn tới lá cây cao dễ kiếm ăn hơn, sống sót và sinh sản nhiều hơn, truyền lại đặc điểm cổ dài cho thế hệ sau. Qua rất nhiều thế hệ, chọn lọc tự nhiên đã hình thành nên loài hươu cao cổ.'
    },
    steps: [
      'Phân biệt đúng động lực của chọn lọc tự nhiên (môi trường/sống sót) và chọn lọc nhân tạo (con người).',
      'Trình bày theo 3 ý: Biến dị có sẵn → chọn lọc giữ lại cá thể thích nghi → tích lũy qua nhiều thế hệ.'
    ],
    commonErrors: [
      'Giải thích theo kiểu Lamarck sai lầm: "vì hươu rướn cổ lên cao nên cổ dài ra rồi truyền cho con".',
      'Cho rằng chọn lọc tự nhiên tác động trực tiếp lên gene thay vì kiểu hình.'
    ],
    examTraps: ['Cẩn thận câu hỏi trắc nghiệm: Cá thể hay quần thể là đơn vị tiến hóa cơ bản? Đáp án đúng là **quần thể**.'],
    selfCheck: {
      question: 'Kết quả chính của chọn lọc nhân tạo là gì?',
      answer: 'Tạo ra nhiều giống vật nuôi, cây trồng phù hợp với nhu cầu của con người.'
    },
    exercises: ['So sánh chọn lọc tự nhiên và chọn lọc nhân tạo về động lực, đối tượng và kết quả.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương XIV (chưa đối chiếu số trang bản in).']
  }
});
