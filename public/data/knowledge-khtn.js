/* knowledge-khtn.js - Complete GDPT 2018 Grade 6-9 Knowledge Base */
window.App = window.App || {};
window.App.KnowledgeData = window.App.KnowledgeData || {};
window.App.KnowledgeData.khtn = [
  {
    "id": "khtn_6_vat_li_phep_do",
    "subject": "khtn",
    "grade": 6,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Phép đo",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Phép đo.",
      "Vận dụng chính xác Phép đo vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Đo lường là so sánh đại lượng cần đo với đơn vị đo tương ứng (chiều dài, khối lượng, thời gian, nhiệt độ).",
    "formulas": [
      "Đơn vị SI: chiều dài (**m**), khối lượng (**kg**), thời gian (**s**), nhiệt độ (**K** hoặc thông dụng **°C**)."
    ],
    "formulaExplain": "Mỗi dụng cụ đo có Giới hạn đo (**GHĐ**) và Độ chia nhỏ nhất (**ĐCNN**).",
    "conditions": "Đặt mắt vuông góc với vạch chia khi đọc kết quả để tránh sai số.",
    "example": {
      "prompt": "Đổi $2{,}5\\text{ kg}$ sang gam và $1{,}5\\text{ m}$ sang cm.",
      "solution": "$2{,}5\\text{ kg} = 2500\\text{ g}$; $1{,}5\\text{ m} = 150\\text{ cm}$."
    },
    "method": [
      "Xác định GHĐ và ĐCNN trước khi đo."
    ],
    "commonErrors": [
      "Ước lượng lệch và không đặt vạch 0 trùng đầu vật."
    ],
    "examTraps": [
      "Chọn dụng cụ đo có GHĐ hơi lớn hơn vật cần đo và ĐCNN nhỏ để chính xác."
    ],
    "memoryTip": "1 m = 100 cm; 1 kg = 1000 g; 1 phút = 60 s.",
    "selfCheck": {
      "question": "Đơn vị đo khối lượng trong hệ SI là:",
      "options": {
        "A": "mét (m)",
        "B": "kilôgam (kg)",
        "C": "giây (s)",
        "D": "lít (L)"
      },
      "answer": "B",
      "explanation": "Đơn vị chuẩn SI cho khối lượng là kilôgam."
    },
    "related": []
  },
  {
    "id": "khtn_6_vat_li_luc",
    "subject": "khtn",
    "grade": 6,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Lực",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Lực.",
      "Vận dụng chính xác Lực vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Lực là sự đẩy hoặc sự kéo của vật này lên vật khác, có thể làm vật biến đổi chuyển động hoặc biến dạng.",
    "formulas": [
      "Đơn vị đo lực là **Newton (N)**; dụng cụ đo là **lực kế**."
    ],
    "formulaExplain": "Biểu diễn lực bằng mũi tên gồm: điểm đặt, phương, chiều và độ lớn.",
    "conditions": "Hai lực cân bằng là hai lực cùng đặt lên một vật, cường độ bằng nhau, cùng phương, ngược chiều.",
    "example": {
      "prompt": "Kéo căng lò xo là tác dụng làm vật:",
      "solution": "Biến dạng."
    },
    "method": [
      "Nhớ: Lực tiếp xúc (kéo/đẩy) vs không tiếp xúc (trọng lực, lực từ)."
    ],
    "commonErrors": [
      "Nhầm lẫn giữa lực và khối lượng."
    ],
    "examTraps": [
      "Hai lực cân bằng tác dụng lên vật đang đứng yên thì vật vẫn đứng yên."
    ],
    "memoryTip": "Lực = đẩy/kéo; đơn vị Newton (N).",
    "selfCheck": {
      "question": "Dụng cụ dùng để đo lực là:",
      "options": {
        "A": "Cân đồng hồ",
        "B": "Thước thẳng",
        "C": "Lực kế",
        "D": "Nhiệt kế"
      },
      "answer": "C",
      "explanation": "Lực kế đo trực tiếp cường độ lực theo đơn vị N."
    },
    "related": []
  },
  {
    "id": "khtn_6_vat_li_trong_luong",
    "subject": "khtn",
    "grade": 6,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Trọng lượng",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Trọng lượng.",
      "Vận dụng chính xác Trọng lượng vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Trọng lượng là cường độ của trọng lực (lực hút Trái Đất) tác dụng lên một vật, đơn vị là Newton (N).",
    "formulas": [
      "Công thức liên hệ gần đúng trên mặt đất: $P = 10 \\cdot m$."
    ],
    "formulaExplain": "$P$ là trọng lượng (N), $m$ là khối lượng (kg).",
    "conditions": "Trọng lực luôn có phương thẳng đứng, chiều từ trên xuống dưới.",
    "example": {
      "prompt": "Vật có khối lượng $2{,}5\\text{ kg}$ có trọng lượng là:",
      "solution": "$P = 10 \\times 2{,}5 = 25\\text{ N}$."
    },
    "method": [
      "Luôn đổi $m$ từ gam sang kg trước khi nhân $10$."
    ],
    "commonErrors": [
      "Lấy số gam nhân trực tiếp với $10$."
    ],
    "examTraps": [
      "Khối lượng không đổi dù lên Mặt Trăng, nhưng trọng lượng thay đổi theo hành tinh."
    ],
    "memoryTip": "$P = 10m$ ($m$ tính bằng kg).",
    "selfCheck": {
      "question": "Quả cân 500 g có trọng lượng khoảng:",
      "options": {
        "A": "5 N",
        "B": "50 N",
        "C": "500 N",
        "D": "5000 N"
      },
      "answer": "A",
      "explanation": "$m = 0{,}5\\text{ kg} \\Rightarrow P = 10 \\times 0{,}5 = 5\\text{ N}$."
    },
    "related": []
  },
  {
    "id": "khtn_6_vat_li_luc_ma_sat",
    "subject": "khtn",
    "grade": 6,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Lực ma sát",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Lực ma sát.",
      "Vận dụng chính xác Lực ma sát vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Lực ma sát xuất hiện tại bề mặt tiếp xúc giữa hai vật khi chúng trượt hoặc có xu hướng trượt lên nhau, cản trở chuyển động trượt.",
    "formulas": [
      "Phân loại: ma sát nghỉ, ma sát trượt, ma sát lăn."
    ],
    "formulaExplain": "Ma sát có thể **có lợi** (giúp đi lại, phanh xe) hoặc **có hại** (mài mòn ổ trục).",
    "conditions": "Bề mặt càng nhám thì ma sát càng lớn.",
    "example": {
      "prompt": "Đế giày có rãnh sâu giúp làm gì?",
      "solution": "Tăng lực ma sát để không bị trơn trượt."
    },
    "method": [
      "Muốn giảm ma sát: tra dầu mỡ, dùng ổ bi (lăn thay trượt)."
    ],
    "commonErrors": [
      "Cho rằng lực ma sát lúc nào cũng có hại."
    ],
    "examTraps": [
      "Lực ma sát trượt luôn ngược chiều chuyển động của vật."
    ],
    "memoryTip": "Rãnh sâu → tăng ma sát; Dầu mỡ/ổ bi → giảm ma sát.",
    "selfCheck": {
      "question": "Hoạt động nào nhằm GIẢM lực ma sát?",
      "options": {
        "A": "Khắc rãnh lốp xe",
        "B": "Tra dầu vào xích xe đạp",
        "C": "Bóp phanh xe",
        "D": "Đi giày đế gai"
      },
      "answer": "B",
      "explanation": "Dầu mỡ giúp bề mặt trơn hơn, giảm ma sát."
    },
    "related": []
  },
  {
    "id": "khtn_6_vat_li_luc_dan_hoi",
    "subject": "khtn",
    "grade": 6,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Lực đàn hồi",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Lực đàn hồi.",
      "Vận dụng chính xác Lực đàn hồi vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Lực đàn hồi xuất hiện khi vật đàn hồi (lò xo, dây cao su) bị biến dạng, có xu hướng kéo vật trở về hình dạng ban đầu.",
    "formulas": [
      "Độ dãn càng lớn thì lực đàn hồi càng lớn (trong giới hạn đàn hồi)."
    ],
    "formulaExplain": "Lực kế lò xo hoạt động dựa trên sự dãn đều của lò xo.",
    "conditions": "Không kéo quá giới hạn đàn hồi làm hỏng lò xo.",
    "example": {
      "prompt": "Treo quả nặng vào lò xo, độ dài tăng từ $10$ cm lên $14$ cm. Độ dãn là:",
      "solution": "$14 - 10 = 4$ cm."
    },
    "method": [
      "Lấy chiều dài sau trừ chiều dài tự nhiên ban đầu."
    ],
    "commonErrors": [
      "Nhầm lẫn độ dài lò xo với độ dãn của lò xo."
    ],
    "examTraps": [
      "Vật không còn đàn hồi nếu bị kéo giãn vượt quá giới hạn."
    ],
    "memoryTip": "Độ dãn = $l - l_0$.",
    "selfCheck": {
      "question": "Vật nào có tính đàn hồi rõ nhất?",
      "options": {
        "A": "Viên gạch",
        "B": "Lò xo thép",
        "C": "Đất sét nhão",
        "D": "Miếng phấn"
      },
      "answer": "B",
      "explanation": "Lò xo trở lại hình dạng cũ ngay khi ngừng tác dụng lực."
    },
    "related": []
  },
  {
    "id": "khtn_6_vat_li_chuyen_hoa_nang_luong",
    "subject": "khtn",
    "grade": 6,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Chuyển hóa năng lượng",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Chuyển hóa năng lượng.",
      "Vận dụng chính xác Chuyển hóa năng lượng vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Năng lượng không tự sinh ra cũng không tự mất đi, chỉ chuyển hóa từ dạng này sang dạng khác hoặc truyền từ vật này sang vật khác.",
    "formulas": [
      "Ví dụ: Quạt điện (**Điện năng → Cơ năng + Nhiệt năng**); Đèn LED (**Điện → Quang + Nhiệt**)."
    ],
    "formulaExplain": "Năng lượng có ích là phần đúng mục đích; năng lượng hao phí thường thoát ra dưới dạng nhiệt.",
    "conditions": "Đơn vị năng lượng là Jun (**J**).",
    "example": {
      "prompt": "Trong bóng đèn điện, dạng năng lượng hao phí là:",
      "solution": "Nhiệt năng làm nóng bóng đèn."
    },
    "method": [
      "Xác định rõ dạng năng lượng đầu vào và dạng năng lượng chính muốn sử dụng."
    ],
    "commonErrors": [
      "Nghĩ rằng năng lượng dùng xong sẽ biến mất hoàn toàn."
    ],
    "examTraps": [
      "Năng lượng tái tạo: gió, mặt trời, thủy triều. Không tái tạo: than đá, dầu mỏ."
    ],
    "memoryTip": "Năng lượng được bảo toàn, chỉ đổi dạng.",
    "selfCheck": {
      "question": "Khi bật bàn là (bàn ủi) điện, điện năng chuyển hóa chủ yếu thành:",
      "options": {
        "A": "Quang năng",
        "B": "Nhiệt năng",
        "C": "Cơ năng",
        "D": "Hóa năng"
      },
      "answer": "B",
      "explanation": "Mục đích chính của bàn là là tỏa nhiệt."
    },
    "related": []
  },
  {
    "id": "khtn_7_vat_li_toc_do",
    "subject": "khtn",
    "grade": 7,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Tốc độ",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Tốc độ.",
      "Vận dụng chính xác Tốc độ để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Tốc độ cho biết mức độ nhanh hay chậm của chuyển động, đo bằng quãng đường đi được trong một đơn vị thời gian.",
    "formulas": [
      "$v = \\frac{s}{t}$; $s = v \\cdot t$; $t = \\frac{s}{v}$",
      "Đổi đơn vị: $1\\text{ m/s} = 3{,}6\\text{ km/h}$"
    ],
    "formulaExplain": "Đơn vị chuẩn SI là $\\text{m/s}$; thực tế thường dùng $\\text{km/h}$.",
    "conditions": "Đổi $s$ và $t$ về cùng hệ đơn vị trước khi tính.",
    "example": {
      "prompt": "Xe đi được $120$ km trong $2$ giờ. Tính tốc độ.",
      "solution": "$v = \\frac{120}{2} = 60\\text{ km/h}$."
    },
    "method": [
      "Từ $\\text{m/s} \\to \\text{km/h}$: nhân $3{,}6$. Chiều ngược lại chia $3{,}6$."
    ],
    "commonErrors": [
      "Lấy km chia cho phút mà vẫn ghi đơn vị km/h."
    ],
    "examTraps": [
      "Tốc độ trung bình trên cả quãng đường bằng tổng quãng đường chia tổng thời gian, **không phải** trung bình cộng hai tốc độ."
    ],
    "memoryTip": "1 m/s = 3,6 km/h; $v = s/t$.",
    "selfCheck": {
      "question": "Tốc độ $10\\text{ m/s}$ tương ứng bao nhiêu $\\text{km/h}$?",
      "options": {
        "A": "3,6 km/h",
        "B": "36 km/h",
        "C": "10 km/h",
        "D": "100 km/h"
      },
      "answer": "B",
      "explanation": "$10 \\times 3{,}6 = 36\\text{ km/h}$."
    },
    "related": []
  },
  {
    "id": "khtn_7_vat_li_do_thi_quang_duong_thoi_gian_s_t",
    "subject": "khtn",
    "grade": 7,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Đồ thị quãng đường – thời gian (s-t)",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Đồ thị quãng đường – thời gian (s-t).",
      "Vận dụng chính xác Đồ thị quãng đường – thời gian (s-t) để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Đồ thị $s - t$ biểu diễn sự phụ thuộc của quãng đường đi được $s$ vào thời gian chuyển động $t$.",
    "formulas": [
      "Độ dốc (hệ số góc) của đường thẳng cho biết tốc độ $v = \\frac{\\Delta s}{\\Delta t}$."
    ],
    "formulaExplain": "Đường thẳng dốc lên: chuyển động đều; đường nằm ngang song song trục $t$: vật đứng yên.",
    "conditions": "Đọc kĩ đơn vị ở cả hai trục tọa độ.",
    "example": {
      "prompt": "Trên đồ thị $s-t$, đoạn thẳng đi qua điểm $(2\\text{ h}; 100\\text{ km})$. Tính tốc độ.",
      "solution": "$v = \\frac{100}{2} = 50\\text{ km/h}$."
    },
    "method": [
      "Đường thẳng càng dốc đứng thì vật chuyển động càng nhanh."
    ],
    "commonErrors": [
      "Đọc nhầm trục thời gian nằm ngang với trục quãng đường thẳng đứng."
    ],
    "examTraps": [
      "Nếu có đoạn nằm ngang từ $t_1$ đến $t_2$ thì quãng đường tăng bằng 0 (vật nghỉ)."
    ],
    "memoryTip": "Nằm ngang = đứng yên; càng dốc = càng nhanh.",
    "selfCheck": {
      "question": "Đoạn nằm ngang trên đồ thị $s-t$ cho biết vật đang:",
      "options": {
        "A": "Tăng tốc",
        "B": "Đứng yên",
        "C": "Chuyển động chậm dần",
        "D": "Quay ngược lại"
      },
      "answer": "B",
      "explanation": "Quãng đường không đổi theo thời gian nghĩa là vật đứng yên."
    },
    "related": []
  },
  {
    "id": "khtn_7_vat_li_song_am",
    "subject": "khtn",
    "grade": 7,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Sóng âm",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Sóng âm.",
      "Vận dụng chính xác Sóng âm để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Sóng âm do các vật dao động phát ra, truyền được trong chất rắn, lỏng, khí (không truyền được trong chân không).",
    "formulas": [
      "Tần số $f$ (Hz) quyết định độ **cao** (bổng/trầm); Biên độ dao động quyết định độ **to** (dB)."
    ],
    "formulaExplain": "Tai người nghe được âm có tần số từ $20\\text{ Hz}$ đến $20\\,000\\text{ Hz}$.",
    "conditions": "Tốc độ truyền âm: $v_{\\text{rắn}} > v_{\\text{lỏng}} > v_{\\text{khí}}$.",
    "example": {
      "prompt": "Vì sao trong vũ trụ các phi hành gia phải nói chuyện qua bộ đàm?",
      "solution": "Vì ngoài không gian là chân không, sóng âm không truyền được."
    },
    "method": [
      "Dao động càng nhanh ($f$ lớn) → âm càng bổng; biên độ càng lớn → âm càng to."
    ],
    "commonErrors": [
      "Nhầm lẫn giữa độ to (biên độ) và độ cao (tần số)."
    ],
    "examTraps": [
      "Đơn vị tần số là Hertz (Hz); đơn vị độ to là đề-xi-ben (dB)."
    ],
    "memoryTip": "Nhanh → cao (Hz); Mạnh → to (dB).",
    "selfCheck": {
      "question": "Sóng âm KHÔNG truyền được trong môi trường nào?",
      "options": {
        "A": "Chất rắn",
        "B": "Chất lỏng",
        "C": "Không khí",
        "D": "Chân không"
      },
      "answer": "D",
      "explanation": "Không có vật chất dao động trong chân không."
    },
    "related": []
  },
  {
    "id": "khtn_7_vat_li_phan_xa_am",
    "subject": "khtn",
    "grade": 7,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Phản xạ âm",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Phản xạ âm.",
      "Vận dụng chính xác Phản xạ âm để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Phản xạ âm là hiện tượng sóng âm dội lại khi gặp mặt chắn. Tiếng vang nghe rõ khi âm phản xạ tới tai chậm hơn âm trực tiếp ít nhất $\\frac{1}{15}$ giây.",
    "formulas": [
      "Khoảng cách tối thiểu đến mặt chắn nghe tiếng vang: $d_{\\min} = \\frac{v \\cdot t}{2} \\approx 11{,}3\\text{ m}$ (trong không khí $v \\approx 340\\text{ m/s}$)."
    ],
    "formulaExplain": "Vật phản xạ âm tốt: bề mặt cứng, nhẵn (tường gạch, kim loại). Vật hấp thụ âm tốt: mềm, xốp (vải nhung, xốp).",
    "conditions": "Tính khoảng cách phải nhớ âm đi rồi quay lại ($2d = v \\cdot t$).",
    "example": {
      "prompt": "Âm phát ra chạm vách núi dội lại sau $2$ s ($v = 340\\text{ m/s}$). Vách núi cách người bao xa?",
      "solution": "$d = \\frac{340 \\cdot 2}{2} = 340\\text{ m}$."
    },
    "method": [
      "Chia 2 thời gian (hoặc quãng đường) khi bài toán có tiếng vang phản xạ."
    ],
    "commonErrors": [
      "Quên chia 2 trong công thức tính khoảng cách."
    ],
    "examTraps": [
      "Để chống ô nhiễm tiếng ồn: dùng vật liệu mềm xốp hoặc trồng cây xanh."
    ],
    "memoryTip": "Âm đi và về mất $t$ giây → khoảng cách $d = \\frac{vt}{2}$.",
    "selfCheck": {
      "question": "Vật nào sau đây phản xạ âm kém nhất (hấp thụ âm tốt)?",
      "options": {
        "A": "Tấm kính",
        "B": "Mặt đá hoa cương",
        "C": "Tấm xốp mềm",
        "D": "Tường bê tông"
      },
      "answer": "C",
      "explanation": "Vật mềm, xốp, bề mặt gồ ghề hấp thụ âm tốt."
    },
    "related": []
  },
  {
    "id": "khtn_7_vat_li_anh_sang",
    "subject": "khtn",
    "grade": 7,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Ánh sáng",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Ánh sáng.",
      "Vận dụng chính xác Ánh sáng để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Ánh sáng là một dạng năng lượng; trong môi trường trong suốt và đồng tính, ánh sáng truyền đi theo đường thẳng.",
    "formulas": [
      "Định luật phản xạ ánh sáng: $i' = i$ (góc phản xạ bằng góc tới) và tia phản xạ nằm trong mặt phẳng tới."
    ],
    "formulaExplain": "Góc tới $i$ là góc hợp bởi tia tới và **pháp tuyến** (đường vuông góc với gương), không phải mặt gương.",
    "conditions": "Chùm sáng song song, hội tụ, phân kì.",
    "example": {
      "prompt": "Tia tới hợp với mặt gương góc $30^\\circ$. Tính góc tới và góc phản xạ.",
      "solution": "$i = 90^\\circ - 30^\\circ = 60^\\circ \\Rightarrow i' = 60^\\circ$."
    },
    "method": [
      "Luôn vẽ pháp tuyến vuông góc tại điểm tới trước khi đo góc."
    ],
    "commonErrors": [
      "Lấy nhầm góc hợp với mặt gương làm góc tới."
    ],
    "examTraps": [
      "Nếu tia sáng chiếu vuông góc vào gương thì $i = i' = 0^\\circ$."
    ],
    "memoryTip": "Góc tới tính từ pháp tuyến, luôn $= 90^\\circ - $ góc với gương.",
    "selfCheck": {
      "question": "Tia tới vuông góc với mặt gương phẳng thì góc phản xạ bằng:",
      "options": {
        "A": "90°",
        "B": "45°",
        "C": "0°",
        "D": "180°"
      },
      "answer": "C",
      "explanation": "Tia tới trùng với pháp tuyến nên $i = i' = 0^\\circ$."
    },
    "related": []
  },
  {
    "id": "khtn_7_vat_li_guong_phang",
    "subject": "khtn",
    "grade": 7,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Gương phẳng",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Gương phẳng.",
      "Vận dụng chính xác Gương phẳng để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Gương phẳng tạo ra **ảnh ảo** không hứng được trên màn, **lớn bằng vật** và đối xứng với vật qua mặt gương.",
    "formulas": [
      "Khoảng cách từ vật đến gương bằng khoảng cách từ ảnh đến gương ($d' = d$)."
    ],
    "formulaExplain": "Khoảng cách giữa vật và ảnh là $2d$.",
    "conditions": "Mặt phẳng phản xạ phẳng, nhẵn bóng.",
    "example": {
      "prompt": "Người đứng cách gương phẳng $1{,}5$ m. Ảnh cách người bao xa?",
      "solution": "$2 \\times 1{,}5 = 3$ m."
    },
    "method": [
      "Vẽ ảnh bằng cách lấy đối xứng qua gương."
    ],
    "commonErrors": [
      "Nhầm khoảng cách từ ảnh đến gương ($d$) với khoảng cách từ ảnh đến vật ($2d$)."
    ],
    "examTraps": [
      "Ảnh qua gương phẳng bị ngược trái – phải nhưng giữ nguyên chiều trên – dưới."
    ],
    "memoryTip": "Gương phẳng: Ảnh ảo — Bằng vật — Đối xứng.",
    "selfCheck": {
      "question": "Tính chất ảnh của vật tạo bởi gương phẳng là:",
      "options": {
        "A": "Ảnh thật, bằng vật",
        "B": "Ảnh ảo, lớn hơn vật",
        "C": "Ảnh ảo, bằng vật",
        "D": "Ảnh thật, ngược chiều"
      },
      "answer": "C",
      "explanation": "Gương phẳng luôn cho ảnh ảo bằng vật."
    },
    "related": []
  },
  {
    "id": "khtn_7_vat_li_nam_cham",
    "subject": "khtn",
    "grade": 7,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Nam châm",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Nam châm.",
      "Vận dụng chính xác Nam châm để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Nam châm có khả năng hút các vật bằng sắt, thép, niken, coban. Mỗi nam châm luôn có hai cực: cực Bắc (N) và cực Nam (S).",
    "formulas": [
      "Cùng cực thì **đẩy nhau** ($N-N$, $S-S$); khác cực thì **hút nhau** ($N-S$)."
    ],
    "formulaExplain": "Lực từ mạnh nhất ở hai đầu cực của nam châm.",
    "conditions": "Nam châm tự do luôn chỉ hướng Bắc – Nam địa lí.",
    "example": {
      "prompt": "Khi đưa cực Bắc nam châm 1 lại gần cực Nam nam châm 2 thì chúng:",
      "solution": "Hút nhau (vì khác tên)."
    },
    "method": [
      "Khi gãy làm đôi, mỗi nửa lại trở thành một nam châm đủ hai cực N và S."
    ],
    "commonErrors": [
      "Nghĩ nam châm hút được nhôm, đồng."
    ],
    "examTraps": [
      "Cực Bắc địa lí gần cực Nam từ của Trái Đất."
    ],
    "memoryTip": "Cùng cực đẩy, khác cực hút.",
    "selfCheck": {
      "question": "Nam châm hút mạnh nhất các vật làm bằng:",
      "options": {
        "A": "Nhôm",
        "B": "Đồng",
        "C": "Sắt",
        "D": "Nhựa"
      },
      "answer": "C",
      "explanation": "Sắt là vật liệu từ tính mạnh."
    },
    "related": []
  },
  {
    "id": "khtn_7_vat_li_tu_truong",
    "subject": "khtn",
    "grade": 7,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Từ trường",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Từ trường.",
      "Vận dụng chính xác Từ trường để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Từ trường là không gian xung quanh nam châm (hoặc dòng điện), biểu hiện qua lực từ tác dụng lên kim nam châm đặt trong nó.",
    "formulas": [
      "Chiều đường sức từ: bên ngoài nam châm, **ra cực Bắc (N) — vào cực Nam (S)**."
    ],
    "formulaExplain": "Từ phổ là hình ảnh phân bố các mạt sắt quanh nam châm; nơi đường sức mau hơn thì từ trường mạnh hơn.",
    "conditions": "Dùng kim nam châm thử để phát hiện từ trường.",
    "example": {
      "prompt": "Từ trường Trái Đất giúp sinh vật và con người làm gì?",
      "solution": "Dùng la bàn định hướng và bảo vệ Trái Đất khỏi bức xạ có hại từ Mặt Trời."
    },
    "method": [
      "Ghi nhớ mũi tên đường sức từ luôn hướng ra N, vào S."
    ],
    "commonErrors": [
      "Nhầm chiều đường sức từ bên ngoài nam châm (viết sai ra S vào N)."
    ],
    "examTraps": [
      "Từ trường là môi trường không nhìn thấy trực tiếp bằng mắt thường."
    ],
    "memoryTip": "Ra Bắc (N) — Vào Nam (S).",
    "selfCheck": {
      "question": "Ở bên ngoài thanh nam châm, chiều đường sức từ đi từ:",
      "options": {
        "A": "Nam sang Bắc",
        "B": "Bắc sang Nam",
        "C": "Tâm ra ngoài",
        "D": "Đông sang Tây"
      },
      "answer": "B",
      "explanation": "Quy ước đi ra từ cực Bắc (N) và đi vào cực Nam (S)."
    },
    "related": []
  },
  {
    "id": "khtn_8_vat_li_khoi_luong_rieng",
    "subject": "khtn",
    "grade": 8,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Khối lượng riêng",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Khối lượng riêng.",
      "Vận dụng đúng quy tắc/công thức của Khối lượng riêng vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Khối lượng riêng ($D$) cho biết khối lượng của một đơn vị thể tích ($1\\text{ m}^3$) chất đó.",
    "formulas": [
      "$$D = \\frac{m}{V} \\quad \\Rightarrow \\quad m = D \\cdot V, \\quad V = \\frac{m}{D}$$"
    ],
    "formulaExplain": "$D$: khối lượng riêng ($\\text{kg/m}^3$ hoặc $\\text{g/cm}^3$); $m$: khối lượng; $V$: thể tích. $1\\text{ g/cm}^3 = 1000\\text{ kg/m}^3$.",
    "conditions": "Cùng hệ đơn vị trước khi tính.",
    "example": {
      "prompt": "Vật khối lượng $2\\text{ kg}$ có thể tích $0{,}001\\text{ m}^3$. Tính $D$.",
      "solution": "$D = \\frac{2}{0{,}001} = 2000\\text{ kg/m}^3$."
    },
    "method": [
      "Đổi đơn vị về kg và $\\text{m}^3$ (hoặc g và $\\text{cm}^3$) rồi thay công thức."
    ],
    "commonErrors": [
      "Nhầm lẫn $1\\text{ g/cm}^3 = 10\\text{ kg/m}^3$ (đúng là **$1000\\text{ kg/m}^3$**)."
    ],
    "examTraps": [
      "Khối lượng riêng của nước tinh khiết là $1000\\text{ kg/m}^3 = 1\\text{ g/cm}^3$."
    ],
    "memoryTip": "Khối lượng riêng: **$D = m / V$**.",
    "selfCheck": {
      "question": "Đơn vị chuẩn (SI) của khối lượng riêng là:",
      "options": {
        "A": "kg/m²",
        "B": "kg/m³",
        "C": "N/m³",
        "D": "kg·m³"
      },
      "answer": "B",
      "explanation": "Theo SI, khối lượng riêng đo bằng $\\text{kg/m}^3$."
    },
    "related": []
  },
  {
    "id": "khtn_8_vat_li_ap_suat_chat_ran",
    "subject": "khtn",
    "grade": 8,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Áp suất chất rắn",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Áp suất chất rắn.",
      "Vận dụng đúng quy tắc/công thức của Áp suất chất rắn vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Áp suất đặc trưng cho tác dụng mạnh/yếu của **áp lực** lên một đơn vị diện tích mặt bị ép.",
    "formulas": [
      "$$p = \\frac{F}{S}$$"
    ],
    "formulaExplain": "$p$: áp suất (Pa = $\\text{N/m}^2$); $F$: áp lực vuông góc (N); $S$: diện tích bị ép ($\\text{m}^2$).",
    "conditions": "Chú ý đổi diện tích về $\\text{m}^2$ ($1\\text{ cm}^2 = 10^{-4}\\text{ m}^2$).",
    "example": {
      "prompt": "Áp lực $100\\text{ N}$ tác dụng lên diện tích $0{,}5\\text{ m}^2$. Tính áp suất.",
      "solution": "$p = \\frac{100}{0{,}5} = 200\\text{ Pa}$."
    },
    "method": [
      "Muốn **tăng áp suất**: tăng $F$ hoặc giảm $S$ (như mài sắc dao). Muốn **giảm áp suất**: giảm $F$ hoặc tăng $S$ (như lốp xe tải to)."
    ],
    "commonErrors": [
      "Quên đổi $\\text{cm}^2$ sang $\\text{m}^2$."
    ],
    "examTraps": [
      "Đặt cùng 1 viên gạch theo mặt nhỏ nhất tạo áp suất lớn nhất."
    ],
    "memoryTip": "Diện tích càng **nhỏ** ($S$ bé) → áp suất càng **lớn**!",
    "selfCheck": {
      "question": "Vì sao mũi đinh thường được làm rất nhọn?",
      "options": {
        "A": "Để tăng diện tích tiếp xúc",
        "B": "Để giảm diện tích tiếp xúc, tăng áp suất",
        "C": "Để giảm trọng lượng đinh",
        "D": "Cho đẹp"
      },
      "answer": "B",
      "explanation": "Giảm $S$ giúp tăng $p = F/S$ để đóng đinh dễ dàng hơn."
    },
    "related": []
  },
  {
    "id": "khtn_8_vat_li_ap_suat_chat_long",
    "subject": "khtn",
    "grade": 8,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Áp suất chất lỏng",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Áp suất chất lỏng.",
      "Vận dụng đúng quy tắc/công thức của Áp suất chất lỏng vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Chất lỏng không chỉ gây áp suất lên đáy bình mà còn lên thành bình và **mọi hướng** bên trong lòng chất lỏng.",
    "formulas": [
      "$$p = d \\cdot h = 10 D h$$"
    ],
    "formulaExplain": "$d$: trọng lượng riêng chất lỏng ($\\text{N/m}^3$); $h$: độ sâu tính từ **mặt thoáng** xuống điểm xét (m).",
    "conditions": "Các điểm ở cùng một độ sâu trong cùng một chất lỏng tĩnh có áp suất **bằng nhau**.",
    "example": {
      "prompt": "Tính áp suất nước ($d = 10000\\text{ N/m}^3$) tại độ sâu $2\\text{ m}$.",
      "solution": "$p = 10000 \\cdot 2 = 20000\\text{ Pa}$."
    },
    "method": [
      "Luôn đo $h$ từ **mặt thoáng** đi xuống, không đo từ đáy lên."
    ],
    "commonErrors": [
      "Nhầm độ cao từ đáy lên thay vì độ sâu từ mặt thoáng xuống."
    ],
    "examTraps": [
      "Nguyên lí bình thông nhau: mực chất lỏng tĩnh luôn bằng nhau ở các nhánh."
    ],
    "memoryTip": "Càng xuống **sâu** ($h$ lớn) → áp suất nước càng **mạnh**.",
    "selfCheck": {
      "question": "Áp suất chất lỏng phụ thuộc vào hai yếu tố nào?",
      "options": {
        "A": "Hình dạng bình và thể tích",
        "B": "Trọng lượng riêng chất lỏng và độ sâu h",
        "C": "Khối lượng bình và diện tích đáy",
        "D": "Màu sắc chất lỏng"
      },
      "answer": "B",
      "explanation": "$p = d \\cdot h$ chỉ phụ thuộc $d$ và độ sâu $h$."
    },
    "related": []
  },
  {
    "id": "khtn_8_vat_li_ap_suat_khi_quyen",
    "subject": "khtn",
    "grade": 8,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Áp suất khí quyển",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Áp suất khí quyển.",
      "Vận dụng đúng quy tắc/công thức của Áp suất khí quyển vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Áp suất khí quyển là áp suất do lớp không khí bao quanh Trái Đất tác dụng lên mọi vật theo **mọi hướng**.",
    "formulas": [
      "Áp suất khí quyển tiêu chuẩn $\\approx 1\\text{ atm} \\approx 760\\text{ mmHg} \\approx 101325\\text{ Pa}$"
    ],
    "formulaExplain": "Càng lên cao, không khí càng loãng nên áp suất khí quyển càng **giảm**.",
    "conditions": "Ứng dụng: ống hút, giác hút dính tường, bình xịt, ấm rót trà có lỗ nhỏ trên nắp.",
    "example": {
      "prompt": "Vì sao khi hút sữa bằng ống hút, sữa lại dâng lên miệng?",
      "solution": "Khi hút, áp suất trong ống giảm thấp hơn áp suất khí quyển bên ngoài đẩy sữa lên."
    },
    "method": [
      "Giải thích dựa vào sự **chênh lệch áp suất** trong và ngoài."
    ],
    "commonErrors": [
      "Tưởng không khí chỉ ép xuống dưới (thực tế ép theo **mọi hướng**)."
    ],
    "examTraps": [
      "Lỗ nhỏ trên nắp ấm trà giúp không khí vào cân bằng áp suất để rót dễ."
    ],
    "memoryTip": "Khí quyển ép **mọi hướng** — lên cao thì **giảm dần**.",
    "selfCheck": {
      "question": "Càng lên cao so với mực nước biển, áp suất khí quyển sẽ:",
      "options": {
        "A": "Tăng lên",
        "B": "Giảm xuống",
        "C": "Không đổi",
        "D": "Bằng 0 ngay lập tức"
      },
      "answer": "B",
      "explanation": "Lên cao mật độ không khí giảm nên áp suất khí quyển giảm."
    },
    "related": []
  },
  {
    "id": "khtn_8_vat_li_luc_day_archimedes",
    "subject": "khtn",
    "grade": 8,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Lực đẩy Archimedes",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Lực đẩy Archimedes.",
      "Vận dụng đúng quy tắc/công thức của Lực đẩy Archimedes vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Mọi vật nhúng vào chất lỏng đều bị chất lỏng đẩy thẳng đứng từ dưới lên với một lực có độ lớn bằng trọng lượng phần chất lỏng mà vật chiếm chỗ.",
    "formulas": [
      "$$F_A = d \\cdot V$$"
    ],
    "formulaExplain": "$d$: trọng lượng riêng chất lỏng ($\\text{N/m}^3$); $V$: thể tích phần chất lỏng **bị vật chiếm chỗ** ($\\text{m}^3$).",
    "conditions": "So sánh $F_A$ và $P$: $F_A < P$ → chìm; $F_A = P$ → lơ lửng; $F_A > P$ → nổi lên.",
    "example": {
      "prompt": "Vật có $V = 0{,}002\\text{ m}^3$ nhúng chìm hoàn toàn trong nước ($d = 10000\\text{ N/m}^3$). Tính $F_A$.",
      "solution": "$F_A = 10000 \\cdot 0{,}002 = 20\\text{ N}$."
    },
    "method": [
      "Chú ý $d$ là của **chất lỏng**, còn $V$ là phần **bị chìm** của vật."
    ],
    "commonErrors": [
      "Lấy trọng lượng riêng của vật thay cho chất lỏng."
    ],
    "examTraps": [
      "Tàu thép khổng lồ nổi được nhờ cấu tạo rỗng làm tăng mạnh thể tích chiếm chỗ $V$."
    ],
    "memoryTip": "$F_A = d_{\\text{lỏng}} \\cdot V_{\\text{chìm}}$ — hướng **thẳng đứng lên**.",
    "selfCheck": {
      "question": "Vật sẽ chìm xuống đáy khi:",
      "options": {
        "A": "$P > F_A$",
        "B": "$P = F_A$",
        "C": "$P < F_A$",
        "D": "$F_A = 0$ luôn"
      },
      "answer": "A",
      "explanation": "Khi trọng lực $P$ lớn hơn lực đẩy Archimedes $F_A$, vật chìm xuống."
    },
    "related": []
  },
  {
    "id": "khtn_8_vat_li_moment_luc",
    "subject": "khtn",
    "grade": 8,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Moment lực",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Moment lực.",
      "Vận dụng đúng quy tắc/công thức của Moment lực vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Moment lực đặc trưng cho **tác dụng làm quay** của lực quanh một trục quay cố định.",
    "formulas": [
      "$$M = F \\cdot d$$"
    ],
    "formulaExplain": "$M$: moment lực ($\\text{N}\\cdot\\text{m}$); $F$: lực tác dụng (N); $d$: cánh tay đòn (m).",
    "conditions": "Cánh tay đòn $d$ là **khoảng cách vuông góc** từ trục quay đến giá của lực.",
    "example": {
      "prompt": "Tác dụng lực $10\\text{ N}$ cách bản lề cửa $0{,}8\\text{ m}$. Tính moment lực.",
      "solution": "$M = 10 \\cdot 0{,}8 = 8\\text{ N}\\cdot\\text{m}$."
    },
    "method": [
      "Tay nắm cửa luôn gắn xa bản lề để tăng $d$, giúp mở cửa nhẹ nhàng hơn."
    ],
    "commonErrors": [
      "Nhầm lẫn lực đi qua trục quay vẫn làm quay (lực qua trục có $d = 0 \\Rightarrow M = 0$)."
    ],
    "examTraps": [
      "Muốn lực tác dụng nhỏ nhất để quay vật thì đặt tay **xa trục quay nhất**."
    ],
    "memoryTip": "Moment = **Lực × Cánh tay đòn** ($d$ càng xa càng nhẹ tay).",
    "selfCheck": {
      "question": "Đơn vị của moment lực là:",
      "options": {
        "A": "N/m",
        "B": "N·m",
        "C": "kg·m",
        "D": "Pa"
      },
      "answer": "B",
      "explanation": "$M = F \\cdot d$ nên đơn vị là $\\text{N}\\cdot\\text{m}$."
    },
    "related": []
  },
  {
    "id": "khtn_8_vat_li_don_bay",
    "subject": "khtn",
    "grade": 8,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Đòn bẩy",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Đòn bẩy.",
      "Vận dụng đúng quy tắc/công thức của Đòn bẩy vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Đòn bẩy là một thanh cứng quay quanh một điểm tựa cố định $O$, giúp con người **lợi về lực** hoặc đổi hướng lực.",
    "formulas": [
      "Cân bằng đòn bẩy: $F_1 \\cdot d_1 = F_2 \\cdot d_2$"
    ],
    "formulaExplain": "Đòn bẩy loại 1 ($O$ ở giữa: kéo, bập bênh); loại 2 ($P$ ở giữa: xe rùa, kìm cắt); loại 3 ($F$ ở giữa: nhíp, cần câu).",
    "conditions": "Cánh tay đòn lực tác dụng càng dài hơn cánh tay đòn lực cản thì càng **lợi về lực**.",
    "example": {
      "prompt": "Chiếc xe rùa có điểm tựa ở bánh xe phía trước, hàng hóa ở giữa, tay cầm phía sau. Đó là đòn bẩy loại mấy?",
      "solution": "Đòn bẩy **loại 2** (giúp lợi về lực)."
    },
    "method": [
      "Xác định vị trí điểm tựa $O$ so với vật nặng và tay tác dụng."
    ],
    "commonErrors": [
      "Nhầm giữa đòn bẩy lợi lực (dài tay cầm) và đòn bẩy lợi đường đi (như nhíp)."
    ],
    "examTraps": [
      "Đòn bẩy giúp tiết kiệm **lực**, không giúp giảm **công**."
    ],
    "memoryTip": "$O$ xa tay cầm, gần vật nặng → **bẩy nhẹ tênh**!",
    "selfCheck": {
      "question": "Để nâng vật nặng tốn ít lực nhất bằng đòn bẩy, ta nên:",
      "options": {
        "A": "Đặt điểm tựa sát tay cầm",
        "B": "Đặt điểm tựa sát vật nặng",
        "C": "Đặt tay sát điểm tựa",
        "D": "Bỏ điểm tựa"
      },
      "answer": "B",
      "explanation": "Điểm tựa gần vật nặng làm cánh tay đòn phía tay cầm dài hơn → lợi lực tối đa."
    },
    "related": []
  },
  {
    "id": "khtn_8_vat_li_mach_dien",
    "subject": "khtn",
    "grade": 8,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Mạch điện",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Mạch điện.",
      "Vận dụng đúng quy tắc/công thức của Mạch điện vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Mạch điện đơn giản gồm nguồn điện (pin, ắc quy), dây dẫn, công tắc và các thiết bị tiêu thụ điện (bóng đèn, chuông...).",
    "formulas": [
      "Chiều dòng điện quy ước: từ **cực dương (+)** qua dây dẫn đến **cực âm (−)** của nguồn."
    ],
    "formulaExplain": "Biểu diễn mạch điện bằng các **kí hiệu chuẩn** giúp đọc và lắp mạch chính xác.",
    "conditions": "Dòng điện chỉ chạy qua khi mạch **kín**.",
    "example": {
      "prompt": "Khi công tắc mở, bóng đèn có sáng không?",
      "solution": "Không, vì mạch hở không có dòng điện chạy qua."
    },
    "method": [
      "Kiểm tra nguồn, công tắc đóng và dây nối kín vòng."
    ],
    "commonErrors": [
      "Vẽ nhầm chiều mũi tên dòng điện từ cực âm sang cực dương."
    ],
    "examTraps": [
      "Trong kim loại, electron tự do chạy từ cực âm sang dương (ngược chiều quy ước dòng điện)."
    ],
    "memoryTip": "Mạch kín đèn sáng — Chiều quy ước: **Dương (+) → Âm (−)**.",
    "selfCheck": {
      "question": "Theo quy ước, chiều dòng điện chạy ngoài nguồn có hướng:",
      "options": {
        "A": "Từ cực âm sang cực dương",
        "B": "Từ cực dương sang cực âm",
        "C": "Đứng yên",
        "D": "Ngẫu nhiên"
      },
      "answer": "B",
      "explanation": "Quy ước chiều dòng điện đi từ cực dương qua các thiết bị tới cực âm."
    },
    "related": []
  },
  {
    "id": "khtn_8_vat_li_cuong_do_dong_dien",
    "subject": "khtn",
    "grade": 8,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Cường độ dòng điện",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Cường độ dòng điện.",
      "Vận dụng đúng quy tắc/công thức của Cường độ dòng điện vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Cường độ dòng điện ($I$) cho biết độ **mạnh hay yếu** của dòng điện chạy qua mạch.",
    "formulas": [
      "Đơn vị: Ampe (A); $1\\text{ A} = 1000\\text{ mA}$"
    ],
    "formulaExplain": "Đo bằng **ampe kế** mắc **nối tiếp** với đoạn mạch cần đo (chốt `+` nối về phía cực dương nguồn).",
    "conditions": "Đọc đúng giới hạn đo và độ chia nhỏ nhất của ampe kế.",
    "example": {
      "prompt": "Đổi $250\\text{ mA}$ sang ampe (A).",
      "solution": "$250\\text{ mA} = 0{,}25\\text{ A}$."
    },
    "method": [
      "Nhớ: Ampe kế → mắc **nối tiếp**."
    ],
    "commonErrors": [
      "Mắc song song ampe kế vào hai đầu nguồn (gây đoản mạch nguy hiểm!)."
    ],
    "examTraps": [
      "$1\\text{ mA} = 10^{-3}\\text{ A}$."
    ],
    "memoryTip": "Đo $I$ dùng **Ampe kế** — mắc **nối tiếp**.",
    "selfCheck": {
      "question": "Ampe kế được dùng để đo đại lượng nào?",
      "options": {
        "A": "Hiệu điện thế",
        "B": "Cường độ dòng điện",
        "C": "Điện trở",
        "D": "Nhiệt độ"
      },
      "answer": "B",
      "explanation": "Ampe kế đo cường độ dòng điện, đơn vị A."
    },
    "related": []
  },
  {
    "id": "khtn_8_vat_li_hieu_dien_the",
    "subject": "khtn",
    "grade": 8,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Hiệu điện thế",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Hiệu điện thế.",
      "Vận dụng đúng quy tắc/công thức của Hiệu điện thế vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Hiệu điện thế ($U$) giữa hai đầu vật dẫn là đại lượng tạo ra dòng điện chạy qua vật dẫn đó.",
    "formulas": [
      "Đơn vị: Vôn (V); $1\\text{ kV} = 1000\\text{ V}$; $1\\text{ V} = 1000\\text{ mV}$"
    ],
    "formulaExplain": "Đo bằng **vôn kế** mắc **song song** với hai điểm cần đo.",
    "conditions": "Chốt `+` vôn kế nối về phía cực dương của nguồn.",
    "example": {
      "prompt": "Muốn đo hiệu điện thế giữa hai đầu bóng đèn, ta mắc vôn kế như thế nào?",
      "solution": "Mắc vôn kế **song song** với bóng đèn."
    },
    "method": [
      "Nhớ: Vôn kế → mắc **song song**."
    ],
    "commonErrors": [
      "Mắc nối tiếp vôn kế với bóng đèn."
    ],
    "examTraps": [
      "Pin tiểu thông thường có hiệu điện thế khoảng $1{,}5\\text{ V}$; điện lưới gia đình VN là $220\\text{ V}$."
    ],
    "memoryTip": "Đo $U$ dùng **Vôn kế** — mắc **song song**.",
    "selfCheck": {
      "question": "Dụng cụ đo hiệu điện thế là:",
      "options": {
        "A": "Ampe kế",
        "B": "Vôn kế",
        "C": "Nhiệt kế",
        "D": "Lực kế"
      },
      "answer": "B",
      "explanation": "Vôn kế đo hiệu điện thế (đơn vị V) và được mắc song song."
    },
    "related": []
  },
  {
    "id": "khtn_8_vat_li_noi_nang",
    "subject": "khtn",
    "grade": 8,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Nội năng",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Nội năng.",
      "Vận dụng đúng quy tắc/công thức của Nội năng vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Nội năng của một vật là **tổng động năng và thế năng** của các phân tử cấu tạo nên vật.",
    "formulas": [
      "Nhiệt độ vật càng cao → phân tử chuyển động càng nhanh → **nội năng càng lớn**."
    ],
    "formulaExplain": "2 cách làm biến đổi nội năng: **thực hiện công** và **truyền nhiệt**.",
    "conditions": "Nhiệt lượng là phần nội năng vật nhận thêm hoặc mất đi trong quá trình truyền nhiệt.",
    "example": {
      "prompt": "Xoa hai bàn tay vào nhau thấy ấm lên là làm tăng nội năng bằng cách nào?",
      "solution": "Bằng cách **thực hiện công** (ma sát)."
    },
    "method": [
      "Phân biệt: có lực cọ xát/va đập → thực hiện công; tiếp xúc nóng–lạnh → truyền nhiệt."
    ],
    "commonErrors": [
      "Nhầm lẫn nhiệt độ với nhiệt năng."
    ],
    "examTraps": [
      "Miếng nước đá đang tan vẫn giữ nguyên nhiệt độ $0^\\circ\\text{C}$ nhưng nội năng vẫn tăng do thu nhiệt."
    ],
    "memoryTip": "Đổi nội năng: **Công** (cọ xát/nén) hoặc **Truyền nhiệt** (hơ lửa/nhúng nước nóng).",
    "selfCheck": {
      "question": "Đun nóng ấm nước trên bếp ga là làm tăng nội năng của nước bằng cách:",
      "options": {
        "A": "Thực hiện công",
        "B": "Truyền nhiệt",
        "C": "Ma sát",
        "D": "Tạo từ trường"
      },
      "answer": "B",
      "explanation": "Nhiệt truyền từ ngọn lửa sang ấm nước."
    },
    "related": []
  },
  {
    "id": "khtn_8_vat_li_truyen_nhiet",
    "subject": "khtn",
    "grade": 8,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Truyền nhiệt",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Truyền nhiệt.",
      "Vận dụng đúng quy tắc/công thức của Truyền nhiệt vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Sự truyền nhiệt diễn ra theo **3 hình thức**: **dẫn nhiệt** (chủ yếu ở chất rắn), **đối lưu** (chất lỏng, chất khí) và **bức xạ nhiệt** (truyền qua cả chân không).",
    "formulas": [
      "Chiều truyền tự nhiên: từ vật có nhiệt độ **cao hơn** → vật có nhiệt độ **thấp hơn**."
    ],
    "formulaExplain": "Kim loại dẫn nhiệt rất tốt; không khí, xốp, gỗ, vải len dẫn nhiệt kém (cách nhiệt tốt).",
    "conditions": "Mặt Trời truyền nhiệt xuống Trái Đất bằng **bức xạ nhiệt**.",
    "example": {
      "prompt": "Nước trong nồi nóng lên đều từ dưới lên trên là nhờ hình thức truyền nhiệt nào?",
      "solution": "Chủ yếu nhờ **đối lưu**."
    },
    "method": [
      "Rắn → dẫn nhiệt; Lỏng/Khí → đối lưu; Chân không/Tia nhiệt → bức xạ."
    ],
    "commonErrors": [
      "Cho rằng đối lưu truyền được trong chân không."
    ],
    "examTraps": [
      "Màu tối hấp thụ bức xạ nhiệt tốt hơn màu sáng."
    ],
    "memoryTip": "**Rắn dẫn — Lỏng/khí đối lưu — Chân không bức xạ**.",
    "selfCheck": {
      "question": "Năng lượng nhiệt từ Mặt Trời truyền đến Trái Đất chủ yếu qua hình thức nào?",
      "options": {
        "A": "Dẫn nhiệt",
        "B": "Đối lưu",
        "C": "Bức xạ nhiệt",
        "D": "Thực hiện công"
      },
      "answer": "C",
      "explanation": "Giữa Mặt Trời và Trái Đất là chân không nên chỉ truyền qua bức xạ nhiệt."
    },
    "related": []
  },
  {
    "id": "khtn_9_vat_li_co_nang",
    "subject": "khtn",
    "grade": 9,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Cơ năng",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Cơ năng.",
      "Vận dụng đúng quy tắc/công thức của Cơ năng vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Cơ năng của một vật là tổng động năng và thế năng (trọng trường) của vật đó tại một thời điểm.",
    "formulas": [
      "$$W = W_đ + W_t = \\frac{1}{2}mv^2 + P h$$",
      "Bảo toàn cơ năng (bỏ qua ma sát, lực cản): $W = \\text{hằng số}$"
    ],
    "formulaExplain": "$m$: khối lượng (kg); $v$: tốc độ (m/s); $P = 10m$: trọng lượng (N); $h$: độ cao so với mốc thế năng (m); $W$: cơ năng (J).",
    "conditions": "Cơ năng được bảo toàn khi bỏ qua ma sát và lực cản không khí.",
    "example": {
      "prompt": "Vật khối lượng $2\\text{ kg}$ ở độ cao $5\\text{ m}$ có tốc độ $4\\text{ m/s}$. Tính cơ năng (mốc tại mặt đất, $P = 10m$).",
      "solution": "$W_đ = \\frac{1}{2} \\cdot 2 \\cdot 4^2 = 16\\text{ J}$.\n$W_t = 10 \\cdot 2 \\cdot 5 = 100\\text{ J}$.\nCơ năng: $W = 16 + 100 = 116\\text{ J}$."
    },
    "method": [
      "Chọn mốc thế năng (thường là mặt đất).",
      "Tính riêng $W_đ$ và $W_t$ đúng đơn vị SI rồi cộng lại."
    ],
    "commonErrors": [
      "Quên đổi đơn vị gam sang kg, km/h sang m/s hoặc cm sang m."
    ],
    "examTraps": [
      "Vật rơi tự do càng xuống thấp: thế năng giảm dần, động năng tăng dần, tổng cơ năng không đổi."
    ],
    "memoryTip": "Cơ năng = Động ($\\frac{1}{2}mv^2$) + Thế ($10mh$).",
    "selfCheck": {
      "question": "Một vật khối lượng $1\\text{ kg}$ chuyển động với tốc độ $2\\text{ m/s}$ có động năng là:",
      "options": {
        "A": "1 J",
        "B": "2 J",
        "C": "4 J",
        "D": "10 J"
      },
      "answer": "B",
      "explanation": "$W_đ = \\frac{1}{2} m v^2 = \\frac{1}{2} \\cdot 1 \\cdot 2^2 = 2\\text{ J}$."
    },
    "related": []
  },
  {
    "id": "khtn_9_vat_li_cong",
    "subject": "khtn",
    "grade": 9,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Công",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Công.",
      "Vận dụng đúng quy tắc/công thức của Công vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Công cơ học thực hiện khi có lực tác dụng lên vật và làm vật dịch chuyển theo phương không vuông góc với lực.",
    "formulas": [
      "$$A = F \\cdot s$$"
    ],
    "formulaExplain": "A: công cơ học (J); F: lực tác dụng (N); s: quãng đường dịch chuyển (m).",
    "conditions": "Áp dụng đúng phạm vi kiến thức lớp 9; luôn kiểm tra điều kiện xác định/giả thiết trước khi biến đổi.",
    "example": {
      "prompt": "Bài tập minh họa áp dụng kiến thức: Công.",
      "solution": "Bước 1: Xác định dữ kiện và yêu cầu đề bài liên quan đến Công.\nBước 2: Chọn đúng định nghĩa/công thức và kiểm tra điều kiện.\nBước 3: Trình bày phép tính/lập luận rõ ràng và kết luận."
    },
    "method": [
      "Đọc kỹ đề, gạch chân từ khóa và điều kiện.",
      "Nhắc lại công thức/định nghĩa cốt lõi liên quan.",
      "Giải từng bước, không nhảy bước khi biến đổi.",
      "Thử lại kết quả và đối chiếu điều kiện ban đầu."
    ],
    "commonErrors": [
      "Nhầm lẫn dấu, đơn vị hoặc điều kiện áp dụng khi làm bài về Công.",
      "Áp dụng máy móc công thức mà không hiểu bản chất."
    ],
    "examTraps": [
      "Đề bài thường lồng ghép điều kiện ẩn hoặc đổi đơn vị để kiểm tra sự cẩn thận khi vận dụng Công."
    ],
    "memoryTip": "Gắn Công với 1 ví dụ điển hình và 1 lỗi sai hay gặp để ghi nhớ lâu hơn.",
    "selfCheck": {
      "question": "Đơn vị của công cơ học trong hệ SI là:",
      "options": {
        "A": "Watt (W)",
        "B": "Joule (J)",
        "C": "Newton (N)",
        "D": "Pascal (Pa)"
      },
      "answer": "B",
      "explanation": "Công cơ học có đơn vị Joule (J); công suất có đơn vị Watt (W)."
    },
    "related": []
  },
  {
    "id": "khtn_9_vat_li_cong_suat",
    "subject": "khtn",
    "grade": 9,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Công suất",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Công suất.",
      "Vận dụng đúng quy tắc/công thức của Công suất vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Công suất là đại lượng đặc trưng cho **tốc độ thực hiện công**, đo bằng công thực hiện trong một đơn vị thời gian.",
    "formulas": [
      "$$\\mathcal{P} = \\frac{A}{t} = F \\cdot v$$"
    ],
    "formulaExplain": "$A$: công cơ học (J); $t$: thời gian (s); $\\mathcal{P}$: công suất (W). $1\\text{ kW} = 1000\\text{ W}$.",
    "conditions": "Đổi thời gian về giây (s) và công về jun (J) để ra oát (W).",
    "example": {
      "prompt": "Một máy nâng thực hiện công $6000\\text{ J}$ trong $10\\text{ s}$. Tính công suất.",
      "solution": "$\\mathcal{P} = \\frac{6000}{10} = 600\\text{ W} = 0{,}6\\text{ kW}$."
    },
    "method": [
      "Tính công $A = F \\cdot s$ (hoặc $P \\cdot h$).",
      "Chia cho thời gian $t$ (giây)."
    ],
    "commonErrors": [
      "Quên đổi phút/giờ sang giây khi tính công suất."
    ],
    "examTraps": [
      "Máy có công suất càng lớn thì làm cùng một công càng nhanh (thời gian càng ngắn)."
    ],
    "memoryTip": "Công suất = Công chia Thời gian.",
    "selfCheck": {
      "question": "Đơn vị chuẩn (SI) của công suất là:",
      "options": {
        "A": "Jun (J)",
        "B": "Oát (W)",
        "C": "Niutơn (N)",
        "D": "Vôn (V)"
      },
      "answer": "B",
      "explanation": "Đơn vị công suất là Oát (W), với $1\\text{ W} = 1\\text{ J/s}$."
    },
    "related": []
  },
  {
    "id": "khtn_9_vat_li_khuc_xa_anh_sang",
    "subject": "khtn",
    "grade": 9,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Khúc xạ ánh sáng",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Khúc xạ ánh sáng.",
      "Vận dụng đúng quy tắc/công thức của Khúc xạ ánh sáng vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Khúc xạ ánh sáng là hiện tượng tia sáng bị gãy khúc (đổi hướng) tại mặt phân cách khi truyền xiên góc từ môi trường trong suốt này sang môi trường trong suốt khác.",
    "formulas": [
      "$$n = \\frac{c}{v}$$",
      "Định luật khúc xạ: $\\frac{\\sin i}{\\sin r} = \\frac{n_2}{n_1}$"
    ],
    "formulaExplain": "$i$: góc tới (tạo bởi tia tới và pháp tuyến); $r$: góc khúc xạ; $n$: chiết suất môi trường.",
    "conditions": "Khi tia sáng truyền **vuông góc** với mặt phân cách ($i = 0^\\circ$) thì truyền thẳng ($r = 0^\\circ$).",
    "example": {
      "prompt": "Tia sáng truyền từ không khí ($n_1 = 1$) vào nước ($n_2 \\approx 1{,}33$). Góc khúc xạ $r$ lớn hơn hay nhỏ hơn góc tới $i$?",
      "solution": "Vì $n_2 > n_1$ (môi trường chiết quang hơn) nên tia khúc xạ lệch gần pháp tuyến hơn: $r < i$."
    },
    "method": [
      "Vẽ pháp tuyến tại điểm tới trước khi xác định góc $i$ và góc $r$."
    ],
    "commonErrors": [
      "Đo góc tới/khúc xạ với mặt phân cách thay vì với **pháp tuyến**."
    ],
    "examTraps": [
      "Không khí → Nước: $r < i$. Nước → Không khí: $r > i$."
    ],
    "memoryTip": "Vào môi trường đặc hơn ($n$ lớn) → tia sáng **cụp vào** gần pháp tuyến ($r < i$).",
    "selfCheck": {
      "question": "Khi tia sáng truyền xiên góc từ nước ra không khí thì:",
      "options": {
        "A": "r < i",
        "B": "r > i",
        "C": "r = i",
        "D": "r = 0°"
      },
      "answer": "B",
      "explanation": "Truyền từ môi trường chiết quang hơn (nước) sang kém hơn (không khí) nên góc khúc xạ lớn hơn góc tới ($r > i$)."
    },
    "related": []
  },
  {
    "id": "khtn_9_vat_li_phan_xa_toan_phan",
    "subject": "khtn",
    "grade": 9,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Phản xạ toàn phần",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Phản xạ toàn phần.",
      "Vận dụng đúng quy tắc/công thức của Phản xạ toàn phần vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Phản xạ toàn phần là hiện tượng toàn bộ tia sáng tới bị phản xạ trở lại môi trường ban đầu tại mặt phân cách, không còn tia khúc xạ.",
    "formulas": [
      "Góc tới hạn: $\\sin i_{th} = \\frac{n_2}{n_1}$ (với $n_1 > n_2$)",
      "Điều kiện xảy ra: $n_1 > n_2$ VÀ $i \\ge i_{th}$"
    ],
    "formulaExplain": "Ứng dụng quan trọng nhất là **cáp quang** trong truyền thông tin internet và nội soi y học.",
    "conditions": "Bắt buộc thỏa **đồng thời 2 điều kiện**: truyền từ môi trường chiết quang **hơn** sang **kém**, và góc tới $i \\ge i_{th}$.",
    "example": {
      "prompt": "Tia sáng truyền từ thủy tinh ($n_1 = 1{,}5$) ra không khí ($n_2 = 1$). Tính góc tới hạn $i_{th}$.",
      "solution": "$\\sin i_{th} = \\frac{1}{1{,}5} = \\frac{2}{3} \\approx 0{,}667 \\Rightarrow i_{th} \\approx 41{,}8^\\circ$."
    },
    "method": [
      "Kiểm tra chiều truyền ($n_1 > n_2$?), sau đó tính $\\sin i_{th} = n_2 / n_1$."
    ],
    "commonErrors": [
      "Quên điều kiện $n_1 > n_2$ (không bao giờ phản xạ toàn phần khi chiếu từ không khí vào nước!)."
    ],
    "examTraps": [
      "Nhầm phân số thành $n_1 / n_2 > 1$ (không thể tính $\\sin$)."
    ],
    "memoryTip": "Chiết quang **hơn → kém** và $i \\ge i_{th}$ mới phản xạ toàn phần.",
    "selfCheck": {
      "question": "Hiện tượng phản xạ toàn phần có thể xảy ra khi ánh sáng truyền từ:",
      "options": {
        "A": "Không khí vào nước",
        "B": "Không khí vào thủy tinh",
        "C": "Nước ra không khí",
        "D": "Chân không vào kính"
      },
      "answer": "C",
      "explanation": "Cần truyền từ môi trường chiết suất lớn (nước) sang nhỏ (không khí)."
    },
    "related": []
  },
  {
    "id": "khtn_9_vat_li_lang_kinh",
    "subject": "khtn",
    "grade": 9,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Lăng kính",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Lăng kính.",
      "Vận dụng đúng quy tắc/công thức của Lăng kính vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Lăng kính là một khối chất trong suốt (thủy tinh, nhựa) có dạng lăng trụ tam giác, làm lệch tia sáng về phía đáy của nó khi đi qua.",
    "formulas": [
      "Ánh sáng đơn sắc qua lăng kính: bị lệch về phía đáy, KHÔNG đổi màu",
      "Ánh sáng trắng qua lăng kính: bị tán sắc thành dải màu cầu vồng (đỏ → tím)"
    ],
    "formulaExplain": "Tia **đỏ** bị lệch ít nhất, tia **tím** bị lệch nhiều nhất.",
    "conditions": "Chùm sáng chiếu xiên góc vào mặt bên của lăng kính.",
    "example": {
      "prompt": "Chiếu tia sáng đỏ và tia sáng tím song song vào cùng một lăng kính. Tia nào lệch về phía đáy nhiều hơn?",
      "solution": "Tia tím bị lệch nhiều hơn tia đỏ."
    },
    "method": [
      "Nhớ thứ tự 7 màu cơ bản: Đỏ – Cam – Vàng – Lục – Lam – Chàm – Tím."
    ],
    "commonErrors": [
      "Nghĩ rằng lăng kính tự 'nhuộm màu' ánh sáng trắng (thực chất ánh sáng trắng vốn gồm nhiều màu)."
    ],
    "examTraps": [
      "Ánh sáng đơn sắc qua lăng kính không bị tán sắc."
    ],
    "memoryTip": "Qua lăng kính: luôn lệch về **đáy**, **Tím** lệch mạnh nhất, **Đỏ** lệch ít nhất.",
    "selfCheck": {
      "question": "Khi chiếu ánh sáng trắng qua lăng kính, màu nào bị lệch nhiều nhất?",
      "options": {
        "A": "Đỏ",
        "B": "Vàng",
        "C": "Lục",
        "D": "Tím"
      },
      "answer": "D",
      "explanation": "Ánh sáng tím có góc lệch lớn nhất trong quang phổ ánh sáng trắng."
    },
    "related": []
  },
  {
    "id": "khtn_9_vat_li_tan_sac_anh_sang",
    "subject": "khtn",
    "grade": 9,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Tán sắc ánh sáng",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Tán sắc ánh sáng.",
      "Vận dụng đúng quy tắc/công thức của Tán sắc ánh sáng vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Tán sắc ánh sáng là sự tách một chùm ánh sáng phức tạp (như ánh sáng trắng) thành nhiều chùm ánh sáng đơn sắc khác nhau khi đi qua lăng kính.",
    "formulas": [
      "Dải màu liên tục: Đỏ → Cam → Vàng → Lục → Lam → Chàm → Tím"
    ],
    "formulaExplain": "Nguyên nhân do chiết suất của chất làm lăng kính khác nhau đối với từng ánh sáng màu (nhỏ nhất với đỏ, lớn nhất với tím).",
    "conditions": "Ánh sáng Mặt Trời và ánh sáng trắng qua lăng kính hoặc giọt nước mưa tạo ra cầu vồng.",
    "example": {
      "prompt": "Vật có màu xanh lục khi chiếu ánh sáng trắng vào vì sao ta thấy nó màu xanh lục?",
      "solution": "Vì vật hấp thụ các ánh sáng màu khác và phản xạ mạnh ánh sáng màu xanh lục đến mắt ta."
    },
    "method": [
      "Nhớ nguyên tắc màu sắc vật: Vật màu gì thì phản xạ ánh sáng màu đó."
    ],
    "commonErrors": [
      "Cho rằng vật màu đen phản xạ mọi màu (thực tế vật đen hấp thụ hầu hết ánh sáng)."
    ],
    "examTraps": [
      "Chiếu ánh sáng đỏ vào lá cây xanh lục sẽ thấy lá gần như màu đen."
    ],
    "memoryTip": "Đỏ – Cam – Vàng – Lục – Lam – Chàm – Tím.",
    "selfCheck": {
      "question": "Hiện tượng cầu vồng sau cơn mưa là ứng dụng tự nhiên của:",
      "options": {
        "A": "Truyền thẳng ánh sáng",
        "B": "Tán sắc ánh sáng",
        "C": "Giao thoa âm thanh",
        "D": "Cảm ứng điện từ"
      },
      "answer": "B",
      "explanation": "Các giọt nước mưa đóng vai trò như hàng triệu lăng kính nhỏ gây tán sắc ánh sáng Mặt Trời."
    },
    "related": []
  },
  {
    "id": "khtn_9_vat_li_thau_kinh_hoi_tu",
    "subject": "khtn",
    "grade": 9,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Thấu kính hội tụ",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Thấu kính hội tụ.",
      "Vận dụng đúng quy tắc/công thức của Thấu kính hội tụ vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Thấu kính hội tụ là khối chất trong suốt có **phần rìa mỏng hơn phần giữa**. Chùm tia tới song song trục chính cho chùm tia ló hội tụ tại tiêu điểm chính $F'$.",
    "formulas": [
      "Công thức thấu kính (với ảnh thật): $\\frac{1}{f} = \\frac{1}{d} + \\frac{1}{d'}$",
      "Độ phóng đại ảnh: $\\frac{h'}{h} = \\frac{d'}{d}$"
    ],
    "formulaExplain": "$f$: tiêu cự; $d$: khoảng cách vật đến kính; $d'$: khoảng cách ảnh đến kính.",
    "conditions": "Nếu $d > f$: ảnh **thật**, ngược chiều. Nếu $d < f$: ảnh **ảo**, cùng chiều, **lớn hơn** vật (dùng làm kính lúp).",
    "example": {
      "prompt": "Vật đặt cách thấu kính hội tụ ($f = 10\\text{ cm}$) một đoạn $d = 20\\text{ cm}$. Xác định vị trí ảnh.",
      "solution": "$\\frac{1}{d'} = \\frac{1}{10} - \\frac{1}{20} = \\frac{1}{20} \\Rightarrow d' = 20\\text{ cm}$ (ảnh thật, ngược chiều, bằng vật)."
    },
    "method": [
      "Dùng 2 tia đặc biệt: (1) tia qua quang tâm $O$ truyền thẳng; (2) tia song song trục chính ló qua $F'$."
    ],
    "commonErrors": [
      "Quên đổi tính chất ảnh khi vật nằm trong khoảng tiêu cự ($d < f$)."
    ],
    "examTraps": [
      "Vật đặt tại $d = 2f$ → ảnh thật nằm ở $d' = 2f$ và **bằng đúng kích thước vật**."
    ],
    "memoryTip": "Hội tụ: **giữa dày, rìa mỏng**. Trong tiêu cự → ảnh ảo to hơn vật.",
    "selfCheck": {
      "question": "Thấu kính hội tụ cho ảnh ảo khi vật đặt ở vị trí:",
      "options": {
        "A": "d > 2f",
        "B": "d = 2f",
        "C": "f < d < 2f",
        "D": "d < f"
      },
      "answer": "D",
      "explanation": "Chỉ khi đặt vật trong khoảng tiêu cự ($d < f$), thấu kính hội tụ mới cho ảnh ảo, cùng chiều và lớn hơn vật."
    },
    "related": []
  },
  {
    "id": "khtn_9_vat_li_thau_kinh_phan_ki",
    "subject": "khtn",
    "grade": 9,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Thấu kính phân kì",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Thấu kính phân kì.",
      "Vận dụng đúng quy tắc/công thức của Thấu kính phân kì vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Thấu kính phân kì có **phần rìa dày hơn phần giữa**. Chùm tia tới song song trục chính cho chùm tia ló loe rộng ra (đường kéo dài cắt nhau tại tiêu điểm $F$).",
    "formulas": [
      "Ảnh qua thấu kính phân kì: LUÔN là **ảnh ảo, cùng chiều, nhỏ hơn vật**",
      "Công thức (quy ước $f < 0, d' < 0$): $\\frac{1}{f} = \\frac{1}{d} + \\frac{1}{d'}$"
    ],
    "formulaExplain": "Thấu kính phân kì được dùng làm kính chữa tật **cận thị**.",
    "conditions": "Đúng với **mọi** vị trí đặt vật trước thấu kính phân kì.",
    "example": {
      "prompt": "Ảnh tạo bởi thấu kính phân kì có bao giờ hứng được trên màn chắn không?",
      "solution": "Không, vì ảnh tạo bởi thấu kính phân kì luôn là ảnh ảo."
    },
    "method": [
      "Dùng tia qua $O$ (truyền thẳng) và tia song song trục chính (tia ló có đường kéo dài đi qua $F$ cùng phía vật)."
    ],
    "commonErrors": [
      "Nhầm ảnh ảo của kính phân kì (nhỏ hơn vật) với ảnh ảo của kính hội tụ (lớn hơn vật)."
    ],
    "examTraps": [
      "Kính lúp là hội tụ; kính cận là phân kì."
    ],
    "memoryTip": "Phân kì: **rìa dày, giữa mỏng** — luôn cho ảnh ảo **bé xíu**.",
    "selfCheck": {
      "question": "Đặc điểm nào sau đây luôn đúng với ảnh của vật qua thấu kính phân kì?",
      "options": {
        "A": "Ảnh thật, ngược chiều",
        "B": "Ảnh ảo, lớn hơn vật",
        "C": "Ảnh ảo, cùng chiều, nhỏ hơn vật",
        "D": "Ảnh thật, bằng vật"
      },
      "answer": "C",
      "explanation": "Thấu kính phân kì luôn tạo ảnh ảo, cùng chiều và nhỏ hơn vật tại mọi vị trí."
    },
    "related": []
  },
  {
    "id": "khtn_9_vat_li_bai_toan_dung_anh_qua_thau_kinh",
    "subject": "khtn",
    "grade": 9,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Bài toán dựng ảnh qua thấu kính",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Bài toán dựng ảnh qua thấu kính.",
      "Vận dụng đúng quy tắc/công thức của Bài toán dựng ảnh qua thấu kính vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Là dạng bài dùng hình học (tam giác đồng dạng) kết hợp vẽ đúng 2 tia sáng đặc biệt để xác định vị trí và chiều cao ảnh $A'B'$ qua thấu kính.",
    "formulas": [
      "Hai cặp tam giác đồng dạng quen thuộc: $\\triangle OAB \\sim \\triangle OA'B'$ và $\\triangle F'OI \\sim \\triangle F'A'B'$",
      "Suy ra: $\\frac{A'B'}{AB} = \\frac{OA'}{OA}$ và $\\frac{A'B'}{OI} = \\frac{F'A'}{F'O}$"
    ],
    "formulaExplain": "Dùng đúng tỉ lệ kích thước ($d, f, h$) trên hình vẽ giúp giải bài tập tự luận chắc điểm 100%.",
    "conditions": "Đoạn $OI = AB$ khi vật $AB$ vuông góc với trục chính.",
    "example": {
      "prompt": "Nêu 2 bước đầu tiên khi dựng ảnh điểm sáng $B$ qua thấu kính hội tụ.",
      "solution": "1. Vẽ tia tới $BO$ qua quang tâm → tia ló truyền thẳng.\n2. Vẽ tia tới $BI$ song song trục chính → tia ló đi qua tiêu điểm $F'$. Giao điểm 2 tia ló là $B'$."
    },
    "method": [
      "Vẽ đúng tỉ lệ trục chính, $O, F, F'$.",
      "Xác định ảnh $B'$ → hạ vuông góc xuống trục chính được $A'$."
    ],
    "commonErrors": [
      "Quên vẽ mũi tên chỉ chiều truyền ánh sáng và nét đứt cho ảnh ảo / đường kéo dài."
    ],
    "examTraps": [
      "Với ảnh thật, $F'A' = d' - f$; với ảnh ảo, $F'A' = d' + f$."
    ],
    "memoryTip": "2 tia vàng: qua **O** đi thẳng, song song qua **F'**.",
    "selfCheck": {
      "question": "Tia sáng đi qua quang tâm $O$ của thấu kính sẽ:",
      "options": {
        "A": "Bị gãy khúc về tiêu điểm",
        "B": "Tiếp tục truyền thẳng",
        "C": "Bị phản xạ lại",
        "D": "Song song trục chính"
      },
      "answer": "B",
      "explanation": "Mọi tia sáng đi qua quang tâm $O$ đều tiếp tục truyền thẳng không đổi hướng."
    },
    "related": []
  },
  {
    "id": "khtn_9_vat_li_dien_tro",
    "subject": "khtn",
    "grade": 9,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Điện trở",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Điện trở.",
      "Vận dụng đúng quy tắc/công thức của Điện trở vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Điện trở $R$ đặc trưng cho mức độ **cản trở dòng điện** của vật dẫn.",
    "formulas": [
      "$$R = \\frac{U}{I}$$",
      "$$R = \\rho \\frac{l}{S}$$"
    ],
    "formulaExplain": "$\\rho$: điện trở suất ($\\Omega\\cdot\\text{m}$); $l$: chiều dài dây (m); $S$: tiết diện ($\\text{m}^2$); $R$: điện trở ($\\Omega$).",
    "conditions": "Chú ý đổi tiết diện từ $\\text{mm}^2$ sang $\\text{m}^2$ ($1\\text{ mm}^2 = 10^{-6}\\text{ m}^2$).",
    "example": {
      "prompt": "Nếu tăng chiều dài dây dẫn lên gấp đôi (giữ nguyên tiết diện và vật liệu) thì điện trở thay đổi thế nào?",
      "solution": "Vì $R$ tỉ lệ thuận với $l$, nên điện trở $R$ tăng lên **gấp 2 lần**."
    },
    "method": [
      "Xem bài cho $U, I$ hay cho $\\rho, l, S$ để chọn công thức phù hợp."
    ],
    "commonErrors": [
      "Nghĩ rằng tăng hiệu điện thế $U$ thì điện trở $R$ tăng (thực tế $R$ chỉ phụ thuộc vật liệu, $l, S$, nhiệt độ)."
    ],
    "examTraps": [
      "$1\\text{ k}\\Omega = 1000\\text{ }\\Omega$; $1\\text{ M}\\Omega = 10^6\\text{ }\\Omega$."
    ],
    "memoryTip": "Dây càng **dài** ($l$ lớn) cản càng mạnh; dây càng **to** ($S$ lớn) dòng đi càng dễ.",
    "selfCheck": {
      "question": "Đại lượng nào sau đây KHÔNG làm thay đổi điện trở của một dây dẫn đồng chất?",
      "options": {
        "A": "Chiều dài dây",
        "B": "Tiết diện dây",
        "C": "Vật liệu làm dây",
        "D": "Hiệu điện thế đặt vào dây"
      },
      "answer": "D",
      "explanation": "Điện trở không phụ thuộc vào hiệu điện thế $U$ và cường độ dòng điện $I$."
    },
    "related": []
  },
  {
    "id": "khtn_9_vat_li_dinh_luat_ohm",
    "subject": "khtn",
    "grade": 9,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Định luật Ohm",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Định luật Ohm.",
      "Vận dụng đúng quy tắc/công thức của Định luật Ohm vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Cường độ dòng điện chạy qua dây dẫn tỉ lệ thuận với hiệu điện thế đặt vào hai đầu dây và tỉ lệ nghịch với điện trở của dây.",
    "formulas": [
      "$$I = \\frac{U}{R} \\quad \\Rightarrow \\quad U = I \\cdot R, \\quad R = \\frac{U}{I}$$"
    ],
    "formulaExplain": "I: cường độ dòng điện (A); U: hiệu điện thế (V); R: điện trở (Ω).",
    "conditions": "Áp dụng đúng phạm vi kiến thức lớp 9; luôn kiểm tra điều kiện xác định/giả thiết trước khi biến đổi.",
    "example": {
      "prompt": "Bài tập minh họa áp dụng kiến thức: Định luật Ohm.",
      "solution": "Bước 1: Xác định dữ kiện và yêu cầu đề bài liên quan đến Định luật Ohm.\nBước 2: Chọn đúng định nghĩa/công thức và kiểm tra điều kiện.\nBước 3: Trình bày phép tính/lập luận rõ ràng và kết luận."
    },
    "method": [
      "Đọc kỹ đề, gạch chân từ khóa và điều kiện.",
      "Nhắc lại công thức/định nghĩa cốt lõi liên quan.",
      "Giải từng bước, không nhảy bước khi biến đổi.",
      "Thử lại kết quả và đối chiếu điều kiện ban đầu."
    ],
    "commonErrors": [
      "Nhầm lẫn dấu, đơn vị hoặc điều kiện áp dụng khi làm bài về Định luật Ohm.",
      "Áp dụng máy móc công thức mà không hiểu bản chất."
    ],
    "examTraps": [
      "Đề bài thường lồng ghép điều kiện ẩn hoặc đổi đơn vị để kiểm tra sự cẩn thận khi vận dụng Định luật Ohm."
    ],
    "memoryTip": "Gắn Định luật Ohm với 1 ví dụ điển hình và 1 lỗi sai hay gặp để ghi nhớ lâu hơn.",
    "selfCheck": {
      "question": "Đặt hiệu điện thế U = 12V vào hai đầu điện trở R = 4Ω. Cường độ dòng điện qua R là:",
      "options": {
        "A": "3 A",
        "B": "48 A",
        "C": "0,33 A",
        "D": "8 A"
      },
      "answer": "A",
      "explanation": "I = U / R = 12 / 4 = 3 A."
    },
    "related": []
  },
  {
    "id": "khtn_9_vat_li_mach_dien_noi_tiep",
    "subject": "khtn",
    "grade": 9,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Mạch điện nối tiếp",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Mạch điện nối tiếp.",
      "Vận dụng đúng quy tắc/công thức của Mạch điện nối tiếp vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Trong đoạn mạch mắc nối tiếp, các thiết bị được nối liên tiếp nhau nên dòng điện chỉ có **duy nhất một con đường** chạy qua.",
    "formulas": [
      "$I = I_1 = I_2 = \\dots = I_n$",
      "$U = U_1 + U_2 + \\dots + U_n$",
      "$R_{tđ} = R_1 + R_2 + \\dots + R_n$"
    ],
    "formulaExplain": "Điện trở tương đương luôn lớn hơn mỗi điện trở thành phần.",
    "conditions": "Một thiết bị bị đứt/hỏng sẽ làm cả mạch bị ngắt.",
    "example": {
      "prompt": "Hai điện trở $R_1 = 4\\text{ }\\Omega$, $R_2 = 6\\text{ }\\Omega$ mắc nối tiếp. Tính $R_{tđ}$.",
      "solution": "$R_{tđ} = 4 + 6 = 10\\text{ }\\Omega$."
    },
    "method": [
      "Tính $R_{tđ}$ → tính $I = U / R_{tđ}$ → suy ra $U_1 = I R_1, U_2 = I R_2$."
    ],
    "commonErrors": [
      "Cộng nhầm $I_1 + I_2$ trong mạch nối tiếp."
    ],
    "examTraps": [
      "Trong mạch nối tiếp, hiệu điện thế chia tỉ lệ thuận với điện trở ($\\frac{U_1}{U_2} = \\frac{R_1}{R_2}$)."
    ],
    "memoryTip": "Nối tiếp: **$I$ bằng nhau**, **$U$ cộng, $R$ cộng**.",
    "selfCheck": {
      "question": "Hai điện trở $R_1 = 5\\text{ }\\Omega$ và $R_2 = 15\\text{ }\\Omega$ mắc nối tiếp vào $U = 20\\text{ V}$. Cường độ dòng điện trong mạch là:",
      "options": {
        "A": "1 A",
        "B": "2 A",
        "C": "4 A",
        "D": "0,5 A"
      },
      "answer": "A",
      "explanation": "$R_{tđ} = 5 + 15 = 20\\text{ }\\Omega \\Rightarrow I = U / R_{tđ} = 20 / 20 = 1\\text{ A}$."
    },
    "related": []
  },
  {
    "id": "khtn_9_vat_li_mach_dien_song_song",
    "subject": "khtn",
    "grade": 9,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Mạch điện song song",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Mạch điện song song.",
      "Vận dụng đúng quy tắc/công thức của Mạch điện song song vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Trong đoạn mạch mắc song song, các thiết bị có hai đầu nối chung với hai điểm của mạch nên cùng chịu **chung một hiệu điện thế**.",
    "formulas": [
      "$U = U_1 = U_2 = \\dots = U_n$",
      "$I = I_1 + I_2 + \\dots + I_n$",
      "$$\\frac{1}{R_{tđ}} = \\frac{1}{R_1} + \\frac{1}{R_2} \\quad \\Rightarrow \\quad R_{tđ} = \\frac{R_1 R_2}{R_1 + R_2}$$"
    ],
    "formulaExplain": "Điện trở tương đương luôn **nhỏ hơn** mỗi điện trở thành phần.",
    "conditions": "Trong gia đình, các thiết bị điện đều được mắc **song song** để hoạt động độc lập ở đúng $220\\text{ V}$.",
    "example": {
      "prompt": "Hai điện trở $R_1 = 6\\text{ }\\Omega$ và $R_2 = 3\\text{ }\\Omega$ mắc song song. Tính $R_{tđ}$.",
      "solution": "$R_{tđ} = \\frac{6 \\cdot 3}{6 + 3} = \\frac{18}{9} = 2\\text{ }\\Omega$."
    },
    "method": [
      "Dùng ngay công thức tích trên tổng cho 2 điện trở: $R_{tđ} = \\frac{R_1 R_2}{R_1 + R_2}$."
    ],
    "commonErrors": [
      "Quên nghịch đảo lại giá trị sau khi tính $\\frac{1}{R_1} + \\frac{1}{R_2}$."
    ],
    "examTraps": [
      "Hai điện trở bằng nhau $R$ mắc song song thì $R_{tđ} = R / 2$."
    ],
    "memoryTip": "Song song: **$U$ bằng nhau**, **$I$ cộng**, $R_{tđ}$ = Tích chia Tổng.",
    "selfCheck": {
      "question": "Hai điện trở giống nhau $R = 10\\text{ }\\Omega$ mắc song song có điện trở tương đương là:",
      "options": {
        "A": "20 Ω",
        "B": "10 Ω",
        "C": "5 Ω",
        "D": "2 Ω"
      },
      "answer": "C",
      "explanation": "$R_{tđ} = \\frac{10 \\cdot 10}{10 + 10} = 5\\text{ }\\Omega$."
    },
    "related": []
  },
  {
    "id": "khtn_9_vat_li_cong_suat_dien",
    "subject": "khtn",
    "grade": 9,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Công suất điện",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Công suất điện.",
      "Vận dụng đúng quy tắc/công thức của Công suất điện vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Công suất điện đặc trưng cho tốc độ tiêu thụ năng lượng điện của một dụng cụ điện.",
    "formulas": [
      "$$\\mathcal{P} = U \\cdot I = I^2 R = \\frac{U^2}{R}$$",
      "Năng lượng điện tiêu thụ: $W = \\mathcal{P} \\cdot t = U I t$"
    ],
    "formulaExplain": "$1\\text{ kWh} = 1\\text{ số điện} = 3{,}6 \\cdot 10^6\\text{ J}$.",
    "conditions": "Dụng cụ điện hoạt động bình thường khi $U = U_{\\text{định mức}}$ và $\\mathcal{P} = \\mathcal{P}_{\\text{định mức}}$.",
    "example": {
      "prompt": "Bóng đèn ghi $220\\text{ V} - 44\\text{ W}$ sáng bình thường. Tính cường độ dòng điện qua đèn.",
      "solution": "$I = \\frac{\\mathcal{P}}{U} = \\frac{44}{220} = 0{,}2\\text{ A}$."
    },
    "method": [
      "Từ giá trị định mức $(U_{đm}, \\mathcal{P}_{đm})$ tính ngay $R = U_{đm}^2 / \\mathcal{P}_{đm}$."
    ],
    "commonErrors": [
      "Nhầm đơn vị kWh (năng lượng điện) với kW (công suất điện)."
    ],
    "examTraps": [
      "Tính tiền điện phải đổi công suất sang **kW** và thời gian sang **giờ (h)**."
    ],
    "memoryTip": "Công suất điện = $U \\cdot I$; Điện năng = $U \\cdot I \\cdot t$.",
    "selfCheck": {
      "question": "Một ấm điện $1000\\text{ W}$ dùng trong $2$ giờ tiêu thụ lượng điện năng là:",
      "options": {
        "A": "0,5 kWh",
        "B": "2 kWh",
        "C": "500 kWh",
        "D": "2000 kWh"
      },
      "answer": "B",
      "explanation": "$W = \\mathcal{P} \\cdot t = 1\\text{ kW} \\cdot 2\\text{ h} = 2\\text{ kWh}$."
    },
    "related": []
  },
  {
    "id": "khtn_9_vat_li_cam_ung_dien_tu",
    "subject": "khtn",
    "grade": 9,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Cảm ứng điện từ",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Cảm ứng điện từ.",
      "Vận dụng đúng quy tắc/công thức của Cảm ứng điện từ vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Cảm ứng điện từ là hiện tượng xuất hiện dòng điện cảm ứng trong cuộn dây dẫn kín khi **số đường sức từ xuyên qua tiết diện cuộn dây biến thiên** (tăng hoặc giảm).",
    "formulas": [
      "Điều kiện: cuộn dây dẫn **kín** VÀ số đường sức từ xuyên qua **biến thiên**"
    ],
    "formulaExplain": "Cách tạo ra: đưa nam châm lại gần/ra xa cuộn dây hoặc quay cuộn dây trong từ trường.",
    "conditions": "Nếu nam châm đứng yên so với cuộn dây (từ thông không đổi) thì **không** có dòng điện cảm ứng.",
    "example": {
      "prompt": "Đặt nam châm đứng yên bên trong cuộn dây dẫn kín. Có dòng điện cảm ứng xuất hiện không?",
      "solution": "Không, vì số đường sức từ xuyên qua cuộn dây không thay đổi."
    },
    "method": [
      "Xác định xem số đường sức từ có đang tăng hoặc giảm hay không."
    ],
    "commonErrors": [
      "Tưởng cứ có nam châm gần cuộn dây là có dòng điện (phải có sự **biến thiên**)."
    ],
    "examTraps": [
      "Nguyên tắc hoạt động của **máy phát điện** là dựa trên hiện tượng cảm ứng điện từ."
    ],
    "memoryTip": "Cảm ứng điện từ = Dây kín + Đường sức từ **thay đổi**.",
    "selfCheck": {
      "question": "Điều kiện xuất hiện dòng điện cảm ứng trong cuộn dây dẫn kín là:",
      "options": {
        "A": "Đặt cuộn dây cạnh nam châm đứng yên",
        "B": "Số đường sức từ xuyên qua cuộn dây biến thiên",
        "C": "Nối cuộn dây vào pin",
        "D": "Đốt nóng cuộn dây"
      },
      "answer": "B",
      "explanation": "Dòng điện cảm ứng chỉ xuất hiện khi số đường sức từ xuyên qua tiết diện cuộn dây dẫn kín biến thiên."
    },
    "related": []
  },
  {
    "id": "khtn_9_vat_li_dong_dien_xoay_chieu",
    "subject": "khtn",
    "grade": 9,
    "category": "Vật lí",
    "subcategory": "Vật lí",
    "name": "Dòng điện xoay chiều",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Dòng điện xoay chiều.",
      "Vận dụng đúng quy tắc/công thức của Dòng điện xoay chiều vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Dòng điện xoay chiều là dòng điện cảm ứng có cường độ và **chiều luân phiên thay đổi** theo thời gian.",
    "formulas": [
      "Tần số lưới điện Việt Nam: $f = 50\\text{ Hz}$ (đổi chiều $100$ lần mỗi giây)",
      "Hiệu điện thế hiệu dụng sinh hoạt: $U = 220\\text{ V}$"
    ],
    "formulaExplain": "Dòng điện xoay chiều có 4 tác dụng: nhiệt, phát sáng, từ và sinh lí.",
    "conditions": "Không phân biệt cực dương/âm như dòng điện một chiều.",
    "example": {
      "prompt": "Trong 1 giây, dòng điện xoay chiều tần số $50\\text{ Hz}$ đổi chiều bao nhiêu lần?",
      "solution": "Mỗi chu kì dòng điện đổi chiều $2$ lần → trong 1 giây đổi chiều $2 \\times 50 = 100$ lần."
    },
    "method": [
      "Nhớ: mỗi chu kì dòng xoay chiều đổi chiều đúng 2 lần."
    ],
    "commonErrors": [
      "Trả lời tần số $50\\text{ Hz}$ đổi chiều $50$ lần/giây (đúng phải là $100$ lần/giây)."
    ],
    "examTraps": [
      "Công suất hao phí trên đường dây tải điện tỉ lệ nghịch với $U^2$ — tăng $U$ lên $n$ lần, hao phí giảm $n^2$ lần."
    ],
    "memoryTip": "Xoay chiều VN: **220 V – 50 Hz – đổi chiều 100 lần/giây**.",
    "selfCheck": {
      "question": "Để giảm hao phí khi truyền tải điện năng đi xa, biện pháp hiệu quả nhất là:",
      "options": {
        "A": "Tăng chiều dài dây",
        "B": "Tăng hiệu điện thế trước khi truyền tải",
        "C": "Giảm hiệu điện thế",
        "D": "Dùng dây nhỏ hơn"
      },
      "answer": "B",
      "explanation": "Hao phí $P_{hp} = \\frac{P^2 R}{U^2}$ nên tăng $U$ giúp giảm mạnh hao phí."
    },
    "related": []
  },
  {
    "id": "khtn_6_hoa_hoc_cac_the_cua_chat",
    "subject": "khtn",
    "grade": 6,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Các thể của chất",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Các thể của chất.",
      "Vận dụng chính xác Các thể của chất vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Chất tồn tại ở 3 thể phổ biến: **Rắn** (hình dạng, thể tích xác định), **Lỏng** (thể tích xác định, không cố định hình dạng), **Khí** (chiếm toàn bộ thể tích bình chứa).",
    "formulas": [
      "Chuyển thể: Nóng chảy (R → L) | Đông đặc (L → R) | Bay hơi (L → K) | Ngưng tụ (K → L)."
    ],
    "formulaExplain": "Nước sôi ở $100^\\circ\\text{C}$ và đông đặc ở $0^\\circ\\text{C}$ (áp suất thường).",
    "conditions": "Sự bay hơi diễn ra ở mọi nhiệt độ; sự sôi chỉ diễn ra ở nhiệt độ sôi.",
    "example": {
      "prompt": "Giọt sương đọng trên lá vào sáng sớm là hiện tượng:",
      "solution": "Ngưng tụ (hơi nước lạnh biến thành nước lỏng)."
    },
    "method": [
      "Ghi nhớ mũi tên nóng (R → L → K) và lạnh (K → L → R)."
    ],
    "commonErrors": [
      "Nhầm lẫn giữa bay hơi (nhanh hơn khi gió mạnh, mặt thoáng rộng) và sự sôi."
    ],
    "examTraps": [
      "Trong suốt thời gian nóng chảy/sôi, nhiệt độ của chất tinh khiết **không đổi**."
    ],
    "memoryTip": "Nóng: Rắn → Lỏng → Khí; Lạnh: ngược lại.",
    "selfCheck": {
      "question": "Quá trình chuyển từ thể hơi (khí) sang thể lỏng gọi là:",
      "options": {
        "A": "Nóng chảy",
        "B": "Đông đặc",
        "C": "Bay hơi",
        "D": "Ngưng tụ"
      },
      "answer": "D",
      "explanation": "Hơi gặp lạnh chuyển thành lỏng là ngưng tụ."
    },
    "related": []
  },
  {
    "id": "khtn_6_hoa_hoc_oxygen_va_khong_khi",
    "subject": "khtn",
    "grade": 6,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Oxygen và không khí",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Oxygen và không khí.",
      "Vận dụng chính xác Oxygen và không khí vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Oxygen ($O_2$) là chất khí không màu, không mùi, ít tan trong nước, duy trì sự sống và sự cháy.",
    "formulas": [
      "Thành phần không khí: **78% Nitrogen**, **21% Oxygen**, ~1% khí khác ($CO_2$, hơi nước, khí hiếm)."
    ],
    "formulaExplain": "Không khí bị ô nhiễm khi chứa bụi mịn, khói xe, khí độc ($CO, SO_2$).",
    "conditions": "Không khí có tỉ lệ oxygen khoảng 1/5 thể tích.",
    "example": {
      "prompt": "Khí nào chiếm tỉ lệ lớn nhất trong không khí?",
      "solution": "Nitrogen ($N_2$), chiếm khoảng $78\\%$."
    },
    "method": [
      "Nhớ chính xác 3 con số: 78 – 21 – 1."
    ],
    "commonErrors": [
      "Nghĩ oxygen chiếm nhiều nhất trong không khí."
    ],
    "examTraps": [
      "Oxygen không tự cháy mà chỉ **duy trì sự cháy**."
    ],
    "memoryTip": "Không khí: 78% N, 21% O, 1% khác.",
    "selfCheck": {
      "question": "Khí chiếm khoảng 21% thể tích không khí là:",
      "options": {
        "A": "Nitrogen",
        "B": "Oxygen",
        "C": "Carbon dioxide",
        "D": "Argon"
      },
      "answer": "B",
      "explanation": "Oxygen chiếm 21% thể tích không khí."
    },
    "related": []
  },
  {
    "id": "khtn_6_hoa_hoc_vat_lieu",
    "subject": "khtn",
    "grade": 6,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Vật liệu",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Vật liệu.",
      "Vận dụng chính xác Vật liệu vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Vật liệu là chất hoặc hỗn hợp một số chất được dùng để chế tạo đồ vật (kim loại, nhựa, thủy tinh, gốm, gỗ, cao su).",
    "formulas": [
      "Mỗi vật liệu có tính chất đặc trưng: dẫn điện/nhiệt, độ cứng, độ dẻo, đàn hồi."
    ],
    "formulaExplain": "Chọn vật liệu phù hợp công năng và thân thiện môi trường (3R: Giảm thiểu – Tái sử dụng – Tái chế).",
    "conditions": "Nhựa khó phân hủy nên cần hạn chế đồ nhựa dùng một lần.",
    "example": {
      "prompt": "Vì sao vỏ dây điện bọc nhựa còn lõi làm bằng đồng?",
      "solution": "Đồng dẫn điện tốt; nhựa cách điện đảm bảo an toàn."
    },
    "method": [
      "Gắn vật liệu với tính chất nổi bật (cao su đàn hồi, kim loại dẫn điện, thủy tinh trong suốt)."
    ],
    "commonErrors": [
      "Nhầm \"vật liệu\" (gỗ, nhựa) với \"vật thể\" (cái bàn, chai nước)."
    ],
    "examTraps": [
      "Chú ý các biện pháp bảo vệ môi trường khi dùng vật liệu."
    ],
    "memoryTip": "Vật thể làm từ Vật liệu.",
    "selfCheck": {
      "question": "Vật liệu nào có tính đàn hồi tốt và không thấm nước?",
      "options": {
        "A": "Gỗ",
        "B": "Cao su",
        "C": "Thủy tinh",
        "D": "Gốm"
      },
      "answer": "B",
      "explanation": "Cao su đàn hồi tốt, cách điện và chống thấm."
    },
    "related": []
  },
  {
    "id": "khtn_6_hoa_hoc_nhien_lieu",
    "subject": "khtn",
    "grade": 6,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Nhiên liệu",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Nhiên liệu.",
      "Vận dụng chính xác Nhiên liệu vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Nhiên liệu là những chất khi cháy đều tỏa nhiệt và phát sáng (than đá, xăng dầu, khí gas, củi...).",
    "formulas": [
      "Chia 3 thể: rắn (củi, than), lỏng (xăng, dầu), khí (gas, biogas)."
    ],
    "formulaExplain": "Để cháy hiệu quả: cung cấp đủ oxygen và tăng diện tích tiếp xúc nhiên liệu.",
    "conditions": "Bảo quản xa nguồn lửa; tiết kiệm nhiên liệu hóa thạch.",
    "example": {
      "prompt": "Vì sao người ta chẻ nhỏ củi trước khi đun?",
      "solution": "Tăng diện tích tiếp xúc với oxygen giúp cháy nhanh và hết."
    },
    "method": [
      "Nêu 2 yếu tố chính giúp dùng nhiên liệu an toàn, tiết kiệm."
    ],
    "commonErrors": [
      "Dùng nước dập đám cháy xăng dầu (xăng nhẹ hơn nước sẽ làm cháy lan)."
    ],
    "examTraps": [
      "Xăng dầu, than đá là nhiên liệu hóa thạch không tái tạo."
    ],
    "memoryTip": "Đủ oxygen + diện tích tiếp xúc lớn → cháy hiệu quả.",
    "selfCheck": {
      "question": "Nhiên liệu nào sau đây ở thể khí?",
      "options": {
        "A": "Than đá",
        "B": "Dầu hỏa",
        "C": "Khí gas",
        "D": "Củi khô"
      },
      "answer": "C",
      "explanation": "Khí gas (LPG) thuộc nhóm nhiên liệu khí."
    },
    "related": []
  },
  {
    "id": "khtn_6_hoa_hoc_hon_hop",
    "subject": "khtn",
    "grade": 6,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Hỗn hợp",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Hỗn hợp.",
      "Vận dụng chính xác Hỗn hợp vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Hỗn hợp gồm hai hay nhiều chất trộn lẫn vào nhau. Chia thành hỗn hợp **đồng nhất** (nước muối loãng) và **không đồng nhất** (nước bùn, dầu ăn – nước).",
    "formulas": [
      "Huyền phù: hạt rắn lơ lửng trong lỏng | Nhũ tương: giọt lỏng lơ lửng trong lỏng khác không tan."
    ],
    "formulaExplain": "Chất tinh khiết có nhiệt độ nóng chảy/sôi cố định; hỗn hợp thì không.",
    "conditions": "Trộn lẫn vật lí, không tạo chất mới.",
    "example": {
      "prompt": "Sữa và dầu ăn trộn nước thuộc loại gì?",
      "solution": "Nhũ tương (chất lỏng phân tán trong chất lỏng khác)."
    },
    "method": [
      "Nhìn có đồng đều hoàn toàn hay tách lớp/đục lơ lửng."
    ],
    "commonErrors": [
      "Nhầm lẫn giữa huyền phù (rắn trong lỏng) và nhũ tương (lỏng trong lỏng)."
    ],
    "examTraps": [
      "Nước khoáng đóng chai là hỗn hợp, không phải nước tinh khiết."
    ],
    "memoryTip": "Huyền phù = Rắn lơ lửng; Nhũ tương = Lỏng lơ lửng.",
    "selfCheck": {
      "question": "Hỗn hợp nào là hỗn hợp đồng nhất?",
      "options": {
        "A": "Nước đục phù sa",
        "B": "Nước muối sinh lí",
        "C": "Dầu ăn và nước",
        "D": "Cát trộn gạo"
      },
      "answer": "B",
      "explanation": "Muối tan hoàn toàn trong nước tạo dung dịch đồng nhất."
    },
    "related": []
  },
  {
    "id": "khtn_6_hoa_hoc_dung_dich",
    "subject": "khtn",
    "grade": 6,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Dung dịch",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Dung dịch.",
      "Vận dụng chính xác Dung dịch vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Dung dịch là hỗn hợp **đồng nhất** gồm **chất tan** và **dung môi** (thường là nước).",
    "formulas": [
      "Dung dịch = Chất tan + Dung môi."
    ],
    "formulaExplain": "Nước đường: đường là chất tan, nước là dung môi.",
    "conditions": "Khuấy trộn, nghiền nhỏ chất rắn hoặc đun nóng giúp hòa tan nhanh hơn.",
    "example": {
      "prompt": "Trong nước biển, chất tan là gì?",
      "solution": "Muối ăn và các khoáng chất hòa tan."
    },
    "method": [
      "Phân biệt rõ dung dịch (trong suốt, đồng nhất) với huyền phù (đục)."
    ],
    "commonErrors": [
      "Gọi hỗn hợp bột sắn pha nước lạnh là dung dịch."
    ],
    "examTraps": [
      "Dung dịch có thể ở thể lỏng, khí (không khí) hoặc rắn (hợp kim)."
    ],
    "memoryTip": "Chất tan biến mất hoàn toàn trong dung môi → Dung dịch.",
    "selfCheck": {
      "question": "Cách nào giúp đường tan nhanh hơn trong nước?",
      "options": {
        "A": "Để yên nước lạnh",
        "B": "Khuấy đều và dùng nước ấm",
        "C": "Dùng đường cục to",
        "D": "Cho thêm dầu ăn"
      },
      "answer": "B",
      "explanation": "Tăng nhiệt độ và khuấy làm hạt tiếp xúc nhanh hơn."
    },
    "related": []
  },
  {
    "id": "khtn_6_hoa_hoc_cac_phuong_phap_tach_chat",
    "subject": "khtn",
    "grade": 6,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Các phương pháp tách chất",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Các phương pháp tách chất.",
      "Vận dụng chính xác Các phương pháp tách chất vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Dựa vào sự khác nhau về tính chất vật lí (kích thước hạt, độ tan, khối lượng riêng, nhiệt độ sôi) để tách các chất ra khỏi hỗn hợp.",
    "formulas": [
      "**Lọc**: chất rắn không tan | **Cô cạn**: chất rắn tan bền nhiệt | **Chiết**: hai chất lỏng không tan tách lớp."
    ],
    "formulaExplain": "Ví dụ: làm muối biển dùng cô cạn (bay hơi nước); tách dầu ăn – nước dùng phễu chiết.",
    "conditions": "Chọn đúng phương pháp dựa vào trạng thái hỗn hợp.",
    "example": {
      "prompt": "Để tách cát ra khỏi nước, ta dùng phương pháp nào?",
      "solution": "Phương pháp lọc."
    },
    "method": [
      "Nhìn rắn/lỏng, tan/không tan để gọi đúng tên."
    ],
    "commonErrors": [
      "Dùng lọc để tách muối ra khỏi nước muối (muối tan sẽ chui qua giấy lọc)."
    ],
    "examTraps": [
      "Chiết chỉ dùng cho 2 chất lỏng **không tan** vào nhau."
    ],
    "memoryTip": "Không tan → Lọc; Tan (muối) → Cô cạn; Tách lớp lỏng → Chiết.",
    "selfCheck": {
      "question": "Để tách dầu ăn nổi trên mặt nước, phương pháp thích hợp nhất là:",
      "options": {
        "A": "Lọc",
        "B": "Cô cạn",
        "C": "Chiết",
        "D": "Đốt cháy"
      },
      "answer": "C",
      "explanation": "Dầu và nước không tan, tách lớp rõ ràng."
    },
    "related": []
  },
  {
    "id": "khtn_7_hoa_hoc_nguyen_tu",
    "subject": "khtn",
    "grade": 7,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Nguyên tử",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Nguyên tử.",
      "Vận dụng chính xác Nguyên tử để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Nguyên tử là hạt vô cùng nhỏ, trung hòa về điện, gồm **hạt nhân** ở tâm (mang điện tích dương) và lớp **vỏ electron** mang điện tích âm.",
    "formulas": [
      "Số proton ($p$) = Số electron ($e$) = $Z$",
      "Khối lượng nguyên tử xấp xỉ khối lượng hạt nhân (amu)."
    ],
    "formulaExplain": "Hạt nhân gồm proton ($+1$, $1$ amu) và neutron ($0$, $1$ amu). Electron ($-1$, khối lượng rất nhỏ).",
    "conditions": "Mọi nguyên tử trung hòa điện đều có $p = e$.",
    "example": {
      "prompt": "Nguyên tử Carbon có $6$ proton. Số electron và điện tích hạt nhân là:",
      "solution": "6 electron; điện tích hạt nhân là $+6$."
    },
    "method": [
      "Khối lượng 1 amu xấp xỉ khối lượng 1 proton (hoặc 1 neutron)."
    ],
    "commonErrors": [
      "Nhầm neutron mang điện tích âm."
    ],
    "examTraps": [
      "Nguyên tử trung hòa điện vì tổng điện tích dương của proton bằng tổng điện tích âm của electron."
    ],
    "memoryTip": "p dương, n trung tính, e âm; luôn có p = e.",
    "selfCheck": {
      "question": "Hạt mang điện tích âm trong nguyên tử là:",
      "options": {
        "A": "Proton",
        "B": "Neutron",
        "C": "Electron",
        "D": "Hạt nhân"
      },
      "answer": "C",
      "explanation": "Electron chuyển động ở vỏ nguyên tử và mang điện âm."
    },
    "related": []
  },
  {
    "id": "khtn_7_hoa_hoc_bang_tuan_hoan",
    "subject": "khtn",
    "grade": 7,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Bảng tuần hoàn",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Bảng tuần hoàn.",
      "Vận dụng chính xác Bảng tuần hoàn để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Bảng tuần hoàn sắp xếp các nguyên tố hóa học theo chiều tăng dần của **điện tích hạt nhân**.",
    "formulas": [
      "Số thứ tự ô = Số proton ($Z$)",
      "Số chu kì = Số lớp electron",
      "Số nhóm A = Số electron lớp ngoài cùng"
    ],
    "formulaExplain": "Bên trái là kim loại (trừ H); bên phải là phi kim; cột cuối cùng là khí hiếm.",
    "conditions": "Học kĩ 20 nguyên tố đầu tiên (H đến Ca).",
    "example": {
      "prompt": "Nguyên tố ở ô số 11 (Na) có 3 lớp e, lớp ngoài cùng 1 e → nằm ở:",
      "solution": "Chu kì 3, nhóm IA (là kim loại)."
    },
    "method": [
      "Sắp xếp e theo lớp: lớp 1 tối đa 2, lớp 2 tối đa 8."
    ],
    "commonErrors": [
      "Xếp bảng tuần hoàn theo khối lượng thay vì điện tích hạt nhân."
    ],
    "examTraps": [
      "Nguyên tố khí hiếm (He, Ne, Ar) lớp ngoài cùng bão hòa (2e hoặc 8e) nên rất bền vững."
    ],
    "memoryTip": "Ô = p; Chu kì = số lớp; Nhóm = e ngoài cùng.",
    "selfCheck": {
      "question": "Các nguyên tố trong bảng tuần hoàn được sắp xếp theo chiều tăng dần của:",
      "options": {
        "A": "Khối lượng riêng",
        "B": "Điện tích hạt nhân",
        "C": "Số neutron",
        "D": "Nhiệt độ sôi"
      },
      "answer": "B",
      "explanation": "Nguyên tắc cơ bản của bảng tuần hoàn hiện đại."
    },
    "related": []
  },
  {
    "id": "khtn_7_hoa_hoc_phan_tu",
    "subject": "khtn",
    "grade": 7,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Phân tử",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Phân tử.",
      "Vận dụng chính xác Phân tử để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Phân tử là hạt đại diện cho chất, gồm một số nguyên tử liên kết với nhau và thể hiện đầy đủ tính chất hóa học của chất đó.",
    "formulas": [
      "Khối lượng phân tử = Tổng khối lượng các nguyên tử tạo nên phân tử (đơn vị: amu)."
    ],
    "formulaExplain": "Đơn chất tạo bởi 1 loại nguyên tố ($O_2, Fe$); Hợp chất tạo bởi từ 2 loại nguyên tố trở lên ($H_2O, NaCl$).",
    "conditions": "Cần thuộc khối lượng nguyên tử phổ biến: H=1, C=12, N=14, O=16, Na=23, S=32, Cl=35.5, Fe=56.",
    "example": {
      "prompt": "Tính khối lượng phân tử $CO_2$.",
      "solution": "$12 + 2 \\times 16 = 44$ amu."
    },
    "method": [
      "Đếm chuẩn chỉ số dưới chân của mỗi nguyên tố."
    ],
    "commonErrors": [
      "Quên nhân chỉ số khi tính khối lượng phân tử."
    ],
    "examTraps": [
      "$O_2, N_2, H_2$ có 2 nguyên tử nhưng chỉ có 1 nguyên tố nên là **đơn chất**."
    ],
    "memoryTip": "1 nguyên tố = đơn chất; $\\ge 2$ nguyên tố = hợp chất.",
    "selfCheck": {
      "question": "Khối lượng phân tử của nước ($H_2O$) là:",
      "options": {
        "A": "17 amu",
        "B": "18 amu",
        "C": "16 amu",
        "D": "20 amu"
      },
      "answer": "B",
      "explanation": "$2 \\times 1 + 16 = 18$ amu."
    },
    "related": []
  },
  {
    "id": "khtn_7_hoa_hoc_lien_ket_ion",
    "subject": "khtn",
    "grade": 7,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Liên kết ion",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Liên kết ion.",
      "Vận dụng chính xác Liên kết ion để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Liên kết ion được hình thành do lực hút tĩnh điện giữa các ion mang điện tích trái dấu (ion dương và ion âm).",
    "formulas": [
      "Thường xảy ra giữa **kim loại điển hình** (nhường e → ion dương) và **phi kim điển hình** (nhận e → ion âm)."
    ],
    "formulaExplain": "Ví dụ: $Na$ nhường 1e tạo $Na^+$; $Cl$ nhận 1e tạo $Cl^-$ → hút nhau tạo muối $NaCl$.",
    "conditions": "Hợp chất ion thường là chất rắn ở nhiệt độ thường, tan trong nước tạo dung dịch dẫn điện.",
    "example": {
      "prompt": "Chất nào chứa liên kết ion: $NaCl, H_2O, CO_2, O_2$?",
      "solution": "$NaCl$ (tạo bởi kim loại $Na$ và phi kim $Cl$)."
    },
    "method": [
      "Thấy kim loại + phi kim → ưu tiên liên kết ion."
    ],
    "commonErrors": [
      "Nhầm phân tử $H_2O$ (phi kim + phi kim) là hợp chất ion."
    ],
    "examTraps": [
      "Liên kết ion có nhiệt độ nóng chảy và nhiệt độ sôi khá cao."
    ],
    "memoryTip": "Kim loại + Phi kim = Liên kết ION.",
    "selfCheck": {
      "question": "Hợp chất nào sau đây có liên kết ion?",
      "options": {
        "A": "CO₂",
        "B": "CH₄",
        "C": "MgO",
        "D": "H₂O"
      },
      "answer": "C",
      "explanation": "$Mg$ là kim loại, $O$ là phi kim."
    },
    "related": []
  },
  {
    "id": "khtn_7_hoa_hoc_lien_ket_cong_hoa_tri",
    "subject": "khtn",
    "grade": 7,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Liên kết cộng hóa trị",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Liên kết cộng hóa trị.",
      "Vận dụng chính xác Liên kết cộng hóa trị để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Liên kết cộng hóa trị được hình thành do sự **dùng chung** một hay nhiều cặp electron giữa hai nguyên tử.",
    "formulas": [
      "Thường xảy ra giữa **các nguyên tử phi kim** với nhau ($H_2, O_2, H_2O, CO_2, NH_3$)."
    ],
    "formulaExplain": "Mỗi cặp e dùng chung tạo thành 1 liên kết đơn.",
    "conditions": "Nhờ dùng chung e, các nguyên tử đạt cấu hình bền vững của khí hiếm (2e hoặc 8e lớp ngoài cùng).",
    "example": {
      "prompt": "Trong phân tử $H_2$, hai nguyên tử H dùng chung mấy cặp electron?",
      "solution": "1 cặp electron."
    },
    "method": [
      "Thấy phi kim + phi kim → liên kết cộng hóa trị."
    ],
    "commonErrors": [
      "Nhầm \"dùng chung\" thành \"nhường – nhận\" electron."
    ],
    "examTraps": [
      "Chất cộng hóa trị thường tồn tại ở thể khí hoặc lỏng, nhiệt độ sôi thấp hơn chất ion."
    ],
    "memoryTip": "Phi kim + Phi kim = Cộng hóa trị (dùng chung e).",
    "selfCheck": {
      "question": "Bản chất của liên kết cộng hóa trị là:",
      "options": {
        "A": "Chuyển hẳn electron",
        "B": "Dùng chung electron",
        "C": "Lực hút từ trường",
        "D": "Lực hấp dẫn"
      },
      "answer": "B",
      "explanation": "Các nguyên tử góp chung electron để đạt vỏ bền."
    },
    "related": []
  },
  {
    "id": "khtn_7_hoa_hoc_hoa_tri",
    "subject": "khtn",
    "grade": 7,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Hóa trị",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Hóa trị.",
      "Vận dụng chính xác Hóa trị để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Hóa trị là con số biểu thị khả năng liên kết của nguyên tử hay nhóm nguyên tử trong hợp chất cộng hóa trị/ion.",
    "formulas": [
      "Quy tắc hóa trị với hợp chất $A_x B_y$: $x \\cdot a = y \\cdot b$."
    ],
    "formulaExplain": "Hóa trị thường gặp: H (I), O (II), Na/K (I), Mg/Ca/Zn (II), Al (III), Cl (I).",
    "conditions": "Áp dụng nhanh quy tắc chéo khi lập công thức hóa học.",
    "example": {
      "prompt": "Tìm hóa trị của $Fe$ trong $Fe_2O_3$.",
      "solution": "$2 \\cdot a = 3 \\cdot II \\Rightarrow a = III$."
    },
    "method": [
      "Nhớ chuẩn hóa trị của O là II và H là I để suy ra các nguyên tố còn lại."
    ],
    "commonErrors": [
      "Không rút gọn tối giản tỉ lệ chỉ số $x : y$."
    ],
    "examTraps": [
      "Một số nguyên tố có nhiều hóa trị (như Fe: II, III; Cu: I, II; S: IV, VI)."
    ],
    "memoryTip": "Quy tắc hóa trị: tích chỉ số và hóa trị luôn bằng nhau.",
    "selfCheck": {
      "question": "Hóa trị của $S$ trong hợp chất $SO_2$ là:",
      "options": {
        "A": "II",
        "B": "III",
        "C": "IV",
        "D": "VI"
      },
      "answer": "C",
      "explanation": "$1 \\cdot a = 2 \\cdot II \\Rightarrow a = IV$."
    },
    "related": []
  },
  {
    "id": "khtn_7_hoa_hoc_cong_thuc_hoa_hoc",
    "subject": "khtn",
    "grade": 7,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Công thức hóa học",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Công thức hóa học.",
      "Vận dụng chính xác Công thức hóa học để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Công thức hóa học biểu diễn thành phần nguyên tố và số lượng nguyên tử của từng nguyên tố trong một phân tử chất.",
    "formulas": [
      "Thành phần % nguyên tố $A$ trong hợp chất: $\\%m_A = \\frac{x \\cdot M_A}{M_{\\text{hợp chất}}} \\times 100\\%$."
    ],
    "formulaExplain": "Lập nhanh công thức theo quy tắc chéo hóa trị và rút gọn tối giản.",
    "conditions": "Tổng % các nguyên tố trong hợp chất luôn bằng $100\\%$.",
    "example": {
      "prompt": "Lập CTHH hợp chất tạo bởi $Al$ (III) và $O$ (II).",
      "solution": "Chéo hóa trị: $Al_2O_3$."
    },
    "method": [
      "Viết đúng kí hiệu hóa học (chữ đầu in hoa, chữ sau viết thường)."
    ],
    "commonErrors": [
      "Quên rút gọn $C_2O_4$ thành $CO_2$."
    ],
    "examTraps": [
      "Với đơn chất kim loại (Fe, Cu, Al), CTHH chính là kí hiệu nguyên tố."
    ],
    "memoryTip": "Lập công thức: chéo hóa trị rồi rút gọn tối giản.",
    "selfCheck": {
      "question": "Công thức hóa học đúng của hợp chất giữa $Ca$ (II) và $Cl$ (I) là:",
      "options": {
        "A": "CaCl",
        "B": "Ca₂Cl",
        "C": "CaCl₂",
        "D": "Ca₂Cl₂"
      },
      "answer": "C",
      "explanation": "Áp dụng chéo hóa trị II và I được $CaCl_2$."
    },
    "related": []
  },
  {
    "id": "khtn_8_hoa_hoc_bien_doi_vat_li",
    "subject": "khtn",
    "grade": 8,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Biến đổi vật lí",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Biến đổi vật lí.",
      "Vận dụng đúng quy tắc/công thức của Biến đổi vật lí vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Biến đổi vật lí là sự thay đổi về **trạng thái, hình dạng, kích thước** của chất nhưng **không tạo ra chất mới**.",
    "formulas": [
      "Ví dụ: nước đá tan chảy, nước bay hơi, hòa tan muối vào nước, uốn cong thanh sắt."
    ],
    "formulaExplain": "Thành phần hóa học của chất hoàn toàn không thay đổi.",
    "conditions": "Không xuất hiện chất có tính chất khác ban đầu.",
    "example": {
      "prompt": "Hòa tan đường vào nước ấm là biến đổi gì?",
      "solution": "Biến đổi vật lí (đường vẫn là đường, cô cạn lại thu được đường)."
    },
    "method": [
      "Tự hỏi: 'Có sinh ra chất mới không?' → Không = Vật lí."
    ],
    "commonErrors": [
      "Nhầm việc hòa tan muối/đường là biến đổi hóa học."
    ],
    "examTraps": [
      "Sôi, đông đặc, nóng chảy, ngưng tụ đều là biến đổi vật lí."
    ],
    "memoryTip": "Không có chất mới = **Vật lí**.",
    "selfCheck": {
      "question": "Quá trình nào sau đây là biến đổi vật lí?",
      "options": {
        "A": "Đốt cháy giấy",
        "B": "Sắt bị gỉ",
        "C": "Nước lỏng đông đặc thành nước đá",
        "D": "Nấu chín cơm"
      },
      "answer": "C",
      "explanation": "Chỉ đổi trạng thái từ lỏng sang rắn, vẫn là chất H₂O."
    },
    "related": []
  },
  {
    "id": "khtn_8_hoa_hoc_bien_doi_hoa_hoc",
    "subject": "khtn",
    "grade": 8,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Biến đổi hóa học",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Biến đổi hóa học.",
      "Vận dụng đúng quy tắc/công thức của Biến đổi hóa học vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Biến đổi hóa học là quá trình biến đổi từ chất này thành **chất mới** có tính chất khác hẳn.",
    "formulas": [
      "Dấu hiệu nhận biết: đổi màu, xuất hiện chất khí ($\\uparrow$), kết tủa ($\\downarrow$), tỏa nhiệt / phát sáng."
    ],
    "formulaExplain": "Trong phản ứng hóa học, liên kết giữa các nguyên tử thay đổi, nhưng **số lượng nguyên tử mỗi nguyên tố giữ nguyên**.",
    "conditions": "Tạo ra ít nhất một chất mới.",
    "example": {
      "prompt": "Đốt cháy khí hydrogen trong không khí tạo nước là biến đổi gì?",
      "solution": "Biến đổi hóa học (tạo ra chất mới là $\\text{H}_2\\text{O}$)."
    },
    "method": [
      "Soi dấu hiệu tạo chất mới (mùi mới, khí, kết tủa, màu mới, cháy)."
    ],
    "commonErrors": [
      "Cho rằng số phân tử luôn giữ nguyên (số **nguyên tử** mới bảo toàn!)."
    ],
    "examTraps": [
      "Cháy nến gồm cả 2: nến chảy lỏng (vật lí) và bấc/paraffin cháy (hóa học)."
    ],
    "memoryTip": "Có chất mới sinh ra = **Hóa học**.",
    "selfCheck": {
      "question": "Quá trình nào sau đây là biến đổi hóa học?",
      "options": {
        "A": "Cắt nhỏ tờ giấy",
        "B": "Bẻ gãy viên phấn",
        "C": "Đinh sắt để lâu ngoài không khí ẩm bị gỉ",
        "D": "Hòa tan muối vào nước"
      },
      "answer": "C",
      "explanation": "Gỉ sắt là chất mới tạo thành do Fe tác dụng với O₂ và H₂O."
    },
    "related": []
  },
  {
    "id": "khtn_8_hoa_hoc_dinh_luat_bao_toan_khoi_luong",
    "subject": "khtn",
    "grade": 8,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Định luật bảo toàn khối lượng",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Định luật bảo toàn khối lượng.",
      "Vận dụng đúng quy tắc/công thức của Định luật bảo toàn khối lượng vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Trong một phản ứng hóa học, tổng khối lượng của các chất sản phẩm **bằng** tổng khối lượng của các chất tham gia phản ứng.",
    "formulas": [
      "$$m_A + m_B = m_C + m_D$$"
    ],
    "formulaExplain": "Nguyên nhân: số nguyên tử mỗi nguyên tố trước và sau phản ứng không đổi.",
    "conditions": "Cần tính **đủ cả** khối lượng chất khí bay lên (nếu có).",
    "example": {
      "prompt": "Nung $10\\text{ g } \\text{CaCO}_3$ được $5{,}6\\text{ g } \\text{CaO}$ và khí $\\text{CO}_2$. Tính $m_{\\text{CO}_2}$.",
      "solution": "$m_{\\text{CO}_2} = 10 - 5{,}6 = 4{,}4\\text{ g}$."
    },
    "method": [
      "Viết đúng phương trình bảo toàn khối lượng theo chất tham gia = sản phẩm."
    ],
    "commonErrors": [
      "Quên cộng khối lượng chất khí $\\text{O}_2$ lấy từ không khí khi đốt cháy."
    ],
    "examTraps": [
      "Để mở nắp bình có khí thoát ra thì cân sẽ thấy khối lượng giảm (chính là lượng khí thoát đi)."
    ],
    "memoryTip": "Tổng khối lượng **TRƯỚC = SAU**.",
    "selfCheck": {
      "question": "Đốt cháy $3\\text{ g}$ carbon cần $8\\text{ g}$ oxygen thu được bao nhiêu gam $\\text{CO}_2$?",
      "options": {
        "A": "5 g",
        "B": "11 g",
        "C": "24 g",
        "D": "8 g"
      },
      "answer": "B",
      "explanation": "$m_{\\text{CO}_2} = 3 + 8 = 11\\text{ g}$."
    },
    "related": []
  },
  {
    "id": "khtn_8_hoa_hoc_phuong_trinh_hoa_hoc",
    "subject": "khtn",
    "grade": 8,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Phương trình hóa học",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Phương trình hóa học.",
      "Vận dụng đúng quy tắc/công thức của Phương trình hóa học vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Phương trình hóa học biểu diễn ngắn gọn phản ứng hóa học bằng công thức hóa học của các chất tham gia và sản phẩm kèm **hệ số cân bằng**.",
    "formulas": [
      "3 bước lập: (1) Viết sơ đồ → (2) Cân bằng số nguyên tử → (3) Hoàn thiện mũi tên `→`."
    ],
    "formulaExplain": "Hệ số cân bằng cho biết **tỉ lệ số nguyên tử, số phân tử và tỉ lệ số mol** giữa các chất.",
    "conditions": "Chỉ được đổi **hệ số đứng trước**, tuyệt đối KHÔNG đổi chỉ số dưới chân công thức!",
    "example": {
      "prompt": "Cân bằng: $\\text{Fe} + \\text{O}_2 \\to \\text{Fe}_3\\text{O}_4$.",
      "solution": "$3\\text{Fe} + 2\\text{O}_2 \\xrightarrow{t^\\circ} \\text{Fe}_3\\text{O}_4$."
    },
    "method": [
      "Cân bằng nguyên tố xuất hiện ít nhất hoặc có chỉ số lẻ trước."
    ],
    "commonErrors": [
      "Tự ý sửa $\\text{O}_2$ thành $\\text{O}_3$ cho dễ bằng."
    ],
    "examTraps": [
      "Đừng quên điều kiện phản ứng ($t^\\circ$, xúc tác, ánh sáng) trên mũi tên."
    ],
    "memoryTip": "Đổi **hệ số trước** — cấm sửa **chỉ số dưới**!",
    "selfCheck": {
      "question": "Hệ số cân bằng lần lượt của $\\text{H}_2, \\text{O}_2, \\text{H}_2\\text{O}$ trong $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$ là:",
      "options": {
        "A": "1, 1, 1",
        "B": "2, 1, 2",
        "C": "2, 2, 2",
        "D": "1, 2, 1"
      },
      "answer": "B",
      "explanation": "4 nguyên tử H và 2 nguyên tử O bằng nhau ở cả hai vế."
    },
    "related": []
  },
  {
    "id": "khtn_8_hoa_hoc_mol",
    "subject": "khtn",
    "grade": 8,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Mol",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Mol.",
      "Vận dụng đúng quy tắc/công thức của Mol vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Mol là lượng chất có chứa NA ≈ 6,022 × 10²³ nguyên tử hoặc phân tử của chất đó.",
    "formulas": [
      "$$n = \\frac{m}{M}; \\quad n = \\frac{V}{24{,}79} \\text{ (đkc: 25°C, 1 bar)}$$"
    ],
    "formulaExplain": "n: số mol (mol); m: khối lượng (g); M: khối lượng mol (g/mol); V: thể tích khí ở điều kiện chuẩn (L).",
    "conditions": "Áp dụng đúng phạm vi kiến thức lớp 8; luôn kiểm tra điều kiện xác định/giả thiết trước khi biến đổi.",
    "example": {
      "prompt": "Bài tập minh họa áp dụng kiến thức: Mol.",
      "solution": "Bước 1: Xác định dữ kiện và yêu cầu đề bài liên quan đến Mol.\nBước 2: Chọn đúng định nghĩa/công thức và kiểm tra điều kiện.\nBước 3: Trình bày phép tính/lập luận rõ ràng và kết luận."
    },
    "method": [
      "Đọc kỹ đề, gạch chân từ khóa và điều kiện.",
      "Nhắc lại công thức/định nghĩa cốt lõi liên quan.",
      "Giải từng bước, không nhảy bước khi biến đổi.",
      "Thử lại kết quả và đối chiếu điều kiện ban đầu."
    ],
    "commonErrors": [
      "Nhầm lẫn dấu, đơn vị hoặc điều kiện áp dụng khi làm bài về Mol.",
      "Áp dụng máy móc công thức mà không hiểu bản chất."
    ],
    "examTraps": [
      "Theo GDPT 2018, thể tích 1 mol khí ở đkc (25°C, 1 bar) là 24,79 L (không phải 22,4 L như chương trình cũ!)."
    ],
    "memoryTip": "Gắn Mol với 1 ví dụ điển hình và 1 lỗi sai hay gặp để ghi nhớ lâu hơn.",
    "selfCheck": {
      "question": "Ở điều kiện chuẩn (25°C, 1 bar), 1 mol khí bất kì chiếm thể tích xấp xỉ:",
      "options": {
        "A": "22,4 L",
        "B": "24,79 L",
        "C": "20 L",
        "D": "18 L"
      },
      "answer": "B",
      "explanation": "Chương trình GDPT 2018 quy định đkc (25°C, 1 bar) thì Vm ≈ 24,79 L/mol."
    },
    "related": []
  },
  {
    "id": "khtn_8_hoa_hoc_ti_khoi",
    "subject": "khtn",
    "grade": 8,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Tỉ khối",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Tỉ khối.",
      "Vận dụng đúng quy tắc/công thức của Tỉ khối vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Tỉ khối của chất khí A đối với khí B ($d_{A/B}$) cho biết khí A nặng hay nhẹ hơn khí B bao nhiêu lần.",
    "formulas": [
      "$$d_{A/B} = \\frac{M_A}{M_B}$$",
      "$$d_{A/kk} = \\frac{M_A}{29}$$"
    ],
    "formulaExplain": "Nếu $d > 1$: khí A nặng hơn; $d < 1$: khí A nhẹ hơn. $M_{kk} \\approx 29\\text{ g/mol}$.",
    "conditions": "Chỉ áp dụng cho **chất khí**.",
    "example": {
      "prompt": "Khí $\\text{CO}_2$ ($M = 44$) nặng hay nhẹ hơn không khí bao nhiêu lần?",
      "solution": "$d_{\\text{CO}_2/kk} = \\frac{44}{29} \\approx 1{,}52$ → nặng hơn khoảng $1{,}52$ lần."
    },
    "method": [
      "Dùng $d_{A/kk}$ để biết cách **đặt bình thu khí**: nặng hơn → ngửa bình; nhẹ hơn → úp bình."
    ],
    "commonErrors": [
      "Lấy nhầm $M_{kk} = 28$ hoặc $32$ thay vì **$29$**."
    ],
    "examTraps": [
      "Khí nhẹ nhất là $\\text{H}_2$ ($M = 2$)."
    ],
    "memoryTip": "So với không khí luôn chia **$29$**.",
    "selfCheck": {
      "question": "Khí nào sau đây nhẹ hơn không khí?",
      "options": {
        "A": "CO₂ (44)",
        "B": "O₂ (32)",
        "C": "Cl₂ (71)",
        "D": "CH₄ (16)"
      },
      "answer": "D",
      "explanation": "$M_{\\text{CH}_4} = 16 < 29$ nên nhẹ hơn không khí."
    },
    "related": []
  },
  {
    "id": "khtn_8_hoa_hoc_nong_do_phan_tram_c",
    "subject": "khtn",
    "grade": 8,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Nồng độ phần trăm C%",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Nồng độ phần trăm C%.",
      "Vận dụng đúng quy tắc/công thức của Nồng độ phần trăm C% vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Nồng độ phần trăm ($C\\%$) cho biết số gam chất tan có trong $100\\text{ g}$ dung dịch.",
    "formulas": [
      "$$C\\% = \\frac{m_{ct}}{m_{dd}} \\cdot 100\\%$$",
      "$m_{dd} = m_{ct} + m_{\\text{dung môi}}$"
    ],
    "formulaExplain": "$m_{ct}$: khối lượng chất tan (g); $m_{dd}$: khối lượng dung dịch (g).",
    "conditions": "Không cộng khối lượng chất kết tủa hoặc khí bay ra vào $m_{dd}$ sau phản ứng.",
    "example": {
      "prompt": "Hòa tan $20\\text{ g}$ muối vào $80\\text{ g}$ nước. Tính $C\\%$.",
      "solution": "$m_{dd} = 20 + 80 = 100\\text{ g} \\Rightarrow C\\% = \\frac{20}{100} \\cdot 100\\% = 20\\%$."
    },
    "method": [
      "Tính $m_{dd}$ trước rồi mới lấy $m_{ct} / m_{dd}$."
    ],
    "commonErrors": [
      "Lấy $m_{ct}$ chia cho $m_{\\text{nước}}$ thay vì $m_{dd}$."
    ],
    "examTraps": [
      "Nước muối sinh lí $0{,}9\\%$ có $0{,}9\\text{ g}$ NaCl trong $100\\text{ g}$ dung dịch."
    ],
    "memoryTip": "$C\\%$ luôn chia cho **$m_{\\text{dung dịch}}$** (chất tan + nước).",
    "selfCheck": {
      "question": "Hòa tan $10\\text{ g}$ đường vào $90\\text{ g}$ nước thu được dung dịch có nồng độ:",
      "options": {
        "A": "9%",
        "B": "10%",
        "C": "11,1%",
        "D": "90%"
      },
      "answer": "B",
      "explanation": "$m_{dd} = 10 + 90 = 100\\text{ g} \\Rightarrow C\\% = 10\\%$."
    },
    "related": []
  },
  {
    "id": "khtn_8_hoa_hoc_nong_do_mol_cm",
    "subject": "khtn",
    "grade": 8,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Nồng độ mol CM",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Nồng độ mol CM.",
      "Vận dụng đúng quy tắc/công thức của Nồng độ mol CM vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Nồng độ mol ($C_M$) cho biết số mol chất tan có trong **$1$ lít** dung dịch.",
    "formulas": [
      "$$C_M = \\frac{n}{V} \\quad \\Rightarrow \\quad n = C_M \\cdot V$$"
    ],
    "formulaExplain": "$n$: số mol chất tan (mol); $V$: thể tích dung dịch (**lít, L**); đơn vị $C_M$: mol/L hoặc **M**.",
    "conditions": "Bắt buộc đổi mL sang **L** (chia $1000$).",
    "example": {
      "prompt": "Hòa tan $0{,}5\\text{ mol}$ NaOH vào $250\\text{ mL}$ dung dịch. Tính $C_M$.",
      "solution": "$V = 0{,}25\\text{ L} \\Rightarrow C_M = \\frac{0{,}5}{0{,}25} = 2\\text{ M}$."
    },
    "method": [
      "Đổi mL → L trước tiên, rồi áp dụng $C_M = n / V$."
    ],
    "commonErrors": [
      "Quên đổi $V$ từ mL sang L."
    ],
    "examTraps": [
      "Khi pha loãng dung dịch, **số mol chất tan $n$ không đổi**."
    ],
    "memoryTip": "$C_M = n / V$ (nhớ $V$ luôn tính bằng **LÍT**).",
    "selfCheck": {
      "question": "Trong $2\\text{ L}$ dung dịch HCl $0{,}5\\text{ M}$ có chứa số mol HCl là:",
      "options": {
        "A": "0,25 mol",
        "B": "1 mol",
        "C": "2,5 mol",
        "D": "4 mol"
      },
      "answer": "B",
      "explanation": "$n = C_M \\cdot V = 0{,}5 \\cdot 2 = 1\\text{ mol}$."
    },
    "related": []
  },
  {
    "id": "khtn_8_hoa_hoc_toc_do_phan_ung",
    "subject": "khtn",
    "grade": 8,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Tốc độ phản ứng",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Tốc độ phản ứng.",
      "Vận dụng đúng quy tắc/công thức của Tốc độ phản ứng vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Tốc độ phản ứng là đại lượng chỉ mức độ **nhanh hay chậm** của một phản ứng hóa học.",
    "formulas": [
      "5 yếu tố làm tăng tốc độ: tăng **nồng độ**, tăng **nhiệt độ**, tăng **diện tích tiếp xúc**, tăng **áp suất** (với khí), dùng **chất xúc tác**."
    ],
    "formulaExplain": "Chất xúc tác làm tăng tốc độ phản ứng nhưng **không bị tiêu hao** sau phản ứng.",
    "conditions": "Trong thực tế, bảo quản thực phẩm trong tủ lạnh là **giảm nhiệt độ** để làm chậm phản ứng phân hủy.",
    "example": {
      "prompt": "Vì sao khi nhóm bếp củi người ta chẻ nhỏ củi ra?",
      "solution": "Để tăng **diện tích tiếp xúc** giữa củi và oxygen, giúp cháy nhanh hơn."
    },
    "method": [
      "Xác định yếu tố thay đổi (nhiệt độ, nghiền nhỏ, đun nóng, thêm men/xúc tác)."
    ],
    "commonErrors": [
      "Cho rằng chất xúc tác tham gia phản ứng và biến mất."
    ],
    "examTraps": [
      "Dùng bột Zn phản ứng với HCl nhanh hơn viên Zn cùng khối lượng."
    ],
    "memoryTip": "Nóng hơn — Đặc hơn — Nhỏ hơn — Xúc tác → **Nhanh hơn!**",
    "selfCheck": {
      "question": "Biện pháp nào sau đây làm **giảm** tốc độ hỏng của thực phẩm?",
      "options": {
        "A": "Để nơi nắng nóng",
        "B": "Cho vào tủ lạnh (giảm nhiệt độ)",
        "C": "Nghiền nhỏ ra",
        "D": "Thêm chất xúc tác"
      },
      "answer": "B",
      "explanation": "Giảm nhiệt độ làm chậm tốc độ các phản ứng sinh hóa gây ôi thiu."
    },
    "related": []
  },
  {
    "id": "khtn_8_hoa_hoc_acid",
    "subject": "khtn",
    "grade": 8,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Acid",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Acid.",
      "Vận dụng đúng quy tắc/công thức của Acid vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Acid là những hợp chất có nguyên tử **hydrogen** liên kết với gốc acid; khi tan trong nước tạo ra ion **$\\text{H}^+$**.",
    "formulas": [
      "Quỳ tím → **đỏ**",
      "$\\text{Acid} + \\text{Kim loại (trước H)} \\to \\text{Muối} + \\text{H}_2\\uparrow$",
      "$\\text{Acid} + \\text{Base} \\to \\text{Muối} + \\text{H}_2\\text{O}$"
    ],
    "formulaExplain": "Acid hay gặp: HCl, $\\text{H}_2\\text{SO}_4$, $\\text{HNO}_3$, $\\text{CH}_3\\text{COOH}$.",
    "conditions": "Khi pha loãng $\\text{H}_2\\text{SO}_4$ đặc: rót **từ từ acid vào nước** (tuyệt đối không đổ ngược lại!).",
    "example": {
      "prompt": "Dấu hiệu nhận biết dung dịch acid bằng giấy quỳ tím:",
      "solution": "Quỳ tím chuyển sang màu **đỏ**."
    },
    "method": [
      "Nhận diện công thức acid bắt đầu bằng H (như HCl, $\\text{H}_2\\text{SO}_4$)."
    ],
    "commonErrors": [
      "Đổ nước vào acid đặc khi pha loãng (rất nguy hiểm do tỏa nhiệt sôi bắn)."
    ],
    "examTraps": [
      "$\\text{pH}$ của dung dịch acid luôn **$< 7$**."
    ],
    "memoryTip": "Acid: **$\\text{H}^+$** — **Quỳ Đỏ** — **pH < 7**.",
    "selfCheck": {
      "question": "Dung dịch acid làm quỳ tím chuyển màu gì?",
      "options": {
        "A": "Xanh",
        "B": "Đỏ",
        "C": "Tím",
        "D": "Vàng"
      },
      "answer": "B",
      "explanation": "Dung dịch acid có pH < 7 và làm quỳ tím hóa đỏ."
    },
    "related": []
  },
  {
    "id": "khtn_8_hoa_hoc_base",
    "subject": "khtn",
    "grade": 8,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Base",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Base.",
      "Vận dụng đúng quy tắc/công thức của Base vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Base là những hợp chất có nguyên tử kim loại liên kết với nhóm hydroxide (**$-\\text{OH}$**); khi tan trong nước tạo ra ion **$\\text{OH}^-$**.",
    "formulas": [
      "Base tan (kiềm): NaOH, KOH, $\\text{Ca(OH)}_2$, $\\text{Ba(OH)}_2$",
      "Quỳ tím → **xanh**; phenolphthalein không màu → **hồng**"
    ],
    "formulaExplain": "Kiềm tác dụng với acid (phản ứng trung hòa) và acidic oxide ($\\text{CO}_2, \\text{SO}_2$).",
    "conditions": "Chỉ **base tan (kiềm)** mới làm đổi màu chất chỉ thị.",
    "example": {
      "prompt": "Trong các base sau, chất nào là base tan (kiềm): NaOH, $\\text{Cu(OH)}_2$, $\\text{Fe(OH)}_3$?",
      "solution": "Chỉ có **NaOH** là base tan (kiềm)."
    },
    "method": [
      "Ghi nhớ 4 kiềm thường gặp: **Na, K, Ca, Ba** (NaOH, KOH, Ca(OH)₂, Ba(OH)₂)."
    ],
    "commonErrors": [
      "Cho rằng $\\text{Cu(OH)}_2$ làm quỳ tím hóa xanh (không tan!)."
    ],
    "examTraps": [
      "$\\text{pH}$ của dung dịch base luôn **$> 7$**."
    ],
    "memoryTip": "Base tan: **$-\\text{OH}$** — **Quỳ Xanh** — **pH > 7**.",
    "selfCheck": {
      "question": "Dung dịch NaOH làm phenolphthalein không màu chuyển sang màu:",
      "options": {
        "A": "Xanh",
        "B": "Đỏ cam",
        "C": "Hồng",
        "D": "Không đổi màu"
      },
      "answer": "C",
      "explanation": "Phenolphthalein chuyển hồng đặc trưng trong môi trường kiềm (base tan)."
    },
    "related": []
  },
  {
    "id": "khtn_8_hoa_hoc_ph",
    "subject": "khtn",
    "grade": 8,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "pH",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về pH.",
      "Vận dụng đúng quy tắc/công thức của pH vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Thang pH (từ $0$ đến $14$) dùng để đánh giá độ **acid hoặc base** của một dung dịch.",
    "formulas": [
      "$\\text{pH} < 7$: môi trường **acid**",
      "$\\text{pH} = 7$: môi trường **trung tính**",
      "$\\text{pH} > 7$: môi trường **base (kiềm)**"
    ],
    "formulaExplain": "pH càng nhỏ tính acid càng mạnh; pH càng lớn tính base càng mạnh.",
    "conditions": "Nước tinh khiết có $\\text{pH} = 7$.",
    "example": {
      "prompt": "Nước chanh có $\\text{pH} \\approx 2$, nước vôi trong có $\\text{pH} \\approx 12$. Chất nào có tính acid?",
      "solution": "Nước chanh ($\\text{pH} = 2 < 7$)."
    },
    "method": [
      "Nhớ mốc số $7$ làm ranh giới giữa acid (nhỏ hơn) và base (lớn hơn)."
    ],
    "commonErrors": [
      "Nghĩ pH càng lớn thì acid càng mạnh (ngược lại!)."
    ],
    "examTraps": [
      "Đất chua ($\\text{pH} < 7$) được bón **vôi** ($\\text{CaO}/\\text{Ca(OH)}_2$) để trung hòa bớt acid."
    ],
    "memoryTip": "Số **7 trung tính** — Nhỏ hơn Acid — Lớn hơn Base.",
    "selfCheck": {
      "question": "Dung dịch có $\\text{pH} = 9$ thuộc môi trường nào?",
      "options": {
        "A": "Acid",
        "B": "Trung tính",
        "C": "Base (kiềm)",
        "D": "Không xác định"
      },
      "answer": "C",
      "explanation": "Vì $9 > 7$ nên dung dịch có môi trường base (kiềm)."
    },
    "related": []
  },
  {
    "id": "khtn_8_hoa_hoc_oxide",
    "subject": "khtn",
    "grade": 8,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Oxide",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Oxide.",
      "Vận dụng đúng quy tắc/công thức của Oxide vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Oxide là hợp chất của **hai nguyên tố**, trong đó có một nguyên tố là **oxygen** (O).",
    "formulas": [
      "4 loại: **Oxide acid** ($\\text{CO}_2, \\text{SO}_2$) — **Oxide base** ($\\text{CaO}, \\text{CuO}$) — **Oxide lưỡng tính** ($\\text{Al}_2\\text{O}_3, \\text{ZnO}$) — **Oxide trung tính** ($\\text{CO}, \\text{NO}$)."
    ],
    "formulaExplain": "Oxide base + Acid → Muối + Nước; Oxide acid + Base tan → Muối + Nước.",
    "conditions": "Chỉ có 2 nguyên tố (vd $\\text{CaCO}_3$ không phải oxide vì có 3 nguyên tố).",
    "example": {
      "prompt": "Phân loại: $\\text{SO}_2$, $\\text{MgO}$, $\\text{CO}$.",
      "solution": "$\\text{SO}_2$: oxide acid; $\\text{MgO}$: oxide base; $\\text{CO}$: oxide trung tính."
    },
    "method": [
      "Phi kim + O thường là oxide acid (trừ CO, NO); Kim loại + O thường là oxide base (trừ Al₂O₃, ZnO lưỡng tính)."
    ],
    "commonErrors": [
      "Xếp nhầm $\\text{CO}$ là oxide acid."
    ],
    "examTraps": [
      "$\\text{CaO}$ (vôi sống) tác dụng mạnh với nước tạo $\\text{Ca(OH)}_2$ (nước vôi)."
    ],
    "memoryTip": "Hợp chất **2 nguyên tố có O** = Oxide.",
    "selfCheck": {
      "question": "Chất nào sau đây là **oxide base**?",
      "options": {
        "A": "CO₂",
        "B": "SO₂",
        "C": "CuO",
        "D": "CO"
      },
      "answer": "C",
      "explanation": "CuO là oxide của kim loại đồng, có tính base."
    },
    "related": []
  },
  {
    "id": "khtn_8_hoa_hoc_muoi",
    "subject": "khtn",
    "grade": 8,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Muối",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Muối.",
      "Vận dụng đúng quy tắc/công thức của Muối vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Muối là hợp chất tạo thành khi thay thế ion $\\text{H}^+$ trong acid bằng ion kim loại (hoặc $\\text{NH}_4^+$).",
    "formulas": [
      "Ví dụ: $\\text{NaCl}$, $\\text{CaCO}_3$, $\\text{CuSO}_4$, $\\text{AgNO}_3$, $\\text{NH}_4\\text{Cl}$"
    ],
    "formulaExplain": "Tên gọi = Tên kim loại (kèm hóa trị nếu nhiều hóa trị) + tên gốc acid.",
    "conditions": "Đa số muối chloride (trừ AgCl) và nitrate đều tan tốt trong nước.",
    "example": {
      "prompt": "Phản ứng tạo kết tủa trắng nhận biết muối chloride ($\\text{NaCl}$):",
      "solution": "$\\text{NaCl} + \\text{AgNO}_3 \\to \\text{NaNO}_3 + \\text{AgCl}\\downarrow$ (trắng)."
    },
    "method": [
      "Ghi nhớ 3 kết tủa trắng kinh điển: $\\text{AgCl}$, $\\text{BaSO}_4$, $\\text{CaCO}_3$."
    ],
    "commonErrors": [
      "Viết nhầm $\\text{CuSO}_4$ kết tủa (đúng là dung dịch **xanh lam**)."
    ],
    "examTraps": [
      "Phản ứng trao đổi giữa 2 muối/muối + acid phải có sản phẩm là **kết tủa, khí hoặc nước**."
    ],
    "memoryTip": "Nhớ 3 kết tủa trắng: **AgCl — BaSO₄ — CaCO₃**.",
    "selfCheck": {
      "question": "Chất nào sau đây là **muối**?",
      "options": {
        "A": "HCl",
        "B": "NaOH",
        "C": "NaCl",
        "D": "CO₂"
      },
      "answer": "C",
      "explanation": "NaCl gồm ion kim loại Na⁺ và gốc acid Cl⁻."
    },
    "related": []
  },
  {
    "id": "khtn_8_hoa_hoc_phan_bon",
    "subject": "khtn",
    "grade": 8,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Phân bón",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Phân bón.",
      "Vận dụng đúng quy tắc/công thức của Phân bón vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Phân bón hóa học cung cấp các nguyên tố dinh dưỡng thiết yếu cho cây trồng, gồm 3 loại chính: **phân đạm (N)**, **phân lân (P)**, **phân kali (K)**.",
    "formulas": [
      "Phân đạm: cung cấp **N** (tốt thân, lá) — Phân lân: **P** (ra rễ, hoa) — Phân kali: **K** (chắc hạt, kháng bệnh)."
    ],
    "formulaExplain": "Phân hỗn hợp NPK chứa cả ba nguyên tố dinh dưỡng chính N, P, K.",
    "conditions": "Bón đúng liều lượng, tránh bón quá nhiều gây ô nhiễm đất và nguồn nước.",
    "example": {
      "prompt": "Cây lúa bị vàng lá, sinh trưởng chậm cần bổ sung loại phân nào?",
      "solution": "Cần bổ sung **phân đạm (N)**."
    },
    "method": [
      "Nhớ bộ ba nguyên tố chính: N (Đạm) – P (Lân) – K (Kali)."
    ],
    "commonErrors": [
      "Nhầm lẫn kí hiệu N là lân hay P là đạm."
    ],
    "examTraps": [
      "Không trộn phân đạm ammonium với vôi vì sẽ giải phóng khí $\\text{NH}_3$ làm mất đạm."
    ],
    "memoryTip": "**N (Đạm) lá xanh — P (Lân) rễ khỏe — K (Kali) củ/hạt chắc**.",
    "selfCheck": {
      "question": "Phân bón cung cấp nguyên tố dinh dưỡng nào gọi là **phân đạm**?",
      "options": {
        "A": "Nitrogen (N)",
        "B": "Phosphorus (P)",
        "C": "Potassium (K)",
        "D": "Calcium (Ca)"
      },
      "answer": "A",
      "explanation": "Phân đạm cung cấp nguyên tố N (nitrogen) giúp cây phát triển thân lá."
    },
    "related": []
  },
  {
    "id": "khtn_9_hoa_hoc_kim_loai",
    "subject": "khtn",
    "grade": 9,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Kim loại",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Kim loại.",
      "Vận dụng đúng quy tắc/công thức của Kim loại vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Kim loại có các tính chất vật lí chung là tính dẻo, dẫn điện, dẫn nhiệt và ánh kim. Về hóa học, kim loại thể hiện tính khử: tác dụng với phi kim, acid (loãng) và dung dịch muối.",
    "formulas": [
      "$\\text{Kim loại} + \\text{O}_2 \\xrightarrow{t^\\circ} \\text{Oxide kim loại}$",
      "$\\text{Kim loại (trước H)} + \\text{Acid (HCl, H}_2\\text{SO}_4\\text{ loãng)} \\to \\text{Muối} + \\text{H}_2\\uparrow$"
    ],
    "formulaExplain": "Dẫn điện tốt nhất: $\\text{Ag} > \\text{Cu} > \\text{Au} > \\text{Al} > \\text{Fe}$.",
    "conditions": "Chỉ các kim loại đứng **trước H** mới đẩy được $\\text{H}_2$ khỏi dung dịch acid HCl, $\\text{H}_2\\text{SO}_4$ loãng.",
    "example": {
      "prompt": "Viết PTHH khi cho kẽm (Zn) vào dung dịch HCl.",
      "solution": "$\\text{Zn} + 2\\text{HCl} \\to \\text{ZnCl}_2 + \\text{H}_2\\uparrow$."
    },
    "method": [
      "Kiểm tra vị trí kim loại trong dãy hoạt động hóa học trước khi viết phương trình."
    ],
    "commonErrors": [
      "Viết $\\text{Cu} + \\text{HCl} \\to \\text{CuCl}_2 + \\text{H}_2$ (sai — Cu đứng sau H không phản ứng!)."
    ],
    "examTraps": [
      "$\\text{Fe}$ tác dụng với $\\text{HCl}$ tạo muối sắt(II) $\\text{FeCl}_2$, nhưng với $\\text{Cl}_2$ tạo sắt(III) $\\text{FeCl}_3$."
    ],
    "memoryTip": "Dẫn điện: Bạc – Đồng – Vàng – Nhôm – Sắt (Ag > Cu > Au > Al > Fe).",
    "selfCheck": {
      "question": "Kim loại nào sau đây KHÔNG tác dụng với dung dịch HCl?",
      "options": {
        "A": "Mg",
        "B": "Fe",
        "C": "Zn",
        "D": "Cu"
      },
      "answer": "D",
      "explanation": "Cu đứng sau H trong dãy hoạt động hóa học nên không đẩy được H₂ khỏi HCl."
    },
    "related": []
  },
  {
    "id": "khtn_9_hoa_hoc_day_hoat_dong_hoa_hoc_cua_kim_loai",
    "subject": "khtn",
    "grade": 9,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Dãy hoạt động hóa học của kim loại",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Dãy hoạt động hóa học của kim loại.",
      "Vận dụng đúng quy tắc/công thức của Dãy hoạt động hóa học của kim loại vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Dãy sắp xếp các kim loại theo mức độ hoạt động hóa học **giảm dần từ trái sang phải**.",
    "formulas": [
      "$$\\text{K} > \\text{Na} > \\text{Ca} > \\text{Mg} > \\text{Al} > \\text{Zn} > \\text{Fe} > \\text{Pb} > (\\text{H}) > \\text{Cu} > \\text{Ag} > \\text{Au}$$"
    ],
    "formulaExplain": "Mốc **(H)** giúp phân biệt kim loại phản ứng với HCl/H₂SO₄ loãng (trước H) và không phản ứng (sau H).",
    "conditions": "Khi đẩy kim loại khỏi dung dịch muối, không dùng kim loại tan trong nước (K, Na, Ca, Ba) vì chúng phản ứng với nước trước.",
    "example": {
      "prompt": "Cho đinh sắt (Fe) vào dung dịch $\\text{CuSO}_4$. Nêu hiện tượng và PTHH.",
      "solution": "Đinh sắt có lớp đồng màu đỏ bám ngoài, màu xanh của dung dịch nhạt dần.\n$\\text{Fe} + \\text{CuSO}_4 \\to \\text{FeSO}_4 + \\text{Cu}\\downarrow$."
    },
    "method": [
      "Kim loại đứng trước đẩy được kim loại đứng sau ra khỏi dung dịch muối (trừ K, Na, Ca, Ba)."
    ],
    "commonErrors": [
      "Viết $\\text{Na} + \\text{CuSO}_4 \\to \\text{Na}_2\\text{SO}_4 + \\text{Cu}$ trực tiếp (thực tế Na tác dụng với nước tạo NaOH trước)."
    ],
    "examTraps": [
      "$\\text{Mg, Al, Zn, Fe}$ đều phản ứng được với acid; $\\text{Cu, Ag, Au}$ thì không."
    ],
    "memoryTip": "**Khi Nào Cần May Áo Giáp Sắt Nhớ Sang Phố Hỏi Cửa Hàng Á Phi Âu.**",
    "selfCheck": {
      "question": "Kim loại nào hoạt động hóa học mạnh nhất trong dãy sau?",
      "options": {
        "A": "Fe",
        "B": "Zn",
        "C": "Mg",
        "D": "Cu"
      },
      "answer": "C",
      "explanation": "Thứ tự giảm dần: Mg > Zn > Fe > Cu."
    },
    "related": []
  },
  {
    "id": "khtn_9_hoa_hoc_hop_kim_gang",
    "subject": "khtn",
    "grade": 9,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Hợp kim gang",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Hợp kim gang.",
      "Vận dụng đúng quy tắc/công thức của Hợp kim gang vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Gang là hợp kim của sắt (Fe) với carbon (C), trong đó hàm lượng carbon chiếm từ **2% đến 5%** (cùng một lượng nhỏ Si, Mn, S, P).",
    "formulas": [
      "Gang = Fe + C (2%–5%) — tính chất: **cứng và giòn**"
    ],
    "formulaExplain": "Gang được sản xuất trong lò cao bằng cách khử iron oxide (Fe₂O₃, Fe₃O₄) bởi khí CO.",
    "conditions": "Không uốn rèn được vì hàm lượng carbon cao làm gang giòn.",
    "example": {
      "prompt": "Phương trình chính khử quặng hematit ($\\text{Fe}_2\\text{O}_3$) bằng CO trong lò cao:",
      "solution": "$\\text{Fe}_2\\text{O}_3 + 3\\text{CO} \\xrightarrow{t^\\circ} 2\\text{Fe} + 3\\text{CO}_2$."
    },
    "method": [
      "Phân biệt gang (2%–5% C, cứng giòn) với thép (< 2% C, dẻo đàn hồi)."
    ],
    "commonErrors": [
      "Nhầm phần trăm carbon giữa gang (2–5%) và thép (< 2%)."
    ],
    "examTraps": [
      "Gang dùng đúc bệ máy, ống nước; không dùng làm khung cầu chịu uốn."
    ],
    "memoryTip": "Gang **nhiều C (2–5%) → giòn**.",
    "selfCheck": {
      "question": "Hàm lượng carbon trong gang thường chiếm khoảng:",
      "options": {
        "A": "Dưới 2%",
        "B": "2% – 5%",
        "C": "10% – 20%",
        "D": "Trên 50%"
      },
      "answer": "B",
      "explanation": "Gang là hợp kim Fe–C chứa 2% đến 5% carbon."
    },
    "related": []
  },
  {
    "id": "khtn_9_hoa_hoc_hop_kim_thep",
    "subject": "khtn",
    "grade": 9,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Hợp kim thép",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Hợp kim thép.",
      "Vận dụng đúng quy tắc/công thức của Hợp kim thép vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Thép là hợp kim của sắt (Fe) với carbon (C) và một số nguyên tố khác, trong đó hàm lượng carbon chiếm **dưới 2%**.",
    "formulas": [
      "Thép = Fe + C (< 2%) — tính chất: **cứng, dẻo, đàn hồi tốt**"
    ],
    "formulaExplain": "Luyện thép từ gang bằng cách thổi oxygen (O₂) vào gang nóng chảy để giảm hàm lượng carbon và tạp chất.",
    "conditions": "Thép inox (thép không gỉ) có thêm Cr, Ni giúp chống ăn mòn rất tốt.",
    "example": {
      "prompt": "Vì sao người ta dùng thép làm cốt bê tông, đường ray xe lửa thay vì gang?",
      "solution": "Vì thép có độ bền cao, dẻo và chịu lực kéo/uốn tốt hơn gang rất nhiều."
    },
    "method": [
      "Nhớ nguyên tắc luyện thép: **giảm bớt hàm lượng C** trong gang."
    ],
    "commonErrors": [
      "Tưởng luyện thép là thêm carbon vào gang."
    ],
    "examTraps": [
      "Gang và thép đều là hợp kim của Fe và C, chỉ khác hàm lượng C."
    ],
    "memoryTip": "Thép **ít C (< 2%) → dẻo, bền, chịu lực**.",
    "selfCheck": {
      "question": "Nguyên tắc chính để sản xuất thép từ gang là:",
      "options": {
        "A": "Thêm carbon vào gang",
        "B": "Oxi hóa bớt carbon và tạp chất trong gang",
        "C": "Ngâm gang trong nước",
        "D": "Đun gang với muối ăn"
      },
      "answer": "B",
      "explanation": "Thổi O₂ vào gang nóng chảy để đốt cháy bớt C và tạp chất xuống dưới 2%."
    },
    "related": []
  },
  {
    "id": "khtn_9_hoa_hoc_an_mon_kim_loai",
    "subject": "khtn",
    "grade": 9,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Ăn mòn kim loại",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Ăn mòn kim loại.",
      "Vận dụng đúng quy tắc/công thức của Ăn mòn kim loại vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Sự ăn mòn kim loại là sự phá hủy kim loại hoặc hợp kim do tác dụng của các chất trong môi trường (không khí ẩm, oxygen, hơi nước, muối, acid...).",
    "formulas": [
      "Gỉ sắt: $\\text{Fe}$ + không khí ẩm ($\\text{O}_2, \\text{H}_2\\text{O}$) → lớp gỉ nâu xốp"
    ],
    "formulaExplain": "Môi trường **ẩm ướt có muối hoặc acid** làm tốc độ ăn mòn diễn ra nhanh hơn nhiều.",
    "conditions": "2 cách chống ăn mòn chính: (1) ngăn tiếp xúc với môi trường (sơn, mạ, bôi dầu mỡ); (2) chế tạo hợp kim chống gỉ (inox).",
    "example": {
      "prompt": "Vì sao đinh sắt để trong dầu hỏa không bị gỉ?",
      "solution": "Vì lớp dầu ngăn đinh sắt tiếp xúc với oxygen và hơi nước trong không khí."
    },
    "method": [
      "Kiểm tra 3 yếu tố: có tiếp xúc O₂, có H₂O, có chất điện li (muối/acid) không."
    ],
    "commonErrors": [
      "Cho rằng sắt để trong không khí khô cũng gỉ nhanh (không khí khô hầu như không làm gỉ)."
    ],
    "examTraps": [
      "Lớp gỉ sắt (Fe₂O₃·nH₂O) xốp, không bảo vệ được lõi sắt bên trong như lớp màng $\\text{Al}_2\\text{O}_3$ của nhôm."
    ],
    "memoryTip": "Muốn chống gỉ → **chắn O₂ và H₂O** (sơn, mạ, bôi dầu).",
    "selfCheck": {
      "question": "Cách nào sau đây giúp bảo vệ đồ vật bằng sắt khỏi bị gỉ?",
      "options": {
        "A": "Ngâm vào nước muối",
        "B": "Để ngoài trời mưa",
        "C": "Sơn hoặc mạ một lớp kim loại khác lên bề mặt",
        "D": "Cọ rửa bằng giấm ăn"
      },
      "answer": "C",
      "explanation": "Sơn/mạ ngăn sắt tiếp xúc trực tiếp với oxygen và hơi nước."
    },
    "related": []
  },
  {
    "id": "khtn_9_hoa_hoc_phi_kim_carbon",
    "subject": "khtn",
    "grade": 9,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Phi kim Carbon",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Phi kim Carbon.",
      "Vận dụng đúng quy tắc/công thức của Phi kim Carbon vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Carbon (C) là phi kim có nhiều dạng thù hình (kim cương, than chì, than gỗ...). Ở nhiệt độ cao, carbon thể hiện tính **khử** (tác dụng với O₂ và một số oxide kim loại).",
    "formulas": [
      "$\\text{C} + \\text{O}_2 \\xrightarrow{t^\\circ} \\text{CO}_2$",
      "$\\text{C} + 2\\text{CuO} \\xrightarrow{t^\\circ} 2\\text{Cu} + \\text{CO}_2$"
    ],
    "formulaExplain": "Than hoạt tính có khả năng **hấp phụ** mạnh, dùng lọc nước và khử mùi.",
    "conditions": "Thiếu oxygen khi đốt cháy C sẽ sinh ra khí độc **CO**.",
    "example": {
      "prompt": "Vì sao không nên đốt than tổ ong trong phòng kín?",
      "solution": "Do thiếu oxygen sinh ra khí CO rất độc, có thể gây ngộ độc hoặc tử vong."
    },
    "method": [
      "Nhớ 3 dạng thù hình: kim cương (cứng nhất), than chì (dẫn điện), than vô định hình (hấp phụ)."
    ],
    "commonErrors": [
      "Tưởng mọi phi kim đều không dẫn điện (than chì dẫn điện tốt!)."
    ],
    "examTraps": [
      "$\\text{CO}$ khử được các oxide sau Al (CuO, Fe₂O₃, ZnO...)."
    ],
    "memoryTip": "Carbon: **hấp phụ màu/mùi** (than hoạt tính) + **khử oxide** ở $t^\\circ$ cao.",
    "selfCheck": {
      "question": "Dạng thù hình nào của carbon có độ cứng lớn nhất trong tự nhiên?",
      "options": {
        "A": "Than chì",
        "B": "Kim cương",
        "C": "Than gỗ",
        "D": "Than đá"
      },
      "answer": "B",
      "explanation": "Kim cương là chất tự nhiên cứng nhất do cấu trúc tinh thể không gian rất bền."
    },
    "related": []
  },
  {
    "id": "khtn_9_hoa_hoc_phi_kim_chlorine",
    "subject": "khtn",
    "grade": 9,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Phi kim Chlorine",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Phi kim Chlorine.",
      "Vận dụng đúng quy tắc/công thức của Phi kim Chlorine vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Chlorine ($\\text{Cl}_2$) là khí màu vàng lục, mùi hắc, độc, nặng hơn không khí khoảng $2{,}5$ lần ($M = 71$).",
    "formulas": [
      "$\\text{Cl}_2 + \\text{H}_2 \\xrightarrow{\\text{as/t}^\\circ} 2\\text{HCl}$",
      "$\\text{Cl}_2 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{HCl} + \\text{HClO}$ (tính tẩy màu)",
      "$\\text{Cl}_2 + 2\\text{NaOH} \\to \\text{NaCl} + \\text{NaClO} + \\text{H}_2\\text{O}$ (nước Javel)"
    ],
    "formulaExplain": "HClO có tính oxi hóa mạnh nên chlorine ẩm dùng **tẩy trắng** và **khử trùng nước sinh hoạt**.",
    "conditions": "Khí chlorine **khô** không làm mất màu quỳ tím/giấy màu; phải là **chlorine ẩm**.",
    "example": {
      "prompt": "Nước Javel được tạo thành từ phản ứng nào?",
      "solution": "Sục khí $\\text{Cl}_2$ vào dung dịch NaOH tạo hỗn hợp NaCl và NaClO (nước Javel)."
    },
    "method": [
      "Nhớ tỉ khối $\\text{Cl}_2$ so với không khí: $71 / 29 \\approx 2{,}45 > 1$ (nặng hơn không khí)."
    ],
    "commonErrors": [
      "Viết $\\text{Fe} + \\text{Cl}_2 \\to \\text{FeCl}_2$ (đúng phải là **$\\text{FeCl}_3$**)."
    ],
    "examTraps": [
      "Quỳ tím nhúng vào nước chlorine ban đầu chuyển **đỏ** (do HCl), sau đó **mất màu** (do HClO)."
    ],
    "memoryTip": "$\\text{Cl}_2$ ẩm: quỳ **đỏ trước → tẩy trắng sau**.",
    "selfCheck": {
      "question": "Chất nào trong nước chlorine gây ra tính tẩy màu, sát trùng?",
      "options": {
        "A": "HCl",
        "B": "HClO",
        "C": "NaCl",
        "D": "O₂"
      },
      "answer": "B",
      "explanation": "Hypochlorous acid (HClO) có tính oxi hóa mạnh, gây tẩy màu và diệt khuẩn."
    },
    "related": []
  },
  {
    "id": "khtn_9_hoa_hoc_phi_kim_silicon",
    "subject": "khtn",
    "grade": 9,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Phi kim Silicon",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Phi kim Silicon.",
      "Vận dụng đúng quy tắc/công thức của Phi kim Silicon vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Silicon (Si) là nguyên tố phổ biến thứ hai trên vỏ Trái Đất (sau oxygen), tồn tại chủ yếu trong cát trắng và thạch anh ($\\text{SiO}_2$).",
    "formulas": [
      "Silicon siêu tinh khiết: dùng làm **chất bán dẫn** (chip máy tính, pin mặt trời)",
      "Cát/Thạch anh ($\\text{SiO}_2$): nguyên liệu sản xuất thủy tinh, gốm sứ, xi măng"
    ],
    "formulaExplain": "$\\text{SiO}_2$ là acidic oxide, hầu như không tan trong nước và acid thông thường.",
    "conditions": "Sản xuất thủy tinh cần cát ($\\text{SiO}_2$), đá vôi ($\\text{CaCO}_3$) và sô-đa ($\\text{Na}_2\\text{CO}_3$).",
    "example": {
      "prompt": "Nêu 2 ứng dụng quan trọng nhất của silicon trong đời sống hiện đại.",
      "solution": "1. Sản xuất vi mạch, chip bán dẫn cho điện thoại/máy tính.\n2. Chế tạo tấm pin năng lượng mặt trời."
    },
    "method": [
      "Gắn nhớ: Si → chip/bán dẫn/pin mặt trời; SiO₂ → thủy tinh/gốm/xi măng."
    ],
    "commonErrors": [
      "Nhầm $\\text{SiO}_2$ tan được trong nước tạo acid như $\\text{CO}_2$."
    ],
    "examTraps": [
      "$\\text{SiO}_2$ không phản ứng với nước."
    ],
    "memoryTip": "Silicon = **Chip & Pin mặt trời**.",
    "selfCheck": {
      "question": "Silicon tinh khiết được ứng dụng rộng rãi nhất trong lĩnh vực nào?",
      "options": {
        "A": "Sản xuất đường ăn",
        "B": "Công nghệ bán dẫn và pin mặt trời",
        "C": "Chế tạo phân bón",
        "D": "Sản xuất xà phòng"
      },
      "answer": "B",
      "explanation": "Si là vật liệu bán dẫn nền tảng của ngành điện tử và năng lượng mặt trời."
    },
    "related": []
  },
  {
    "id": "khtn_9_hoa_hoc_hop_chat_huu_co",
    "subject": "khtn",
    "grade": 9,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Hợp chất hữu cơ",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Hợp chất hữu cơ.",
      "Vận dụng đúng quy tắc/công thức của Hợp chất hữu cơ vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Hợp chất hữu cơ là hợp chất của **carbon** (trừ CO, CO₂, muối carbonate, cyanide...). Chia làm 2 nhóm lớn: **hydrocarbon** và **dẫn xuất của hydrocarbon**.",
    "formulas": [
      "Hydrocarbon: chỉ chứa C và H (vd: $\\text{CH}_4, \\text{C}_2\\text{H}_4, \\text{C}_2\\text{H}_2$)",
      "Dẫn xuất hydrocarbon: ngoài C, H còn có O, N, Cl... (vd: $\\text{C}_2\\text{H}_5\\text{OH}, \\text{CH}_3\\text{COOH}$)"
    ],
    "formulaExplain": "Trong hợp chất hữu cơ, carbon luôn có hóa trị **IV**, hydrogen hóa trị **I**, oxygen hóa trị **II**.",
    "conditions": "Nhớ loại trừ các hợp chất vô cơ chứa carbon như $\\text{CO}, \\text{CO}_2, \\text{Na}_2\\text{CO}_3, \\text{CaCO}_3$.",
    "example": {
      "prompt": "Phân loại các chất sau: $\\text{CH}_4, \\text{CO}_2, \\text{C}_2\\text{H}_5\\text{OH}, \\text{Na}_2\\text{CO}_3$.",
      "solution": "- Hợp chất hữu cơ: $\\text{CH}_4$ (hydrocarbon), $\\text{C}_2\\text{H}_5\\text{OH}$ (dẫn xuất).\n- Hợp chất vô cơ: $\\text{CO}_2, \\text{Na}_2\\text{CO}_3$."
    },
    "method": [
      "Kiểm tra có C không → loại CO, CO₂, muối carbonate → tách chỉ C, H hay có thêm nguyên tố khác."
    ],
    "commonErrors": [
      "Xếp nhầm $\\text{CaCO}_3$ hoặc $\\text{CO}_2$ vào hợp chất hữu cơ."
    ],
    "examTraps": [
      "Nhớ kiểm tra hóa trị C = IV khi viết công thức cấu tạo."
    ],
    "memoryTip": "Hữu cơ phải có **C** — trừ **CO, CO₂, CO₃²⁻**.",
    "selfCheck": {
      "question": "Chất nào sau đây là **hydrocarbon**?",
      "options": {
        "A": "CO₂",
        "B": "C₂H₄",
        "C": "CH₃COOH",
        "D": "C₂H₅OH"
      },
      "answer": "B",
      "explanation": "C₂H₄ chỉ cấu tạo từ hai nguyên tố C và H."
    },
    "related": []
  },
  {
    "id": "khtn_9_hoa_hoc_alkane",
    "subject": "khtn",
    "grade": 9,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Alkane",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Alkane.",
      "Vận dụng đúng quy tắc/công thức của Alkane vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Alkane là những hydrocarbon mạch hở chỉ chứa **liên kết đơn** ($\\text{C}-\\text{C}$) trong phân tử.",
    "formulas": [
      "Công thức chung: $$\\text{C}_n\\text{H}_{2n+2} \\quad (n \\ge 1)$$",
      "Phản ứng cháy: $\\text{C}_n\\text{H}_{2n+2} + \\frac{3n+1}{2}\\text{O}_2 \\xrightarrow{t^\\circ} n\\text{CO}_2 + (n+1)\\text{H}_2\\text{O}$"
    ],
    "formulaExplain": "Đốt cháy hoàn toàn alkane luôn thu được số mol **$n_{\\text{H}_2\\text{O}} > n_{\\text{CO}_2}$** và $n_{\\text{alkane}} = n_{\\text{H}_2\\text{O}} - n_{\\text{CO}_2}$.",
    "conditions": "Đặc trưng của alkane là **phản ứng thế** với halogen (có ánh sáng).",
    "example": {
      "prompt": "Đốt cháy alkane X thu được $0{,}2\\text{ mol } \\text{CO}_2$ và $0{,}3\\text{ mol } \\text{H}_2\\text{O}$. Tìm số mol alkane X.",
      "solution": "$n_X = n_{\\text{H}_2\\text{O}} - n_{\\text{CO}_2} = 0{,}3 - 0{,}2 = 0{,}1\\text{ mol}$."
    },
    "method": [
      "Nhớ tỉ lệ: thấy $n_{\\text{H}_2\\text{O}} > n_{\\text{CO}_2}$ nghĩ ngay đến alkane."
    ],
    "commonErrors": [
      "Quên điều kiện ánh sáng khi viết phản ứng thế."
    ],
    "examTraps": [
      "Alkane **không** làm mất màu dung dịch nước bromine."
    ],
    "memoryTip": "Alkane toàn liên kết đơn → **thế**, **không mất màu $\\text{Br}_2$**.",
    "selfCheck": {
      "question": "Công thức chung của alkane là:",
      "options": {
        "A": "CₙH₂ₙ (n ≥ 2)",
        "B": "CₙH₂ₙ₊₂ (n ≥ 1)",
        "C": "CₙH₂ₙ₋₂ (n ≥ 2)",
        "D": "CₙHₙ"
      },
      "answer": "B",
      "explanation": "Alkane mạch hở có công thức chung $\\text{C}_n\\text{H}_{2n+2}$ với $n \\ge 1$."
    },
    "related": []
  },
  {
    "id": "khtn_9_hoa_hoc_methane",
    "subject": "khtn",
    "grade": 9,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Methane",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Methane.",
      "Vận dụng đúng quy tắc/công thức của Methane vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Methane ($\\text{CH}_4$, $M = 16$) là alkane đơn giản nhất, là khí không màu, không mùi, nhẹ hơn không khí, ít tan trong nước.",
    "formulas": [
      "Đốt cháy: $\\text{CH}_4 + 2\\text{O}_2 \\xrightarrow{t^\\circ} \\text{CO}_2 + 2\\text{H}_2\\text{O}$",
      "Phản ứng thế: $\\text{CH}_4 + \\text{Cl}_2 \\xrightarrow{\\text{as}} \\text{CH}_3\\text{Cl} + \\text{HCl}$"
    ],
    "formulaExplain": "Methane là thành phần chính của **khí thiên nhiên** và **khí biogas**.",
    "conditions": "Hỗn hợp $1$ thể tích $\\text{CH}_4$ và $2$ thể tích $\\text{O}_2$ là hỗn hợp **nổ mạnh**.",
    "example": {
      "prompt": "Đốt cháy hoàn toàn $2{,}479\\text{ L } \\text{CH}_4$ (đkc). Tính thể tích $\\text{O}_2$ cần dùng.",
      "solution": "$n_{\\text{CH}_4} = 0{,}1\\text{ mol} \\Rightarrow n_{\\text{O}_2} = 0{,}2\\text{ mol} \\Rightarrow V_{\\text{O}_2} = 0{,}2 \\cdot 24{,}79 = 4{,}958\\text{ L}$."
    },
    "method": [
      "Phân biệt $\\text{CH}_4$ với $\\text{C}_2\\text{H}_4$ bằng dung dịch bromine (chỉ $\\text{C}_2\\text{H}_4$ làm mất màu)."
    ],
    "commonErrors": [
      "Quên hệ số $2$ trước $\\text{O}_2$ và $\\text{H}_2\\text{O}$ khi cân bằng phương trình cháy."
    ],
    "examTraps": [
      "Dùng $V_m = 24{,}79\\text{ L/mol}$ ở điều kiện chuẩn GDPT 2018."
    ],
    "memoryTip": "$\\text{CH}_4$ có 4 liên kết đơn → chỉ **cháy & thế**.",
    "selfCheck": {
      "question": "Phản ứng hóa học đặc trưng của methane là:",
      "options": {
        "A": "Phản ứng cộng",
        "B": "Phản ứng thế",
        "C": "Phản ứng trùng hợp",
        "D": "Phản ứng ester hóa"
      },
      "answer": "B",
      "explanation": "Methane chỉ chứa liên kết đơn nên có phản ứng đặc trưng là phản ứng thế với Cl₂ (có ánh sáng)."
    },
    "related": []
  },
  {
    "id": "khtn_9_hoa_hoc_alkene",
    "subject": "khtn",
    "grade": 9,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Alkene",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Alkene.",
      "Vận dụng đúng quy tắc/công thức của Alkene vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Alkene là những hydrocarbon mạch hở có **một liên kết đôi** ($\\text{C}=\\text{C}$) trong phân tử.",
    "formulas": [
      "Công thức chung: $$\\text{C}_n\\text{H}_{2n} \\quad (n \\ge 2)$$",
      "Đốt cháy hoàn toàn: $n_{\\text{CO}_2} = n_{\\text{H}_2\\text{O}}$"
    ],
    "formulaExplain": "Nhờ có liên kết đôi kém bền, phản ứng đặc trưng của alkene là **phản ứng cộng** (làm mất màu nước $\\text{Br}_2$) và **trùng hợp**.",
    "conditions": "Không tồn tại alkene với $n = 1$ (nhỏ nhất là ethylene $\\text{C}_2\\text{H}_4$).",
    "example": {
      "prompt": "Nêu hiện tượng khi dẫn khí alkene qua dung dịch nước bromine màu da cam.",
      "solution": "Dung dịch nước bromine bị nhạt màu dần đến mất màu."
    },
    "method": [
      "Dùng phản ứng làm mất màu dung dịch $\\text{Br}_2$ để nhận biết alkene."
    ],
    "commonErrors": [
      "Viết $n \\ge 1$ thay vì $n \\ge 2$ cho công thức chung alkene."
    ],
    "examTraps": [
      "Đốt cháy alkene luôn cho số mol $\\text{CO}_2$ **bằng** số mol $\\text{H}_2\\text{O}$."
    ],
    "memoryTip": "Alkene ($\\text{C}=\\text{C}$) → **Cộng + Trùng hợp + Mất màu $\\text{Br}_2$**.",
    "selfCheck": {
      "question": "Khi đốt cháy hoàn toàn một alkene, mối quan hệ giữa $n_{\\text{CO}_2}$ và $n_{\\text{H}_2\\text{O}}$ là:",
      "options": {
        "A": "n(CO₂) > n(H₂O)",
        "B": "n(CO₂) < n(H₂O)",
        "C": "n(CO₂) = n(H₂O)",
        "D": "n(CO₂) = 2n(H₂O)"
      },
      "answer": "C",
      "explanation": "Đốt $\\text{C}_n\\text{H}_{2n}$ luôn sinh ra $n\\text{CO}_2$ và $n\\text{H}_2\\text{O}$ nên số mol bằng nhau."
    },
    "related": []
  },
  {
    "id": "khtn_9_hoa_hoc_ethylene",
    "subject": "khtn",
    "grade": 9,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Ethylene",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Ethylene.",
      "Vận dụng đúng quy tắc/công thức của Ethylene vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Ethylene ($\\text{C}_2\\text{H}_4$, $M = 28$) là alkene đơn giản nhất, chất khí không màu, ít tan trong nước, nhẹ hơn không khí.",
    "formulas": [
      "Đốt cháy: $\\text{C}_2\\text{H}_4 + 3\\text{O}_2 \\xrightarrow{t^\\circ} 2\\text{CO}_2 + 2\\text{H}_2\\text{O}$",
      "Cộng bromine: $\\text{CH}_2=\\text{CH}_2 + \\text{Br}_2 \\to \\text{CH}_2\\text{Br}-\\text{CH}_2\\text{Br}$",
      "Trùng hợp: $n\\text{CH}_2=\\text{CH}_2 \\xrightarrow{t^\\circ, p, xt} (-\\text{CH}_2-\\text{CH}_2-)_n$ (nhựa PE)"
    ],
    "formulaExplain": "Ứng dụng: sản xuất nhựa polyethylene (PE), ethylic alcohol và kích thích trái cây mau chín.",
    "conditions": "Nhận biết ethylene bằng dung dịch $\\text{Br}_2$ (mất màu da cam).",
    "example": {
      "prompt": "Để tách riêng $\\text{CH}_4$ từ hỗn hợp $\\text{CH}_4$ và $\\text{C}_2\\text{H}_4$, dẫn hỗn hợp qua dung dịch nào?",
      "solution": "Dẫn qua dung dịch nước bromine dư: $\\text{C}_2\\text{H}_4$ bị giữ lại, thu được khí $\\text{CH}_4$ tinh khiết thoát ra."
    },
    "method": [
      "Tỉ lệ phản ứng với $\\text{Br}_2$ là $1 : 1$ ($n_{\\text{Br}_2} = n_{\\text{C}_2\\text{H}_4}$)."
    ],
    "commonErrors": [
      "Viết nhầm hệ số 2 mol $\\text{Br}_2$ (đó là của $\\text{C}_2\\text{H}_2$, không phải $\\text{C}_2\\text{H}_4$)."
    ],
    "examTraps": [
      "Khối lượng bình bromine tăng lên chính bằng **khối lượng khí ethylene bị hấp thụ**."
    ],
    "memoryTip": "Ethylene: **1 nối đôi → 1 Br₂** → nhựa **PE**.",
    "selfCheck": {
      "question": "Thuốc thử dùng để phân biệt khí methane ($\\text{CH}_4$) và ethylene ($\\text{C}_2\\text{H}_4$) là:",
      "options": {
        "A": "Nước",
        "B": "Dung dịch nước bromine",
        "C": "Giấy quỳ tím",
        "D": "Dung dịch NaCl"
      },
      "answer": "B",
      "explanation": "Ethylene làm mất màu da cam của dung dịch bromine; methane không phản ứng."
    },
    "related": []
  },
  {
    "id": "khtn_9_hoa_hoc_ethyne",
    "subject": "khtn",
    "grade": 9,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Ethyne",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Ethyne.",
      "Vận dụng đúng quy tắc/công thức của Ethyne vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Ethyne (acetylene, $\\text{C}_2\\text{H}_2$, $M = 26$) là hydrocarbon mạch hở có **một liên kết ba** ($\\text{C}\\equiv\\text{C}$) giữa hai nguyên tử carbon.",
    "formulas": [
      "Đốt cháy: $2\\text{C}_2\\text{H}_2 + 5\\text{O}_2 \\xrightarrow{t^\\circ} 4\\text{CO}_2 + 2\\text{H}_2\\text{O}$",
      "Cộng bromine tối đa (tỉ lệ 1:2): $\\text{C}_2\\text{H}_2 + 2\\text{Br}_2 \\to \\text{C}_2\\text{H}_2\\text{Br}_4$"
    ],
    "formulaExplain": "Đốt cháy $\\text{C}_2\\text{H}_2$ tỏa nhiệt rất lớn, dùng trong **đèn xì oxi–acetylene** để hàn cắt kim loại.",
    "conditions": "Chú ý tỉ lệ mol $\\text{C}_2\\text{H}_2 : \\text{Br}_2 = 1 : 2$ (gấp đôi ethylene).",
    "example": {
      "prompt": "$0{,}1\\text{ mol } \\text{C}_2\\text{H}_2$ phản ứng tối đa với bao nhiêu mol $\\text{Br}_2$?",
      "solution": "Vì có 1 liên kết ba, $n_{\\text{Br}_2} = 2 \\cdot n_{\\text{C}_2\\text{H}_2} = 0{,}2\\text{ mol}$."
    },
    "method": [
      "Nhớ tỉ lệ số liên kết π: $\\text{C}_2\\text{H}_4$ có 1 π (cộng 1 Br₂); $\\text{C}_2\\text{H}_2$ có 2 π (cộng 2 Br₂)."
    ],
    "commonErrors": [
      "Viết tỉ lệ $\\text{C}_2\\text{H}_2 + \\text{Br}_2$ là 1:1 khi đề nói 'tối đa'."
    ],
    "examTraps": [
      "Đốt cháy $\\text{C}_2\\text{H}_2$ cho $n_{\\text{CO}_2} > n_{\\text{H}_2\\text{O}}$."
    ],
    "memoryTip": "Ethyne: **1 nối ba → 2 Br₂** → đèn xì hàn cắt.",
    "selfCheck": {
      "question": "Ứng dụng thực tế nổi bật nhất của ethyne (acetylene) là:",
      "options": {
        "A": "Làm phân bón",
        "B": "Dùng trong đèn xì hàn cắt kim loại",
        "C": "Tẩy trắng giấy",
        "D": "Làm nước giải khát"
      },
      "answer": "B",
      "explanation": "Ethyne cháy trong O₂ tạo ngọn lửa nhiệt độ rất cao (~3000°C) dùng hàn cắt kim loại."
    },
    "related": []
  },
  {
    "id": "khtn_9_hoa_hoc_ethylic_alcohol",
    "subject": "khtn",
    "grade": 9,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Ethylic alcohol",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Ethylic alcohol.",
      "Vận dụng đúng quy tắc/công thức của Ethylic alcohol vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Ethylic alcohol (ethanol, $\\text{C}_2\\text{H}_5\\text{OH}$, $M = 46$) là chất lỏng không màu, mùi thơm nhẹ, tan vô hạn trong nước, sôi ở $78{,}3^\\circ\\text{C}$.",
    "formulas": [
      "Đốt cháy: $\\text{C}_2\\text{H}_5\\text{OH} + 3\\text{O}_2 \\xrightarrow{t^\\circ} 2\\text{CO}_2 + 3\\text{H}_2\\text{O}$",
      "Với Na: $2\\text{C}_2\\text{H}_5\\text{OH} + 2\\text{Na} \\to 2\\text{C}_2\\text{H}_5\\text{ONa} + \\text{H}_2\\uparrow$",
      "Độ cồn: $\\text{Độ cồn} = \\frac{V_{\\text{alcohol}}}{V_{\\text{dd}}} \\cdot 100$"
    ],
    "formulaExplain": "Nhóm chức $-\\text{OH}$ quy định tính chất đặc trưng (phản ứng với kim loại kiềm Na, K giải phóng $\\text{H}_2$).",
    "conditions": "Ethylic alcohol **không** làm đổi màu quỳ tím và **không** tác dụng với NaOH hay muối carbonate.",
    "example": {
      "prompt": "Trong $200\\text{ mL}$ cồn $70^\\circ$ có bao nhiêu mL ethylic alcohol nguyên chất?",
      "solution": "$V_{\\text{alcohol}} = \\frac{70 \\cdot 200}{100} = 140\\text{ mL}$."
    },
    "method": [
      "Dùng Na để nhận biết ethylic alcohol (sủi bọt khí $\\text{H}_2$)."
    ],
    "commonErrors": [
      "Nghĩ rằng $\\text{C}_2\\text{H}_5\\text{OH}$ phản ứng được với NaOH (không phản ứng!)."
    ],
    "examTraps": [
      "Nhầm độ cồn (tính theo **thể tích**) với nồng độ phần trăm $C\\%$ (tính theo **khối lượng**)."
    ],
    "memoryTip": "Rượu ($-\\text{OH}$): tan vô hạn, **tác dụng Na ra H₂**, **không đổi màu quỳ**.",
    "selfCheck": {
      "question": "Ethylic alcohol phản ứng được với chất nào sau đây?",
      "options": {
        "A": "NaOH",
        "B": "Na₂CO₃",
        "C": "Na",
        "D": "Quỳ tím"
      },
      "answer": "C",
      "explanation": "Nhóm $-\\text{OH}$ của ethylic alcohol tác dụng với Na giải phóng khí $\\text{H}_2$."
    },
    "related": []
  },
  {
    "id": "khtn_9_hoa_hoc_acetic_acid",
    "subject": "khtn",
    "grade": 9,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Acetic acid",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Acetic acid.",
      "Vận dụng đúng quy tắc/công thức của Acetic acid vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Acetic acid ($\\text{CH}_3\\text{COOH}$, $M = 60$) là chất lỏng không màu, vị chua, tan vô hạn trong nước. Nhóm chức $-\\text{COOH}$ quy định **tính acid yếu**.",
    "formulas": [
      "Với base: $\\text{CH}_3\\text{COOH} + \\text{NaOH} \\to \\text{CH}_3\\text{COONa} + \\text{H}_2\\text{O}$",
      "Với muối carbonate: $2\\text{CH}_3\\text{COOH} + \\text{Na}_2\\text{CO}_3 \\to 2\\text{CH}_3\\text{COONa} + \\text{H}_2\\text{O} + \\text{CO}_2\\uparrow$"
    ],
    "formulaExplain": "Giấm ăn là dung dịch acetic acid nồng độ khoảng **2% – 5%**.",
    "conditions": "Làm quỳ tím chuyển sang màu **đỏ (hồng)**.",
    "example": {
      "prompt": "Thuốc thử đơn giản nhất để phân biệt $\\text{CH}_3\\text{COOH}$ và $\\text{C}_2\\text{H}_5\\text{OH}$ là:",
      "solution": "Dùng **quỳ tím** (hoặc $\\text{Na}_2\\text{CO}_3$): chỉ $\\text{CH}_3\\text{COOH}$ làm quỳ hóa đỏ (hoặc sủi bọt khí $\\text{CO}_2$)."
    },
    "method": [
      "Xem acetic acid như một acid thông thường: tác dụng kim loại trước H, base, basic oxide, muối carbonate."
    ],
    "commonErrors": [
      "Quên hệ số $2$ trước $\\text{CH}_3\\text{COOH}$ khi tác dụng với $\\text{Na}_2\\text{CO}_3$ hoặc $\\text{CaCO}_3$."
    ],
    "examTraps": [
      "Acetic acid KHÔNG tác dụng với Cu hay Ag."
    ],
    "memoryTip": "Giấm ($-\\text{COOH}$): acid yếu, **quỳ hóa đỏ**, **sủi khí với đá vôi**.",
    "selfCheck": {
      "question": "Dung dịch acetic acid làm giấy quỳ tím chuyển sang màu gì?",
      "options": {
        "A": "Xanh",
        "B": "Đỏ",
        "C": "Không đổi màu",
        "D": "Vàng"
      },
      "answer": "B",
      "explanation": "Acetic acid có tính acid nên làm quỳ tím hóa đỏ."
    },
    "related": []
  },
  {
    "id": "khtn_9_hoa_hoc_phan_ung_este_hoa",
    "subject": "khtn",
    "grade": 9,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Phản ứng este hóa",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Phản ứng este hóa.",
      "Vận dụng đúng quy tắc/công thức của Phản ứng este hóa vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Phản ứng ester hóa là phản ứng thuận nghịch giữa **acid hữu cơ** và **alcohol** (có $\\text{H}_2\\text{SO}_4$ đặc xúc tác, đun nóng) tạo thành **ester** có mùi thơm và nước.",
    "formulas": [
      "$$\\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH} \\xrightleftharpoons[t^\\circ]{\\text{H}_2\\text{SO}_4\\text{ đặc}} \\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O}$$",
      "Hiệu suất phản ứng: $H\\% = \\frac{m_{\\text{thực tế}}}{m_{\\text{lí thuyết}}} \\cdot 100\\%$"
    ],
    "formulaExplain": "Ethyl acetate ($\\text{CH}_3\\text{COOC}_2\\text{H}_5$, $M = 88$) là chất lỏng mùi thơm dịu, nhẹ hơn nước và ít tan trong nước.",
    "conditions": "Bắt buộc có **$\\text{H}_2\\text{SO}_4$ đặc** (vừa xúc tác vừa hút nước) và đun nóng.",
    "example": {
      "prompt": "Đun $6\\text{ g } \\text{CH}_3\\text{COOH}$ với dư $\\text{C}_2\\text{H}_5\\text{OH}$ thu được $6{,}16\\text{ g}$ ester. Tính hiệu suất.",
      "solution": "$n_{\\text{acid}} = 6 / 60 = 0{,}1\\text{ mol} \\Rightarrow m_{\\text{ester (lt)}} = 0{,}1 \\cdot 88 = 8{,}8\\text{ g}$.\n$H\\% = \\frac{6{,}16}{8{,}8} \\cdot 100\\% = 70\\%$."
    },
    "method": [
      "Tính $n$ của cả acid và alcohol → tính lí thuyết theo chất **hết** → lấy thực tế chia lí thuyết."
    ],
    "commonErrors": [
      "Lấy sai $M_{\\text{ester}}$ hoặc quên dấu mũi tên thuận nghịch $\\rightleftharpoons$."
    ],
    "examTraps": [
      "Nếu đề cho hiệu suất $H\\%$ và hỏi khối lượng **chất tạo thành**, phải **nhân** $\\frac{H}{100}$."
    ],
    "memoryTip": "Acid + Alcohol $\\rightleftharpoons$ **Ester thơm + Nước** ($M_{\\text{ethyl acetate}} = 88$).",
    "selfCheck": {
      "question": "Chất xúc tác thường dùng trong phản ứng ester hóa giữa acetic acid và ethylic alcohol là:",
      "options": {
        "A": "NaOH đặc",
        "B": "H₂SO₄ đặc",
        "C": "HCl loãng",
        "D": "Nước vôi trong"
      },
      "answer": "B",
      "explanation": "$\\text{H}_2\\text{SO}_4$ đặc vừa làm chất xúc tác vừa hút nước để tăng hiệu suất tạo ester."
    },
    "related": []
  },
  {
    "id": "khtn_9_hoa_hoc_lipid",
    "subject": "khtn",
    "grade": 9,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Lipid",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Lipid.",
      "Vận dụng đúng quy tắc/công thức của Lipid vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Lipid (chất béo) là triester của **glycerol** với các **acid béo**, không tan trong nước, nhẹ hơn nước, tan tốt trong dung môi hữu cơ (xăng, benzene...).",
    "formulas": [
      "Thủy phân trong môi trường kiềm (phản ứng xà phòng hóa): $\\text{Chất béo} + 3\\text{NaOH} \\xrightarrow{t^\\circ} \\text{Glycerol} + \\text{Muối của acid béo (xà phòng)}$"
    ],
    "formulaExplain": "Dầu thực vật thường ở thể lỏng; mỡ động vật thường ở thể rắn ở điều kiện thường.",
    "conditions": "Thủy phân trong môi trường **kiềm (NaOH/KOH)** là phản ứng một chiều, tạo xà phòng.",
    "example": {
      "prompt": "Giải thích vì sao vết dầu mỡ dính trên quần áo không sạch nếu chỉ giặt bằng nước lạnh.",
      "solution": "Vì chất béo không tan trong nước; cần dùng xà phòng/chất giặt rửa để hòa tan và cuốn trôi dầu mỡ."
    },
    "method": [
      "Nhớ tỉ lệ $1\\text{ mol chất béo} : 3\\text{ mol NaOH} : 1\\text{ mol glycerol}$."
    ],
    "commonErrors": [
      "Nghĩ rằng chất béo nhẹ hơn và tan trong nước."
    ],
    "examTraps": [
      "Bảo toàn khối lượng xà phòng hóa: $m_{\\text{béo}} + m_{\\text{NaOH}} = m_{\\text{xà phòng}} + m_{\\text{glycerol}}$."
    ],
    "memoryTip": "Chất béo + $3$ NaOH → **Glycerol + Xà phòng**.",
    "selfCheck": {
      "question": "Thủy phân chất béo trong dung dịch NaOH đun nóng (xà phòng hóa) thu được sản phẩm là:",
      "options": {
        "A": "Glucose và nước",
        "B": "Glycerol và xà phòng",
        "C": "Ethylic alcohol",
        "D": "Acetic acid"
      },
      "answer": "B",
      "explanation": "Phản ứng xà phòng hóa chất béo luôn tạo glycerol và muối của acid béo (xà phòng)."
    },
    "related": []
  },
  {
    "id": "khtn_9_hoa_hoc_carbohydrate",
    "subject": "khtn",
    "grade": 9,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Carbohydrate",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Carbohydrate.",
      "Vận dụng đúng quy tắc/công thức của Carbohydrate vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Carbohydrate là nhóm hợp chất hữu cơ tạp chức phổ biến trong tự nhiên gồm: **glucose**, **saccharose**, **tinh bột** và **cellulose**.",
    "formulas": [
      "Glucose: $\\text{C}_6\\text{H}_{12}\\text{O}_6$ ($M = 180$)",
      "Saccharose: $\\text{C}_{12}\\text{H}_{22}\\text{O}_{11}$ ($M = 342$)",
      "Tinh bột & Cellulose: $(-\\text{C}_6\\text{H}_{10}\\text{O}_5-)_n$ ($M_{\\text{mắt xích}} = 162$)"
    ],
    "formulaExplain": "Đều chứa 3 nguyên tố C, H, O với công thức dạng $\\text{C}_n(\\text{H}_2\\text{O})_m$.",
    "conditions": "Thủy phân saccharose, tinh bột và cellulose (xúc tác acid/enzyme) đều thu được đường đơn **glucose**.",
    "example": {
      "prompt": "Trong 4 chất: glucose, saccharose, tinh bột, cellulose — những chất nào tan tốt trong nước lạnh?",
      "solution": "Glucose và saccharose tan tốt trong nước lạnh; tinh bột không tan trong nước lạnh; cellulose không tan trong nước."
    },
    "method": [
      "Học thuộc 3 khối lượng mol vàng: 180 (glucose), 342 (saccharose), 162 (mắt xích tinh bột/cellulose)."
    ],
    "commonErrors": [
      "Nhầm lẫn công thức tinh bột và saccharose."
    ],
    "examTraps": [
      "Tinh bột và cellulose cùng công thức $(-\\text{C}_6\\text{H}_{10}\\text{O}_5-)_n$ nhưng không phải đồng phân vì số mắt xích $n$ khác nhau."
    ],
    "memoryTip": "180 (Glu) – 342 (Sac) – 162 (Tinh bột / Cellulose).",
    "selfCheck": {
      "question": "Chất nào sau đây KHÔNG tan trong nước ngay cả khi đun nóng?",
      "options": {
        "A": "Glucose",
        "B": "Saccharose",
        "C": "Tinh bột",
        "D": "Cellulose"
      },
      "answer": "D",
      "explanation": "Cellulose (có trong bông, gỗ, giấy) hoàn toàn không tan trong nước."
    },
    "related": []
  },
  {
    "id": "khtn_9_hoa_hoc_glucose",
    "subject": "khtn",
    "grade": 9,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Glucose",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Glucose.",
      "Vận dụng đúng quy tắc/công thức của Glucose vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Glucose ($\\text{C}_6\\text{H}_{12}\\text{O}_6$, $M = 180$) là chất rắn kết tinh, không màu, vị ngọt, tan tốt trong nước (có nhiều trong quả nho chín và máu người).",
    "formulas": [
      "Tráng bạc: $\\text{C}_6\\text{H}_{12}\\text{O}_6 + \\text{Ag}_2\\text{O} \\xrightarrow{\\text{NH}_3, t^\\circ} \\text{C}_6\\text{H}_{12}\\text{O}_7 + 2\\text{Ag}\\downarrow$",
      "Lên men rượu: $\\text{C}_6\\text{H}_{12}\\text{O}_6 \\xrightarrow{\\text{men}} 2\\text{C}_2\\text{H}_5\\text{OH} + 2\\text{CO}_2\\uparrow$"
    ],
    "formulaExplain": "Tỉ lệ mol tráng bạc rất hay thi: **$1\\text{ mol glucose} \\to 2\\text{ mol Ag}$**.",
    "conditions": "Phản ứng lên men rượu cần xúc tác men (enzyme) ở khoảng $30 - 35^\\circ\\text{C}$.",
    "example": {
      "prompt": "Tráng bạc hoàn toàn $9\\text{ g}$ glucose thu được tối đa bao nhiêu gam Ag?",
      "solution": "$n_{\\text{glucose}} = 9 / 180 = 0{,}05\\text{ mol} \\Rightarrow n_{\\text{Ag}} = 0{,}1\\text{ mol} \\Rightarrow m_{\\text{Ag}} = 0{,}1 \\cdot 108 = 10{,}8\\text{ g}$."
    },
    "method": [
      "Dùng phản ứng tráng bạc ($\\text{AgNO}_3/\\text{NH}_3$) để nhận biết glucose với saccharose."
    ],
    "commonErrors": [
      "Quên hệ số $2$ trước Ag trong phản ứng tráng bạc."
    ],
    "examTraps": [
      "Nhầm glucose tạo $1\\text{ Ag}$ thay vì **$2\\text{ Ag}$**."
    ],
    "memoryTip": "Glucose: **180** — Tráng bạc ra **2 Ag** — Lên men ra **2 rượu + 2 CO₂**.",
    "selfCheck": {
      "question": "Thuốc thử dùng để phân biệt dung dịch glucose và dung dịch saccharose là:",
      "options": {
        "A": "Quỳ tím",
        "B": "Dung dịch AgNO₃/NH₃ đun nóng",
        "C": "Dung dịch I₂",
        "D": "Nước"
      },
      "answer": "B",
      "explanation": "Chỉ glucose tham gia phản ứng tráng bạc tạo kết tủa Ag sáng bóng."
    },
    "related": []
  },
  {
    "id": "khtn_9_hoa_hoc_saccharose",
    "subject": "khtn",
    "grade": 9,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Saccharose",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Saccharose.",
      "Vận dụng đúng quy tắc/công thức của Saccharose vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Saccharose (đường mía, $\\text{C}_{12}\\text{H}_{22}\\text{O}_{11}$, $M = 342$) là chất kết tinh không màu, vị ngọt, tan nhiều trong nước.",
    "formulas": [
      "Thủy phân: $\\text{C}_{12}\\text{H}_{22}\\text{O}_{11} + \\text{H}_2\\text{O} \\xrightarrow{\\text{acid/enzyme}} \\text{Glucose} + \\text{Fructose}$"
    ],
    "formulaExplain": "Saccharose **không** có phản ứng tráng bạc trực tiếp; chỉ sau khi thủy phân mới tạo sản phẩm tráng bạc được.",
    "conditions": "Cần xúc tác acid hoặc enzyme và đun nóng khi thủy phân.",
    "example": {
      "prompt": "Giải thích vì sao khi nấu chè có đường mía (saccharose) đun lâu với chút chanh (acid), vị ngọt lại dịu hơn?",
      "solution": "Vì acid nhẹ thúc đẩy saccharose thủy phân một phần thành glucose và fructose."
    },
    "method": [
      "Nhớ: saccharose **không** tráng bạc, **không** làm xanh hồ tinh bột."
    ],
    "commonErrors": [
      "Cho rằng saccharose cũng tráng bạc như glucose."
    ],
    "examTraps": [
      "Saccharose thủy phân tạo **2 loại đường đơn**: glucose + fructose (không phải 2 glucose)."
    ],
    "memoryTip": "Đường mía ($342$): **không tráng bạc**, thủy phân ra **Glu + Fru**.",
    "selfCheck": {
      "question": "Saccharose có nhiều nhất trong loại thực vật nào sau đây?",
      "options": {
        "A": "Cây mía và củ cải đường",
        "B": "Sợi bông",
        "C": "Gạo nếp",
        "D": "Gỗ thông"
      },
      "answer": "A",
      "explanation": "Saccharose còn gọi là đường mía, có nhiều trong cây mía và củ cải đường."
    },
    "related": []
  },
  {
    "id": "khtn_9_hoa_hoc_tinh_bot",
    "subject": "khtn",
    "grade": 9,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Tinh bột",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Tinh bột.",
      "Vận dụng đúng quy tắc/công thức của Tinh bột vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Tinh bột $(-\\text{C}_6\\text{H}_{10}\\text{O}_5-)_n$ là polymer thiên nhiên dạng hạt trắng, không tan trong nước lạnh, phồng lên trong nước nóng tạo **hồ tinh bột**.",
    "formulas": [
      "Thủy phân: $(-\\text{C}_6\\text{H}_{10}\\text{O}_5-)_n + n\\text{H}_2\\text{O} \\xrightarrow{\\text{acid/enzyme}} n\\text{C}_6\\text{H}_{12}\\text{O}_6$",
      "Nhận biết đặc trưng: Hồ tinh bột + dung dịch $\\text{I}_2$ → màu **xanh tím**"
    ],
    "formulaExplain": "Trong tự nhiên, tinh bột được tạo ra nhờ quá trình **quang hợp** ở cây xanh.",
    "conditions": "Nhận biết tinh bột bằng dung dịch **iodine ($\\text{I}_2$)**.",
    "example": {
      "prompt": "Nhỏ vài giọt dung dịch iodine vào lát khoai tây sống. Nêu hiện tượng.",
      "solution": "Vị trí nhỏ xuất hiện màu **xanh tím** do khoai tây chứa nhiều tinh bột."
    },
    "method": [
      "Khi gặp bài toán thủy phân tinh bột, luôn lấy khối lượng mắt xích $M = 162$."
    ],
    "commonErrors": [
      "Dùng nhầm $M = 180$ cho tinh bột thay vì $162$."
    ],
    "examTraps": [
      "Màu xanh tím biến mất khi đun nóng và xuất hiện trở lại khi để nguội."
    ],
    "memoryTip": "Tinh bột gặp **I₂** → **xanh tím**; Mắt xích = **162**.",
    "selfCheck": {
      "question": "Thuốc thử đặc trưng để nhận biết hồ tinh bột là:",
      "options": {
        "A": "Quỳ tím",
        "B": "Dung dịch iodine (I₂)",
        "C": "Dung dịch NaOH",
        "D": "Nước vôi trong"
      },
      "answer": "B",
      "explanation": "Iodine tạo phức màu xanh tím đặc trưng với hồ tinh bột."
    },
    "related": []
  },
  {
    "id": "khtn_9_hoa_hoc_cellulose",
    "subject": "khtn",
    "grade": 9,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Cellulose",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Cellulose.",
      "Vận dụng đúng quy tắc/công thức của Cellulose vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Cellulose $(-\\text{C}_6\\text{H}_{10}\\text{O}_5-)_n$ là polymer thiên nhiên dạng sợi trắng, **không tan trong nước** và nhiều dung môi thông thường (có nhiều trong bông, gỗ, tre, nứa).",
    "formulas": [
      "Thủy phân: $(-\\text{C}_6\\text{H}_{10}\\text{O}_5-)_n + n\\text{H}_2\\text{O} \\xrightarrow{\\text{acid}, t^\\circ} n\\text{C}_6\\text{H}_{12}\\text{O}_6$"
    ],
    "formulaExplain": "Là thành phần chính tạo nên vách tế bào thực vật, nguyên liệu sản xuất **giấy, sợi vải bông**.",
    "conditions": "Cellulose **không** tạo màu xanh tím với dung dịch $\\text{I}_2$.",
    "example": {
      "prompt": "So sánh nhanh tinh bột và cellulose về tính tan và phản ứng với iodine.",
      "solution": "Tinh bột tạo hồ trong nước nóng và hóa xanh tím với $\\text{I}_2$; cellulose không tan và không đổi màu với $\\text{I}_2$."
    },
    "method": [
      "Dùng $\\text{I}_2$ để phân biệt nhanh tinh bột và cellulose."
    ],
    "commonErrors": [
      "Tưởng cellulose cũng làm xanh dung dịch iodine."
    ],
    "examTraps": [
      "Sợi bông gần như là cellulose tinh khiết."
    ],
    "memoryTip": "Cellulose: **sợi bông/gỗ**, không tan, không xanh tím với $\\text{I}_2$.",
    "selfCheck": {
      "question": "Nguyên liệu nào chứa hàm lượng cellulose tinh khiết rất cao?",
      "options": {
        "A": "Sợi bông",
        "B": "Hạt gạo",
        "C": "Củ khoai lang",
        "D": "Quả nho chín"
      },
      "answer": "A",
      "explanation": "Sợi bông thiên nhiên chứa trên 90% cellulose."
    },
    "related": []
  },
  {
    "id": "khtn_9_hoa_hoc_protein",
    "subject": "khtn",
    "grade": 9,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Protein",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Protein.",
      "Vận dụng đúng quy tắc/công thức của Protein vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Protein là hợp chất hữu cơ có phân tử khối rất lớn, cấu tạo từ các đơn vị cơ bản là **amino acid** (chứa C, H, O, **N** và đôi khi S, P).",
    "formulas": [
      "Thủy phân hoàn toàn: $\\text{Protein} + \\text{H}_2\\text{O} \\xrightarrow{\\text{acid/enzyme}} \\text{Các amino acid}$",
      "Sự đông tụ: Protein bị đông tụ khi **đun nóng** hoặc thêm **acid/base**"
    ],
    "formulaExplain": "Đốt cháy protein (như tóc, len, lông gà) tạo **mùi khét** đặc trưng (phân biệt với sợi bông/nylon).",
    "conditions": "Có nhiều trong thịt, cá, trứng, sữa, đậu nành.",
    "example": {
      "prompt": "Vì sao khi luộc trứng hoặc vắt chanh vào sữa tươi lại thấy xuất hiện chất rắn?",
      "solution": "Do protein trong lòng trắng trứng bị đông tụ bởi nhiệt, còn trong sữa bị đông tụ bởi acid."
    },
    "method": [
      "Nhớ dấu hiệu nhận biết protein: đông tụ + mùi khét khi đốt."
    ],
    "commonErrors": [
      "Nhầm đơn vị cấu tạo protein là glucose (đúng phải là **amino acid**)."
    ],
    "examTraps": [
      "Đốt sợi tơ tằm/len có mùi khét như tóc cháy → chứng tỏ là protein."
    ],
    "memoryTip": "Protein = **C, H, O, N** — **đông tụ** khi nóng — **mùi khét** khi đốt.",
    "selfCheck": {
      "question": "Đơn vị cấu tạo cơ bản nên phân tử protein là:",
      "options": {
        "A": "Glucose",
        "B": "Amino acid",
        "C": "Glycerol",
        "D": "Ethylene"
      },
      "answer": "B",
      "explanation": "Protein được tạo thành từ chuỗi dài các mắt xích amino acid."
    },
    "related": []
  },
  {
    "id": "khtn_9_hoa_hoc_polymer",
    "subject": "khtn",
    "grade": 9,
    "category": "Hóa học",
    "subcategory": "Hóa học",
    "name": "Polymer",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Polymer.",
      "Vận dụng đúng quy tắc/công thức của Polymer vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Polymer là những chất có phân tử khối rất lớn, gồm nhiều **mắt xích** giống nhau liên kết lại với nhau.",
    "formulas": [
      "Polymer thiên nhiên: tinh bột, cellulose, protein, cao su thiên nhiên",
      "Polymer tổng hợp: nhựa PE, PVC, PP, tơ nylon"
    ],
    "formulaExplain": "Mắt xích càng nhiều ($n$ lớn), phân tử khối polymer càng cao.",
    "conditions": "Phân biệt chất dẻo (PE, PVC), tơ (tơ tằm, nylon) và cao su.",
    "example": {
      "prompt": "Trong các chất: nước, đường ăn, tinh bột, nhựa PE — chất nào là polymer tổng hợp?",
      "solution": "Nhựa PE (được tổng hợp bằng phản ứng trùng hợp ethylene)."
    },
    "method": [
      "Hỏi rõ nguồn gốc (tự nhiên có sẵn hay con người tổng hợp) để phân loại."
    ],
    "commonErrors": [
      "Xếp glucose hoặc saccharose vào nhóm polymer (chúng là phân tử nhỏ, không phải polymer)."
    ],
    "examTraps": [
      "Tơ tằm là polymer **thiên nhiên**; tơ nylon là polymer **tổng hợp**."
    ],
    "memoryTip": "Phân tử lớn lặp lại nhiều mắt xích = **Polymer**.",
    "selfCheck": {
      "question": "Chất nào sau đây là polymer **tổng hợp**?",
      "options": {
        "A": "Tinh bột",
        "B": "Cellulose",
        "C": "Nhựa PE (polyethylene)",
        "D": "Protein"
      },
      "answer": "C",
      "explanation": "Nhựa PE do con người tổng hợp từ phản ứng trùng hợp ethylene."
    },
    "related": []
  },
  {
    "id": "khtn_6_sinh_hoc_te_bao",
    "subject": "khtn",
    "grade": 6,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Tế bào",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Tế bào.",
      "Vận dụng chính xác Tế bào vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Tế bào là đơn vị cấu trúc và chức năng cơ bản của mọi cơ thể sống.",
    "formulas": [
      "Cấu tạo cơ bản: Màng tế bào, Tế bào chất, Nhân (hoặc vùng nhân)."
    ],
    "formulaExplain": "Tế bào thực vật có thêm **thành tế bào** cứng cáp và **lục lạp** (quang hợp).",
    "conditions": "Quan sát tế bào bằng kính hiển vi quang học.",
    "example": {
      "prompt": "Bộ phận nào chỉ có ở tế bào thực vật mà không có ở tế bào động vật?",
      "solution": "Thành tế bào (cellulose) và lục lạp."
    },
    "method": [
      "Lớn lên và sinh sản của cơ thể đều nhờ sự phân chia của tế bào."
    ],
    "commonErrors": [
      "Nghĩ rằng tế bào động vật cũng có thành tế bào cứng."
    ],
    "examTraps": [
      "Tế bào nhân sơ (vi khuẩn) chưa có màng nhân; nhân thực có nhân hoàn chỉnh."
    ],
    "memoryTip": "Thực vật có thêm: Thành tế bào + Lục lạp + Không bào lớn.",
    "selfCheck": {
      "question": "Đơn vị cấu tạo nhỏ nhất của cơ thể sống là:",
      "options": {
        "A": "Mô",
        "B": "Cơ quan",
        "C": "Tế bào",
        "D": "Hệ cơ quan"
      },
      "answer": "C",
      "explanation": "Mọi sinh vật đều cấu tạo từ tế bào."
    },
    "related": []
  },
  {
    "id": "khtn_6_sinh_hoc_tu_te_bao_den_co_the",
    "subject": "khtn",
    "grade": 6,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Từ tế bào đến cơ thể",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Từ tế bào đến cơ thể.",
      "Vận dụng chính xác Từ tế bào đến cơ thể vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Cơ thể đa bào được tổ chức chặt chẽ theo 5 cấp độ từ nhỏ đến lớn.",
    "formulas": [
      "**Tế bào → Mô → Cơ quan → Hệ cơ quan → Cơ thể**."
    ],
    "formulaExplain": "Ví dụ: tế bào cơ tim → mô cơ tim → tim → hệ tuần hoàn → cơ thể người.",
    "conditions": "Sinh vật đơn bào (trùng roi, vi khuẩn) chỉ gồm 1 tế bào.",
    "example": {
      "prompt": "Lá cây thuộc cấp độ tổ chức nào ở thực vật?",
      "solution": "Cơ quan."
    },
    "method": [
      "Đọc xuôi theo thứ tự tăng dần từ tế bào đến cơ thể."
    ],
    "commonErrors": [
      "Đảo vị trí giữa \"Mô\" và \"Cơ quan\"."
    ],
    "examTraps": [
      "Dạ dày là cơ quan; hệ tiêu hóa mới là hệ cơ quan."
    ],
    "memoryTip": "TB → Mô → Cơ quan → Hệ cơ quan → Cơ thể.",
    "selfCheck": {
      "question": "Thứ tự đúng từ thấp đến cao của cấp độ tổ chức cơ thể đa bào là:",
      "options": {
        "A": "Tế bào → Cơ quan → Mô → Cơ thể",
        "B": "Tế bào → Mô → Cơ quan → Hệ cơ quan → Cơ thể",
        "C": "Mô → Tế bào → Hệ cơ quan → Cơ thể",
        "D": "Cơ quan → Mô → Tế bào → Cơ thể"
      },
      "answer": "B",
      "explanation": "Đúng bậc tổ chức chuẩn sinh học."
    },
    "related": []
  },
  {
    "id": "khtn_6_sinh_hoc_da_dang_the_gioi_song",
    "subject": "khtn",
    "grade": 6,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Đa dạng thế giới sống",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Đa dạng thế giới sống.",
      "Vận dụng chính xác Đa dạng thế giới sống vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Thế giới sống rất đa dạng, được phân loại thành 5 giới: **Khởi sinh, Nguyên sinh, Nấm, Thực vật, Động vật**.",
    "formulas": [
      "Bậc phân loại từ lớn đến nhỏ: **Giới → Ngành → Lớp → Bộ → Họ → Chi → Loài**."
    ],
    "formulaExplain": "Tên khoa học gồm 2 phần: Tên chi + Tên loài (in nghiêng).",
    "conditions": "Loài là bậc phân loại cơ bản nhỏ nhất.",
    "example": {
      "prompt": "Vi khuẩn thuộc giới nào?",
      "solution": "Giới Khởi sinh (tế bào nhân sơ)."
    },
    "method": [
      "Sắp xếp bậc phân loại từ lớn nhất (Giới) xuống nhỏ nhất (Loài)."
    ],
    "commonErrors": [
      "Xếp nấm vào giới Thực vật (nấm không tự quang hợp được)."
    ],
    "examTraps": [
      "Nấm là giới riêng vì sống dị dưỡng."
    ],
    "memoryTip": "5 giới: Khởi sinh – Nguyên sinh – Nấm – Thực vật – Động vật.",
    "selfCheck": {
      "question": "Bậc phân loại cơ bản nhất (nhỏ nhất) trong hệ thống phân loại là:",
      "options": {
        "A": "Giới",
        "B": "Bộ",
        "C": "Họ",
        "D": "Loài"
      },
      "answer": "D",
      "explanation": "Loài gồm các cá thể giống nhau và giao phối sinh sản được."
    },
    "related": []
  },
  {
    "id": "khtn_6_sinh_hoc_khoa_luong_phan",
    "subject": "khtn",
    "grade": 6,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Khóa lưỡng phân",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Khóa lưỡng phân.",
      "Vận dụng chính xác Khóa lưỡng phân vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Khóa lưỡng phân là công cụ phân loại sinh vật bằng cách chia nhóm liên tiếp thành **hai** nhánh dựa trên một cặp đặc điểm đối lập.",
    "formulas": [
      "Ví dụ: Có chân / Không chân → Có cánh / Không cánh."
    ],
    "formulaExplain": "Lặp lại bước phân đôi cho đến khi xác định được đúng từng loài.",
    "conditions": "Tiêu chí phân chia phải rõ ràng, không mơ hồ.",
    "example": {
      "prompt": "Khi lập khóa lưỡng phân cho cá, chim, chó, ta có thể chọn đặc điểm nào đầu tiên?",
      "solution": "Có vây (cá) và không có vây (chim, chó)."
    },
    "method": [
      "Luôn đảm bảo mỗi nhánh chỉ tách đúng 2 đặc điểm đối lập."
    ],
    "commonErrors": [
      "Chia 3 nhánh cùng lúc (không đúng \"lưỡng\" phân)."
    ],
    "examTraps": [
      "Chọn đặc điểm dễ quan sát bên ngoài (môi trường sống, cánh, vảy...)."
    ],
    "memoryTip": "Lưỡng = 2 → luôn chia đôi mỗi bước.",
    "selfCheck": {
      "question": "Nguyên tắc cốt lõi của khóa lưỡng phân là:",
      "options": {
        "A": "Chia mỗi nhóm thành 2 nhánh đối lập",
        "B": "Chia thành 5 nhánh",
        "C": "Sắp xếp theo thứ tự bảng chữ cái",
        "D": "Gom hết thành 1 nhóm"
      },
      "answer": "A",
      "explanation": "Mỗi bước luôn tách đúng hai đặc điểm tương phản."
    },
    "related": []
  },
  {
    "id": "khtn_6_sinh_hoc_virus",
    "subject": "khtn",
    "grade": 6,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Virus",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Virus.",
      "Vận dụng chính xác Virus vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Virus có kích thước siêu nhỏ, **chưa có cấu tạo tế bào**, chỉ gồm vỏ protein và lõi vật chất di truyền (DNA/RNA).",
    "formulas": [
      "Virus sống kí sinh bắt buộc bên trong tế bào vật chủ."
    ],
    "formulaExplain": "Gây nhiều bệnh truyền nhiễm: cúm, sởi, viêm gan B, COVID-19.",
    "conditions": "Phòng bệnh bằng vaccine và giữ vệ sinh cá nhân.",
    "example": {
      "prompt": "Vì sao kháng sinh không chữa được bệnh do virus?",
      "solution": "Vì kháng sinh chỉ tiêu diệt vi khuẩn (có tế bào), không tác dụng lên virus."
    },
    "method": [
      "Phân biệt rõ: virus (chưa có tế bào) vs vi khuẩn (có tế bào nhân sơ)."
    ],
    "commonErrors": [
      "Gọi virus là sinh vật đơn bào hoàn chỉnh."
    ],
    "examTraps": [
      "Ra khỏi tế bào vật chủ, virus không thể tự sinh sản."
    ],
    "memoryTip": "Virus = chưa có tế bào, kí sinh bắt buộc.",
    "selfCheck": {
      "question": "Đặc điểm nào đúng về virus?",
      "options": {
        "A": "Chưa có cấu tạo tế bào",
        "B": "Có lục lạp tự quang hợp",
        "C": "Chữa khỏi bằng kháng sinh",
        "D": "Thuộc giới Thực vật"
      },
      "answer": "A",
      "explanation": "Virus chỉ có vỏ protein và lõi di truyền."
    },
    "related": []
  },
  {
    "id": "khtn_6_sinh_hoc_vi_khuan",
    "subject": "khtn",
    "grade": 6,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Vi khuẩn",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Vi khuẩn.",
      "Vận dụng chính xác Vi khuẩn vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Vi khuẩn là sinh vật đơn bào **nhân sơ** (có cấu tạo tế bào nhưng chưa có màng nhân).",
    "formulas": [
      "Có lợi: lên men sữa chua, dưa muối, cố định đạm | Có hại: gây lao, tả, uốn ván, hỏng thức ăn."
    ],
    "formulaExplain": "Đa dạng hình dạng: hình cầu, hình que, hình xoắn.",
    "conditions": "Phân bố khắp mọi nơi trên Trái Đất.",
    "example": {
      "prompt": "Vi khuẩn nào giúp làm sữa chua?",
      "solution": "Vi khuẩn lactic."
    },
    "method": [
      "Nhớ cả vai trò có lợi lẫn tác hại của vi khuẩn."
    ],
    "commonErrors": [
      "Cho rằng mọi vi khuẩn đều có hại."
    ],
    "examTraps": [
      "Vi khuẩn có tế bào nên **diệt được** bằng kháng sinh phù hợp."
    ],
    "memoryTip": "Vi khuẩn = có tế bào nhân sơ (lợi + hại).",
    "selfCheck": {
      "question": "Ứng dụng có lợi của vi khuẩn là:",
      "options": {
        "A": "Gây bệnh lao phổi",
        "B": "Làm ôi thiu thức ăn",
        "C": "Lên men làm sữa chua",
        "D": "Gây sâu răng"
      },
      "answer": "C",
      "explanation": "Vi khuẩn lactic lên men tạo sữa chua tốt cho tiêu hóa."
    },
    "related": []
  },
  {
    "id": "khtn_6_sinh_hoc_nam",
    "subject": "khtn",
    "grade": 6,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Nấm",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Nấm.",
      "Vận dụng chính xác Nấm vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Nấm là sinh vật nhân thực, sống **dị dưỡng** (không có lục lạp nên không tự quang hợp được).",
    "formulas": [
      "3 nhóm chính: nấm đơn bào (nấm men), nấm sợi (nấm mốc), nấm đảm/túi (nấm rơm, nấm hương)."
    ],
    "formulaExplain": "Vai trò: phân giải xác sinh vật, thực phẩm, dược phẩm (kháng sinh penicillin).",
    "conditions": "Ưa nơi ẩm ướt, giàu chất hữu cơ.",
    "example": {
      "prompt": "Nấm men thường được ứng dụng làm gì?",
      "solution": "Làm nở bánh mì, ủ men bia rượu."
    },
    "method": [
      "Cẩn trọng không ăn nấm lạ có màu sặc sỡ dễ gây ngộ độc."
    ],
    "commonErrors": [
      "Xếp nấm vào giới Thực vật."
    ],
    "examTraps": [
      "Nấm không có chất diệp lục nên sống dị dưỡng."
    ],
    "memoryTip": "Nấm = dị dưỡng (không có lục lạp).",
    "selfCheck": {
      "question": "Vì sao nấm KHÔNG thuộc giới Thực vật?",
      "options": {
        "A": "Không có lục lạp để quang hợp",
        "B": "Không có tế bào",
        "C": "Chỉ sống dưới đáy biển",
        "D": "Là vi khuẩn"
      },
      "answer": "A",
      "explanation": "Nấm hấp thụ chất hữu cơ có sẵn."
    },
    "related": []
  },
  {
    "id": "khtn_6_sinh_hoc_thuc_vat",
    "subject": "khtn",
    "grade": 6,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Thực vật",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Thực vật.",
      "Vận dụng chính xác Thực vật vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Thực vật là sinh vật đa bào nhân thực, sống **tự dưỡng** (có chất diệp lục để quang hợp).",
    "formulas": [
      "4 nhóm lớn: **Rêu → Dương xỉ → Hạt trần (thông) → Hạt kín (cây có hoa)**."
    ],
    "formulaExplain": "Tiến hóa dần từ thấp đến cao, thích nghi từ môi trường ẩm ướt lên cạn khô.",
    "conditions": "Chỉ nhóm **Hạt kín** mới có hoa và quả bảo vệ hạt.",
    "example": {
      "prompt": "Cây thông thuộc nhóm thực vật nào?",
      "solution": "Hạt trần (có nón, hạt lộ ra ngoài, chưa có quả)."
    },
    "method": [
      "Nhớ dấu hiệu: Rêu (chưa rễ thật), Dương xỉ (bào tử), Hạt trần (nón), Hạt kín (hoa – quả)."
    ],
    "commonErrors": [
      "Nghĩ rằng rêu đã có rễ, thân, lá thật và mạch dẫn."
    ],
    "examTraps": [
      "Thực vật góp phần điều hòa khí hậu, chống xói mòn đất và cung cấp oxygen."
    ],
    "memoryTip": "Rêu → Dương xỉ → Hạt trần → Hạt kín.",
    "selfCheck": {
      "question": "Nhóm thực vật nào tiến hóa nhất và có hoa, quả?",
      "options": {
        "A": "Rêu",
        "B": "Dương xỉ",
        "C": "Hạt trần",
        "D": "Hạt kín"
      },
      "answer": "D",
      "explanation": "Hạt kín đa dạng nhất và có quả bảo vệ hạt."
    },
    "related": []
  },
  {
    "id": "khtn_6_sinh_hoc_dong_vat",
    "subject": "khtn",
    "grade": 6,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Động vật",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Động vật.",
      "Vận dụng chính xác Động vật vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Động vật là sinh vật đa bào nhân thực, sống **dị dưỡng**, có khả năng di chuyển và hệ thần kinh phát triển.",
    "formulas": [
      "2 nhóm lớn: **Không xương sống** (thân mềm, chân khớp...) và **Có xương sống** (Cá → Lưỡng cư → Bò sát → Chim → Thú)."
    ],
    "formulaExplain": "Thú (lớp Động vật có vú) có tuyến sữa nuôi con, tiến hóa cao nhất.",
    "conditions": "Động vật giúp duy trì cân bằng sinh thái tự nhiên.",
    "example": {
      "prompt": "Cá voi và dơi thuộc lớp động vật nào?",
      "solution": "Lớp Thú (nuôi con bằng sữa, đẻ con)."
    },
    "method": [
      "Ghi nhớ 5 lớp có xương sống từ thấp lên cao."
    ],
    "commonErrors": [
      "Xếp cá heo/cá voi vào lớp Cá; xếp dơi vào lớp Chim."
    ],
    "examTraps": [
      "Nhóm Chân khớp (côn trùng, tôm, cua) chiếm số lượng loài lớn nhất."
    ],
    "memoryTip": "Cá → Lưỡng cư → Bò sát → Chim → Thú.",
    "selfCheck": {
      "question": "Loài động vật nào thuộc lớp Thú?",
      "options": {
        "A": "Cá mập",
        "B": "Cá voi",
        "C": "Chim cánh cụt",
        "D": "Rắn hổ mang"
      },
      "answer": "B",
      "explanation": "Cá voi đẻ con, thở bằng phổi và nuôi con bằng sữa."
    },
    "related": []
  },
  {
    "id": "khtn_7_sinh_hoc_trao_doi_chat",
    "subject": "khtn",
    "grade": 7,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Trao đổi chất",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Trao đổi chất.",
      "Vận dụng chính xác Trao đổi chất để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Trao đổi chất là quá trình sinh vật lấy các chất cần thiết từ môi trường và thải các chất cặn bã, dư thừa ra ngoài.",
    "formulas": [
      "Lấy vào: $O_2$, nước, thức ăn/chất khoáng | Thải ra: $CO_2$, chất thải."
    ],
    "formulaExplain": "Là đặc trưng cơ bản nhất để duy trì sự sống của mọi sinh vật.",
    "conditions": "Luôn gắn liền với quá trình chuyển hóa năng lượng.",
    "example": {
      "prompt": "Thực vật lấy khí gì khi quang hợp và lấy khí gì khi hô hấp?",
      "solution": "Quang hợp lấy $CO_2$; hô hấp lấy $O_2$."
    },
    "method": [
      "Phân biệt rõ vai trò của ánh sáng, nước và khí trong trao đổi chất."
    ],
    "commonErrors": [
      "Nghĩ rằng thực vật chỉ nhả $O_2$, không cần hô hấp bằng $O_2$."
    ],
    "examTraps": [
      "Cơ thể ngừng trao đổi chất là ngừng sống."
    ],
    "memoryTip": "Trao đổi chất = lấy vào + thải ra.",
    "selfCheck": {
      "question": "Vai trò chính của trao đổi chất đối với sinh vật là:",
      "options": {
        "A": "Tạo năng lượng và chất sống",
        "B": "Làm giảm khối lượng",
        "C": "Ngăn cản sinh trưởng",
        "D": "Ngừng hô hấp"
      },
      "answer": "A",
      "explanation": "Cung cấp nguyên liệu xây dựng tế bào và năng lượng sống."
    },
    "related": []
  },
  {
    "id": "khtn_7_sinh_hoc_chuyen_hoa_nang_luong",
    "subject": "khtn",
    "grade": 7,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Chuyển hóa năng lượng",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Chuyển hóa năng lượng.",
      "Vận dụng chính xác Chuyển hóa năng lượng để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Chuyển hóa năng lượng là sự biến đổi năng lượng từ dạng này sang dạng khác trong cơ thể sinh vật (ví dụ: quang năng → hóa năng → nhiệt năng/cơ năng).",
    "formulas": [
      "Quang hợp: Quang năng $\\to$ Hóa năng (chất hữu cơ).",
      "Hô hấp: Hóa năng $\\to$ Năng lượng sống + Nhiệt năng."
    ],
    "formulaExplain": "Năng lượng được tích lũy trong liên kết hóa học của chất hữu cơ.",
    "conditions": "Diễn ra liên tục bên trong tế bào sống.",
    "example": {
      "prompt": "Khi ta chạy bộ, năng lượng hóa học từ thức ăn biến đổi thành:",
      "solution": "Cơ năng (vận động) và nhiệt năng (ấm người, ra mồ hôi)."
    },
    "method": [
      "Ghi nhớ cặp đôi: trao đổi chất luôn đi kèm chuyển hóa năng lượng."
    ],
    "commonErrors": [
      "Cho rằng năng lượng tự sinh ra hoặc tự mất đi."
    ],
    "examTraps": [
      "Thực vật là sinh vật tự dưỡng chuyển quang năng thành hóa năng."
    ],
    "memoryTip": "Quang hợp tích trữ; Hô hấp giải phóng năng lượng.",
    "selfCheck": {
      "question": "Quá trình quang hợp chuyển hóa dạng năng lượng nào?",
      "options": {
        "A": "Nhiệt → Cơ",
        "B": "Quang năng → Hóa năng",
        "C": "Điện → Quang",
        "D": "Cơ → Nhiệt"
      },
      "answer": "B",
      "explanation": "Ánh sáng mặt trời được chuyển thành hóa năng trong chất hữu cơ."
    },
    "related": []
  },
  {
    "id": "khtn_7_sinh_hoc_quang_hop",
    "subject": "khtn",
    "grade": 7,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Quang hợp",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Quang hợp.",
      "Vận dụng chính xác Quang hợp để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Quang hợp là quá trình lá cây sử dụng năng lượng ánh sáng để tổng hợp chất hữu cơ (glucose) từ $CO_2$ và nước, đồng thời giải phóng khí $O_2$.",
    "formulas": [
      "$\\text{Nước} + CO_2 \\xrightarrow{\\text{Ánh sáng, diệp lục}} \\text{Glucose} + O_2$"
    ],
    "formulaExplain": "Diễn ra chủ yếu tại bào quan lục lạp trong tế bào lá cây.",
    "conditions": "Yếu tố ảnh hưởng: ánh sáng, nước, khí $CO_2$ và nhiệt độ.",
    "example": {
      "prompt": "Vì sao ban ngày nên mở cửa sổ thông thoáng nơi có nhiều cây xanh?",
      "solution": "Cây quang hợp nhả khí $O_2$ làm không khí trong lành."
    },
    "method": [
      "Tránh nhầm khí đầu vào/đầu ra giữa quang hợp và hô hấp."
    ],
    "commonErrors": [
      "Nghĩ rằng quang hợp xảy ra được hoàn toàn trong bóng tối."
    ],
    "examTraps": [
      "Nếu không có chất diệp lục (hoặc ánh sáng) thì cây không thể quang hợp."
    ],
    "memoryTip": "Quang hợp: Hút $CO_2$, nhả $O_2$, cần nắng và diệp lục.",
    "selfCheck": {
      "question": "Bào quan thực hiện quang hợp ở thực vật là:",
      "options": {
        "A": "Ti thể",
        "B": "Lục lạp",
        "C": "Không bào",
        "D": "Nhân tế bào"
      },
      "answer": "B",
      "explanation": "Lục lạp chứa chất diệp lục hấp thụ ánh sáng."
    },
    "related": []
  },
  {
    "id": "khtn_7_sinh_hoc_ho_hap",
    "subject": "khtn",
    "grade": 7,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Hô hấp",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Hô hấp.",
      "Vận dụng chính xác Hô hấp để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Hô hấp tế bào là quá trình phân giải chất hữu cơ (glucose) thành $CO_2$, nước và giải phóng năng lượng (ATP) cho hoạt động sống.",
    "formulas": [
      "$\\text{Glucose} + O_2 \\to CO_2 + \\text{Nước} + \\text{Năng lượng (ATP)}$"
    ],
    "formulaExplain": "Diễn ra liên tục cả ngày lẫn đêm ở bào quan ti thể.",
    "conditions": "Quá trình ngược lại về vật chất so với quang hợp.",
    "example": {
      "prompt": "Vì sao không nên để nhiều chậu cây xanh trong phòng ngủ kín ban đêm?",
      "solution": "Ban đêm cây không quang hợp mà chỉ hô hấp hút $O_2$, thải $CO_2$."
    },
    "method": [
      "Phân biệt: hô hấp lấy $O_2$, nhả $CO_2$, tạo năng lượng."
    ],
    "commonErrors": [
      "Nghĩ cây chỉ hô hấp vào ban đêm (thực tế hô hấp cả ngày lẫn đêm)."
    ],
    "examTraps": [
      "Trong bảo quản nông sản (hạt giống), cần giảm cường độ hô hấp bằng cách phơi khô, làm lạnh."
    ],
    "memoryTip": "Hô hấp tại ti thể — suốt ngày đêm — giải phóng năng lượng.",
    "selfCheck": {
      "question": "Hô hấp tế bào diễn ra chủ yếu ở bào quan nào?",
      "options": {
        "A": "Lục lạp",
        "B": "Ti thể",
        "C": "Màng tế bào",
        "D": "Thành tế bào"
      },
      "answer": "B",
      "explanation": "Ti thể là \"nhà máy năng lượng\" của tế bào."
    },
    "related": []
  },
  {
    "id": "khtn_7_sinh_hoc_trao_doi_khi",
    "subject": "khtn",
    "grade": 7,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Trao đổi khí",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Trao đổi khí.",
      "Vận dụng chính xác Trao đổi khí để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Trao đổi khí là sự khuếch tán khí $O_2$ và $CO_2$ giữa cơ thể sinh vật với môi trường sống.",
    "formulas": [
      "Thực vật: qua khí khổng ở lá.",
      "Động vật: qua bề mặt cơ thể (giun), hệ thống ống khí (côn trùng), mang (cá), phổi (người/thú)."
    ],
    "formulaExplain": "Khí khổng đóng mở nhờ hai tế bào hình hạt đậu.",
    "conditions": "Bề mặt trao đổi khí cần mỏng, ẩm ướt, diện tích lớn.",
    "example": {
      "prompt": "Cá thở dưới nước bằng cơ quan nào?",
      "solution": "Bằng mang."
    },
    "method": [
      "Gắn mỗi nhóm động vật với đúng cơ quan hô hấp tương ứng."
    ],
    "commonErrors": [
      "Cho rằng cá voi thở bằng mang (cá voi là thú, thở bằng phổi)."
    ],
    "examTraps": [
      "Giun đất trao đổi khí qua da ẩm nên bị khô da sẽ chết."
    ],
    "memoryTip": "Lá = khí khổng; cá = mang; người = phổi; côn trùng = ống khí.",
    "selfCheck": {
      "question": "Thực vật trao đổi khí với môi trường chủ yếu qua bộ phận nào?",
      "options": {
        "A": "Rễ",
        "B": "Khí khổng ở lá",
        "C": "Mạch gỗ",
        "D": "Hoa"
      },
      "answer": "B",
      "explanation": "Khí khổng nằm chủ yếu ở mặt dưới lá giúp khí $CO_2, O_2$ và hơi nước đi qua."
    },
    "related": []
  },
  {
    "id": "khtn_7_sinh_hoc_van_chuyen_chat",
    "subject": "khtn",
    "grade": 7,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Vận chuyển chất",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Vận chuyển chất.",
      "Vận dụng chính xác Vận chuyển chất để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Là quá trình đưa nước, chất khoáng và chất hữu cơ đến mọi tế bào trong cơ thể.",
    "formulas": [
      "Thực vật: **Mạch gỗ** (từ rễ lên lá: nước + muối khoáng); **Mạch rây** (từ lá đi các nơi: chất hữu cơ)."
    ],
    "formulaExplain": "Ở người và động vật, hệ tuần hoàn (tim và mạch máu) đảm nhiệm vận chuyển chất.",
    "conditions": "Thoát hơi nước ở lá tạo lực hút giúp kéo nước từ rễ lên cao.",
    "example": {
      "prompt": "Chức năng chính của mạch gỗ ở thân cây là:",
      "solution": "Vận chuyển nước và muối khoáng từ rễ lên thân, lá."
    },
    "method": [
      "Nhớ cặp: Gỗ → lên (nước/khoáng); Rây → xuống/khắp nơi (hữu cơ)."
    ],
    "commonErrors": [
      "Đảo ngược chức năng mạch gỗ và mạch rây."
    ],
    "examTraps": [
      "Cắt bỏ vòng vỏ cây (mạch rây) sẽ khiến chất hữu cơ tích tụ phía trên vết cắt."
    ],
    "memoryTip": "Gỗ hút nước đi lên — Rây dẫn nhựa đi nuôi.",
    "selfCheck": {
      "question": "Chất hữu cơ tổng hợp ở lá được vận chuyển đi nuôi cây qua:",
      "options": {
        "A": "Mạch gỗ",
        "B": "Mạch rây",
        "C": "Lông hút",
        "D": "Biểu bì"
      },
      "answer": "B",
      "explanation": "Mạch rây vận chuyển chất hữu cơ."
    },
    "related": []
  },
  {
    "id": "khtn_7_sinh_hoc_cam_ung",
    "subject": "khtn",
    "grade": 7,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Cảm ứng",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Cảm ứng.",
      "Vận dụng chính xác Cảm ứng để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Cảm ứng là khả năng tiếp nhận và phản ứng lại các kích thích từ môi trường bên trong và bên ngoài cơ thể.",
    "formulas": [
      "Thực vật: hướng sáng, hướng nước, hướng trọng lực, ứng động (cây xấu hổ cụp lá)."
    ],
    "formulaExplain": "Động vật có hệ thần kinh phát triển nên phản ứng nhanh và đa dạng hơn thực vật.",
    "conditions": "Giúp sinh vật thích nghi để tồn tại trước thay đổi môi trường.",
    "example": {
      "prompt": "Ngọn cây đặt cạnh cửa sổ vươn ra ngoài sáng là biểu hiện của:",
      "solution": "Tính hướng sáng dương."
    },
    "method": [
      "Phân biệt rõ phản ứng chậm ở thực vật với phản xạ nhanh ở động vật."
    ],
    "commonErrors": [
      "Cho rằng thực vật không có cảm ứng."
    ],
    "examTraps": [
      "Rễ cây mọc hướng xuống đất là hướng trọng lực dương."
    ],
    "memoryTip": "Ngọn hướng sáng, rễ hướng đất và nước.",
    "selfCheck": {
      "question": "Hiện tượng lá cây xấu hổ (trinh nữ) cụp lại khi chạm vào là:",
      "options": {
        "A": "Quang hợp",
        "B": "Hô hấp",
        "C": "Cảm ứng",
        "D": "Sinh sản"
      },
      "answer": "C",
      "explanation": "Phản ứng nhanh với kích thích cơ học."
    },
    "related": []
  },
  {
    "id": "khtn_7_sinh_hoc_sinh_truong",
    "subject": "khtn",
    "grade": 7,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Sinh trưởng",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Sinh trưởng.",
      "Vận dụng chính xác Sinh trưởng để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Sinh trưởng là sự tăng lên về **kích thước và khối lượng** của cơ thể sinh vật do tăng số lượng và kích thước tế bào.",
    "formulas": [
      "Thực vật sinh trưởng nhờ mô phân sinh (đỉnh, bên, lóng)."
    ],
    "formulaExplain": "Biểu hiện qua chiều cao cây, cân nặng trẻ em, đường kính thân cây.",
    "conditions": "Phụ thuộc vào dinh dưỡng, nước, ánh sáng, nhiệt độ.",
    "example": {
      "prompt": "Chiều cao của học sinh tăng từ $1{,}4$ m lên $1{,}6$ m là dấu hiệu của:",
      "solution": "Sinh trưởng."
    },
    "method": [
      "Thấy con số đo được về kích thước/khối lượng → Sinh trưởng."
    ],
    "commonErrors": [
      "Nhầm lẫn giữa sinh trưởng (lớn lên) và phát triển (biến đổi chất lượng/chức năng)."
    ],
    "examTraps": [
      "Cây một lá mầm (tre, lúa) dài ra nhờ cả mô phân sinh đỉnh và lóng."
    ],
    "memoryTip": "Sinh trưởng = LỚN LÊN (số lượng, kích thước).",
    "selfCheck": {
      "question": "Ví dụ nào sau đây thể hiện sự sinh trưởng?",
      "options": {
        "A": "Cây ra hoa",
        "B": "Gà đẻ trứng",
        "C": "Thân cây to dần ra",
        "D": "Nòng nọc thành ếch"
      },
      "answer": "C",
      "explanation": "Tăng kích thước đường kính thân cây."
    },
    "related": []
  },
  {
    "id": "khtn_7_sinh_hoc_phat_trien",
    "subject": "khtn",
    "grade": 7,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Phát triển",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Phát triển.",
      "Vận dụng chính xác Phát triển để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Phát triển là toàn bộ những biến đổi diễn ra trong chu kì sống của sinh vật, bao gồm sinh trưởng, phân hóa tế bào và phát sinh hình thái cơ quan.",
    "formulas": [
      "Sinh trưởng + Phân hóa + Hình thái mới = Phát triển."
    ],
    "formulaExplain": "Ví dụ: cây ra hoa kết quả, sâu bướm biến thái thành bướm.",
    "conditions": "Bao hàm cả sự trưởng thành về chức năng sinh sản.",
    "example": {
      "prompt": "Hạt đậu nảy mầm thành cây rồi ra hoa, tạo quả là quá trình:",
      "solution": "Phát triển."
    },
    "method": [
      "Xuất hiện cơ quan/giai đoạn mới (hoa, quả, cánh bướm, dậy thì) → Phát triển."
    ],
    "commonErrors": [
      "Đánh đồng sinh trưởng và phát triển là một."
    ],
    "examTraps": [
      "Phát triển bao gồm sinh trưởng bên trong nó."
    ],
    "memoryTip": "Phát triển = Lớn lên + Xuất hiện cái mới.",
    "selfCheck": {
      "question": "Sự biến đổi từ nòng nọc thành ếch trưởng thành là:",
      "options": {
        "A": "Chỉ sinh trưởng",
        "B": "Phát triển",
        "C": "Cảm ứng",
        "D": "Hô hấp"
      },
      "answer": "B",
      "explanation": "Thay đổi cả hình thái và cơ quan sống."
    },
    "related": []
  },
  {
    "id": "khtn_7_sinh_hoc_sinh_san_vo_tinh",
    "subject": "khtn",
    "grade": 7,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Sinh sản vô tính",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Sinh sản vô tính.",
      "Vận dụng chính xác Sinh sản vô tính để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Sinh sản vô tính là hình thức tạo ra cơ thể mới từ **một** cơ thể mẹ, **không** có sự kết hợp giữa giao tử đực và giao tử cái.",
    "formulas": [
      "Thực vật: sinh sản sinh dưỡng (giâm, chiết, ghép, nuôi cấy mô). Động vật: phân đôi, nảy chồi, phân mảnh."
    ],
    "formulaExplain": "Con sinh ra giống hệt nhau và giống hệt cơ thể mẹ.",
    "conditions": "Nhân giống nhanh và giữ nguyên đặc tính tốt của giống gốc.",
    "example": {
      "prompt": "Giâm cành khoai lang hay ghép cành xoài là ứng dụng của:",
      "solution": "Sinh sản vô tính."
    },
    "method": [
      "Không thấy hoa, hạt, trứng, tinh trùng → Sinh sản vô tính."
    ],
    "commonErrors": [
      "Nhầm sinh sản bằng củ/thân rễ (khoai tây, gừng) là hữu tính."
    ],
    "examTraps": [
      "Điểm yếu là con kém đa dạng di truyền, dễ bị dịch bệnh đồng loạt."
    ],
    "memoryTip": "1 mẹ, không giao tử, con giống hệt → Vô tính.",
    "selfCheck": {
      "question": "Phương pháp nào là ứng dụng của sinh sản vô tính ở thực vật?",
      "options": {
        "A": "Gieo hạt",
        "B": "Thụ phấn nhân tạo",
        "C": "Chiết cành",
        "D": "Lai tạo hạt"
      },
      "answer": "C",
      "explanation": "Chiết cành tạo cây mới từ bộ phận sinh dưỡng."
    },
    "related": []
  },
  {
    "id": "khtn_7_sinh_hoc_sinh_san_huu_tinh",
    "subject": "khtn",
    "grade": 7,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Sinh sản hữu tính",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Sinh sản hữu tính.",
      "Vận dụng chính xác Sinh sản hữu tính để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Sinh sản hữu tính là hình thức có sự kết hợp (thụ tinh) giữa giao tử đực và giao tử cái tạo thành hợp tử, phát triển thành cơ thể mới.",
    "formulas": [
      "Thụ phấn $\\to$ Thụ tinh $\\to$ Hợp tử $\\to$ Hạt/Quả (thực vật có hoa)."
    ],
    "formulaExplain": "Tạo ra thế hệ con đa dạng về đặc điểm di truyền, thích nghi tốt hơn với môi trường biến đổi.",
    "conditions": "Cần cả yếu tố đực và cái.",
    "example": {
      "prompt": "Vì sao trồng cây bằng hạt thường cho năng suất và kiểu hình đa dạng?",
      "solution": "Vì hạt hình thành từ sinh sản hữu tính có sự tổ hợp gen từ bố và mẹ."
    },
    "method": [
      "Thấy hoa, quả, hạt, trứng, tinh trùng, thụ tinh → Hữu tính."
    ],
    "commonErrors": [
      "Nhầm lẫn thụ phấn (chuyển hạt phấn tới đầu nhụy) với thụ tinh (kết hợp giao tử)."
    ],
    "examTraps": [
      "Sinh sản hữu tính giúp quần thể tăng khả năng thích nghi với môi trường."
    ],
    "memoryTip": "Có giao tử đực + cái, có thụ tinh → Hữu tính.",
    "selfCheck": {
      "question": "Ưu điểm lớn nhất của sinh sản hữu tính là:",
      "options": {
        "A": "Tạo ra cá thể giống hệt mẹ",
        "B": "Tăng tính đa dạng di truyền",
        "C": "Không cần thụ tinh",
        "D": "Luôn nhanh hơn vô tính"
      },
      "answer": "B",
      "explanation": "Kết hợp vật chất di truyền từ 2 nguồn bố mẹ tạo biến dị."
    },
    "related": []
  },
  {
    "id": "khtn_8_sinh_hoc_sinh_hoc_co_the_nguoi",
    "subject": "khtn",
    "grade": 8,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Sinh học cơ thể người",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Sinh học cơ thể người.",
      "Vận dụng đúng quy tắc/công thức của Sinh học cơ thể người vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Cơ thể người là một khối thống nhất gồm các cấp độ tổ chức: **tế bào → mô → cơ quan → hệ cơ quan → cơ thể**.",
    "formulas": [
      "Các hệ cơ quan phối hợp chặt chẽ thông qua điều hòa của **hệ thần kinh** và **hệ nội tiết**."
    ],
    "formulaExplain": "Đảm bảo cơ thể thích nghi linh hoạt với sự thay đổi của môi trường.",
    "conditions": "Thiếu cân bằng một hệ cơ quan sẽ ảnh hưởng đến toàn cơ thể.",
    "example": {
      "prompt": "Khi chạy nhanh, tim đập nhanh và thở gấp hơn là nhờ sự phối hợp giữa những hệ nào?",
      "solution": "Hệ vận động, hệ tuần hoàn, hệ hô hấp dưới sự điều khiển của hệ thần kinh."
    },
    "method": [
      "Nhớ đúng thứ tự cấp độ tổ chức từ nhỏ đến lớn."
    ],
    "commonErrors": [
      "Xếp nhầm cơ quan nhỏ hơn mô."
    ],
    "examTraps": [
      "Hệ thần kinh điều khiển nhanh, hệ nội tiết (hormone) điều hòa chậm và kéo dài hơn."
    ],
    "memoryTip": "Tế bào → Mô → Cơ quan → Hệ cơ quan → Cơ thể.",
    "selfCheck": {
      "question": "Đơn vị cấu tạo và chức năng cơ bản nhất của cơ thể người là:",
      "options": {
        "A": "Mô",
        "B": "Cơ quan",
        "C": "Tế bào",
        "D": "Hệ cơ quan"
      },
      "answer": "C",
      "explanation": "Mọi cơ quan đều được xây dựng từ đơn vị cơ bản là tế bào."
    },
    "related": []
  },
  {
    "id": "khtn_8_sinh_hoc_cac_he_co_quan",
    "subject": "khtn",
    "grade": 8,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Các hệ cơ quan",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Các hệ cơ quan.",
      "Vận dụng đúng quy tắc/công thức của Các hệ cơ quan vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Cơ thể người có các hệ cơ quan chính: **vận động, tiêu hóa, tuần hoàn, hô hấp, bài tiết, thần kinh, nội tiết, sinh dục**.",
    "formulas": [
      "Tiêu hóa (lấy dinh dưỡng) — Hô hấp (trao đổi khí $\\text{O}_2/\\text{CO}_2$) — Tuần hoàn (vận chuyển máu) — Bài tiết (lọc thải qua thận)."
    ],
    "formulaExplain": "Mỗi hệ cơ quan thực hiện một chức năng chuyên biệt nhưng luôn hỗ trợ lẫn nhau.",
    "conditions": "Chăm sóc bằng dinh dưỡng cân đối, vận động đều đặn và ngủ đủ giấc.",
    "example": {
      "prompt": "Cơ quan chính thực hiện trao đổi khí ở người là:",
      "solution": "**Phổi** (các phế nang)."
    },
    "method": [
      "Gắn mỗi hệ với 1 cơ quan đại diện: Tim/mạch máu (tuần hoàn), Phổi (hô hấp), Dạ dày/ruột (tiêu hóa), Thận (bài tiết)."
    ],
    "commonErrors": [
      "Nhầm thận thuộc hệ tiêu hóa (đúng là **hệ bài tiết**)."
    ],
    "examTraps": [
      "Nhóm máu O có thể cho (chuyên cho), nhóm AB có thể nhận (chuyên nhận) trong nguyên tắc truyền máu cơ bản."
    ],
    "memoryTip": "Mỗi hệ gắn 1 'sếp lớn': **Tim – Phổi – Dạ dày – Thận – Não**.",
    "selfCheck": {
      "question": "Cơ quan chính của hệ bài tiết nước tiểu là:",
      "options": {
        "A": "Gan",
        "B": "Thận",
        "C": "Phổi",
        "D": "Tim"
      },
      "answer": "B",
      "explanation": "Thận lọc máu tạo nước tiểu để thải chất độc khỏi cơ thể."
    },
    "related": []
  },
  {
    "id": "khtn_8_sinh_hoc_sinh_thai_hoc",
    "subject": "khtn",
    "grade": 8,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Sinh thái học",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Sinh thái học.",
      "Vận dụng đúng quy tắc/công thức của Sinh thái học vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Sinh thái học nghiên cứu mối quan hệ qua lại giữa **sinh vật với sinh vật** và giữa **sinh vật với môi trường sống** (nhân tố vô sinh và hữu sinh).",
    "formulas": [
      "Nhân tố **vô sinh**: ánh sáng, nhiệt độ, nước, đất, gió — Nhân tố **hữu sinh**: động vật, thực vật, vi sinh vật, con người."
    ],
    "formulaExplain": "Sinh vật chỉ tồn tại ổn định trong **giới hạn sinh thái** thích hợp.",
    "conditions": "Quá ngưỡng chịu đựng (nóng quá/lạnh quá), sinh vật sẽ chết.",
    "example": {
      "prompt": "Ánh sáng và nhiệt độ là nhóm nhân tố sinh thái nào?",
      "solution": "Nhân tố **vô sinh**."
    },
    "method": [
      "Có sự sống → hữu sinh; không có sự sống → vô sinh."
    ],
    "commonErrors": [
      "Xếp nhầm nước/không khí vào nhân tố hữu sinh."
    ],
    "examTraps": [
      "Con người là nhân tố sinh thái đặc biệt tác động cực mạnh đến tự nhiên."
    ],
    "memoryTip": "Không sống = **Vô sinh**; Có sống = **Hữu sinh**.",
    "selfCheck": {
      "question": "Nhân tố nào sau đây là nhân tố **hữu sinh**?",
      "options": {
        "A": "Nhiệt độ",
        "B": "Độ ẩm",
        "C": "Ánh sáng",
        "D": "Vi sinh vật"
      },
      "answer": "D",
      "explanation": "Vi sinh vật là sinh vật sống nên thuộc nhóm nhân tố hữu sinh."
    },
    "related": []
  },
  {
    "id": "khtn_8_sinh_hoc_quan_the",
    "subject": "khtn",
    "grade": 8,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Quần thể",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Quần thể.",
      "Vận dụng đúng quy tắc/công thức của Quần thể vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Quần thể sinh vật là tập hợp những cá thể **cùng loài**, cùng sinh sống trong một khoảng không gian xác định, ở một thời điểm nhất định và có khả năng **sinh sản** tạo thế hệ mới.",
    "formulas": [
      "3 điều kiện bắt buộc: **Cùng loài** + **Cùng nơi ở/thời điểm** + **Có khả năng sinh sản**."
    ],
    "formulaExplain": "Ví dụ: đàn cá chép trong một ao; rừng thông trên một ngọn đồi.",
    "conditions": "Các cá thể phải có khả năng giao phối/sinh sản tự nhiên với nhau.",
    "example": {
      "prompt": "Một bể cá cảnh gồm cá vàng, cá bảy màu và rong đuôi chó có phải là quần thể không?",
      "solution": "**Không**, vì gồm nhiều loài khác nhau."
    },
    "method": [
      "Kiểm tra đủ 3 điều kiện (cùng loài → cùng không gian/thời gian → sinh sản)."
    ],
    "commonErrors": [
      "Cho rằng 'đàn cá' hay 'tập hợp các loài cây trong rừng' là quần thể (sai vì nhiều loài!)."
    ],
    "examTraps": [
      "Rổ cam ngoài chợ hay đàn gà nhốt chung lồng đều **không** phải quần thể sinh thái tự nhiên."
    ],
    "memoryTip": "Quần thể = **1 LOÀI duy nhất** + cùng chỗ + sinh sản được.",
    "selfCheck": {
      "question": "Tập hợp nào sau đây là một **quần thể sinh vật**?",
      "options": {
        "A": "Các con vật trong sở thú",
        "B": "Rừng cây thông trên một quả đồi",
        "C": "Các loài cá trong ao",
        "D": "Chợ hoa Tết"
      },
      "answer": "B",
      "explanation": "Gồm các cá thể cùng loài thông, sống chung khu vực và sinh sản được."
    },
    "related": []
  },
  {
    "id": "khtn_8_sinh_hoc_quan_xa",
    "subject": "khtn",
    "grade": 8,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Quần xã",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Quần xã.",
      "Vận dụng đúng quy tắc/công thức của Quần xã vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Quần xã sinh vật là tập hợp nhiều **quần thể sinh vật thuộc các loài khác nhau**, cùng sống trong một không gian và có mối quan hệ gắn bó với nhau.",
    "formulas": [
      "Đặc trưng: độ đa dạng loài (số lượng loài) và loài ưu thế."
    ],
    "formulaExplain": "Ví dụ: quần xã rừng nhiệt đới, quần xã đồng ruộng, quần xã ao hồ.",
    "conditions": "Gồm **nhiều loài khác nhau** sống tương tác lâu dài.",
    "example": {
      "prompt": "Trong một ao cá có cá chép, tôm, ốc, rong xanh và vi khuẩn — đó là cấp độ tổ chức nào?",
      "solution": "Là một **quần xã sinh vật**."
    },
    "method": [
      "Phân biệt: 1 loài = **Quần thể**; nhiều loài tương tác = **Quần xã**."
    ],
    "commonErrors": [
      "Nhầm lẫn giữa quần xã và hệ sinh thái (hệ sinh thái còn cộng thêm **môi trường vô sinh**)."
    ],
    "examTraps": [
      "Các loài trong quần xã có quan hệ hỗ trợ (cộng sinh, hội sinh) hoặc đối kháng (cạnh tranh, kí sinh, vật ăn thịt)."
    ],
    "memoryTip": "Quần xã = **Nhiều loài** sống chung với nhau.",
    "selfCheck": {
      "question": "Điểm khác biệt chính giữa quần xã và quần thể là:",
      "options": {
        "A": "Quần xã chỉ có 1 loài",
        "B": "Quần xã gồm nhiều quần thể thuộc nhiều loài khác nhau",
        "C": "Quần xã không có sinh vật",
        "D": "Quần thể luôn lớn hơn quần xã"
      },
      "answer": "B",
      "explanation": "Quần xã tập hợp nhiều loài sinh vật cùng tương tác trong một khu vực."
    },
    "related": []
  },
  {
    "id": "khtn_8_sinh_hoc_he_sinh_thai",
    "subject": "khtn",
    "grade": 8,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Hệ sinh thái",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Hệ sinh thái.",
      "Vận dụng đúng quy tắc/công thức của Hệ sinh thái vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Hệ sinh thái là một hệ thống hoàn chỉnh gồm **quần xã sinh vật** và **môi trường sống (nhân tố vô sinh)** gắn bó, trao đổi vật chất và năng lượng với nhau.",
    "formulas": [
      "Hệ sinh thái = Quần xã sinh vật + Sinh cảnh (môi trường vô sinh)",
      "Chuỗi thức ăn: **Sinh vật sản xuất** (cây xanh) → **Sinh vật tiêu thụ** → **Sinh vật phân giải** (vi khuẩn, nấm)"
    ],
    "formulaExplain": "Mũi tên trong chuỗi thức ăn chỉ chiều **truyền năng lượng** (từ bị ăn → kẻ ăn).",
    "conditions": "Mỗi chuỗi thức ăn tự nhiên luôn bắt đầu bằng sinh vật sản xuất (cây xanh/tảo).",
    "example": {
      "prompt": "Viết 1 chuỗi thức ăn đơn giản trong đồng ruộng.",
      "solution": "Cây lúa → Sâu ăn lá → Ếch → Rắn → Đại bàng."
    },
    "method": [
      "Đọc mũi tên theo nghĩa 'là thức ăn của'."
    ],
    "commonErrors": [
      "Đánh ngược chiều mũi tên trong chuỗi thức ăn."
    ],
    "examTraps": [
      "Vi khuẩn/nấm giúp phân giải xác chết trả lại chất khoáng cho đất."
    ],
    "memoryTip": "Hệ sinh thái = **Quần xã + Môi trường vô sinh**.",
    "selfCheck": {
      "question": "Mắt xích đầu tiên của hầu hết chuỗi thức ăn trên cạn là:",
      "options": {
        "A": "Động vật ăn thịt",
        "B": "Thực vật (sinh vật sản xuất)",
        "C": "Nấm hoại sinh",
        "D": "Con người"
      },
      "answer": "B",
      "explanation": "Thực vật quang hợp tổng hợp chất hữu cơ nuôi sống các mắt xích sau."
    },
    "related": []
  },
  {
    "id": "khtn_8_sinh_hoc_bao_ve_moi_truong",
    "subject": "khtn",
    "grade": 8,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Bảo vệ môi trường",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Bảo vệ môi trường.",
      "Vận dụng đúng quy tắc/công thức của Bảo vệ môi trường vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Bảo vệ môi trường là các hành động giữ gìn cân bằng sinh thái, giảm ô nhiễm (không khí, nước, đất, rác thải nhựa) và bảo tồn đa dạng sinh học.",
    "formulas": [
      "Nguyên tắc 3R: **Reduce** (Giảm thiểu) — **Reuse** (Tái sử dụng) — **Recycle** (Tái chế)."
    ],
    "formulaExplain": "Mỗi hành động nhỏ của học sinh (phân loại rác, tiết kiệm điện/nước, trồng cây xanh) đều góp phần bảo vệ Trái Đất.",
    "conditions": "Phát triển bền vững = đáp ứng nhu cầu hiện tại nhưng không hủy hoại tài nguyên của tương lai.",
    "example": {
      "prompt": "Nêu 2 hành động thiết thực học sinh lớp 9 làm được mỗi ngày để giảm ô nhiễm nhựa.",
      "solution": "Mang bình nước cá nhân thay chai nhựa dùng 1 lần và phân loại rác tại lớp học."
    },
    "method": [
      "Gắn giải pháp với thực tiễn 3R."
    ],
    "commonErrors": [
      "Chỉ nêu khẩu hiệu chung chung thiếu hành động cụ thể."
    ],
    "examTraps": [
      "Đốt rác thải nhựa thải khí độc rất nguy hiểm — ưu tiên phân loại & tái chế."
    ],
    "memoryTip": "**3R**: Giảm thiểu — Tái sử dụng — Tái chế.",
    "selfCheck": {
      "question": "Biện pháp nào sau đây góp phần bảo vệ môi trường bền vững?",
      "options": {
        "A": "Đốt rác nhựa ngoài trời",
        "B": "Xả nước thải trực tiếp ra sông",
        "C": "Phân loại rác, tiết kiệm điện và trồng thêm cây xanh",
        "D": "Chặt phá rừng đầu nguồn"
      },
      "answer": "C",
      "explanation": "Phân loại rác, tiết kiệm năng lượng và trồng cây giúp giảm ô nhiễm và giữ cân bằng sinh thái."
    },
    "related": []
  },
  {
    "id": "khtn_9_sinh_hoc_di_truyen_mendel",
    "subject": "khtn",
    "grade": 9,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Di truyền Mendel",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Di truyền Mendel.",
      "Vận dụng đúng quy tắc/công thức của Di truyền Mendel vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Gregor Mendel là người đặt nền móng cho Di truyền học hiện đại nhờ phương pháp **lai và phân tích các thế hệ lai** trên cây đậu Hà Lan.",
    "formulas": [
      "Kí hiệu: $P$ (bố mẹ thuần chủng) → $F_1$ (đời con 1) → $F_2$ (đời con 2)",
      "Cặp tính trạng tương phản: vd hạt vàng / hạt xanh, thân cao / thân thấp"
    ],
    "formulaExplain": "Đậu Hà Lan tự thụ phấn nghiêm ngặt, thời gian sinh trưởng ngắn, dễ quan sát nhiều cặp tính trạng tương phản rõ rệt.",
    "conditions": "Tính trạng biểu hiện ngay ở $F_1$ gọi là **tính trạng trội**; tính trạng bị ẩn ở $F_1$ là **tính trạng lặn**.",
    "example": {
      "prompt": "Lai đậu thuần chủng thân cao (AA) với thân thấp (aa), đời $F_1$ thu được kiểu gene và kiểu hình gì?",
      "solution": "Kiểu gene $F_1$: $100\\%$ Aa. Kiểu hình $F_1$: $100\\%$ thân cao."
    },
    "method": [
      "Bước 1: Quy ước gene (trội viết hoa $A$, lặn viết thường $a$). Bước 2: Viết giao tử $G$. Bước 3: Tổ hợp đời con."
    ],
    "commonErrors": [
      "Quên kiểm tra giao tử lặn ở cá thể dị hợp $Aa$ (cho $1/2\\text{ A} : 1/2\\text{ a}$)."
    ],
    "examTraps": [
      "Lai phân tích (lai với cá thể đồng hợp lặn $aa$) dùng để xác định cá thể trội là thuần chủng ($AA$) hay không thuần chủng ($Aa$)."
    ],
    "memoryTip": "Mendel = **Đậu Hà Lan** + **Thuần chủng → Lai → Đếm tỉ lệ**.",
    "selfCheck": {
      "question": "Đối tượng thí nghiệm chính giúp Mendel phát hiện các quy luật di truyền là:",
      "options": {
        "A": "Ruồi giấm",
        "B": "Cây đậu Hà Lan",
        "C": "Chuột bạch",
        "D": "Cây lúa"
      },
      "answer": "B",
      "explanation": "Mendel tiến hành các phép lai trên cây đậu Hà Lan."
    },
    "related": []
  },
  {
    "id": "khtn_9_sinh_hoc_quy_luat_phan_li",
    "subject": "khtn",
    "grade": 9,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Quy luật phân li",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Quy luật phân li.",
      "Vận dụng đúng quy tắc/công thức của Quy luật phân li vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Trong quá trình phát sinh giao tử, mỗi nhân tố di truyền (allele) trong cặp phân li về một giao tử và giữ nguyên bản chất như ở cơ thể thuần chủng $P$.",
    "formulas": [
      "$P$: $AA \\times aa \\to F_1: 100\\%\\text{ Aa}$",
      "$F_1 \\times F_1$: $Aa \\times Aa \\to F_2$: kiểu gene **$1\\text{ AA} : 2\\text{ Aa} : 1\\text{ aa}$** | kiểu hình **$3\\text{ trội} : 1\\text{ lặn}$**"
    ],
    "formulaExplain": "Dấu hiệu nhận biết phép lai một cặp tính trạng tuân theo quy luật phân li: $F_2$ xấp xỉ $3 : 1$.",
    "conditions": "Trội hoàn toàn và số lượng cá thể đời con đủ lớn.",
    "example": {
      "prompt": "Cho lai $Aa \\times Aa$, xác suất sinh ra cá thể mang kiểu hình lặn ($aa$) là bao nhiêu?",
      "solution": "Tỉ lệ kiểu gene $1AA : 2Aa : 1aa$ → xác suất $aa = \\frac{1}{4} = 25\\%$."
    },
    "method": [
      "Nhớ thuộc 2 tỉ lệ vàng: $Aa \\times Aa \\to 3:1$; $Aa \\times aa \\to 1:1$."
    ],
    "commonErrors": [
      "Nhầm tỉ lệ kiểu gene ($1:2:1$) với tỉ lệ kiểu hình ($3:1$)."
    ],
    "examTraps": [
      "Nếu đời con thu được $100\\%$ trội thì ít nhất một bên bố hoặc mẹ phải là $AA$."
    ],
    "memoryTip": "Lai 1 cặp dị hợp: KG **$1:2:1$** — KH **$3:1$**.",
    "selfCheck": {
      "question": "Phép lai $Aa \\times Aa$ (trội hoàn toàn) cho tỉ lệ kiểu hình ở đời con là:",
      "options": {
        "A": "1 : 1",
        "B": "1 : 2 : 1",
        "C": "3 : 1",
        "D": "9 : 3 : 3 : 1"
      },
      "answer": "C",
      "explanation": "Trong 4 tổ hợp có 3 kiểu hình trội ($1AA, 2Aa$) và 1 lặn ($1aa$) → $3 : 1$."
    },
    "related": []
  },
  {
    "id": "khtn_9_sinh_hoc_quy_luat_phan_li_doc_lap",
    "subject": "khtn",
    "grade": 9,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Quy luật phân li độc lập",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Quy luật phân li độc lập.",
      "Vận dụng đúng quy tắc/công thức của Quy luật phân li độc lập vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Các cặp nhân tố di truyền (cặp allele) quy định các tính trạng khác nhau nằm trên các cặp NST tương đồng khác nhau sẽ **phân li độc lập** trong quá trình phát sinh giao tử.",
    "formulas": [
      "$F_1$: $AaBb \\times AaBb \\to F_2$: tỉ lệ kiểu hình **$9 : 3 : 3 : 1$**",
      "Quy tắc nhân xác suất: $P(A, B) = P(A) \\cdot P(B)$"
    ],
    "formulaExplain": "Ý nghĩa quan trọng: tạo ra **biến dị tổ hợp** vô cùng phong phú ở sinh vật sinh sản hữu tính.",
    "conditions": "Các cặp gene phải nằm trên các cặp nhiễm sắc thể khác nhau.",
    "example": {
      "prompt": "Cơ thể có kiểu gene $AaBb$ (phân li độc lập) tạo được tối đa bao nhiêu loại giao tử?",
      "solution": "Số loại giao tử = $2^n = 2^2 = 4$ loại ($AB, Ab, aB, ab$)."
    },
    "method": [
      "Tách riêng từng cặp ($Aa \\times Aa$, $Bb \\times Bb$) rồi nhân xác suất lại với nhau."
    ],
    "commonErrors": [
      "Viết thiếu giao tử hoặc vẽ bảng 16 ô sai hàng."
    ],
    "examTraps": [
      "Số loại giao tử của kiểu gene có $n$ cặp dị hợp là **$2^n$**."
    ],
    "memoryTip": "Tách từng cặp tính trạng riêng → nhân tỉ lệ lại là xong!",
    "selfCheck": {
      "question": "Tỉ lệ kiểu hình ở $F_2$ khi lai hai cặp tính trạng dị hợp phân li độc lập ($AaBb \\times AaBb$) là:",
      "options": {
        "A": "3 : 1",
        "B": "1 : 1 : 1 : 1",
        "C": "9 : 3 : 3 : 1",
        "D": "1 : 2 : 1"
      },
      "answer": "C",
      "explanation": "$(3:1) \\times (3:1) = 9 : 3 : 3 : 1$."
    },
    "related": []
  },
  {
    "id": "khtn_9_sinh_hoc_dna",
    "subject": "khtn",
    "grade": 9,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "DNA",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về DNA.",
      "Vận dụng đúng quy tắc/công thức của DNA vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "DNA (deoxyribonucleic acid) là đại phân tử sinh học cấu tạo theo nguyên tắc đa phân, gồm 4 loại đơn phân nucleotide: **A, T, G, C**. Có cấu trúc **xoắn kép 2 mạch**.",
    "formulas": [
      "Nguyên tắc bổ sung (NTBS): $A = T; \\quad G = C$",
      "Tổng số nucleotide: $N = 2A + 2G$",
      "Chiều dài DNA: $L = \\frac{N}{2} \\cdot 3{,}4\\text{ \\AA}$"
    ],
    "formulaExplain": "Mỗi chu kì xoắn dài $34\\text{ \\AA}$, gồm $10$ cặp nucleotide ($20$ nucleotide).",
    "conditions": "Chức năng chính: **lưu giữ, bảo quản và truyền đạt thông tin di truyền**.",
    "example": {
      "prompt": "Một đoạn DNA có $N = 2000$ nucleotide, trong đó $A = 400$. Tính số nucleotide loại $G$.",
      "solution": "Theo NTBS: $A + G = \\frac{N}{2} = 1000 \\Rightarrow G = 1000 - 400 = 600$ nucleotide."
    },
    "method": [
      "Luôn nhớ $A + G = 50\\% N = N/2$ và $A = T, G = C$."
    ],
    "commonErrors": [
      "Quên chia đôi $N$ khi tính chiều dài $L = \\frac{N}{2} \\cdot 3{,}4$."
    ],
    "examTraps": [
      "DNA chứa đơn phân **T** (thymine), còn RNA chứa **U** (uracil)."
    ],
    "memoryTip": "DNA 2 mạch xoắn kép: **A liên kết T, G liên kết C**.",
    "selfCheck": {
      "question": "Bốn loại đơn phân nucleotide cấu tạo nên DNA là:",
      "options": {
        "A": "A, U, G, C",
        "B": "A, T, G, C",
        "C": "A, T, U, G",
        "D": "Amino acid"
      },
      "answer": "B",
      "explanation": "Đơn phân của DNA gồm A, T, G và C (không có U)."
    },
    "related": []
  },
  {
    "id": "khtn_9_sinh_hoc_rna",
    "subject": "khtn",
    "grade": 9,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "RNA",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về RNA.",
      "Vận dụng đúng quy tắc/công thức của RNA vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "RNA (ribonucleic acid) là đại phân tử cấu trúc **1 mạch đơn**, gồm 4 loại đơn phân nucleotide: **A, U, G, C**.",
    "formulas": [
      "3 loại RNA chính: **mRNA** (truyền tin), **tRNA** (vận chuyển amino acid), **rRNA** (cấu tạo ribosome)"
    ],
    "formulaExplain": "mRNA đóng vai trò khuôn trực tiếp trong quá trình tổng hợp protein (dịch mã).",
    "conditions": "RNA không có nucleotide loại **T** (thay bằng **U**).",
    "example": {
      "prompt": "So sánh nhanh cấu trúc DNA và RNA về số mạch và 1 loại đơn phân khác biệt.",
      "solution": "DNA có 2 mạch xoắn kép và chứa T; RNA chỉ có 1 mạch đơn và chứa U."
    },
    "method": [
      "Nhớ tên 3 chữ cái đầu: **m** (messenger = thông tin), **t** (transfer = vận chuyển), **r** (ribosome)."
    ],
    "commonErrors": [
      "Ghi có nucleotide T trong mạch RNA."
    ],
    "examTraps": [
      "Số nucleotide của mRNA bằng đúng **một nửa** tổng số nucleotide của gene tạo ra nó ($rN = N/2$)."
    ],
    "memoryTip": "RNA: **1 mạch** — **A, U, G, C** (không có T).",
    "selfCheck": {
      "question": "Loại RNA nào làm khuôn trực tiếp cho quá trình tổng hợp chuỗi polypeptide (protein)?",
      "options": {
        "A": "mRNA",
        "B": "tRNA",
        "C": "rRNA",
        "D": "DNA"
      },
      "answer": "A",
      "explanation": "mRNA (RNA thông tin) mang mã di truyền làm khuôn trực tiếp cho dịch mã."
    },
    "related": []
  },
  {
    "id": "khtn_9_sinh_hoc_gene",
    "subject": "khtn",
    "grade": 9,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Gene",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Gene.",
      "Vận dụng đúng quy tắc/công thức của Gene vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Gene là một **đoạn của phân tử DNA** mang thông tin di truyền mã hóa cho một sản phẩm xác định (chuỗi polypeptide hoặc phân tử RNA).",
    "formulas": [
      "Sơ đồ mối quan hệ di truyền: $$\\text{Gene (DNA)} \\xrightarrow{\\text{phiên mã}} \\text{mRNA} \\xrightarrow{\\text{dịch mã}} \\text{Protein} \\to \\text{Tính trạng}$$"
    ],
    "formulaExplain": "Trình tự các nucleotide trên gene quy định trình tự amino acid trong protein, từ đó biểu hiện thành tính trạng.",
    "conditions": "Mỗi gene có vị trí xác định trên nhiễm sắc thể.",
    "example": {
      "prompt": "Vì sao thay đổi một nucleotide trong gene có thể làm thay đổi tính trạng của cơ thể?",
      "solution": "Vì trình tự nucleotide thay đổi có thể làm đổi trình tự mRNA → đổi amino acid trong protein → thay đổi tính trạng."
    },
    "method": [
      "Nắm vững trục trung tâm: Gene → mRNA → Protein → Tính trạng."
    ],
    "commonErrors": [
      "Đánh đồng gene với cả phân tử DNA (gene chỉ là **một đoạn** của DNA)."
    ],
    "examTraps": [
      "Một phân tử DNA mang rất nhiều gene khác nhau."
    ],
    "memoryTip": "Gene → mRNA → Protein → Tính trạng.",
    "selfCheck": {
      "question": "Về bản chất hóa học, gene là:",
      "options": {
        "A": "Một phân tử protein",
        "B": "Một đoạn của phân tử DNA",
        "C": "Một tế bào sinh dục",
        "D": "Một loại đường đơn"
      },
      "answer": "B",
      "explanation": "Gene là một đoạn của phân tử DNA chứa thông tin quy định một sản phẩm xác định."
    },
    "related": []
  },
  {
    "id": "khtn_9_sinh_hoc_nhan_doi_dna",
    "subject": "khtn",
    "grade": 9,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Nhân đôi DNA",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Nhân đôi DNA.",
      "Vận dụng đúng quy tắc/công thức của Nhân đôi DNA vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Nhân đôi DNA là quá trình từ **1 phân tử DNA mẹ** tạo ra **2 phân tử DNA con** giống hệt nhau và giống DNA mẹ (xảy ra ở kì trung gian trước khi tế bào phân chia).",
    "formulas": [
      "Nguyên tắc: **Bổ sung** ($A-T, G-C$) và **Bán bảo toàn** (giữ lại 1 mạch cũ, tổng hợp 1 mạch mới)",
      "Từ 1 DNA nhân đôi $k$ lần tạo ra: $2^k$ phân tử DNA con"
    ],
    "formulaExplain": "Đảm bảo thông tin di truyền được truyền đạt ổn định qua các thế hệ tế bào.",
    "conditions": "Cần mạch khuôn DNA mẹ, 4 loại nucleotide tự do và enzyme tổng hợp.",
    "example": {
      "prompt": "Một đoạn DNA mạch 1 có trình tự `-A-G-T-C-`. Mạch mới bổ sung với nó có trình tự gì?",
      "solution": "Áp dụng NTBS ($A-T, G-C$): **`-T-C-A-G-`**."
    },
    "method": [
      "Ghép từng cặp: A ↔ T; G ↔ C."
    ],
    "commonErrors": [
      "Lắp nhầm U khi viết mạch DNA mới (chỉ dùng U khi phiên mã tạo RNA)."
    ],
    "examTraps": [
      "Trong 2 DNA con mới tạo thành, mỗi phân tử đều gồm 1 mạch cũ và 1 mạch mới."
    ],
    "memoryTip": "Nhân đôi DNA: **1 cũ + 1 mới** (bán bảo toàn) — $A$ đi với $T$, $G$ đi với $C$.",
    "selfCheck": {
      "question": "Mỗi phân tử DNA con tạo ra sau quá trình nhân đôi gồm:",
      "options": {
        "A": "2 mạch hoàn toàn mới",
        "B": "2 mạch đều của DNA mẹ",
        "C": "1 mạch của DNA mẹ và 1 mạch mới tổng hợp",
        "D": "1 mạch DNA và 1 mạch RNA"
      },
      "answer": "C",
      "explanation": "Đó chính là ý nghĩa của nguyên tắc bán bảo toàn."
    },
    "related": []
  },
  {
    "id": "khtn_9_sinh_hoc_phien_ma",
    "subject": "khtn",
    "grade": 9,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Phiên mã",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Phiên mã.",
      "Vận dụng đúng quy tắc/công thức của Phiên mã vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Phiên mã là quá trình tổng hợp phân tử **RNA** dựa trên **mạch khuôn của gene (DNA)** trong nhân tế bào.",
    "formulas": [
      "NTBS phiên mã (DNA → RNA): $A_{\\text{gốc}} \\to U$; $T_{\\text{gốc}} \\to A$; $G_{\\text{gốc}} \\to C$; $C_{\\text{gốc}} \\to G$"
    ],
    "formulaExplain": "Chiều dài phân tử mRNA tạo thành bằng chiều dài đoạn gene mã hóa tương ứng.",
    "conditions": "Chỉ sử dụng **1 mạch** của gene làm mạch khuôn.",
    "example": {
      "prompt": "Mạch khuôn DNA có trình tự `-T-A-C-G-`. Xác định trình tự mRNA tương ứng.",
      "solution": "T→A, A→U, C→G, G→C ⇒ **`-A-U-G-C-`**."
    },
    "method": [
      "Cẩn thận đặc biệt chữ **A trên DNA** phải đổi thành **U trên mRNA**."
    ],
    "commonErrors": [
      "Viết nhầm `A → T` khi phiên mã ra RNA."
    ],
    "examTraps": [
      "Số nucleotide của mRNA = $N_{\\text{gene}} / 2$."
    ],
    "memoryTip": "Phiên mã sang RNA: nhớ **A gốc → U**!",
    "selfCheck": {
      "question": "Sản phẩm trực tiếp của quá trình phiên mã là:",
      "options": {
        "A": "DNA",
        "B": "RNA",
        "C": "Protein",
        "D": "Lipid"
      },
      "answer": "B",
      "explanation": "Phiên mã là quá trình tổng hợp phân tử RNA từ mạch khuôn DNA."
    },
    "related": []
  },
  {
    "id": "khtn_9_sinh_hoc_dich_ma",
    "subject": "khtn",
    "grade": 9,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Dịch mã",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Dịch mã.",
      "Vận dụng đúng quy tắc/công thức của Dịch mã vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Dịch mã là quá trình chuyển trình tự các nucleotide trên **mRNA** thành trình tự các **amino acid** trong chuỗi polypeptide (tổng hợp protein), diễn ra tại **ribosome**.",
    "formulas": [
      "Mỗi bộ ba mã hóa (codon) trên mRNA gồm **$3$ nucleotide** quy định $1$ amino acid",
      "NTBS giữa codon (mRNA) và anticodon (tRNA): $A-U, G-C$"
    ],
    "formulaExplain": "Mã mở đầu trên mRNA thường là **AUG**; 3 mã kết thúc là **UAA, UAG, UGA**.",
    "conditions": "Xảy ra ngoài nhân tế bào (tại tế bào chất trên ribosome).",
    "example": {
      "prompt": "Một đoạn mRNA gồm $300$ nucleotide có bao nhiêu bộ ba (codon)?",
      "solution": "Số bộ ba = $300 / 3 = 100$ bộ ba."
    },
    "method": [
      "Đổi số nucleotide mRNA sang số bộ ba bằng cách chia cho $3$."
    ],
    "commonErrors": [
      "Nhầm nơi diễn ra dịch mã là trong nhân (đúng phải là **tế bào chất / ribosome**)."
    ],
    "examTraps": [
      "Mã kết thúc không mã hóa amino acid."
    ],
    "memoryTip": "Dịch mã ở **Ribosome**: cứ **3 nucleotide = 1 mã bộ ba (codon)**.",
    "selfCheck": {
      "question": "Quá trình dịch mã (tổng hợp protein) diễn ra tại bào quan nào?",
      "options": {
        "A": "Nhân tế bào",
        "B": "Ribosome (tế bào chất)",
        "C": "Màng sinh chất",
        "D": "Không bào"
      },
      "answer": "B",
      "explanation": "Ribosome là nơi lắp ghép các amino acid theo khuôn mRNA."
    },
    "related": []
  },
  {
    "id": "khtn_9_sinh_hoc_dot_bien_gene",
    "subject": "khtn",
    "grade": 9,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Đột biến gene",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Đột biến gene.",
      "Vận dụng đúng quy tắc/công thức của Đột biến gene vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Đột biến gene là những biến đổi trong cấu trúc của gene (liên quan đến một hoặc một số cặp nucleotide), gồm 3 dạng: **mất**, **thêm** hoặc **thay thế** cặp nucleotide.",
    "formulas": [
      "3 dạng cơ bản: **Mất** 1 cặp — **Thêm** 1 cặp — **Thay thế** 1 cặp nucleotide"
    ],
    "formulaExplain": "Đột biến có thể có lợi, có hại hoặc trung tính tùy môi trường và tổ hợp gene.",
    "conditions": "Phát sinh do tác nhân vật lí (tia phóng xạ, tia UV), hóa chất độc hại hoặc rối loạn sinh lí tế bào.",
    "example": {
      "prompt": "Dạng đột biến nào thường làm thay đổi **nhiều nhất** trình tự amino acid từ điểm đột biến trở về sau?",
      "solution": "Đột biến **mất hoặc thêm** cặp nucleotide (vì làm dịch khung đọc các bộ ba)."
    },
    "method": [
      "Phân biệt ảnh hưởng: mất/thêm (dịch khung đọc → thay đổi mạnh) vs thay thế (thường chỉ đổi 1 amino acid)."
    ],
    "commonErrors": [
      "Cho rằng mọi đột biến gene đều có hại (thực tế có cả đột biến có lợi làm nguyên liệu tiến hóa)."
    ],
    "examTraps": [
      "Đột biến thay thế thường ít gây hậu quả nghiêm trọng hơn mất hoặc thêm."
    ],
    "memoryTip": "Mất / Thêm → lệch khung đọc! Thay thế → đổi cục bộ.",
    "selfCheck": {
      "question": "Dạng đột biến gene nào làm thay đổi cấu trúc gene ít nhất thường gặp?",
      "options": {
        "A": "Mất một cặp nucleotide",
        "B": "Thêm một cặp nucleotide",
        "C": "Thay thế một cặp nucleotide",
        "D": "Mất cả đoạn gene"
      },
      "answer": "C",
      "explanation": "Thay thế 1 cặp không làm dịch khung đọc nên thường chỉ ảnh hưởng tối đa 1 amino acid."
    },
    "related": []
  },
  {
    "id": "khtn_9_sinh_hoc_nhiem_sac_the",
    "subject": "khtn",
    "grade": 9,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Nhiễm sắc thể",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Nhiễm sắc thể.",
      "Vận dụng đúng quy tắc/công thức của Nhiễm sắc thể vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Nhiễm sắc thể (NST) là cấu trúc nằm trong nhân tế bào, cấu tạo từ **DNA và protein** (histone), mang thông tin di truyền.",
    "formulas": [
      "Bộ NST lưỡng bội ($2n$) ở tế bào sinh dưỡng: người có **$2n = 46$** (23 cặp)",
      "Bộ NST đơn bội ($n$) ở giao tử: người có **$n = 23$**"
    ],
    "formulaExplain": "NST quan sát rõ nhất hình dạng và kích thước ở **kì giữa** của quá trình phân bào (khi đóng xoắn cực đại).",
    "conditions": "Gồm NST thường (22 cặp ở người) và NST giới tính (1 cặp: XX ở nữ, XY ở nam).",
    "example": {
      "prompt": "Tế bào trứng hoặc tinh trùng ở người chứa bao nhiêu nhiễm sắc thể?",
      "solution": "Là giao tử đơn bội nên chứa $n = 23$ NST."
    },
    "method": [
      "Phân biệt rõ: tế bào sinh dưỡng = $2n$; giao tử = $n$."
    ],
    "commonErrors": [
      "Trả lời tinh trùng người có 46 NST (đúng phải là **23**)."
    ],
    "examTraps": [
      "Mỗi loài có một bộ NST đặc trưng về số lượng, hình dạng và cấu trúc."
    ],
    "memoryTip": "Người: **$2n = 46$** (sinh dưỡng) — **$n = 23$** (giao tử).",
    "selfCheck": {
      "question": "Hình dạng đặc trưng của nhiễm sắc thể quan sát rõ nhất ở kì nào?",
      "options": {
        "A": "Kì đầu",
        "B": "Kì giữa",
        "C": "Kì sau",
        "D": "Kì cuối"
      },
      "answer": "B",
      "explanation": "Ở kì giữa, NST co xoắn cực đại và xếp thành hàng ở mặt phẳng xích đạo nên dễ quan sát nhất."
    },
    "related": []
  },
  {
    "id": "khtn_9_sinh_hoc_nguyen_phan",
    "subject": "khtn",
    "grade": 9,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Nguyên phân",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Nguyên phân.",
      "Vận dụng đúng quy tắc/công thức của Nguyên phân vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Nguyên phân là hình thức phân chia tế bào sinh dưỡng (và tế bào sinh dục sơ khai): từ **1 tế bào mẹ ($2n$)** tạo ra **2 tế bào con ($2n$)** giống hệt nhau.",
    "formulas": [
      "Số tế bào con sau $k$ lần nguyên phân: $$2^k$$",
      "Các kì chính: Kì đầu → Kì giữa → Kì sau → Kì cuối"
    ],
    "formulaExplain": "Nguyên phân giúp cơ thể lớn lên, thay thế tế bào già/tổn thương và giữ ổn định bộ NST $2n$.",
    "conditions": "Số lượng NST **không đổi** qua các thế hệ tế bào con.",
    "example": {
      "prompt": "1 tế bào nguyên phân liên tiếp 3 lần tạo ra bao nhiêu tế bào con?",
      "solution": "Số tế bào con = $2^3 = 8$ tế bào con."
    },
    "method": [
      "Nhớ: 1 lần nguyên phân → 2 tế bào con giữ nguyên $2n$."
    ],
    "commonErrors": [
      "Nhầm công thức số tế bào con là $2k$ (đúng phải là **$2^k$**)."
    ],
    "examTraps": [
      "So với giảm phân: nguyên phân chỉ phân chia 1 lần."
    ],
    "memoryTip": "Nguyên phân = **Giữ NGUYÊN bộ $2n$** (1 mẹ → 2 con $2n$).",
    "selfCheck": {
      "question": "Từ 1 tế bào mẹ ($2n$), sau 4 lần nguyên phân liên tiếp tạo ra số tế bào con là:",
      "options": {
        "A": "4",
        "B": "8",
        "C": "16",
        "D": "32"
      },
      "answer": "C",
      "explanation": "$2^4 = 16$ tế bào con đều có bộ NST $2n$."
    },
    "related": []
  },
  {
    "id": "khtn_9_sinh_hoc_giam_phan",
    "subject": "khtn",
    "grade": 9,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Giảm phân",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Giảm phân.",
      "Vận dụng đúng quy tắc/công thức của Giảm phân vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Giảm phân là hình thức phân chia tạo giao tử: từ **1 tế bào sinh giao tử ($2n$)** qua **2 lần phân bào** tạo ra **4 tế bào con đơn bội ($n$)**.",
    "formulas": [
      "1 tế bào ($2n$) $\\xrightarrow{\\text{giảm phân}}$ **4 giao tử ($n$)** (bộ NST giảm đi một nửa)"
    ],
    "formulaExplain": "Diễn ra tại cơ quan sinh dục (tinh hoàn, buồng trứng) để tạo tinh trùng và trứng.",
    "conditions": "Ở động vật: 1 tế bào sinh tinh tạo 4 tinh trùng; 1 tế bào sinh trứng chỉ tạo 1 trứng và 3 thể cực.",
    "example": {
      "prompt": "1 tế bào sinh dục ($2n = 46$) giảm phân bình thường tạo ra các tế bào con có bộ NST là bao nhiêu?",
      "solution": "4 tế bào con, mỗi tế bào đều có $n = 23$ NST."
    },
    "method": [
      "Nhớ: **Nguyên phân** giữ $2n$ (tạo 2 con); **Giảm phân** giảm còn $n$ (tạo 4 con)."
    ],
    "commonErrors": [
      "Nghĩ rằng giảm phân chỉ phân chia 1 lần."
    ],
    "examTraps": [
      "Sự trao đổi chéo ở kì đầu I và phân li độc lập ở kì sau I tạo biến dị tổ hợp rất lớn."
    ],
    "memoryTip": "Giảm phân = **GIẢM một nửa NST** ($2n \\to n$, tạo 4 con).",
    "selfCheck": {
      "question": "Kết thúc quá trình giảm phân bình thường từ 1 tế bào mẹ ($2n$) thu được:",
      "options": {
        "A": "2 tế bào con (2n)",
        "B": "4 tế bào con (n)",
        "C": "2 tế bào con (n)",
        "D": "4 tế bào con (2n)"
      },
      "answer": "B",
      "explanation": "Giảm phân gồm 2 lần phân chia, tạo ra 4 tế bào con có bộ NST đơn bội ($n$)."
    },
    "related": []
  },
  {
    "id": "khtn_9_sinh_hoc_thu_tinh",
    "subject": "khtn",
    "grade": 9,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Thụ tinh",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Thụ tinh.",
      "Vận dụng đúng quy tắc/công thức của Thụ tinh vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Thụ tinh là sự kết hợp ngẫu nhiên giữa một **giao tử đực ($n$)** và một **giao tử cái ($n$)** tạo thành **hợp tử ($2n$)**.",
    "formulas": [
      "$\\text{Tinh trùng } (n) + \\text{Trứng } (n) \\to \\text{Hợp tử } (2n)$"
    ],
    "formulaExplain": "Giảm phân và thụ tinh phối hợp nhau giúp duy trì ổn định bộ NST $2n$ đặc trưng của loài qua các thế hệ.",
    "conditions": "Sự kết hợp ngẫu nhiên các giao tử tạo vô số **biến dị tổ hợp**.",
    "example": {
      "prompt": "Vì sao con cái sinh ra có cả đặc điểm của bố lẫn mẹ nhưng vẫn khác bố mẹ?",
      "solution": "Nhờ giảm phân tạo giao tử đa dạng và thụ tinh tổ hợp ngẫu nhiên các gene của bố và mẹ."
    },
    "method": [
      "Nắm chắc vòng tuần hoàn: $2n \\xrightarrow{\\text{giảm phân}} n \\xrightarrow{\\text{thụ tinh}} 2n$."
    ],
    "commonErrors": [
      "Quên rằng hợp tử khôi phục lại bộ $2n$ chứ không phải $4n$."
    ],
    "examTraps": [
      "Nhờ 3 cơ chế **Nguyên phân – Giảm phân – Thụ tinh** mà bộ NST loài luôn ổn định."
    ],
    "memoryTip": "Giảm phân chia đôi ($2n\\to n$), Thụ tinh cộng lại ($n+n\\to 2n$).",
    "selfCheck": {
      "question": "Hợp tử được tạo thành từ sự thụ tinh giữa tinh trùng ($n$) và trứng ($n$) có bộ NST là:",
      "options": {
        "A": "n",
        "B": "2n",
        "C": "3n",
        "D": "4n"
      },
      "answer": "B",
      "explanation": "$n + n = 2n$, khôi phục bộ nhiễm sắc thể lưỡng bội đặc trưng của loài."
    },
    "related": []
  },
  {
    "id": "khtn_9_sinh_hoc_gioi_tinh",
    "subject": "khtn",
    "grade": 9,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Giới tính",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Giới tính.",
      "Vận dụng đúng quy tắc/công thức của Giới tính vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Ở người và đa số động vật có vú, giới tính được xác định bởi cặp **nhiễm sắc thể giới tính**: nữ có cặp **XX**, nam có cặp **XY**.",
    "formulas": [
      "Trứng (mẹ): $100\\%$ giao tử mang **$X$**",
      "Tinh trùng (bố): $50\\%$ mang **$X$** : $50\\%$ mang **$Y$**",
      "Tỉ lệ sinh con trai : con gái về lí thuyết là **$1 : 1$**"
    ],
    "formulaExplain": "Giới tính của con được quyết định ngay tại thời điểm **thụ tinh** bởi loại tinh trùng (X hay Y) của bố.",
    "conditions": "Xác suất sinh con trai hay con gái ở mỗi lần sinh đều xấp xỉ $50\\%$.",
    "example": {
      "prompt": "Nếu một gia đình đã sinh 2 con gái, xác suất sinh con trai ở lần sinh thứ 3 là bao nhiêu?",
      "solution": "Vẫn là **$50\\%$** ($1/2$), vì mỗi lần thụ tinh là một biến cố độc lập."
    },
    "method": [
      "Nhớ: Mẹ $XX$ chỉ cho giao tử $X$; Bố $XY$ cho $X$ hoặc $Y$."
    ],
    "commonErrors": [
      "Nghĩ rằng sinh con trai hay gái do mẹ quyết định."
    ],
    "examTraps": [
      "Các lần sinh trước không làm thay đổi xác suất $50\\%$ ở lần sinh sau."
    ],
    "memoryTip": "Nữ **XX** — Nam **XY** — Tỉ lệ **$1:1$**.",
    "selfCheck": {
      "question": "Cặp nhiễm sắc thể giới tính ở nam giới bình thường là:",
      "options": {
        "A": "XX",
        "B": "XY",
        "C": "YY",
        "D": "XO"
      },
      "answer": "B",
      "explanation": "Người nam có cặp NST giới tính XY; người nữ là XX."
    },
    "related": []
  },
  {
    "id": "khtn_9_sinh_hoc_di_truyen_lien_ket",
    "subject": "khtn",
    "grade": 9,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Di truyền liên kết",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Di truyền liên kết.",
      "Vận dụng đúng quy tắc/công thức của Di truyền liên kết vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Di truyền liên kết là hiện tượng các gene nằm trên **cùng một nhiễm sắc thể** cùng di truyền với nhau trong quá trình phân bào (phát hiện bởi Morgan trên ruồi giấm).",
    "formulas": [
      "1 cặp NST mang liên kết hoàn toàn $\\frac{AB}{ab}$ chỉ cho **2 loại giao tử**: $\\underline{AB}$ và $\\underline{ab}$"
    ],
    "formulaExplain": "Giải thích vì sao có những nhóm tính trạng luôn đi kèm nhau và hạn chế biến dị tổ hợp.",
    "conditions": "Liên kết gene **bổ sung** cho quy luật phân li độc lập của Mendel.",
    "example": {
      "prompt": "Phép lai phân tích ruồi giấm thân xám cánh dài dị hợp liên kết hoàn toàn ($\\frac{BV}{bv} \\times \\frac{bv}{bv}$) cho tỉ lệ kiểu hình nào?",
      "solution": "Tỉ lệ **$1 : 1$** (1 thân xám cánh dài : 1 thân đen cánh cụt)."
    },
    "method": [
      "Phân biệt: phân li độc lập ($AaBb \\to 4$ giao tử, tỉ lệ $1:1:1:1$ khi lai phân tích) vs liên kết hoàn toàn ($\\to 2$ giao tử, tỉ lệ $1:1$)."
    ],
    "commonErrors": [
      "Nhầm lẫn ruồi giấm (Morgan) với đậu Hà Lan (Mendel)."
    ],
    "examTraps": [
      "Liên kết hoàn toàn làm **giảm** biến dị tổ hợp so với phân li độc lập."
    ],
    "memoryTip": "Cùng nằm trên 1 NST → **nắm tay đi chung** (liên kết).",
    "selfCheck": {
      "question": "Hiện tượng di truyền liên kết giúp giải thích điều gì?",
      "options": {
        "A": "Các gene luôn tách rời nhau hoàn toàn",
        "B": "Sự di truyền cùng nhau của các nhóm tính trạng do gene nằm cùng trên 1 NST",
        "C": "Sự nhân đôi DNA",
        "D": "Cơ chế quang hợp"
      },
      "answer": "B",
      "explanation": "Các gene trên cùng 1 NST tạo thành nhóm gene liên kết và thường di truyền cùng nhau."
    },
    "related": []
  },
  {
    "id": "khtn_9_sinh_hoc_dot_bien_nhiem_sac_the",
    "subject": "khtn",
    "grade": 9,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Đột biến nhiễm sắc thể",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Đột biến nhiễm sắc thể.",
      "Vận dụng đúng quy tắc/công thức của Đột biến nhiễm sắc thể vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Đột biến NST là những biến đổi về **cấu trúc** (mất, lặp, đảo, chuyển đoạn) hoặc **số lượng** (lệch bội $2n \\pm 1$, đa bội $3n, 4n...$) của nhiễm sắc thể.",
    "formulas": [
      "Đột biến cấu trúc: mất đoạn, lặp đoạn, đảo đoạn, chuyển đoạn",
      "Đột biến số lượng: lệch bội ($2n+1, 2n-1$) và đa bội ($3n, 4n...$)"
    ],
    "formulaExplain": "Hội chứng **Down** ở người là do thừa 1 NST ở cặp số 21 (thể ba $2n + 1 = 47$).",
    "conditions": "Thể đa bội thường gặp ở **thực vật** (cho quả to, không hạt như dưa hấu không hạt $3n$).",
    "example": {
      "prompt": "Người mắc hội chứng Down có tổng số NST trong tế bào sinh dưỡng là bao nhiêu?",
      "solution": "Do có 3 NST số 21 nên tổng số là **$47$ NST** ($2n + 1 = 47$)."
    },
    "method": [
      "Nhớ nhanh 4 dạng cấu trúc (mất–lặp–đảo–chuyển) và 2 dạng số lượng (lệch bội–đa bội)."
    ],
    "commonErrors": [
      "Nhầm hội chứng Down là do đột biến gene (đúng là **đột biến số lượng NST**)."
    ],
    "examTraps": [
      "Dưa hấu không hạt là ứng dụng thực tế của thể **tam bội ($3n$)**."
    ],
    "memoryTip": "Down = **$47$ NST** (thừa 1 NST số **21**).",
    "selfCheck": {
      "question": "Hội chứng Down ở người liên quan đến dạng đột biến nào?",
      "options": {
        "A": "Đột biến mất 1 cặp nucleotide",
        "B": "Có 3 NST ở cặp số 21 (2n + 1 = 47)",
        "C": "Đa bội 3n",
        "D": "Mất đoạn NST"
      },
      "answer": "B",
      "explanation": "Người bị hội chứng Down có 3 nhiễm sắc thể ở cặp số 21 (tổng 47 NST)."
    },
    "related": []
  },
  {
    "id": "khtn_9_sinh_hoc_di_truyen_nguoi",
    "subject": "khtn",
    "grade": 9,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Di truyền người",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Di truyền người.",
      "Vận dụng đúng quy tắc/công thức của Di truyền người vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Di truyền học người nghiên cứu các tính trạng và bệnh/tật di truyền ở người (qua phương pháp **phả hệ**, nghiên cứu trẻ đồng sinh) nhằm phòng ngừa và tư vấn di truyền.",
    "formulas": [
      "Các bệnh di truyền hay gặp: Down (3 NST 21), Turner (XO, 45 NST), bệnh máu khó đông, mù màu (liên kết X), bạch tạng (lặn thường)"
    ],
    "formulaExplain": "Trẻ **đồng sinh cùng trứng** luôn cùng giới tính và có kiểu gene giống hệt nhau.",
    "conditions": "Biện pháp phòng ngừa: bảo vệ môi trường khỏi chất độc hóa học/phóng xạ, không kết hôn gần.",
    "example": {
      "prompt": "Vì sao luật pháp cấm kết hôn gần trong phạm vi 3 đời?",
      "solution": "Vì kết hôn gần làm tăng cơ hội gặp nhau của các gene lặn có hại ở trạng thái đồng hợp, gây suy thoái nòi giống và tăng tỉ lệ bệnh di truyền."
    },
    "method": [
      "Phân biệt trẻ đồng sinh cùng trứng (kiểu gene giống hệt) và khác trứng (khác kiểu gene, có thể khác giới)."
    ],
    "commonErrors": [
      "Nghĩ rằng sinh đôi khác trứng chắc chắn có cùng giới tính."
    ],
    "examTraps": [
      "Bệnh máu khó đông và mù màu do gene lặn trên **NST X**, thường biểu hiện nhiều ở nam giới."
    ],
    "memoryTip": "Đồng sinh cùng trứng: **cùng KG, cùng giới**; Không kết hôn gần để tránh bệnh lặn.",
    "selfCheck": {
      "question": "Bệnh di truyền nào sau đây liên kết với nhiễm sắc thể giới tính X?",
      "options": {
        "A": "Bệnh máu khó đông và mù màu",
        "B": "Hội chứng Down",
        "C": "Bệnh cảm cúm",
        "D": "Bệnh sốt xuất huyết"
      },
      "answer": "A",
      "explanation": "Máu khó đông và mù màu đỏ–lục là các bệnh do gene lặn nằm trên NST X."
    },
    "related": []
  },
  {
    "id": "khtn_9_sinh_hoc_tien_hoa",
    "subject": "khtn",
    "grade": 9,
    "category": "Sinh học",
    "subcategory": "Sinh học",
    "name": "Tiến hóa",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Tiến hóa.",
      "Vận dụng đúng quy tắc/công thức của Tiến hóa vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Tiến hóa là quá trình biến đổi dần dần về đặc điểm di truyền của quần thể sinh vật qua nhiều thế hệ, dẫn đến sự thích nghi và hình thành loài mới.",
    "formulas": [
      "Cơ chế chọn lọc tự nhiên (Darwin): **Biến dị** → **Chọn lọc tự nhiên** (giữ lại cá thể thích nghi tốt, đào thải kém thích nghi) → **Di truyền & Tích lũy**"
    ],
    "formulaExplain": "Hóa thạch và giải phẫu so sánh là những bằng chứng quan trọng chứng minh các loài có chung nguồn gốc.",
    "conditions": "Đột biến và biến dị tổ hợp tạo **nguyên liệu**, còn chọn lọc tự nhiên định hướng sự thích nghi.",
    "example": {
      "prompt": "Vì sao vi khuẩn kháng thuốc kháng sinh ngày càng xuất hiện nhiều?",
      "solution": "Do biến dị/đột biến tạo ra sẵn một số vi khuẩn kháng thuốc; khi dùng thuốc không đúng cách, thuốc chọn lọc giữ lại các vi khuẩn kháng thuốc này sinh sôi."
    },
    "method": [
      "Hiểu đúng logic Darwin: biến dị có sẵn ngẫu nhiên → môi trường chọn lọc, không phải sinh vật tự biến đổi có chủ đích."
    ],
    "commonErrors": [
      "Nói 'hươu cao cổ cố vươn cổ cao nên cổ dài ra di truyền cho con' (quan niệm cũ của Lamarck, không phải Darwin)."
    ],
    "examTraps": [
      "Chọn lọc tự nhiên tác động trực tiếp lên **kiểu hình** nhưng gián tiếp làm thay đổi tần số allele trong quần thể."
    ],
    "memoryTip": "Darwin: **Biến dị có sẵn** → **Thiên nhiên chọn lọc** → **Thích nghi**.",
    "selfCheck": {
      "question": "Theo Darwin, động lực thúc đẩy sự hình thành đặc điểm thích nghi ở sinh vật là:",
      "options": {
        "A": "Tập luyện của từng cá thể",
        "B": "Chọn lọc tự nhiên",
        "C": "Môi trường luôn đứng yên",
        "D": "Không có biến dị"
      },
      "answer": "B",
      "explanation": "Chọn lọc tự nhiên giữ lại các cá thể mang biến dị thích nghi hơn và đào thải các cá thể kém thích nghi."
    },
    "related": []
  }
];
