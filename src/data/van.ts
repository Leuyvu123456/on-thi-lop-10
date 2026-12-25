import { TopicCatalogEntry } from '../types/knowledge';

/**
 * Danh mục đầy đủ môn Ngữ văn Lớp 6–9 theo SGK GDPT 2018 (Kết nối tri thức với cuộc sống)
 * kèm 3 chuyên đề trọng tâm thi vào lớp 10 có sẵn nội dung chi tiết.
 * Nguồn tham chiếu mục lục: https://taphuan.nxbgd.vn/tap-huan
 */
export const VAN_CATALOG: TopicCatalogEntry[] = [
  // ===================== NGỮ VĂN 9 — CHUYÊN ĐỀ TRỌNG TÂM THI 10 (CÓ SẴN NỘI DUNG) =====================
  {
    id: 'van_9_nghi_luan_xa_hoi',
    subject: 'van',
    grade: 9,
    category: 'Chuyên đề trọng tâm thi 10',
    subcategory: 'Viết & Nghị luận',
    name: 'Nghị luận về một vấn đề đời sống',
    isExamFocus: true,
    objectives: [
      'Nắm chắc cấu trúc 3 phần chuẩn của bài văn/đoạn văn nghị luận xã hội theo GDPT 2018.',
      'Triển khai luận điểm mạch lạc, lí lẽ sắc bén kết hợp dẫn chứng thực tế tiêu biểu.',
      'Biết phản đề hợp lý và rút ra bài học nhận thức, hành động thiết thực.',
    ],
    definition:
      'Nghị luận về một vấn đề đời sống dùng lí lẽ và bằng chứng để bàn luận, đánh giá, thuyết phục người đọc về một tư tưởng đạo lí hoặc hiện tượng xã hội có ý nghĩa.',
    formulas: [
      '\\text{Mở bài} \\rightarrow \\text{Giải thích} \\rightarrow \\text{Bàn luận} \\rightarrow \\text{Phản đề} \\rightarrow \\text{Bài học}',
    ],
    formulaExplain:
      'Mỗi luận điểm trong thân bài theo trình tự: Nêu luận điểm → Lí giải (Vì sao?) → Dẫn chứng cụ thể → Chốt ý mở rộng.',
    conditions:
      'Xác định đúng hình thức đề yêu cầu (đoạn văn 200 chữ hay bài văn hoàn chỉnh) để phân bổ dung lượng hợp lý.',
    example: {
      prompt: 'Gợi ý dàn ý nhanh: Viết đoạn văn (khoảng 200 chữ) về vai trò của tinh thần tự học đối với học sinh.',
      solution:
        '**Mở đoạn:** Khẳng định tinh thần tự học là chìa khóa thành công.\n\n**Thân đoạn:**\n- *Giải thích:* Chủ động tìm tòi, chiếm lĩnh và vận dụng kiến thức.\n- *Bàn luận:* Rèn tư duy độc lập, nhớ lâu, phát hiện sớm lỗ hổng.\n- *Dẫn chứng:* Bác Hồ tự học ngoại ngữ; học sinh tự ôn thi hiệu quả.\n- *Phản đề:* Phê phán lối học đối phó, chép mạng.\n\n**Kết đoạn:** Xây dựng kế hoạch tự học mỗi ngày.',
    },
    method: [
      'Gạch chân từ khóa vấn đề cần bàn luận và giới hạn số chữ.',
      'Lập dàn ý nhanh trong 3 phút.',
      'Chọn 1–2 dẫn chứng thật, ngắn gọn.',
      'Kiểm tra câu chủ đề và chính tả sau khi viết.',
    ],
    commonErrors: [
      'Viết đoạn văn 200 chữ nhưng lỡ xuống dòng thành nhiều đoạn.',
      'Sa vào kể dẫn chứng quá dài.',
      'Bài học hành động còn sáo rỗng, chung chung.',
    ],
    examTraps: [
      'Đề nêu mối quan hệ hai vế (ví dụ ước mơ và hành động): nếu chỉ bàn một vế sẽ mất nửa điểm.',
    ],
    memoryTip: 'Bốn bước ăn điểm: Giải thích ngắn — Bàn luận sâu — Dẫn chứng thật — Phản đề gọn.',
    selfCheck: {
      question:
        'Trong đoạn văn nghị luận xã hội ngắn (khoảng 200 chữ), phần nào giúp bài viết có chiều sâu và thể hiện tư duy phản biện rõ nhất?',
      options: {
        A: 'Mở đoạn bằng danh ngôn dài',
        B: 'Kể chi tiết toàn bộ tiểu sử nhân vật',
        C: 'Phản đề (nhìn nhận mặt trái hoặc ngoại lệ hợp lý)',
        D: 'Lặp lại nguyên văn đề bài',
      },
      answer: 'C',
      explanation:
        'Phản đề chứng tỏ người viết có cái nhìn đa chiều, sâu sắc, không phiến diện.',
    },
    related: ['van_9_bien_phap_tu_tu_doc_hieu', 'van_9_tho_bay_chu_tam_chu'],
  },
  {
    id: 'van_9_bien_phap_tu_tu_doc_hieu',
    subject: 'van',
    grade: 9,
    category: 'Chuyên đề trọng tâm thi 10',
    subcategory: 'Thực hành tiếng Việt',
    name: 'Phân tích biện pháp tu từ trong đọc hiểu',
    isExamFocus: true,
    objectives: [
      'Gọi tên chính xác: so sánh, nhân hóa, ẩn dụ, hoán dụ, điệp ngữ, liệt kê, tương phản.',
      'Chỉ rõ từ ngữ, hình ảnh thể hiện biện pháp tu từ trong ngữ liệu.',
      'Nêu đủ hai tác dụng: nghệ thuật và nội dung biểu cảm.',
    ],
    definition:
      'Biện pháp tu từ là cách phối hợp đặc biệt các phương tiện ngôn ngữ nhằm tăng sức gợi hình, gợi cảm, tạo nhịp điệu và làm nổi bật tư tưởng, cảm xúc.',
    formulas: [
      '\\text{Gọi tên BPTT} + \\text{Từ ngữ dấu hiệu} + \\text{Tác dụng nghệ thuật} + \\text{Tác dụng nội dung}',
    ],
    formulaExplain:
      '**Ẩn dụ** dựa trên quan hệ *tương đồng* (giống nhau); **Hoán dụ** dựa trên quan hệ *tương cận* (gần gũi).',
    conditions: 'Luôn trích nguyên văn cụm từ/dòng thơ chứa biện pháp tu từ trong dấu ngoặc kép.',
    example: {
      prompt: 'Phân tích biện pháp tu từ: "Ngày ngày mặt trời đi qua trên lăng / Thấy một mặt trời trong lăng rất đỏ." (Viễn Phương)',
      solution:
        '- **Gọi tên:** Ẩn dụ hình ảnh "mặt trời trong lăng rất đỏ" (ngầm chỉ Bác Hồ).\n- **Nghệ thuật:** Giàu hình ảnh, gợi cảm, tạo liên tưởng độc đáo.\n- **Nội dung:** Ca ngợi sự vĩ đại và ánh sáng chân lí ấm áp của Bác Hồ cùng lòng thành kính của nhà thơ.',
    },
    method: [
      'Gạch chân từ lặp, hình ảnh mang nghĩa bóng hoặc hành động người gán cho vật.',
      'Phân biệt có từ so sánh hay ẩn mất vế A.',
      'Trình bày gọn 3 ý: Tên & dẫn chứng — Nghệ thuật — Nội dung.',
    ],
    commonErrors: [
      'Nhầm lẫn so sánh với ẩn dụ.',
      'Chỉ ghi chung chung "tăng sức gợi hình, gợi cảm" mà quên liên hệ nội dung cụ thể.',
    ],
    examTraps: [
      'Một câu thơ có thể có 2 biện pháp tu từ cùng lúc: đọc kỹ đề hỏi "một" hay "các".',
    ],
    memoryTip: 'Đủ 3 ý không sót điểm: Tên + Từ ngữ — Nghệ thuật — Nội dung cảm xúc.',
    selfCheck: {
      question:
        'Trong câu "Áo chàm đưa buổi phân li / Cầm tay nhau biết nói gì hôm nay" (Tố Hữu), hình ảnh "áo chàm" dùng biện pháp tu từ nào?',
      options: { A: 'So sánh', B: 'Ẩn dụ', C: 'Hoán dụ', D: 'Nhân hóa' },
      answer: 'C',
      explanation:
        '"Áo chàm" (trang phục đặc trưng) chỉ đồng bào Việt Bắc theo quan hệ tương cận nên là hoán dụ.',
    },
    related: ['van_9_nghi_luan_xa_hoi', 'van_9_tho_bay_chu_tam_chu'],
  },
  {
    id: 'van_9_tho_bay_chu_tam_chu',
    subject: 'van',
    grade: 9,
    category: 'Chuyên đề trọng tâm thi 10',
    subcategory: 'Đọc hiểu văn bản',
    name: 'Đặc trưng thể thơ và phân tích bài thơ',
    isExamFocus: true,
    objectives: [
      'Nhận diện thể thơ (tự do, lục bát, bảy chữ, tám chữ, song thất lục bát), vần và nhịp.',
      'Xác định nhân vật trữ tình, mạch cảm xúc và hình ảnh trung tâm.',
      'Kết hợp nội dung và nghệ thuật khi viết đoạn/bài phân tích thơ.',
    ],
    definition:
      'Phân tích thơ theo GDPT 2018 chú trọng khám phá ngôn từ, vần nhịp, bố cục và mạch vận động cảm xúc của chủ thể trữ tình ngay trên ngữ liệu mới ngoài SGK.',
    formulas: [
      '\\text{Số tiếng/dòng} + \\text{Gieo vần (chân/lưng)} + \\text{Ngắt nhịp} \\Rightarrow \\text{Nhạc điệu thơ}',
    ],
    formulaExplain:
      'Thơ tám chữ thường ngắt nhịp $3/5$, $4/4$ hoặc $3/2/3$; thơ bảy chữ thường ngắt nhịp $4/3$ hoặc $2/2/3$.',
    conditions: 'Tránh diễn xuôi lại câu thơ; luôn bám vào từ ngữ gợi cảm và hình ảnh để bình.',
    example: {
      prompt: 'Các bước đọc hiểu nhanh một khổ thơ tám chữ mới ngoài SGK?',
      solution:
        '1. Đếm tiếng mỗi dòng, xác định vần và nhịp.\n2. Xác định chủ thể trữ tình và đối tượng cảm xúc.\n3. Khoanh tròn từ láy, động từ mạnh, biện pháp tu từ.\n4. Chốt lại tình cảm và thông điệp của khổ thơ.',
    },
    method: [
      'Đọc lướt toàn bài nắm nhan đề và cảm xúc chủ đạo.',
      'Phân tích theo mạch từng khổ.',
      'Trích thơ trong ngoặc kép chính xác từng chữ.',
    ],
    commonErrors: [
      'Chỉ tóm tắt nội dung mà bỏ qua vần, nhịp, từ ngữ.',
      'Nhầm thơ tự do thành thơ 7/8 chữ do đếm thiếu dòng.',
    ],
    examTraps: [
      'Phân biệt "nhân vật trữ tình" (người bộc lộ cảm xúc) với "đối tượng trữ tình" (cảnh/người được nói tới).',
    ],
    memoryTip: 'Soi thơ bằng 4 mắt kính: Thể thơ — Nhịp vần — Từ ngữ hình ảnh — Cảm xúc.',
    selfCheck: {
      question:
        'Bài thơ có các dòng gồm $6, 7, 8, 5$ tiếng xen kẽ không theo quy luật cố định thuộc thể thơ nào?',
      options: { A: 'Lục bát', B: 'Tám chữ', C: 'Tự do', D: 'Song thất lục bát' },
      answer: 'C',
      explanation: 'Thơ tự do không gò bó cố định về số tiếng mỗi dòng hay số dòng mỗi khổ.',
    },
    related: ['van_9_bien_phap_tu_tu_doc_hieu', 'van_9_nghi_luan_xa_hoi'],
  },

  // ===================== NGỮ VĂN 9 (10 BÀI SGK) =====================
  { id: 'van_9_bai_1', subject: 'van', grade: 9, category: 'Ngữ văn 9 (Kết nối tri thức)', subcategory: 'Truyện truyền kì', name: 'Bài 1: Thế giới kì ảo (Chuyện người con gái Nam Xương, Dế chọi)', isExamFocus: true },
  { id: 'van_9_bai_2', subject: 'van', grade: 9, category: 'Ngữ văn 9 (Kết nối tri thức)', subcategory: 'Thơ song thất lục bát', name: 'Bài 2: Những cung bậc tâm trạng (Nỗi niềm chinh phụ, Tiếng đàn mưa)', isExamFocus: true },
  { id: 'van_9_bai_3', subject: 'van', grade: 9, category: 'Ngữ văn 9 (Kết nối tri thức)', subcategory: 'Truyện thơ Nôm', name: 'Bài 3: Hồn nước nằm trong tiếng mẹ cha (Truyện Kiều, Lục Vân Tiên)', isExamFocus: true },
  { id: 'van_9_bai_4', subject: 'van', grade: 9, category: 'Ngữ văn 9 (Kết nối tri thức)', subcategory: 'Nghị luận văn học', name: 'Bài 4: Khám phá vẻ đẹp văn chương (Nghị luận phân tích tác phẩm)', isExamFocus: true },
  { id: 'van_9_bai_5', subject: 'van', grade: 9, category: 'Ngữ văn 9 (Kết nối tri thức)', subcategory: 'Bi kịch', name: 'Bài 5: Đối diện với nỗi đau (Rô-mê-ô và Giu-li-ét, Lơ Xít)', isExamFocus: false },
  { id: 'van_9_bai_6', subject: 'van', grade: 9, category: 'Ngữ văn 9 (Kết nối tri thức)', subcategory: 'Truyện trinh thám', name: 'Bài 6: Giải mã những bí mật (Truyện trinh thám & cách dẫn trực tiếp/gián tiếp)', isExamFocus: true },
  { id: 'van_9_bai_7', subject: 'van', grade: 9, category: 'Ngữ văn 9 (Kết nối tri thức)', subcategory: 'Thơ hiện đại', name: 'Bài 7: Hồn thơ muôn điệu (Tiếng Việt, Mưa xuân, Một kiểu phát biểu)', isExamFocus: true },
  { id: 'van_9_bai_8', subject: 'van', grade: 9, category: 'Ngữ văn 9 (Kết nối tri thức)', subcategory: 'Nghị luận xã hội', name: 'Bài 8: Tiếng nói của lương tri (Đấu tranh cho một thế giới hòa bình)', isExamFocus: true },
  { id: 'van_9_bai_9', subject: 'van', grade: 9, category: 'Ngữ văn 9 (Kết nối tri thức)', subcategory: 'Văn bản thông tin', name: 'Bài 9: Đi và suy ngẫm (Yên Tử, văn bản thông tin du lịch & di sản)', isExamFocus: false },
  { id: 'van_9_bai_10', subject: 'van', grade: 9, category: 'Ngữ văn 9 (Kết nối tri thức)', subcategory: 'Tổng kết', name: 'Bài 10: Văn học — lịch sử tâm hồn (Hệ thống hóa & luyện viết tổng hợp)', isExamFocus: true },

  // ===================== NGỮ VĂN 8 (10 BÀI SGK) =====================
  { id: 'van_8_bai_1', subject: 'van', grade: 8, category: 'Ngữ văn 8 (Kết nối tri thức)', subcategory: 'Truyện lịch sử', name: 'Bài 1: Câu chuyện của lịch sử (Lá cờ thêu sáu chữ vàng)', isExamFocus: false },
  { id: 'van_8_bai_2', subject: 'van', grade: 8, category: 'Ngữ văn 8 (Kết nối tri thức)', subcategory: 'Thơ Đường luật', name: 'Bài 2: Vẻ đẹp cổ điển (Thu điếu, Thiên Trường vãn vọng)', isExamFocus: true },
  { id: 'van_8_bai_3', subject: 'van', grade: 8, category: 'Ngữ văn 8 (Kết nối tri thức)', subcategory: 'Văn bản nghị luận', name: 'Bài 3: Lời sông núi (Hịch tướng sĩ, Tinh thần yêu nước của nhân dân ta)', isExamFocus: true },
  { id: 'van_8_bai_4', subject: 'van', grade: 8, category: 'Ngữ văn 8 (Kết nối tri thức)', subcategory: 'Thơ trào phúng', name: 'Bài 4: Tiếng cười trào phúng trong thơ (Lễ xướng danh khoa Đinh Dậu)', isExamFocus: false },
  { id: 'van_8_bai_5', subject: 'van', grade: 8, category: 'Ngữ văn 8 (Kết nối tri thức)', subcategory: 'Hài kịch & Truyện cười', name: 'Bài 5: Những câu chuyện hài (Trưởng giả học làm sang)', isExamFocus: false },
  { id: 'van_8_bai_6', subject: 'van', grade: 8, category: 'Ngữ văn 8 (Kết nối tri thức)', subcategory: 'Truyện hiện thực', name: 'Bài 6: Chân dung cuộc sống (Mắt sói, Lặng lẽ Sa Pa)', isExamFocus: true },
  { id: 'van_8_bai_7', subject: 'van', grade: 8, category: 'Ngữ văn 8 (Kết nối tri thức)', subcategory: 'Thơ tự do', name: 'Bài 7: Tin yêu và ước vọng (Đồng chí, Lá đỏ)', isExamFocus: true },
  { id: 'van_8_bai_8', subject: 'van', grade: 8, category: 'Ngữ văn 8 (Kết nối tri thức)', subcategory: 'Nghị luận văn học', name: 'Bài 8: Nhà văn và trang viết (Nghị luận phân tích bài thơ/truyện)', isExamFocus: true },
  { id: 'van_8_bai_9', subject: 'van', grade: 8, category: 'Ngữ văn 8 (Kết nối tri thức)', subcategory: 'Văn bản thông tin', name: 'Bài 9: Hôm nay và ngày mai (Văn bản giải thích hiện tượng tự nhiên)', isExamFocus: false },
  { id: 'van_8_bai_10', subject: 'van', grade: 8, category: 'Ngữ văn 8 (Kết nối tri thức)', subcategory: 'Đọc mở rộng', name: 'Bài 10: Sách — người bạn đồng hành (Giới thiệu sách & thuyết trình)', isExamFocus: false },

  // ===================== NGỮ VĂN 7 (10 BÀI SGK) =====================
  { id: 'van_7_bai_1', subject: 'van', grade: 7, category: 'Ngữ văn 7 (Kết nối tri thức)', subcategory: 'Truyện', name: 'Bài 1: Bầu trời tuổi thơ (Bầy chim chìa vôi, Đi lấy mật)', isExamFocus: false },
  { id: 'van_7_bai_2', subject: 'van', grade: 7, category: 'Ngữ văn 7 (Kết nối tri thức)', subcategory: 'Thơ bốn/năm chữ', name: 'Bài 2: Khúc nhạc tâm hồn (Đồng dao mùa xuân, Gặp lá cơm nếp)', isExamFocus: false },
  { id: 'van_7_bai_3', subject: 'van', grade: 7, category: 'Ngữ văn 7 (Kết nối tri thức)', subcategory: 'Truyện ngắn', name: 'Bài 3: Cội nguồn yêu thương (Vừa nhắm mắt vừa mở cửa sổ)', isExamFocus: false },
  { id: 'van_7_bai_4', subject: 'van', grade: 7, category: 'Ngữ văn 7 (Kết nối tri thức)', subcategory: 'Ca dao & Thơ', name: 'Bài 4: Giai điệu đất nước (Mùa xuân nho nhỏ, Gò Me)', isExamFocus: true },
  { id: 'van_7_bai_5', subject: 'van', grade: 7, category: 'Ngữ văn 7 (Kết nối tri thức)', subcategory: 'Tản văn & Tùy bút', name: 'Bài 5: Màu sắc trăm miền (Tháng giêng mơ về trăng non rét ngọt)', isExamFocus: false },
  { id: 'van_7_bai_6', subject: 'van', grade: 7, category: 'Ngữ văn 7 (Kết nối tri thức)', subcategory: 'Ngụ ngôn & Tục ngữ', name: 'Bài 6: Bài học cuộc sống (Đẽo cày giữa đường, Ếch ngồi đáy giếng)', isExamFocus: false },
  { id: 'van_7_bai_7', subject: 'van', grade: 7, category: 'Ngữ văn 7 (Kết nối tri thức)', subcategory: 'Khoa học viễn tưởng', name: 'Bài 7: Thế giới viễn tưởng (Cuộc chạm trán trên đại dương)', isExamFocus: false },
  { id: 'van_7_bai_8', subject: 'van', grade: 7, category: 'Ngữ văn 7 (Kết nối tri thức)', subcategory: 'Nghị luận xã hội', name: 'Bài 8: Trải nghiệm để trưởng thành (Nghị luận về một vấn đề đời sống)', isExamFocus: true },
  { id: 'van_7_bai_9', subject: 'van', grade: 7, category: 'Ngữ văn 7 (Kết nối tri thức)', subcategory: 'Văn bản thông tin', name: 'Bài 9: Hòa điệu với tự nhiên (Thủy tiên tháng Một)', isExamFocus: false },
  { id: 'van_7_bai_10', subject: 'van', grade: 7, category: 'Ngữ văn 7 (Kết nối tri thức)', subcategory: 'Đọc mở rộng', name: 'Bài 10: Trang sách và cuộc sống (Viết bài giới thiệu nhân vật)', isExamFocus: false },

  // ===================== NGỮ VĂN 6 (10 BÀI SGK) =====================
  { id: 'van_6_bai_1', subject: 'van', grade: 6, category: 'Ngữ văn 6 (Kết nối tri thức)', subcategory: 'Truyện đồng thoại', name: 'Bài 1: Tôi và các bạn (Bài học đường đời đầu tiên)', isExamFocus: false },
  { id: 'van_6_bai_2', subject: 'van', grade: 6, category: 'Ngữ văn 6 (Kết nối tri thức)', subcategory: 'Thơ', name: 'Bài 2: Gõ cửa trái tim (Chuyện cổ tích về loài người, Mây và sóng)', isExamFocus: false },
  { id: 'van_6_bai_3', subject: 'van', grade: 6, category: 'Ngữ văn 6 (Kết nối tri thức)', subcategory: 'Truyện ngắn', name: 'Bài 3: Yêu thương và chia sẻ (Cô bé bán diêm, Gió lạnh đầu mùa)', isExamFocus: false },
  { id: 'van_6_bai_4', subject: 'van', grade: 6, category: 'Ngữ văn 6 (Kết nối tri thức)', subcategory: 'Thơ lục bát', name: 'Bài 4: Quê hương yêu dấu (Chùm ca dao về quê hương đất nước)', isExamFocus: false },
  { id: 'van_6_bai_5', subject: 'van', grade: 6, category: 'Ngữ văn 6 (Kết nối tri thức)', subcategory: 'Du kí', name: 'Bài 5: Những nẻo đường xứ sở (Cô Tô, Hang Én)', isExamFocus: false },
  { id: 'van_6_bai_6', subject: 'van', grade: 6, category: 'Ngữ văn 6 (Kết nối tri thức)', subcategory: 'Truyền thuyết', name: 'Bài 6: Chuyện kể về những người anh hùng (Thánh Gióng, Sơn Tinh - Thủy Tinh)', isExamFocus: false },
  { id: 'van_6_bai_7', subject: 'van', grade: 6, category: 'Ngữ văn 6 (Kết nối tri thức)', subcategory: 'Cổ tích', name: 'Bài 7: Thế giới cổ tích (Thạch Sanh, Cây khế)', isExamFocus: false },
  { id: 'van_6_bai_8', subject: 'van', grade: 6, category: 'Ngữ văn 6 (Kết nối tri thức)', subcategory: 'Nghị luận', name: 'Bài 8: Khác biệt và gần gũi (Xem người ta kìa!)', isExamFocus: false },
  { id: 'van_6_bai_9', subject: 'van', grade: 6, category: 'Ngữ văn 6 (Kết nối tri thức)', subcategory: 'Văn bản thông tin', name: 'Bài 9: Trái Đất — ngôi nhà chung', isExamFocus: false },
  { id: 'van_6_bai_10', subject: 'van', grade: 6, category: 'Ngữ văn 6 (Kết nối tri thức)', subcategory: 'Đọc mở rộng', name: 'Bài 10: Cuốn sách tôi yêu (Biết ơn & viết văn biểu cảm)', isExamFocus: false },
];
