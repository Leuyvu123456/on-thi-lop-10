/* verified-content-khtn9-hoa-hoc.js - Verified Content Recovery (KHTN 9 – Hóa học, GDPT 2018)
 * 25 chuyên đề Hóa học 9. Mapped strictly by existing topic IDs without altering original IDs/schema.
 * Textbook references cite verified series/title/chapter only (chưa đối chiếu số trang bản in).
 */
window.App = window.App || {};
window.App.VerifiedContent = window.App.VerifiedContent || {};

Object.assign(window.App.VerifiedContent, {
  khtn_9_hoa_hoc_kim_loai: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Hóa học – Chương VI: Kim loại. Sự khác nhau cơ bản giữa phi kim và kim loại',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Nêu được 4 tính chất vật lí chung của kim loại (dẫn điện, dẫn nhiệt, dẻo, ánh kim).',
      'Viết được phương trình hóa học của kim loại với phi kim (O₂, Cl₂), dung dịch acid và dung dịch muối.'
    ],
    prerequisites: ['Tính chất vật lí/hóa học cơ bản, cân bằng phương trình hóa học (KHTN 8).'],
    definition: 'Kim loại là nhóm nguyên tố có tính dẻo, dẫn điện tốt, dẫn nhiệt tốt và có ánh kim (trừ Hg ở thể lỏng, hầu hết ở thể rắn ở điều kiện thường). Về hóa học, kim loại dễ nhường electron thể hiện tính khử.',
    formulas: [
      'Với O₂: \\(3\\text{Fe} + 2\\text{O}_2 \\xrightarrow{t^\\circ} \\text{Fe}_3\\text{O}_4\\)',
      'Với Cl₂: \\(2\\text{Fe} + 3\\text{Cl}_2 \\xrightarrow{t^\\circ} 2\\text{FeCl}_3\\)',
      'Với dung dịch HCl / H₂SO₄ loãng (kim loại đứng trước H): \\(\\text{Fe} + 2\\text{HCl} \\to \\text{FeCl}_2 + \\text{H}_2\\uparrow\\)',
      'Với dung dịch muối (kim loại mạnh hơn đẩy yếu hơn, trừ K, Na, Ca): \\(\\text{Fe} + \\text{CuSO}_4 \\to \\text{FeSO}_4 + \\text{Cu}\\downarrow\\)'
    ],
    formulaExplain: 'Nhớ hóa trị của Fe khi phản ứng: với HCl / H₂SO₄ loãng / CuSO₄ tạo muối sắt(II); với Cl₂ tạo muối sắt(III).',
    conditions: 'Cu, Ag, Au, Pt không phản ứng với HCl và H₂SO₄ loãng. Các kim loại kiềm/kiềm thổ (K, Na, Ca) phản ứng với nước trước khi đẩy kim loại ra khỏi dung dịch muối.',
    example: {
      prompt: 'Ngâm một đinh sắt nặng 5,6 g vào dung dịch CuSO₄ dư đến khi phản ứng hoàn toàn. Tính khối lượng kim loại đồng (Cu) bám trên đinh sắt (Fe = 56, Cu = 64).',
      solution: 'Phương trình: \\(\\text{Fe} + \\text{CuSO}_4 \\to \\text{FeSO}_4 + \\text{Cu}\\downarrow\\).\nSố mol Fe: \\(n_{\\text{Fe}} = \\frac{5{,}6}{56} = 0{,}1\\ \\text{mol}\\).\nTheo tỉ lệ PTHH (1 : 1): \\(n_{\\text{Cu}} = n_{\\text{Fe}} = 0{,}1\\ \\text{mol}\\).\nKhối lượng Cu tạo thành: \\(m_{\\text{Cu}} = 0{,}1 \\times 64 = 6{,}4\\ \\text{g}\\).'
    },
    steps: [
      'Xác định vị trí kim loại trong dãy hoạt động hóa học.',
      'Viết đúng PTHH, chú ý hóa trị sản phẩm (đặc biệt với Fe).',
      'Tính số mol, áp dụng tỉ lệ phương trình và đổi sang khối lượng/thể tích.'
    ],
    commonErrors: [
      'Viết sai \\(\\text{Fe} + 2\\text{HCl} \\to \\text{FeCl}_3\\) (đúng phải là \\(\\text{FeCl}_2\\)).',
      'Cho Cu phản ứng với dung dịch HCl.'
    ],
    examTraps: ['Khi cho Na vào dung dịch CuSO₄, Na phản ứng với H₂O tạo NaOH rồi NaOH mới tác dụng với CuSO₄ tạo kết tủa xanh Cu(OH)₂ chứ không tạo Cu!'],
    selfCheck: {
      question: 'Kim loại nào dẫn điện tốt nhất trong tất cả các kim loại?',
      answer: 'Bạc (Ag), tiếp theo là đồng (Cu), vàng (Au), nhôm (Al).'
    },
    exercises: ['Hòa tan hết 2,4 g Mg trong dung dịch HCl dư. Tính thể tích khí H₂ thu được ở đkc (24,79 L/mol).'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương VI (chưa đối chiếu số trang bản in).']
  },

  khtn_9_hoa_hoc_day_hoat_dong_hoa_hoc_cua_kim_loai: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Hóa học – Chương VI: Kim loại (Bài: Dãy hoạt động hóa học)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Thuộc chính xác thứ tự dãy hoạt động hóa học từ K đến Au.',
      'Vận dụng 4 ý nghĩa của dãy để dự đoán phản ứng hóa học và phương pháp tách kim loại.'
    ],
    prerequisites: ['Tính chất hóa học của kim loại, acid, muối.'],
    definition: 'Dãy hoạt động hóa học của kim loại sắp xếp các kim loại theo chiều giảm dần mức độ hoạt động hóa học.',
    formulas: [
      '**K – Na – Ca – Mg – Al – Zn – Fe – Pb – (H) – Cu – Ag – Au**',
      'Mẹo nhớ: "Khi Nào Cần May Áo Záp Sắt Phải Hỏi Cửa Hàng Á Âu" (hoặc tương đương).'
    ],
    formulaExplain: '(1) Từ trái sang phải mức độ hoạt động giảm dần. (2) K, Na, Ca phản ứng với nước ở nhiệt độ thường. (3) Kim loại đứng trước (H) đẩy được H₂ từ acid loãng. (4) Kim loại mạnh hơn (từ Mg trở đi) đẩy kim loại yếu hơn ra khỏi dung dịch muối.',
    conditions: 'Dãy hoạt động hóa học áp dụng để xét phản ứng trong dung dịch nước ở điều kiện thường.',
    example: {
      prompt: 'Cho các kim loại Fe, Cu, Ag, Mg. Kim loại nào phản ứng được với dung dịch HCl? Kim loại nào đẩy được Fe ra khỏi dung dịch FeSO₄?',
      solution: '- Phản ứng với HCl (đứng trước H): **Mg và Fe**. (Cu, Ag đứng sau H nên không phản ứng).\n- Đẩy được Fe ra khỏi FeSO₄ (mạnh hơn Fe, không tan trong nước ở điều kiện thường): **Mg**.'
    },
    steps: [
      'Đối chiếu vị trí kim loại với mốc (H) khi xét phản ứng với HCl / H₂SO₄ loãng.',
      'So sánh vị trí hai kim loại khi xét phản ứng đẩy muối.',
      'Loại trừ K, Na, Ca khi xét phản ứng trực tiếp đẩy kim loại khỏi dung dịch muối.'
    ],
    commonErrors: [
      'Sắp xếp sai thứ tự giữa Mg, Al, Zn, Fe.',
      'Nhầm rằng Fe có thể đẩy Zn ra khỏi dung dịch ZnSO₄.'
    ],
    examTraps: ['Cặp Fe và AgNO₃: Fe khử được Ag⁺; nếu AgNO₃ dư thì Fe²⁺ tạo thành còn tiếp tục bị oxi hóa lên Fe³⁺.'],
    selfCheck: {
      question: 'Trong dãy K, Mg, Fe, Cu, kim loại nào hoạt động hóa học mạnh nhất và yếu nhất?',
      answer: 'Mạnh nhất là K, yếu nhất là Cu.'
    },
    exercises: ['Sắp xếp các kim loại sau theo chiều hoạt động tăng dần: Ag, Al, Na, Zn, Fe.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương VI (chưa đối chiếu số trang bản in).']
  },

  khtn_9_hoa_hoc_hop_kim_gang: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Hóa học – Chương VI: Kim loại (Bài: Tách kim loại và việc sử dụng hợp kim)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Nêu được thành phần chính của gang (Fe và 2%–5% khối lượng C) và tính chất cứng, giòn.',
      'Trình bày được nguyên tắc sản xuất gang trong lò cao bằng CO khử oxide sắt.'
    ],
    prerequisites: ['Tính chất của sắt (Fe), carbon (C), carbon monoxide (CO).'],
    definition: 'Gang là hợp kim của sắt (Fe) với carbon (C), trong đó hàm lượng carbon chiếm khoảng **2% đến 5%** khối lượng, ngoài ra có một lượng nhỏ Si, Mn, S, P.',
    formulas: [
      'Sản xuất CO trong lò cao: \\(\\text{C} + \\text{O}_2 \\xrightarrow{t^\\circ} \\text{CO}_2\\); \\(\\text{CO}_2 + \\text{C} \\xrightarrow{t^\\circ} 2\\text{CO}\\)',
      'Khử quặng sắt (hematite): \\(\\text{Fe}_2\\text{O}_3 + 3\\text{CO} \\xrightarrow{t^\\circ} 2\\text{Fe} + 3\\text{CO}_2\\)'
    ],
    formulaExplain: 'Than cốc đóng vai trò tạo nhiệt và tạo chất khử CO. Đá vôi (CaCO₃) dùng để tạo xỉ loại bỏ tạp chất SiO₂.',
    conditions: 'Gang cứng và giòn hơn sắt nguyên chất nên dùng để đúc bệ máy, ống nước, nồi chảo gang.',
    example: {
      prompt: 'Tính khối lượng sắt thu được khi khử hoàn toàn 160 tấn quặng hematite chứa 80% Fe₂O₃ bằng khí CO dư (Fe = 56, O = 16).',
      solution: 'Khối lượng Fe₂O₃ trong quặng: \\(m_{\\text{Fe}_2\\text{O}_3} = 160 \\times 80\\% = 128\\ \\text{tấn}\\).\nTheo PTHH \\(\\text{Fe}_2\\text{O}_3 + 3\\text{CO} \\to 2\\text{Fe} + 3\\text{CO}_2\\), khối lượng mol \\(M_{\\text{Fe}_2\\text{O}_3} = 160\\), \\(2M_{\\text{Fe}} = 112\\).\nKhối lượng Fe thu được: \\(m_{\\text{Fe}} = \\frac{128 \\times 112}{160} = 89{,}6\\ \\text{tấn}\\).'
    },
    steps: [
      'Tính khối lượng chất nguyên chất từ phần trăm tạp chất.',
      'Viết PTHH khử oxide sắt bằng CO.',
      'Tính theo tỉ lệ khối lượng (hoặc số mol) rồi nhân hiệu suất nếu đề cho.'
    ],
    commonErrors: [
      'Nhầm hàm lượng carbon của gang (2–5%) với thép (dưới 2%).',
      'Dùng cả 160 tấn quặng để tính mà quên nhân 80% nguyên chất.'
    ],
    examTraps: ['Gang có **tính giòn**, không dễ rèn/kéo sợi như thép.'],
    selfCheck: {
      question: 'Hàm lượng carbon trong gang nằm trong khoảng nào?',
      answer: 'Từ 2% đến 5% theo khối lượng.'
    },
    exercises: ['So sánh vai trò của than cốc và đá vôi trong lò cao sản xuất gang.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương VI (chưa đối chiếu số trang bản in).']
  },

  khtn_9_hoa_hoc_hop_kim_thep: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Hóa học – Chương VI: Kim loại (Bài: Tách kim loại và việc sử dụng hợp kim)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Nêu được thành phần của thép (Fe và dưới 2% C) cùng các ưu điểm vượt trội (cứng, đàn hồi, ít giòn).',
      'Giải thích được nguyên tắc luyện thép từ gang (oxi hóa bớt C và tạp chất bằng O₂).'
    ],
    prerequisites: ['Hợp kim gang (KHTN 9).'],
    definition: 'Thép là hợp kim của sắt (Fe) với carbon (C) và một số nguyên tố khác (Cr, Ni, Mn...), trong đó hàm lượng carbon **dưới 2%** (thường từ 0,01% đến 2%).',
    formulas: [
      'Nguyên tắc luyện thép từ gang: thổi khí \\(\\text{O}_2\\) vào gang nóng chảy để oxi hóa bớt C, Si, Mn, P, S thành oxide (bay ra hoặc tạo xỉ).',
      '\\(\\text{C} + \\text{O}_2 \\xrightarrow{t^\\circ} \\text{CO}_2\\uparrow\\)'
    ],
    formulaExplain: 'Thép không gỉ (inox) được tạo bằng cách thêm Cr, Ni vào thép để chống ăn mòn.',
    conditions: 'Giảm hàm lượng C từ gang (2–5%) xuống dưới 2% giúp hợp kim bớt giòn và dẻo dai hơn.',
    example: {
      prompt: 'Phân biệt sự khác nhau cơ bản giữa gang và thép về hàm lượng carbon, tính chất và ứng dụng.',
      solution: '- **Gang**: 2%–5% C; cứng nhưng **giòn**, dễ đúc → làm bệ máy, ống cống, nắp hố ga.\n- **Thép**: dưới 2% C; cứng, **dẻo dai, đàn hồi**, dễ rèn/cán/kéo → làm kết cấu xây dựng, đường ray, vỏ tàu, dụng cụ y tế (inox).'
    },
    steps: [
      'So sánh hàm lượng C (<2% là thép, 2–5% là gang).',
      'Nêu đúng nguyên tắc sản xuất: oxi hóa bớt tạp chất trong gang nóng chảy.'
    ],
    commonErrors: [
      'Nhầm thép là kim loại nguyên chất (sắt nguyên chất).',
      'Nhầm quá trình luyện thép là khử oxide sắt (đó là sản xuất gang).'
    ],
    examTraps: ['Gang → Thép là quá trình **oxi hóa** bớt carbon và tạp chất, ngược với Quặng sắt → Gang là quá trình **khử** oxide sắt!'],
    selfCheck: {
      question: 'Hợp kim sắt chứa 0,5% carbon là gang hay thép?',
      answer: 'Là thép (vì hàm lượng carbon dưới 2%).'
    },
    exercises: ['Kể tên 2 nguyên tố kim loại thường thêm vào thép để tạo thép không gỉ (inox).'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương VI (chưa đối chiếu số trang bản in).']
  },

  khtn_9_hoa_hoc_an_mon_kim_loai: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Hóa học – Chương VI: Kim loại (Bài: Kim loại và bảo vệ kim loại)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Phân tích được các yếu tố môi trường làm kim loại (đặc biệt là sắt) bị gỉ, ăn mòn.',
      'Nêu được các biện pháp thực tế chống ăn mòn kim loại (sơn, mạ, tra dầu mỡ, chế tạo hợp kim).'
    ],
    prerequisites: ['Tính chất hóa học của kim loại, không khí ẩm, muối.'],
    definition: 'Sự ăn mòn kim loại là sự phá hủy kim loại hoặc hợp kim dưới tác dụng của các chất trong môi trường (như oxygen, nước, hơi ẩm, acid, muối).',
    formulas: [
      'Điều kiện để sắt bị gỉ nhanh: tiếp xúc đồng thời với **oxygen (\\(\\text{O}_2\\))** và **nước/hơi ẩm (\\(\\text{H}_2\\text{O}\\))** (nhanh hơn nữa khi có muối NaCl).'
    ],
    formulaExplain: 'Nguyên tắc bảo vệ kim loại là ngăn cách bề mặt kim loại với môi trường (phủ lớp bảo vệ) hoặc tạo hợp kim khó bị gỉ (inox).',
    conditions: 'Sắt để trong không khí hoàn toàn khô hoặc ngâm trong dầu nhờn (không có nước/oxy) hầu như không bị gỉ.',
    example: {
      prompt: 'Tại sao tàu biển và đồ dùng bằng sắt ở vùng ven biển bị gỉ nhanh hơn ở vùng núi khô ráo?',
      solution: 'Vì không khí và nước biển có độ ẩm cao kết hợp với **muối hòa tan (NaCl)** — chất điện li thúc đẩy mạnh quá trình ăn mòn kim loại. Do đó sắt bị gỉ nhanh hơn nhiều so với môi trường khô ráo, ít muối.'
    },
    steps: [
      'Xác định tác nhân ăn mòn (không khí, độ ẩm, muối, acid).',
      'Đề xuất biện pháp phủ bề mặt (sơn, mạ Zn/Cr, bôi dầu mỡ) hoặc dùng hợp kim chống gỉ.'
    ],
    commonErrors: [
      'Cho rằng sắt ngâm trong nước đun sôi để nguội (không có O₂) vẫn gỉ nhanh như để ngoài không khí ẩm.',
      'Nhầm lẫn ăn mòn vật lí với ăn mòn hóa học/điện hóa.'
    ],
    examTraps: ['Lớp sơn bị bong tróc dù chỉ một điểm nhỏ vẫn làm sắt bắt đầu bị ăn mòn và lan rộng.'],
    selfCheck: {
      question: 'Vì sao người ta thường bôi dầu mỡ lên xích xe đạp?',
      answer: 'Để ngăn bề mặt sắt/thép tiếp xúc với không khí và hơi ẩm (nước), giúp chống gỉ và giảm ma sát.'
    },
    exercises: ['Nêu 3 biện pháp bảo vệ cổng sắt ngoài trời khỏi bị gỉ.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương VI (chưa đối chiếu số trang bản in).']
  },

  khtn_9_hoa_hoc_phi_kim_carbon: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Hóa học – Chương VI: Phi kim và sự khác nhau với kim loại',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Nêu được các dạng thù hình của carbon (kim cương, than chì, carbon vô định hình) và tính hấp phụ của than hoạt tính.',
      'Viết được PTHH thể hiện tính khử của carbon (phản ứng với O₂ và oxide kim loại).'
    ],
    prerequisites: ['Phân loại kim loại và phi kim.'],
    definition: 'Carbon (C) là phi kim quan trọng có nhiều dạng thù hình khác nhau (kim cương rất cứng, than chì mềm dẫn điện được, than hoạt tính có khả năng hấp phụ mạnh).',
    formulas: [
      'Cháy trong O₂ dư: \\(\\text{C} + \\text{O}_2 \\xrightarrow{t^\\circ} \\text{CO}_2\\)',
      'Khử oxide kim loại ở nhiệt độ cao: \\(\\text{C} + 2\\text{CuO} \\xrightarrow{t^\\circ} 2\\text{Cu} + \\text{CO}_2\\uparrow\\)'
    ],
    formulaExplain: 'Ở nhiệt độ cao, carbon thể hiện tính khử khi tác dụng với O₂ và một số oxide kim loại (như CuO, PbO).',
    conditions: 'Phản ứng khử CuO bởi C cần đun nóng ở nhiệt độ cao.',
    example: {
      prompt: 'Mô tả hiện tượng khi nung hỗn hợp bột than (C) và bột đồng(II) oxide (CuO) màu đen trong ống nghiệm, dẫn khí sinh ra vào nước vôi trong.',
      solution: '- Trong ống nghiệm, hỗn hợp rắn màu đen chuyển dần sang màu **đỏ gạch** (tạo thành kim loại Cu).\n- Khí thoát ra làm **đục nước vôi trong** (\\(\\text{Ca(OH)}_2\\)) do tạo kết tủa \\(\\text{CaCO}_3\\) trắng.\nPTHH: \\(\\text{C} + 2\\text{CuO} \\xrightarrow{t^\\circ} 2\\text{Cu} + \\text{CO}_2\\uparrow\\).'
    },
    steps: [
      'Phân biệt tính chất vật lí của kim cương (không dẫn điện) và than chì (dẫn điện).',
      'Viết đúng PTHH C + O₂ và C + CuO kèm điều kiện nhiệt độ.'
    ],
    commonErrors: [
      'Khẳng định mọi phi kim đều không dẫn điện (than chì dẫn điện được).',
      'Nhầm màu của CuO (đen) và Cu (đỏ gạch).'
    ],
    examTraps: ['Than hoạt tính dùng trong mặt nạ phòng độc và máy lọc nước là nhờ tính **hấp phụ vật lí**, không phải phản ứng hóa học.'],
    selfCheck: {
      question: 'Dạng thù hình nào của carbon có thể dẫn điện?',
      answer: 'Than chì (graphite).'
    },
    exercises: ['Tính thể tích CO₂ (đkc) sinh ra khi đốt cháy hoàn toàn 3 g carbon nguyên chất.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương VI (chưa đối chiếu số trang bản in).']
  },

  khtn_9_hoa_hoc_phi_kim_chlorine: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Hóa học – Chương VI: Phi kim (Nội dung tham khảo nâng cao/bổ trợ về Cl₂)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Nêu được tính chất vật lí của chlorine (khí màu vàng lục, mùi hắc, độc, nặng hơn không khí).',
      'Viết được PTHH của Cl₂ với kim loại, H₂, H₂O và dung dịch NaOH (tạo nước Javel).'
    ],
    prerequisites: ['Tính chất của phi kim, acid, base, muối.'],
    definition: 'Chlorine (\\(\\text{Cl}_2\\)) là một phi kim hoạt động hóa học mạnh, ở điều kiện thường là chất khí màu vàng lục, mùi hắc, rất độc và tan một phần trong nước.',
    formulas: [
      'Với kim loại: \\(2\\text{Fe} + 3\\text{Cl}_2 \\xrightarrow{t^\\circ} 2\\text{FeCl}_3\\)',
      'Với hydrogen: \\(\\text{H}_2 + \\text{Cl}_2 \\xrightarrow{\\text{ánh sáng}} 2\\text{HCl}\\)',
      'Với nước: \\(\\text{Cl}_2 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{HCl} + \\text{HClO}\\)',
      'Với NaOH (tạo nước Javel): \\(\\text{Cl}_2 + 2\\text{NaOH} \\to \\text{NaCl} + \\text{NaClO} + \\text{H}_2\\text{O}\\)'
    ],
    formulaExplain: 'HClO (và NaClO) có tính oxi hóa mạnh nên nước chlorine và nước Javel có tính tẩy màu, sát trùng.',
    conditions: 'Thí nghiệm với khí chlorine phải thực hiện trong tủ hút hoặc nơi thông thoáng vì Cl₂ rất độc.',
    example: {
      prompt: 'Tại sao khi nhúng giấy quỳ tím ẩm vào bình chứa khí chlorine, quỳ tím chuyển sang màu đỏ rồi sau đó mất màu?',
      solution: 'Vì \\(\\text{Cl}_2\\) tác dụng với nước trên giấy quỳ tạo ra acid HCl (làm quỳ tím hóa đỏ) và HClO (có tính oxi hóa mạnh nên tẩy màu giấy quỳ sau đó).'
    },
    steps: [
      'Nhớ tỉ khối của Cl₂ so với không khí (\\(71/29 \\approx 2{,}45\\), nặng hơn không khí).',
      'Nhớ phản ứng tạo nước Javel và tính tẩy màu của HClO/NaClO.'
    ],
    commonErrors: [
      'Viết sai \\(\\text{Fe} + \\text{Cl}_2 \\to \\text{FeCl}_2\\) (đúng phải là \\(\\text{FeCl}_3\\)).',
      'Cho rằng khí Cl₂ khô tự làm mất màu giấy quỳ khô (cần có hơi ẩm/nước).'
    ],
    examTraps: ['Nước Javel là hỗn hợp dung dịch **NaCl + NaClO + H₂O**, không phải chỉ có NaClO.'],
    selfCheck: {
      question: 'Chlorine được dùng để khử trùng nước sinh hoạt nhờ tạo ra chất gì khi tan trong nước?',
      answer: 'Hypochlorous acid (HClO) có tính oxi hóa và sát trùng mạnh.'
    },
    exercises: ['Cân bằng phương trình: \\(\\text{Fe} + \\text{Cl}_2 \\to \\text{FeCl}_3\\).'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương VI (nội dung bổ trợ phi kim Cl₂, chưa đối chiếu số trang bản in).']
  },

  khtn_9_hoa_hoc_phi_kim_silicon: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Hóa học – Chương VI: Phi kim (Vật liệu từ silicon và silicate)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Nêu được vai trò của silicon (chất bán dẫn, chip điện tử, pin mặt trời) và SiO₂ (cát, thủy tinh, gốm sứ, xi măng).',
      'Phân biệt tính chất của SiO₂ (oxide acid không tan trong nước) với CO₂.'
    ],
    prerequisites: ['Khái niệm oxide acid, phi kim.'],
    definition: 'Silicon (Si) là phi kim phổ biến thứ hai trong vỏ Trái Đất (sau oxygen), tồn tại chủ yếu dưới dạng hợp chất như cát trắng (\\(\\text{SiO}_2\\)). Si tinh khiết là chất bán dẫn.',
    formulas: [
      '\\(\\text{SiO}_2\\) là oxide acid **không tan trong nước**, nhưng phản ứng được với kiềm nóng chảy và dung dịch HF:',
      '\\(\\text{SiO}_2 + 2\\text{NaOH} \\xrightarrow{t^\\circ} \\text{Na}_2\\text{SiO}_3 + \\text{H}_2\\text{O}\\)'
    ],
    formulaExplain: 'Ngành công nghiệp silicate sản xuất thủy tinh, gốm sứ, xi măng đều dựa trên nguyên liệu chứa hợp chất của silicon.',
    conditions: 'Không dùng bình thủy tinh để đựng dung dịch HF vì HF ăn mòn thủy tinh.',
    example: {
      prompt: 'Tại sao không dùng chai thủy tinh để đựng dung dịch hydrofluoric acid (HF)?',
      solution: 'Vì thành phần chính của thủy tinh là \\(\\text{SiO}_2\\), có thể phản ứng hóa học với dung dịch HF (\\(\\text{SiO}_2 + 4\\text{HF} \\to \\text{SiF}_4\\uparrow + 2\\text{H}_2\\text{O}\\)) làm tan/ăn mòn thủy tinh.'
    },
    steps: [
      'Nhớ ứng dụng công nghệ cao của Si (chip, pin mặt trời).',
      'Nhớ 3 ngành công nghiệp silicate: thủy tinh, gốm sứ, xi măng.'
    ],
    commonErrors: [
      'Cho rằng mọi oxide acid đều tan được trong nước (SiO₂ là ngoại lệ không tan).',
      'Nhầm SiO₂ là oxide lưỡng tính.'
    ],
    examTraps: ['Si là **chất bán dẫn**, khác với kim loại dẫn điện tốt và hầu hết phi kim cách điện.'],
    selfCheck: {
      question: 'Nguyên tố nào là nền tảng để chế tạo vi mạch điện tử và pin năng lượng mặt trời?',
      answer: 'Silicon (Si).'
    },
    exercises: ['Kể tên 3 vật liệu phổ biến được sản xuất từ nguồn nguyên liệu chứa silicon trong đời sống.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương VI (nội dung bổ trợ phi kim Si, chưa đối chiếu số trang bản in).']
  },

  khtn_9_hoa_hoc_hop_chat_huu_co: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Hóa học – Chương VII: Giới thiệu về chất hữu cơ',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Nhận diện hợp chất hữu cơ (chứa C, trừ CO, CO₂, muối carbonate, cyanide, carbide).',
      'Phân loại hydrocarbon (chỉ chứa C, H) và dẫn xuất của hydrocarbon (chứa thêm O, N, Cl...).'
    ],
    prerequisites: ['Khái niệm hợp chất, phân tử, công thức hóa học (KHTN 7–8).'],
    definition: 'Hợp chất hữu cơ là hợp chất của **carbon** (trừ CO, CO₂, H₂CO₃, các muối carbonate như CaCO₃, Na₂CO₃...). Gồm hai nhóm lớn: **hydrocarbon** và **dẫn xuất của hydrocarbon**.',
    formulas: [
      'Hydrocarbon: chỉ gồm C và H (VD: \\(\\text{CH}_4, \\text{C}_2\\text{H}_4, \\text{C}_2\\text{H}_2\\)).',
      'Dẫn xuất hydrocarbon: ngoài C, H còn có O, N, S, Cl... (VD: \\(\\text{C}_2\\text{H}_5\\text{OH}, \\text{CH}_3\\text{COOH}\\)).'
    ],
    formulaExplain: 'Trong hợp chất hữu cơ, carbon luôn có hóa trị **IV**, hydrogen hóa trị **I**, oxygen hóa trị **II**.',
    conditions: 'Các chất vô cơ chứa C thường gặp trong câu bẫy: CO, CO₂, NaHCO₃, CaCO₃, Na₂CO₃.',
    example: {
      prompt: 'Phân loại các chất sau thành hợp chất vô cơ, hydrocarbon, dẫn xuất hydrocarbon: \\(\\text{CO}_2, \\text{CH}_4, \\text{C}_2\\text{H}_5\\text{OH}, \\text{CaCO}_3, \\text{C}_2\\text{H}_4, \\text{CH}_3\\text{COOH}\\).',
      solution: '- **Hợp chất vô cơ**: \\(\\text{CO}_2, \\text{CaCO}_3\\).\n- **Hydrocarbon**: \\(\\text{CH}_4, \\text{C}_2\\text{H}_4\\).\n- **Dẫn xuất hydrocarbon**: \\(\\text{C}_2\\text{H}_5\\text{OH}, \\text{CH}_3\\text{COOH}\\).'
    },
    steps: [
      'Kiểm tra xem chất có chứa C hay không.',
      'Loại các ngoại lệ vô cơ (CO, CO₂, muối carbonate...).',
      'Nếu chỉ có C và H → hydrocarbon; có thêm nguyên tố khác → dẫn xuất.'
    ],
    commonErrors: [
      'Xếp CO₂ hoặc CaCO₃ vào nhóm hợp chất hữu cơ.',
      'Xếp \\(\\text{C}_2\\text{H}_5\\text{OH}\\) vào nhóm hydrocarbon.'
    ],
    examTraps: ['Khi viết công thức cấu tạo hữu cơ, luôn đếm đúng 4 gạch nối (hóa trị IV) quanh mỗi nguyên tử C.'],
    selfCheck: {
      question: 'Trong các chất: C₂H₂, CO, Na₂CO₃, C₆H₁₂O₆, có bao nhiêu hợp chất hữu cơ?',
      answer: 'Có 2 chất: C₂H₂ (hydrocarbon) và C₆H₁₂O₆ (dẫn xuất).'
    },
    exercises: ['Viết công thức cấu tạo của CH₄ và C₂H₆ đảm bảo đúng hóa trị của C và H.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương VII (chưa đối chiếu số trang bản in).']
  },

  khtn_9_hoa_hoc_alkane: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Hóa học – Chương VII: Hydrocarbon và nguồn nhiên liệu (Bài: Alkane)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Nhận diện công thức chung \\(\\text{C}_n\\text{H}_{2n+2}\\) (\\(n \\ge 1\\)) và đặc điểm mạch chỉ có liên kết đơn.',
      'Viết đúng phương trình phản ứng cháy hoàn toàn của alkane.'
    ],
    prerequisites: ['Hợp chất hữu cơ và liên kết cộng hóa trị đơn.'],
    definition: 'Alkane là những hydrocarbon mạch hở, phân tử **chỉ chứa liên kết đơn** (C–C và C–H), có công thức chung là \\(\\text{C}_n\\text{H}_{2n+2}\\) (\\(n \\ge 1\\)).',
    formulas: [
      'Công thức chung: \\(\\text{C}_n\\text{H}_{2n+2}\\) (\\(n = 1, 2, 3, \\dots\\))',
      'Phản ứng cháy: \\(\\text{C}_n\\text{H}_{2n+2} + \\frac{3n+1}{2}\\text{O}_2 \\xrightarrow{t^\\circ} n\\text{CO}_2 + (n+1)\\text{H}_2\\text{O}\\)'
    ],
    formulaExplain: 'Khi đốt cháy hoàn toàn alkane, số mol \\(\\text{H}_2\\text{O}\\) luôn **lớn hơn** số mol \\(\\text{CO}_2\\), và \\(n_{\\text{alkane}} = n_{\\text{H}_2\\text{O}} - n_{\\text{CO}_2}\\).',
    conditions: 'Ở điều kiện thường, alkane từ C₁ đến C₄ (methane, ethane, propane, butane) ở thể khí.',
    example: {
      prompt: 'Đốt cháy hoàn toàn 0,1 mol một alkane X thu được 0,3 mol CO₂ và 0,4 mol H₂O. Tìm công thức phân tử của X.',
      solution: 'Số nguyên tử carbon: \\(n = \\frac{n_{\\text{CO}_2}}{n_X} = \\frac{0{,}3}{0{,}1} = 3\\).\nKiểm tra: \\(n_{\\text{H}_2\\text{O}} - n_{\\text{CO}_2} = 0{,}4 - 0{,}3 = 0{,}1 = n_X\\) (đúng công thức alkane).\nVậy công thức phân tử của X là **\\(\\text{C}_3\\text{H}_8\\)** (propane).'
    },
    steps: [
      'So sánh \\(n_{\\text{H}_2\\text{O}}\\) và \\(n_{\\text{CO}_2}\\).',
      'Tính \\(n_X = n_{\\text{H}_2\\text{O}} - n_{\\text{CO}_2}\\) và \\(n = n_{\\text{CO}_2}/n_X\\).'
    ],
    commonErrors: [
      'Nhầm công thức alkane với alkene (\\(\\text{C}_n\\text{H}_{2n}\\)).',
      'Cho rằng alkane làm mất màu dung dịch nước bromine ở điều kiện thường (alkane KHÔNG làm mất màu nước Br₂).'
    ],
    examTraps: ['Dấu hiệu nhận biết nhanh phản ứng cháy alkane: \\(n_{\\text{H}_2\\text{O}} > n_{\\text{CO}_2}\\).'],
    selfCheck: {
      question: 'Alkane có 4 nguyên tử carbon có công thức phân tử là gì?',
      answer: '\\(\\text{C}_4\\text{H}_{10}\\) (butane).'
    },
    exercises: ['Viết PTHH đốt cháy hoàn toàn ethane (\\(\\text{C}_2\\text{H}_6\\)).'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương VII (chưa đối chiếu số trang bản in).']
  },

  khtn_9_hoa_hoc_methane: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Hóa học – Chương VII: Hydrocarbon (Alkane – Methane)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Nêu được tính chất vật lí và cấu tạo tứ diện của phân tử methane (CH₄).',
      'Viết được PTHH cháy và phản ứng thế của CH₄ với Cl₂ (có ánh sáng).'
    ],
    prerequisites: ['Khái niệm alkane (KHTN 9).'],
    definition: 'Methane (\\(\\text{CH}_4\\)) là alkane đơn giản nhất, là thành phần chính của khí thiên nhiên và khí biogas. Ở điều kiện thường là khí không màu, không mùi, nhẹ hơn không khí, rất ít tan trong nước.',
    formulas: [
      'Phản ứng cháy: \\(\\text{CH}_4 + 2\\text{O}_2 \\xrightarrow{t^\\circ} \\text{CO}_2 + 2\\text{H}_2\\text{O}\\)',
      'Phản ứng thế (ánh sáng): \\(\\text{CH}_4 + \\text{Cl}_2 \\xrightarrow{\\text{ánh sáng}} \\text{CH}_3\\text{Cl} + \\text{HCl}\\)'
    ],
    formulaExplain: 'Phân tử CH₄ chỉ có 4 liên kết đơn C–H nên phản ứng đặc trưng là phản ứng thế (thay nguyên tử H bằng Cl).',
    conditions: 'Hỗn hợp khí CH₄ và O₂ theo tỉ lệ thể tích khoảng 1 : 2 (hoặc ~5%–15% CH₄ trong không khí) là hỗn hợp nổ mạnh.',
    example: {
      prompt: 'Đốt cháy hoàn toàn 4,958 L khí CH₄ ở điều kiện chuẩn (24,79 L/mol). Tính thể tích khí O₂ cần dùng và thể tích CO₂ tạo thành ở cùng điều kiện.',
      solution: 'Số mol CH₄: \\(n_{\\text{CH}_4} = \\frac{4{,}958}{24{,}79} = 0{,}2\\ \\text{mol}\\).\nPTHH: \\(\\text{CH}_4 + 2\\text{O}_2 \\xrightarrow{t^\\circ} \\text{CO}_2 + 2\\text{H}_2\\text{O}\\).\n- \\(V_{\\text{O}_2} = 2 V_{\\text{CH}_4} = 2 \\times 4{,}958 = 9{,}916\\ \\text{L}\\).\n- \\(V_{\\text{CO}_2} = V_{\\text{CH}_4} = 4{,}958\\ \\text{L}\\).'
    },
    steps: [
      'Chú ý ở cùng nhiệt độ và áp suất, tỉ lệ thể tích khí bằng đúng tỉ lệ số mol.',
      'Viết đúng điều kiện ánh sáng cho phản ứng thế với Cl₂.'
    ],
    commonErrors: [
      'Quên ghi điều kiện ánh sáng khi viết phản ứng CH₄ + Cl₂.',
      'Cho CH₄ làm mất màu dung dịch Br₂.'
    ],
    examTraps: ['Dùng dung dịch nước Br₂ có thể nhận biết và loại bỏ ethylene lẫn trong khí methane.'],
    selfCheck: {
      question: 'Phản ứng hóa học đặc trưng của methane với chlorine gọi là phản ứng gì?',
      answer: 'Phản ứng thế.'
    },
    exercises: ['Vì sao ở các mỏ than thường xảy ra nguy cơ nổ khí? Khí chính gây nổ là khí gì?'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương VII (chưa đối chiếu số trang bản in).']
  },

  khtn_9_hoa_hoc_alkene: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Hóa học – Chương VII: Hydrocarbon (Bài: Alkene)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Nhận diện công thức chung \\(\\text{C}_n\\text{H}_{2n}\\) (\\(n \\ge 2\\)) và liên kết đôi C=C trong phân tử alkene.',
      'Hiểu phản ứng cộng với nước bromine (làm mất màu) và phản ứng trùng hợp.'
    ],
    prerequisites: ['Khái niệm alkane, liên kết đôi.'],
    definition: 'Alkene là những hydrocarbon mạch hở, phân tử có **một liên kết đôi C=C**, có công thức chung là \\(\\text{C}_n\\text{H}_{2n}\\) (\\(n \\ge 2\\)).',
    formulas: [
      'Công thức chung: \\(\\text{C}_n\\text{H}_{2n}\\) (\\(n \\ge 2\\))',
      'Phản ứng cháy: \\(\\text{C}_n\\text{H}_{2n} + \\frac{3n}{2}\\text{O}_2 \\xrightarrow{t^\\circ} n\\text{CO}_2 + n\\text{H}_2\\text{O}\\)'
    ],
    formulaExplain: 'Khi đốt cháy hoàn toàn alkene, số mol \\(\\text{CO}_2\\) luôn **bằng** số mol \\(\\text{H}_2\\text{O}\\) (\\(n_{\\text{CO}_2} = n_{\\text{H}_2\\text{O}}\\)).',
    conditions: 'Không có alkene ứng với \\(n = 1\\) vì cần ít nhất 2 nguyên tử carbon để tạo liên kết đôi C=C.',
    example: {
      prompt: 'Đốt cháy hoàn toàn một hydrocarbon mạch hở X thu được 0,2 mol CO₂ và 0,2 mol H₂O. X có thể thuộc dãy nào và có phản ứng với dung dịch Br₂ không?',
      solution: 'Vì \\(n_{\\text{CO}_2} = n_{\\text{H}_2\\text{O}} = 0{,}2\\ \\text{mol}\\) và X mạch hở nên X là một **alkene** (\\(\\text{C}_n\\text{H}_{2n}\\), \\(n \\ge 2\\)). Do chứa 1 liên kết đôi C=C kém bền nên X **làm mất màu** dung dịch nước bromine.'
    },
    steps: [
      'Kiểm tra \\(n \\ge 2\\) và số H gấp đôi số C.',
      'Phân biệt alkene với alkane bằng phản ứng làm mất màu dung dịch nước bromine.'
    ],
    commonErrors: [
      'Nhầm công thức alkene có thể có \\(n = 1\\).',
      'Quên rằng cháy alkene cho \\(n_{\\text{CO}_2} = n_{\\text{H}_2\\text{O}}\\).'
    ],
    examTraps: ['Dẫn hỗn hợp CH₄ và C₂H₄ qua dung dịch Br₂ dư: C₂H₄ bị giữ lại, còn CH₄ thoát ra.'],
    selfCheck: {
      question: 'Propene (alkene có 3 nguyên tử C) có công thức phân tử là gì?',
      answer: '\\(\\text{C}_3\\text{H}_6\\).'
    },
    exercises: ['So sánh công thức chung và tính chất đặc trưng của alkane với alkene.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương VII (chưa đối chiếu số trang bản in).']
  },

  khtn_9_hoa_hoc_ethylene: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Hóa học – Chương VII: Hydrocarbon (Alkene – Ethylene)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Viết được công thức cấu tạo \\(\\text{CH}_2=\\text{CH}_2\\) và tính chất hóa học đặc trưng của ethylene.',
      'Viết đúng PTHH cộng bromine, phản ứng cháy và phản ứng trùng hợp tạo nhựa PE.'
    ],
    prerequisites: ['Khái niệm alkene (KHTN 9).'],
    definition: 'Ethylene (\\(\\text{C}_2\\text{H}_4\\)) là alkene đơn giản nhất, ở điều kiện thường là khí không màu, ít tan trong nước, nhẹ hơn không khí một chút, có vai trò kích thích quả chín nhanh.',
    formulas: [
      'Phản ứng cộng Br₂: \\(\\text{CH}_2=\\text{CH}_2 + \\text{Br}_2 \\to \\text{CH}_2\\text{Br}-\\text{CH}_2\\text{Br}\\)',
      'Phản ứng trùng hợp: \\(n\\text{CH}_2=\\text{CH}_2 \\xrightarrow{t^\\circ, p, \\text{xt}} (-\\text{CH}_2-\\text{CH}_2-)_n\\) (PE)',
      'Phản ứng cháy: \\(\\text{C}_2\\text{H}_4 + 3\\text{O}_2 \\xrightarrow{t^\\circ} 2\\text{CO}_2 + 2\\text{H}_2\\text{O}\\)'
    ],
    formulaExplain: 'Liên kết đôi C=C có 1 liên kết kém bền dễ đứt ra trong phản ứng cộng và trùng hợp.',
    conditions: 'Phản ứng cộng nước Br₂ xảy ra ngay ở nhiệt độ thường, làm mất màu da cam của dung dịch Br₂.',
    example: {
      prompt: 'Dẫn 2,479 L khí ethylene (đkc) vào dung dịch Br₂ dư. Tính khối lượng Br₂ đã phản ứng (Br = 80).',
      solution: 'Số mol ethylene: \\(n_{\\text{C}_2\\text{H}_4} = \\frac{2{,}479}{24{,}79} = 0{,}1\\ \\text{mol}\\).\nPTHH: \\(\\text{C}_2\\text{H}_4 + \\text{Br}_2 \\to \\text{C}_2\\text{H}_4\\text{Br}_2\\).\nTỉ lệ 1 : 1 \\(\\Rightarrow n_{\\text{Br}_2} = 0{,}1\\ \\text{mol}\\).\nKhối lượng Br₂: \\(m_{\\text{Br}_2} = 0{,}1 \\times 160 = 16\\ \\text{g}\\).'
    },
    steps: [
      'Tính số mol C₂H₄.',
      'Viết phương trình cộng Br₂ theo tỉ lệ 1 : 1.',
      'Tính khối lượng Br₂ (chú ý phân tử khối Br₂ = 160, không phải 80).'
    ],
    commonErrors: [
      'Nhầm phân tử khối Br₂ là 80 (80 là nguyên tử khối Br).',
      'Nhầm ethylene tham gia phản ứng thế thay vì phản ứng cộng.'
    ],
    examTraps: ['Nhựa **PE (polyethylene)** được điều chế từ phản ứng trùng hợp ethylene.'],
    selfCheck: {
      question: 'Thuốc thử đơn giản nhất để phân biệt khí CH₄ và khí C₂H₄ là gì?',
      answer: 'Dung dịch nước bromine (C₂H₄ làm mất màu da cam, CH₄ không hiện tượng).'
    },
    exercises: ['Tính khối lượng C₂H₄ bị hấp thụ khi dẫn hỗn hợp CH₄ và C₂H₄ qua bình đựng dung dịch Br₂ dư thấy khối lượng bình tăng 2,8 g.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương VII (chưa đối chiếu số trang bản in).']
  },

  khtn_9_hoa_hoc_ethyne: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Hóa học – Chương VII: Hydrocarbon (Nội dung bổ trợ Alkyne – Ethyne / Acetylene)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Nhận diện công thức cấu tạo \\(\\text{CH}\\equiv\\text{CH}\\) có 1 liên kết ba giữa 2 nguyên tử carbon.',
      'Viết đúng PTHH cộng Br₂ (tỉ lệ tối đa 1 : 2) và phản ứng cháy dùng trong đèn xì hàn cắt kim loại.'
    ],
    prerequisites: ['Khái niệm ethylene, liên kết cộng hóa trị ba.'],
    definition: 'Ethyne (còn gọi là acetylene, \\(\\text{C}_2\\text{H}_2\\)) là hydrocarbon không no có một liên kết ba C≡C, là khí không màu, ít tan trong nước, nhẹ hơn không khí.',
    formulas: [
      'Phản ứng cháy: \\(2\\text{C}_2\\text{H}_2 + 5\\text{O}_2 \\xrightarrow{t^\\circ} 4\\text{CO}_2 + 2\\text{H}_2\\text{O}\\)',
      'Cộng Br₂ tối đa: \\(\\text{CH}\\equiv\\text{CH} + 2\\text{Br}_2 \\to \\text{CHBr}_2-\\text{CHBr}_2\\)'
    ],
    formulaExplain: 'Do có 2 liên kết kém bền trong liên kết ba C≡C nên 1 mol ethyne phản ứng tối đa với **2 mol Br₂**.',
    conditions: 'Cháy trong oxygen tỏa nhiệt rất cao nên dùng trong đèn xì oxygen–acetylene để hàn, cắt kim loại.',
    example: {
      prompt: 'Tính thể tích khí O₂ cần dùng (đkc) để đốt cháy hoàn toàn 0,2 mol khí ethyne (C₂H₂).',
      solution: 'PTHH: \\(2\\text{C}_2\\text{H}_2 + 5\\text{O}_2 \\xrightarrow{t^\\circ} 4\\text{CO}_2 + 2\\text{H}_2\\text{O}\\).\nSố mol O₂: \\(n_{\\text{O}_2} = \\frac{5}{2} n_{\\text{C}_2\\text{H}_2} = 2{,}5 \\times 0{,}2 = 0{,}5\\ \\text{mol}\\).\nThể tích O₂: \\(V_{\\text{O}_2} = 0{,}5 \\times 24{,}79 = 12{,}395\\ \\text{L}\\).'
    },
    steps: [
      'Cân bằng đúng PTHH cháy (2 – 5 – 4 – 2).',
      'Nhớ tỉ lệ cộng Br₂ tối đa là 1 : 2.'
    ],
    commonErrors: [
      'Cân bằng sai số mol O₂ khi đốt C₂H₂.',
      'Cho rằng 1 mol C₂H₂ chỉ cộng tối đa 1 mol Br₂.'
    ],
    examTraps: ['Khi đốt cháy ethyne (alkyne), số mol CO₂ luôn **lớn hơn** số mol H₂O.'],
    selfCheck: {
      question: '1 mol C₂H₂ phản ứng tối đa với bao nhiêu mol Br₂ trong dung dịch?',
      answer: '2 mol Br₂.'
    },
    exercises: ['So sánh tỉ lệ \\(n_{\\text{CO}_2} : n_{\\text{H}_2\\text{O}}\\) khi đốt cháy CH₄, C₂H₄ và C₂H₂.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương VII (nội dung bổ trợ ethyne/acetylene, chưa đối chiếu số trang bản in).']
  },

  khtn_9_hoa_hoc_ethylic_alcohol: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Hóa học – Chương VIII: Ethylic alcohol và Acetic acid (Bài: Ethylic alcohol)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Hiểu công thức cấu tạo \\(\\text{CH}_3-\\text{CH}_2-\\text{OH}\\) và ý nghĩa độ cồn.',
      'Viết được PTHH của ethylic alcohol với O₂, Na và phản ứng este hóa với acetic acid.'
    ],
    prerequisites: ['Khái niệm dẫn xuất hydrocarbon (KHTN 9).'],
    definition: 'Ethylic alcohol (ethanol, \\(\\text{C}_2\\text{H}_5\\text{OH}\\)) là chất lỏng không màu, mùi đặc trưng, nhẹ hơn nước, tan vô hạn trong nước. Nhóm chức –OH quyết định tính chất hóa học đặc trưng của nó.',
    formulas: [
      'Độ cồn: \\(\\text{Độ cồn} = \\frac{V_{\\text{ethanol nguyên chất}}}{V_{\\text{dung dịch rượu}}} \\times 100^\\circ\\)',
      'Với Na: \\(2\\text{C}_2\\text{H}_5\\text{OH} + 2\\text{Na} \\to 2\\text{C}_2\\text{H}_5\\text{ONa} + \\text{H}_2\\uparrow\\)',
      'Phản ứng cháy: \\(\\text{C}_2\\text{H}_5\\text{OH} + 3\\text{O}_2 \\xrightarrow{t^\\circ} 2\\text{CO}_2 + 3\\text{H}_2\\text{O}\\)'
    ],
    formulaExplain: 'Một mL ethanol có khối lượng 0,8 g (khối lượng riêng \\(D = 0{,}8\\ \\text{g/mL}\\)).',
    conditions: 'Ethylic alcohol không làm đổi màu quỳ tím và không phản ứng với NaOH hoặc Na₂CO₃.',
    example: {
      prompt: 'Trong 500 mL rượu ethylic 40° có bao nhiêu mL và bao nhiêu gam ethylic alcohol nguyên chất (biết \\(D = 0{,}8\\ \\text{g/mL}\\))?',
      solution: '- Thể tích ethanol nguyên chất: \\(V = 500 \\times \\frac{40}{100} = 200\\ \\text{mL}\\).\n- Khối lượng ethanol nguyên chất: \\(m = V \\cdot D = 200 \\times 0{,}8 = 160\\ \\text{g}\\).'
    },
    steps: [
      'Tính thể tích ethanol nguyên chất từ độ cồn.',
      'Nhân với khối lượng riêng \\(D = 0{,}8\\ \\text{g/mL}\\) nếu đề hỏi khối lượng.'
    ],
    commonErrors: [
      'Cho rằng ethanol phản ứng được với dung dịch NaOH.',
      'Quên nhân hệ số 2 khi tính số mol H₂ từ Na + C₂H₅OH (tỉ lệ 2 rượu : 1 H₂).'
    ],
    examTraps: ['Cẩn thận khi cho Na vào **dung dịch** rượu: Na phản ứng với cả ethanol lẫn **nước** có trong dung dịch.'],
    selfCheck: {
      question: 'Trong 200 mL cồn 70° có bao nhiêu mL ethanol nguyên chất?',
      answer: '\\(200 \\times 70\\% = 140\\ \\text{mL}\\).'
    },
    exercises: ['Tính thể tích H₂ (đkc) thu được khi cho Na dư tác dụng hoàn toàn với 4,6 g C₂H₅OH nguyên chất.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương VIII (chưa đối chiếu số trang bản in).']
  },

  khtn_9_hoa_hoc_acetic_acid: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Hóa học – Chương VIII: Ethylic alcohol và Acetic acid (Bài: Acetic acid)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Nêu được công thức \\(\\text{CH}_3\\text{COOH}\\) và nhóm chức –COOH tạo tính acid yếu.',
      'Viết được PTHH của acetic acid với quỳ tím, kim loại trước H, oxide base, base, muối carbonate và phản ứng este hóa.'
    ],
    prerequisites: ['Tính chất chung của acid (KHTN 8), ethylic alcohol (KHTN 9).'],
    definition: 'Acetic acid (\\(\\text{CH}_3\\text{COOH}\\)) là chất lỏng không màu, vị chua, tan vô hạn trong nước. Giấm ăn là dung dịch acetic acid có nồng độ khoảng **2% đến 5%**.',
    formulas: [
      'Với kim loại: \\(2\\text{CH}_3\\text{COOH} + \\text{Mg} \\to (\\text{CH}_3\\text{COO})_2\\text{Mg} + \\text{H}_2\\uparrow\\)',
      'Với base: \\(\\text{CH}_3\\text{COOH} + \\text{NaOH} \\to \\text{CH}_3\\text{COONa} + \\text{H}_2\\text{O}\\)',
      'Với muối carbonate: \\(2\\text{CH}_3\\text{COOH} + \\text{Na}_2\\text{CO}_3 \\to 2\\text{CH}_3\\text{COONa} + \\text{CO}_2\\uparrow + \\text{H}_2\\text{O}\\)'
    ],
    formulaExplain: 'Do có nhóm –COOH nên acetic acid có đầy đủ tính chất hóa học của một acid (làm quỳ tím hóa đỏ).',
    conditions: 'Dùng quỳ tím hoặc Na₂CO₃ dễ dàng phân biệt acetic acid với ethylic alcohol.',
    example: {
      prompt: 'Cần bao nhiêu mL dung dịch NaOH 1 M để trung hòa hoàn toàn 15 g acetic acid (M = 60)?',
      solution: 'Số mol acetic acid: \\(n = \\frac{15}{60} = 0{,}25\\ \\text{mol}\\).\nPTHH: \\(\\text{CH}_3\\text{COOH} + \\text{NaOH} \\to \\text{CH}_3\\text{COONa} + \\text{H}_2\\text{O}\\).\nTỉ lệ 1 : 1 \\(\\Rightarrow n_{\\text{NaOH}} = 0{,}25\\ \\text{mol}\\).\nThể tích dung dịch NaOH 1 M: \\(V = \\frac{n}{C_M} = \\frac{0{,}25}{1} = 0{,}25\\ \\text{L} = 250\\ \\text{mL}\\).'
    },
    steps: [
      'Tính số mol CH₃COOH (M = 60).',
      'Viết PTHH và chú ý hóa trị I của gốc acetate (\\(\\text{CH}_3\\text{COO}-\\)).',
      'Tính theo tỉ lệ phương trình.'
    ],
    commonErrors: [
      'Quên gốc acetate có hóa trị I nên viết sai công thức muối với Mg, Ca, Zn.',
      'Nhầm giấm ăn có nồng độ 40%.'
    ],
    examTraps: ['Cả C₂H₅OH và CH₃COOH đều tác dụng với Na tạo khí H₂, nên **KHÔNG** dùng Na để phân biệt hai chất này!'],
    selfCheck: {
      question: 'Thuốc thử nào dùng để phân biệt CH₃COOH và C₂H₅OH trong 1 bước?',
      answer: 'Quỳ tím (CH₃COOH hóa đỏ) hoặc dung dịch Na₂CO₃/CaCO₃ (CH₃COOH sủi bọt khí CO₂).'
    },
    exercises: ['Tính khối lượng muối CH₃COONa tạo thành khi cho 12 g CH₃COOH phản ứng hết với NaOH.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương VIII (chưa đối chiếu số trang bản in).']
  },

  khtn_9_hoa_hoc_phan_ung_este_hoa: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Hóa học – Chương VIII: Ethylic alcohol và Acetic acid (Phản ứng ester hóa)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Viết đúng phương trình thuận nghịch tạo ethyl acetate (mùi thơm, ít tan, nổi trên mặt nước).',
      'Tính toán được khối lượng ester theo hiệu suất phản ứng.'
    ],
    prerequisites: ['Ethylic alcohol và acetic acid (KHTN 9).'],
    definition: 'Phản ứng ester hóa là phản ứng giữa carboxylic acid và alcohol tạo thành **ester** và nước, xảy ra thuận nghịch khi có xúc tác **\\(\\text{H}_2\\text{SO}_4\\) đặc** và đun nóng.',
    formulas: [
      '\\(\\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH} \\xrightleftharpoons[t^\\circ]{\\text{H}_2\\text{SO}_4\\ \\text{đặc}} \\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O}\\)'
    ],
    formulaExplain: 'Ester ethyl acetate (\\(\\text{CH}_3\\text{COOC}_2\\text{H}_5\\), M = 88) là chất lỏng không màu, mùi thơm dễ chịu, ít tan trong nước và nhẹ hơn nước nên nổi lên thành lớp phía trên.',
    conditions: 'Bắt buộc có **H₂SO₄ đặc** làm chất xúc tác và hút nước, kèm đun nóng (mũi tên thuận nghịch \\(\\rightleftharpoons\\)).',
    example: {
      prompt: 'Đun nóng 6 g acetic acid (M = 60) với 4,6 g ethanol (M = 46) có xúc tác H₂SO₄ đặc, hiệu suất phản ứng đạt 70%. Tính khối lượng ethyl acetate (M = 88) thu được.',
      solution: '- \\(n_{\\text{CH}_3\\text{COOH}} = \\frac{6}{60} = 0{,}1\\ \\text{mol}\\); \\(n_{\\text{C}_2\\text{H}_5\\text{OH}} = \\frac{4{,}6}{46} = 0{,}1\\ \\text{mol}\\).\n- Phản ứng tỉ lệ 1 : 1 → lí thuyết thu được \\(0{,}1\\ \\text{mol}\\) ester.\n- Thực tế (hiệu suất 70%): \\(n_{\\text{ester}} = 0{,}1 \\times 70\\% = 0{,}07\\ \\text{mol}\\).\n- Khối lượng ester: \\(m = 0{,}07 \\times 88 = 6{,}16\\ \\text{g}\\).'
    },
    steps: [
      'Tìm số mol 2 chất đầu, so sánh xem chất nào dư.',
      'Tính số mol ester lí thuyết theo chất phản ứng hết.',
      'Nhân hiệu suất (tính sản phẩm → nhân H%/100) và đổi ra khối lượng.'
    ],
    commonErrors: [
      'Viết mũi tên một chiều thay vì mũi tên thuận nghịch.',
      'Nhầm vai trò H₂SO₄ đặc (xúc tác và hút nước để chuyển dịch cân bằng).'
    ],
    examTraps: ['Nếu hai chất đầu không cùng số mol, phải tính sản phẩm theo chất có **số mol nhỏ hơn** (chất hết).'],
    selfCheck: {
      question: 'Tại sao sau phản ứng tạo ethyl acetate, người ta thường tách ester bằng cách cho vào dung dịch NaCl bão hòa?',
      answer: 'Để làm giảm độ tan của ester và giúp lớp ester nổi rõ hơn lên trên để dễ chiết tách.'
    },
    exercises: ['Tính hiệu suất phản ứng khi cho 12 g CH₃COOH phản ứng với C₂H₅OH dư thu được 13,2 g ethyl acetate.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương VIII (chưa đối chiếu số trang bản in).']
  },

  khtn_9_hoa_hoc_lipid: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Hóa học – Chương IX: Lipid. Carbohydrate. Protein. Polymer',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Nêu được khái niệm chất béo (triester của glycerol và các acid béo) và tính chất vật lí (không tan trong nước, nhẹ hơn nước).',
      'Viết được phương trình phản ứng xà phòng hóa (thủy phân chất béo trong dung dịch kiềm).'
    ],
    prerequisites: ['Khái niệm ester và phản ứng thủy phân (KHTN 9).'],
    definition: 'Lipid là các hợp chất hữu cơ có trong tế bào sống, không tan trong nước nhưng tan trong dung môi hữu cơ (xăng, benzene...). **Chất béo** (dầu thực vật, mỡ động vật) là triester của **glycerol** với các **acid béo**.',
    formulas: [
      'Phản ứng xà phòng hóa: \\((\\text{RCOO})_3\\text{C}_3\\text{H}_5 + 3\\text{NaOH} \\xrightarrow{t^\\circ} 3\\text{RCOONa} + \\text{C}_3\\text{H}_5(\\text{OH})_3\\)'
    ],
    formulaExplain: 'Muối sodium (\\(\\text{RCOONa}\\)) hoặc potassium của acid béo là thành phần chính của **xà phòng**. \\(\\text{C}_3\\text{H}_5(\\text{OH})_3\\) là glycerol.',
    conditions: 'Dầu thực vật có nhiều gốc acid béo không no nên ở thể lỏng; mỡ động vật nhiều gốc acid béo no nên ở thể rắn.',
    example: {
      prompt: 'Thủy phân hoàn toàn 1 mol chất béo trong dung dịch NaOH nóng. Thu được bao nhiêu mol muối của acid béo và bao nhiêu mol glycerol?',
      solution: 'Theo PTHH: \\((\\text{RCOO})_3\\text{C}_3\\text{H}_5 + 3\\text{NaOH} \\xrightarrow{t^\\circ} 3\\text{RCOONa} + \\text{C}_3\\text{H}_5(\\text{OH})_3\\).\nTỉ lệ 1 chất béo : 3 NaOH : 3 muối : 1 glycerol.\nVậy thu được **3 mol muối** acid béo và **1 mol glycerol**.'
    },
    steps: [
      'Nhớ tỉ lệ chuẩn 1 chất béo + 3 NaOH → 3 muối + 1 glycerol.',
      'Dùng bảo toàn khối lượng: \\(m_{\\text{chất béo}} + m_{\\text{NaOH}} = m_{\\text{muối}} + m_{\\text{glycerol}}\\).'
    ],
    commonErrors: [
      'Nhầm chất béo tan được trong nước.',
      'Quên hệ số 3 ở NaOH và muối khi làm bài bảo toàn khối lượng.'
    ],
    examTraps: ['Dầu ăn (chất béo) và dầu mỏ (hydrocarbon) có bản chất hóa học hoàn toàn khác nhau!'],
    selfCheck: {
      question: 'Sản phẩm phụ có ích thu được cùng với xà phòng trong phản ứng xà phòng hóa chất béo là chất gì?',
      answer: 'Glycerol (\\(\\text{C}_3\\text{H}_5(\\text{OH})_3\\)).'
    },
    exercises: ['Tính khối lượng glycerol thu được khi xà phòng hóa hoàn toàn 0,2 mol chất béo (M = 92 g/mol cho glycerol).'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương IX (chưa đối chiếu số trang bản in).']
  },

  khtn_9_hoa_hoc_carbohydrate: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Hóa học – Chương IX: Carbohydrate (Tổng quan)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Nêu được công thức chung dạng \\(\\text{C}_n(\\text{H}_2\\text{O})_m\\) và vai trò cung cấp năng lượng chính cho cơ thể.',
      'Phân loại 4 carbohydrate tiêu biểu học trong lớp 9: glucose, saccharose, tinh bột, cellulose.'
    ],
    prerequisites: ['Khái niệm hợp chất hữu cơ chứa C, H, O.'],
    definition: 'Carbohydrate là nhóm hợp chất hữu cơ tạp chức phổ biến trong tự nhiên (đường, tinh bột, chất xơ), thường có công thức chung \\(\\text{C}_n(\\text{H}_2\\text{O})_m\\).',
    formulas: [
      'Glucose: \\(\\text{C}_6\\text{H}_{12}\\text{O}_6\\) (M = 180)',
      'Saccharose: \\(\\text{C}_{12}\\text{H}_{22}\\text{O}_{11}\\) (M = 342)',
      'Tinh bột & Cellulose: \\((\\text{C}_6\\text{H}_{10}\\text{O}_5)_n\\) (M mắt xích = 162)'
    ],
    formulaExplain: 'Glucose là đường đơn; saccharose là đường đôi; tinh bột và cellulose là polymer tự nhiên.',
    conditions: 'Phân biệt được tính tan trong nước: glucose và saccharose tan tốt; tinh bột không tan nước lạnh (trương trong nước nóng); cellulose không tan cả nước lạnh và nóng.',
    example: {
      prompt: 'Sắp xếp 4 chất sau theo độ phức tạp cấu tạo tăng dần: tinh bột, glucose, saccharose, cellulose.',
      solution: 'Đường đơn → đường đôi → polysaccharide (polymer tự nhiên):\n**Glucose** (\\(\\text{C}_6\\text{H}_{12}\\text{O}_6\\)) < **Saccharose** (\\(\\text{C}_{12}\\text{H}_{22}\\text{O}_{11}\\)) < **Tinh bột / Cellulose** (\\((\\text{C}_6\\text{H}_{10}\\text{O}_5)_n\\)).'
    },
    steps: [
      'Nhớ công thức phân tử và khối lượng mol của cả 4 chất.',
      'Dùng dung dịch iodine (nhận tinh bột) và thuốc thử tráng bạc (nhận glucose) để phân biệt.'
    ],
    commonErrors: [
      'Cho rằng tinh bột và cellulose là đồng phân của nhau (sai vì hệ số \\(n\\) khác nhau rất lớn).',
      'Nhầm saccharose có phản ứng tráng bạc trực tiếp.'
    ],
    examTraps: ['Cơ thể người có enzyme tiêu hóa tinh bột nhưng **không có** enzyme tiêu hóa cellulose (chất xơ giúp hỗ trợ tiêu hóa).'],
    selfCheck: {
      question: 'Trong 4 chất glucose, saccharose, tinh bột, cellulose, chất nào có phân tử khối nhỏ nhất?',
      answer: 'Glucose (M = 180).'
    },
    exercises: ['Nêu thuốc thử dùng để nhận biết tinh bột và glucose.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương IX (chưa đối chiếu số trang bản in).']
  },

  khtn_9_hoa_hoc_glucose: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Hóa học – Chương IX: Carbohydrate (Bài: Glucose và saccharose)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Nêu được tính chất vật lí (rắn trắng, ngọt, tan tốt trong nước) và vai trò sinh học của glucose.',
      'Viết được PTHH tráng bạc và phản ứng lên men rượu của glucose.'
    ],
    prerequisites: ['Khái niệm carbohydrate và ethylic alcohol.'],
    definition: 'Glucose (\\(\\text{C}_6\\text{H}_{12}\\text{O}_6\\), M = 180) là chất rắn kết tinh không màu, vị ngọt, dễ tan trong nước, có nhiều trong quả nho chín và trong máu người.',
    formulas: [
      'Phản ứng tráng bạc: \\(\\text{C}_6\\text{H}_{12}\\text{O}_6 + \\text{Ag}_2\\text{O} \\xrightarrow{\\text{NH}_3, t^\\circ} \\text{C}_6\\text{H}_{12}\\text{O}_7 + 2\\text{Ag}\\downarrow\\)',
      'Phản ứng lên men: \\(\\text{C}_6\\text{H}_{12}\\text{O}_6 \\xrightarrow{\\text{men rượu}} 2\\text{C}_2\\text{H}_5\\text{OH} + 2\\text{CO}_2\\uparrow\\)'
    ],
    formulaExplain: '1 mol glucose tham gia phản ứng tráng bạc tạo ra **2 mol Ag**; khi lên men tạo ra **2 mol C₂H₅OH** và **2 mol CO₂**.',
    conditions: 'Phản ứng tráng bạc dùng để nhận biết glucose và sản xuất gương soi, ruột phích.',
    example: {
      prompt: 'Thực hiện phản ứng tráng bạc hoàn toàn 18 g glucose (M = 180). Tính khối lượng bạc (Ag = 108) kết tủa bám trên thành ống nghiệm.',
      solution: 'Số mol glucose: \\(n = \\frac{18}{180} = 0{,}1\\ \\text{mol}\\).\nTheo tỉ lệ tráng bạc (1 glucose : 2 Ag): \\(n_{\\text{Ag}} = 2 \\times 0{,}1 = 0{,}2\\ \\text{mol}\\).\nKhối lượng Ag: \\(m_{\\text{Ag}} = 0{,}2 \\times 108 = 21{,}6\\ \\text{g}\\).'
    },
    steps: [
      'Tính số mol glucose (M = 180).',
      'Nhân 2 để ra số mol Ag (tráng bạc) hoặc số mol ethanol/CO₂ (lên men).'
    ],
    commonErrors: [
      'Dùng tỉ lệ 1 : 1 thay vì 1 : 2 khi tính khối lượng Ag.',
      'Quên ghi điều kiện men rượu (enzyme) ở phản ứng lên men.'
    ],
    examTraps: ['Nhớ số mol Ag = **2 × n(glucose)**!'],
    selfCheck: {
      question: 'Lên men 0,5 mol glucose (hiệu suất 100%) thu được bao nhiêu mol CO₂?',
      answer: '\\(2 \\times 0{,}5 = 1\\ \\text{mol}\\ \\text{CO}_2\\).'
    },
    exercises: ['Tính khối lượng glucose cần dùng để lên men thu được 9,2 g ethylic alcohol (hiệu suất 100%).'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương IX (chưa đối chiếu số trang bản in).']
  },

  khtn_9_hoa_hoc_saccharose: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Hóa học – Chương IX: Carbohydrate (Bài: Glucose và saccharose)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Nêu được nguồn gốc (mía, củ cải đường, hoa thốt nốt) và tính chất vật lí của saccharose.',
      'Viết đúng PTHH thủy phân saccharose tạo glucose và fructose.'
    ],
    prerequisites: ['Glucose (KHTN 9).'],
    definition: 'Saccharose (đường mía, \\(\\text{C}_{12}\\text{H}_{22}\\text{O}_{11}\\), M = 342) là chất rắn kết tinh không màu, vị ngọt đậm hơn glucose, tan nhiều trong nước.',
    formulas: [
      'Phản ứng thủy phân: \\(\\text{C}_{12}\\text{H}_{22}\\text{O}_{11} + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+, t^\\circ} \\text{C}_6\\text{H}_{12}\\text{O}_6\\text{ (glucose)} + \\text{C}_6\\text{H}_{12}\\text{O}_6\\text{ (fructose)}\\)'
    ],
    formulaExplain: 'Bản thân saccharose **không** có phản ứng tráng bạc. Chỉ sau khi thủy phân thành glucose và fructose thì dung dịch mới tham gia phản ứng tráng bạc.',
    conditions: 'Thủy phân cần xúc tác acid (hoặc enzyme) và đun nóng.',
    example: {
      prompt: 'Làm thế nào để phân biệt hai dung dịch mất nhãn chứa glucose và saccharose?',
      solution: 'Dùng **thuốc thử tráng bạc** (\\(\\text{AgNO}_3\\) trong dung dịch \\(\\text{NH}_3\\), đun nóng). Ống nghiệm nào xuất hiện lớp bạc sáng bám vào thành ống là **glucose**; ống nghiệm không có hiện tượng là **saccharose**.'
    },
    steps: [
      'Nhớ rõ: saccharose KHÔNG tráng bạc.',
      'Thủy phân 1 mol saccharose tạo 1 mol glucose + 1 mol fructose (nếu đem tráng bạc hỗn hợp sau thủy phân tạo 4 mol Ag).'
    ],
    commonErrors: [
      'Cho rằng saccharose tham gia phản ứng tráng bạc trực tiếp.',
      'Viết nhầm sản phẩm thủy phân saccharose là 2 mol glucose.'
    ],
    examTraps: ['1 mol saccharose sau khi thủy phân hoàn toàn cho hỗn hợp phản ứng tráng bạc tạo **4 mol Ag** (vì cả glucose và fructose đều tráng bạc).'],
    selfCheck: {
      question: 'Thủy phân hoàn toàn saccharose trong môi trường acid tạo ra hai chất nào?',
      answer: 'Glucose và fructose (cùng công thức phân tử \\(\\text{C}_6\\text{H}_{12}\\text{O}_6\\)).'
    },
    exercises: ['Tính khối lượng glucose tạo ra khi thủy phân hoàn toàn 34,2 g saccharose (M = 342).'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương IX (chưa đối chiếu số trang bản in).']
  },

  khtn_9_hoa_hoc_tinh_bot: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Hóa học – Chương IX: Carbohydrate (Bài: Tinh bột và cellulose)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Nêu được phản ứng màu đặc trưng của tinh bột với dung dịch iodine (xanh tím).',
      'Viết được PTHH thủy phân tinh bột thành glucose.'
    ],
    prerequisites: ['Glucose, khái niệm polymer tự nhiên.'],
    definition: 'Tinh bột \\((\\text{C}_6\\text{H}_{10}\\text{O}_5)_n\\) là chất rắn màu trắng, không tan trong nước lạnh, trong nước nóng tạo hồ tinh bột. Có nhiều trong gạo, ngô, khoai, sắn.',
    formulas: [
      'Thủy phân: \\((\\text{C}_6\\text{H}_{10}\\text{O}_5)_n + n\\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+\\text{ hoặc enzyme}, t^\\circ} n\\text{C}_6\\text{H}_{12}\\text{O}_6\\)',
      'Phản ứng màu đặc trưng: **Tinh bột + dung dịch iodine (\\(\\text{I}_2\\)) → màu xanh tím**.'
    ],
    formulaExplain: 'Khối lượng mol một mắt xích \\(-\\text{C}_6\\text{H}_{10}\\text{O}_5-\\) là **162**. Khi đun nóng màu xanh tím biến mất, để nguội lại xuất hiện.',
    conditions: 'Phản ứng màu với iodine dùng để nhận biết tinh bột.',
    example: {
      prompt: 'Nhỏ vài giọt dung dịch iodine vào mặt cắt củ khoai tây sống và vào ống nghiệm chứa dung dịch glucose. Nêu hiện tượng quan sát được.',
      solution: '- Mặt cắt củ khoai tây xuất hiện màu **xanh tím** đặc trưng vì khoai tây chứa nhiều tinh bột.\n- Ống nghiệm chứa dung dịch glucose **không có hiện tượng** đổi sang xanh tím.'
    },
    steps: [
      'Dùng dung dịch iodine để nhận biết tinh bột.',
      'Khi tính toán thủy phân tinh bột, tính theo mắt xích M = 162 → glucose M = 180.'
    ],
    commonErrors: [
      'Dùng M = 180 cho mắt xích tinh bột (phải là **162**).',
      'Nhầm cellulose cũng cho màu xanh tím với iodine.'
    ],
    examTraps: ['Cẩn thận bài tập: tinh bột → glucose → ethanol: \\(162 \\text{ g tinh bột} \\to 180 \\text{ g glucose} \\to 92 \\text{ g ethanol}\\).'],
    selfCheck: {
      question: 'Thuốc thử nào dùng để nhận biết tinh bột trong gạo, khoai, sắn?',
      answer: 'Dung dịch iodine (tạo màu xanh tím).'
    },
    exercises: ['Thủy phân hoàn toàn 162 g tinh bột thu được bao nhiêu gam glucose (hiệu suất 100%)?'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương IX (chưa đối chiếu số trang bản in).']
  },

  khtn_9_hoa_hoc_cellulose: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Hóa học – Chương IX: Carbohydrate (Bài: Tinh bột và cellulose)',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Nêu được nguồn gốc (bông, gỗ, tre, nứa) và tính chất vật lí của cellulose (dạng sợi, không tan trong nước).',
      'Viết được PTHH thủy phân cellulose thành glucose và so sánh với tinh bột.'
    ],
    prerequisites: ['Tinh bột và glucose (KHTN 9).'],
    definition: 'Cellulose \\((\\text{C}_6\\text{H}_{10}\\text{O}_5)_n\\) là polymer tự nhiên dạng sợi, màu trắng, **không tan trong cả nước lạnh lẫn nước nóng**, là thành phần chính của vách tế bào thực vật (bông chứa ~95–98% cellulose).',
    formulas: [
      'Thủy phân: \\((\\text{C}_6\\text{H}_{10}\\text{O}_5)_n + n\\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+, t^\\circ} n\\text{C}_6\\text{H}_{12}\\text{O}_6\\)'
    ],
    formulaExplain: 'Cellulose có hệ số \\(n\\) lớn hơn tinh bột nhiều và cấu trúc mạch thẳng tạo độ bền cơ học cao (dùng làm giấy, sợi vải, vật liệu xây dựng).',
    conditions: 'Cellulose không làm đổi màu dung dịch iodine.',
    example: {
      prompt: 'So sánh 3 điểm khác nhau cơ bản giữa tinh bột và cellulose.',
      solution: '1. **Trạng thái**: tinh bột dạng bột vô định hình; cellulose dạng sợi.\n2. **Độ tan**: tinh bột tạo hồ tinh bột trong nước nóng; cellulose không tan cả trong nước nóng.\n3. **Phản ứng màu**: tinh bột tạo màu xanh tím với iodine; cellulose không có phản ứng này.'
    },
    steps: [
      'Nhớ cellulose không tan trong nước nóng và không phản ứng với iodine.',
      'Biết ứng dụng chính: sản xuất giấy, tơ sợi nhân tạo, đồ gỗ, vật liệu xây dựng.'
    ],
    commonErrors: [
      'Cho rằng tinh bột và cellulose giống hệt nhau vì cùng công thức \\((\\text{C}_6\\text{H}_{10}\\text{O}_5)_n\\).',
      'Nghĩ cơ thể người tiêu hóa được cellulose thành glucose.'
    ],
    examTraps: ['Cơ thể người không tiêu hóa được cellulose nhưng nó là chất xơ cần thiết cho nhu động ruột.'],
    selfCheck: {
      question: 'Bông nõn, gỗ và giấy viết chứa thành phần hóa học chính là chất gì?',
      answer: 'Cellulose.'
    },
    exercises: ['Kể tên 3 ứng dụng phổ biến của cellulose trong đời sống.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương IX (chưa đối chiếu số trang bản in).']
  },

  khtn_9_hoa_hoc_protein: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Hóa học – Chương IX: Protein',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Nêu được thành phần nguyên tố của protein (C, H, O, N, đôi khi có S, P) và cấu tạo từ các amino acid.',
      'Hiểu 3 tính chất đặc trưng: thủy phân, đông tụ (bởi nhiệt/acid/base) và mùi khét khi đốt cháy.'
    ],
    prerequisites: ['Khái niệm polymer tự nhiên, carbohydrate.'],
    definition: 'Protein là những hợp chất hữu cơ có phân tử khối rất lớn, cấu tạo từ nhiều đơn vị **amino acid** liên kết với nhau. Ngoài C, H, O, protein luôn chứa nguyên tố **N (nitrogen)**.',
    formulas: [
      'Thủy phân hoàn toàn: \\(\\text{Protein} + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+\\text{ hoặc enzyme}} \\text{Các amino acid}\\)'
    ],
    formulaExplain: 'Hiện tượng lòng trắng trứng chín khi luộc hoặc sữa vón cục khi vắt chanh là sự **đông tụ protein**.',
    conditions: 'Khi đốt cháy protein (tóc, len, lông vũ, móng sừng) có **mùi khét** đặc trưng giống mùi tóc cháy.',
    example: {
      prompt: 'Làm thế nào để phân biệt bằng cách đơn giản hai mảnh vải: một làm từ lụa tơ tằm (protein) và một làm từ sợi bông (cellulose)?',
      solution: 'Đốt một mẫu nhỏ của mỗi mảnh vải:\n- Mảnh nào cháy có **mùi khét** như tóc cháy là **lụa tơ tằm** (chứa protein).\n- Mảnh nào cháy không có mùi khét (mùi giấy cháy) là **sợi bông** (chứa cellulose).'
    },
    steps: [
      'Nhớ nguyên tố đặc trưng trong protein là N.',
      'Nhớ 3 dấu hiệu nhận biết: thủy phân ra amino acid, đông tụ khi gặp nhiệt/acid, đốt có mùi khét.'
    ],
    commonErrors: [
      'Cho rằng thủy phân protein tạo ra glucose.',
      'Quên nguyên tố nitrogen (N) trong thành phần protein.'
    ],
    examTraps: ['Nhiệt độ cao và acid làm biến tính/đông tụ protein — ứng dụng giải thích vì sao luộc trứng, làm đậu phụ (nước chua).'],
    selfCheck: {
      question: 'Đơn vị cấu tạo nên đại phân tử protein là gì?',
      answer: 'Các amino acid.'
    },
    exercises: ['Giải thích hiện tượng sữa bị vón cục khi nhỏ thêm nước cốt chanh.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương IX (chưa đối chiếu số trang bản in).']
  },

  khtn_9_hoa_hoc_polymer: {
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    textbookName: 'Khoa học tự nhiên 9 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Phần Hóa học – Chương IX: Polymer',
    verificationStatus: 'VERIFIED',
    verifiedAt: '2026-12-20',
    qualityScore: 95,
    objectives: [
      'Phân biệt polymer tự nhiên (tinh bột, cellulose, protein, cao su thiên nhiên) với polymer tổng hợp (PE, PP, PVC...).',
      'Hiểu ý nghĩa của mắt xích, monomer và vấn đề ô nhiễm rác thải nhựa.'
    ],
    prerequisites: ['Ethylene, tinh bột, cellulose, protein (KHTN 9).'],
    definition: 'Polymer là những chất có phân tử khối rất lớn, cấu tạo từ rất nhiều nhóm nguyên tử nhỏ lặp đi lặp lại gọi là **mắt xích** (tạo ra từ các phân tử nhỏ gọi là **monomer**).',
    formulas: [
      'Polymer hóa ethylene tạo PE: \\(n\\text{CH}_2=\\text{CH}_2 \\xrightarrow{t^\\circ, p, \\text{xt}} (-\\text{CH}_2-\\text{CH}_2-)_n\\)',
      'Ví dụ polymer tổng hợp: PE (túi nylon), PP (ống hút, hộp nhựa), PVC (ống nước nhựa).'
    ],
    formulaExplain: 'Phần lớn polymer ở thể rắn, không tan trong nước, không bay hơi và rất bền vững trong môi trường tự nhiên (gây khó phân hủy sinh học).',
    conditions: 'Giảm rác thải nhựa theo nguyên tắc 3R: Giảm sử dụng (Reduce), Tái sử dụng (Reuse), Tái chế (Recycle).',
    example: {
      prompt: 'Phân loại các polymer sau thành polymer thiên nhiên và polymer tổng hợp: tinh bột, nhựa PE, protein, nhựa PVC, cellulose, tơ tằm.',
      solution: '- **Polymer thiên nhiên**: tinh bột, protein, cellulose, tơ tằm.\n- **Polymer tổng hợp**: nhựa PE (polyethylene), nhựa PVC (polyvinyl chloride).'
    },
    steps: [
      'Xác định nguồn gốc (có sẵn trong tự nhiên hay do con người tổng hợp từ hóa chất).',
      'Nhớ rõ ý nghĩa môi trường: nhựa khó phân hủy nên cần hạn chế nhựa dùng một lần.'
    ],
    commonErrors: [
      'Nhầm glucose hoặc đường mía (saccharose) là polymer (chúng có phân tử khối nhỏ).',
      'Nhầm nhựa PE là polymer thiên nhiên.'
    ],
    examTraps: ['Glucose (M = 180) và Saccharose (M = 342) **KHÔNG PHẢI** polymer; chỉ có tinh bột và cellulose mới là polymer.'],
    selfCheck: {
      question: 'Trong các chất: glucose, tinh bột, ethylene, PVC, những chất nào là polymer?',
      answer: 'Tinh bột và PVC.'
    },
    exercises: ['Đề xuất 3 việc làm thiết thực để giảm thiểu rác thải nhựa tại trường học.'],
    references: ['Khoa học tự nhiên 9 – Kết nối tri thức với cuộc sống (GDPT 2018, NXB Giáo dục Việt Nam), Chương IX (chưa đối chiếu số trang bản in).']
  }
});
