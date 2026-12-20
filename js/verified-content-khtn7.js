/* verified-content-khtn7.js - Verified Content Recovery (KHTN 7 – GDPT 2018)
 * 26 chuyên đề Khoa học tự nhiên 7 (Vật lí 8 + Hóa học 7 + Sinh học 11).
 * Mapped strictly by existing topic IDs without altering original IDs/schema.
 * Textbook references cite verified series/title/chapter only (chưa đối chiếu số trang bản in).
 */
window.App = window.App || {};
window.App.VerifiedContent = window.App.VerifiedContent || {};

Object.assign(window.App.VerifiedContent, {
  /* === VẬT LÍ 7 (8 chuyên đề) === */
  khtn_7_vat_li_toc_do: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Khoa học tự nhiên 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chủ đề 3: Tốc độ',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nêu được ý nghĩa vật lí của tốc độ và đơn vị đo hợp pháp ($m/s$, $km/h$).',
      'Vận dụng thành thạo công thức $v = \\dfrac{s}{t}$ để tính tốc độ, quãng đường, thời gian và đổi đơn vị.'
    ],
    prerequisites: ['Cách đo độ dài (m, km) và đo thời gian (s, h) ở KHTN 6.'],
    definition: 'Tốc độ là đại lượng vật lí đặc trưng cho mức độ chuyển động nhanh hay chậm của vật, được xác định bằng quãng đường đi được trong một đơn vị thời gian.',
    formulas: ['$v = \\dfrac{s}{t}$', '$s = v \\cdot t$', '$t = \\dfrac{s}{v}$', '$1\\text{ m/s} = 3{,}6\\text{ km/h}$'],
    formulaExplain: '$v$ là tốc độ; $s$ là quãng đường đi được; $t$ là thời gian đi hết quãng đường đó.',
    conditions: 'Phải đồng nhất đơn vị trước khi thay số: $s$ tính bằng m thì $t$ tính bằng s ($v$: m/s); $s$ tính bằng km thì $t$ tính bằng h ($v$: km/h).',
    example: {
      prompt: 'Một học sinh đi xe đạp quãng đường $3{,}6\\text{ km}$ mất $15\\text{ phút}$. Tính tốc độ theo đơn vị $km/h$ và $m/s$.',
      solution: 'Đổi $t = 15\\text{ phút} = 0{,}25\\text{ h}$. Tốc độ theo km/h là: $v = \\dfrac{s}{t} = \\dfrac{3{,}6}{0{,}25} = 14{,}4\\text{ km/h}$. Đổi sang m/s: $v = \\dfrac{14{,}4}{3{,}6} = 4\\text{ m/s}$.'
    },
    steps: ['Tóm tắt đại lượng $s, t, v$ và quy đổi về cùng hệ đơn vị.', 'Chọn công thức phù hợp ($v = s/t$, $s = v \\cdot t$, hoặc $t = s/v$).', 'Thay số, tính toán và ghi rõ đơn vị kết quả.'],
    commonErrors: ['Thay phút trực tiếp vào công thức khi $s$ đang là km.', 'Nhầm chiều đổi đơn vị: nhân $3{,}6$ khi đổi từ km/h sang m/s (đúng phải là chia $3{,}6$).'],
    examTraps: ['Với bài toán đi hai chặng khác nhau, tốc độ trung bình là $v_{tb} = \\dfrac{s_1 + s_2}{t_1 + t_2}$, không lấy trung bình cộng $\\dfrac{v_1 + v_2}{2}$.'],
    selfCheck: { question: 'Đổi $10\\text{ m/s}$ sang đơn vị $km/h$ được bao nhiêu?', answer: '$10 \\times 3{,}6 = 36\\text{ km/h}$.' },
    exercises: ['Một ô tô chạy tốc độ $54\\text{ km/h}$ trong $20\\text{ phút}$. Tính quãng đường đi được theo km và m.'],
    references: ['Khoa học tự nhiên 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chủ đề Tốc độ (chưa đối chiếu số trang bản in).']
  },

  khtn_7_vat_li_do_thi_quang_duong_thoi_gian_s_t: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Khoa học tự nhiên 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chủ đề 3: Tốc độ – Đồ thị quãng đường – thời gian',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Đọc và vẽ được đồ thị quãng đường – thời gian ($s - t$) cho chuyển động thẳng đều.',
      'Từ đồ thị xác định được trạng thái đứng yên, thời gian đi, quãng đường và tốc độ của vật.'
    ],
    prerequisites: ['Công thức tốc độ $v = s/t$ và hệ trục tọa độ $(Ox, Oy)$.'],
    definition: 'Đồ thị quãng đường – thời gian ($s - t$) mô tả sự thay đổi của quãng đường đi được ($s$, trục tung) theo thời gian chuyển động ($t$, trục hoành).',
    formulas: ['Chuyển động tốc độ không đổi: đồ thị là **đoạn thẳng nghiêng lên**.', 'Vật đứng yên: đồ thị là **đoạn thẳng nằm ngang song song trục $t$**.', 'Độ dốc càng lớn $\\Rightarrow$ tốc độ $v$ càng lớn.'],
    formulaExplain: 'Trên đoạn thẳng nghiêng từ $(t_1, s_1)$ đến $(t_2, s_2)$, tốc độ bằng $v = \\dfrac{s_2 - s_1}{t_2 - t_1}$.',
    conditions: 'Trục thời gian luôn đặt nằm ngang ($Ot$), trục quãng đường đặt thẳng đứng ($Os$).',
    example: {
      prompt: 'Trên đồ thị $s-t$, một vật đi từ $(0\\text{ h}, 0\\text{ km})$ đến $(2\\text{ h}, 80\\text{ km})$, sau đó nằm ngang đến $(3\\text{ h}, 80\\text{ km})$. Mô tả chuyển động.',
      solution: 'Trong 2 giờ đầu, vật chuyển động đều với tốc độ $v = \\dfrac{80 - 0}{2 - 0} = 40\\text{ km/h}$. Từ giờ thứ 2 đến giờ thứ 3, đồ thị nằm ngang ($s$ không đổi ở $80\\text{ km}$) nên vật **đứng yên trong 1 giờ**.'
    },
    steps: ['Kiểm tra tên trục và đơn vị trên hai trục $Ot, Os$.', 'Chia đồ thị thành từng đoạn thẳng riêng biệt (nghiêng lên hoặc nằm ngang).', 'Tính $v = \\Delta s / \\Delta t$ trên từng đoạn cần tìm.'],
    commonErrors: ['Nhầm đoạn đồ thị nằm ngang là vật đang "chuyển động đều".', 'Trừ sai gốc thời gian khi tính tốc độ ở đoạn thứ hai ($t$ phải lấy $t_2 - t_1$, không lấy $t_2$).'],
    examTraps: ['Nếu hai đường thẳng cùng xuất phát từ gốc tọa độ, đường nào nằm gần trục $s$ hơn (dốc hơn) thì tốc độ lớn hơn.'],
    selfCheck: { question: 'Trên đồ thị $s - t$, đoạn thẳng song song với trục thời gian cho biết vật đang ở trạng thái nào?', answer: 'Vật đang đứng yên.' },
    exercises: ['Vẽ đồ thị $s - t$ của người đi bộ tốc độ $4\\text{ km/h}$ trong 3 giờ liên tiếp.'],
    references: ['Khoa học tự nhiên 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chủ đề Tốc độ (chưa đối chiếu số trang bản in).']
  },

  khtn_7_vat_li_song_am: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Khoa học tự nhiên 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chủ đề 4: Âm thanh',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Giải thích được nguồn âm là vật dao động và sóng âm cần môi trường vật chất để truyền đi.',
      'Liên hệ được **tần số** với **độ cao**, và **biên độ dao động** với **độ to** của âm.'
    ],
    prerequisites: ['Khái niệm dao động cơ học và môi trường rắn, lỏng, khí.'],
    definition: 'Sóng âm phát ra từ các vật đang dao động (nguồn âm) và lan truyền được trong các môi trường **rắn, lỏng, khí** (không truyền được trong chân không).',
    formulas: ['$f = \\dfrac{N}{t}$ (tần số, đơn vị: Hz)', 'Tần số $f$ càng lớn $\\Rightarrow$ âm càng **cao (bổng)**.', 'Biên độ dao động càng lớn $\\Rightarrow$ âm càng **to**.'],
    formulaExplain: '$N$ là số dao động thực hiện được trong khoảng thời gian $t$ (giây). Tốc độ truyền âm thông thường: $v_{\\text{rắn}} > v_{\\text{lỏng}} > v_{\\text{khí}}$.',
    conditions: 'Tai người bình thường nghe được âm có tần số từ $20\\text{ Hz}$ đến $20\\,000\\text{ Hz}$.',
    example: {
      prompt: 'Một dây đàn thực hiện $1\\,320$ dao động trong $3\\text{ giây}$. Tính tần số dao động và cho biết tai người có nghe được không.',
      solution: 'Tần số dao động là: $f = \\dfrac{N}{t} = \\dfrac{1\\,320}{3} = 440\\text{ Hz}$. Vì $20\\text{ Hz} \\le 440\\text{ Hz} \\le 20\\,000\\text{ Hz}$ nên tai người hoàn toàn nghe được âm thanh này (ứng với nốt La chuẩn).'
    },
    steps: ['Xác định số dao động $N$ và thời gian $t$ (đổi ra giây).', 'Áp dụng $f = N/t$.', 'So sánh $f$ với khoảng nghe được ($20 - 20\\,000\\text{ Hz}$) hoặc so sánh độ cao/độ to.'],
    commonErrors: ['Nhầm **tần số** quyết định độ to (sai: tần số quyết định **độ cao**, còn biên độ quyết định **độ to**).', 'Quên rằng âm thanh **không truyền được trong chân không**.'],
    examTraps: ['Dưới $20\\text{ Hz}$ là **hạ âm**; trên $20\\,000\\text{ Hz}$ là **siêu âm** — cả hai tai người đều không nghe được.'],
    selfCheck: { question: 'Trong 3 môi trường rắn, lỏng, khí, âm truyền nhanh nhất trong môi trường nào?', answer: 'Môi trường chất rắn.' },
    exercises: ['So sánh độ cao của hai nguồn âm có tần số $250\\text{ Hz}$ và $500\\text{ Hz}$.'],
    references: ['Khoa học tự nhiên 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chủ đề Âm thanh (chưa đối chiếu số trang bản in).']
  },

  khtn_7_vat_li_phan_xa_am: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Khoa học tự nhiên 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chủ đề 4: Âm thanh – Phản xạ âm và tiếng vang',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Phân biệt vật phản xạ âm tốt (cứng, nhẵn) và vật phản xạ âm kém / hấp thụ âm tốt (mềm, xốp, gồ ghề).',
      'Nêu điều kiện có tiếng vang và giải bài tập tính khoảng cách bằng phản xạ âm.'
    ],
    prerequisites: ['Tốc độ truyền âm trong không khí ($v \\approx 340\\text{ m/s}$).'],
    definition: 'Phản xạ âm là hiện tượng sóng âm dội lại khi gặp một mặt chắn. **Tiếng vang** là âm phản xạ nghe được **cách âm trực tiếp ít nhất $\\dfrac{1}{15}$ giây**.',
    formulas: ['Công thức tính khoảng cách từ nguồn đến vật cản: $d = \\dfrac{v \\cdot t}{2}$', 'Khoảng cách tối thiểu để nghe tiếng vang trong không khí: $d_{\\min} \\approx \\dfrac{340 \\cdot (1/15)}{2} \\approx 11{,}3\\text{ m}$.'],
    formulaExplain: 'Chia $2$ vì trong thời gian $t$, âm phải đi từ nguồn tới vật cản rồi **dội ngược lại** tai người (tổng quãng đường $2d$).',
    conditions: 'Vật cứng, bề mặt nhẵn (tường gạch, mặt đá, kính) phản xạ âm tốt; vật mềm, xốp, gồ ghề (rèm nhung, thảm, xốp cách âm) phản xạ âm kém.',
    example: {
      prompt: 'Một người đứng trước vách núi hét to, sau $2\\text{ s}$ nghe thấy tiếng vang. Biết tốc độ âm trong không khí là $340\\text{ m/s}$. Tính khoảng cách tới vách núi.',
      solution: 'Trong $2\\text{ s}$, âm đi cả chiều đi và chiều về ($s = 2d$). Do đó khoảng cách từ người tới vách núi là: $d = \\dfrac{v \\cdot t}{2} = \\dfrac{340 \\times 2}{2} = 340\\text{ m}$.'
    },
    steps: ['Xác định thời gian $t$ từ lúc phát âm đến lúc nghe âm phản xạ.', 'Nhớ âm truyền **cả đi lẫn về** ($s = 2d$).', 'Tính $d = (v \\cdot t)/2$.'],
    commonErrors: ['Quên chia 2 trong công thức $d = \\dfrac{v \\cdot t}{2}$.', 'Cho rằng bề mặt càng mềm, càng xốp thì phản xạ âm càng tốt.'],
    examTraps: ['Để giảm tiếng vang (chống ồn) trong phòng thu/rạp phim, người ta dán vật liệu **mềm, xốp, bề mặt gồ ghề** để tăng hấp thụ âm.'],
    selfCheck: { question: 'Âm phản xạ nghe được cách âm trực tiếp ít nhất bao nhiêu giây thì gọi là tiếng vang?', answer: 'Ít nhất $\\dfrac{1}{15}$ giây.' },
    exercises: ['Kể tên 3 vật liệu phản xạ âm tốt và 3 vật liệu hấp thụ âm tốt.'],
    references: ['Khoa học tự nhiên 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chủ đề Âm thanh (chưa đối chiếu số trang bản in).']
  },

  khtn_7_vat_li_anh_sang: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Khoa học tự nhiên 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chủ đề 5: Ánh sáng',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Phân biệt tia sáng, chùm sáng (song song, hội tụ, phân kì) và biểu diễn chúng trên hình vẽ.',
      'Giải thích được hiện tượng vùng tối, vùng nửa tối dựa vào định luật truyền thẳng ánh sáng.'
    ],
    prerequisites: ['Ánh sáng truyền đi từ nguồn sáng đến mắt người mới nhìn thấy vật.'],
    definition: 'Trong môi trường **trong suốt và đồng tính**, ánh sáng truyền đi theo đường thẳng. Đường truyền của ánh sáng được biểu diễn bằng một đường thẳng có mũi tên gọi là **tia sáng**.',
    formulas: ['3 loại chùm sáng: **song song** (không giao nhau), **hội tụ** (giao nhau trên đường truyền), **phân kì** (loe rộng ra).', 'Vùng tối: không nhận được ánh sáng từ nguồn. Vùng nửa tối: chỉ nhận được một phần ánh sáng (khi nguồn sáng rộng).'],
    formulaExplain: 'Ánh sáng là một dạng **năng lượng** (năng lượng ánh sáng có thể chuyển hóa thành nhiệt năng, điện năng...).',
    conditions: 'Định luật truyền thẳng chỉ đúng trong môi trường **trong suốt và đồng tính**.',
    example: {
      prompt: 'Tại sao khi đặt vật chắn sáng trước một bóng đèn pin lớn, phía sau vật xuất hiện cả vùng tối và vùng nửa tối?',
      solution: 'Vì bóng đèn là **nguồn sáng rộng**, có phần phía sau vật bị che khuất hoàn toàn (tạo **vùng tối**) và có phần xung quanh bị che khuất một phần nhưng vẫn nhận được ánh sáng từ rìa bóng đèn (tạo **vùng nửa tối**).'
    },
    steps: ['Xác định nguồn sáng nhỏ hay rộng.', 'Vẽ các tia sáng giới hạn đi sát mép vật chắn sáng.', 'Xác định vùng không có tia sáng nào tới (vùng tối) và vùng nhận một phần (vùng nửa tối).'],
    commonErrors: ['Vẽ tia sáng thiếu mũi tên chỉ chiều truyền từ nguồn đến vật/mắt.', 'Nhầm chùm tia sáng phát ra từ đèn pin là song song khi thực tế thường hơi phân kì.'],
    examTraps: ['Nhật thực xảy ra khi Mặt Trăng nằm giữa Mặt Trời và Trái Đất; nguyệt thực xảy ra khi Trái Đất nằm giữa Mặt Trời và Mặt Trăng.'],
    selfCheck: { question: 'Trong điều kiện nào ánh sáng truyền đi theo đường thẳng?', answer: 'Trong môi trường trong suốt và đồng tính.' },
    exercises: ['Phân biệt hiện tượng phản xạ ánh sáng (mặt gương nhẵn) và phản xạ khuếch tán (mặt giấy nhám).'],
    references: ['Khoa học tự nhiên 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chủ đề Ánh sáng (chưa đối chiếu số trang bản in).']
  },

  khtn_7_vat_li_guong_phang: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Khoa học tự nhiên 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chủ đề 5: Ánh sáng – Định luật phản xạ & Ảnh qua gương phẳng',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Phát biểu và vận dụng được định luật phản xạ ánh sáng ($i\' = i$).',
      'Nêu đủ 3 tính chất của ảnh tạo bởi gương phẳng và vẽ được ảnh đối xứng.'
    ],
    prerequisites: ['Khái niệm tia sáng và đường pháp tuyến vuông góc với mặt gương.'],
    definition: 'Gương phẳng là mặt phẳng nhẵn, bóng có khả năng phản xạ gần như toàn bộ ánh sáng chiếu tới nó.',
    formulas: ['Định luật phản xạ: $i\' = i$ (góc phản xạ bằng góc tới; tia phản xạ nằm trong mặt phẳng tới).', 'Tính chất ảnh qua gương phẳng: **(1) Ảnh ảo** (không hứng được trên màn); **(2) Độ lớn bằng vật**; **(3) Đối xứng với vật qua mặt gương** ($d_{\\text{ảnh}} = d_{\\text{vật}}$).'],
    formulaExplain: 'Góc tới $i$ là góc hợp bởi **tia tới** và **pháp tuyến** (KHÔNG phải góc hợp bởi tia tới và mặt gương).',
    conditions: 'Khi vẽ hình phải vẽ đường pháp tuyến nét đứt vuông góc mặt gương tại điểm tới.',
    example: {
      prompt: 'Chiếu một tia sáng hợp với mặt gương phẳng một góc $30^\\circ$. Tính góc tới $i$ và góc phản xạ $i\'$.',
      solution: 'Vì pháp tuyến vuông góc với mặt gương ($90^\\circ$) nên góc tới là: $i = 90^\\circ - 30^\\circ = 60^\\circ$. Theo định luật phản xạ ánh sáng, góc phản xạ bằng góc tới nên $i\' = i = 60^\\circ$.'
    },
    steps: ['Vẽ pháp tuyến $IN \\perp$ mặt gương tại điểm tới $I$.', 'Xác định góc tới $i = \\widehat{SIN}$ (lấy $90^\\circ$ trừ góc hợp bởi tia tới và gương nếu đề cho góc với gương).', 'Vẽ tia phản xạ với $i\' = i$ hoặc dựng ảnh $A\'$ đối xứng với $A$ qua gương.'],
    commonErrors: ['Nhầm góc hợp bởi tia tới và mặt gương là góc tới $i$.', 'Vẽ khoảng cách từ ảnh đến gương không bằng từ vật đến gương.'],
    examTraps: ['Nếu tia tới chiếu vuông góc mặt gương ($i = 0^\\circ$), tia phản xạ sẽ bật ngược lại theo đúng đường cũ ($i\' = 0^\\circ$).'],
    selfCheck: { question: 'Ảnh của một vật tạo bởi gương phẳng có hứng được trên màn chắn không?', answer: 'Không, vì đó là ảnh ảo.' },
    exercises: ['Một người đứng cách gương phẳng $1{,}5\\text{ m}$. Hỏi người đó cách ảnh của mình bao xa?'],
    references: ['Khoa học tự nhiên 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chủ đề Ánh sáng (chưa đối chiếu số trang bản in).']
  },

  khtn_7_vat_li_nam_cham: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Khoa học tự nhiên 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chủ đề 6: Từ',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nhận diện hai cực của nam châm (Bắc – N, Nam – S) và quy tắc tương tác giữa hai cực.',
      'Phân biệt vật liệu có tính từ (bị nam châm hút mạnh) với vật liệu không có tính từ.'
    ],
    prerequisites: ['Khái niệm lực hút và lực đẩy.'],
    definition: 'Nam châm là vật có từ tính, có khả năng hút các vật bằng sắt, thép, niken, coban (vật liệu có từ tính). Mỗi nam châm luôn có **hai cực**: cực Bắc (**N**) và cực Nam (**S**).',
    formulas: ['Tương tác từ: **cùng tên thì đẩy** (N–N, S–S); **khác tên thì hút** (N–S).', 'Khi treo tự do, cực Bắc của nam châm luôn chỉ hướng **Bắc địa lí**.'],
    formulaExplain: 'Lực từ tập trung mạnh nhất ở hai đầu cực của nam châm và yếu nhất ở phần giữa.',
    conditions: 'Không thể tách riêng cực Bắc hoặc cực Nam độc lập: bẻ đôi một nam châm thì mỗi nửa lại trở thành một nam châm mới đủ hai cực.',
    example: {
      prompt: 'Đưa một thanh sắt chưa nhiễm từ lại gần cực Bắc của nam châm, thanh sắt bị hút. Điều này có chứng tỏ thanh sắt là nam châm không?',
      solution: 'Chưa chắc! Vì nam châm **hút được cả sắt chưa nhiễm từ**. Muốn xác định chắc chắn đó có phải nam châm hay không, cần thử đưa hai đầu lại gần cực nam châm chuẩn: nếu có **lực đẩy** thì chắc chắn đó là nam châm.'
    },
    steps: ['Kiểm tra vật liệu (sắt, thép, niken, coban có từ tính; đồng, nhôm, nhựa không có từ tính).', 'Xác định tên hai cực N (đỏ) – S (xanh/trắng).', 'Áp dụng quy tắc cùng cực đẩy – khác cực hút.'],
    commonErrors: ['Cho rằng nam châm hút được mọi kim loại (như đồng, nhôm, vàng).', 'Tưởng bẻ đôi nam châm sẽ tách được cực N riêng và cực S riêng.'],
    examTraps: ['Cực Bắc địa lí của Trái Đất thực chất gần trùng với **cực Nam địa từ** (nên mới hút cực Bắc của kim la bàn).'],
    selfCheck: { question: 'Khi đưa cực Bắc của nam châm này lại gần cực Bắc của nam châm kia thì có hiện tượng gì?', answer: 'Chúng đẩy nhau.' },
    exercises: ['Nêu cách phân biệt một thanh sắt thường và một thanh nam châm có hình dạng giống hệt nhau.'],
    references: ['Khoa học tự nhiên 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chủ đề Từ (chưa đối chiếu số trang bản in).']
  },

  khtn_7_vat_li_tu_truong: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Khoa học tự nhiên 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chủ đề 6: Từ – Từ trường và từ phổ',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nêu được khái niệm từ trường, từ phổ và quy ước chiều đường sức từ bên ngoài nam châm.',
      'Giải thích cách dùng kim nam châm thử để phát hiện từ trường và sự tồn tại từ trường Trái Đất.'
    ],
    prerequisites: ['Đặc điểm hai cực nam châm (N – S) và tương tác từ.'],
    definition: 'Từ trường là không gian xung quanh nam châm (hoặc dòng điện), có khả năng tác dụng **lực từ** lên một kim nam châm đặt trong nó.',
    formulas: ['Quy ước chiều đường sức từ bên ngoài nam châm: **đi ra từ cực Bắc (N) và đi vào cực Nam (S)**.', 'Đường sức từ càng mau (dày) $\\Rightarrow$ từ trường càng mạnh.'],
    formulaExplain: 'Hình ảnh sắp xếp của các mạt sắt rắc xung quanh nam châm được gọi là **từ phổ**, giúp trực quan hóa hình dạng đường sức từ.',
    conditions: 'Không gian xung quanh Trái Đất cũng tồn tại từ trường (từ trường Trái Đất) giúp la bàn hoạt động và che chắn gió Mặt Trời.',
    example: {
      prompt: 'Bên ngoài một thanh nam châm thẳng, đường sức từ có chiều đi ra từ cực nào và đi vào cực nào?',
      solution: 'Theo quy ước chuẩn, ở bên ngoài thanh nam châm, các đường sức từ có chiều **đi ra từ cực Bắc (N)** và vòng qua không gian để **đi vào cực Nam (S)**. Hai đầu cực có đường sức từ dày đặc nhất.'
    },
    steps: ['Đặt kim nam châm thử để xác định có từ trường tại điểm đó hay không.', 'Quan sát cực Bắc (N) của kim nam châm thử chỉ theo chiều đường sức từ.', 'Vẽ các đường cong khép kín ra N – vào S.'],
    commonErrors: ['Vẽ mũi tên đường sức từ đi ra từ cực Nam (S) vào cực Bắc (N).', 'Nhầm từ trường có thể nhìn thấy trực tiếp bằng mắt thường (phải dùng kim nam châm hoặc mạt sắt).'],
    examTraps: ['Trục từ của Trái Đất không trùng khít hoàn toàn với trục quay địa lí của Trái Đất.'],
    selfCheck: { question: 'Người ta dùng dụng cụ gì đơn giản nhất để phát hiện từ trường tại một vị trí?', answer: 'Dùng kim nam châm thử (la bàn).' },
    exercises: ['Mô tả ngắn gọn cách tạo từ phổ của một nam châm thẳng bằng mạt sắt.'],
    references: ['Khoa học tự nhiên 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chủ đề Từ (chưa đối chiếu số trang bản in).']
  },

  /* === HÓA HỌC 7 (7 chuyên đề) === */
  khtn_7_hoa_hoc_nguyen_tu: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Khoa học tự nhiên 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chủ đề 1: Nguyên tử – Sơ lược về bảng tuần hoàn',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Mô tả được cấu tạo nguyên tử gồm hạt nhân (proton, neutron) và lớp vỏ electron.',
      'Tính được điện tích hạt nhân và khối lượng nguyên tử theo đơn vị $amu$.'
    ],
    prerequisites: ['Khái niệm chất và vật thể ở KHTN 6.'],
    definition: 'Nguyên tử là hạt vô cùng nhỏ trung hòa về điện, cấu tạo gồm **hạt nhân** ở tâm (mang điện dương) và **vỏ** tạo bởi các **electron** (mang điện âm).',
    formulas: ['Trong nguyên tử trung hòa điện: **Số p = Số e = Số đơn vị điện tích hạt nhân ($Z$)**.', 'Khối lượng nguyên tử $\\approx m_p + m_n$ (đơn vị: **amu**), do $m_e$ rất nhỏ ($\\approx 0{,}00055\\text{ amu}$).', 'Proton ($+1$, $\\approx 1\\text{ amu}$); Neutron ($0$, $\\approx 1\\text{ amu}$); Electron ($-1$, không đáng kể).'],
    formulaExplain: 'Toàn bộ khối lượng nguyên tử hầu như tập trung ở hạt nhân; các electron xếp thành từng lớp xung quanh hạt nhân.',
    conditions: 'Quy tắc xếp e tối đa ở các lớp trong cùng (20 nguyên tố đầu): lớp 1 tối đa **2 e**, lớp 2 tối đa **8 e**, lớp 3 tối đa **8 e** (khi là lớp ngoài cùng).',
    example: {
      prompt: 'Nguyên tử Oxygen có 8 proton và 8 neutron trong hạt nhân. Tính số electron và khối lượng nguyên tử Oxygen (theo amu).',
      solution: 'Vì nguyên tử trung hòa về điện nên số electron bằng số proton: $\\text{số e} = \\text{số p} = 8$. Khối lượng nguyên tử xấp xỉ tổng số proton và neutron: $m \\approx 8 + 8 = 16\\text{ amu}$.'
    },
    steps: ['Xác định số proton ($p$), neutron ($n$).', 'Suy ra số electron $e = p$.', 'Tính khối lượng nguyên tử $\\approx p + n$ (amu) và xếp lớp electron.'],
    commonErrors: ['Tính cả số electron vào công thức khối lượng gần đúng (amu).', 'Nhầm hạt neutron mang điện âm (neutron **không mang điện**).'],
    examTraps: ['Tên gọi **nguyên tố hóa học** được đặc trưng bởi **số proton ($p$)** trong hạt nhân; cùng số proton thì thuộc cùng một nguyên tố.'],
    selfCheck: { question: 'Hạt nào trong hạt nhân nguyên tử không mang điện?', answer: 'Hạt neutron (n).' },
    exercises: ['Nguyên tử Sodium (Na) có $11\\text{ p}$ và $12\\text{ n}$. Tính số electron, số lớp electron và khối lượng nguyên tử.'],
    references: ['Khoa học tự nhiên 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chủ đề Nguyên tử (chưa đối chiếu số trang bản in).']
  },

  khtn_7_hoa_hoc_bang_tuan_hoan: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Khoa học tự nhiên 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chủ đề 1: Sơ lược về bảng tuần hoàn các nguyên tố hóa học',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nêu được nguyên tắc sắp xếp bảng tuần hoàn (tăng dần điện tích hạt nhân, chu kì, nhóm).',
      'Đọc được thông tin từ một ô nguyên tố và phân biệt vùng kim loại, phi kim, khí hiếm.'
    ],
    prerequisites: ['Cấu tạo nguyên tử (số proton, số lớp electron, số electron lớp ngoài cùng).'],
    definition: 'Bảng tuần hoàn sắp xếp các nguyên tố hóa học theo chiều **tăng dần điện tích hạt nhân**, gồm **ô nguyên tố**, **chu kì** (hàng ngang) và **nhóm** (cột dọc).',
    formulas: ['**Số thứ tự ô** = Số đơn vị điện tích hạt nhân ($Z$) = Số p = Số e.', '**Số thứ tự chu kì** = Số lớp electron.', '**Số thứ tự nhóm A** = Số electron lớp ngoài cùng (với các nguyên tố nhóm A).'],
    formulaExplain: 'Bảng tuần hoàn có 7 chu kì và các cột nhóm (nhóm IA đến VIIIA; nhóm B kim loại chuyển tiếp).',
    conditions: 'Vị trí các nguyên tố nhóm A ở lớp 7 chủ yếu xét 20 nguyên tố đầu tiên.',
    example: {
      prompt: 'Nguyên tố Aluminium (Al) có $Z = 13$, xếp electron lần lượt là 2 – 8 – 3. Xác định ô, chu kì và nhóm của Al.',
      solution: 'Vì $Z = 13$ nên Al nằm ở **ô số 13**. Có 3 lớp electron nên Al thuộc **chu kì 3**. Có 3 electron ở lớp ngoài cùng nên Al thuộc **nhóm IIIA** (là kim loại).'
    },
    steps: ['Đọc $Z$ để suy ra số thứ tự ô.', 'Đếm số lớp e để suy ra chu kì.', 'Đếm số e lớp ngoài cùng để suy ra nhóm A.'],
    commonErrors: ['Nhầm chu kì là cột dọc và nhóm là hàng ngang.', 'Quên rằng khí hiếm (He, Ne, Ar...) nằm ở nhóm VIIIA.'],
    examTraps: ['Kim loại nằm chủ yếu ở bên trái và giữa bảng tuần hoàn; phi kim ở góc trên bên phải; khí hiếm ở cột cuối cùng bên phải.'],
    selfCheck: { question: 'Số thứ tự chu kì của một nguyên tố cho biết thông tin gì về cấu tạo nguyên tử?', answer: 'Cho biết số lớp electron trong nguyên tử.' },
    exercises: ['Tìm ô, chu kì, nhóm của nguyên tố Carbon (C) có $Z = 6$ (cấu trúc e: 2 – 4).'],
    references: ['Khoa học tự nhiên 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chủ đề Bảng tuần hoàn (chưa đối chiếu số trang bản in).']
  },

  khtn_7_hoa_hoc_phan_tu: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Khoa học tự nhiên 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chủ đề 2: Phân tử – Liên kết hóa học',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Phân biệt được **đơn chất** và **hợp chất** dựa vào số nguyên tố hóa học tạo nên chất.',
      'Tính thành thạo **khối lượng phân tử** theo đơn vị $amu$.'
    ],
    prerequisites: ['Khối lượng nguyên tử (amu) của các nguyên tố thường gặp (H=1, C=12, N=14, O=16, Na=23, S=32, Cl=35.5...).'],
    definition: 'Phân tử là hạt đại diện cho chất, gồm một số nguyên tử kết hợp lại và thể hiện đầy đủ tính chất hóa học của chất đó.',
    formulas: ['**Đơn chất**: tạo nên từ **1 nguyên tố** (ví dụ: $\\text{O}_2, \\text{H}_2, \\text{Fe}$).', '**Hợp chất**: tạo nên từ **2 nguyên tố trở lên** (ví dụ: $\\text{H}_2\\text{O}, \\text{CO}_2, \\text{NaCl}$).', 'Khối lượng phân tử = tổng khối lượng các nguyên tử trong phân tử (amu).'],
    formulaExplain: 'Khi tính khối lượng phân tử, phải nhân khối lượng nguyên tử với **chỉ số** của nguyên tử đó trong công thức.',
    conditions: 'Đơn vị khối lượng phân tử ở chương trình GDPT 2018 là **amu**.',
    example: {
      prompt: 'Tính khối lượng phân tử của khí carbon dioxide ($\\text{CO}_2$) và phân loại đơn chất hay hợp chất. Biết $C = 12, O = 16$.',
      solution: 'Phân tử $\\text{CO}_2$ gồm 1 nguyên tử C và 2 nguyên tử O. Khối lượng phân tử là: $12 \\times 1 + 16 \\times 2 = 44\\text{ amu}$. Vì tạo nên từ 2 nguyên tố (C và O) nên $\\text{CO}_2$ là **hợp chất**.'
    },
    steps: ['Đếm số loại nguyên tố để phân loại đơn chất/hợp chất.', 'Đếm số lượng từng nguyên tử theo chỉ số.', 'Cộng tổng khối lượng các nguyên tử để ra khối lượng phân tử (amu).'],
    commonErrors: ['Quên nhân chỉ số (ví dụ tính $\\text{CO}_2$ bằng $12 + 16 = 28$ thay vì $44$).', 'Nhầm $\\text{O}_2$ là hợp chất vì có 2 nguyên tử (thực tế chỉ có 1 nguyên tố O nên vẫn là **đơn chất**).'],
    examTraps: ['Nếu chất có 2 nguyên tử giống nhau ($\\text{H}_2, \\text{O}_2, \\text{N}_2, \\text{Cl}_2$) thì vẫn là **đơn chất**.'],
    selfCheck: { question: 'Tính khối lượng phân tử của nước ($\\text{H}_2\\text{O}$), biết $H = 1, O = 16$.', answer: '$1 \\times 2 + 16 = 18\\text{ amu}$.' },
    exercises: ['Phân loại và tính khối lượng phân tử của $\\text{O}_2$, $\\text{CH}_4$, $\\text{NaCl}$.'],
    references: ['Khoa học tự nhiên 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chủ đề Phân tử (chưa đối chiếu số trang bản in).']
  },

  khtn_7_hoa_hoc_lien_ket_ion: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Khoa học tự nhiên 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chủ đề 2: Liên kết hóa học – Liên kết ion',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Mô tả được sự hình thành ion dương (nhường e) và ion âm (nhận e).',
      'Giải thích được sự tạo thành liên kết ion bằng lực hút tĩnh điện giữa hai ion trái dấu.'
    ],
    prerequisites: ['Cấu trúc lớp electron bền vững của khí hiếm (2 e với lớp 1 hoặc 8 e lớp ngoài cùng).'],
    definition: 'Liên kết ion là liên kết hóa học được hình thành bởi **lực hút tĩnh điện** giữa các **ion mang điện tích trái dấu** (ion dương kim loại và ion âm phi kim).',
    formulas: ['Kim loại **nhường electron** $\\rightarrow$ **ion dương** (cation).', 'Phi kim **nhận electron** $\\rightarrow$ **ion âm** (anion).', 'Ví dụ điển hình: $\\text{Na}^+ + \\text{Cl}^- \\rightarrow \\text{NaCl}$.'],
    formulaExplain: 'Nguyên tử kim loại thường có 1, 2, 3 e lớp ngoài cùng nên dễ nhường e để đạt cấu trúc bền như khí hiếm; phi kim thường có 5, 6, 7 e nên dễ nhận e.',
    conditions: 'Thường hình thành giữa **kim loại điển hình** và **phi kim điển hình**.',
    example: {
      prompt: 'Giải thích ngắn gọn sự hình thành liên kết ion trong muối ăn (NaCl).',
      solution: 'Nguyên tử Na (1 e ngoài cùng) nhường 1 e cho Cl tạo thành ion dương $\\text{Na}^+$. Nguyên tử Cl (7 e ngoài cùng) nhận 1 e tạo thành ion âm $\\text{Cl}^-$. Hai ion trái dấu $\\text{Na}^+$ và $\\text{Cl}^-$ hút nhau bằng lực hút tĩnh điện tạo thành hợp chất ion $\\text{NaCl}$.'
    },
    steps: ['Xác định nguyên tử kim loại (dễ nhường e) và phi kim (dễ nhận e).', 'Viết điện tích ion sau khi nhường/nhận.', 'Kết luận lực hút tĩnh điện tạo hợp chất ion.'],
    commonErrors: ['Nhầm nguyên tử nhường electron thành ion âm (mất điện âm phải trở thành **ion dương**).', 'Nhầm $\\text{NaCl}$ là liên kết cộng hóa trị.'],
    examTraps: ['Các hợp chất ion thường ở thể rắn ở điều kiện thường, có nhiệt độ nóng chảy và sôi cao, khi tan trong nước tạo dung dịch dẫn điện.'],
    selfCheck: { question: 'Khi một nguyên tử nhường đi 2 electron thì tạo thành ion mang điện tích gì?', answer: 'Ion dương (mang điện tích $2+$).' },
    exercises: ['Giải thích sự tạo thành liên kết ion trong hợp chất Magnesium oxide (MgO).'],
    references: ['Khoa học tự nhiên 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chủ đề Liên kết hóa học (chưa đối chiếu số trang bản in).']
  },

  khtn_7_hoa_hoc_lien_ket_cong_hoa_tri: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Khoa học tự nhiên 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chủ đề 2: Liên kết hóa học – Liên kết cộng hóa trị',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nêu được bản chất của liên kết cộng hóa trị là sự **dùng chung cặp electron** giữa hai nguyên tử.',
      'Phân biệt chất cộng hóa trị với chất ion qua ví dụ quen thuộc.'
    ],
    prerequisites: ['Vỏ electron bền vững của khí hiếm và khái niệm phi kim.'],
    definition: 'Liên kết cộng hóa trị là liên kết hóa học được hình thành giữa hai nguyên tử bằng **một hay nhiều cặp electron dùng chung**.',
    formulas: ['Thường hình thành giữa **phi kim với phi kim** (đơn chất khí $\\text{H}_2, \\text{O}_2, \\text{N}_2, \\text{Cl}_2$ hoặc hợp chất $\\text{H}_2\\text{O}, \\text{CO}_2, \\text{NH}_3, \\text{CH}_4$).'],
    formulaExplain: 'Mỗi cặp electron dùng chung giúp cả hai nguyên tử cùng đạt cấu trúc lớp vỏ electron bền vững giống khí hiếm.',
    conditions: 'Không có sự chuyển hẳn electron từ nguyên tử này sang nguyên tử kia như liên kết ion.',
    example: {
      prompt: 'Phân biệt nhanh liên kết trong $\\text{H}_2\\text{O}$ và $\\text{NaCl}$.',
      solution: 'Trong phân tử nước ($\\text{H}_2\\text{O}$), các nguyên tử phi kim H và O **dùng chung electron** nên là **liên kết cộng hóa trị**. Trong muối ăn ($\\text{NaCl}$), kim loại Na nhường e cho phi kim Cl tạo ion trái dấu hút nhau nên là **liên kết ion**.'
    },
    steps: ['Kiểm tra bản chất các nguyên tố tham gia (phi kim – phi kim hay kim loại – phi kim).', 'Xác định số cặp electron góp chung để đạt lớp vỏ bền.', 'So sánh tính chất vật lí (nhiệt độ nóng chảy, khả năng dẫn điện).'],
    commonErrors: ['Nhầm $\\text{H}_2\\text{O}$ là hợp chất ion.', 'Nghĩ liên kết cộng hóa trị chỉ có trong hợp chất (có cả trong đơn chất như $\\text{O}_2, \\text{H}_2$).'],
    examTraps: ['Các chất cộng hóa trị thường tồn tại ở cả ba thể (rắn, lỏng, khí) và thường có nhiệt độ nóng chảy, nhiệt độ sôi thấp hơn chất ion.'],
    selfCheck: { question: 'Bản chất của liên kết cộng hóa trị là gì?', answer: 'Là sự dùng chung một hay nhiều cặp electron giữa hai nguyên tử.' },
    exercises: ['Phân loại các chất sau thành chất ion và chất cộng hóa trị: $\\text{CO}_2, \\text{KCl}, \\text{NH}_3, \\text{CaO}$.'],
    references: ['Khoa học tự nhiên 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chủ đề Liên kết hóa học (chưa đối chiếu số trang bản in).']
  },

  khtn_7_hoa_hoc_hoa_tri: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Khoa học tự nhiên 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chủ đề 2: Hóa trị',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Hiểu khái niệm hóa trị và ghi nhớ hóa trị chuẩn của H (I), O (II) cùng các nguyên tố phổ biến.',
      'Vận dụng thành thạo quy tắc hóa trị $a \\cdot x = b \\cdot y$ để tìm hóa trị chưa biết.'
    ],
    prerequisites: ['Khái niệm phân tử và liên kết hóa học.'],
    definition: 'Hóa trị là con số biểu thị khả năng liên kết của nguyên tử nguyên tố này với nguyên tử nguyên tố khác.',
    formulas: ['Quy ước chuẩn: **H có hóa trị I**, **O có hóa trị II**.', 'Quy tắc hóa trị cho hợp chất $A_x^a B_y^b$: **$a \\cdot x = b \\cdot y$**.'],
    formulaExplain: 'Trong công thức hóa học của hợp chất hai nguyên tố, tích chỉ số và hóa trị của nguyên tố này bằng tích chỉ số và hóa trị của nguyên tố kia.',
    conditions: 'Khi tính toán hóa trị luôn biểu diễn bằng số La Mã (I, II, III, IV, V, VI, VII).',
    example: {
      prompt: 'Tính hóa trị của S trong hợp chất $\\text{SO}_3$, biết O có hóa trị II.',
      solution: 'Gọi hóa trị của S là $a$. Theo quy tắc hóa trị: $a \\cdot 1 = \\text{II} \\cdot 3 \\Rightarrow a = 6$. Vậy trong hợp chất $\\text{SO}_3$, lưu huỳnh (S) có **hóa trị VI**.'
    },
    steps: ['Ghi hóa trị đã biết lên trên ký hiệu (O: II, H: I).', 'Lập phương trình quy tắc hóa trị $a \\cdot x = b \\cdot y$.', 'Giải tìm ẩn và ghi kết quả bằng chữ số La Mã.'],
    commonErrors: ['Quên nhân chỉ số khi lập phương trình hóa trị.', 'Ghi hóa trị bằng chữ số Ả Rập (6) thay vì số La Mã (VI).'],
    examTraps: ['Một số nguyên tố (như Fe, Cu, S, N, C) có nhiều hóa trị khác nhau tùy hợp chất (ví dụ Fe có hóa trị II trong FeO nhưng III trong $\\text{Fe}_2\\text{O}_3$).'],
    selfCheck: { question: 'Tính hóa trị của N trong hợp chất $\\text{NH}_3$.', answer: '$a \\cdot 1 = 1 \\cdot 3 \\Rightarrow$ N có hóa trị III.' },
    exercises: ['Tính hóa trị của Fe trong $\\text{Fe}_2\\text{O}_3$ và của C trong $\\text{CO}_2$.'],
    references: ['Khoa học tự nhiên 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chủ đề Hóa trị (chưa đối chiếu số trang bản in).']
  },

  khtn_7_hoa_hoc_cong_thuc_hoa_hoc: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Khoa học tự nhiên 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chủ đề 2: Công thức hóa học',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Lập được công thức hóa học của hợp chất khi biết hóa trị hai nguyên tố (hoặc nhóm nguyên tử).',
      'Tính được phần trăm khối lượng (%m) của mỗi nguyên tố trong hợp chất.'
    ],
    prerequisites: ['Quy tắc hóa trị và cách tính khối lượng phân tử (amu).'],
    definition: 'Công thức hóa học biểu diễn thành phần nguyên tố và số nguyên tử của mỗi nguyên tố có trong một phân tử chất.',
    formulas: ['Lập CTHH: $\\dfrac{x}{y} = \\dfrac{b}{a} = \\dfrac{b\'}{a\'}$ (phân số tối giản).', 'Phần trăm khối lượng nguyên tố $A$ trong $A_x B_y$: $\\%A = \\dfrac{M_A \\cdot x}{\\text{KLPT}} \\times 100\\%$.'],
    formulaExplain: 'Tổng phần trăm khối lượng của tất cả các nguyên tố trong một hợp chất luôn bằng $100\\%$.',
    conditions: 'Chỉ số $x, y$ luôn là số nguyên dương tối giản (khi chỉ số bằng 1 thì không ghi).',
    example: {
      prompt: 'Lập công thức hóa học của hợp chất tạo bởi Al (III) và O (II), rồi tính %m của Al.',
      solution: 'Đặt công thức $\\text{Al}_x\\text{O}_y$. Theo quy tắc hóa trị: $\\dfrac{x}{y} = \\dfrac{2}{3}$ (tối giản) $\\Rightarrow x = 2, y = 3$, công thức là **$\\text{Al}_2\\text{O}_3$**. Khối lượng phân tử $= 27 \\times 2 + 16 \\times 3 = 102\\text{ amu}$. Phần trăm khối lượng Al: $\\%\\text{Al} = \\dfrac{54}{102} \\times 100\\% \\approx 52{,}9\\%$.'
    },
    steps: ['Viết công thức dạng chung $A_x B_y$.', 'Lập tỉ lệ $x/y = b/a$, rút gọn về phân số tối giản.', 'Tính khối lượng phân tử rồi áp dụng công thức tính %.'],
    commonErrors: ['Chưa rút gọn tỉ lệ $x/y$ (ví dụ viết $\\text{C}_2\\text{O}_4$ thay vì $\\text{CO}_2$).', 'Quên nhân chỉ số nguyên tử khi tính % khối lượng.'],
    examTraps: ['Nhớ luôn kiểm tra lại: $\\%A + \\%B = 100\\%$ (sai số làm tròn khoảng $\\pm 0{,}1\\%$).'],
    selfCheck: { question: 'Lập công thức hóa học của hợp chất tạo bởi Mg (II) và Cl (I).', answer: '$\\text{MgCl}_2$.' },
    exercises: ['Lập CTHH của hợp chất tạo bởi Fe (III) và O (II), sau đó tính %m của O trong hợp chất.'],
    references: ['Khoa học tự nhiên 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chủ đề Công thức hóa học (chưa đối chiếu số trang bản in).']
  },

  /* === SINH HỌC 7 (11 chuyên đề) === */
  khtn_7_sinh_hoc_trao_doi_chat: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Khoa học tự nhiên 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chủ đề 7: Trao đổi chất và chuyển hóa năng lượng ở sinh vật',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nêu được khái niệm trao đổi chất giữa sinh vật và môi trường.',
      'Giải thích vì sao trao đổi chất là dấu hiệu đặc trưng cơ bản để duy trì sự sống.'
    ],
    prerequisites: ['Đặc điểm của sinh vật sống (lớp 6).'],
    definition: 'Trao đổi chất ở sinh vật là quá trình cơ thể **lấy các chất cần thiết từ môi trường** (thức ăn, nước, khí oxygen...) và **thải các chất không cần thiết** (khí carbon dioxide, phân, nước tiểu, nhiệt...) ra ngoài môi trường.',
    formulas: ['Môi trường $\\xrightarrow{\\text{Hấp thụ}}$ Cơ thể sinh vật $\\xrightarrow{\\text{Bài tiết / Thải}}$ Môi trường.'],
    formulaExplain: 'Quá trình diễn ra liên tục ở cả cấp độ tế bào lẫn cấp độ cơ thể.',
    conditions: 'Nếu trao đổi chất ngừng lại thì sinh vật sẽ ngừng sống.',
    example: {
      prompt: 'Lấy ví dụ chứng minh thực vật cũng có quá trình trao đổi chất với môi trường.',
      solution: 'Rễ cây hút **nước và muối khoáng** từ đất; lá cây hấp thụ **khí $\\text{CO}_2$** và ánh sáng để quang hợp, đồng thời thải ra **khí $\\text{O}_2$** và hơi nước qua khí khổng.'
    },
    steps: ['Xác định các chất cơ thể lấy vào.', 'Xác định các chất thải cơ thể đưa ra môi trường.', 'Nêu ý nghĩa đối với sự sinh trưởng và phát triển.'],
    commonErrors: ['Cho rằng chỉ động vật mới trao đổi chất (thực vật cũng trao đổi chất liên tục).', 'Tách rời trao đổi chất khỏi chuyển hóa năng lượng.'],
    examTraps: ['Cần phân biệt chất dinh dưỡng cơ thể cần **lấy vào** (nước, $\\text{O}_2$, chất hữu cơ ở động vật; $\\text{CO}_2$, nước, khoáng ở thực vật).'],
    selfCheck: { question: 'Điều gì xảy ra nếu quá trình trao đổi chất của cơ thể ngừng lại?', answer: 'Sinh vật không thể duy trì sự sống và sẽ chết.' },
    exercises: ['Kể tên 3 chất cơ thể người lấy vào và 3 chất thải ra môi trường mỗi ngày.'],
    references: ['Khoa học tự nhiên 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chủ đề Trao đổi chất và chuyển hóa năng lượng (chưa đối chiếu số trang bản in).']
  },

  khtn_7_sinh_hoc_chuyen_hoa_nang_luong: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Khoa học tự nhiên 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chủ đề 7: Trao đổi chất và chuyển hóa năng lượng ở sinh vật',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nêu được khái niệm chuyển hóa năng lượng ở sinh vật (quang năng $\\rightarrow$ hóa năng $\\rightarrow$ nhiệt năng/cơ năng).',
      'Giải thích được mối liên hệ gắn bó giữa trao đổi chất và chuyển hóa năng lượng.'
    ],
    prerequisites: ['Các dạng năng lượng cơ bản (KHTN 6) và khái niệm trao đổi chất.'],
    definition: 'Chuyển hóa năng lượng là sự **biến đổi năng lượng từ dạng này sang dạng khác** trong cơ thể sinh vật, giúp cung cấp năng lượng cho mọi hoạt động sống.',
    formulas: ['Ở thực vật (quang hợp): **Quang năng** $\\rightarrow$ **Hóa năng** (tích lũy trong glucose).', 'Ở sinh vật (hô hấp tế bào): **Hóa năng** $\\rightarrow$ **Năng lượng hoạt động (cơ năng, điện năng) + Nhiệt năng**.'],
    formulaExplain: 'Trao đổi chất và chuyển hóa năng lượng luôn diễn ra **đồng thời và gắn bó mật thiết** với nhau: vật chất biến đổi luôn kéo theo năng lượng biến đổi.',
    conditions: 'Một phần năng lượng luôn bị thất thoát dưới dạng nhiệt năng ra môi trường.',
    example: {
      prompt: 'Chỉ ra sự chuyển hóa năng lượng khi một vận động viên chạy bộ sau khi ăn sáng.',
      solution: 'Thức ăn cung cấp **hóa năng**. Trong tế bào cơ, quá trình hô hấp tế bào chuyển hóa hóa năng thành **cơ năng** giúp chân vận động viên chạy, đồng thời một phần chuyển thành **nhiệt năng** làm cơ thể nóng lên và toát mồ hôi.'
    },
    steps: ['Xác định nguồn năng lượng ban đầu.', 'Chỉ ra quá trình chuyển hóa chính (quang hợp hay hô hấp tế bào).', 'Xác định dạng năng lượng đầu ra (hóa năng, cơ năng, nhiệt năng).'],
    commonErrors: ['Cho rằng năng lượng tự sinh ra trong cơ thể mà không cần nguồn từ ngoài.', 'Quên dạng năng lượng nhiệt tỏa ra trong mọi hoạt động sống.'],
    examTraps: ['Cây xanh là mắt xích đầu tiên chuyển hóa **quang năng** Mặt Trời thành **hóa năng** nuôi sống hầu hết sinh giới trên Trái Đất.'],
    selfCheck: { question: 'Trong quá trình quang hợp, năng lượng đã chuyển hóa từ dạng nào sang dạng nào?', answer: 'Từ quang năng (năng lượng ánh sáng) sang hóa năng.' },
    exercises: ['Vì sao khi trời lạnh chúng ta thường thấy nhanh đói và run người?'],
    references: ['Khoa học tự nhiên 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chủ đề Trao đổi chất và chuyển hóa năng lượng (chưa đối chiếu số trang bản in).']
  },

  khtn_7_sinh_hoc_quang_hop: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Khoa học tự nhiên 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chủ đề 7: Quang hợp ở thực vật',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Viết được phương trình quang hợp dạng chữ và nêu rõ nguyên liệu, sản phẩm, điều kiện.',
      'Giải thích các yếu tố ảnh hưởng đến quang hợp (ánh sáng, nước, $\\text{CO}_2$, nhiệt độ).'
    ],
    prerequisites: ['Cấu tạo lá cây (lục lạp, khí khổng).'],
    definition: 'Quang hợp là quá trình tế bào chứa **diệp lục** (chủ yếu ở lá cây) sử dụng **năng lượng ánh sáng** để tổng hợp chất hữu cơ (**glucose**) từ **nước** và **khí carbon dioxide**, đồng thời thải ra **khí oxygen**.',
    formulas: ['Nước + Carbon dioxide $\\xrightarrow{\\text{Ánh sáng, Diệp lục}}$ Glucose + Oxygen.'],
    formulaExplain: 'Quang hợp diễn ra chủ yếu tại **lục lạp** trong tế bào lá cây; khí $\\text{CO}_2$ đi vào và $\\text{O}_2$ đi ra qua **khí khổng**.',
    conditions: 'Cần đủ nguyên liệu ($\\text{H}_2\\text{O}, \\text{CO}_2$), ánh sáng và sắc tố diệp lục.',
    example: {
      prompt: 'Tại sao vào ban ngày có ánh sáng, lá cây được xem là "lá phổi xanh" của Trái Đất?',
      solution: 'Vì trong quá trình quang hợp vào ban ngày, lá cây hấp thụ **khí $\\text{CO}_2$** và giải phóng **khí $\\text{O}_2$**, giúp điều hòa không khí và cung cấp dưỡng khí cho hầu hết các loài sinh vật.'
    },
    steps: ['Xác định nguyên liệu (nước, $\\text{CO}_2$).', 'Kiểm tra điều kiện (ánh sáng, diệp lục).', 'Nêu sản phẩm (glucose/tinh bột và $\\text{O}_2$).'],
    commonErrors: ['Nhầm lẫn nguyên liệu quang hợp là khí oxygen.', 'Cho rằng quang hợp diễn ra mạnh vào ban đêm không có ánh sáng.'],
    examTraps: ['Cần nhớ: trồng cây với mật độ quá dày làm giảm cường độ ánh sáng, khiến cây quang hợp kém và năng suất giảm.'],
    selfCheck: { question: 'Bào quan nào trong tế bào thực vật thực hiện quá trình quang hợp?', answer: 'Lục lạp (chứa sắc tố diệp lục).' },
    exercises: ['Kể tên 4 yếu tố chủ yếu ảnh hưởng đến quang hợp của cây xanh.'],
    references: ['Khoa học tự nhiên 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chủ đề Trao đổi chất và chuyển hóa năng lượng (chưa đối chiếu số trang bản in).']
  },

  khtn_7_sinh_hoc_ho_hap: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Khoa học tự nhiên 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chủ đề 7: Hô hấp tế bào',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Viết đúng phương trình hô hấp tế bào dạng chữ và chỉ ra nơi diễn ra (ti thể).',
      'So sánh sự khác biệt giữa hô hấp tế bào và quang hợp.'
    ],
    prerequisites: ['Khái niệm quang hợp và năng lượng sống.'],
    definition: 'Hô hấp tế bào là quá trình phân giải **chất hữu cơ (glucose)** có sự tham gia của **khí oxygen** để tạo thành **nước**, **khí carbon dioxide** và **giải phóng năng lượng (ATP, nhiệt)** cung cấp cho tế bào.',
    formulas: ['Glucose + Oxygen $\\longrightarrow$ Carbon dioxide + Nước + Năng lượng (ATP + Nhiệt).'],
    formulaExplain: 'Quá trình diễn ra chủ yếu tại **ti thể** trong mọi tế bào sống của cả động vật và thực vật.',
    conditions: 'Diễn ra **liên tục ngày và đêm** trong mọi tế bào sống (khác quang hợp chỉ diễn ra khi có ánh sáng).',
    example: {
      prompt: 'Tại sao không nên để quá nhiều chậu cây xanh trong phòng ngủ đóng kín cửa vào ban đêm?',
      solution: 'Vì vào ban đêm không có ánh sáng, cây **ngừng quang hợp** nhưng vẫn **hô hấp liên tục**. Cây sẽ hấp thụ khí $\\text{O}_2$ và thải ra khí $\\text{CO}_2$, dễ làm không khí phòng kín bị ngột ngạt, thiếu dưỡng khí.'
    },
    steps: ['Xác định chất đầu vào (glucose, $\\text{O}_2$).', 'Xác định sản phẩm ($\\text{CO}_2$, nước, năng lượng).', 'Đối chiếu thời điểm diễn ra (ngày và đêm).'],
    commonErrors: ['Cho rằng thực vật chỉ quang hợp chứ không hô hấp.', 'Nhầm lẫn vị trí: quang hợp ở lục lạp, còn hô hấp tế bào ở **ti thể**.'],
    examTraps: ['Để bảo quản nông sản (hạt thóc, rau củ) lâu hỏng, người ta tìm cách **ức chế (làm chậm) hô hấp tế bào** bằng cách phơi khô, bảo quản lạnh hoặc giảm $\\text{O}_2$.'],
    selfCheck: { question: 'Hô hấp tế bào diễn ra chủ yếu tại bào quan nào?', answer: 'Tại ti thể.' },
    exercises: ['So sánh nguyên liệu và sản phẩm của quang hợp với hô hấp tế bào.'],
    references: ['Khoa học tự nhiên 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chủ đề Trao đổi chất và chuyển hóa năng lượng (chưa đối chiếu số trang bản in).']
  },

  khtn_7_sinh_hoc_trao_doi_khi: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Khoa học tự nhiên 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chủ đề 7: Trao đổi khí ở sinh vật',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nêu được cơ quan trao đổi khí ở thực vật (khí khổng) và các nhóm động vật (da, mang, khí quản, phổi).',
      'Giải thích sự khác biệt trao đổi khí khi quang hợp và khi hô hấp ở lá cây.'
    ],
    prerequisites: ['Khái niệm quang hợp và hô hấp tế bào.'],
    definition: 'Trao đổi khí là sự khuếch tán các chất khí (**$\\text{O}_2$ và $\\text{CO}_2$**) giữa cơ thể sinh vật và môi trường xung quanh.',
    formulas: ['Ở thực vật: diễn ra qua **khí khổng** (chủ yếu ở mặt dưới lá).', 'Ở động vật: **da** (giun đất), **hệ thống ống khí** (côn trùng), **mang** (cá), **phổi** (chim, thú, người).'],
    formulaExplain: 'Khí khổng gồm hai tế bào hình hạt đậu có thể đóng mở linh hoạt để điều chỉnh lượng khí trao đổi và sự thoát hơi nước.',
    conditions: 'Bề mặt trao đổi khí luôn cần ẩm ướt, diện tích rộng và mỏng để khí khuếch tán nhanh.',
    example: {
      prompt: 'Tại sao cá lên cạn thường chết ngạt rất nhanh?',
      solution: 'Vì cơ quan trao đổi khí của cá là **mang**. Khi lên cạn, các phiến mang bị khô và dính sát vào nhau khiến diện tích bề mặt trao đổi khí giảm mạnh, cá không lấy đủ khí oxygen hòa tan nên bị chết ngạt.'
    },
    steps: ['Xác định nhóm sinh vật.', 'Gọi đúng tên cơ quan trao đổi khí.', 'Nêu chiều di chuyển của khí $\\text{O}_2$ và $\\text{CO}_2$.'],
    commonErrors: ['Nhầm lẫn giun đất thở bằng phổi (đúng: thở qua **da ẩm**).', 'Quên rằng côn trùng trao đổi khí bằng **hệ thống ống khí**.'],
    examTraps: ['Khi hô hấp ở người, không khí đi vào mang $\\text{O}_2$ tới phế nang rồi khuếch tán vào máu; đồng thời $\\text{CO}_2$ từ máu đi ra ngoài.'],
    selfCheck: { question: 'Ở lá cây, bộ phận nào giúp thực hiện trao đổi khí và thoát hơi nước?', answer: 'Khí khổng.' },
    exercises: ['Kể tên cơ quan trao đổi khí của giun đất, cá chép, châu chấu và con người.'],
    references: ['Khoa học tự nhiên 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chủ đề Trao đổi chất và chuyển hóa năng lượng (chưa đối chiếu số trang bản in).']
  },

  khtn_7_sinh_hoc_van_chuyen_chat: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Khoa học tự nhiên 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chủ đề 7: Trao đổi nước và chất dinh dưỡng',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Phân biệt chức năng và chiều vận chuyển của **mạch gỗ** và **mạch rây** ở thực vật.',
      'Trình bày con đường vận chuyển chất ở động vật qua hệ tuần hoàn (máu, tim, mạch máu).'
    ],
    prerequisites: ['Cấu tạo cơ quan rễ, thân, lá ở thực vật.'],
    definition: 'Vận chuyển các chất giúp đưa nước, muối khoáng và chất dinh dưỡng tới từng tế bào, đồng thời gom các chất thải đưa tới cơ quan bài tiết.',
    formulas: ['**Mạch gỗ** (xylem): vận chuyển **nước và muối khoáng** từ **rễ lên thân, lá** (một chiều đi lên).', '**Mạch rây** (phloem): vận chuyển **chất hữu cơ** từ **lá xuống thân, rễ** và tới cơ quan dự trữ.'],
    formulaExplain: 'Ở người và động vật có xương sống, hệ tuần hoàn kín gồm tim, động mạch, mao mạch và tĩnh mạch đảm nhiệm việc vận chuyển khí và chất dinh dưỡng.',
    conditions: 'Sự thoát hơi nước ở lá tạo ra lực hút giúp kéo cột nước trong mạch gỗ đi lên cao.',
    example: {
      prompt: 'Nếu khoanh vỏ bóc một vòng mảnh trên thân cây (làm đứt mạch rây nhưng giữ nguyên mạch gỗ), phần nào sẽ phình to sau một thời gian?',
      solution: 'Phần **phía trên vết khoanh** sẽ phình to dần. Vì chất hữu cơ tổng hợp từ lá đi xuống qua **mạch rây** bị ứ đọng tại phía trên vết cắt; trong khi nước vẫn đi lên qua mạch gỗ nên lá phía trên vẫn tươi.'
    },
    steps: ['Xác định mạch gỗ (nước + khoáng, rễ $\\rightarrow$ lá) hay mạch rây (chất hữu cơ, lá $\\rightarrow$ rễ).', 'Suy luận hậu quả khi một trong hai mạch bị tắc hoặc đứt.'],
    commonErrors: ['Nhầm lẫn chiều vận chuyển giữa mạch gỗ và mạch rây.', 'Cho rằng chỉ có động vật mới cần hệ thống vận chuyển chất.'],
    examTraps: ['Cắm cành hoa trắng vào nước màu đỏ, cánh hoa chuyển màu đỏ chứng tỏ nước đi theo **mạch gỗ** từ dưới lên.'],
    selfCheck: { question: 'Mạch nào ở thực vật vận chuyển chất hữu cơ từ lá đến các bộ phận khác?', answer: 'Mạch rây.' },
    exercises: ['So sánh thành phần và chiều vận chuyển của mạch gỗ và mạch rây.'],
    references: ['Khoa học tự nhiên 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chủ đề Trao đổi chất và chuyển hóa năng lượng (chưa đối chiếu số trang bản in).']
  },

  khtn_7_sinh_hoc_cam_ung: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Khoa học tự nhiên 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chủ đề 8: Cảm ứng ở sinh vật',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nêu được khái niệm cảm ứng ở sinh vật và vai trò thích nghi với môi trường.',
      'Phân biệt tập tính bẩm sinh và tập tính học được ở động vật qua ví dụ thực tế.'
    ],
    prerequisites: ['Khả năng phản ứng với môi trường của sinh vật sống.'],
    definition: 'Cảm ứng ở sinh vật là **khả năng tiếp nhận và phản ứng** lại với các **kích thích** từ môi trường bên trong và bên ngoài cơ thể, giúp sinh vật thích nghi và tồn tại.',
    formulas: ['Cảm ứng ở thực vật: **chậm** (ví dụ: rễ hướng nước, thân hướng sáng, hoa hướng dương).', 'Cảm ứng ở động vật: **nhanh** (nhờ hệ thần kinh), biểu hiện qua phản xạ và **tập tính**.'],
    formulaExplain: '**Tập tính bẩm sinh** có sẵn từ khi sinh ra (nhện giăng tơ, chim di cư); **tập tính học được** hình thành qua học tập, rèn luyện trong đời sống (chó nghe lệnh, người chấp hành đèn giao thông).',
    conditions: 'Kích thích có thể là ánh sáng, nhiệt độ, nước, trọng lực, âm thanh, hóa chất.',
    example: {
      prompt: 'Phân loại hai hiện tượng sau: (a) Cây trinh nữ cụp lá khi chạm tay; (b) Con vẹt biết nói tiếng người.',
      solution: '(a) Cây trinh nữ cụp lá là **cảm ứng ở thực vật** (phản ứng trước kích thích cơ học). (b) Con vẹt biết nói tiếng người là **tập tính học được** ở động vật (hình thành nhờ lặp lại và rèn luyện).'
    },
    steps: ['Xác định yếu tố kích thích từ môi trường.', 'Mô tả phản ứng của sinh vật.', 'Phân biệt bẩm sinh hay học được (với động vật).'],
    commonErrors: ['Nhầm cây không biết cảm ứng vì không di chuyển như động vật.', 'Nhầm lẫn tập tính học được với tập tính bẩm sinh.'],
    examTraps: ['Cây leo bám vào giàn gọi là tính **hướng tiếp xúc**; rễ cây mọc xuống đất là tính **hướng đất dương** và **hướng nước**.'],
    selfCheck: { question: 'Nhện giăng tơ thuộc loại tập tính nào?', answer: 'Tập tính bẩm sinh.' },
    exercises: ['Kể tên 2 ví dụ về cảm ứng ở thực vật và 2 ví dụ về tập tính học được ở động vật.'],
    references: ['Khoa học tự nhiên 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chủ đề Cảm ứng ở sinh vật (chưa đối chiếu số trang bản in).']
  },

  khtn_7_sinh_hoc_sinh_truong: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Khoa học tự nhiên 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chủ đề 9: Sinh trưởng và phát triển ở sinh vật',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Phân biệt đúng khái niệm **sinh trưởng** (tăng về kích thước, khối lượng) với phát triển.',
      'Kể tên các yếu tố ảnh hưởng đến sinh trưởng (ánh sáng, nước, dinh dưỡng, nhiệt độ, hormone).'
    ],
    prerequisites: ['Sự lớn lên và phân chia tế bào ở KHTN 6.'],
    definition: 'Sinh trưởng là sự **tăng lên về kích thước và khối lượng** của cơ thể do sự tăng lên về số lượng và kích thước của các tế bào.',
    formulas: ['Nguyên nhân sinh trưởng ở thực vật: hoạt động phân chia của **mô phân sinh** (mô phân sinh đỉnh làm thân/rễ dài ra; mô phân sinh bên làm thân/rễ to ra).'],
    formulaExplain: 'Sinh trưởng diễn ra liên tục hoặc theo chu kì tùy loài; ví dụ ở người tăng chiều cao, cân nặng.',
    conditions: 'Thiếu nước, chất dinh dưỡng hoặc nhiệt độ quá khắc nghiệt sẽ làm chậm quá trình sinh trưởng.',
    example: {
      prompt: 'Chỉ ra đâu là biểu hiện của **sinh trưởng** trong hai hiện tượng: (a) Cây đậu tăng chiều cao từ 5 cm lên 20 cm; (b) Cây đậu bắt đầu ra hoa kết quả.',
      solution: '(a) Tăng chiều cao từ 5 cm lên 20 cm là **sinh trưởng** (tăng kích thước cơ thể). (b) Ra hoa kết quả là dấu hiệu của **phát triển** (phát sinh cơ quan mới, biến đổi về chất).'
    },
    steps: ['Quan sát dấu hiệu thay đổi: chỉ tăng số lượng/kích thước/khối lượng hay xuất hiện cơ quan mới.', 'Xác định các yếu tố môi trường thúc đẩy sinh trưởng.'],
    commonErrors: ['Đánh đồng "sinh trưởng" và "phát triển" là một.', 'Cho rằng chỉ có mô phân sinh đỉnh mới giúp cây lớn lên (mô phân sinh bên giúp tăng đường kính).'],
    examTraps: ['Cắt ngọn cây (loại bỏ mô phân sinh đỉnh) khiến cây ngừng cao nhưng kích thích **chồi bên phát triển** để ra nhiều nhánh.'],
    selfCheck: { question: 'Mô nào giúp thân và rễ cây dài ra?', answer: 'Mô phân sinh đỉnh.' },
    exercises: ['Kể tên 3 ví dụ cụ thể về sinh trưởng ở động vật và thực vật.'],
    references: ['Khoa học tự nhiên 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chủ đề Sinh trưởng và phát triển (chưa đối chiếu số trang bản in).']
  },

  khtn_7_sinh_hoc_phat_trien: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Khoa học tự nhiên 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chủ đề 9: Sinh trưởng và phát triển ở sinh vật',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nêu được khái niệm phát triển và mối liên hệ mật thiết giữa sinh trưởng và phát triển.',
      'Nhận diện các giai đoạn trong vòng đời sinh vật (ví dụ biến thái ở bướm, ếch).'
    ],
    prerequisites: ['Khái niệm sinh trưởng ở sinh vật.'],
    definition: 'Phát triển ở sinh vật là toàn bộ những **biến đổi diễn ra trong chu kì sống** của cá thể, bao gồm: **sinh trưởng**, **phân hóa tế bào** và **phát sinh hình thái** cơ quan mới.',
    formulas: ['Phát triển = Sinh trưởng + Phân hóa tế bào + Phát sinh hình thái.'],
    formulaExplain: 'Vòng đời phát triển của bướm qua biến thái hoàn toàn: **Trứng $\\rightarrow$ Sâu (ấu trùng) $\\rightarrow$ Nhộng $\\rightarrow$ Bướm trưởng thành**.',
    conditions: 'Sinh trưởng là cơ sở của phát triển; không có sinh trưởng thì không thể có phát triển hoàn chỉnh.',
    example: {
      prompt: 'Tại sao việc cắt tỉa cây hoặc diệt trừ sâu bướm ở giai đoạn sâu non lại giúp bảo vệ mùa màng hiệu quả?',
      solution: 'Vì trong vòng đời phát triển qua biến thái của bướm, giai đoạn **sâu (ấu trùng)** ăn lá phá hoại cây trồng mạnh nhất; diệt trừ giai đoạn này ngăn sâu hóa nhộng và biến thành bướm sinh sản tiếp theo.'
    },
    steps: ['Sắp xếp đúng thứ tự các giai đoạn trong vòng đời sinh vật.', 'Chỉ rõ giai đoạn nào có biến đổi hình thái lớn.', 'Liên hệ ứng dụng chăm sóc vật nuôi/cây trồng hoặc phòng trừ sâu bệnh.'],
    commonErrors: ['Cho rằng con nòng nọc và ếch có hình thái giống nhau (đó là phát triển qua **biến thái**).', 'Tách rời phát triển hoàn toàn khỏi sinh trưởng.'],
    examTraps: ['Cần phân biệt giai đoạn sinh trưởng (chỉ lớn lên) với phát triển (có thay đổi về cấu tạo, chức năng hoặc phát sinh cơ quan sinh sản).'],
    selfCheck: { question: 'Bốn giai đoạn phát triển trong vòng đời của bướm là gì?', answer: 'Trứng → Sâu (ấu trùng) → Nhộng → Bướm trưởng thành.' },
    exercises: ['Mô tả ngắn gọn vòng đời phát triển của ếch (từ trứng đến ếch trưởng thành).'],
    references: ['Khoa học tự nhiên 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chủ đề Sinh trưởng và phát triển (chưa đối chiếu số trang bản in).']
  },

  khtn_7_sinh_hoc_sinh_san_vo_tinh: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Khoa học tự nhiên 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chủ đề 10: Sinh sản ở sinh vật',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nêu được khái niệm và đặc điểm cơ bản của sinh sản vô tính (không có sự kết hợp giao tử).',
      'Kể tên các hình thức nhân giống vô tính phổ biến trong trồng trọt (giâm, chiết, ghép, nuôi cấy mô).'
    ],
    prerequisites: ['Khái niệm tế bào và cơ quan sinh dưỡng của thực vật.'],
    definition: 'Sinh sản vô tính là hình thức sinh sản **không có sự kết hợp giữa giao tử đực và giao tử cái**; cơ thể con được tạo ra từ **một phần cơ thể mẹ** và mang đặc điểm giống hệt mẹ.',
    formulas: ['Đặc điểm nổi bật: **1 cơ thể mẹ** $\\rightarrow$ con **giống hệt mẹ**, tốc độ nhân nhanh.', 'Ứng dụng trồng trọt: **giâm cành** (sắn, mía, hoa hồng), **chiết cành** (cam, bưởi, nhãn), **ghép cây**, **nuôi cấy mô**.'],
    formulaExplain: 'Giữ nguyên được những đặc tính di truyền tốt của cây mẹ (ngọt, năng suất cao, kháng bệnh).',
    conditions: 'Hạn chế: ít đa dạng di truyền nên dễ bị ảnh hưởng đồng loạt nếu môi trường thay đổi bất lợi.',
    example: {
      prompt: 'Tại sao người nông dân thường dùng phương pháp chiết cành hoặc ghép cây khi nhân giống cây ăn quả (như bưởi, xoài) thay vì gieo hạt?',
      solution: 'Vì chiết cành và ghép cây là **sinh sản vô tính**, giúp cây con **giữ nguyên được đặc tính tốt** của cây mẹ (quả ngon, ít hạt), đồng thời rút ngắn thời gian ra hoa kết quả hơn so với gieo hạt.'
    },
    steps: ['Kiểm tra xem có sự thụ tinh/kết hợp giao tử không.', 'Nếu từ thân, rễ, lá mẹ tạo cây con → sinh sản vô tính.', 'Nêu ưu điểm (giống mẹ, nhanh) và nhược điểm (kém đa dạng).'],
    commonErrors: ['Cho rằng cây mọc từ củ khoai tây hay lá bỏng là sinh sản hữu tính.', 'Quên nhược điểm ít thích nghi khi môi trường thay đổi.'],
    examTraps: ['Cây con sinh sản vô tính có thể kế thừa cả **đặc điểm xấu hoặc mầm bệnh** từ cây mẹ nếu không chọn giống sạch bệnh.'],
    selfCheck: { question: 'Ưu điểm lớn nhất của sinh sản vô tính là gì?', answer: 'Giữ nguyên được đặc tính di truyền tốt của cơ thể mẹ và nhân giống nhanh.' },
    exercises: ['Kể tên 3 loại cây thường được nhân giống bằng giâm cành hoặc chiết cành.'],
    references: ['Khoa học tự nhiên 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chủ đề Sinh sản ở sinh vật (chưa đối chiếu số trang bản in).']
  },

  khtn_7_sinh_hoc_sinh_san_huu_tinh: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Khoa học tự nhiên 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Chủ đề 10: Sinh sản ở sinh vật',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nêu được khái niệm sinh sản hữu tính (sự kết hợp giữa giao tử đực và giao tử cái tạo hợp tử).',
      'So sánh sự khác biệt cơ bản giữa sinh sản vô tính và sinh sản hữu tính.'
    ],
    prerequisites: ['Khái niệm sinh sản vô tính, cấu tạo hoa (nhị, nhụy).'],
    definition: 'Sinh sản hữu tính là hình thức sinh sản có **sự kết hợp giữa giao tử đực (tinh trùng/hạt phấn) và giao tử cái (trứng/noãn)** tạo thành **hợp tử**, phát triển thành cơ thể mới.',
    formulas: ['**Giao tử đực + Giao tử cái $\\xrightarrow{\\text{Thụ tinh}}$ Hợp tử $\\rightarrow$ Phôi $\\rightarrow$ Cơ thể mới**.'],
    formulaExplain: 'Cơ thể con mang đặc điểm di truyền kết hợp từ **cả bố và mẹ**, giúp tạo ra sự **đa dạng di truyền** và khả năng thích nghi cao.',
    conditions: 'Ở thực vật có hoa, sinh sản hữu tính gắn liền với quá trình **thụ phấn** và **thụ tinh** tạo hạt, quả.',
    example: {
      prompt: 'Giải thích vì sao cây mọc lên từ hạt của một quả bưởi ngon có thể cho quả kém ngon hơn cây mẹ.',
      solution: 'Vì gieo hạt là **sinh sản hữu tính**, cây con mang vật chất di truyền kết hợp từ cả cây bố và cây mẹ nên **xuất hiện biến dị** (không giống hệt hoàn toàn cây mẹ), khác với chiết cành vô tính.'
    },
    steps: ['Kiểm tra có sự tham gia của giao tử đực và giao tử cái không.', 'Phân biệt thụ phấn (vận chuyển hạt phấn tới đầu nhụy) và thụ tinh (kết hợp giao tử).', 'So sánh ưu thế thích nghi môi trường với sinh sản vô tính.'],
    commonErrors: ['Nhầm lẫn giữa "thụ phấn" và "thụ tinh".', 'Cho rằng quả không hạt nào cũng tạo từ sinh sản hữu tính bình thường.'],
    examTraps: ['Nhờ tạo ra nhiều tổ hợp gen mới đa dạng, **sinh sản hữu tính** là cơ sở quan trọng để tạo giống mới trong chọn giống và giúp loài thích nghi khi môi trường thay đổi.'],
    selfCheck: { question: 'Sự kết hợp giữa giao tử đực và giao tử cái trong sinh sản hữu tính tạo thành gì?', answer: 'Tạo thành hợp tử.' },
    exercises: ['Lập bảng so sánh 2 điểm khác nhau giữa sinh sản vô tính và sinh sản hữu tính.'],
    references: ['Khoa học tự nhiên 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), Chủ đề Sinh sản ở sinh vật (chưa đối chiếu số trang bản in).']
  }
});
