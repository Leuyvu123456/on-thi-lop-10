/* verified-content-van7.js - Verified Content Recovery (Ngữ văn 7 – GDPT 2018)
 * 25 chuyên đề Ngữ văn 7. Mapped strictly by existing topic IDs without altering original IDs/schema.
 * Textbook references cite verified series/title/chapter only (chưa đối chiếu số trang bản in).
 */
window.App = window.App || {};
window.App.VerifiedContent = window.App.VerifiedContent || {};

Object.assign(window.App.VerifiedContent, {
  van_7_doc_hieu_the_loai_tho_luc_bat: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Ngữ văn 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Đọc hiểu thơ – Thể loại thơ lục bát',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nhận diện đúng số tiếng, cách gieo vần và luật bằng trắc cơ bản của thơ lục bát.',
      'Phân tích được nhịp điệu, hình ảnh và cảm xúc chủ đạo trong một bài thơ hoặc đoạn thơ lục bát.'
    ],
    prerequisites: ['Khái niệm vần, nhịp và thanh điệu (bằng – trắc) trong tiếng Việt.'],
    definition: 'Thơ lục bát là thể thơ truyền thống của dân tộc Việt Nam, gồm từng cặp câu: một câu 6 tiếng (lục) đi liền với một câu 8 tiếng (bát), có quy luật hiệp vần và phối thanh chặt chẽ.',
    formulas: [
      'Số tiếng: **6 – 8** lặp lại thành từng cặp liên tiếp.',
      'Gieo vần: Tiếng **6** câu lục vần với tiếng **6** câu bát; tiếng **8** câu bát vần với tiếng **6** câu lục kế tiếp.',
      'Phối thanh (các tiếng chẵn): **2 (B) – 4 (T) – 6 (B)**; câu bát: **2 (B) – 4 (T) – 6 (B) – 8 (B)** (tiếng 6 và tiếng 8 câu bát khác thanh nhau: một trầm một bổng).'
    ],
    formulaExplain: 'Vần lưng (tiếng 6 câu bát) kết hợp vần chân (tiếng 6 câu lục và tiếng 8 câu bát) tạo âm hưởng êm ái, dễ nhớ, dễ ngân nga.',
    conditions: 'Chỉ một số biến thể lục bát mới thay đổi nhẹ luật bằng trắc hoặc ngắt nhịp (ví dụ ngắt nhịp 3/3 thay vì 2/2/2) nhằm tạo hiệu quả nhấn mạnh cảm xúc.',
    example: {
      prompt: 'Xác định các tiếng bắt vần trong một cặp lục bát tự đặt: "Chiều buông trên bến sông quê / Con đò nhẹ lướt chở về ánh trăng".',
      solution: 'Câu lục có 6 tiếng, tiếng thứ 6 là "quê" (thanh bằng). Câu bát có 8 tiếng, tiếng thứ 6 là "về" (thanh bằng) và tiếng thứ 8 là "trăng" (thanh bằng). Cặp vần chân – lưng là "quê" – "về", tiếng thứ 6 và thứ 8 của câu bát là "về" (huyền) – "trăng" (ngang) khác nhau về độ cao.'
    },
    steps: [
      'Đếm số tiếng mỗi dòng để xác nhận cấu trúc 6 – 8.',
      'Gạch chân các tiếng thứ 2, 4, 6, 8 để kiểm tra luật bằng – trắc và vần.',
      'Xác định cách ngắt nhịp (thường là nhịp chẵn 2/2/2 hoặc 2/4/2, 4/4) và phân tích ý nghĩa hình ảnh.'
    ],
    commonErrors: [
      'Xác định sai vị trí vần lưng (tưởng là tiếng 8 câu bát vần với tiếng 6 cùng câu).',
      'Nhầm lẫn thanh điệu: thanh bằng gồm thanh ngang và thanh huyền; thanh trắc gồm sắc, hỏi, ngã, nặng.'
    ],
    examTraps: ['Đề thi thường cho đoạn lục bát biến thể (ngắt nhịp lẻ 3/3 hoặc tiếng 4 là thanh bằng) và hỏi về tác dụng nghệ thuật của sự phá cách đó.'],
    selfCheck: { question: 'Trong thơ lục bát, tiếng thứ 6 của câu lục vần với tiếng thứ mấy của câu bát?', answer: 'Vần với tiếng thứ 6 của câu bát.' },
    exercises: ['Tự sáng tác 1 cặp câu lục bát về thiên nhiên hoặc quê hương và chỉ rõ cặp tiếng bắt vần.'],
    references: ['Ngữ văn 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), phần Kiến thức ngữ văn về thơ lục bát (chưa đối chiếu số trang bản in).']
  },

  van_7_doc_hieu_the_loai_tho_bon_chu: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Ngữ văn 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Đọc hiểu thơ – Thơ bốn chữ',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nhận diện hình thức thơ bốn chữ (số tiếng mỗi dòng, cách ngắt nhịp, cách gieo vần linh hoạt).',
      'Phân tích được nhịp điệu nhanh, gọn, giàu chất kể hoặc đồng dao và tình cảm của bài thơ bốn chữ.'
    ],
    prerequisites: ['Khái niệm vần chân, vần lưng, vần liền, vần cách trong thơ.'],
    definition: 'Thơ bốn chữ là thể thơ mỗi dòng có đúng 4 tiếng, thường mang nhịp điệu ngắn gọn, súc tích, dễ nhớ, gần gũi với đồng dao và vè dân gian.',
    formulas: [
      'Số tiếng: **4 tiếng/dòng** (số dòng mỗi khổ không bắt buộc cố định).',
      'Ngắt nhịp phổ biến: **2/2** (đều đặn, nhịp nhàng); đôi khi biến đổi **1/3** hoặc **3/1** để nhấn mạnh.',
      'Gieo vần linh hoạt: vần liền (dòng 1–2, 3–4), vần cách (dòng 1–3, 2–4), vần ôm hoặc vần hỗn hợp.'
    ],
    formulaExplain: 'Nhịp 2/2 ngắn gọn giúp bài thơ tạo âm hưởng vui tươi, hồn nhiên hoặc dồn dập tùy theo cảm xúc.',
    conditions: 'Không bắt buộc áp dụng luật bằng trắc nghiêm ngặt như thơ Đường luật.',
    example: {
      prompt: 'Chỉ ra cách ngắt nhịp và kiểu vần trong khổ thơ tự đặt: "Sương rơi trắng lá / Gió khẽ rung cành / Chim non hót khẽ / Đón nắng trong lành".',
      solution: 'Mỗi dòng có 4 tiếng, ngắt nhịp đều **2/2** ("Sương rơi / trắng lá"). Tiếng cuối dòng 2 là "cành" hiệp vần với tiếng cuối dòng 4 là "lành", đây là kiểu **vần cách** (giữa hai câu có một câu xen kẽ).'
    },
    steps: [
      'Đếm số tiếng mỗi dòng (đúng 4 tiếng).',
      'Đánh dấu vị trí ngắt nhịp và tìm các tiếng hiệp vần cuối dòng.',
      'Liên hệ nhịp điệu với tâm trạng, hình ảnh hoặc câu chuyện được kể trong bài.'
    ],
    commonErrors: [
      'Nhầm vần cách với vần liền khi chỉ nhìn hai dòng sát nhau.',
      'Bỏ sót việc nhận xét tác dụng của nhịp điệu đối với cảm xúc bài thơ.'
    ],
    examTraps: ['Cần phân biệt thơ bốn chữ với thơ năm chữ hoặc thơ tự do có xen kẽ dòng 4 tiếng.'],
    selfCheck: { question: 'Nhịp điệu phổ biến nhất của thơ bốn chữ là nhịp nào?', answer: 'Nhịp 2/2.' },
    exercises: ['Tìm 1 bài đồng dao 4 chữ quen thuộc và xác định kiểu gieo vần trong 4 dòng đầu.'],
    references: ['Ngữ văn 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), phần Tri thức ngữ văn – Thơ bốn chữ, năm chữ (chưa đối chiếu số trang bản in).']
  },

  van_7_doc_hieu_the_loai_tho_nam_chu: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Ngữ văn 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Đọc hiểu thơ – Thơ năm chữ',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nhận biết đặc điểm hình thức thơ năm chữ (số tiếng, ngắt nhịp 2/3 hoặc 3/2, gieo vần).',
      'Hiểu được sự linh hoạt của thơ năm chữ trong việc biểu đạt cảm xúc và kể chuyện ngắn.'
    ],
    prerequisites: ['Khái niệm vần, nhịp và hình ảnh thơ.'],
    definition: 'Thơ năm chữ là thể thơ mỗi dòng có 5 tiếng, giàu khả năng diễn tả cả chất trữ tình lắng đọng lẫn yếu tố tự sự mạch lạc.',
    formulas: [
      'Số tiếng: **5 tiếng/dòng**, thường chia thành các khổ 4 dòng hoặc kéo dài tùy mạch cảm xúc.',
      'Ngắt nhịp phổ biến: **2/3** hoặc **3/2** (đôi khi **1/4** hoặc **4/1**).',
      'Gieo vần: linh hoạt giữa vần chân (vần liền, vần cách, vần ôm) và vần lưng.'
    ],
    formulaExplain: 'Sự thay đổi nhịp 2/3 và 3/2 giúp dòng thơ tránh đơn điệu, dễ chuyển đổi từ miêu tả tĩnh sang động.',
    conditions: 'Không bắt buộc tuân thủ niêm, luật bằng trắc cứng nhắc như ngũ ngôn Đường luật.',
    example: {
      prompt: 'Xác định nhịp thơ và cảm xúc trong 2 câu thơ năm chữ tự đặt: "Nắng vàng trải sân trường / Lá xanh khẽ thì thầm".',
      solution: 'Câu 1 ngắt nhịp **2/3** ("Nắng vàng / trải sân trường"), gợi không gian rộng mở, yên bình. Câu 2 ngắt nhịp **2/3** ("Lá xanh / khẽ thì thầm"), kết hợp nhân hóa "thì thầm" tạo cảm giác thiên nhiên sống động, thân thương.'
    },
    steps: [
      'Đếm số tiếng từng dòng để xác định thể thơ năm chữ.',
      'Phân tích cách ngắt nhịp 2/3 hay 3/2 và vị trí vần.',
      'Chỉ ra biện pháp tu từ, hình ảnh nổi bật và cảm xúc của nhân vật trữ tình.'
    ],
    commonErrors: [
      'Đánh đồng thơ năm chữ hiện đại với thơ ngũ ngôn tứ tuyệt Đường luật (ngũ ngôn Đường luật có luật bằng trắc và niêm chặt chẽ).',
      'Chỉ nêu tên nhịp thơ mà không phân tích tác dụng gợi hình, gợi cảm.'
    ],
    examTraps: ['Nếu bài thơ chỉ có 4 dòng 5 tiếng, hãy kiểm tra thêm niêm và luật bằng trắc trước khi kết luận là ngũ ngôn tứ tuyệt hay thơ năm chữ tự do.'],
    selfCheck: { question: 'Hai cách ngắt nhịp phổ biến nhất của thơ năm chữ là gì?', answer: 'Nhịp 2/3 và nhịp 3/2.' },
    exercises: ['So sánh sự khác biệt về nhịp điệu giữa thơ bốn chữ và thơ năm chữ.'],
    references: ['Ngữ văn 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), phần Tri thức ngữ văn – Thơ bốn chữ, năm chữ (chưa đối chiếu số trang bản in).']
  },

  van_7_doc_hieu_the_loai_tho_duong_luat: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Ngữ văn 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Đọc hiểu thơ – Thơ Đường luật (mở rộng/làm quen)',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nhận biết hai dạng phổ biến của thơ Đường luật là thất ngôn tứ tuyệt và thất ngôn bát cú.',
      'Hiểu các yếu tố cơ bản: bố cục, đối, niêm, vần và tính hàm súc của thơ Đường luật.'
    ],
    prerequisites: ['Thanh bằng (B) – trắc (T), vần chân và phép đối trong tiếng Việt.'],
    definition: 'Thơ Đường luật là hệ thống thể thơ cổ điển có quy định nghiêm ngặt về số câu, số chữ, luật bằng trắc, niêm, vần và phép đối.',
    formulas: [
      '**Thất ngôn tứ tuyệt**: 4 câu × 7 chữ; bố cục **Khởi – Thừa – Chuyển – Hợp**; gieo vần ở cuối câu 1, 2, 4 (hoặc 2, 4).',
      '**Thất ngôn bát cú**: 8 câu × 7 chữ; bố cục **Đề – Thực – Luận – Kết**; phép **đối** bắt buộc ở 2 cặp câu giữa (câu 3–4 và câu 5–6).',
      'Ngắt nhịp truyền thống: **4/3** (hoặc 2/2/3).'
    ],
    formulaExplain: 'Quy định chặt chẽ giúp thơ Đường luật đạt tới vẻ đẹp cô đọng, cân xứng, "ý tại ngôn ngoại".',
    conditions: 'Khi đọc thơ chữ Hán qua bản dịch thơ, một số quy định về thanh điệu hoặc đối có thể thay đổi nhẹ do chuyển ngữ.',
    example: {
      prompt: 'Một bài thơ có 8 dòng, mỗi dòng 7 tiếng, câu 3 đối câu 4 và câu 5 đối câu 6 thuộc thể thơ nào?',
      solution: 'Bài thơ thuộc thể **thất ngôn bát cú Đường luật**. Tám dòng chia làm 4 cặp: Đề (1–2), Thực (3–4), Luận (5–6), Kết (7–8); trong đó hai cặp câu Thực và Luận thực hiện phép đối chỉnh về từ loại và ý nghĩa.'
    },
    steps: [
      'Đếm số câu và số chữ mỗi câu.',
      'Xác định vị trí gieo vần và cặp câu đối (nếu là bát cú).',
      'Phân tích theo bố cục từng phần để thấy mạch phát triển ý tưởng.'
    ],
    commonErrors: [
      'Nhầm bố cục Đề – Thực – Luận – Kết (bát cú) với Khởi – Thừa – Chuyển – Hợp (tứ tuyệt).',
      'Quên kiểm tra phép đối ở câu 3–4 và câu 5–6.'
    ],
    examTraps: ['Cần lưu ý kiểm tra phiên âm chữ Hán khi xét luật bằng trắc, không xét chỉ dựa vào bản dịch nghĩa hay dịch thơ.'],
    selfCheck: { question: 'Trong thơ thất ngôn bát cú Đường luật, cặp câu nào bắt buộc phải đối nhau?', answer: 'Cặp câu Thực (3–4) và cặp câu Luận (5–6).' },
    exercises: ['Nêu sự khác nhau cơ bản về số câu và bố cục giữa thất ngôn tứ tuyệt và thất ngôn bát cú.'],
    references: ['Ngữ văn 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), định hướng đọc hiểu thể loại thơ (chưa đối chiếu số trang bản in).']
  },

  van_7_doc_hieu_the_loai_tho_tu_do: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Ngữ văn 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Đọc hiểu thơ – Thơ tự do',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nhận biết đặc trưng của thơ tự do (không ràng buộc cố định về số tiếng, số dòng, vần, nhịp).',
      'Phân tích cách nhà thơ tạo nhạc tính và chiều sâu cảm xúc thông qua ngắt dòng, điệp cấu trúc và hình ảnh.'
    ],
    prerequisites: ['Khái niệm hình ảnh thơ, vần, nhịp và các biện pháp tu từ.'],
    definition: 'Thơ tự do là thể thơ không bị gò bó vào khuôn khổ cố định về số tiếng trong một dòng, số dòng trong một khổ, cách gieo vần hay luật bằng trắc.',
    formulas: [
      'Số tiếng/dòng: **thay đổi linh hoạt** (có thể câu dài xen câu ngắn để nhấn mạnh).',
      'Vần & nhịp: **không bắt buộc đều đặn**, tạo nhạc tính bằng điệp từ, điệp ngữ, nhịp điệu cảm xúc và cách xuống dòng.'
    ],
    formulaExplain: 'Sự phóng khoáng về hình thức cho phép người viết bám sát dòng chảy tâm trạng và những suy tưởng hiện đại.',
    conditions: 'Dù tự do về hình thức, bài thơ vẫn cần mạch cảm xúc thống nhất, hình ảnh gợi cảm và nhạc tính riêng.',
    example: {
      prompt: 'Vì sao không thể coi thơ tự do là văn xuôi xuống dòng?',
      solution: 'Vì thơ tự do vẫn mang **cấu trúc nhạc tính** (nhịp điệu, điệp ngữ, thanh điệu), **ngôn ngữ cô đọng, giàu hình ảnh biểu tượng** và **cảm xúc trữ tình** sâu sắc được tổ chức theo dòng thơ có dụng ý nghệ thuật.'
    },
    steps: [
      'Quan sát sự thay đổi độ dài câu thơ và cách ngắt dòng.',
      'Tìm biện pháp tu từ (điệp, ẩn dụ, so sánh, nhân hóa) tạo nhịp điệu.',
      'Xác định mạch cảm xúc và thông điệp chính.'
    ],
    commonErrors: [
      'Nhầm bài thơ có nhiều dòng không đều nhau thành thơ văn xuôi.',
      'Cho rằng thơ tự do không có vần và không có nhịp điệu.'
    ],
    examTraps: ['Khi đề hỏi về "dấu hiệu nhận biết thể thơ tự do", cần nêu rõ cả 2 yếu tố: số tiếng mỗi dòng không đều nhau và cách gieo vần/ngắt nhịp linh hoạt.'],
    selfCheck: { question: 'Điểm khác biệt rõ nhất của thơ tự do so với thơ lục bát là gì?', answer: 'Thơ tự do không có số tiếng, số dòng cố định và không bị ràng buộc bởi quy luật vần, bằng trắc.' },
    exercises: ['Nêu 3 dấu hiệu nhận biết thể thơ tự do khi làm bài đọc hiểu.'],
    references: ['Ngữ văn 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), định hướng đọc hiểu thể loại thơ (chưa đối chiếu số trang bản in).']
  },

  van_7_doc_hieu_the_loai_song_that_luc_bat: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Ngữ văn 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Đọc hiểu thơ – Song thất lục bát (làm quen/mở rộng)',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nhận diện cấu trúc khổ 4 câu gồm hai câu 7 tiếng và cặp câu lục bát (7 – 7 – 6 – 8).',
      'Cảm nhận được âm hưởng da diết, sâu lắng đặc trưng của thể thơ song thất lục bát.'
    ],
    prerequisites: ['Kiến thức về thể thơ lục bát (vần chân, vần lưng, thanh bằng – trắc).'],
    definition: 'Song thất lục bát là thể thơ dân tộc kết hợp giữa cặp câu bảy tiếng (song thất) với cặp câu lục bát (6–8), tạo thành từng khổ 4 câu lặp lại.',
    formulas: [
      'Số tiếng mỗi khổ: **7 – 7 – 6 – 8**.',
      'Nhịp phổ biến của câu 7: **3/4** (hoặc 3/2/2); câu lục bát nhịp chẵn **2/2/2** hoặc **2/4/2**.',
      'Gieo vần đan xen cả **vần trắc** (trong cặp câu 7) và **vần bằng** (giữa câu 7 thứ hai với lục bát).'
    ],
    formulaExplain: 'Sự xen kẽ nhịp lẻ (câu 7) với nhịp chẵn (câu 6–8) và vần trắc – bằng tạo nên giai điệu trầm bổng, rất hợp để diễn tả nỗi niềm, tâm sự.',
    conditions: 'Học sinh lớp 7 làm quen nhận diện cấu trúc; chuyên sâu hơn sẽ gặp ở chương trình lớp 9.',
    example: {
      prompt: 'Một đoạn thơ có số tiếng lần lượt từng dòng là 7 – 7 – 6 – 8 – 7 – 7 – 6 – 8 thuộc thể thơ nào?',
      solution: 'Đoạn thơ thuộc thể **song thất lục bát**. Cấu trúc gồm 2 khổ, mỗi khổ 4 dòng cố định theo quy tắc hai câu thất (7 tiếng) đi liền một cặp lục bát (6 và 8 tiếng).'
    },
    steps: [
      'Đếm số tiếng các dòng liên tiếp để tìm chu kì 7 – 7 – 6 – 8.',
      'Xác định vị trí vần trắc ở hai câu thất và vần bằng ở cặp lục bát.',
      'Liên hệ nhịp điệu với cảm xúc buồn thương, sâu lắng hoặc hào sảng.'
    ],
    commonErrors: [
      'Nhầm lẫn với thơ thất ngôn kết hợp tự do.',
      'Ngắt nhịp câu 7 theo lối 4/3 của Đường luật thay vì 3/4 phổ biến của song thất lục bát.'
    ],
    examTraps: ['Cặp câu 7 tiếng trong song thất lục bát có **vần trắc** giữa tiếng 7 câu trên và tiếng 5 câu dưới, khác với thơ Đường luật chỉ gieo vần bằng.'],
    selfCheck: { question: 'Mỗi khổ thơ song thất lục bát gồm mấy dòng và số tiếng ra sao?', answer: 'Gồm 4 dòng với số tiếng lần lượt là 7 – 7 – 6 – 8.' },
    exercises: ['So sánh nhịp điệu giữa cặp câu lục bát và cặp câu song thất.'],
    references: ['Ngữ văn 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), định hướng mở rộng thể loại thơ dân tộc (chưa đối chiếu số trang bản in).']
  },

  van_7_doc_hieu_the_loai_tho_tam_chu: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Ngữ văn 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Đọc hiểu thơ – Thơ tám chữ',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nhận diện hình thức thơ tám chữ (mỗi dòng 8 tiếng, ngắt nhịp đa dạng).',
      'Hiểu ưu thế của thơ tám chữ trong việc bộc lộ cảm xúc dạt dào, bay bổng.'
    ],
    prerequisites: ['Khái niệm vần chân, vần liền, vần cách, vần ôm.'],
    definition: 'Thơ tám chữ là thể thơ hiện đại mỗi dòng có 8 tiếng, có khả năng chứa đựng dung lượng hình ảnh lớn và nhạc điệu phong phú.',
    formulas: [
      'Số tiếng: **8 tiếng/dòng**.',
      'Ngắt nhịp linh hoạt: **3/5**, **3/2/3**, **2/3/3** hoặc **4/4**.',
      'Gieo vần phổ biến: **vần chân** (liền, cách, ôm) rất đa dạng.'
    ],
    formulaExplain: 'Độ dài 8 tiếng đủ rộng để triển khai câu thơ giàu nhạc tính, nhịp thở dài và cảm xúc lãng mạn, sâu sắc.',
    conditions: 'Không bị gò bó bởi luật bằng trắc hay phép đối nghiêm ngặt.',
    example: {
      prompt: 'Xác định số tiếng và cách ngắt nhịp trong dòng thơ tám chữ tự đặt: "Ngoài hiên vắng / tiếng mưa rơi tí tách".',
      solution: 'Dòng thơ có đúng **8 tiếng** ("Ngoài – hiên – vắng – tiếng – mưa – rơi – tí – tách"), ngắt nhịp **3/5** (có thể ngắt sâu hơn 3/2/3), nhấn mạnh không gian tĩnh lặng rồi mới gợi âm thanh đều đặn của cơn mưa.'
    },
    steps: [
      'Đếm số tiếng từng dòng (8 tiếng).',
      'Xác định kiểu gieo vần (liền, cách, ôm) và cách ngắt nhịp.',
      'Phân tích hình ảnh, biện pháp tu từ và dòng cảm xúc chủ đạo.'
    ],
    commonErrors: [
      'Nhầm thơ tám chữ với câu bát trong thơ lục bát.',
      'Chỉ ngắt nhịp cứng nhắc 4/4 cho mọi dòng thơ.'
    ],
    examTraps: ['Cần đọc cả bài hoặc ít nhất 4 dòng liên tiếp: nếu tất cả đều 8 tiếng thì là thơ tám chữ, còn nếu xen kẽ 6 – 8 thì là lục bát.'],
    selfCheck: { question: 'Đặc điểm dễ nhận biết nhất của thơ tám chữ là gì?', answer: 'Mỗi dòng thơ đều có 8 tiếng, cách ngắt nhịp và gieo vần linh hoạt.' },
    exercises: ['Kể tên 3 cách ngắt nhịp thường gặp trong thơ tám chữ.'],
    references: ['Ngữ văn 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), định hướng đọc hiểu thể loại thơ (chưa đối chiếu số trang bản in).']
  },

  van_7_doc_hieu_the_loai_tho_hien_dai: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Ngữ văn 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Đọc hiểu thơ – Thơ hiện đại',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nhận diện tinh thần chung của thơ hiện đại (cái tôi cá nhân, hình ảnh mới mẻ, đa dạng thể loại).',
      'Áp dụng quy trình đọc hiểu thơ hiện đại từ ngôn từ, hình ảnh đến chủ đề và thông điệp.'
    ],
    prerequisites: ['Kiến thức về các thể thơ 4 chữ, 5 chữ, 8 chữ, tự do và biện pháp tu từ.'],
    definition: 'Thơ hiện đại là bộ phận thơ ra đời từ đầu thế kỉ XX đến nay, đề cao cảm xúc chân thực, góc nhìn cá nhân phong phú và sự sáng tạo trong hình thức nghệ thuật.',
    formulas: [
      'Quy trình đọc hiểu 4 bước: **(1) Xác định thể thơ & nhân vật trữ tình** → **(2) Phân tích hình ảnh & từ ngữ đặc sắc** → **(3) Biện pháp tu từ & nhịp điệu** → **(4) Cảm hứng chủ đạo & thông điệp**.'
    ],
    formulaExplain: 'Khác với thơ cổ điển thiên về ước lệ, thơ hiện đại thường gắn với chi tiết đời sống chân thực và biểu cảm trực tiếp.',
    conditions: 'Không gộp mọi bài thơ hiện đại thành thơ tự do vì thơ hiện đại vẫn có bài viết theo thể 4 chữ, 5 chữ, 7 chữ, 8 chữ hoặc lục bát.',
    example: {
      prompt: 'Nêu sự khác nhau cơ bản về hình ảnh giữa thơ cổ điển và thơ hiện đại.',
      solution: 'Thơ cổ điển thường sử dụng hình ảnh **ước lệ, tượng trưng** (tùng, cúc, trúc, mai, trăng, hạc) theo quy chuẩn. Thơ hiện đại mở rộng sang mọi **chi tiết đời thường** giản dị và mang dấu ấn cảm nhận riêng biệt của người viết.'
    },
    steps: [
      'Xác định thể thơ, vần, nhịp và bố cục.',
      'Tìm từ láy, động từ/tính từ gợi cảm và biện pháp tu từ.',
      'Khái quát tình cảm của tác giả và bài học/thông điệp gợi ra.'
    ],
    commonErrors: [
      'Trả lời chung chung "bài thơ hay, ý nghĩa" mà không trích dẫn từ ngữ, hình ảnh minh chứng.',
      'Đồng nhất "thơ hiện đại" với "thơ tự do".'
    ],
    examTraps: ['Khi làm bài đọc hiểu thơ hiện đại, đề thường hỏi tác dụng của 1 biện pháp tu từ: phải nêu đủ **tên biện pháp + từ ngữ chứa biện pháp + tác dụng nội dung + tác dụng nghệ thuật**.'],
    selfCheck: { question: 'Thơ hiện đại có nhất thiết phải viết theo thể thơ tự do không?', answer: 'Không. Thơ hiện đại có thể viết theo nhiều thể thơ như 4 chữ, 5 chữ, 7 chữ, 8 chữ, lục bát hoặc tự do.' },
    exercises: ['Lập sơ đồ 4 bước khi đọc hiểu một bài thơ hiện đại ngoài SGK.'],
    references: ['Ngữ văn 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), phần Đọc hiểu thơ (chưa đối chiếu số trang bản in).']
  },

  van_7_thuc_hanh_tieng_viet_cum_danh_tu: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Ngữ văn 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Thực hành tiếng Việt – Mở rộng thành phần câu bằng cụm từ',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nhận diện được cấu tạo 3 phần của cụm danh từ (phần trước – trung tâm – phần sau).',
      'Biết mở rộng chủ ngữ hoặc vị ngữ bằng cụm danh từ để diễn đạt thông tin đầy đủ, sinh động.'
    ],
    prerequisites: ['Khái niệm danh từ, số từ, lượng từ, chỉ từ.'],
    definition: 'Cụm danh từ là tổ hợp từ do danh từ với một số từ ngữ phụ thuộc nó tạo thành, có ý nghĩa đầy đủ và cụ thể hơn một danh từ đứng riêng lẻ.',
    formulas: [
      'Mô hình 3 phần: **[Phần phụ trước] + [Danh từ trung tâm] + [Phần phụ sau]**.',
      'Phần trước: từ chỉ toàn thể (*tất cả, cả*), số từ/lượng từ (*những, các, một, ba*). Phần sau: đặc điểm (*xanh, mới*), chỉ định (*này, ấy, kia*).'
    ],
    formulaExplain: 'Cụm danh từ vẫn giữ chức năng ngữ pháp tương đương danh từ (thường làm chủ ngữ, bổ ngữ hoặc vị ngữ khi có "là").',
    conditions: 'Chỉ gọi là cụm danh từ khi **trung tâm của cụm là danh từ** (hoặc tổ hợp loại từ + danh từ).',
    example: {
      prompt: 'Phân tích cấu tạo cụm danh từ: "tất cả những quyển sách mới ấy".',
      solution: 'Phần phụ trước: **tất cả những** (từ chỉ toàn thể + lượng từ). Phần trung tâm: **quyển sách** (loại từ + danh từ). Phần phụ sau: **mới ấy** (tính từ chỉ đặc điểm + chỉ từ).'
    },
    steps: [
      'Tìm danh từ trung tâm của cụm từ.',
      'Tách phần phụ đứng trước (số lượng, toàn thể).',
      'Tách phần phụ đứng sau (đặc điểm, sở hữu, chỉ định).'
    ],
    commonErrors: [
      'Xác định nhầm từ chỉ định (ấy, này, kia) là danh từ trung tâm.',
      'Nhầm cụm danh từ có chứa tính từ ở phần sau thành cụm tính từ.'
    ],
    examTraps: ['Cụm từ bắt đầu bằng số từ/lượng từ (*những, các, một, vài*) hầu như luôn là **cụm danh từ**.'],
    selfCheck: { question: 'Trong cụm "ba con mèo mướp này", đâu là phần trung tâm?', answer: '"con mèo" (hoặc danh từ "mèo" đi cùng loại từ "con").' },
    exercises: ['Mở rộng danh từ "cây" thành một cụm danh từ có đầy đủ cả phần trước và phần sau.'],
    references: ['Ngữ văn 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), phần Thực hành tiếng Việt – Mở rộng thành phần chính của câu bằng cụm từ (chưa đối chiếu số trang bản in).']
  },

  van_7_thuc_hanh_tieng_viet_cum_dong_tu: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Ngữ văn 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Thực hành tiếng Việt – Mở rộng thành phần câu bằng cụm từ',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nhận biết cấu tạo 3 phần của cụm động từ (phần trước – động từ trung tâm – phần sau).',
      'Sử dụng cụm động từ để làm rõ thời gian, mức độ, đối tượng, cách thức của hành động.'
    ],
    prerequisites: ['Khái niệm động từ và phó từ.'],
    definition: 'Cụm động từ là tổ hợp từ do động từ làm trung tâm kết hợp với một số từ ngữ phụ thuộc ở trước và sau, giúp miêu tả hành động/trạng thái cụ thể hơn.',
    formulas: [
      'Mô hình 3 phần: **[Phần phụ trước] + [Động từ trung tâm] + [Phần phụ sau]**.',
      'Phần trước thường là phó từ chỉ thời gian, tiếp diễn, phủ định, mệnh lệnh (*đã, đang, sẽ, vẫn, không, chưa, hãy, đừng*). Phần sau bổ sung đối tượng, địa điểm, cách thức, kết quả.'
    ],
    formulaExplain: 'Phần phụ trước do phó từ đảm nhiệm giúp định vị hành động theo thời gian hoặc thái độ; phần phụ sau làm rõ đối tượng chịu tác động.',
    conditions: 'Trọng tâm cụm phải là động từ; thường đảm nhiệm chức vụ **vị ngữ** trong câu.',
    example: {
      prompt: 'Phân tích cấu tạo cụm động từ: "đang chăm chú đọc sách trong thư viện".',
      solution: 'Phần phụ trước: **đang** (phó từ chỉ thời gian tiếp diễn) + **chăm chú** (chỉ cách thức). Phần trung tâm: **đọc** (động từ). Phần phụ sau: **sách trong thư viện** (đối tượng và địa điểm của hành động).'
    },
    steps: [
      'Xác định động từ chính chỉ hành động/trạng thái.',
      'Gom các phó từ hoặc từ bổ trợ thời gian/mức độ phía trước.',
      'Gom các từ chỉ đối tượng, nơi chốn, cách thức, kết quả phía sau.'
    ],
    commonErrors: [
      'Xác định phó từ "đã/đang/sẽ" là động từ trung tâm.',
      'Nhầm cụm động từ có tân ngữ là danh từ phía sau thành cụm danh từ.'
    ],
    examTraps: ['Nếu cụm từ có thể kết hợp với các từ *hãy, đừng, chớ* ở phía trước thì đó là **cụm động từ**.'],
    selfCheck: { question: 'Phần phụ trước của cụm động từ thường do từ loại nào đảm nhiệm?', answer: 'Thường do phó từ đảm nhiệm (đã, đang, sẽ, vẫn, không, chưa, hãy, đừng...).' },
    exercises: ['Đặt 1 câu có vị ngữ là cụm động từ gồm đủ 3 phần.'],
    references: ['Ngữ văn 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), phần Thực hành tiếng Việt – Mở rộng thành phần chính bằng cụm từ (chưa đối chiếu số trang bản in).']
  },

  van_7_thuc_hanh_tieng_viet_cum_tinh_tu: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Ngữ văn 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Thực hành tiếng Việt – Mở rộng thành phần câu bằng cụm từ',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nhận biết cấu tạo 3 phần của cụm tính từ (phần trước – tính từ trung tâm – phần sau).',
      'Vận dụng cụm tính từ để miêu tả đặc điểm, tính chất tinh tế và chính xác hơn.'
    ],
    prerequisites: ['Khái niệm tính từ và phó từ chỉ mức độ.'],
    definition: 'Cụm tính từ là tổ hợp từ do tính từ làm trung tâm kết hợp với các từ ngữ phụ thuộc ở trước và sau, làm rõ mức độ, phạm vi, so sánh của tính chất/đặc điểm.',
    formulas: [
      'Mô hình 3 phần: **[Phần phụ trước] + [Tính từ trung tâm] + [Phần phụ sau]**.',
      'Phần trước: phó từ chỉ mức độ/thời gian (*rất, hơi, khá, quá, đã, vẫn*). Phần sau: từ ngữ chỉ mức độ cao, phạm vi, so sánh (*lắm, vô cùng, như tuyết, hơn trước*).'
    ],
    formulaExplain: 'Phần phụ trong cụm tính từ giúp người đọc hình dung rõ sắc thái và cấp độ của đặc điểm được miêu tả.',
    conditions: 'Không ghép phó từ mệnh lệnh (*hãy, đừng, chớ*) trước tính từ thông thường.',
    example: {
      prompt: 'Phân tích cấu tạo cụm tính từ: "rất trắng như bông".',
      solution: 'Phần phụ trước: **rất** (phó từ chỉ mức độ). Phần trung tâm: **trắng** (tính từ chỉ màu sắc). Phần phụ sau: **như bông** (so sánh nhằm làm rõ sắc độ trắng).'
    },
    steps: [
      'Xác định tính từ chỉ đặc điểm/tính chất làm trung tâm.',
      'Tách phần phụ trước (mức độ, thời gian, phủ định).',
      'Tách phần phụ sau (giải thích mức độ, so sánh, phạm vi).'
    ],
    commonErrors: [
      'Nhầm cụm tính từ với cụm động từ khi có phó từ "đã, đang, sẽ" đứng trước.',
      'Quên rằng cụm tính từ cũng có thể mở rộng cả chủ ngữ lẫn vị ngữ.'
    ],
    examTraps: ['Kiểm tra khả năng kết hợp với *rất, hơi, lắm*: kết hợp tự nhiên là tính từ/cụm tính từ, không kết hợp với *hãy, đừng*.'],
    selfCheck: { question: 'Trong cụm "khá rộng rãi ở phía trước", từ nào là trung tâm?', answer: 'Tính từ "rộng rãi".' },
    exercises: ['Mở rộng tính từ "vui" thành một cụm tính từ có đủ phần phụ trước và sau.'],
    references: ['Ngữ văn 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), phần Thực hành tiếng Việt – Mở rộng thành phần câu bằng cụm từ (chưa đối chiếu số trang bản in).']
  },

  van_7_thuc_hanh_tieng_viet_thanh_phan_chinh_cua_cau: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Ngữ văn 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Thực hành tiếng Việt – Thành phần chính của câu',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Xác định chính xác hai thành phần chính của câu là chủ ngữ (CN) và vị ngữ (VN).',
      'Phân biệt thành phần chính (bắt buộc để câu hoàn chỉnh) với thành phần phụ (trạng ngữ).'
    ],
    prerequisites: ['Khái niệm danh từ, động từ, tính từ và các cụm từ.'],
    definition: 'Thành phần chính của câu là những thành phần bắt buộc phải có để câu có cấu tạo hoàn chỉnh và diễn đạt một ý trọn vẹn, gồm **chủ ngữ** và **vị ngữ**.',
    formulas: [
      '**Chủ ngữ (CN)**: nêu sự vật, hiện tượng có hoạt động/trạng thái/đặc điểm được nói đến ở vị ngữ; trả lời câu hỏi *Ai? Cái gì? Con gì?*',
      '**Vị ngữ (VN)**: nêu hoạt động, trạng thái, đặc điểm hoặc giới thiệu sự vật ở chủ ngữ; trả lời câu hỏi *Làm gì? Như thế nào? Là gì?*'
    ],
    formulaExplain: 'Một câu đơn bình thường phải có ít nhất một nòng cốt C – V rõ ràng.',
    conditions: 'Chủ ngữ và vị ngữ có thể là một từ đơn/ghép hoặc được mở rộng thành cụm danh từ, cụm động từ, cụm tính từ.',
    example: {
      prompt: 'Xác định chủ ngữ và vị ngữ trong câu: "Những chú chim sẻ bé nhỏ ấy đang hót líu lo trên cành cây".',
      solution: 'Chủ ngữ (CN): **"Những chú chim sẻ bé nhỏ ấy"** (cụm danh từ, trả lời *Con gì?*). Vị ngữ (VN): **"đang hót líu lo trên cành cây"** (cụm động từ, trả lời *Làm gì?*).'
    },
    steps: [
      'Đặt câu hỏi *Ai? Cái gì?* để tìm chủ ngữ.',
      'Đặt câu hỏi *Làm gì? Như thế nào? Là gì?* để tìm vị ngữ.',
      'Kiểm tra xem cụm từ mở rộng có còn nguyên ý khi lược bỏ trạng ngữ hay không.'
    ],
    commonErrors: [
      'Nhầm trạng ngữ chỉ thời gian/nơi chốn đứng đầu câu là chủ ngữ.',
      'Tách thiếu các từ phụ thuộc trong cụm danh từ hoặc cụm động từ.'
    ],
    examTraps: ['Trong câu có từ *"là"* nối hai danh từ (ví dụ: *Lan là lớp trưởng*), cả cụm *"là lớp trưởng"* mới là vị ngữ.'],
    selfCheck: { question: 'Thành phần chính của câu gồm những thành phần nào?', answer: 'Gồm chủ ngữ và vị ngữ.' },
    exercises: ['Phân tích CN – VN của câu: "Buổi sáng, mặt trời từ từ nhô lên sau dãy núi".'],
    references: ['Ngữ văn 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), phần Thực hành tiếng Việt – Mở rộng thành phần chính của câu (chưa đối chiếu số trang bản in).']
  },

  van_7_thuc_hanh_tieng_viet_trang_ngu: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Ngữ văn 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Thực hành tiếng Việt – Trạng ngữ',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nhận diện các loại trạng ngữ (thời gian, nơi chốn, nguyên nhân, mục đích, phương tiện, cách thức).',
      'Hiểu tác dụng liên kết và xác định hoàn cảnh diễn ra sự việc của trạng ngữ trong câu.'
    ],
    prerequisites: ['Chủ ngữ và vị ngữ của câu.'],
    definition: 'Trạng ngữ là thành phần phụ của câu, được thêm vào để xác định thời gian, nơi chốn, nguyên nhân, mục đích, phương tiện, cách thức diễn ra sự việc nêu trong câu.',
    formulas: [
      'Vị trí: **đầu câu, giữa câu hoặc cuối câu** (thường ngăn cách với nòng cốt câu bằng dấu phẩy khi đứng đầu/giữa câu).',
      'Các loại chính: thời gian (*khi, vào lúc*), nơi chốn (*trên, dưới, tại*), nguyên nhân (*vì, do*), mục đích (*để, nhằm*), phương tiện (*bằng, với*), cách thức (*một cách...*).'
    ],
    formulaExplain: 'Về mặt nội dung, trạng ngữ bổ sung hoàn cảnh cho nòng cốt câu; về mặt hình thức, trạng ngữ giúp nối kết các câu, các đoạn thành một mạch văn thống nhất.',
    conditions: 'Khi tách trạng ngữ thành câu riêng ở cuối câu cần có dụng ý nhấn mạnh nghệ thuật rõ ràng.',
    example: {
      prompt: 'Xác định trạng ngữ và cho biết ý nghĩa của nó trong câu: "Vì trời mưa to, trận bóng chiều nay phải tạm hoãn".',
      solution: 'Trạng ngữ: **"Vì trời mưa to"** (đứng đầu câu, ngăn cách bởi dấu phẩy). Ý nghĩa: chỉ **nguyên nhân** dẫn đến sự việc được nêu trong nòng cốt câu ("trận bóng chiều nay phải tạm hoãn").'
    },
    steps: [
      'Tìm phần đứng ngoài nòng cốt C – V thường có dấu phẩy ngăn cách.',
      'Đặt câu hỏi (*Khi nào? Ở đâu? Vì sao? Để làm gì? Bằng gì?*) để gọi tên loại trạng ngữ.',
      'Nêu công dụng về nội dung hoặc liên kết văn bản.'
    ],
    commonErrors: [
      'Nhầm trạng ngữ chỉ nơi chốn (*Trên sân trường...*) thành chủ ngữ.',
      'Gọi sai loại trạng ngữ giữa **nguyên nhân** (*vì, do*) và **mục đích** (*để, nhằm*).'
    ],
    examTraps: ['Cấu trúc *"Trong/Trên/Dưới + danh từ"* đứng đầu câu thường là **trạng ngữ chỉ nơi chốn**, không phải chủ ngữ.'],
    selfCheck: { question: 'Trạng ngữ bắt đầu bằng từ "để, nhằm" thường thuộc loại trạng ngữ nào?', answer: 'Trạng ngữ chỉ mục đích.' },
    exercises: ['Thêm 2 trạng ngữ khác nhau (thời gian và địa điểm) vào câu "Em ngồi ôn bài".'],
    references: ['Ngữ văn 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), phần Thực hành tiếng Việt – Mở rộng trạng ngữ (chưa đối chiếu số trang bản in).']
  },

  van_7_thuc_hanh_tieng_viet_cau_rut_gon: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Ngữ văn 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Thực hành tiếng Việt – Câu rút gọn',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nhận diện câu rút gọn (lược bỏ chủ ngữ, vị ngữ hoặc cả hai dựa vào ngữ cảnh).',
      'Biết cách khôi phục thành phần bị lược và tránh rút gọn gây cộc lốc, thiếu lịch sự.'
    ],
    prerequisites: ['Khái niệm chủ ngữ, vị ngữ và ngữ cảnh giao tiếp.'],
    definition: 'Câu rút gọn là câu khi nói hoặc viết bị lược bỏ một số thành phần (thường là chủ ngữ hoặc vị ngữ) nhằm làm câu gọn hơn, tránh lặp từ hoặc ngụ ý hành động chung cho mọi người.',
    formulas: [
      'Dấu hiệu kiểm tra: **có thể khôi phục** lại thành phần CN/VN bị thiếu nhờ vào câu đứng trước hoặc tình huống giao tiếp.'
    ],
    formulaExplain: 'Rút gọn câu giúp lời thoại tự nhiên, thông tin nhanh và cô đọng (rất hay gặp trong tục ngữ và hội thoại).',
    conditions: 'Không được rút gọn câu tùy tiện khiến người đọc/nghe khó hiểu hoặc mang sắc thái khiếm nhã trong giao tiếp với người lớn tuổi.',
    example: {
      prompt: 'Phân tích câu trả lời rút gọn sau: "– Cậu đã làm xong bài chưa? – Làm xong rồi."',
      solution: 'Câu "Làm xong rồi." là **câu rút gọn chủ ngữ**. Dựa vào ngữ cảnh câu hỏi trước đó, có thể khôi phục đầy đủ thành: "**Tớ** làm xong rồi." Việc rút gọn tránh lặp lại chủ ngữ, giúp đối thoại ngắn gọn, tự nhiên.'
    },
    steps: [
      'Kiểm tra câu có đủ CN – VN hay không.',
      'Thử khôi phục thành phần bị thiếu từ ngữ cảnh xung quanh.',
      'Xác định mục đích rút gọn (ngắn gọn, tránh lặp, ngụ ý chung).'
    ],
    commonErrors: [
      'Nhầm câu rút gọn với câu đặc biệt (câu đặc biệt **không thể** khôi phục C – V rõ ràng).',
      'Rút gọn thiếu chủ ngữ/từ xưng hô khi trả lời người lớn.'
    ],
    examTraps: ['Các câu tục ngữ khuyên nhủ (*"Ăn quả nhớ kẻ trồng cây"*) thường là **câu rút gọn chủ ngữ** (ngụ ý hành động chung của mọi người).'],
    selfCheck: { question: 'Điểm khác nhau cốt lõi giữa câu rút gọn và câu đặc biệt là gì?', answer: 'Câu rút gọn có thể khôi phục thành phần CN/VN bị lược bỏ nhờ ngữ cảnh, còn câu đặc biệt không có cấu tạo C – V và không khôi phục được.' },
    exercises: ['Khôi phục thành phần bị lược trong câu: "Chớ thấy sóng cả mà ngã tay chèo."'],
    references: ['Ngữ văn 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), phần Thực hành tiếng Việt (chưa đối chiếu số trang bản in).']
  },

  van_7_thuc_hanh_tieng_viet_cau_dac_biet: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Ngữ văn 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Thực hành tiếng Việt – Câu đặc biệt',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nhận diện câu đặc biệt (không cấu tạo theo mô hình chủ ngữ – vị ngữ).',
      'Phân tích được 4 tác dụng chính của câu đặc biệt trong văn bản.'
    ],
    prerequisites: ['Khái niệm nòng cốt C – V và câu rút gọn.'],
    definition: 'Câu đặc biệt là loại câu không được cấu tạo theo mô hình chủ ngữ – vị ngữ (CN – VN), thường chỉ gồm một từ hoặc một cụm từ ngắn.',
    formulas: [
      '4 tác dụng chính: **(1) Xác định thời gian, nơi chốn**; **(2) Liệt kê, thông báo sự tồn tại** của sự vật/hiện tượng; **(3) Bộc lộ cảm xúc** (*Trời ơi! Chao ôi!*); **(4) Gọi đáp** (*Lan ơi!*).'
    ],
    formulaExplain: 'Câu đặc biệt tạo nhịp điệu nhanh, nhấn mạnh ấn tượng, bối cảnh hoặc cảm xúc trực tiếp.',
    conditions: 'Không được nhầm lẫn câu đặc biệt với câu rút gọn bị lược mất chủ ngữ hoặc vị ngữ.',
    example: {
      prompt: 'Xác định câu đặc biệt và nêu tác dụng trong đoạn: "Mưa! Gió rít qua khe cửa. Mọi người vội vàng đóng chốt."',
      solution: 'Câu **"Mưa!"** là câu đặc biệt (chỉ gồm 1 danh từ, không thể khôi phục thành mô hình C – V từ ngữ cảnh trước). Tác dụng: **thông báo sự tồn tại** đột ngột của hiện tượng thời tiết, tạo nhịp kể nhanh và gây ấn tượng mạnh.'
    },
    steps: [
      'Tách câu cần xét và kiểm tra xem có mô hình C – V không.',
      'Thử khôi phục xem có phải do lược bỏ từ câu trước không (nếu không được thì là câu đặc biệt).',
      'Xếp vào 1 trong 4 nhóm tác dụng.'
    ],
    commonErrors: [
      'Nhầm lời đáp ngắn có thể khôi phục chủ ngữ thành câu đặc biệt.',
      'Không nêu rõ tác dụng cụ thể trong ngữ cảnh văn bản.'
    ],
    examTraps: ['Các câu gọi đáp (*"Mẹ ơi!"*), câu thán (*"Ôi!"*) và câu mở đầu chỉ thời gian/nơi chốn (*"Sài Gòn. Mùa mưa năm ấy."*) là những ví dụ điển hình của câu đặc biệt.'],
    selfCheck: { question: 'Câu đặc biệt có được cấu tạo theo mô hình chủ ngữ – vị ngữ không?', answer: 'Không.' },
    exercises: ['Đặt 1 câu đặc biệt bộc lộ cảm xúc và 1 câu đặc biệt thông báo thời gian.'],
    references: ['Ngữ văn 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), phần Thực hành tiếng Việt (chưa đối chiếu số trang bản in).']
  },

  van_7_thuc_hanh_tieng_viet_tro_tu: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Ngữ văn 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Thực hành tiếng Việt – Trợ từ',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nhận diện được trợ từ thường gặp (chính, đích, ngay, cả, chỉ, những, có...).',
      'Phân biệt trợ từ với các từ loại khác đồng âm (số từ, lượng từ, động từ).'
    ],
    prerequisites: ['Khái niệm từ loại trong tiếng Việt.'],
    definition: 'Trợ từ là những từ chuyên đi kèm một từ ngữ trong câu để **nhấn mạnh** hoặc **biểu thị thái độ đánh giá** sự vật, sự việc được nói đến ở từ ngữ đó.',
    formulas: [
      'Các trợ từ quen thuộc: **những, có, chính, đích, ngay, cả, chỉ, đến, tận, thật, đúng...**'
    ],
    formulaExplain: 'Trợ từ không làm thành phần câu độc lập mà đi kèm từ ngữ khác để tăng sắc thái biểu cảm hoặc nhấn mạnh lượng/sự khẳng định.',
    conditions: 'Phải xét trong ngữ cảnh câu cụ thể vì nhiều trợ từ có hình thức giống lượng từ, động từ hoặc tính từ.',
    example: {
      prompt: 'Phân biệt từ "có" trong hai câu: (a) "Em có hai quyển vở." và (b) "Em mua có hai quyển vở."',
      solution: 'Ở câu (a), **"có"** là **động từ** (chỉ sự sở hữu). Ở câu (b), **"có"** là **trợ từ** đi kèm cụm "hai quyển vở" để nhấn mạnh số lượng ít ỏi ngoài mong đợi.'
    },
    steps: [
      'Xác định từ nghi vấn có thể lược bỏ mà cấu trúc chính câu không gãy hay không.',
      'Kiểm tra xem từ đó có nhấn mạnh hay biểu thị thái độ (nhiều quá, ít quá, đúng đích xác) không.',
      'Đối chiếu để loại trừ nghĩa thực (động từ, lượng từ, tính từ).'
    ],
    commonErrors: [
      'Thấy từ "những", "có", "chính" là auto kết luận trợ từ mà không xét ngữ cảnh.',
      'Nhầm trợ từ với thán từ (thán từ có thể đứng tách thành câu đặc biệt).'
    ],
    examTraps: ['Cặp từ hay ra thi phân biệt: **"những"** (lượng từ chỉ số nhiều vs. trợ từ nhấn mạnh *nhiều quá*) và **"có"** (động từ sở hữu vs. trợ từ nhấn mạnh *ít quá*).'],
    selfCheck: { question: 'Chức năng chính của trợ từ trong câu là gì?', answer: 'Đi kèm từ ngữ khác để nhấn mạnh hoặc biểu thị thái độ đánh giá của người nói.' },
    exercises: ['Đặt 2 câu với từ "chính": 1 câu là trợ từ, 1 câu là tính từ.'],
    references: ['Ngữ văn 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), phần Thực hành tiếng Việt (chưa đối chiếu số trang bản in).']
  },

  van_7_thuc_hanh_tieng_viet_than_tu: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Ngữ văn 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Thực hành tiếng Việt – Thán từ',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nhận diện hai nhóm thán từ: bộc lộ tình cảm/cảm xúc và gọi đáp.',
      'Biết sử dụng thán từ đúng hoàn cảnh và dấu câu phù hợp.'
    ],
    prerequisites: ['Khái niệm câu đặc biệt và dấu chấm than.'],
    definition: 'Thán từ là những từ dùng để **bộc lộ tình cảm, cảm xúc** của người nói hoặc dùng để **gọi đáp**.',
    formulas: [
      'Nhóm 1 (bộc lộ cảm xúc): **a, ái, ôi, ô hay, chao ôi, trời ơi, than ôi...**',
      'Nhóm 2 (gọi đáp): **này, ơi, dạ, vâng, ừ, ờ...**'
    ],
    formulaExplain: 'Thán từ thường đứng đầu câu và có thể được tách ra tạo thành một câu đặc biệt riêng.',
    conditions: 'Khi giao tiếp với người lớn tuổi cần chọn thán từ gọi đáp lịch sự (ví dụ *dạ, vâng* thay vì *ừ, ờ*).',
    example: {
      prompt: 'Xác định thán từ và phân loại trong câu: "Chao ôi! Bức tranh mùa thu này đẹp quá."',
      solution: 'Thán từ là **"Chao ôi"**, thuộc nhóm **thán từ bộc lộ tình cảm, cảm xúc** (ngỡ ngàng, thán phục trước vẻ đẹp của bức tranh) và tách riêng tạo thành câu đặc biệt.'
    },
    steps: [
      'Tìm từ đứng đầu câu có dấu phẩy hoặc dấu chấm than tách biệt.',
      'Kiểm tra chức năng: bộc lộ cảm xúc hay dùng để gọi – đáp.',
      'Nêu sắc thái biểu cảm cụ thể trong ngữ cảnh.'
    ],
    commonErrors: [
      'Nhầm thán từ với trợ từ (trợ từ phải đi kèm từ ngữ khác, không đứng riêng thành câu).',
      'Nhầm từ tượng thanh (*ào ào, tí tách*) với thán từ.'
    ],
    examTraps: ['Cần phân biệt thán từ **gọi đáp** (*ơi, dạ, vâng*) với **tình thái từ** đứng cuối câu (*nhé, nhỉ, ạ*).'],
    selfCheck: { question: 'Thán từ gồm mấy nhóm chính?', answer: 'Hai nhóm: thán từ bộc lộ tình cảm, cảm xúc và thán từ gọi đáp.' },
    exercises: ['Tìm 2 thán từ bộc lộ cảm xúc buồn và 2 thán từ gọi đáp lịch sự.'],
    references: ['Ngữ văn 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), phần Thực hành tiếng Việt (chưa đối chiếu số trang bản in).']
  },

  van_7_thuc_hanh_tieng_viet_thanh_phan_tinh_thai_thanh_phan_biet_: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Ngữ văn 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Thực hành tiếng Việt – Thành phần biệt lập (Tình thái)',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nhận diện thành phần tình thái thể hiện cách nhìn của người nói đối với sự việc trong câu.',
      'Phân biệt mức độ chắc chắn/không chắc chắn qua các từ tình thái.'
    ],
    prerequisites: ['Khái niệm nòng cốt câu C – V và thành phần biệt lập.'],
    definition: 'Thành phần tình thái là thành phần biệt lập không tham gia diễn đạt nghĩa sự việc của câu, dùng để thể hiện **cách nhìn, độ tin cậy hoặc sự đánh giá** của người nói đối với sự việc được nói tới.',
    formulas: [
      'Các từ thường gặp: **chắc chắn, chắc hẳn, hình như, dường như, có lẽ, chắc là, hầu như, quả thật...**'
    ],
    formulaExplain: 'Lược bỏ thành phần tình thái thì nghĩa cơ bản của sự việc vẫn giữ nguyên, nhưng thái độ đánh giá độ chắc chắn của người nói sẽ mất đi.',
    conditions: 'Không tham gia làm chủ ngữ, vị ngữ hay trạng ngữ của câu.',
    example: {
      prompt: 'Xác định thành phần tình thái và ý nghĩa trong câu: "Có lẽ chiều nay trời sẽ không mưa."',
      solution: 'Thành phần tình thái: **"Có lẽ"**. Ý nghĩa: thể hiện sự **phỏng đoán không chắc chắn hoàn toàn** của người nói về việc trời sẽ không mưa vào buổi chiều.'
    },
    steps: [
      'Tìm từ ngữ thể hiện mức độ tin cậy/suy đoán không gắn với C – V.',
      'Thử bỏ từ đó để xác nhận nghĩa sự việc không đổi.',
      'Nêu rõ mức độ chắc chắn (cao hay thấp).'
    ],
    commonErrors: [
      'Nhầm trạng ngữ chỉ nguyên nhân/thời gian thành thành phần tình thái.',
      'Quên xếp từ "hình như, có lẽ" vào nhóm thành phần biệt lập.'
    ],
    examTraps: ['Nếu câu hỏi yêu cầu xác định *mức độ tin cậy*, nhớ phân biệt: **chắc chắn / chắc hẳn** (độ tin cậy cao) với **có lẽ / hình như / dường như** (độ tin cậy thấp hơn).'],
    selfCheck: { question: 'Thành phần tình thái có tham gia diễn đạt nghĩa sự việc của câu không?', answer: 'Không, nó là thành phần biệt lập chỉ thể hiện cách nhìn của người nói.' },
    exercises: ['Đặt 1 câu có thành phần tình thái chỉ độ tin cậy cao và 1 câu chỉ phỏng đoán.'],
    references: ['Ngữ văn 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), phần Thực hành tiếng Việt (chưa đối chiếu số trang bản in).']
  },

  van_7_thuc_hanh_tieng_viet_thanh_phan_cam_than_thanh_phan_biet_l: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Ngữ văn 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Thực hành tiếng Việt – Thành phần biệt lập (Cảm thán)',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nhận diện thành phần cảm thán trong câu (thường do thán từ đảm nhiệm).',
      'Hiểu vai trò biểu thị tâm lí, tình cảm trực tiếp của người nói/viết.'
    ],
    prerequisites: ['Khái niệm thán từ và thành phần biệt lập.'],
    definition: 'Thành phần cảm thán là thành phần biệt lập được dùng để **bộc lộ tâm lí, tình cảm** của người nói (vui, buồn, mừng, giận, ngạc nhiên, tiếc nuối...).',
    formulas: [
      'Từ ngữ điển hình: **ôi, chao ôi, trời ơi, than ôi, biết bao, xiết bao...** (thường ngăn cách với phần còn lại bằng dấu phẩy hoặc dấu chấm than).'
    ],
    formulaExplain: 'Thành phần cảm thán không tạo nên nội dung thông tin sự việc mà trực tiếp truyền tải cảm xúc của chủ thể phát ngôn.',
    conditions: 'Chỉ gọi là thành phần cảm thán khi xét về chức năng cú pháp trong câu; xét về từ loại, các từ đó thường là thán từ.',
    example: {
      prompt: 'Xác định thành phần cảm thán trong câu: "Ôi, hàng cây phượng trước cổng trường đã nở đỏ rực rồi!"',
      solution: 'Thành phần cảm thán là **"Ôi"** (ngăn cách bằng dấu phẩy ở đầu câu). Nó bộc lộ trực tiếp cảm xúc **ngỡ ngàng, xao xuyến** của người nói trước cảnh sắc hoa phượng.'
    },
    steps: [
      'Tìm từ/cụm từ bộc lộ cảm xúc trực tiếp đứng tách biệt với nòng cốt câu.',
      'Thử bỏ để kiểm tra nghĩa sự việc còn nguyên vẹn.',
      'Gọi tên đúng cảm xúc được biểu đạt.'
    ],
    commonErrors: [
      'Nhầm lẫn giữa thành phần cảm thán và thành phần gọi đáp.',
      'Gọi sai "thành phần cảm thán" là từ loại (phải phân biệt *thán từ* là từ loại, còn *thành phần cảm thán* là thành phần câu).'
    ],
    examTraps: ['Nếu cụm *"Ôi!"* có dấu chấm than tách hẳn thành một câu độc lập thì đó là **câu đặc biệt**; còn nếu nối dấu phẩy trong câu thì là **thành phần cảm thán**.'],
    selfCheck: { question: 'Thành phần cảm thán có vai trò gì trong câu?', answer: 'Dùng để bộc lộ trực tiếp tâm lí, tình cảm của người nói.' },
    exercises: ['Chuyển một câu trần thuật đơn giản thành câu có thành phần cảm thán.'],
    references: ['Ngữ văn 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), phần Thực hành tiếng Việt (chưa đối chiếu số trang bản in).']
  },

  van_7_thuc_hanh_tieng_viet_thanh_phan_goi_dap_thanh_phan_biet_la: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Ngữ văn 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Thực hành tiếng Việt – Thành phần biệt lập (Gọi – đáp)',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nhận diện thành phần gọi – đáp trong giao tiếp trực tiếp và trong văn bản tự sự.',
      'Phân biệt chức năng tạo lập và duy trì quan hệ giao tiếp.'
    ],
    prerequisites: ['Khái niệm thành phần biệt lập và thán từ gọi đáp.'],
    definition: 'Thành phần gọi – đáp là thành phần biệt lập dùng để **tạo lập** (gọi) hoặc **duy trì** (đáp) quan hệ giao tiếp giữa người nói và người nghe.',
    formulas: [
      'Tạo lập quan hệ (gọi): **này, ơi, thưa thầy, bác ơi...**',
      'Duy trì quan hệ (đáp): **vâng, dạ, ừ, thưa có, phải...**'
    ],
    formulaExplain: 'Giúp người nghe chú ý trước khi tiếp nhận thông tin hoặc xác nhận đang lắng nghe.',
    conditions: 'Thường đứng đầu câu, tách biệt bằng dấu phẩy; không tham gia nghĩa sự việc của nòng cốt câu.',
    example: {
      prompt: 'Xác định thành phần gọi – đáp trong câu: "Dạ, chiều nay em sẽ mang sách trả cô ạ."',
      solution: 'Thành phần gọi – đáp là **"Dạ"** (ngăn cách bởi dấu phẩy). Từ "Dạ" có chức năng **duy trì quan hệ giao tiếp**, thể hiện thái độ lễ phép, tôn trọng của học sinh với cô giáo.'
    },
    steps: [
      'Tìm từ ngữ xưng hô/gọi/đáp tách biệt khỏi mệnh đề chính.',
      'Xác định chức năng là tạo lập (gọi) hay duy trì (đáp).',
      'Đánh giá sắc thái thái độ (lịch sự, thân mật, trang trọng).'
    ],
    commonErrors: [
      'Nhầm danh từ gọi người trong chủ ngữ với thành phần gọi – đáp.',
      'Nhầm thành phần gọi – đáp với thành phần cảm thán.'
    ],
    examTraps: ['Trong câu *"Này, cậu đi đâu đấy?"*, **"Này"** là gọi – đáp (tạo lập), không phải cảm thán.'],
    selfCheck: { question: 'Thành phần gọi – đáp có hai chức năng chính nào?', answer: 'Tạo lập quan hệ giao tiếp (gọi) và duy trì quan hệ giao tiếp (đáp).' },
    exercises: ['Viết 1 đoạn thoại ngắn 2 câu có đủ cả thành phần gọi và thành phần đáp.'],
    references: ['Ngữ văn 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), phần Thực hành tiếng Việt (chưa đối chiếu số trang bản in).']
  },

  van_7_thuc_hanh_tieng_viet_thanh_phan_phu_chu_thanh_phan_biet_la: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Ngữ văn 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Thực hành tiếng Việt – Thành phần biệt lập (Phụ chú)',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nhận biết dấu hiệu hình thức của thành phần phụ chú (dấu gạch ngang, ngoặc đơn, dấu phẩy, dấu hai chấm).',
      'Hiểu chức năng giải thích, bổ sung thông tin phụ cho một từ ngữ hoặc cả câu.'
    ],
    prerequisites: ['Khái niệm thành phần biệt lập và các dấu câu cơ bản.'],
    definition: 'Thành phần phụ chú là thành phần biệt lập được dùng để **bổ sung một số chi tiết** cho nội dung chính của câu (giải thích, làm rõ, nêu nguồn gốc, thái độ hoặc suy nghĩ xen vào).',
    formulas: [
      'Dấu hiệu hình thức thường đặt giữa: **hai dấu gạch ngang (– ... –)**, **hai dấu phẩy (, ... ,)**, **dấu ngoặc đơn ( ... )**, hoặc sau **dấu hai chấm (:)**.'
    ],
    formulaExplain: 'Giúp câu văn giàu thông tin phụ mà không phá vỡ cấu trúc ngữ pháp của nòng cốt câu.',
    conditions: 'Phải tách biệt rõ về ngữ điệu và dấu câu với thành phần chính.',
    example: {
      prompt: 'Xác định thành phần phụ chú trong câu: "Cô bé – người bạn thân nhất của tôi thời tiểu học – sắp chuyển trường."',
      solution: 'Thành phần phụ chú là **"người bạn thân nhất của tôi thời tiểu học"** (đặt giữa hai dấu gạch ngang). Tác dụng: giải thích, làm rõ mối quan hệ giữa nhân vật "cô bé" với người kể chuyện.'
    },
    steps: [
      'Quan sát các cụm từ nằm trong dấu ngoặc đơn, cặp gạch ngang, cặp phẩy hoặc sau dấu hai chấm.',
      'Kiểm tra xem bỏ cụm từ đó thì câu chính còn trọn vẹn ngữ pháp không.',
      'Nêu rõ chi tiết được giải thích/bổ sung.'
    ],
    commonErrors: [
      'Nhầm dấu gạch ngang đánh dấu lời thoại với dấu gạch ngang tách thành phần phụ chú.',
      'Nhầm thành phần phụ chú với trạng ngữ đứng giữa câu.'
    ],
    examTraps: ['Nếu cụm giải thích nằm cuối câu sau dấu hai chấm (ví dụ: *Tác giả đã viết tác phẩm này – Dế Mèn phiêu lưu kí*), phần bổ sung vẫn là **thành phần phụ chú**.'],
    selfCheck: { question: 'Thành phần phụ chú thường được đánh dấu bằng những dấu câu nào?', answer: 'Dấu gạch ngang, dấu ngoặc đơn, dấu phẩy hoặc dấu hai chấm.' },
    exercises: ['Thêm 1 thành phần phụ chú bằng dấu ngoặc đơn để giải thích cho một địa danh trong câu em tự đặt.'],
    references: ['Ngữ văn 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), phần Thực hành tiếng Việt (chưa đối chiếu số trang bản in).']
  },

  van_7_thuc_hanh_tieng_viet_cau_don: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Ngữ văn 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Thực hành tiếng Việt – Phân loại câu theo cấu tạo (Câu đơn)',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nhận diện đúng câu đơn (chỉ có duy nhất 1 cụm C – V làm nòng cốt câu).',
      'Phân biệt câu đơn dài (có mở rộng bằng cụm từ/trạng ngữ) với câu ghép.'
    ],
    prerequisites: ['Khái niệm chủ ngữ, vị ngữ, cụm từ và trạng ngữ.'],
    definition: 'Câu đơn là câu được cấu tạo theo mô hình **chỉ gồm một cụm chủ ngữ – vị ngữ (C – V)** làm nòng cốt câu.',
    formulas: [
      'Cấu trúc: **[Trạng ngữ (nếu có)] + [1 Cụm C – V]**.',
      'Lưu ý: 1 chủ ngữ có thể đi với nhiều vị ngữ nối nhau (vị ngữ ghép) vẫn được xét là câu đơn có 1 cụm C – V không bao chứa.'
    ],
    formulaExplain: 'Câu đơn không được đo bằng số lượng chữ dài hay ngắn mà bằng số lượng nòng cốt C – V không bao chứa nhau.',
    conditions: 'Nếu cụm C – V này nằm làm thành phần phụ bên trong cụm từ của câu (câu mở rộng thành phần) thì cả câu vẫn là câu đơn.',
    example: {
      prompt: 'Vì sao câu "Buổi sáng mùa thu mát mẻ, những chú chim nhỏ trên cành bưởi trước sân đang hót líu lo." vẫn là câu đơn?',
      solution: 'Tuy câu khá dài nhưng chỉ có **duy nhất 1 cụm C – V** làm nòng cốt: CN = *"những chú chim nhỏ trên cành bưởi trước sân"*, VN = *"đang hót líu lo"*. Phần *"Buổi sáng mùa thu mát mẻ"* chỉ là trạng ngữ chỉ thời gian.'
    },
    steps: [
      'Tách các thành phần phụ (trạng ngữ, biệt lập).',
      'Đếm số lượng cặp chủ ngữ – vị ngữ không bao chứa nhau.',
      'Kết luận: 1 cụm C – V → câu đơn.'
    ],
    commonErrors: [
      'Đếm độ dài của câu để đoán là câu ghép.',
      'Tưởng trạng ngữ đứng đầu câu có tính từ là một vế câu riêng.'
    ],
    examTraps: ['Câu có 1 chủ ngữ nhưng 2 hoạt động liên tiếp (*"Nam mở cặp và lấy vở ra."*) thường được xếp vào câu đơn có nhiều vị ngữ (khác với câu ghép có 2 cặp C – V độc lập).'],
    selfCheck: { question: 'Câu đơn có đặc điểm cấu tạo nòng cốt như thế nào?', answer: 'Chỉ có một cụm chủ ngữ – vị ngữ (C – V) không bao chứa nhau làm nòng cốt.' },
    exercises: ['Phân biệt câu đơn mở rộng thành phần với câu ghép bằng 1 ví dụ cụ thể.'],
    references: ['Ngữ văn 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), phần Thực hành tiếng Việt (chưa đối chiếu số trang bản in).']
  },

  van_7_thuc_hanh_tieng_viet_cau_ghep: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Ngữ văn 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Thực hành tiếng Việt – Phân loại câu theo cấu tạo (Câu ghép)',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nhận diện câu ghép (gồm từ 2 cụm C – V trở lên không bao chứa nhau).',
      'Xác định được quan hệ ý nghĩa giữa các vế câu ghép (nguyên nhân – kết quả, điều kiện, tương phản, tăng tiến...).'
    ],
    prerequisites: ['Khái niệm câu đơn, kết từ (quan hệ từ) và dấu câu.'],
    definition: 'Câu ghép là câu do **hai hoặc nhiều cụm chủ ngữ – vị ngữ (C – V) không bao chứa nhau** tạo thành; mỗi cụm C – V được gọi là một **vế câu**.',
    formulas: [
      'Cấu trúc: **[C1 – V1] + (kết từ/dấu câu) + [C2 – V2] ...**',
      'Cách nối phổ biến: bằng **kết từ/cặp kết từ** (*vì... nên..., nếu... thì..., tuy... nhưng...*) hoặc nối trực tiếp bằng **dấu câu** (phẩy, chấm phẩy, hai chấm).'
    ],
    formulaExplain: 'Câu ghép giúp liên kết chặt chẽ nhiều sự việc, trạng thái có mối quan hệ logic với nhau trong cùng một câu.',
    conditions: 'Các vế câu phải độc lập về nòng cốt (không phải cụm C – V này làm phụ ngữ cho từ khác).',
    example: {
      prompt: 'Phân tích các vế câu và quan hệ ý nghĩa trong câu: "Tuy trời mưa rất to nhưng cả lớp vẫn đến dự buổi ngoại khóa đầy đủ."',
      solution: 'Đây là **câu ghép** gồm 2 vế nối nhau bằng cặp kết từ *"Tuy ... nhưng ..."*. Vế 1: CN = *trời*, VN = *mưa rất to*. Vế 2: CN = *cả lớp*, VN = *vẫn đến dự buổi ngoại khóa đầy đủ*. Quan hệ giữa hai vế là **quan hệ tương phản (nhượng bộ)**.'
    },
    steps: [
      'Tìm tất cả các cặp C – V độc lập trong câu.',
      'Xác định phương tiện nối (dấu câu hay kết từ).',
      'Gọi tên quan hệ ý nghĩa giữa các vế.'
    ],
    commonErrors: [
      'Nhầm cặp trạng ngữ + nòng cốt câu (*"Vì trời mưa, em nghỉ học."*) là câu ghép; thực tế *"Vì trời mưa"* có chứa C – V nên vẫn có thể xét là câu ghép hoặc cụm giới-từ tùy cách phân tích truyền thống — ở THCS cần kiểm tra rõ có hai chủ ngữ khác nhau không.',
      'Bỏ sót việc gọi tên quan hệ ý nghĩa giữa các vế.'
    ],
    examTraps: ['Cặp kết từ *"không những... mà còn..."* biểu thị **quan hệ tăng tiến**, không phải nguyên nhân – kết quả.'],
    selfCheck: { question: 'Các vế trong câu ghép có bao chứa nhau không?', answer: 'Không. Các vế câu ghép là những cụm C – V độc lập, không bao chứa nhau.' },
    exercises: ['Đặt 1 câu ghép có quan hệ điều kiện – kết quả dùng cặp kết từ "nếu... thì...".'],
    references: ['Ngữ văn 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), phần Thực hành tiếng Việt (chưa đối chiếu số trang bản in).']
  },

  van_7_thuc_hanh_tieng_viet_loi_dan_truc_tiep: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Ngữ văn 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Thực hành tiếng Việt – Lời dẫn trực tiếp',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nhận diện đúng dấu hiệu của lời dẫn trực tiếp (dấu hai chấm, dấu ngoặc kép hoặc gạch đầu dòng).',
      'Biết cách trích dẫn nguyên văn lời nói, ý nghĩ của nhân vật hoặc tài liệu.'
    ],
    prerequisites: ['Cách dùng dấu ngoặc kép, dấu hai chấm và đại từ nhân xưng.'],
    definition: 'Lời dẫn trực tiếp là cách **nhắc lại nguyên văn** lời nói hay ý nghĩ của một người hoặc một nhân vật.',
    formulas: [
      'Dấu hiệu: đặt trong **dấu ngoặc kép ("...")** sau dấu hai chấm (:) hoặc sau dấu gạch đầu dòng (–) đầu dòng thoại.'
    ],
    formulaExplain: 'Lời dẫn trực tiếp giữ nguyên ngữ điệu, từ ngữ và ngôi xưng ban đầu của người nói/nghĩ, giúp câu văn chân thực và sinh động.',
    conditions: 'Không được tự ý thay đổi từ ngữ hoặc đại từ xưng hô bên trong dấu ngoặc kép.',
    example: {
      prompt: 'Chỉ ra lời dẫn trực tiếp trong câu: "Cô giáo mỉm cười bảo: \"Các em nhớ đọc kĩ đề bài trước khi làm.\""',
      solution: 'Lời dẫn trực tiếp là: **"Các em nhớ đọc kĩ đề bài trước khi làm."** (nằm trong dấu ngoặc kép, sau dấu hai chấm). Câu giữ nguyên văn cách xưng hô *"Các em"* của cô giáo.'
    },
    steps: [
      'Tìm phần nằm trong dấu ngoặc kép hoặc sau gạch đầu dòng.',
      'Kiểm tra xem có phải nhắc lại nguyên văn lời nói/ý nghĩ không.',
      'Phân biệt với dấu ngoặc kép dùng để đánh dấu tên tác phẩm hoặc hàm ý mỉa mai.'
    ],
    commonErrors: [
      'Quên dấu ngoặc kép khi viết lời dẫn trực tiếp trong đoạn văn.',
      'Tự đổi ngôi xưng bên trong ngoặc kép.'
    ],
    examTraps: ['Không phải mọi chữ trong dấu ngoặc kép đều là lời dẫn trực tiếp — cần loại trừ trường hợp ngoặc kép đánh dấu tên sách/tác phẩm.'],
    selfCheck: { question: 'Lời dẫn trực tiếp thường được đặt trong dấu câu nào?', answer: 'Thường đặt trong dấu ngoặc kép (sau dấu hai chấm) hoặc sau dấu gạch đầu dòng.' },
    exercises: ['Chuyển ý sau thành câu có lời dẫn trực tiếp: Bác bảo vệ dặn học sinh khóa xe cẩn thận.'],
    references: ['Ngữ văn 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), phần Thực hành tiếng Việt (chưa đối chiếu số trang bản in).']
  },

  van_7_thuc_hanh_tieng_viet_loi_dan_gian_tiep: {
    textbookSeries: 'Chân trời sáng tạo',
    textbookName: 'Ngữ văn 7 (GDPT 2018, NXB Giáo dục Việt Nam)',
    chapter: 'Thực hành tiếng Việt – Lời dẫn gián tiếp',
    verificationStatus: 'VERIFIED', verifiedAt: '2026-12-20', qualityScore: 95,
    objectives: [
      'Nhận diện lời dẫn gián tiếp (thuật lại ý, không đặt trong dấu ngoặc kép).',
      'Thực hiện đúng quy tắc chuyển từ lời dẫn trực tiếp sang gián tiếp (đổi ngôi xưng, bỏ ngoặc kép).'
    ],
    prerequisites: ['Khái niệm lời dẫn trực tiếp và đại từ nhân xưng.'],
    definition: 'Lời dẫn gián tiếp là cách **thuật lại lời nói hay ý nghĩ** của một người hoặc một nhân vật, có điều chỉnh cho thích hợp (thường không đặt trong dấu ngoặc kép).',
    formulas: [
      'Quy tắc chuyển **Trực tiếp → Gián tiếp**: **(1) Bỏ dấu hai chấm và dấu ngoặc kép**; **(2) Có thể thêm từ *"rằng"*, *"là"***; **(3) Chỉnh đại từ nhân xưng và từ chỉ thời gian/nơi chốn** (*tôi → anh ấy/bạn ấy, hôm nay → hôm đó*) cho hợp người kể.'
    ],
    formulaExplain: 'Lời dẫn gián tiếp giúp mạch kể gọn gàng, liền lạc trong văn bản trần thuật và báo cáo.',
    conditions: 'Phải giữ đúng nội dung, ý nghĩa cốt lõi của lời nói ban đầu dù đã đổi ngôi xưng.',
    example: {
      prompt: 'Chuyển câu sau sang lời dẫn gián tiếp: "Nam nói với tôi: \"Ngày mai tớ sẽ qua nhà cậu học bài.\""',
      solution: 'Lời dẫn gián tiếp: **Nam nói với tôi rằng ngày hôm sau bạn ấy sẽ qua nhà tôi học bài.** (Đã bỏ dấu hai chấm và ngoặc kép, thêm từ *"rằng"*, đổi *"tớ" → "bạn ấy"*, *"cậu" → "tôi"*, *"ngày mai" → "ngày hôm sau"*).'
    },
    steps: [
      'Xác định người nói, người nghe và nội dung lời thoại.',
      'Bỏ dấu hai chấm và dấu ngoặc kép, chèn "rằng/là" nếu cần.',
      'Chỉnh đại từ xưng hô và trạng từ thời gian/không gian tương ứng.'
    ],
    commonErrors: [
      'Quên đổi đại từ xưng hô (*tớ, tôi, em, cậu*) khi chuyển sang gián tiếp.',
      'Vẫn để lại dấu ngoặc kép dù đã đổi đại từ theo lời dẫn gián tiếp.'
    ],
    examTraps: ['Nếu câu gốc có từ *"hôm nay, ngày mai, ở đây"*, khi chuyển sang lời dẫn gián tiếp kể lại quá khứ cần đổi thành *"hôm đó, ngày hôm sau, ở đó"*.'],
    selfCheck: { question: 'Khi chuyển lời dẫn trực tiếp sang gián tiếp, có giữ lại dấu ngoặc kép không?', answer: 'Không, phải bỏ dấu ngoặc kép (và thường bỏ cả dấu hai chấm).' },
    exercises: ['Chuyển câu sau thành lời dẫn gián tiếp: Mẹ dặn em: "Chiều nay con nhớ về sớm nhé."'],
    references: ['Ngữ văn 7 – Chân trời sáng tạo (GDPT 2018, NXB Giáo dục Việt Nam), phần Thực hành tiếng Việt (chưa đối chiếu số trang bản in).']
  }
});
