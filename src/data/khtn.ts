import { TopicCatalogEntry } from '../types/knowledge';

/**
 * Danh mục đầy đủ môn Khoa học tự nhiên Lớp 6–9 theo SGK GDPT 2018 (Kết nối tri thức với cuộc sống).
 * Bao phủ đầy đủ 3 phân môn Vật lý (Năng lượng & Biến đổi), Hóa học (Chất & Sự biến đổi),
 * Sinh học (Vật sống) và Trái Đất & Bầu trời.
 * Nguồn tham chiếu mục lục: https://taphuan.nxbgd.vn/tap-huan
 */
export const KHTN_CATALOG: TopicCatalogEntry[] = [
  // ===================== KHTN LỚP 9 =====================
  // Phân môn Vật lý
  { id: 'khtn_9_vat_ly_dong_nang_the_nang', subject: 'khtn', grade: 9, category: 'Vật lý (Năng lượng & Biến đổi)', subcategory: 'Vật lý', name: 'Động năng, thế năng và cơ năng', isExamFocus: true },
  { id: 'khtn_9_vat_ly_cong_cong_suat', subject: 'khtn', grade: 9, category: 'Vật lý (Năng lượng & Biến đổi)', subcategory: 'Vật lý', name: 'Công và công suất cơ học', isExamFocus: true },
  { id: 'khtn_9_vat_ly_khuc_xa_anh_sang', subject: 'khtn', grade: 9, category: 'Vật lý (Năng lượng & Biến đổi)', subcategory: 'Vật lý', name: 'Khúc xạ ánh sáng và phản xạ toàn phần', isExamFocus: true },
  { id: 'khtn_9_vat_ly_thau_kinh', subject: 'khtn', grade: 9, category: 'Vật lý (Năng lượng & Biến đổi)', subcategory: 'Vật lý', name: 'Thấu kính hội tụ, phân kì và kính lúp', isExamFocus: true },
  {
    id: 'khtn_9_vat_ly_dinh_luat_ohm',
    subject: 'khtn',
    grade: 9,
    category: 'Vật lý (Năng lượng & Biến đổi)',
    subcategory: 'Vật lý',
    name: 'Định luật Ohm và đoạn mạch nối tiếp, song song',
    isExamFocus: true,
    objectives: [
      'Phát biểu và vận dụng hệ thức định luật Ohm tính $I, U, R$.',
      'Tính điện trở tương đương, cường độ dòng điện và hiệu điện thế mạch nối tiếp, song song.',
      'Đổi đúng đơn vị đo ($\\text{mA} \\to \\text{A}$, $\\text{k}\\Omega \\to \\Omega$) và tính công suất điện.',
    ],
    definition:
      'Cường độ dòng điện chạy qua đoạn dây dẫn tỉ lệ thuận với hiệu điện thế giữa hai đầu đoạn dây và tỉ lệ nghịch với điện trở của nó.',
    formulas: [
      'I = \\frac{U}{R} \\quad \\left(U = I \\cdot R,\\ R = \\frac{U}{I}\\right)',
      '\\text{Nối tiếp: } R_{\\text{tđ}} = R_1 + R_2,\\ I = I_1 = I_2,\\ U = U_1 + U_2',
      '\\text{Song song: } R_{\\text{tđ}} = \\frac{R_1 R_2}{R_1 + R_2},\\ U = U_1 = U_2,\\ I = I_1 + I_2',
      'P = U \\cdot I = I^2 R = \\frac{U^2}{R}',
    ],
    formulaExplain:
      '$I$ đo bằng ampe ($\\text{A}$), $U$ đo bằng vôn ($\\text{V}$), $R$ đo bằng ôm ($\\Omega$), $P$ đo bằng oát ($\\text{W}$).',
    conditions: 'Áp dụng cho đoạn mạch chỉ chứa điện trở thuần và luôn đổi về đơn vị chuẩn SI.',
    example: {
      prompt: 'Hai điện trở $R_1 = 6\\,\\Omega$ và $R_2 = 12\\,\\Omega$ mắc song song vào $U = 12\\,\\text{V}$. Tính $R_{\\text{tđ}}$ và $I$ mạch chính.',
      solution:
        '$$R_{\\text{tđ}} = \\frac{6 \\cdot 12}{6 + 12} = 4\\,\\Omega$$\n\n$$I = \\frac{U}{R_{\\text{tđ}}} = \\frac{12}{4} = 3\\,\\text{A}$$',
    },
    method: [
      'Tóm tắt đề và đổi đơn vị về $\\text{A}, \\text{V}, \\Omega$.',
      'Xác định sơ đồ nối tiếp hay song song để tính $R_{\\text{tđ}}$.',
      'Áp dụng định luật Ohm cho mạch chính hoặc từng nhánh.',
    ],
    commonErrors: [
      'Quên nghịch đảo $\\frac{1}{R_{\\text{tđ}}} = \\frac{1}{R_1} + \\frac{1}{R_2}$.',
      'Quên đổi $\\text{mA} \\to \\text{A}$ hoặc $\\text{k}\\Omega \\to \\Omega$.',
    ],
    examTraps: [
      'Trong mạch song song, $R_{\\text{tđ}}$ luôn nhỏ hơn điện trở thành phần nhỏ nhất.',
    ],
    memoryTip: 'Nối tiếp chung I — Song song chung U; Song song tính nhanh tích chia tổng!',
    selfCheck: {
      question: 'Mắc nối tiếp $R_1 = 4\\,\\Omega$ và $R_2 = 6\\,\\Omega$ vào nguồn $U = 20\\,\\text{V}$. Hiệu điện thế $U_2$ là:',
      options: { A: '$8\\,\\text{V}$', B: '$10\\,\\text{V}$', C: '$12\\,\\text{V}$', D: '$20\\,\\text{V}$' },
      answer: 'C',
      explanation: '$R_{\\text{tđ}} = 4 + 6 = 10\\,\\Omega \\Rightarrow I = 20/10 = 2\\,\\text{A} \\Rightarrow U_2 = 2 \\cdot 6 = 12\\,\\text{V}$.',
    },
    related: ['khtn_9_vat_ly_nang_luong_dien', 'khtn_9_vat_ly_cam_ung_dien_tu'],
  },
  { id: 'khtn_9_vat_ly_nang_luong_dien', subject: 'khtn', grade: 9, category: 'Vật lý (Năng lượng & Biến đổi)', subcategory: 'Vật lý', name: 'Năng lượng của dòng điện và công suất điện', isExamFocus: true },
  { id: 'khtn_9_vat_ly_cam_ung_dien_tu', subject: 'khtn', grade: 9, category: 'Vật lý (Năng lượng & Biến đổi)', subcategory: 'Vật lý', name: 'Cảm ứng điện từ và dòng điện xoay chiều', isExamFocus: true },
  { id: 'khtn_9_vat_ly_nang_luong_tai_tao', subject: 'khtn', grade: 9, category: 'Vật lý (Năng lượng & Biến đổi)', subcategory: 'Vật lý', name: 'Vòng năng lượng trên Trái Đất và năng lượng tái tạo', isExamFocus: false },

  // Phân môn Hóa học
  { id: 'khtn_9_hoa_hoc_tinh_chat_kim_loai', subject: 'khtn', grade: 9, category: 'Hóa học (Chất & Sự biến đổi)', subcategory: 'Hóa học', name: 'Tính chất chung của kim loại và dãy hoạt động hóa học', isExamFocus: true },
  { id: 'khtn_9_hoa_hoc_tach_kim_loai_hop_kim', subject: 'khtn', grade: 9, category: 'Hóa học (Chất & Sự biến đổi)', subcategory: 'Hóa học', name: 'Tách kim loại, hợp kim và sự khác nhau giữa kim loại – phi kim', isExamFocus: false },
  { id: 'khtn_9_hoa_hoc_hydrocarbon', subject: 'khtn', grade: 9, category: 'Hóa học (Chất & Sự biến đổi)', subcategory: 'Hóa học', name: 'Alkane, Alkene và nguồn nhiên liệu hóa thạch', isExamFocus: true },
  { id: 'khtn_9_hoa_hoc_ethylic_alcohol', subject: 'khtn', grade: 9, category: 'Hóa học (Chất & Sự biến đổi)', subcategory: 'Hóa học', name: 'Ethylic alcohol (C₂H₅OH)', isExamFocus: true },
  {
    id: 'khtn_9_hoa_hoc_este_lipid',
    subject: 'khtn',
    grade: 9,
    category: 'Hóa học (Chất & Sự biến đổi)',
    subcategory: 'Hóa học',
    name: 'Acetic acid và phản ứng ester hóa',
    isExamFocus: true,
    objectives: [
      'Nhớ công thức cấu tạo, nhóm chức $-COOH$ và tính chất hóa học của acetic acid.',
      'Viết đúng phương trình ester hóa tạo ethyl acetate và phản ứng với kim loại, base, muối carbonate.',
      'Giải bài toán tính khối lượng ester có hiệu suất phản ứng.',
    ],
    definition:
      'Acetic acid ($CH_3COOH$, $M = 60\\,\\text{g/mol}$) là chất lỏng không màu, vị chua, tan vô hạn trong nước. Nhóm $-COOH$ quy định tính acid yếu và phản ứng ester hóa với alcohol.',
    formulas: [
      'CH_3COOH + C_2H_5OH \\xrightleftharpoons[t^\\circ]{H_2SO_4\\text{ đặc}} CH_3COOC_2H_5 + H_2O',
      '2CH_3COOH + Na_2CO_3 \\rightarrow 2CH_3COONa + H_2O + CO_2\\uparrow',
      'H\\% = \\frac{m_{\\text{thực tế}}}{m_{\\text{lý thuyết}}} \\cdot 100\\%',
    ],
    formulaExplain:
      'Ethyl acetate ($CH_3COOC_2H_5$, $M = 88\\,\\text{g/mol}$) có mùi thơm dịu, nhẹ hơn nước và ít tan trong nước.',
    conditions:
      'Phản ứng ester hóa là thuận nghịch, cần $H_2SO_4$ đặc và đun nóng. Tính sản phẩm nhân $H$, tính chất tham gia chia $H$.',
    example: {
      prompt: 'Đun nóng $6\\,\\text{g}$ $CH_3COOH$ với $C_2H_5OH$ dư ($H_2SO_4$ đặc), $H = 60\\%$. Tính khối lượng ethyl acetate thu được.',
      solution:
        '$n_{CH_3COOH} = 6/60 = 0{,}1\\,\\text{mol} \\Rightarrow n_{\\text{ester (lt)}} = 0{,}1\\,\\text{mol}$.\n\n$$m_{\\text{ester (tt)}} = 0{,}1 \\cdot 88 \\cdot \\frac{60}{100} = 5{,}28\\,\\text{g}$$',
    },
    method: [
      'Tính số mol chất đề bài cho.',
      'Viết, cân bằng phương trình hóa học có điều kiện.',
      'Áp dụng hiệu suất phản ứng đúng chiều.',
    ],
    commonErrors: [
      'Tính nhầm $M_{CH_3COOC_2H_5}$ (đúng là $88\\,\\text{g/mol}$).',
      'Viết mũi tên một chiều thay vì $\\rightleftharpoons$.',
    ],
    examTraps: [
      'Kim loại đứng sau H ($Cu, Ag$) không tác dụng với dung dịch acetic acid.',
    ],
    memoryTip: 'Acid M=60, Alcohol M=46, Ester M=88; tính phải nhân H, tính trái chia H!',
    selfCheck: {
      question: 'Dung dịch acetic acid ($CH_3COOH$) tác dụng được với chất nào để giải phóng khí $CO_2$?',
      options: { A: '$Cu$', B: '$NaCl$', C: '$CaCO_3$', D: '$Ag$' },
      answer: 'C',
      explanation: 'Acetic acid phản ứng với muối carbonate ($CaCO_3$) giải phóng khí $CO_2$.',
    },
    related: ['khtn_9_hoa_hoc_ethylic_alcohol', 'khtn_9_hoa_hoc_lipid_carbohydrate'],
  },
  { id: 'khtn_9_hoa_hoc_lipid_carbohydrate', subject: 'khtn', grade: 9, category: 'Hóa học (Chất & Sự biến đổi)', subcategory: 'Hóa học', name: 'Lipid (chất béo), Glucose, Saccharose và Tinh bột', isExamFocus: true },
  { id: 'khtn_9_hoa_hoc_protein_polymer', subject: 'khtn', grade: 9, category: 'Hóa học (Chất & Sự biến đổi)', subcategory: 'Hóa học', name: 'Protein, Polymer và khai thác tài nguyên vỏ Trái Đất', isExamFocus: false },

  // Phân môn Sinh học
  { id: 'khtn_9_sinh_hoc_mendel', subject: 'khtn', grade: 9, category: 'Sinh học (Vật sống)', subcategory: 'Sinh học', name: 'Di truyền học Mendel và các quy luật phân li', isExamFocus: true },
  { id: 'khtn_9_sinh_hoc_dna_rna_protein', subject: 'khtn', grade: 9, category: 'Sinh học (Vật sống)', subcategory: 'Sinh học', name: 'Nucleic acid (DNA, RNA), Gene và quá trình tổng hợp Protein', isExamFocus: true },
  {
    id: 'khtn_9_sinh_hoc_nguyen_phan_giam_phan',
    subject: 'khtn',
    grade: 9,
    category: 'Sinh học (Vật sống)',
    subcategory: 'Sinh học',
    name: 'Nhiễm sắc thể, nguyên phân và giảm phân',
    isExamFocus: true,
    objectives: [
      'Phân biệt bộ NST lưỡng bội ($2n$) và đơn bội ($n$).',
      'Nắm rõ kết quả và ý nghĩa sinh học của nguyên phân và giảm phân.',
      'Tính nhanh số tế bào con và tổng NST sau $k$ lần nguyên phân liên tiếp.',
    ],
    definition:
      'Nguyên phân giữ nguyên bộ NST ($2n$) ở các tế bào con; giảm phân tạo giao tử mang bộ đơn bội ($n$).',
    formulas: [
      '\\text{Số tế bào con} = a \\cdot 2^k',
      '\\text{Tổng NST tế bào con} = a \\cdot 2^k \\cdot 2n',
      '1 \\text{ tế bào sinh tinh } (2n) \\xrightarrow{\\text{GP}} 4 \\text{ tinh trùng } (n)',
    ],
    formulaExplain: '$a$ là số tế bào mẹ ban đầu, $k$ là số lần nguyên phân liên tiếp.',
    conditions: 'Áp dụng khi phân bào bình thường, không xảy ra đột biến số lượng NST.',
    example: {
      prompt: 'Ở ruồi giấm ($2n = 8$), 1 tế bào sinh dưỡng nguyên phân 3 lần liên tiếp. Tính số tế bào con và tổng số NST.',
      solution:
        'Số tế bào con: $1 \\cdot 2^3 = 8$ tế bào.\n\nTổng NST trong 8 tế bào con: $8 \\cdot 8 = 64$ NST.',
    },
    method: [
      'Xác định quá trình là nguyên phân hay giảm phân.',
      'Phân biệt số tế bào con ($2^k$) với số NST môi trường cung cấp ($a \\cdot 2n \\cdot (2^k - 1)$).',
    ],
    commonErrors: [
      'Nhầm $2^k$ thành $2k$.',
      'Nhầm 1 tế bào sinh trứng tạo 4 trứng (đúng là 1 trứng + 3 thể cực).',
    ],
    examTraps: ['Kì sau nguyên phân có $4n$ NST đơn (không phải $2n$).'],
    memoryTip: 'Nguyên phân giữ nguyên 2n (mũ 2); Giảm phân giảm nửa còn n (4 tinh, 1 trứng).',
    selfCheck: {
      question: 'Loài có $2n = 24$. Ở kì sau của nguyên phân bình thường, số NST đơn trong một tế bào là:',
      options: { A: '$12$', B: '$24$', C: '$36$', D: '$48$' },
      answer: 'D',
      explanation: 'Ở kì sau nguyên phân, mỗi NST kép tách thành 2 NST đơn nên có $4n = 48$ NST đơn.',
    },
    related: ['khtn_9_sinh_hoc_mendel', 'khtn_9_sinh_hoc_dot_bien_di_truyen'],
  },
  { id: 'khtn_9_sinh_hoc_dot_bien_di_truyen', subject: 'khtn', grade: 9, category: 'Sinh học (Vật sống)', subcategory: 'Sinh học', name: 'Đột biến gene, đột biến NST và di truyền học người', isExamFocus: true },
  { id: 'khtn_9_sinh_hoc_tien_hoa', subject: 'khtn', grade: 9, category: 'Sinh học (Vật sống)', subcategory: 'Sinh học', name: 'Tiến hóa và chọn lọc tự nhiên', isExamFocus: false },

  // ===================== KHTN LỚP 8 =====================
  { id: 'khtn_8_hoa_hoc_phan_ung_mol', subject: 'khtn', grade: 8, category: 'Hóa học (Chất & Sự biến đổi)', subcategory: 'Hóa học', name: 'Phản ứng hóa học, định luật bảo toàn khối lượng và Mol', isExamFocus: true },
  { id: 'khtn_8_hoa_hoc_dung_dich_toc_do', subject: 'khtn', grade: 8, category: 'Hóa học (Chất & Sự biến đổi)', subcategory: 'Hóa học', name: 'Nồng độ dung dịch (C%, CM) và tốc độ phản ứng', isExamFocus: true },
  { id: 'khtn_8_hoa_hoc_acid_base_ph', subject: 'khtn', grade: 8, category: 'Hóa học (Chất & Sự biến đổi)', subcategory: 'Hóa học', name: 'Acid, Base và thang đo pH', isExamFocus: true },
  { id: 'khtn_8_hoa_hoc_oxide_muoi', subject: 'khtn', grade: 8, category: 'Hóa học (Chất & Sự biến đổi)', subcategory: 'Hóa học', name: 'Oxide, Muối và phân bón hóa học', isExamFocus: true },

  { id: 'khtn_8_vat_ly_khoi_luong_rieng_ap_suat', subject: 'khtn', grade: 8, category: 'Vật lý (Năng lượng & Biến đổi)', subcategory: 'Vật lý', name: 'Khối lượng riêng, áp suất chất rắn – lỏng – khí và lực đẩy Archimedes', isExamFocus: true },
  { id: 'khtn_8_vat_ly_moment_luc', subject: 'khtn', grade: 8, category: 'Vật lý (Năng lượng & Biến đổi)', subcategory: 'Vật lý', name: 'Tác dụng làm quay của lực (Moment lực) và đòn bẩy', isExamFocus: false },
  { id: 'khtn_8_vat_ly_dien_hoc_co_ban', subject: 'khtn', grade: 8, category: 'Vật lý (Năng lượng & Biến đổi)', subcategory: 'Vật lý', name: 'Sự nhiễm điện, cường độ dòng điện và hiệu điện thế', isExamFocus: true },
  { id: 'khtn_8_vat_ly_nang_luong_nhiet', subject: 'khtn', grade: 8, category: 'Vật lý (Năng lượng & Biến đổi)', subcategory: 'Vật lý', name: 'Năng lượng nhiệt, truyền nhiệt và sự nở vì nhiệt', isExamFocus: false },

  { id: 'khtn_8_sinh_hoc_dinh_duong_tuan_hoan', subject: 'khtn', grade: 8, category: 'Sinh học (Vật sống)', subcategory: 'Sinh học', name: 'Hệ vận động, tiêu hóa, máu và hệ tuần hoàn ở người', isExamFocus: false },
  { id: 'khtn_8_sinh_hoc_ho_hap_bai_tiet', subject: 'khtn', grade: 8, category: 'Sinh học (Vật sống)', subcategory: 'Sinh học', name: 'Hệ hô hấp, bài tiết, thần kinh và nội tiết ở người', isExamFocus: false },
  { id: 'khtn_8_sinh_hoc_he_sinh_thai', subject: 'khtn', grade: 8, category: 'Sinh học (Vật sống)', subcategory: 'Sinh học', name: 'Quần thể, quần xã, hệ sinh thái và cân bằng tự nhiên', isExamFocus: false },

  // ===================== KHTN LỚP 7 =====================
  { id: 'khtn_7_hoa_hoc_nguyen_tu_bang_tuan_hoan', subject: 'khtn', grade: 7, category: 'Hóa học (Chất & Sự biến đổi)', subcategory: 'Hóa học', name: 'Nguyên tử và sơ lược về bảng tuần hoàn các nguyên tố hóa học', isExamFocus: true },
  { id: 'khtn_7_hoa_hoc_phan_tu_lien_ket', subject: 'khtn', grade: 7, category: 'Hóa học (Chất & Sự biến đổi)', subcategory: 'Hóa học', name: 'Phân tử, liên kết hóa học, hóa trị và công thức hóa học', isExamFocus: true },

  { id: 'khtn_7_vat_ly_toc_do', subject: 'khtn', grade: 7, category: 'Vật lý (Năng lượng & Biến đổi)', subcategory: 'Vật lý', name: 'Tốc độ chuyển động và đồ thị quãng đường – thời gian', isExamFocus: true },
  { id: 'khtn_7_vat_ly_am_thanh', subject: 'khtn', grade: 7, category: 'Vật lý (Năng lượng & Biến đổi)', subcategory: 'Vật lý', name: 'Sóng âm, độ to – độ cao và phản xạ âm', isExamFocus: false },
  { id: 'khtn_7_vat_ly_phan_xa_anh_sang', subject: 'khtn', grade: 7, category: 'Vật lý (Năng lượng & Biến đổi)', subcategory: 'Vật lý', name: 'Ánh sáng, sự phản xạ ánh sáng và ảnh qua gương phẳng', isExamFocus: false },
  { id: 'khtn_7_vat_ly_tu_truong', subject: 'khtn', grade: 7, category: 'Vật lý (Năng lượng & Biến đổi)', subcategory: 'Vật lý', name: 'Nam châm, từ trường và nam châm điện', isExamFocus: false },

  { id: 'khtn_7_sinh_hoc_quang_hop_ho_hap', subject: 'khtn', grade: 7, category: 'Sinh học (Vật sống)', subcategory: 'Sinh học', name: 'Quang hợp, hô hấp tế bào và trao đổi khí ở sinh vật', isExamFocus: false },
  { id: 'khtn_7_sinh_hoc_cam_ung_sinh_truong', subject: 'khtn', grade: 7, category: 'Sinh học (Vật sống)', subcategory: 'Sinh học', name: 'Cảm ứng, sinh trưởng, phát triển và sinh sản ở sinh vật', isExamFocus: false },

  // ===================== KHTN LỚP 6 =====================
  { id: 'khtn_6_vat_ly_phep_do_co_ban', subject: 'khtn', grade: 6, category: 'Mở đầu & Đo lường', subcategory: 'Vật lý', name: 'Giới thiệu KHTN và các phép đo chiều dài, khối lượng, thời gian, nhiệt độ', isExamFocus: false },
  { id: 'khtn_6_hoa_hoc_cac_the_cua_chat', subject: 'khtn', grade: 6, category: 'Hóa học (Chất & Sự biến đổi)', subcategory: 'Hóa học', name: 'Các thể của chất, Oxygen và không khí', isExamFocus: false },
  { id: 'khtn_6_hoa_hoc_hon_hop_tach_chat', subject: 'khtn', grade: 6, category: 'Hóa học (Chất & Sự biến đổi)', subcategory: 'Hóa học', name: 'Vật liệu, nhiên liệu, hỗn hợp và cách tách chất khỏi hỗn hợp', isExamFocus: false },
  { id: 'khtn_6_sinh_hoc_te_bao_co_the', subject: 'khtn', grade: 6, category: 'Sinh học (Vật sống)', subcategory: 'Sinh học', name: 'Tế bào và từ tế bào đến cơ thể', isExamFocus: false },
  { id: 'khtn_6_sinh_hoc_da_dang_song', subject: 'khtn', grade: 6, category: 'Sinh học (Vật sống)', subcategory: 'Sinh học', name: 'Phân loại thế giới sống và đa dạng sinh học', isExamFocus: false },
  { id: 'khtn_6_vat_ly_luc_ma_sat_nang_luong', subject: 'khtn', grade: 6, category: 'Vật lý (Năng lượng & Biến đổi)', subcategory: 'Vật lý', name: 'Lực, lực ma sát, năng lượng và bảo toàn năng lượng', isExamFocus: false },
  { id: 'khtn_6_trai_dat_bau_troi', subject: 'khtn', grade: 6, category: 'Trái Đất & Bầu trời', subcategory: 'Vật lý', name: 'Chuyển động của Trái Đất, Mặt Trăng và Hệ Mặt Trời', isExamFocus: false },
];
