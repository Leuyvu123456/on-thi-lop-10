/* knowledge-toan.js - Complete GDPT 2018 Grade 6-9 Knowledge Base */
window.App = window.App || {};
window.App.KnowledgeData = window.App.KnowledgeData || {};
window.App.KnowledgeData.toan = [
  {
    "id": "toan_6_so_va_dai_so_tap_hop_n",
    "subject": "toan",
    "grade": 6,
    "category": "Số và Đại số",
    "subcategory": "Số và Đại số",
    "name": "Tập hợp N",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Tập hợp N.",
      "Vận dụng chính xác Tập hợp N vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Tập hợp các số tự nhiên $\\mathbb{N} = \\{0; 1; 2; 3; \\dots\\}$. Tập hợp các số tự nhiên khác $0$ kí hiệu là $\\mathbb{N}^* = \\{1; 2; 3; \\dots\\}$.",
    "formulas": [
      "Phân biệt kí hiệu thuộc $\\in$ và không thuộc $\\notin$ giữa phần tử với tập hợp."
    ],
    "formulaExplain": "Ví dụ: $0 \\in \\mathbb{N}$ nhưng $0 \\notin \\mathbb{N}^*$.",
    "conditions": "Mỗi phần tử trong tập hợp chỉ liệt kê một lần.",
    "example": {
      "prompt": "Viết tập hợp $A$ các số tự nhiên nhỏ hơn $5$.",
      "solution": "$A = \\{0; 1; 2; 3; 4\\}$."
    },
    "method": [
      "Dùng ngoặc nhọn `{ }`, ngăn cách các phần tử bằng dấu chấm phẩy `;`."
    ],
    "commonErrors": [
      "Quên số $0$ khi liệt kê tập hợp $\\mathbb{N}$."
    ],
    "examTraps": [
      "Phân biệt \"nhỏ hơn 5\" ($<5$) và \"không vượt quá 5\" ($\\le 5$)."
    ],
    "memoryTip": "$\\mathbb{N}$ có số $0$; $\\mathbb{N}^*$ bỏ số $0$.",
    "selfCheck": {
      "question": "Khẳng định nào đúng?",
      "options": {
        "A": "0 ∈ N*",
        "B": "0 ∈ N",
        "C": "-1 ∈ N",
        "D": "1,5 ∈ N"
      },
      "answer": "B",
      "explanation": "$0$ là số tự nhiên nên $0 \\in \\mathbb{N}$, nhưng $0 \\notin \\mathbb{N}^*$."
    },
    "related": []
  },
  {
    "id": "toan_6_so_va_dai_so_luy_thua",
    "subject": "toan",
    "grade": 6,
    "category": "Số và Đại số",
    "subcategory": "Số và Đại số",
    "name": "Lũy thừa",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Lũy thừa.",
      "Vận dụng chính xác Lũy thừa vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Lũy thừa bậc $n$ của $a$ là tích của $n$ thừa số bằng nhau, mỗi thừa số bằng $a$: $a^n = a \\cdot a \\cdots a$ ($n$ thừa số).",
    "formulas": [
      "$a^m \\cdot a^n = a^{m+n}$",
      "$a^m : a^n = a^{m-n}$ ($a \\neq 0, m \\ge n$)",
      "Quy ước: $a^0 = 1$ ($a \\neq 0$); $a^1 = a$"
    ],
    "formulaExplain": "$a$ gọi là cơ số, $n$ gọi là số mũ.",
    "conditions": "Phải cùng cơ số mới cộng/trừ số mũ được.",
    "example": {
      "prompt": "Tính $2^3 \\cdot 2^2$.",
      "solution": "$2^3 \\cdot 2^2 = 2^{3+2} = 2^5 = 32$."
    },
    "method": [
      "Khi nhân/chia lũy thừa cùng cơ số: giữ nguyên cơ số, cộng/trừ số mũ."
    ],
    "commonErrors": [
      "Nhầm $2^3 = 2 \\times 3 = 6$ (đúng là $2 \\times 2 \\times 2 = 8$)."
    ],
    "examTraps": [
      "$a^0 = 1$ với mọi $a \\neq 0$, không phải $0$."
    ],
    "memoryTip": "Nhân cùng cơ số → cộng mũ; Chia → trừ mũ.",
    "selfCheck": {
      "question": "Giá trị của $3^2 + 5^0$ là:",
      "options": {
        "A": "6",
        "B": "9",
        "C": "10",
        "D": "14"
      },
      "answer": "C",
      "explanation": "$9 + 1 = 10$."
    },
    "related": []
  },
  {
    "id": "toan_6_so_va_dai_so_thu_tu_phep_tinh",
    "subject": "toan",
    "grade": 6,
    "category": "Số và Đại số",
    "subcategory": "Số và Đại số",
    "name": "Thứ tự phép tính",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Thứ tự phép tính.",
      "Vận dụng chính xác Thứ tự phép tính vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Quy tắc ưu tiên để tính giá trị biểu thức số không bị sai lệch.",
    "formulas": [
      "Không ngoặc: **Lũy thừa → Nhân/Chia → Cộng/Trừ**",
      "Có ngoặc: **$( ) \\to [ ] \\to \\{ \\}$**"
    ],
    "formulaExplain": "Nếu chỉ có cộng/trừ hoặc chỉ nhân/chia thì tính từ trái sang phải.",
    "conditions": "Thực hiện đúng thứ tự từng bước, không làm tắt.",
    "example": {
      "prompt": "Tính: $20 - 2 \\cdot 3^2$.",
      "solution": "$20 - 2 \\cdot 9 = 20 - 18 = 2$."
    },
    "method": [
      "Gạch chân phép tính ưu tiên trước khi tính bước tiếp theo."
    ],
    "commonErrors": [
      "Lấy $20 - 2 = 18$ trước khi nhân $3^2$."
    ],
    "examTraps": [
      "Luôn tính lũy thừa trước khi nhân hoặc chia."
    ],
    "memoryTip": "Ngoặc tròn – vuông – nhọn; Mũ – Nhân/Chia – Cộng/Trừ.",
    "selfCheck": {
      "question": "Giá trị của $12 + 8 : 2^2$ là:",
      "options": {
        "A": "5",
        "B": "10",
        "C": "14",
        "D": "16"
      },
      "answer": "C",
      "explanation": "$12 + 8 : 4 = 12 + 2 = 14$."
    },
    "related": []
  },
  {
    "id": "toan_6_so_va_dai_so_dau_hieu_chia_het_cho_2_3_5_9",
    "subject": "toan",
    "grade": 6,
    "category": "Số và Đại số",
    "subcategory": "Số và Đại số",
    "name": "Dấu hiệu chia hết cho 2, 3, 5, 9",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Dấu hiệu chia hết cho 2, 3, 5, 9.",
      "Vận dụng chính xác Dấu hiệu chia hết cho 2, 3, 5, 9 vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Quy tắc nhận biết nhanh một số tự nhiên có chia hết cho $2, 3, 5, 9$ hay không mà không cần đặt phép chia.",
    "formulas": [
      "Chia hết cho $2$: tận cùng chẵn ($0,2,4,6,8$); cho $5$: tận cùng $0, 5$",
      "Chia hết cho $3$ (hoặc $9$): tổng các chữ số chia hết cho $3$ (hoặc $9$)"
    ],
    "formulaExplain": "Số chia hết cho cả $2$ và $5$ có chữ số tận cùng là $0$.",
    "conditions": "Mọi số chia hết cho $9$ đều chia hết cho $3$ (chiều ngược lại không luôn đúng).",
    "example": {
      "prompt": "Tìm chữ số $x$ để $\\overline{2x4}$ chia hết cho $9$.",
      "solution": "$2 + x + 4 = 6 + x \\vdots 9 \\Rightarrow x = 3$."
    },
    "method": [
      "Xét dấu hiệu tận cùng ($2, 5$) trước, rồi mới xét tổng chữ số ($3, 9$)."
    ],
    "commonErrors": [
      "Nhầm lẫn giữa số tận cùng là $3$ thì chia hết cho $3$ (sai, ví dụ $13$)."
    ],
    "examTraps": [
      "Số chia hết cho $9$ thì chắc chắn chia hết cho $3$."
    ],
    "memoryTip": "2 và 5 nhìn đuôi; 3 và 9 cộng tổng.",
    "selfCheck": {
      "question": "Số nào chia hết cho cả 2, 3, 5 và 9?",
      "options": {
        "A": "120",
        "B": "135",
        "C": "180",
        "D": "150"
      },
      "answer": "C",
      "explanation": "180 tận cùng 0 và tổng chữ số $1+8+0=9 \\vdots 9$."
    },
    "related": []
  },
  {
    "id": "toan_6_so_va_dai_so_so_nguyen_to",
    "subject": "toan",
    "grade": 6,
    "category": "Số và Đại số",
    "subcategory": "Số và Đại số",
    "name": "Số nguyên tố",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Số nguyên tố.",
      "Vận dụng chính xác Số nguyên tố vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Số nguyên tố là số tự nhiên lớn hơn $1$, chỉ có đúng hai ước là $1$ và chính nó. Hợp số là số tự nhiên lớn hơn $1$ có nhiều hơn hai ước.",
    "formulas": [
      "Dãy số nguyên tố nhỏ: $2, 3, 5, 7, 11, 13, 17, 19, 23, 29\\dots$"
    ],
    "formulaExplain": "Số $2$ là số nguyên tố chẵn **duy nhất**.",
    "conditions": "Số $0$ và số $1$ không phải số nguyên tố cũng không phải hợp số.",
    "example": {
      "prompt": "Phân tích $60$ ra thừa số nguyên tố.",
      "solution": "$60 = 2^2 \\cdot 3 \\cdot 5$."
    },
    "method": [
      "Chia liên tiếp cho các số nguyên tố từ nhỏ đến lớn ($2, 3, 5, 7\\dots$)."
    ],
    "commonErrors": [
      "Nghĩ rằng số $1$ hoặc số $9$ là số nguyên tố."
    ],
    "examTraps": [
      "Số chẵn lớn hơn $2$ luôn là hợp số."
    ],
    "memoryTip": "0 và 1 đứng ngoài; 2 là số nguyên tố chẵn duy nhất.",
    "selfCheck": {
      "question": "Số nào sau đây là số nguyên tố?",
      "options": {
        "A": "1",
        "B": "9",
        "C": "15",
        "D": "17"
      },
      "answer": "D",
      "explanation": "17 chỉ có ước là 1 và 17."
    },
    "related": []
  },
  {
    "id": "toan_6_so_va_dai_so_ucln_va_bcnn",
    "subject": "toan",
    "grade": 6,
    "category": "Số và Đại số",
    "subcategory": "Số và Đại số",
    "name": "ƯCLN và BCNN",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về ƯCLN và BCNN.",
      "Vận dụng chính xác ƯCLN và BCNN vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "ƯCLN là số lớn nhất trong các ước chung; BCNN là số nhỏ nhất khác $0$ trong các bội chung.",
    "formulas": [
      "ƯCLN: chọn thừa số nguyên tố **chung**, lấy số mũ **nhỏ nhất**",
      "BCNN: chọn thừa số nguyên tố **chung và riêng**, lấy số mũ **lớn nhất**"
    ],
    "formulaExplain": "Dùng BCNN để quy đồng mẫu số khi cộng trừ phân số; dùng ƯCLN để rút gọn phân số tối giản.",
    "conditions": "Hai số nguyên tố cùng nhau có ƯCLN bằng $1$.",
    "example": {
      "prompt": "Tìm ƯCLN và BCNN của $12 = 2^2 \\cdot 3$ và $18 = 2 \\cdot 3^2$.",
      "solution": "ƯCLN $= 2 \\cdot 3 = 6$; BCNN $= 2^2 \\cdot 3^2 = 36$."
    },
    "method": [
      "Phân tích các số ra thừa số nguyên tố trước rồi mới chọn mũ."
    ],
    "commonErrors": [
      "Nhầm lẫn chọn mũ lớn nhất cho ƯCLN."
    ],
    "examTraps": [
      "Bài toán chia đều vào các phần → tìm ƯCLN; bài toán cùng lặp lại sau chu kì → tìm BCNN."
    ],
    "memoryTip": "ƯCLN: chung, nhỏ; BCNN: chung + riêng, lớn.",
    "selfCheck": {
      "question": "ƯCLN(12, 18) là:",
      "options": {
        "A": "3",
        "B": "6",
        "C": "12",
        "D": "36"
      },
      "answer": "B",
      "explanation": "Thừa số chung mũ nhỏ nhất: $2^1 \\cdot 3^1 = 6$."
    },
    "related": []
  },
  {
    "id": "toan_6_so_va_dai_so_so_nguyen_z",
    "subject": "toan",
    "grade": 6,
    "category": "Số và Đại số",
    "subcategory": "Số và Đại số",
    "name": "Số nguyên Z",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Số nguyên Z.",
      "Vận dụng chính xác Số nguyên Z vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Tập hợp số nguyên $\\mathbb{Z} = \\{\\dots; -2; -1; 0; 1; 2; \\dots\\}$ gồm số nguyên âm, số $0$ và số nguyên dương.",
    "formulas": [
      "Cộng hai số âm: cộng giá trị rồi đặt dấu trừ",
      "Nhân/chia: cùng dấu ra dương $(+)$, khác dấu ra âm $(-)$"
    ],
    "formulaExplain": "Mọi số nguyên âm đều nhỏ hơn $0$ và nhỏ hơn mọi số nguyên dương.",
    "conditions": "Quy tắc bỏ ngoặc: trước ngoặc dấu $+$ giữ nguyên, dấu $-$ đổi dấu toàn bộ hạng tử bên trong.",
    "example": {
      "prompt": "Tính: $(-15) + 8 - (-7)$.",
      "solution": "$-15 + 8 + 7 = 0$."
    },
    "method": [
      "Thu gọn dấu trước khi tính: $-(-a) = +a$."
    ],
    "commonErrors": [
      "Nhầm $(-3) \\cdot (-4) = -12$ (đúng là $+12$)."
    ],
    "examTraps": [
      "Số $0$ không là số nguyên dương cũng không là số nguyên âm."
    ],
    "memoryTip": "Cùng dấu ra $(+)$, khác dấu ra $(-)$.",
    "selfCheck": {
      "question": "Kết quả của $(-6) \\cdot (-5)$ là:",
      "options": {
        "A": "-30",
        "B": "-11",
        "C": "11",
        "D": "30"
      },
      "answer": "D",
      "explanation": "Hai số âm nhân nhau cho kết quả dương $30$."
    },
    "related": []
  },
  {
    "id": "toan_6_so_va_dai_so_phan_so",
    "subject": "toan",
    "grade": 6,
    "category": "Số và Đại số",
    "subcategory": "Số và Đại số",
    "name": "Phân số",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Phân số.",
      "Vận dụng chính xác Phân số vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Phân số có dạng $\\frac{a}{b}$ với $a, b \\in \\mathbb{Z}$ và $b \\neq 0$.",
    "formulas": [
      "Hai phân số bằng nhau: $\\frac{a}{b} = \\frac{c}{d} \\iff ad = bc$",
      "Cộng/trừ: quy đồng mẫu dương rồi cộng/trừ tử"
    ],
    "formulaExplain": "Phân số tối giản khi ƯCLN$(|a|, |b|) = 1$.",
    "conditions": "Luôn chuyển mẫu âm thành mẫu dương trước khi quy đồng hoặc so sánh.",
    "example": {
      "prompt": "Rút gọn phân số $\\frac{-12}{18}$.",
      "solution": "Chia cả tử và mẫu cho $6$: $\\frac{-2}{3}$."
    },
    "method": [
      "Nhân phân số: tử nhân tử, mẫu nhân mẫu. Chia phân số: nhân với nghịch đảo."
    ],
    "commonErrors": [
      "Cộng cả tử lẫn mẫu khi cộng hai phân số."
    ],
    "examTraps": [
      "Quên rút gọn kết quả cuối cùng về phân số tối giản."
    ],
    "memoryTip": "Cộng trừ phải quy đồng; nhân thẳng, chia đảo.",
    "selfCheck": {
      "question": "Nghịch đảo của $-\\frac{2}{5}$ là:",
      "options": {
        "A": "2/5",
        "B": "-5/2",
        "C": "5/2",
        "D": "-2/5"
      },
      "answer": "B",
      "explanation": "Tích của hai số nghịch đảo bằng $1$."
    },
    "related": []
  },
  {
    "id": "toan_6_so_va_dai_so_so_thap_phan",
    "subject": "toan",
    "grade": 6,
    "category": "Số và Đại số",
    "subcategory": "Số và Đại số",
    "name": "Số thập phân",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Số thập phân.",
      "Vận dụng chính xác Số thập phân vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Số thập phân gồm phần nguyên và phần thập phân ngăn cách bởi dấu phẩy.",
    "formulas": [
      "Nhân với $10, 100, 1000$: dời dấu phẩy sang **phải** $1, 2, 3$ chữ số",
      "Chia cho $10, 100, 1000$: dời dấu phẩy sang **trái**"
    ],
    "formulaExplain": "Có thể đổi phân số thập phân (mẫu $10, 100\\dots$) thẳng sang số thập phân.",
    "conditions": "Đặt dấu phẩy thẳng cột khi cộng/trừ số thập phân.",
    "example": {
      "prompt": "Tính: $2{,}5 \\times 0{,}4$.",
      "solution": "$2{,}5 \\times 0{,}4 = 1$."
    },
    "method": [
      "Áp dụng tính chất giao hoán, kết hợp để ghép cặp tròn chục ($0{,}25 \\times 4 = 1$; $0{,}125 \\times 8 = 1$)."
    ],
    "commonErrors": [
      "Đặt sai vị trí dấu phẩy khi nhân hai số thập phân."
    ],
    "examTraps": [
      "Số thập phân âm $-2{,}1 > -2{,}5$."
    ],
    "memoryTip": "Cộng trừ thẳng phẩy; nhân chia đếm chữ số sau phẩy.",
    "selfCheck": {
      "question": "Kết quả của $1{,}25 \\times 8$ là:",
      "options": {
        "A": "1",
        "B": "10",
        "C": "100",
        "D": "0,1"
      },
      "answer": "B",
      "explanation": "$125 \\times 8 = 1000$, lùi 2 chữ số còn $10$."
    },
    "related": []
  },
  {
    "id": "toan_6_so_va_dai_so_ti_so_phan_tram",
    "subject": "toan",
    "grade": 6,
    "category": "Số và Đại số",
    "subcategory": "Số và Đại số",
    "name": "Tỉ số phần trăm",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Tỉ số phần trăm.",
      "Vận dụng chính xác Tỉ số phần trăm vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Tỉ số phần trăm của $a$ và $b$ là $\\frac{a}{b} \\cdot 100\\%$.",
    "formulas": [
      "Tìm $p\\%$ của $A$: $A \\cdot \\frac{p}{100}$",
      "Tìm $A$ biết $p\\%$ của nó bằng $B$: $A = B : \\frac{p}{100}$"
    ],
    "formulaExplain": "Rất thường dùng trong bài toán giảm giá, lãi suất, nồng độ.",
    "conditions": "Hai đại lượng lập tỉ số phải cùng đơn vị đo.",
    "example": {
      "prompt": "Áo giá $200\\,000$ đ được giảm $20\\%$. Giá sau giảm là:",
      "solution": "$200\\,000 \\cdot (100\\% - 20\\%) = 160\\,000$ đ."
    },
    "method": [
      "Đổi $p\\%$ về số thập phân hoặc phân số $\\frac{p}{100}$ rồi nhân/chia."
    ],
    "commonErrors": [
      "Nhầm lẫn giữa bài tìm giá trị của phần trăm và bài tìm số gốc."
    ],
    "examTraps": [
      "Giảm $20\\%$ rồi tăng $20\\%$ không quay lại giá ban đầu."
    ],
    "memoryTip": "Giảm $p\\%$ → còn $(100 - p)\\%$ giá gốc.",
    "selfCheck": {
      "question": "25% của 80 bằng:",
      "options": {
        "A": "15",
        "B": "20",
        "C": "25",
        "D": "40"
      },
      "answer": "B",
      "explanation": "$80 \\times 0{,}25 = 20$."
    },
    "related": []
  },
  {
    "id": "toan_6_hinh_hoc_tam_giac_deu",
    "subject": "toan",
    "grade": 6,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Tam giác đều",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Tam giác đều.",
      "Vận dụng chính xác Tam giác đều vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Tam giác đều có 3 cạnh bằng nhau và 3 góc bằng nhau (mỗi góc bằng $60^\\circ$).",
    "formulas": [
      "Chu vi: $P = 3a$"
    ],
    "formulaExplain": "Có 3 trục đối xứng đi qua mỗi đỉnh và trung điểm cạnh đối diện.",
    "conditions": "Cả 3 cạnh đều có độ dài bằng $a > 0$.",
    "example": {
      "prompt": "Tam giác đều cạnh $5$ cm có chu vi là:",
      "solution": "$P = 3 \\times 5 = 15$ cm."
    },
    "method": [
      "Dùng compa mở bán kính bằng $a$ để dựng chính xác tam giác đều."
    ],
    "commonErrors": [
      "Nhầm mỗi góc của tam giác đều bằng $90^\\circ$."
    ],
    "examTraps": [
      "Tam giác đều không có tâm đối xứng."
    ],
    "memoryTip": "3 cạnh bằng nhau, 3 góc đều $60^\\circ$.",
    "selfCheck": {
      "question": "Mỗi góc của tam giác đều có số đo:",
      "options": {
        "A": "45°",
        "B": "60°",
        "C": "90°",
        "D": "120°"
      },
      "answer": "B",
      "explanation": "$180^\\circ : 3 = 60^\\circ$."
    },
    "related": []
  },
  {
    "id": "toan_6_hinh_hoc_tam_giac_vuong",
    "subject": "toan",
    "grade": 6,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Tam giác vuông",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Tam giác vuông.",
      "Vận dụng chính xác Tam giác vuông vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Tam giác vuông là tam giác có một góc bằng $90^\\circ$. Hai cạnh tạo góc vuông gọi là cạnh góc vuông, cạnh đối diện góc vuông là cạnh huyền.",
    "formulas": [
      "Diện tích: $S = \\frac{1}{2} a \\cdot b$ (với $a, b$ là hai cạnh góc vuông)."
    ],
    "formulaExplain": "Cạnh huyền luôn là cạnh dài nhất trong tam giác vuông.",
    "conditions": "$a, b$ cùng đơn vị đo.",
    "example": {
      "prompt": "Tam giác vuông có hai cạnh góc vuông $6$ cm và $8$ cm. Tính diện tích.",
      "solution": "$S = \\frac{1}{2} \\cdot 6 \\cdot 8 = 24\\text{ cm}^2$."
    },
    "method": [
      "Lấy tích hai cạnh góc vuông rồi chia đôi."
    ],
    "commonErrors": [
      "Quên chia $2$ khi tính diện tích."
    ],
    "examTraps": [
      "Đừng lấy nhầm cạnh huyền nhân cạnh góc vuông."
    ],
    "memoryTip": "Diện tích tam giác vuông = nửa tích hai cạnh góc vuông.",
    "selfCheck": {
      "question": "Diện tích tam giác vuông có hai cạnh góc vuông 4 cm và 5 cm là:",
      "options": {
        "A": "9 cm²",
        "B": "10 cm²",
        "C": "20 cm²",
        "D": "18 cm²"
      },
      "answer": "B",
      "explanation": "$\\frac{1}{2} \\cdot 4 \\cdot 5 = 10\\text{ cm}^2$."
    },
    "related": []
  },
  {
    "id": "toan_6_hinh_hoc_luc_giac_deu",
    "subject": "toan",
    "grade": 6,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Lục giác đều",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Lục giác đều.",
      "Vận dụng chính xác Lục giác đều vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Lục giác đều có 6 cạnh bằng nhau, 6 góc bằng nhau (mỗi góc $120^\\circ$) và 3 đường chéo chính bằng nhau cắt nhau tại tâm.",
    "formulas": [
      "Chu vi: $P = 6a$",
      "Gồm 6 tam giác đều ghép lại quanh tâm."
    ],
    "formulaExplain": "Đường chéo chính dài gấp đôi cạnh ($d = 2a$).",
    "conditions": "Thường gặp ở tổ ong, viên gạch lát nền.",
    "example": {
      "prompt": "Lục giác đều cạnh $4$ cm có chu vi và đường chéo chính là:",
      "solution": "$P = 24$ cm; đường chéo chính $= 8$ cm."
    },
    "method": [
      "Chia lục giác đều thành 6 tam giác đều để tính nhanh diện tích."
    ],
    "commonErrors": [
      "Nhầm đường chéo chính bằng cạnh."
    ],
    "examTraps": [
      "Lục giác đều có cả trục đối xứng (6 trục) lẫn tâm đối xứng."
    ],
    "memoryTip": "Lục giác đều = 6 tam giác đều ghép lại.",
    "selfCheck": {
      "question": "Mỗi góc của lục giác đều bằng:",
      "options": {
        "A": "60°",
        "B": "90°",
        "C": "108°",
        "D": "120°"
      },
      "answer": "D",
      "explanation": "Mỗi góc gồm 2 góc của tam giác đều: $60^\\circ + 60^\\circ = 120^\\circ$."
    },
    "related": []
  },
  {
    "id": "toan_6_hinh_hoc_hinh_chu_nhat",
    "subject": "toan",
    "grade": 6,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Hình chữ nhật",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Hình chữ nhật.",
      "Vận dụng chính xác Hình chữ nhật vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Hình chữ nhật có 4 góc vuông, các cạnh đối bằng nhau và song song, hai đường chéo bằng nhau.",
    "formulas": [
      "Chu vi: $P = 2(a + b)$",
      "Diện tích: $S = a \\cdot b$"
    ],
    "formulaExplain": "Hình vuông là trường hợp đặc biệt của hình chữ nhật khi $a = b$.",
    "conditions": "Chiều dài và chiều rộng cùng đơn vị đo.",
    "example": {
      "prompt": "Tính $P$ và $S$ hình chữ nhật $a = 8$ cm, $b = 5$ cm.",
      "solution": "$P = 2(8+5) = 26$ cm; $S = 40\\text{ cm}^2$."
    },
    "method": [
      "Nhẩm nhanh: nửa chu vi $= a + b$."
    ],
    "commonErrors": [
      "Quên nhân $2$ khi tính chu vi."
    ],
    "examTraps": [
      "Hình chữ nhật có 2 trục đối xứng và 1 tâm đối xứng."
    ],
    "memoryTip": "Chu vi cộng rồi nhân đôi; diện tích dài nhân rộng.",
    "selfCheck": {
      "question": "Chu vi hình chữ nhật có dài 7 cm, rộng 3 cm là:",
      "options": {
        "A": "10 cm",
        "B": "20 cm",
        "C": "21 cm",
        "D": "42 cm"
      },
      "answer": "B",
      "explanation": "$2(7+3) = 20$ cm."
    },
    "related": []
  },
  {
    "id": "toan_6_hinh_hoc_hinh_thoi",
    "subject": "toan",
    "grade": 6,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Hình thoi",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Hình thoi.",
      "Vận dụng chính xác Hình thoi vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Hình thoi có 4 cạnh bằng nhau, các cạnh đối song song và hai đường chéo **vuông góc** với nhau tại trung điểm mỗi đường.",
    "formulas": [
      "Chu vi: $P = 4a$",
      "Diện tích: $S = \\frac{1}{2} d_1 \\cdot d_2$"
    ],
    "formulaExplain": "$d_1, d_2$ là độ dài hai đường chéo của hình thoi.",
    "conditions": "Hai đường chéo cùng đơn vị đo.",
    "example": {
      "prompt": "Hình thoi có hai đường chéo $6$ cm và $8$ cm. Tính diện tích.",
      "solution": "$S = \\frac{1}{2} \\cdot 6 \\cdot 8 = 24\\text{ cm}^2$."
    },
    "method": [
      "Tính diện tích hình thoi bằng nửa tích hai đường chéo."
    ],
    "commonErrors": [
      "Quên chia $2$ khi nhân hai đường chéo."
    ],
    "examTraps": [
      "Hai đường chéo hình thoi vuông góc nhưng không nhất thiết bằng nhau."
    ],
    "memoryTip": "Hình thoi: 4 cạnh bằng nhau, $S = \\frac{d_1 \\cdot d_2}{2}$.",
    "selfCheck": {
      "question": "Công thức diện tích hình thoi có hai đường chéo $m, n$ là:",
      "options": {
        "A": "m · n",
        "B": "(m + n) · 2",
        "C": "(m · n) / 2",
        "D": "4 · m"
      },
      "answer": "C",
      "explanation": "Bằng nửa tích hai đường chéo."
    },
    "related": []
  },
  {
    "id": "toan_6_hinh_hoc_hinh_binh_hanh",
    "subject": "toan",
    "grade": 6,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Hình bình hành",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Hình bình hành.",
      "Vận dụng chính xác Hình bình hành vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Hình bình hành có các cạnh đối bằng nhau và song song, các góc đối bằng nhau, hai đường chéo cắt nhau tại trung điểm mỗi đường.",
    "formulas": [
      "Chu vi: $P = 2(a + b)$",
      "Diện tích: $S = a \\cdot h$"
    ],
    "formulaExplain": "$a$ là độ dài cạnh đáy, $h$ là chiều cao ứng với cạnh đáy $a$.",
    "conditions": "Không được nhầm chiều cao $h$ với cạnh bên $b$.",
    "example": {
      "prompt": "Hình bình hành đáy $10$ cm, chiều cao $6$ cm. Tính $S$.",
      "solution": "$S = 10 \\cdot 6 = 60\\text{ cm}^2$."
    },
    "method": [
      "Nhân đúng đáy với đường vuông góc (chiều cao) hạ xuống đáy đó."
    ],
    "commonErrors": [
      "Lấy tích hai cạnh kề làm diện tích."
    ],
    "examTraps": [
      "Hình bình hành có tâm đối xứng nhưng **không** có trục đối xứng."
    ],
    "memoryTip": "Diện tích = Đáy × Cao (không phải hai cạnh nhân nhau).",
    "selfCheck": {
      "question": "Hình bình hành có cạnh đáy 9 cm, chiều cao 4 cm. Diện tích là:",
      "options": {
        "A": "13 cm²",
        "B": "18 cm²",
        "C": "26 cm²",
        "D": "36 cm²"
      },
      "answer": "D",
      "explanation": "$S = 9 \\times 4 = 36\\text{ cm}^2$."
    },
    "related": []
  },
  {
    "id": "toan_6_hinh_hoc_hinh_thang_can",
    "subject": "toan",
    "grade": 6,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Hình thang cân",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Hình thang cân.",
      "Vận dụng chính xác Hình thang cân vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Hình thang cân có hai đáy song song, hai cạnh bên bằng nhau, hai góc kề một đáy bằng nhau và hai đường chéo bằng nhau.",
    "formulas": [
      "Diện tích: $S = \\frac{(a + b) \\cdot h}{2}$"
    ],
    "formulaExplain": "$a, b$ là hai đáy (lớn, nhỏ); $h$ là chiều cao.",
    "conditions": "Hai đáy và chiều cao cùng đơn vị.",
    "example": {
      "prompt": "Hình thang có hai đáy $6$ cm, $10$ cm và cao $5$ cm. Tính $S$.",
      "solution": "$S = \\frac{(6 + 10) \\cdot 5}{2} = 40\\text{ cm}^2$."
    },
    "method": [
      "Cộng hai đáy, nhân chiều cao rồi chia đôi."
    ],
    "commonErrors": [
      "Nhầm lẫn cạnh bên với chiều cao."
    ],
    "examTraps": [
      "Hình thang cân có 1 trục đối xứng đi qua trung điểm 2 đáy."
    ],
    "memoryTip": "Đáy lớn + đáy nhỏ nhân cao chia đôi.",
    "selfCheck": {
      "question": "Đặc điểm nào đúng với hình thang cân?",
      "options": {
        "A": "Hai đường chéo vuông góc",
        "B": "Hai đường chéo bằng nhau",
        "C": "4 cạnh bằng nhau",
        "D": "4 góc vuông"
      },
      "answer": "B",
      "explanation": "Hình thang cân luôn có hai đường chéo bằng nhau."
    },
    "related": []
  },
  {
    "id": "toan_6_hinh_hoc_doi_xung_truc_va_doi_xung_tam",
    "subject": "toan",
    "grade": 6,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Đối xứng trục và đối xứng tâm",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Đối xứng trục và đối xứng tâm.",
      "Vận dụng chính xác Đối xứng trục và đối xứng tâm vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Hình có **trục đối xứng** khi gấp theo đường thẳng đó hai phần chồng khít. Hình có **tâm đối xứng** khi quay $180^\\circ$ quanh điểm đó hình trùng chính nó.",
    "formulas": [
      "Có cả hai: hình vuông, hình chữ nhật, hình thoi, lục giác đều, hình tròn."
    ],
    "formulaExplain": "Chỉ có trục: tam giác đều, hình thang cân. Chỉ có tâm: hình bình hành.",
    "conditions": "Thử tưởng tượng gấp đôi (trục) hoặc xoay ngược (tâm).",
    "example": {
      "prompt": "Hình bình hành có trục đối xứng không?",
      "solution": "Không, chỉ có tâm đối xứng."
    },
    "method": [
      "Phân loại bằng ví dụ quen thuộc trong đời sống (chữ cái A, H, O, S)."
    ],
    "commonErrors": [
      "Nghĩ rằng đường chéo hình chữ nhật là trục đối xứng (sai)."
    ],
    "examTraps": [
      "Chữ cái **H, I, O, X** có cả trục lẫn tâm đối xứng."
    ],
    "memoryTip": "Gấp → Trục; Xoay 180° → Tâm.",
    "selfCheck": {
      "question": "Hình nào CHỈ có tâm đối xứng, không có trục đối xứng?",
      "options": {
        "A": "Hình vuông",
        "B": "Hình thoi",
        "C": "Hình bình hành",
        "D": "Hình thang cân"
      },
      "answer": "C",
      "explanation": "Hình bình hành không gấp đôi chồng khít được."
    },
    "related": []
  },
  {
    "id": "toan_6_hinh_hoc_diem_duong_thang_tia_doan_thang",
    "subject": "toan",
    "grade": 6,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Điểm, đường thẳng, tia, đoạn thẳng",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Điểm, đường thẳng, tia, đoạn thẳng.",
      "Vận dụng chính xác Điểm, đường thẳng, tia, đoạn thẳng vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Đường thẳng kéo dài vô hạn hai phía; tia bị chặn một đầu (có gốc); đoạn thẳng bị chặn cả hai đầu.",
    "formulas": [
      "Qua 2 điểm phân biệt chỉ vẽ được duy nhất 1 đường thẳng."
    ],
    "formulaExplain": "Hai tia chung gốc tạo thành một đường thẳng gọi là hai tia đối nhau.",
    "conditions": "Nếu $M$ nằm giữa $A$ và $B$ thì $AM + MB = AB$.",
    "example": {
      "prompt": "Điểm $M$ nằm giữa $A, B$; biết $AM = 3$ cm, $AB = 8$ cm. Tính $MB$.",
      "solution": "$MB = 8 - 3 = 5$ cm."
    },
    "method": [
      "Luôn kiểm tra tên gốc của tia (viết gốc trước)."
    ],
    "commonErrors": [
      "Gọi nhầm tia $AB$ giống tia $BA$ (khác gốc nên khác tia)."
    ],
    "examTraps": [
      "Đoạn thẳng có thể đo độ dài; đường thẳng và tia thì không."
    ],
    "memoryTip": "Tia đọc từ gốc ra ngoài.",
    "selfCheck": {
      "question": "Qua hai điểm phân biệt $A$ và $B$, vẽ được bao nhiêu đường thẳng?",
      "options": {
        "A": "0",
        "B": "1",
        "C": "2",
        "D": "Vô số"
      },
      "answer": "B",
      "explanation": "Tiên đề cơ bản của hình học."
    },
    "related": []
  },
  {
    "id": "toan_6_hinh_hoc_trung_diem",
    "subject": "toan",
    "grade": 6,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Trung điểm",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Trung điểm.",
      "Vận dụng chính xác Trung điểm vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Trung điểm $M$ của đoạn thẳng $AB$ là điểm **nằm giữa** $A, B$ và **cách đều** $A, B$.",
    "formulas": [
      "$MA = MB = \\frac{AB}{2}$"
    ],
    "formulaExplain": "Phải có đồng thời cả 2 điều kiện: nằm giữa VÀ bằng nhau.",
    "conditions": "Chỉ có $MA = MB$ chưa chắc $M$ là trung điểm (nếu $M$ không nằm trên đoạn $AB$).",
    "example": {
      "prompt": "Cho $AB = 12$ cm, $M$ là trung điểm $AB$. Tính $MA$.",
      "solution": "$MA = \\frac{12}{2} = 6$ cm."
    },
    "method": [
      "Khi chứng minh trung điểm, viết đủ: (1) $M$ nằm giữa $A, B$ và (2) $MA = MB$."
    ],
    "commonErrors": [
      "Thiếu bước chỉ ra điểm nằm giữa."
    ],
    "examTraps": [
      "Tia đi qua trung điểm chưa chắc là đường trung trực (cần vuông góc nữa)."
    ],
    "memoryTip": "Trung điểm = Nằm giữa + Chia đôi.",
    "selfCheck": {
      "question": "Nếu $M$ là trung điểm $AB$ và $MA = 4{,}5$ cm thì $AB$ bằng:",
      "options": {
        "A": "4,5 cm",
        "B": "9 cm",
        "C": "2,25 cm",
        "D": "10 cm"
      },
      "answer": "B",
      "explanation": "$AB = 2 \\times 4{,}5 = 9$ cm."
    },
    "related": []
  },
  {
    "id": "toan_6_hinh_hoc_goc",
    "subject": "toan",
    "grade": 6,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Góc",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Góc.",
      "Vận dụng chính xác Góc vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Góc là hình gồm hai tia chung gốc. Gốc chung là đỉnh, hai tia là hai cạnh.",
    "formulas": [
      "Nhọn: $0^\\circ < \\alpha < 90^\\circ$ | Vuông: $90^\\circ$ | Tù: $90^\\circ < \\alpha < 180^\\circ$ | Bẹt: $180^\\circ$."
    ],
    "formulaExplain": "Dùng thước đo góc, tâm thước trùng đỉnh góc, vạch $0$ trùng một cạnh.",
    "conditions": "Viết tên góc thì đỉnh luôn nằm ở **giữa** ($\\widehat{xOy}$).",
    "example": {
      "prompt": "Góc $135^\\circ$ là góc gì?",
      "solution": "Góc tù (vì $90^\\circ < 135^\\circ < 180^\\circ$)."
    },
    "method": [
      "So sánh với mốc $90^\\circ$ và $180^\\circ$ để gọi tên góc."
    ],
    "commonErrors": [
      "Đọc nhầm vòng số trong/ngoài trên thước đo độ."
    ],
    "examTraps": [
      "Góc bẹt có hai cạnh là hai tia đối nhau."
    ],
    "memoryTip": "Đỉnh góc luôn đứng chính giữa.",
    "selfCheck": {
      "question": "Góc có số đo $89^\\circ$ là loại góc nào?",
      "options": {
        "A": "Nhọn",
        "B": "Vuông",
        "C": "Tù",
        "D": "Bẹt"
      },
      "answer": "A",
      "explanation": "Vì $0^\\circ < 89^\\circ < 90^\\circ$."
    },
    "related": []
  },
  {
    "id": "toan_6_thong_ke_va_xac_suat_bieu_do_tranh",
    "subject": "toan",
    "grade": 6,
    "category": "Thống kê và xác suất",
    "subcategory": "Thống kê và xác suất",
    "name": "Biểu đồ tranh",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Biểu đồ tranh.",
      "Vận dụng chính xác Biểu đồ tranh vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Biểu đồ tranh dùng hình ảnh hoặc biểu tượng để biểu diễn số liệu thống kê, mỗi biểu tượng ứng với một số lượng nhất định.",
    "formulas": [
      "Giá trị = Số biểu tượng × Giá trị quy ước của 1 biểu tượng."
    ],
    "formulaExplain": "Nửa biểu tượng ứng với một nửa giá trị quy ước.",
    "conditions": "Luôn đọc phần chú thích quy ước trước khi đếm.",
    "example": {
      "prompt": "1 hình ngôi sao = 10 điểm. 3 ngôi sao rưỡi là bao nhiêu điểm?",
      "solution": "$3{,}5 \\times 10 = 35$ điểm."
    },
    "method": [
      "Kiểm tra chú thích đơn vị ngay dưới biểu đồ."
    ],
    "commonErrors": [
      "Đếm số hình mà quên nhân với giá trị quy ước."
    ],
    "examTraps": [
      "Cẩn thận các hình bị vẽ khuyết một nửa."
    ],
    "memoryTip": "Đếm hình rồi nhớ nhân chú thích!",
    "selfCheck": {
      "question": "Nếu 1 biểu tượng quyển sách = 5 quyển, 4 biểu tượng biểu diễn:",
      "options": {
        "A": "4 quyển",
        "B": "9 quyển",
        "C": "20 quyển",
        "D": "25 quyển"
      },
      "answer": "C",
      "explanation": "$4 \\times 5 = 20$ quyển."
    },
    "related": []
  },
  {
    "id": "toan_6_thong_ke_va_xac_suat_bieu_do_cot",
    "subject": "toan",
    "grade": 6,
    "category": "Thống kê và xác suất",
    "subcategory": "Thống kê và xác suất",
    "name": "Biểu đồ cột",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Biểu đồ cột.",
      "Vận dụng chính xác Biểu đồ cột vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Biểu đồ cột (và cột kép) dùng các cột chữ nhật cao thấp khác nhau để so sánh số liệu giữa các đối tượng.",
    "formulas": [
      "Chiều cao cột tỉ lệ thuận với số liệu trên trục đứng."
    ],
    "formulaExplain": "Biểu đồ cột kép đặt 2 cột sát nhau để so sánh 2 nhóm dữ liệu cùng lúc.",
    "conditions": "Độ rộng các cột bằng nhau, khoảng cách giữa các cột đều nhau.",
    "example": {
      "prompt": "Cột cao nhất chỉ mức 40, thấp nhất chỉ 15. Chênh lệch là:",
      "solution": "$40 - 15 = 25$."
    },
    "method": [
      "Gióng ngang từ đỉnh cột sang trục tung để đọc chính xác số."
    ],
    "commonErrors": [
      "Nhìn nhầm cột của nhóm A sang nhóm B trong biểu đồ cột kép."
    ],
    "examTraps": [
      "Chú ý đơn vị trên trục đứng (nghìn, triệu hay cái)."
    ],
    "memoryTip": "So sánh nhiều nhóm → biểu đồ cột.",
    "selfCheck": {
      "question": "Biểu đồ cột kép thích hợp để:",
      "options": {
        "A": "So sánh 2 nhóm dữ liệu trên cùng đối tượng",
        "B": "Chỉ xem 1 con số",
        "C": "Vẽ hình học",
        "D": "Tính xác suất"
      },
      "answer": "A",
      "explanation": "Hai cột cạnh nhau giúp so sánh trực tiếp rất nhanh."
    },
    "related": []
  },
  {
    "id": "toan_6_thong_ke_va_xac_suat_xac_suat_thuc_nghiem",
    "subject": "toan",
    "grade": 6,
    "category": "Thống kê và xác suất",
    "subcategory": "Thống kê và xác suất",
    "name": "Xác suất thực nghiệm",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Xác suất thực nghiệm.",
      "Vận dụng chính xác Xác suất thực nghiệm vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Xác suất thực nghiệm của một sự kiện bằng tỉ số giữa số lần sự kiện đó xảy ra và tổng số lần thực hiện thí nghiệm.",
    "formulas": [
      "$P = \\frac{k}{n}$ (xảy ra $k$ lần trong $n$ lần thử)."
    ],
    "formulaExplain": "Càng thử nhiều lần, xác suất thực nghiệm càng gần xác suất lí thuyết.",
    "conditions": "$n > 0$ và $0 \\le k \\le n$.",
    "example": {
      "prompt": "Tung đồng xu 20 lần, có 9 lần ngửa. Xác suất thực nghiệm ra ngửa là:",
      "solution": "$\\frac{9}{20} = 0{,}45$."
    },
    "method": [
      "Ghi kết quả dưới dạng phân số tối giản hoặc số thập phân."
    ],
    "commonErrors": [
      "Đảo ngược tử số và mẫu số."
    ],
    "examTraps": [
      "Hỏi \"sự kiện KHÔNG xảy ra\" thì lấy $n - k$ chia cho $n$."
    ],
    "memoryTip": "Số lần xảy ra chia Tổng số lần thử.",
    "selfCheck": {
      "question": "Gieo xúc xắc 50 lần, có 10 lần ra mặt 6. Xác suất thực nghiệm ra mặt 6 là:",
      "options": {
        "A": "1/6",
        "B": "1/5",
        "C": "1/10",
        "D": "5/1"
      },
      "answer": "B",
      "explanation": "$\\frac{10}{50} = \\frac{1}{5}$."
    },
    "related": []
  },
  {
    "id": "toan_7_so_va_dai_so_so_huu_ti_q",
    "subject": "toan",
    "grade": 7,
    "category": "Số và Đại số",
    "subcategory": "Số và Đại số",
    "name": "Số hữu tỉ Q",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Số hữu tỉ Q.",
      "Vận dụng chính xác Số hữu tỉ Q để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Số hữu tỉ là số viết được dưới dạng phân số $\\frac{a}{b}$ với $a, b \\in \\mathbb{Z}$ và $b \\neq 0$. Tập hợp các số hữu tỉ kí hiệu là $\\mathbb{Q}$.",
    "formulas": [
      "Cộng, trừ: $\\frac{a}{m} \\pm \\frac{b}{m} = \\frac{a \\pm b}{m}$",
      "Nhân: $\\frac{a}{b} \\cdot \\frac{c}{d} = \\frac{ac}{bd}$; Chia: $\\frac{a}{b} : \\frac{c}{d} = \\frac{a}{b} \\cdot \\frac{d}{c}$",
      "Lũy thừa: $x^m \\cdot x^n = x^{m+n}$; $x^m : x^n = x^{m-n}$; $(x^m)^n = x^{m \\cdot n}$"
    ],
    "formulaExplain": "Mọi số nguyên, số thập phân hữu hạn và số thập phân vô hạn tuần hoàn đều là số hữu tỉ.",
    "conditions": "Mẫu số luôn khác $0$; khi chia phân số thì phân số chia phải khác $0$.",
    "example": {
      "prompt": "Tính: $-\\frac{2}{3} + \\frac{5}{6}$.",
      "solution": "$-\\frac{2}{3} + \\frac{5}{6} = -\\frac{4}{6} + \\frac{5}{6} = \\frac{1}{6}$."
    },
    "method": [
      "Đưa số thập phân, hỗn số về phân số tối giản.",
      "Quy đồng mẫu dương trước khi cộng/trừ hoặc so sánh."
    ],
    "commonErrors": [
      "Quên đổi dấu khi bỏ ngoặc có dấu trừ phía trước.",
      "Nhầm $(-2)^2 = 4$ với $-2^2 = -4$."
    ],
    "examTraps": [
      "Số hữu tỉ âm lớn hơn hay nhỏ hơn phải xét cả dấu và giá trị tuyệt đối: $-\\frac{1}{2} > -\\frac{3}{4}$."
    ],
    "memoryTip": "Mũ chẵn giữ dấu cộng nếu có ngoặc: $(-a)^2 = a^2$.",
    "selfCheck": {
      "question": "Số nào sau đây KHÔNG phải là số hữu tỉ?",
      "options": {
        "A": "-3,5",
        "B": "0,(3)",
        "C": "2/7",
        "D": "√2"
      },
      "answer": "D",
      "explanation": "$\\sqrt{2}$ là số thập phân vô hạn không tuần hoàn (số vô tỉ)."
    },
    "related": []
  },
  {
    "id": "toan_7_so_va_dai_so_so_vo_ti",
    "subject": "toan",
    "grade": 7,
    "category": "Số và Đại số",
    "subcategory": "Số và Đại số",
    "name": "Số vô tỉ",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Số vô tỉ.",
      "Vận dụng chính xác Số vô tỉ để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Số vô tỉ là số viết được dưới dạng số thập phân vô hạn không tuần hoàn. Tập hợp các số vô tỉ kí hiệu là $\\mathbb{I}$.",
    "formulas": [
      "Ví dụ điển hình: $\\sqrt{2} \\approx 1{,}41421356\\dots$, $\\sqrt{3} \\approx 1{,}7320508\\dots$, $\\pi \\approx 3{,}1415926\\dots$"
    ],
    "formulaExplain": "Số vô tỉ không thể biểu diễn thành phân số $\\frac{a}{b}$ với $a, b \\in \\mathbb{Z}, b \\neq 0$.",
    "conditions": "Nếu số nguyên dương $n$ không phải là số chính phương thì $\\sqrt{n}$ là số vô tỉ.",
    "example": {
      "prompt": "Trong các số $\\sqrt{9}; \\sqrt{5}; 0{,}25; -\\frac{4}{3}$, số nào là số vô tỉ?",
      "solution": "Vì $\\sqrt{9} = 3$ hữu tỉ, nên chỉ có $\\sqrt{5}$ là số vô tỉ."
    },
    "method": [
      "Rút gọn căn thức trước khi kết luận.",
      "Phân biệt rõ vô hạn tuần hoàn (hữu tỉ) và vô hạn không tuần hoàn (vô tỉ)."
    ],
    "commonErrors": [
      "Thấy có dấu căn $\\sqrt{}$ là vội kết luận số vô tỉ (ví dụ $\\sqrt{16} = 4$ là số hữu tỉ)."
    ],
    "examTraps": [
      "$\\pi$ không bằng $3{,}14$; $3{,}14$ chỉ là giá trị gần đúng."
    ],
    "memoryTip": "Căn ra số nguyên → hữu tỉ; căn lẻ vô tận không lặp → vô tỉ.",
    "selfCheck": {
      "question": "Số nào sau đây là số vô tỉ?",
      "options": {
        "A": "√16",
        "B": "√7",
        "C": "0,(12)",
        "D": "-5/9"
      },
      "answer": "B",
      "explanation": "7 không phải số chính phương nên $\\sqrt{7}$ là số vô tỉ."
    },
    "related": []
  },
  {
    "id": "toan_7_so_va_dai_so_can_bac_hai_so_hoc",
    "subject": "toan",
    "grade": 7,
    "category": "Số và Đại số",
    "subcategory": "Số và Đại số",
    "name": "Căn bậc hai số học",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Căn bậc hai số học.",
      "Vận dụng chính xác Căn bậc hai số học để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Căn bậc hai số học của một số không âm $a$ là số không âm $x$ sao cho $x^2 = a$, kí hiệu là $\\sqrt{a}$.",
    "formulas": [
      "$x = \\sqrt{a} \\iff x \\ge 0$ và $x^2 = a$",
      "Với $a \\ge 0$: $(\\sqrt{a})^2 = a$ và $\\sqrt{a^2} = |a|$"
    ],
    "formulaExplain": "Mỗi số dương $a$ có duy nhất một căn bậc hai số học là $\\sqrt{a} > 0$; số $0$ có căn bậc hai số học là $0$.",
    "conditions": "Biểu thức dưới dấu căn bắt buộc không âm ($a \\ge 0$).",
    "example": {
      "prompt": "Tính $\\sqrt{49} - \\sqrt{0{,}25}$.",
      "solution": "$\\sqrt{49} - \\sqrt{0{,}25} = 7 - 0{,}5 = 6{,}5$."
    },
    "method": [
      "Đưa biểu thức trong căn về dạng bình phương của một số không âm rồi khai phương."
    ],
    "commonErrors": [
      "Viết sai $\\sqrt{9} = \\pm 3$ (căn bậc hai số học luôn không âm, chỉ bằng $3$)."
    ],
    "examTraps": [
      "Số âm không có căn bậc hai số học."
    ],
    "memoryTip": "Căn bậc hai số học: luôn $\\ge 0$, không bao giờ lấy dấu âm.",
    "selfCheck": {
      "question": "Giá trị của $\\sqrt{64}$ là:",
      "options": {
        "A": "-8",
        "B": "±8",
        "C": "8",
        "D": "32"
      },
      "answer": "C",
      "explanation": "Vì $8 \\ge 0$ và $8^2 = 64$ nên $\\sqrt{64} = 8$."
    },
    "related": []
  },
  {
    "id": "toan_7_so_va_dai_so_so_thuc_r",
    "subject": "toan",
    "grade": 7,
    "category": "Số và Đại số",
    "subcategory": "Số và Đại số",
    "name": "Số thực R",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Số thực R.",
      "Vận dụng chính xác Số thực R để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Số thực là tên gọi chung cho cả số hữu tỉ và số vô tỉ. Tập hợp số thực kí hiệu là $\\mathbb{R} = \\mathbb{Q} \\cup \\mathbb{I}$.",
    "formulas": [
      "Quan hệ tập hợp: $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}$",
      "Số đối của $a$ là $-a$; hai số thực luôn so sánh được trên trục số"
    ],
    "formulaExplain": "Mỗi số thực được biểu diễn bởi đúng một điểm trên trục số và ngược lại (trục số thực lấp đầy).",
    "conditions": "Quy tắc tính toán trên $\\mathbb{R}$ giống hoàn toàn trên $\\mathbb{Q}$.",
    "example": {
      "prompt": "Sắp xếp tăng dần: $-\\sqrt{2}; 0; -1; \\frac{1}{2}$.",
      "solution": "Vì $-\\sqrt{2} \\approx -1{,}41 < -1 < 0 < 0{,}5$ nên thứ tự là $-\\sqrt{2} < -1 < 0 < \\frac{1}{2}$."
    },
    "method": [
      "Đổi các số thực về dạng thập phân gần đúng để so sánh nhanh."
    ],
    "commonErrors": [
      "Nhầm thứ tự của hai số âm: số nào có giá trị tuyệt đối lớn hơn thì nhỏ hơn."
    ],
    "examTraps": [
      "Giao của $\\mathbb{Q}$ và $\\mathbb{I}$ là tập rỗng ($\\mathbb{Q} \\cap \\mathbb{I} = \\varnothing$)."
    ],
    "memoryTip": "Số thực = Hữu tỉ + Vô tỉ; lấp đầy mọi điểm trên trục số.",
    "selfCheck": {
      "question": "Khẳng định nào đúng?",
      "options": {
        "A": "Mọi số thực đều là số hữu tỉ",
        "B": "Số 0 là số vô tỉ",
        "C": "Q là tập con của R",
        "D": "Z không thuộc R"
      },
      "answer": "C",
      "explanation": "$\\mathbb{R}$ gồm cả số hữu tỉ và vô tỉ nên $\\mathbb{Q} \\subset \\mathbb{R}$."
    },
    "related": []
  },
  {
    "id": "toan_7_so_va_dai_so_gia_tri_tuyet_doi",
    "subject": "toan",
    "grade": 7,
    "category": "Số và Đại số",
    "subcategory": "Số và Đại số",
    "name": "Giá trị tuyệt đối",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Giá trị tuyệt đối.",
      "Vận dụng chính xác Giá trị tuyệt đối để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Giá trị tuyệt đối của số thực $x$, kí hiệu $|x|$, là khoảng cách từ điểm $x$ đến điểm $0$ trên trục số.",
    "formulas": [
      "$|x| = x$ nếu $x \\ge 0$; $|x| = -x$ nếu $x < 0$",
      "Luôn có $|x| \\ge 0$ và $|-x| = |x|$"
    ],
    "formulaExplain": "Phương trình $|x| = a$ với $a > 0$ cho hai nghiệm $x = a$ hoặc $x = -a$.",
    "conditions": "Nếu $a < 0$ thì $|x| = a$ vô nghiệm.",
    "example": {
      "prompt": "Tìm $x$ biết $|x - 2| = 5$.",
      "solution": "Ta có $x - 2 = 5 \\Rightarrow x = 7$ hoặc $x - 2 = -5 \\Rightarrow x = -3$."
    },
    "method": [
      "Cô lập biểu thức chứa giá trị tuyệt đối về một vế.",
      "Xét dấu vế còn lại rồi chia hai trường hợp."
    ],
    "commonErrors": [
      "Chỉ giải 1 trường hợp $x - 2 = 5$ và bỏ sót trường hợp âm."
    ],
    "examTraps": [
      "Biểu thức nhỏ nhất của $|x - a| + b$ luôn bằng $b$, đạt được khi $x = a$."
    ],
    "memoryTip": "Giá trị tuyệt đối là khoảng cách nên không bao giờ âm.",
    "selfCheck": {
      "question": "Giá trị của $|-3{,}5| - |1{,}5|$ là:",
      "options": {
        "A": "-5",
        "B": "-2",
        "C": "2",
        "D": "5"
      },
      "answer": "C",
      "explanation": "$3{,}5 - 1{,}5 = 2$."
    },
    "related": []
  },
  {
    "id": "toan_7_so_va_dai_so_ti_le_thuc",
    "subject": "toan",
    "grade": 7,
    "category": "Số và Đại số",
    "subcategory": "Số và Đại số",
    "name": "Tỉ lệ thức",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Tỉ lệ thức.",
      "Vận dụng chính xác Tỉ lệ thức để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Tỉ lệ thức là đẳng thức giữa hai tỉ số: $\\frac{a}{b} = \\frac{c}{d}$ (hay $a : b = c : d$).",
    "formulas": [
      "Tính chất cơ bản: $\\frac{a}{b} = \\frac{c}{d} \\iff ad = bc$",
      "Tìm một số hạng: $a = \\frac{bc}{d}$"
    ],
    "formulaExplain": "Từ đẳng thức $ad = bc$ (với $a, b, c, d \\neq 0$), ta lập được 4 tỉ lệ thức khác nhau.",
    "conditions": "Các mẫu số (số chia) phải khác $0$.",
    "example": {
      "prompt": "Tìm $x$ biết $\\frac{x}{6} = \\frac{4}{3}$.",
      "solution": "$3x = 6 \\cdot 4 = 24 \\Rightarrow x = 8$."
    },
    "method": [
      "Nhân chéo để đưa về phương trình tích đơn giản.",
      "Giải tìm ẩn và kiểm tra điều kiện mẫu khác $0$."
    ],
    "commonErrors": [
      "Nhân ngang thay vì nhân chéo."
    ],
    "examTraps": [
      "Khi lập tỉ lệ thức từ tích $ad = bc$, phải kiểm tra $a, b, c, d \\neq 0$."
    ],
    "memoryTip": "Tích ngoại tỉ bằng tích trung tỉ: nhân chéo là ra.",
    "selfCheck": {
      "question": "Từ $\\frac{x}{5} = \\frac{6}{10}$, giá trị $x$ là:",
      "options": {
        "A": "2",
        "B": "3",
        "C": "5",
        "D": "12"
      },
      "answer": "B",
      "explanation": "$x = \\frac{5 \\cdot 6}{10} = 3$."
    },
    "related": []
  },
  {
    "id": "toan_7_so_va_dai_so_day_ti_so_bang_nhau",
    "subject": "toan",
    "grade": 7,
    "category": "Số và Đại số",
    "subcategory": "Số và Đại số",
    "name": "Dãy tỉ số bằng nhau",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Dãy tỉ số bằng nhau.",
      "Vận dụng chính xác Dãy tỉ số bằng nhau để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Cho phép biến đổi từ hai hay nhiều tỉ số bằng nhau để tính tổng hoặc hiệu các đại lượng tương ứng.",
    "formulas": [
      "$\\frac{a}{b} = \\frac{c}{d} = \\frac{a+c}{b+d} = \\frac{a-c}{b-d}$",
      "$\\frac{x}{a} = \\frac{y}{b} = \\frac{z}{c} = \\frac{x+y+z}{a+b+c}$"
    ],
    "formulaExplain": "Tỉ số giữ nguyên giá trị khi cộng hoặc trừ tương ứng các tử số và các mẫu số.",
    "conditions": "Tổng/hiệu ở mẫu số sau khi biến đổi phải khác $0$.",
    "example": {
      "prompt": "Tìm $x, y$ biết $\\frac{x}{2} = \\frac{y}{3}$ và $x + y = 20$.",
      "solution": "$\\frac{x}{2} = \\frac{y}{3} = \\frac{x+y}{2+3} = \\frac{20}{5} = 4 \\Rightarrow x = 8, y = 12$."
    },
    "method": [
      "Lập dãy tỉ số bằng nhau.",
      "Cộng/trừ sao cho tử số khớp với giả thiết đề cho (thường nhân hệ số trước nếu có $2x - 3y$)."
    ],
    "commonErrors": [
      "Tử số làm $x + 2y$ nhưng mẫu số lại quên nhân 2 ở $b$."
    ],
    "examTraps": [
      "Với bài cho tích $xy = k$, không dùng cộng dãy tỉ số mà đặt $\\frac{x}{a} = \\frac{y}{b} = t$ rồi thế $x = at, y = bt$."
    ],
    "memoryTip": "Trên tử làm gì với $x, y$, dưới mẫu làm y hệt với $a, b$.",
    "selfCheck": {
      "question": "Biết $\\frac{x}{3} = \\frac{y}{5}$ và $y - x = 8$. Giá trị $x$ là:",
      "options": {
        "A": "12",
        "B": "20",
        "C": "4",
        "D": "15"
      },
      "answer": "A",
      "explanation": "$\\frac{y-x}{5-3} = \\frac{8}{2} = 4 \\Rightarrow x = 3 \\cdot 4 = 12$."
    },
    "related": []
  },
  {
    "id": "toan_7_so_va_dai_so_dai_luong_ti_le_thuan_va_ti_le_nghich",
    "subject": "toan",
    "grade": 7,
    "category": "Số và Đại số",
    "subcategory": "Số và Đại số",
    "name": "Đại lượng tỉ lệ thuận và tỉ lệ nghịch",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Đại lượng tỉ lệ thuận và tỉ lệ nghịch.",
      "Vận dụng chính xác Đại lượng tỉ lệ thuận và tỉ lệ nghịch để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Hai đại lượng tỉ lệ thuận khi $y = kx$ (cùng tăng/giảm); tỉ lệ nghịch khi $y = \\frac{a}{x}$ hay $xy = a$ (một tăng thì một giảm).",
    "formulas": [
      "Tỉ lệ thuận: $\\frac{y_1}{x_1} = \\frac{y_2}{x_2} = k$ và $\\frac{x_1}{x_2} = \\frac{y_1}{y_2}$",
      "Tỉ lệ nghịch: $x_1 y_1 = x_2 y_2 = a$ và $\\frac{x_1}{x_2} = \\frac{y_2}{y_1}$"
    ],
    "formulaExplain": "Hệ số tỉ lệ $k, a$ là hằng số khác $0$.",
    "conditions": "Xác định đúng mối quan hệ thực tế trước khi lập tỉ lệ (cùng khối lượng việc: số người và thời gian tỉ lệ nghịch).",
    "example": {
      "prompt": "4 công nhân làm xong việc trong 6 ngày. Hỏi 8 công nhân làm mất mấy ngày?",
      "solution": "Tỉ lệ nghịch: $4 \\cdot 6 = 8 \\cdot t \\Rightarrow t = 3$ ngày."
    },
    "method": [
      "Nhận diện thuận hay nghịch.",
      "Lập đúng công thức $\\frac{y}{x} = k$ hoặc $xy = a$ rồi giải."
    ],
    "commonErrors": [
      "Dùng nhầm công thức tỉ lệ thuận cho bài toán năng suất/thời gian."
    ],
    "examTraps": [
      "Nếu $y$ tỉ lệ thuận với $x$ theo hệ số $k$, thì $x$ tỉ lệ thuận với $y$ theo hệ số $\\frac{1}{k}$."
    ],
    "memoryTip": "Thuận thì chia bằng nhau ($y/x$); nghịch thì nhân bằng nhau ($xy$).",
    "selfCheck": {
      "question": "Cho $x, y$ tỉ lệ nghịch, biết $x = 3$ thì $y = 8$. Khi $x = 6$ thì $y$ bằng:",
      "options": {
        "A": "16",
        "B": "4",
        "C": "12",
        "D": "2"
      },
      "answer": "B",
      "explanation": "$a = 3 \\cdot 8 = 24 \\Rightarrow y = 24 / 6 = 4$."
    },
    "related": []
  },
  {
    "id": "toan_7_so_va_dai_so_da_thuc_mot_bien",
    "subject": "toan",
    "grade": 7,
    "category": "Số và Đại số",
    "subcategory": "Số và Đại số",
    "name": "Đa thức một biến",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Đa thức một biến.",
      "Vận dụng chính xác Đa thức một biến để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Đa thức một biến là tổng của những đơn thức có cùng một biến (ví dụ biến $x$). Bậc là số mũ lớn nhất của biến sau khi thu gọn.",
    "formulas": [
      "Sắp xếp theo lũy thừa giảm dần: $P(x) = a_n x^n + \\dots + a_1 x + a_0$ ($a_n \\neq 0$)",
      "Nghiệm của $P(x)$: giá trị $x = c$ thỏa mãn $P(c) = 0$"
    ],
    "formulaExplain": "$a_n$ là hệ số cao nhất, $a_0$ là hệ số tự do.",
    "conditions": "Bắt buộc thu gọn đa thức trước khi tìm bậc và hệ số cao nhất.",
    "example": {
      "prompt": "Kiểm tra $x = 2$ có là nghiệm của $P(x) = x^2 - 4$ không?",
      "solution": "$P(2) = 2^2 - 4 = 0$, nên $x = 2$ là nghiệm."
    },
    "method": [
      "Sắp xếp hai đa thức thẳng cột cùng bậc khi cộng, trừ.",
      "Nhân từng hạng tử khi nhân đa thức; đặt phép chia dọc khi chia đa thức."
    ],
    "commonErrors": [
      "Lấy nhầm hệ số cao nhất là số đứng đầu khi chưa sắp xếp lũy thừa giảm dần."
    ],
    "examTraps": [
      "Đa thức $x^2 + 1$ không có nghiệm thực vì $x^2 + 1 \\ge 1 > 0$."
    ],
    "memoryTip": "Hệ số cao nhất đi kèm bậc cao nhất, không phải số đứng đầu tiên.",
    "selfCheck": {
      "question": "Bậc của đa thức $Q(x) = 3x^2 - 5x^4 + 1$ là:",
      "options": {
        "A": "2",
        "B": "3",
        "C": "4",
        "D": "-5"
      },
      "answer": "C",
      "explanation": "Số mũ lớn nhất của $x$ là $4$."
    },
    "related": []
  },
  {
    "id": "toan_7_hinh_hoc_hinh_hop_chu_nhat",
    "subject": "toan",
    "grade": 7,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Hình hộp chữ nhật",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Hình hộp chữ nhật.",
      "Vận dụng chính xác Hình hộp chữ nhật để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Hình hộp chữ nhật có 6 mặt đều là hình chữ nhật, 8 đỉnh và 12 cạnh. Các kích thước gồm chiều dài $a$, chiều rộng $b$, chiều cao $h$.",
    "formulas": [
      "Diện tích xung quanh: $S_{xq} = 2(a + b)h$",
      "Thể tích: $V = a \\cdot b \\cdot h$"
    ],
    "formulaExplain": "Diện tích toàn phần: $S_{tp} = S_{xq} + 2ab$.",
    "conditions": "Các kích thước $a, b, h$ phải cùng đơn vị đo.",
    "example": {
      "prompt": "Tính thể tích bể nước dài $2$ m, rộng $1{,}5$ m, cao $1$ m.",
      "solution": "$V = 2 \\cdot 1{,}5 \\cdot 1 = 3\\text{ m}^3$."
    },
    "method": [
      "Đổi đơn vị đồng nhất.",
      "Xác định bài hỏi xung quanh (không nắp/có nắp) hay toàn phần."
    ],
    "commonErrors": [
      "Quên đổi đơn vị (cm sang m, lít sang dm³)."
    ],
    "examTraps": [
      "Bài toán sơn tường hoặc bể không nắp chỉ tính $S_{xq} + S_{\\text{đáy}}$, không cộng $2 S_{\\text{đáy}}$."
    ],
    "memoryTip": "1 dm³ = 1 lít; xung quanh = chu vi đáy × cao.",
    "selfCheck": {
      "question": "Diện tích xung quanh hình hộp chữ nhật $a=4, b=3, h=5$ (cm) là:",
      "options": {
        "A": "60 cm²",
        "B": "70 cm²",
        "C": "94 cm²",
        "D": "35 cm²"
      },
      "answer": "B",
      "explanation": "$S_{xq} = 2(4+3)\\cdot 5 = 70\\text{ cm}^2$."
    },
    "related": []
  },
  {
    "id": "toan_7_hinh_hoc_hinh_lap_phuong",
    "subject": "toan",
    "grade": 7,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Hình lập phương",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Hình lập phương.",
      "Vận dụng chính xác Hình lập phương để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Hình lập phương là hình hộp chữ nhật đặc biệt có 6 mặt đều là hình vuông bằng nhau, cạnh bằng $a$.",
    "formulas": [
      "Diện tích xung quanh: $S_{xq} = 4a^2$; Toàn phần: $S_{tp} = 6a^2$",
      "Thể tích: $V = a^3$"
    ],
    "formulaExplain": "Mọi cạnh của hình lập phương đều bằng $a$.",
    "conditions": "Độ dài cạnh $a > 0$, thống nhất đơn vị.",
    "example": {
      "prompt": "Tính $V$ và $S_{tp}$ hình lập phương cạnh $3$ cm.",
      "solution": "$V = 3^3 = 27\\text{ cm}^3$; $S_{tp} = 6 \\cdot 3^2 = 54\\text{ cm}^2$."
    },
    "method": [
      "Xác định độ dài cạnh $a$ từ diện tích 1 mặt ($a = \\sqrt{S_{\\text{mặt}}}$) nếu đề chưa cho trực tiếp."
    ],
    "commonErrors": [
      "Nhầm lẫn giữa $S_{xq} = 4a^2$ và $S_{tp} = 6a^2$."
    ],
    "examTraps": [
      "Khi tăng cạnh gấp $k$ lần thì diện tích tăng $k^2$ lần, thể tích tăng $k^3$ lần."
    ],
    "memoryTip": "4 mặt bên → $4a^2$; đủ 6 mặt → $6a^2$; thể tích → $a^3$.",
    "selfCheck": {
      "question": "Thể tích hình lập phương có diện tích 1 mặt bằng 16 cm² là:",
      "options": {
        "A": "64 cm³",
        "B": "96 cm³",
        "C": "48 cm³",
        "D": "32 cm³"
      },
      "answer": "A",
      "explanation": "Cạnh $a = \\sqrt{16} = 4$ cm nên $V = 4^3 = 64\\text{ cm}^3$."
    },
    "related": []
  },
  {
    "id": "toan_7_hinh_hoc_lang_tru_dung",
    "subject": "toan",
    "grade": 7,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Lăng trụ đứng",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Lăng trụ đứng.",
      "Vận dụng chính xác Lăng trụ đứng để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Hình lăng trụ đứng tam giác (hoặc tứ giác) có hai mặt đáy song song và bằng nhau, các mặt bên đều là hình chữ nhật vuông góc với đáy.",
    "formulas": [
      "Diện tích xung quanh: $S_{xq} = C_{\\text{đáy}} \\cdot h$",
      "Thể tích: $V = S_{\\text{đáy}} \\cdot h$"
    ],
    "formulaExplain": "$C_{\\text{đáy}}$ là chu vi đáy, $S_{\\text{đáy}}$ là diện tích một mặt đáy, $h$ là chiều cao (cạnh bên).",
    "conditions": "Chiều cao lăng trụ đứng chính là độ dài cạnh bên.",
    "example": {
      "prompt": "Lăng trụ đứng tam giác có $S_{\\text{đáy}} = 12\\text{ cm}^2$, chiều cao $10$ cm. Tính thể tích.",
      "solution": "$V = 12 \\cdot 10 = 120\\text{ cm}^3$."
    },
    "method": [
      "Tách riêng bước tính chu vi/diện tích mặt đáy rồi nhân với chiều cao $h$."
    ],
    "commonErrors": [
      "Lấy nhầm cạnh bên của tam giác đáy làm chiều cao của cả lăng trụ."
    ],
    "examTraps": [
      "Với lăng trụ đáy tam giác vuông, $S_{\\text{đáy}} = \\frac{1}{2} ab$ (quên chia 2 là sai)."
    ],
    "memoryTip": "Mọi hình lăng trụ đứng đều chung công thức: Đáy × Cao.",
    "selfCheck": {
      "question": "Lăng trụ đứng có chu vi đáy 15 cm, cao 8 cm. Diện tích xung quanh là:",
      "options": {
        "A": "60 cm²",
        "B": "120 cm²",
        "C": "23 cm²",
        "D": "240 cm²"
      },
      "answer": "B",
      "explanation": "$S_{xq} = 15 \\cdot 8 = 120\\text{ cm}^2$."
    },
    "related": []
  },
  {
    "id": "toan_7_hinh_hoc_goc_ke_bu",
    "subject": "toan",
    "grade": 7,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Góc kề bù",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Góc kề bù.",
      "Vận dụng chính xác Góc kề bù để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Hai góc kề bù là hai góc có một cạnh chung, hai cạnh còn lại là hai tia đối nhau (vừa kề nhau, vừa bù nhau).",
    "formulas": [
      "$\\widehat{xOy} + \\widehat{yOz} = 180^\\circ$ (với $Ox, Oz$ đối nhau)"
    ],
    "formulaExplain": "Tổng số đo hai góc kề bù luôn bằng góc bẹt $180^\\circ$.",
    "conditions": "Phải có đủ hai yếu tố: một cạnh chung và hai cạnh kia đối nhau.",
    "example": {
      "prompt": "Hai góc kề bù có một góc bằng $65^\\circ$. Tính góc còn lại.",
      "solution": "Góc còn lại bằng $180^\\circ - 65^\\circ = 115^\\circ$."
    },
    "method": [
      "Xác định ba điểm thẳng hàng để nhận diện hai tia đối nhau."
    ],
    "commonErrors": [
      "Nhầm hai góc phụ nhau (tổng $90^\\circ$) với bù nhau (tổng $180^\\circ$)."
    ],
    "examTraps": [
      "Hai góc có tổng $180^\\circ$ nhưng không chung cạnh chỉ gọi là hai góc bù nhau, không kề bù."
    ],
    "memoryTip": "Phụ 90 — Bù 180.",
    "selfCheck": {
      "question": "Góc kề bù với góc $128^\\circ$ có số đo là:",
      "options": {
        "A": "52°",
        "B": "62°",
        "C": "38°",
        "D": "232°"
      },
      "answer": "A",
      "explanation": "$180^\\circ - 128^\\circ = 52^\\circ$."
    },
    "related": []
  },
  {
    "id": "toan_7_hinh_hoc_goc_doi_dinh",
    "subject": "toan",
    "grade": 7,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Góc đối đỉnh",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Góc đối đỉnh.",
      "Vận dụng chính xác Góc đối đỉnh để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Hai góc đối đỉnh là hai góc mà mỗi cạnh của góc này là tia đối của một cạnh của góc kia (tạo bởi hai đường thẳng cắt nhau).",
    "formulas": [
      "Tính chất: Hai góc đối đỉnh thì **bằng nhau**"
    ],
    "formulaExplain": "Hai đường thẳng cắt nhau tạo thành 2 cặp góc đối đỉnh.",
    "conditions": "Cần có đủ 2 đường thẳng thẳng hàng cắt nhau tại đỉnh chung.",
    "example": {
      "prompt": "Hai đường thẳng $xx', yy'$ cắt nhau tại $O$, biết $\\widehat{xOy} = 40^\\circ$. Tính $\\widehat{x'Oy'}$.",
      "solution": "Vì đối đỉnh nên $\\widehat{x'Oy'} = \\widehat{xOy} = 40^\\circ$."
    },
    "method": [
      "Chỉ ra hai cặp tia đối nhau trước khi suy ra hai góc đối đỉnh bằng nhau."
    ],
    "commonErrors": [
      "Ngộ nhận mọi hai góc bằng nhau chung đỉnh đều là đối đỉnh."
    ],
    "examTraps": [
      "Hai tia phân giác của hai góc đối đỉnh là hai tia đối nhau."
    ],
    "memoryTip": "Đối đỉnh → Bằng nhau (chữ X).",
    "selfCheck": {
      "question": "Hai đường thẳng cắt nhau tạo thành một góc $70^\\circ$. Số đo góc đối đỉnh với nó là:",
      "options": {
        "A": "20°",
        "B": "110°",
        "C": "70°",
        "D": "140°"
      },
      "answer": "C",
      "explanation": "Hai góc đối đỉnh luôn bằng nhau."
    },
    "related": []
  },
  {
    "id": "toan_7_hinh_hoc_tia_phan_giac",
    "subject": "toan",
    "grade": 7,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Tia phân giác",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Tia phân giác.",
      "Vận dụng chính xác Tia phân giác để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Tia phân giác của một góc là tia nằm trong góc đó và tạo với hai cạnh của góc hai góc bằng nhau.",
    "formulas": [
      "$\\widehat{xOt} = \\widehat{tOy} = \\frac{\\widehat{xOy}}{2}$"
    ],
    "formulaExplain": "Tia phân giác chia đôi số đo góc ban đầu.",
    "conditions": "Tia $Ot$ phải nằm giữa hai tia $Ox, Oy$.",
    "example": {
      "prompt": "Cho $\\widehat{xOy} = 80^\\circ$, tia $Ot$ là phân giác. Tính $\\widehat{xOt}$.",
      "solution": "$\\widehat{xOt} = \\frac{80^\\circ}{2} = 40^\\circ$."
    },
    "method": [
      "Chứng minh tia nằm trong góc và chia góc thành hai phần bằng nhau."
    ],
    "commonErrors": [
      "Quên điều kiện tia nằm giữa khi chứng minh ngược."
    ],
    "examTraps": [
      "Tia phân giác của hai góc kề bù luôn vuông góc với nhau ($90^\\circ$)."
    ],
    "memoryTip": "Phân giác kề bù → luôn vuông góc $90^\\circ$.",
    "selfCheck": {
      "question": "Góc tạo bởi hai tia phân giác của hai góc kề bù bằng:",
      "options": {
        "A": "45°",
        "B": "90°",
        "C": "120°",
        "D": "180°"
      },
      "answer": "B",
      "explanation": "$\\frac{1}{2} \\cdot 180^\\circ = 90^\\circ$."
    },
    "related": []
  },
  {
    "id": "toan_7_hinh_hoc_duong_thang_song_song",
    "subject": "toan",
    "grade": 7,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Đường thẳng song song",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Đường thẳng song song.",
      "Vận dụng chính xác Đường thẳng song song để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Hai đường thẳng song song là hai đường thẳng phân biệt không có điểm chung.",
    "formulas": [
      "Dấu hiệu nhận biết: cặp góc **so le trong** bằng nhau, hoặc **đồng vị** bằng nhau, hoặc **trong cùng phía** bù nhau ($180^\\circ$)"
    ],
    "formulaExplain": "Ngược lại, nếu $a \\parallel b$ thì các cặp góc trên đều thỏa mãn tính chất tương ứng.",
    "conditions": "Xác định đúng vị trí góc tạo bởi một cát tuyến cắt hai đường thẳng.",
    "example": {
      "prompt": "Nếu đường thẳng $c$ cắt $a, b$ tạo cặp góc đồng vị bằng nhau và đều bằng $60^\\circ$ thì:",
      "solution": "Ta suy ra $a \\parallel b$."
    },
    "method": [
      "Gọi tên đúng cặp góc (so le trong / đồng vị / trong cùng phía).",
      "Hai đường thẳng cùng vuông góc với đường thẳng thứ ba thì song song với nhau."
    ],
    "commonErrors": [
      "Ghi nhầm trong cùng phía bằng nhau (đúng là tổng bằng $180^\\circ$)."
    ],
    "examTraps": [
      "Không được dùng tính chất song song khi đề chưa chứng minh song song."
    ],
    "memoryTip": "So le trong (chữ Z) bằng — Đồng vị (chữ F) bằng — Trong cùng phía (chữ U) cộng bằng 180°.",
    "selfCheck": {
      "question": "Hai đường thẳng song song bị cắt bởi cát tuyến. Hai góc trong cùng phía có tổng là:",
      "options": {
        "A": "90°",
        "B": "120°",
        "C": "180°",
        "D": "360°"
      },
      "answer": "C",
      "explanation": "Hai góc trong cùng phía bù nhau nên tổng bằng $180^\\circ$."
    },
    "related": []
  },
  {
    "id": "toan_7_hinh_hoc_tien_de_euclid",
    "subject": "toan",
    "grade": 7,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Tiên đề Euclid",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Tiên đề Euclid.",
      "Vận dụng chính xác Tiên đề Euclid để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Qua một điểm nằm ngoài một đường thẳng chỉ có **duy nhất một** đường thẳng song song với đường thẳng đó.",
    "formulas": [
      "Hệ quả: Nếu $a \\parallel c$ và $b \\parallel c$ thì $a \\parallel b$ (với $a, b$ phân biệt)"
    ],
    "formulaExplain": "Tiên đề Euclid là nền tảng của hình học phẳng và chứng minh định lí tổng ba góc tam giác.",
    "conditions": "Điểm đang xét phải nằm ngoài đường thẳng ban đầu.",
    "example": {
      "prompt": "Nếu $a \\parallel b$ và $d \\perp a$ thì $d$ có vuông góc với $b$ không?",
      "solution": "Có, vì hai góc đồng vị bằng nhau nên đều bằng $90^\\circ$."
    },
    "method": [
      "Áp dụng để chứng minh ba điểm thẳng hàng (hai đường thẳng qua 1 điểm cùng song song với đường thứ 3 thì trùng nhau)."
    ],
    "commonErrors": [
      "Quên điều kiện hai đường thẳng phân biệt khi phát biểu hệ quả."
    ],
    "examTraps": [
      "Từ tính chất vuông góc với 1 trong 2 đường song song suy ra vuông góc với đường còn lại."
    ],
    "memoryTip": "Qua 1 điểm ngoài đường thẳng → chỉ duy nhất 1 đường song song.",
    "selfCheck": {
      "question": "Qua một điểm nằm ngoài đường thẳng $d$, vẽ được bao nhiêu đường thẳng song song với $d$?",
      "options": {
        "A": "0",
        "B": "1",
        "C": "2",
        "D": "Vô số"
      },
      "answer": "B",
      "explanation": "Theo tiên đề Euclid chỉ có duy nhất 1 đường thẳng."
    },
    "related": []
  },
  {
    "id": "toan_7_hinh_hoc_tong_ba_goc_trong_tam_giac",
    "subject": "toan",
    "grade": 7,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Tổng ba góc trong tam giác",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Tổng ba góc trong tam giác.",
      "Vận dụng chính xác Tổng ba góc trong tam giác để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Tổng số đo ba góc trong một tam giác luôn bằng $180^\\circ$.",
    "formulas": [
      "$\\widehat{A} + \\widehat{B} + \\widehat{C} = 180^\\circ$",
      "Góc ngoài của tam giác bằng tổng hai góc trong không kề với nó: $\\widehat{ACx} = \\widehat{A} + \\widehat{B}$"
    ],
    "formulaExplain": "Trong tam giác vuông, hai góc nhọn phụ nhau ($\\widehat{B} + \\widehat{C} = 90^\\circ$).",
    "conditions": "Áp dụng cho mọi tam giác phẳng.",
    "example": {
      "prompt": "Cho $\\triangle ABC$ có $\\widehat{A} = 50^\\circ, \\widehat{B} = 60^\\circ$. Tính $\\widehat{C}$.",
      "solution": "$\\widehat{C} = 180^\\circ - (50^\\circ + 60^\\circ) = 70^\\circ$."
    },
    "method": [
      "Dùng góc ngoài để tính nhanh mà không cần trừ 2 lần qua góc kề bù."
    ],
    "commonErrors": [
      "Nhầm góc ngoài bằng góc kề bù với nó."
    ],
    "examTraps": [
      "Góc ngoài tại mỗi đỉnh luôn lớn hơn mỗi góc trong không kề với nó."
    ],
    "memoryTip": "Trong tam giác: cộng lại = 180°; góc ngoài = 2 góc trong xa.",
    "selfCheck": {
      "question": "Một tam giác vuông có một góc nhọn bằng $35^\\circ$. Góc nhọn còn lại là:",
      "options": {
        "A": "45°",
        "B": "55°",
        "C": "65°",
        "D": "145°"
      },
      "answer": "B",
      "explanation": "$90^\\circ - 35^\\circ = 55^\\circ$."
    },
    "related": []
  },
  {
    "id": "toan_7_hinh_hoc_cac_truong_hop_bang_nhau_cua_tam_giac",
    "subject": "toan",
    "grade": 7,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Các trường hợp bằng nhau của tam giác",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Các trường hợp bằng nhau của tam giác.",
      "Vận dụng chính xác Các trường hợp bằng nhau của tam giác để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Hai tam giác bằng nhau nếu các cạnh tương ứng bằng nhau và các góc tương ứng bằng nhau.",
    "formulas": [
      "3 trường hợp thường: c.c.c, c.g.c (góc xen giữa), g.c.g (cạnh xen giữa)",
      "Tam giác vuông thêm: cạnh huyền – góc nhọn, cạnh huyền – cạnh góc vuông"
    ],
    "formulaExplain": "Viết đúng thứ tự các đỉnh tương ứng: $\\triangle ABC = \\triangle DEF$.",
    "conditions": "Với c.g.c, góc bắt buộc phải xen giữa 2 cạnh đang xét.",
    "example": {
      "prompt": "Cho $AB = DE, \\widehat{B} = \\widehat{E}, BC = EF$. Hai tam giác bằng nhau theo trường hợp nào?",
      "solution": "$\\triangle ABC = \\triangle DEF$ (c.g.c)."
    },
    "method": [
      "Liệt kê rõ 3 yếu tố bằng nhau và giải thích lý do (giả thiết, cạnh chung, đối đỉnh...)."
    ],
    "commonErrors": [
      "Áp dụng sai trường hợp c.c.g (không có trường hợp này cho tam giác thường)."
    ],
    "examTraps": [
      "Viết lệch thứ tự đỉnh dẫn đến suy ra nhầm cạnh/góc tương ứng."
    ],
    "memoryTip": "Không có c.c.g cho tam giác thường — chỉ có c.g.c!",
    "selfCheck": {
      "question": "Trường hợp nào sau đây KHÔNG chứng minh được hai tam giác thường bằng nhau?",
      "options": {
        "A": "c.c.c",
        "B": "c.g.c",
        "C": "g.c.g",
        "D": "g.g.g"
      },
      "answer": "D",
      "explanation": "Ba góc bằng nhau chỉ cho hai tam giác đồng dạng, không chắc bằng nhau."
    },
    "related": []
  },
  {
    "id": "toan_7_hinh_hoc_tam_giac_can",
    "subject": "toan",
    "grade": 7,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Tam giác cân",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Tam giác cân.",
      "Vận dụng chính xác Tam giác cân để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Tam giác cân là tam giác có hai cạnh bằng nhau. Tam giác đều có ba cạnh bằng nhau (mỗi góc $60^\\circ$).",
    "formulas": [
      "Trong $\\triangle ABC$ cân tại $A$: $AB = AC$ và $\\widehat{B} = \\widehat{C} = \\frac{180^\\circ - \\widehat{A}}{2}$",
      "Góc ở đỉnh: $\\widehat{A} = 180^\\circ - 2\\widehat{B}$"
    ],
    "formulaExplain": "Tam giác vuông cân có hai góc nhọn đều bằng $45^\\circ$.",
    "conditions": "Chứng minh cân cần 2 cạnh bằng nhau hoặc 2 góc bằng nhau.",
    "example": {
      "prompt": "Tam giác cân có góc ở đỉnh bằng $80^\\circ$. Tính góc ở đáy.",
      "solution": "$\\widehat{B} = \\widehat{C} = \\frac{180^\\circ - 80^\\circ}{2} = 50^\\circ$."
    },
    "method": [
      "Muốn chứng minh tam giác đều: chứng minh tam giác cân có một góc $60^\\circ$."
    ],
    "commonErrors": [
      "Không xét đủ 2 trường hợp khi đề chỉ nói \"một góc bằng $80^\\circ$\" (có thể là góc đỉnh hoặc góc đáy)."
    ],
    "examTraps": [
      "Trong tam giác cân, đường trung tuyến xuất phát từ đỉnh đồng thời là phân giác, đường cao, trung trực."
    ],
    "memoryTip": "Tam giác cân + 1 góc $60^\\circ$ = Tam giác đều.",
    "selfCheck": {
      "question": "Tam giác cân có góc ở đáy bằng $65^\\circ$ thì góc ở đỉnh bằng:",
      "options": {
        "A": "50°",
        "B": "65°",
        "C": "115°",
        "D": "55°"
      },
      "answer": "A",
      "explanation": "$180^\\circ - 2 \\cdot 65^\\circ = 50^\\circ$."
    },
    "related": []
  },
  {
    "id": "toan_7_hinh_hoc_duong_trung_truc",
    "subject": "toan",
    "grade": 7,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Đường trung trực",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Đường trung trực.",
      "Vận dụng chính xác Đường trung trực để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Đường trung trực của một đoạn thẳng là đường thẳng vuông góc với đoạn thẳng đó tại trung điểm của nó.",
    "formulas": [
      "$M$ nằm trên trung trực của $AB \\iff MA = MB$"
    ],
    "formulaExplain": "Mọi điểm cách đều hai đầu mút $A, B$ đều thuộc đường trung trực của $AB$.",
    "conditions": "Cần đủ 2 yếu tố: đi qua trung điểm VÀ vuông góc với $AB$.",
    "example": {
      "prompt": "Điểm $M$ nằm trên trung trực của $AB$, biết $MA = 5$ cm. Tính $MB$.",
      "solution": "Vì $M$ thuộc trung trực của $AB$ nên $MB = MA = 5$ cm."
    },
    "method": [
      "Để chứng minh $MN$ là trung trực của $AB$, chỉ cần chứng minh $MA = MB$ và $NA = NB$."
    ],
    "commonErrors": [
      "Chỉ thấy vuông góc mà quên yếu tố đi qua trung điểm."
    ],
    "examTraps": [
      "Đường trung trực không bắt buộc đi qua đỉnh đối diện của tam giác (trừ tam giác cân)."
    ],
    "memoryTip": "Trung trực = cách đều 2 đầu mút ($MA = MB$).",
    "selfCheck": {
      "question": "Điểm nằm trên đường trung trực của đoạn thẳng $CD$ thì:",
      "options": {
        "A": "Cách đều C và D",
        "B": "Thuộc đoạn CD",
        "C": "Tạo góc 60°",
        "D": "Gấp đôi CD"
      },
      "answer": "A",
      "explanation": "Tính chất đặc trưng của đường trung trực."
    },
    "related": []
  },
  {
    "id": "toan_7_hinh_hoc_bat_dang_thuc_tam_giac",
    "subject": "toan",
    "grade": 7,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Bất đẳng thức tam giác",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Bất đẳng thức tam giác.",
      "Vận dụng chính xác Bất đẳng thức tam giác để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Trong một tam giác, độ dài một cạnh bất kì luôn lớn hơn hiệu và nhỏ hơn tổng độ dài hai cạnh còn lại.",
    "formulas": [
      "$|b - c| < a < b + c$"
    ],
    "formulaExplain": "Mối quan hệ góc – cạnh: cạnh đối diện với góc lớn hơn thì lớn hơn.",
    "conditions": "Để kiểm tra bộ 3 số là tam giác, chỉ cần kiểm tra: tổng 2 cạnh nhỏ nhất > cạnh lớn nhất.",
    "example": {
      "prompt": "Bộ ba $(3, 4, 8)$ có tạo thành tam giác không?",
      "solution": "Không, vì $3 + 4 = 7 < 8$."
    },
    "method": [
      "Lấy 2 số nhỏ cộng lại so sánh với số lớn nhất."
    ],
    "commonErrors": [
      "Chấp nhận dấu bằng (ví dụ $2 + 3 = 5$ chỉ là 3 điểm thẳng hàng)."
    ],
    "examTraps": [
      "Trong tam giác cân, hai cạnh bên phải lớn hơn nửa cạnh đáy."
    ],
    "memoryTip": "Hai cạnh nhỏ cộng lại phải lớn hơn hẳn cạnh lớn nhất.",
    "selfCheck": {
      "question": "Bộ ba nào sau đây là độ dài 3 cạnh của một tam giác?",
      "options": {
        "A": "2, 3, 5",
        "B": "1, 2, 4",
        "C": "4, 5, 7",
        "D": "3, 4, 9"
      },
      "answer": "C",
      "explanation": "$4 + 5 = 9 > 7$ thỏa mãn bất đẳng thức tam giác."
    },
    "related": []
  },
  {
    "id": "toan_7_hinh_hoc_duong_trung_tuyen_bon_duong_dong_quy_trong_tam_g",
    "subject": "toan",
    "grade": 7,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Đường trung tuyến (Bốn đường đồng quy trong tam giác)",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Đường trung tuyến (Bốn đường đồng quy trong tam giác).",
      "Vận dụng chính xác Đường trung tuyến (Bốn đường đồng quy trong tam giác) để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Đường trung tuyến nối một đỉnh với trung điểm cạnh đối diện. Ba đường trung tuyến đồng quy tại **trọng tâm $G$**.",
    "formulas": [
      "$AG = \\frac{2}{3} AM$; $GM = \\frac{1}{3} AM$; $AG = 2GM$"
    ],
    "formulaExplain": "Trọng tâm $G$ cách mỗi đỉnh một khoảng bằng $\\frac{2}{3}$ độ dài đường trung tuyến đi qua đỉnh ấy.",
    "conditions": "$M$ là trung điểm của $BC$, $G$ nằm bên trong tam giác.",
    "example": {
      "prompt": "Đường trung tuyến $AM = 12$ cm, $G$ là trọng tâm. Tính $AG$ và $GM$.",
      "solution": "$AG = \\frac{2}{3} \\cdot 12 = 8$ cm; $GM = 4$ cm."
    },
    "method": [
      "Chia độ dài trung tuyến cho 3 phần: từ đỉnh đến $G$ chiếm 2 phần, từ $G$ đến cạnh chiếm 1 phần."
    ],
    "commonErrors": [
      "Nhầm tỉ số $AG/AM = 1/2$ thay vì $2/3$."
    ],
    "examTraps": [
      "$G$ luôn nằm phía trong mọi loại tam giác."
    ],
    "memoryTip": "Đỉnh đến G = 2 phần, G đến đáy = 1 phần.",
    "selfCheck": {
      "question": "Cho trọng tâm $G$ trên trung tuyến $AM$. Nếu $GM = 3$ cm thì $AM$ bằng:",
      "options": {
        "A": "6 cm",
        "B": "9 cm",
        "C": "12 cm",
        "D": "4,5 cm"
      },
      "answer": "B",
      "explanation": "$AM = 3 \\cdot GM = 9$ cm."
    },
    "related": []
  },
  {
    "id": "toan_7_hinh_hoc_duong_phan_giac_bon_duong_dong_quy_trong_tam_gia",
    "subject": "toan",
    "grade": 7,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Đường phân giác (Bốn đường đồng quy trong tam giác)",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Đường phân giác (Bốn đường đồng quy trong tam giác).",
      "Vận dụng chính xác Đường phân giác (Bốn đường đồng quy trong tam giác) để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Ba đường phân giác trong của một tam giác đồng quy tại điểm $I$ — tâm đường tròn nội tiếp tam giác.",
    "formulas": [
      "Khoảng cách từ $I$ đến ba cạnh $AB, BC, CA$ bằng nhau"
    ],
    "formulaExplain": "Điểm $I$ cách đều ba cạnh của tam giác.",
    "conditions": "Chỉ cần chứng minh $I$ là giao điểm của 2 đường phân giác thì đường thứ 3 tự đi qua $I$.",
    "example": {
      "prompt": "Khoảng cách từ giao điểm ba đường phân giác đến cạnh $AB$ là $2$ cm. Khoảng cách đến $BC$ là:",
      "solution": "Bằng $2$ cm."
    },
    "method": [
      "Phân biệt rõ: phân giác cách đều 3 **cạnh**; trung trực cách đều 3 **đỉnh**."
    ],
    "commonErrors": [
      "Nhầm tâm đường tròn nội tiếp ($I$) với ngoại tiếp ($O$)."
    ],
    "examTraps": [
      "Điểm $I$ luôn nằm trong tam giác."
    ],
    "memoryTip": "Phân giác → cách đều 3 cạnh (nội tiếp).",
    "selfCheck": {
      "question": "Giao điểm ba đường phân giác của tam giác có tính chất:",
      "options": {
        "A": "Cách đều 3 đỉnh",
        "B": "Cách đều 3 cạnh",
        "C": "Chia cạnh tỉ lệ 2:1",
        "D": "Là trực tâm"
      },
      "answer": "B",
      "explanation": "Giao điểm 3 đường phân giác là tâm đường tròn nội tiếp."
    },
    "related": []
  },
  {
    "id": "toan_7_hinh_hoc_duong_trung_truc_bon_duong_dong_quy_trong_tam_gi",
    "subject": "toan",
    "grade": 7,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Đường trung trực (Bốn đường đồng quy trong tam giác)",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Đường trung trực (Bốn đường đồng quy trong tam giác).",
      "Vận dụng chính xác Đường trung trực (Bốn đường đồng quy trong tam giác) để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Ba đường trung trực của ba cạnh tam giác đồng quy tại điểm $O$ — tâm đường tròn ngoại tiếp tam giác.",
    "formulas": [
      "$OA = OB = OC = R$"
    ],
    "formulaExplain": "Điểm $O$ cách đều ba đỉnh của tam giác.",
    "conditions": "Với tam giác vuông, $O$ chính là trung điểm của cạnh huyền.",
    "example": {
      "prompt": "Tam giác vuông có cạnh huyền $10$ cm. Bán kính đường tròn ngoại tiếp là:",
      "solution": "$R = \\frac{10}{2} = 5$ cm."
    },
    "method": [
      "Tùy loại tam giác: nhọn ($O$ ở trong), vuông ($O$ ở trung điểm cạnh huyền), tù ($O$ ở ngoài)."
    ],
    "commonErrors": [
      "Nghĩ rằng giao điểm 3 đường trung trực luôn nằm trong tam giác."
    ],
    "examTraps": [
      "Đây là kiến thức cực hay dùng khi lên lớp 9 học đường tròn ngoại tiếp."
    ],
    "memoryTip": "Trung trực → cách đều 3 đỉnh (ngoại tiếp).",
    "selfCheck": {
      "question": "Tâm đường tròn ngoại tiếp tam giác vuông nằm ở:",
      "options": {
        "A": "Đỉnh góc vuông",
        "B": "Trung điểm cạnh huyền",
        "C": "Bên ngoài tam giác",
        "D": "Trọng tâm"
      },
      "answer": "B",
      "explanation": "Tam giác vuông nội tiếp đường tròn đường kính là cạnh huyền."
    },
    "related": []
  },
  {
    "id": "toan_7_hinh_hoc_duong_cao_bon_duong_dong_quy_trong_tam_giac",
    "subject": "toan",
    "grade": 7,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Đường cao (Bốn đường đồng quy trong tam giác)",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Đường cao (Bốn đường đồng quy trong tam giác).",
      "Vận dụng chính xác Đường cao (Bốn đường đồng quy trong tam giác) để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Đường cao là đoạn vuông góc hạ từ một đỉnh xuống đường thẳng chứa cạnh đối diện. Ba đường cao đồng quy tại **trực tâm $H$**.",
    "formulas": [
      "$AH \\perp BC$, $BH \\perp AC$, $CH \\perp AB$"
    ],
    "formulaExplain": "Tam giác nhọn: $H$ nằm trong; vuông: $H$ trùng đỉnh góc vuông; tù: $H$ nằm ngoài.",
    "conditions": "Nếu $H$ là giao của hai đường cao thì đường nối đỉnh còn lại qua $H$ cũng vuông góc với cạnh đối diện.",
    "example": {
      "prompt": "Trực tâm của $\\triangle ABC$ vuông tại $A$ là điểm nào?",
      "solution": "Chính là đỉnh $A$."
    },
    "method": [
      "Dùng trực tâm $H$ để chứng minh hai đường thẳng vuông góc (rất hay thi lớp 9 vào 10)."
    ],
    "commonErrors": [
      "Quên kéo dài cạnh đáy khi vẽ đường cao trong tam giác tù."
    ],
    "examTraps": [
      "Trong tam giác đều, $G \\equiv I \\equiv O \\equiv H$."
    ],
    "memoryTip": "Thấy 2 đường cao cắt nhau tại H → suy ngay đường thứ 3 vuông góc.",
    "selfCheck": {
      "question": "Giao điểm ba đường cao của một tam giác gọi là:",
      "options": {
        "A": "Trọng tâm",
        "B": "Trực tâm",
        "C": "Tâm nội tiếp",
        "D": "Tâm ngoại tiếp"
      },
      "answer": "B",
      "explanation": "Ba đường cao đồng quy tại trực tâm."
    },
    "related": []
  },
  {
    "id": "toan_7_thong_ke_va_xac_suat_bieu_do_quat_tron",
    "subject": "toan",
    "grade": 7,
    "category": "Thống kê và xác suất",
    "subcategory": "Thống kê và xác suất",
    "name": "Biểu đồ quạt tròn",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Biểu đồ quạt tròn.",
      "Vận dụng chính xác Biểu đồ quạt tròn để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Biểu đồ hình quạt tròn biểu diễn tỉ lệ phần trăm (%) của từng phần trong tổng thể ($100\\%$ tương ứng $360^\\circ$).",
    "formulas": [
      "Số liệu thành phần = $\\text{Tỉ lệ \\%} \\times \\text{Tổng số liệu}$",
      "Góc ở tâm = $\\text{Tỉ lệ \\%} \\times 360^\\circ$"
    ],
    "formulaExplain": "Tổng tất cả các hình quạt luôn đúng bằng $100\\%$.",
    "conditions": "Chỉ dùng khi dữ liệu chia thành các phần rời nhau của cùng một tổng thể.",
    "example": {
      "prompt": "Lớp có 40 học sinh, 25% thích bóng đá. Có bao nhiêu bạn?",
      "solution": "$40 \\times 25\\% = 10$ học sinh."
    },
    "method": [
      "Kiểm tra tổng phần trăm có đúng $100\\%$ không trước khi đọc dữ liệu."
    ],
    "commonErrors": [
      "Quên chia $100$ khi nhân tỉ lệ phần trăm."
    ],
    "examTraps": [
      "Tỉ lệ $10\\%$ ứng với góc ở tâm $36^\\circ$, không phải $10^\\circ$."
    ],
    "memoryTip": "Quạt tròn = % trên tổng thể ($100\\% = 360^\\circ$).",
    "selfCheck": {
      "question": "Phần quạt chiếm 25% trên biểu đồ tròn có góc ở tâm là:",
      "options": {
        "A": "25°",
        "B": "45°",
        "C": "90°",
        "D": "120°"
      },
      "answer": "C",
      "explanation": "$25\\% \\times 360^\\circ = 90^\\circ$."
    },
    "related": []
  },
  {
    "id": "toan_7_thong_ke_va_xac_suat_bieu_do_doan_thang",
    "subject": "toan",
    "grade": 7,
    "category": "Thống kê và xác suất",
    "subcategory": "Thống kê và xác suất",
    "name": "Biểu đồ đoạn thẳng",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Biểu đồ đoạn thẳng.",
      "Vận dụng chính xác Biểu đồ đoạn thẳng để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Biểu đồ đoạn thẳng dùng để biểu diễn sự thay đổi (xu hướng tăng/giảm) của một đại lượng theo thời gian.",
    "formulas": [
      "Trục ngang: thời gian; Trục đứng: giá trị số liệu",
      "Mức tăng/giảm = giá trị sau $-$ giá trị trước"
    ],
    "formulaExplain": "Các điểm dữ liệu liên tiếp được nối với nhau bằng các đoạn thẳng.",
    "conditions": "Đọc đúng tỉ lệ vạch chia trên trục đứng.",
    "example": {
      "prompt": "Nhiệt độ tăng từ $22^\\circ\\text{C}$ lúc 6h lên $30^\\circ\\text{C}$ lúc 12h. Mức tăng là:",
      "solution": "$30 - 22 = 8^\\circ\\text{C}$."
    },
    "method": [
      "Đoạn thẳng đi lên → tăng; đi xuống → giảm; nằm ngang → không đổi."
    ],
    "commonErrors": [
      "Nhìn độ dốc mà bỏ qua gốc tọa độ trục đứng có thể không bắt đầu từ 0."
    ],
    "examTraps": [
      "Phân biệt câu hỏi \"tăng bao nhiêu\" (phép trừ) với \"tăng bao nhiêu %\" (chia cho giá trị cũ)."
    ],
    "memoryTip": "Theo dõi theo thời gian → chọn biểu đồ đoạn thẳng.",
    "selfCheck": {
      "question": "Biểu đồ đoạn thẳng thích hợp nhất để biểu diễn:",
      "options": {
        "A": "Tỉ lệ các loại trái cây",
        "B": "Nhiệt độ thay đổi theo giờ",
        "C": "Chiều cao 5 học sinh bất kì",
        "D": "Số lượng 2 nhóm độc lập"
      },
      "answer": "B",
      "explanation": "Biểu đồ đoạn thẳng cho thấy xu hướng thay đổi theo thời gian."
    },
    "related": []
  },
  {
    "id": "toan_7_thong_ke_va_xac_suat_xac_suat_ngau_nhien",
    "subject": "toan",
    "grade": 7,
    "category": "Thống kê và xác suất",
    "subcategory": "Thống kê và xác suất",
    "name": "Xác suất ngẫu nhiên",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Xác suất ngẫu nhiên.",
      "Vận dụng chính xác Xác suất ngẫu nhiên để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Biến cố ngẫu nhiên là sự kiện có thể xảy ra hoặc không. Xác suất đo khả năng xảy ra của biến cố trong các kết quả đồng khả năng.",
    "formulas": [
      "$P(A) = \\frac{\\text{Số kết quả thuận lợi}}{\\text{Tổng số kết quả có thể}}$",
      "Biến cố không thể: $P = 0$; Chắc chắn: $P = 1$; luôn có $0 \\le P(A) \\le 1$"
    ],
    "formulaExplain": "Gieo xúc xắc 6 mặt cân đối có 6 kết quả đồng khả năng.",
    "conditions": "Các kết quả phải đồng khả năng xảy ra.",
    "example": {
      "prompt": "Gieo xúc xắc 6 mặt, tính xác suất ra số chẵn.",
      "solution": "Có 3 số chẵn $(2,4,6)$ trên 6 mặt: $P = \\frac{3}{6} = \\frac{1}{2}$."
    },
    "method": [
      "Liệt kê đầy đủ không gian mẫu rồi đếm số kết quả thuận lợi."
    ],
    "commonErrors": [
      "Tính ra xác suất lớn hơn $1$ hoặc âm."
    ],
    "examTraps": [
      "Phân biệt rõ số nguyên tố $(2,3,5)$ và số lẻ $(1,3,5)$ trên xúc xắc."
    ],
    "memoryTip": "Xác suất luôn nằm trong đoạn $[0; 1]$.",
    "selfCheck": {
      "question": "Xác suất gieo đồng xu cân đối được mặt ngửa là:",
      "options": {
        "A": "0",
        "B": "1/2",
        "C": "1",
        "D": "1/6"
      },
      "answer": "B",
      "explanation": "Có 1 mặt ngửa trên 2 khả năng đồng đều."
    },
    "related": []
  },
  {
    "id": "toan_8_dai_so_da_thuc_nhieu_bien",
    "subject": "toan",
    "grade": 8,
    "category": "Đại số",
    "subcategory": "Đại số",
    "name": "Đa thức nhiều biến",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Đa thức nhiều biến.",
      "Vận dụng đúng quy tắc/công thức của Đa thức nhiều biến vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Đa thức nhiều biến là một tổng của những đơn thức (có thể chứa nhiều biến như $x, y, z$). Bậc của đa thức thu gọn là bậc cao nhất trong các hạng tử của nó.",
    "formulas": [
      "Cộng/trừ đa thức: nhóm các đơn thức **đồng dạng** (cùng phần biến) rồi cộng/trừ hệ số."
    ],
    "formulaExplain": "Đơn thức $3x^2y$ có hệ số $3$, phần biến $x^2y$, bậc $2 + 1 = 3$.",
    "conditions": "Luôn thu gọn đa thức trước khi tìm bậc.",
    "example": {
      "prompt": "Thu gọn và tìm bậc: $P = 2x^2y + 3xy - x^2y$.",
      "solution": "$P = (2 - 1)x^2y + 3xy = x^2y + 3xy$. Bậc của $P$ là $3$."
    },
    "method": [
      "Phá ngoặc (đổi dấu nếu trước ngoặc có dấu `-`).",
      "Nhóm các hạng tử đồng dạng rồi thu gọn."
    ],
    "commonErrors": [
      "Quên đổi dấu các hạng tử bên trong khi bỏ ngoặc có dấu trừ phía trước."
    ],
    "examTraps": [
      "Bậc của đa thức là bậc của hạng tử lớn nhất, **không phải** tổng bậc tất cả hạng tử."
    ],
    "memoryTip": "Thu gọn trước — Tìm bậc sau!",
    "selfCheck": {
      "question": "Bậc của đơn thức $5x^2y^3$ là:",
      "options": {
        "A": "2",
        "B": "3",
        "C": "5",
        "D": "6"
      },
      "answer": "C",
      "explanation": "Tổng số mũ các biến: $2 + 3 = 5$."
    },
    "related": []
  },
  {
    "id": "toan_8_dai_so_bay_hang_dang_thuc_dang_nho",
    "subject": "toan",
    "grade": 8,
    "category": "Đại số",
    "subcategory": "Đại số",
    "name": "Bảy hằng đẳng thức đáng nhớ",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Bảy hằng đẳng thức đáng nhớ.",
      "Vận dụng đúng quy tắc/công thức của Bảy hằng đẳng thức đáng nhớ vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "7 hằng đẳng thức cơ bản giúp khai triển nhanh và phân tích đa thức thành nhân tử xuyên suốt Toán 8 và Toán 9.",
    "formulas": [
      "1. $(A + B)^2 = A^2 + 2AB + B^2$  |  2. $(A - B)^2 = A^2 - 2AB + B^2$",
      "3. $A^2 - B^2 = (A - B)(A + B)$",
      "4. $(A + B)^3 = A^3 + 3A^2B + 3AB^2 + B^3$  |  5. $(A - B)^3 = A^3 - 3A^2B + 3AB^2 - B^3$",
      "6. $A^3 + B^3 = (A + B)(A^2 - AB + B^2)$  |  7. $A^3 - B^3 = (A - B)(A^2 + AB + B^2)$"
    ],
    "formulaExplain": "A, B có thể là số, biến, hoặc cả một biểu thức đại số/căn thức.",
    "conditions": "Đúng với mọi giá trị của A và B trong tập số thực.",
    "example": {
      "prompt": "Rút gọn: (x + 2)² - (x - 2)(x + 2).",
      "solution": "= (x² + 4x + 4) - (x² - 4) = x² + 4x + 4 - x² + 4 = 4x + 8."
    },
    "method": [
      "Đọc kỹ đề, gạch chân từ khóa và điều kiện.",
      "Nhắc lại công thức/định nghĩa cốt lõi liên quan.",
      "Giải từng bước, không nhảy bước khi biến đổi.",
      "Thử lại kết quả và đối chiếu điều kiện ban đầu."
    ],
    "commonErrors": [
      "Quên số 2 ở hạng tử giữa 2AB khi khai triển (A ± B)².",
      "Nhầm dấu bình phương thiếu (A² - AB + B² với A³ + B³)."
    ],
    "examTraps": [
      "Trong đề thi lớp 10, hằng đẳng thức (A ± B)² và A² - B² được dùng rất nhiều khi trục căn thức và rút gọn biểu thức chứa căn."
    ],
    "memoryTip": "Gắn Bảy hằng đẳng thức đáng nhớ với 1 ví dụ điển hình và 1 lỗi sai hay gặp để ghi nhớ lâu hơn.",
    "selfCheck": {
      "question": "Khai triển của (2x - 1)² là:",
      "options": {
        "A": "4x² - 2x + 1",
        "B": "4x² - 4x + 1",
        "C": "2x² - 4x + 1",
        "D": "4x² + 4x + 1"
      },
      "answer": "B",
      "explanation": "(2x)² - 2·2x·1 + 1² = 4x² - 4x + 1."
    },
    "related": [
      "Phân tích đa thức thành nhân tử",
      "Biến đổi căn thức"
    ]
  },
  {
    "id": "toan_8_dai_so_phan_tich_da_thuc_thanh_nhan_tu",
    "subject": "toan",
    "grade": 8,
    "category": "Đại số",
    "subcategory": "Đại số",
    "name": "Phân tích đa thức thành nhân tử",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Phân tích đa thức thành nhân tử.",
      "Vận dụng đúng quy tắc/công thức của Phân tích đa thức thành nhân tử vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Là biến đổi một đa thức thành một tích của những đa thức khác.",
    "formulas": [
      "Đặt nhân tử chung: $AB + AC = A(B + C)$",
      "Dùng hằng đẳng thức: $A^2 - B^2 = (A - B)(A + B)$",
      "Nhóm hạng tử để làm xuất hiện nhân tử chung hoặc hằng đẳng thức"
    ],
    "formulaExplain": "Ưu tiên kiểm tra theo thứ tự: (1) Nhân tử chung → (2) Hằng đẳng thức → (3) Nhóm hạng tử.",
    "conditions": "Phân tích đến khi không thể tách tiếp được nữa.",
    "example": {
      "prompt": "Phân tích: $x^3 - 4x$.",
      "solution": "$x^3 - 4x = x(x^2 - 4) = x(x - 2)(x + 2)$."
    },
    "method": [
      "Đặt nhân tử chung trước tiên.",
      "Kiểm tra xem còn dùng được 7 hằng đẳng thức đáng nhớ không."
    ],
    "commonErrors": [
      "Dừng lại ở $x(x^2 - 4)$ mà quên tách tiếp $(x-2)(x+2)$."
    ],
    "examTraps": [
      "Chú ý đổi dấu: $(y - x) = -(x - y)$."
    ],
    "memoryTip": "Chung trước — Hằng đẳng thức giữa — Nhóm sau!",
    "selfCheck": {
      "question": "Kết quả phân tích $x^2 - 9$ thành nhân tử là:",
      "options": {
        "A": "(x - 9)(x + 9)",
        "B": "(x - 3)(x + 3)",
        "C": "(x - 3)²",
        "D": "x(x - 9)"
      },
      "answer": "B",
      "explanation": "$x^2 - 9 = x^2 - 3^2 = (x - 3)(x + 3)$."
    },
    "related": []
  },
  {
    "id": "toan_8_dai_so_phan_thuc_dai_so",
    "subject": "toan",
    "grade": 8,
    "category": "Đại số",
    "subcategory": "Đại số",
    "name": "Phân thức đại số",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Phân thức đại số.",
      "Vận dụng đúng quy tắc/công thức của Phân thức đại số vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Phân thức đại số có dạng $\\frac{A}{B}$, trong đó $A, B$ là các đa thức và $B$ khác đa thức $0$.",
    "formulas": [
      "Điều kiện xác định: $B \\neq 0$",
      "Rút gọn: chia cả tử và mẫu cho nhân tử chung khác $0$",
      "Cộng/trừ: quy đồng mẫu thức chung rồi cộng/trừ tử"
    ],
    "formulaExplain": "Hai phân thức $\\frac{A}{B} = \\frac{C}{D} \\iff A \\cdot D = B \\cdot C$.",
    "conditions": "Bắt buộc tìm điều kiện để mẫu khác $0$ trước khi rút gọn hoặc tính giá trị.",
    "example": {
      "prompt": "Rút gọn: $\\frac{x^2 - 4}{x + 2}$ (với $x \\neq -2$).",
      "solution": "$\\frac{(x - 2)(x + 2)}{x + 2} = x - 2$."
    },
    "method": [
      "Phân tích tử và mẫu thành nhân tử rồi mới rút gọn nhân tử chung."
    ],
    "commonErrors": [
      "Rút gọn từng hạng tử cộng/trừ riêng lẻ thay vì nhân tử chung."
    ],
    "examTraps": [
      "Chia phân thức = Nhân với **nghịch đảo** phân thức thứ hai."
    ],
    "memoryTip": "Chỉ được gạch nhân tử **nhân**, cấm gạch hạng tử **cộng/trừ**!",
    "selfCheck": {
      "question": "Điều kiện xác định của phân thức $\\frac{x}{x - 5}$ là:",
      "options": {
        "A": "x ≠ 0",
        "B": "x ≠ 5",
        "C": "x ≠ -5",
        "D": "x = 5"
      },
      "answer": "B",
      "explanation": "Cho mẫu khác 0: $x - 5 \\neq 0 \\iff x \\neq 5$."
    },
    "related": []
  },
  {
    "id": "toan_8_dai_so_ham_so_bac_nhat_y_ax_b",
    "subject": "toan",
    "grade": 8,
    "category": "Đại số",
    "subcategory": "Đại số",
    "name": "Hàm số bậc nhất y = ax + b",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Hàm số bậc nhất y = ax + b.",
      "Vận dụng đúng quy tắc/công thức của Hàm số bậc nhất y = ax + b vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Hàm số bậc nhất có dạng $y = ax + b$ ($a \\neq 0$). Đồ thị của nó là một đường thẳng.",
    "formulas": [
      "$$y = ax + b \\quad (a \\neq 0)$$",
      "Cắt trục tung $Oy$ tại $(0; b)$; cắt trục hoành $Ox$ tại $(-\\frac{b}{a}; 0)$"
    ],
    "formulaExplain": "$a$ là hệ số góc, $b$ là tung độ gốc (chỗ đường thẳng cắt trục tung).",
    "conditions": "Bắt buộc hệ số $a \\neq 0$.",
    "example": {
      "prompt": "Đồ thị $y = 2x - 4$ cắt trục tung $Oy$ tại điểm nào?",
      "solution": "Thay $x = 0 \\Rightarrow y = -4$. Điểm cắt là $(0; -4)$."
    },
    "method": [
      "Chọn 2 điểm dễ nhất (thường là giao với $Ox$ và $Oy$) rồi nối thành đường thẳng."
    ],
    "commonErrors": [
      "Quên điều kiện $a \\neq 0$ khi bài chứa tham số $m$."
    ],
    "examTraps": [
      "Nếu $a > 0$ đường thẳng đi lên từ trái sang phải; $a < 0$ đi xuống."
    ],
    "memoryTip": "Cho $x = 0$ ra giao $Oy$; cho $y = 0$ ra giao $Ox$.",
    "selfCheck": {
      "question": "Hàm số nào sau đây là hàm số bậc nhất?",
      "options": {
        "A": "y = 2x² + 1",
        "B": "y = 3x - 2",
        "C": "y = 0x + 5",
        "D": "y = 1/x"
      },
      "answer": "B",
      "explanation": "$y = 3x - 2$ có dạng $ax + b$ với $a = 3 \\neq 0$."
    },
    "related": []
  },
  {
    "id": "toan_8_dai_so_he_so_goc",
    "subject": "toan",
    "grade": 8,
    "category": "Đại số",
    "subcategory": "Đại số",
    "name": "Hệ số góc",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Hệ số góc.",
      "Vận dụng đúng quy tắc/công thức của Hệ số góc vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Hệ số góc của đường thẳng $y = ax + b$ ($a \\neq 0$) là số $a$, đặc trưng cho độ dốc của đường thẳng so với chiều dương trục $Ox$.",
    "formulas": [
      "Hai đường thẳng song song: $a = a'$ và $b \\neq b'$",
      "Hai đường thẳng trùng nhau: $a = a'$ và $b = b'$",
      "Hai đường thẳng cắt nhau: $a \\neq a'$"
    ],
    "formulaExplain": "Khi $a > 0$, góc tạo với tia $Ox$ là góc nhọn; khi $a < 0$, là góc tù.",
    "conditions": "Đưa phương trình về dạng chuẩn $y = ax + b$ trước khi đọc hệ số góc $a$.",
    "example": {
      "prompt": "Đường thẳng $y = (m - 1)x + 3$ song song với $y = 2x - 5$ khi nào?",
      "solution": "Cần $m - 1 = 2$ và $3 \\neq -5$ (đúng) $\\Rightarrow m = 3$."
    },
    "method": [
      "So sánh $a$ với $a'$ và $b$ với $b'$."
    ],
    "commonErrors": [
      "Quên điều kiện $b \\neq b'$ khi xét hai đường thẳng song song."
    ],
    "examTraps": [
      "Hai đường thẳng vuông góc với nhau khi $a \\cdot a' = -1$."
    ],
    "memoryTip": "Song song: **$a$ bằng, $b$ khác**; Cắt nhau: **$a$ khác**.",
    "selfCheck": {
      "question": "Hệ số góc của đường thẳng $y = -4x + 7$ là:",
      "options": {
        "A": "7",
        "B": "-4",
        "C": "4",
        "D": "-7"
      },
      "answer": "B",
      "explanation": "Trong $y = ax + b$, hệ số góc là $a = -4$."
    },
    "related": []
  },
  {
    "id": "toan_8_dai_so_phuong_trinh_bac_nhat_mot_an",
    "subject": "toan",
    "grade": 8,
    "category": "Đại số",
    "subcategory": "Đại số",
    "name": "Phương trình bậc nhất một ẩn",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Phương trình bậc nhất một ẩn.",
      "Vận dụng đúng quy tắc/công thức của Phương trình bậc nhất một ẩn vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Phương trình bậc nhất một ẩn có dạng $ax + b = 0$, với $a, b$ là các số cho trước và $a \\neq 0$.",
    "formulas": [
      "$$ax + b = 0 \\iff x = -\\frac{b}{a} \\quad (a \\neq 0)$$"
    ],
    "formulaExplain": "Luôn có **duy nhất một nghiệm** khi $a \\neq 0$.",
    "conditions": "$a \\neq 0$.",
    "example": {
      "prompt": "Giải phương trình: $3x - 12 = 0$.",
      "solution": "$3x = 12 \\Rightarrow x = 4$."
    },
    "method": [
      "Chuyển vế đổi dấu → thu gọn → chia hai vế cho hệ số của $x$."
    ],
    "commonErrors": [
      "Quên đổi dấu khi chuyển hạng tử sang vế bên kia."
    ],
    "examTraps": [
      "Gặp mẫu số thì quy đồng khử mẫu (mẫu là hằng số khác 0)."
    ],
    "memoryTip": "Chuyển vế nhớ đổi dấu — Nhân chia giữ nguyên dấu!",
    "selfCheck": {
      "question": "Nghiệm của phương trình $2x + 6 = 0$ là:",
      "options": {
        "A": "3",
        "B": "-3",
        "C": "6",
        "D": "-6"
      },
      "answer": "B",
      "explanation": "$2x = -6 \\Rightarrow x = -3$."
    },
    "related": []
  },
  {
    "id": "toan_8_dai_so_giai_toan_bang_cach_lap_phuong_trinh",
    "subject": "toan",
    "grade": 8,
    "category": "Đại số",
    "subcategory": "Đại số",
    "name": "Giải toán bằng cách lập phương trình",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Giải toán bằng cách lập phương trình.",
      "Vận dụng đúng quy tắc/công thức của Giải toán bằng cách lập phương trình vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Chọn một ẩn $x$ biểu thị đại lượng chưa biết, lập một phương trình bậc nhất biểu thị mối liên hệ trong đề rồi giải và đối chiếu điều kiện thực tế.",
    "formulas": [
      "Chuyển động: $s = v \\cdot t$",
      "Năng suất: $A = N \\cdot t$"
    ],
    "formulaExplain": "Mọi đại lượng phải quy về cùng một đơn vị đo trước khi lập phương trình.",
    "conditions": "Đặt điều kiện thực tế cho ẩn ($x > 0$, $x \\in \\mathbb{N}^*$ tùy bài).",
    "example": {
      "prompt": "Chu vi hình chữ nhật là $24\\text{ cm}$, chiều dài hơn chiều rộng $4\\text{ cm}$. Tìm chiều rộng.",
      "solution": "Gọi chiều rộng là $x$ ($x > 0$). Chiều dài là $x + 4$.\nNửa chu vi: $x + (x + 4) = 12 \\Rightarrow 2x = 8 \\Rightarrow x = 4\\text{ cm}$."
    },
    "method": [
      "Bước 1: Chọn ẩn và điều kiện.",
      "Bước 2: Lập phương trình.",
      "Bước 3: Giải và so điều kiện → kết luận."
    ],
    "commonErrors": [
      "Lấy cả chu vi thay vì nửa chu vi trong bài hình chữ nhật."
    ],
    "examTraps": [
      "Nhớ đổi phút sang giờ ($t_{\\text{giờ}} = t_{\\text{phút}} / 60$)."
    ],
    "memoryTip": "Đổi đơn vị trước — Lập bảng tóm tắt — So điều kiện cuối bài.",
    "selfCheck": {
      "question": "Đổi $15$ phút sang đơn vị giờ ta được:",
      "options": {
        "A": "0,15 giờ",
        "B": "0,25 giờ",
        "C": "0,5 giờ",
        "D": "1,5 giờ"
      },
      "answer": "B",
      "explanation": "$15 / 60 = 1/4 = 0{,}25$ giờ."
    },
    "related": []
  },
  {
    "id": "toan_8_hinh_hoc_hinh_chop_tam_giac_deu",
    "subject": "toan",
    "grade": 8,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Hình chóp tam giác đều",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Hình chóp tam giác đều.",
      "Vận dụng đúng quy tắc/công thức của Hình chóp tam giác đều vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Hình chóp tam giác đều có đáy là **tam giác đều**, các mặt bên là $3$ tam giác cân bằng nhau chung đỉnh.",
    "formulas": [
      "Diện tích xung quanh: $S_{xq} = p \\cdot d$ ($p$: nửa chu vi đáy, $d$: trung đoạn)",
      "Thể tích: $V = \\frac{1}{3} S_{\\text{đáy}} \\cdot h$"
    ],
    "formulaExplain": "Trung đoạn $d$ là đường cao kẻ từ đỉnh hình chóp xuống cạnh đáy của một mặt bên.",
    "conditions": "$h$ là chiều cao hình chóp (đoạn vuông góc từ đỉnh xuống tâm đáy).",
    "example": {
      "prompt": "Hình chóp tam giác đều có $S_{\\text{đáy}} = 12\\text{ cm}^2$, $h = 5\\text{ cm}$. Tính $V$.",
      "solution": "$V = \\frac{1}{3} \\cdot 12 \\cdot 5 = 20\\text{ cm}^3$."
    },
    "method": [
      "Nhớ tách rõ chiều cao chóp ($h$) và trung đoạn ($d$)."
    ],
    "commonErrors": [
      "Quên hệ số $\\frac{1}{3}$ trong công thức thể tích hình chóp."
    ],
    "examTraps": [
      "Dùng nhầm $h$ thay cho $d$ khi tính $S_{xq}$."
    ],
    "memoryTip": "Chóp = **$\\frac{1}{3}$ × Đáy × Cao**; $S_{xq}$ = **Nửa chu vi × Trung đoạn**.",
    "selfCheck": {
      "question": "Số mặt bên của hình chóp tam giác đều là:",
      "options": {
        "A": "2",
        "B": "3",
        "C": "4",
        "D": "6"
      },
      "answer": "B",
      "explanation": "Đáy có 3 cạnh nên có 3 mặt bên là 3 tam giác cân bằng nhau."
    },
    "related": []
  },
  {
    "id": "toan_8_hinh_hoc_hinh_chop_tu_giac_deu",
    "subject": "toan",
    "grade": 8,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Hình chóp tứ giác đều",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Hình chóp tứ giác đều.",
      "Vận dụng đúng quy tắc/công thức của Hình chóp tứ giác đều vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Hình chóp tứ giác đều có đáy là **hình vuông** và $4$ mặt bên là $4$ tam giác cân bằng nhau chung đỉnh.",
    "formulas": [
      "$S_{xq} = p \\cdot d$ (với đáy cạnh $a$: $p = 2a \\Rightarrow S_{xq} = 2ad$)",
      "$V = \\frac{1}{3} S_{\\text{đáy}} \\cdot h = \\frac{1}{3} a^2 h$"
    ],
    "formulaExplain": "Chân đường cao hình chóp trùng với giao điểm hai đường chéo của hình vuông đáy.",
    "conditions": "$a > 0, h > 0, d > 0$.",
    "example": {
      "prompt": "Hình chóp tứ giác đều có cạnh đáy $a = 6\\text{ cm}$, chiều cao $h = 4\\text{ cm}$. Tính $V$.",
      "solution": "$V = \\frac{1}{3} \\cdot 6^2 \\cdot 4 = 48\\text{ cm}^3$."
    },
    "method": [
      "Tính $S_{\\text{đáy}} = a^2$ trước rồi nhân $\\frac{1}{3} h$."
    ],
    "commonErrors": [
      "Nhầm chu vi đáy ($4a$) với nửa chu vi ($2a$) trong $S_{xq} = p \\cdot d$."
    ],
    "examTraps": [
      "Liên hệ Pythagore: $d^2 = h^2 + (a/2)^2$."
    ],
    "memoryTip": "Đáy hình vuông cạnh $a$ → $V = \\frac{1}{3} a^2 h$.",
    "selfCheck": {
      "question": "Đáy của hình chóp tứ giác đều là hình gì?",
      "options": {
        "A": "Hình bình hành",
        "B": "Hình thoi",
        "C": "Hình vuông",
        "D": "Hình chữ nhật"
      },
      "answer": "C",
      "explanation": "Hình chóp tứ giác đều có đáy là hình vuông."
    },
    "related": []
  },
  {
    "id": "toan_8_hinh_hoc_dinh_li_pythagore",
    "subject": "toan",
    "grade": 8,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Định lí Pythagore",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Định lí Pythagore.",
      "Vận dụng đúng quy tắc/công thức của Định lí Pythagore vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Trong một tam giác vuông, bình phương cạnh huyền bằng tổng bình phương hai cạnh góc vuông.",
    "formulas": [
      "$$BC^2 = AB^2 + AC^2 \\quad (\\text{tam giác } ABC \\text{ vuông tại } A)$$"
    ],
    "formulaExplain": "BC là cạnh huyền (đối diện góc vuông A); AB, AC là hai cạnh góc vuông.",
    "conditions": "Chỉ áp dụng cho tam giác vuông. Định lí đảo dùng để chứng minh một tam giác là tam giác vuông.",
    "example": {
      "prompt": "Tam giác ABC vuông tại A có AB = 6 cm, AC = 8 cm. Tính BC.",
      "solution": "Theo định lí Pythagore: BC² = AB² + AC² = 6² + 8² = 36 + 64 = 100 ⇒ BC = 10 cm (vì BC > 0)."
    },
    "method": [
      "Đọc kỹ đề, gạch chân từ khóa và điều kiện.",
      "Nhắc lại công thức/định nghĩa cốt lõi liên quan.",
      "Giải từng bước, không nhảy bước khi biến đổi.",
      "Thử lại kết quả và đối chiếu điều kiện ban đầu."
    ],
    "commonErrors": [
      "Nhầm lẫn dấu, đơn vị hoặc điều kiện áp dụng khi làm bài về Định lí Pythagore.",
      "Áp dụng máy móc công thức mà không hiểu bản chất."
    ],
    "examTraps": [
      "Đề bài thường lồng ghép điều kiện ẩn hoặc đổi đơn vị để kiểm tra sự cẩn thận khi vận dụng Định lí Pythagore."
    ],
    "memoryTip": "Gắn Định lí Pythagore với 1 ví dụ điển hình và 1 lỗi sai hay gặp để ghi nhớ lâu hơn.",
    "selfCheck": {
      "question": "Bộ ba độ dài nào sau đây là ba cạnh của một tam giác vuông?",
      "options": {
        "A": "3; 4; 5",
        "B": "2; 3; 4",
        "C": "4; 5; 6",
        "D": "5; 6; 7"
      },
      "answer": "A",
      "explanation": "Vì 3² + 4² = 9 + 16 = 25 = 5²."
    },
    "related": [
      "Hệ thức lượng trong tam giác vuông",
      "Tỉ số lượng giác góc nhọn: sin, cos, tan, cot"
    ]
  },
  {
    "id": "toan_8_hinh_hoc_hinh_thang_can",
    "subject": "toan",
    "grade": 8,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Hình thang cân",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Hình thang cân.",
      "Vận dụng đúng quy tắc/công thức của Hình thang cân vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Hình thang cân là hình thang có **hai góc kề một đáy bằng nhau**.",
    "formulas": [
      "Tính chất: hai cạnh bên bằng nhau; hai đường chéo bằng nhau."
    ],
    "formulaExplain": "Dấu hiệu nhận biết: hình thang có 2 góc kề một đáy bằng nhau HOẶC 2 đường chéo bằng nhau.",
    "conditions": "Phải là **hình thang** (2 cạnh đối song song) trước.",
    "example": {
      "prompt": "Hình thang cân $ABCD$ ($AB \\parallel CD$) có $\\widehat{C} = 70^\\circ$. Tính $\\widehat{D}$ và $\\widehat{A}$.",
      "solution": "$\\widehat{D} = \\widehat{C} = 70^\\circ$; $\\widehat{A} = 180^\\circ - 70^\\circ = 110^\\circ$."
    },
    "method": [
      "Dùng 2 góc trong cùng phía bù nhau ($180^\\circ$) để tính góc còn lại."
    ],
    "commonErrors": [
      "Chỉ thấy 2 cạnh bên bằng nhau mà kết luận hình thang cân (phải cẩn thận trường hợp hình bình hành!)."
    ],
    "examTraps": [
      "2 đường chéo bằng nhau giúp chứng minh hình thang cân rất nhanh."
    ],
    "memoryTip": "Hình thang + 2 góc kề đáy bằng nhau (hoặc 2 đường chéo bằng nhau) = Thang cân.",
    "selfCheck": {
      "question": "Trong hình thang cân, hai đường chéo luôn:",
      "options": {
        "A": "Vuông góc nhau",
        "B": "Bằng nhau",
        "C": "Song song nhau",
        "D": "Cắt nhau tại trung điểm mỗi đường"
      },
      "answer": "B",
      "explanation": "Hình thang cân có hai đường chéo bằng nhau."
    },
    "related": []
  },
  {
    "id": "toan_8_hinh_hoc_hinh_binh_hanh",
    "subject": "toan",
    "grade": 8,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Hình bình hành",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Hình bình hành.",
      "Vận dụng đúng quy tắc/công thức của Hình bình hành vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Hình bình hành là tứ giác có các cạnh đối song song.",
    "formulas": [
      "Tính chất: cạnh đối song song & bằng nhau; góc đối bằng nhau; hai đường chéo cắt nhau tại trung điểm mỗi đường."
    ],
    "formulaExplain": "Diện tích hình bình hành: $S = a \\cdot h$ (cạnh đáy nhân chiều cao).",
    "conditions": "Có 5 dấu hiệu nhận biết hay dùng nhất trong chứng minh hình học.",
    "example": {
      "prompt": "Chứng minh $ABCD$ là hình bình hành khi biết $AB \\parallel CD$ và $AB = CD$.",
      "solution": "Tứ giác có một cặp cạnh đối vừa song song vừa bằng nhau nên là hình bình hành."
    },
    "method": [
      "Dùng dấu hiệu '1 cặp cạnh đối song song và bằng nhau' là nhanh nhất."
    ],
    "commonErrors": [
      "Nhầm lẫn đường chéo hình bình hành bằng nhau (không đúng với hình bình hành thường)."
    ],
    "examTraps": [
      "2 đường chéo cắt nhau tại trung điểm mỗi đường → hay dùng chứng minh 3 điểm thẳng hàng."
    ],
    "memoryTip": "1 cặp đối vừa // vừa = là đủ chốt Hình bình hành!",
    "selfCheck": {
      "question": "Tính chất nào KHÔNG đúng với hình bình hành nói chung?",
      "options": {
        "A": "Các cạnh đối bằng nhau",
        "B": "Các góc đối bằng nhau",
        "C": "Hai đường chéo bằng nhau",
        "D": "Hai đường chéo cắt nhau tại trung điểm mỗi đường"
      },
      "answer": "C",
      "explanation": "Hai đường chéo bằng nhau là tính chất của hình chữ nhật / hình thang cân, không phải mọi hình bình hành."
    },
    "related": []
  },
  {
    "id": "toan_8_hinh_hoc_hinh_chu_nhat",
    "subject": "toan",
    "grade": 8,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Hình chữ nhật",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Hình chữ nhật.",
      "Vận dụng đúng quy tắc/công thức của Hình chữ nhật vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Hình chữ nhật là tứ giác có **bốn góc vuông**.",
    "formulas": [
      "Diện tích: $S = a \\cdot b$; Chu vi: $C = 2(a + b)$",
      "Đường chéo: bằng nhau và cắt nhau tại trung điểm mỗi đường."
    ],
    "formulaExplain": "Mọi tính chất của hình bình hành và hình thang cân đều đúng với hình chữ nhật.",
    "conditions": "Trong tam giác vuông, đường trung tuyến ứng với cạnh huyền bằng **một nửa cạnh huyền**.",
    "example": {
      "prompt": "Chứng minh tứ giác có 3 góc vuông là hình chữ nhật.",
      "solution": "Vì tổng 4 góc tứ giác là $360^\\circ$, góc thứ 4 cũng bằng $90^\\circ$ nên là hình chữ nhật."
    },
    "method": [
      "Dấu hiệu nhanh: tứ giác có 3 góc vuông; hoặc hình bình hành có 1 góc vuông / 2 đường chéo bằng nhau."
    ],
    "commonErrors": [
      "Quên chứng minh là hình bình hành trước khi chỉ ra 1 góc vuông."
    ],
    "examTraps": [
      "Bốn đỉnh hình chữ nhật luôn cùng nằm trên 1 đường tròn đường kính là đường chéo."
    ],
    "memoryTip": "3 góc vuông = Hình chữ nhật; Trung tuyến cạnh huyền = nửa cạnh huyền.",
    "selfCheck": {
      "question": "Hình bình hành trở thành hình chữ nhật khi có thêm:",
      "options": {
        "A": "Hai cạnh kề bằng nhau",
        "B": "Hai đường chéo bằng nhau",
        "C": "Hai đường chéo vuông góc",
        "D": "Một đường chéo là phân giác"
      },
      "answer": "B",
      "explanation": "Hình bình hành có hai đường chéo bằng nhau là hình chữ nhật."
    },
    "related": []
  },
  {
    "id": "toan_8_hinh_hoc_hinh_thoi",
    "subject": "toan",
    "grade": 8,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Hình thoi",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Hình thoi.",
      "Vận dụng đúng quy tắc/công thức của Hình thoi vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Hình thoi là tứ giác có **bốn cạnh bằng nhau**.",
    "formulas": [
      "Diện tích: $S = \\frac{1}{2} d_1 d_2$ (nửa tích hai đường chéo)",
      "Hai đường chéo: **vuông góc** và là tia phân giác các góc."
    ],
    "formulaExplain": "Hình thoi cũng là một hình bình hành đặc biệt.",
    "conditions": "Các đường chéo cắt nhau tại trung điểm mỗi đường.",
    "example": {
      "prompt": "Hình thoi có hai đường chéo dài $6\\text{ cm}$ và $8\\text{ cm}$. Tính diện tích và cạnh hình thoi.",
      "solution": "$S = \\frac{1}{2} \\cdot 6 \\cdot 8 = 24\\text{ cm}^2$. Nửa chéo là $3, 4 \\Rightarrow$ cạnh $= \\sqrt{3^2 + 4^2} = 5\\text{ cm}$."
    },
    "method": [
      "Dấu hiệu nhanh: 4 cạnh bằng nhau, hoặc hình bình hành có 2 cạnh kề bằng nhau / 2 đường chéo vuông góc."
    ],
    "commonErrors": [
      "Quên nhân $\\frac{1}{2}$ khi tính diện tích theo hai đường chéo."
    ],
    "examTraps": [
      "Đường chéo chia hình thoi thành 4 tam giác vuông bằng nhau."
    ],
    "memoryTip": "Hình thoi: **4 cạnh bằng**, **2 chéo vuông góc**, $S = \\frac{1}{2} d_1 d_2$.",
    "selfCheck": {
      "question": "Diện tích hình thoi có hai đường chéo $10\\text{ cm}$ và $6\\text{ cm}$ là:",
      "options": {
        "A": "60 cm²",
        "B": "30 cm²",
        "C": "16 cm²",
        "D": "32 cm²"
      },
      "answer": "B",
      "explanation": "$S = \\frac{1}{2} \\cdot 10 \\cdot 6 = 30\\text{ cm}^2$."
    },
    "related": []
  },
  {
    "id": "toan_8_hinh_hoc_hinh_vuong",
    "subject": "toan",
    "grade": 8,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Hình vuông",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Hình vuông.",
      "Vận dụng đúng quy tắc/công thức của Hình vuông vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Hình vuông là tứ giác có **bốn góc vuông và bốn cạnh bằng nhau** (vừa là hình chữ nhật, vừa là hình thoi).",
    "formulas": [
      "$S = a^2$; $C = 4a$; Đường chéo: $d = a\\sqrt{2}$"
    ],
    "formulaExplain": "Hai đường chéo hình vuông bằng nhau, vuông góc, cắt nhau tại trung điểm và là phân giác các góc $45^\\circ$.",
    "conditions": "Phải chứng minh kết hợp cả đặc tính chữ nhật lẫn hình thoi.",
    "example": {
      "prompt": "Hình vuông cạnh $5\\text{ cm}$ có đường chéo dài bao nhiêu?",
      "solution": "$d = 5\\sqrt{2}\\text{ cm}$."
    },
    "method": [
      "Cách 1: Hình chữ nhật + 2 cạnh kề bằng (hoặc 2 chéo vuông góc). Cách 2: Hình thoi + 1 góc vuông (hoặc 2 chéo bằng)."
    ],
    "commonErrors": [
      "Chỉ chứng minh 4 cạnh bằng nhau mà vội kết luận hình vuông (mới chỉ là hình thoi!)."
    ],
    "examTraps": [
      "Tâm hình vuông là giao điểm 2 đường chéo, cách đều cả 4 đỉnh và 4 cạnh."
    ],
    "memoryTip": "Hình vuông = **Hình chữ nhật + Hình thoi**.",
    "selfCheck": {
      "question": "Hình chữ nhật trở thành hình vuông khi có thêm điều kiện:",
      "options": {
        "A": "Hai đường chéo bằng nhau",
        "B": "Hai cạnh kề bằng nhau",
        "C": "Các góc đối bằng nhau",
        "D": "Bốn góc vuông"
      },
      "answer": "B",
      "explanation": "Hình chữ nhật có hai cạnh kề bằng nhau là hình vuông."
    },
    "related": []
  },
  {
    "id": "toan_8_hinh_hoc_dinh_li_thales_thuan",
    "subject": "toan",
    "grade": 8,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Định lí Thalès thuận",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Định lí Thalès thuận.",
      "Vận dụng đúng quy tắc/công thức của Định lí Thalès thuận vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Nếu một đường thẳng **song song** với một cạnh của tam giác và cắt hai cạnh còn lại thì nó định ra trên hai cạnh đó những đoạn thẳng tương ứng **tỉ lệ**.",
    "formulas": [
      "Với $MN \\parallel BC$ ($M \\in AB, N \\in AC$): $\\frac{AM}{AB} = \\frac{AN}{AC}$; $\\frac{AM}{MB} = \\frac{AN}{NC}$; $\\frac{MB}{AB} = \\frac{NC}{AC}$"
    ],
    "formulaExplain": "Thứ tự đoạn trên hai cạnh phải hoàn toàn tương ứng nhau.",
    "conditions": "Bắt buộc có **giả thiết song song** ($MN \\parallel BC$).",
    "example": {
      "prompt": "Cho $MN \\parallel BC$, $AM = 2, MB = 4, AN = 3$. Tính $NC$.",
      "solution": "$\\frac{AM}{MB} = \\frac{AN}{NC} \\Rightarrow \\frac{2}{4} = \\frac{3}{NC} \\Rightarrow NC = 6$."
    },
    "method": [
      "Xác định rõ cặp đường song song → lập tỉ lệ đúng thứ tự trên→dưới."
    ],
    "commonErrors": [
      "Lập sai thứ tự tỉ lệ (trên/dưới bên trái = dưới/trên bên phải)."
    ],
    "examTraps": [
      "Thalès thuận dùng để **tính độ dài đoạn thẳng**."
    ],
    "memoryTip": "Song song → Tỉ lệ (trên/toàn = trên/toàn; trên/dưới = trên/dưới).",
    "selfCheck": {
      "question": "Cho $\\triangle ABC$, $DE \\parallel BC$ ($D \\in AB, E \\in AC$). Tỉ lệ thức đúng là:",
      "options": {
        "A": "AD/DB = AE/EC",
        "B": "AD/DB = EC/AE",
        "C": "AD/AB = EC/AC",
        "D": "DB/AB = AE/AC"
      },
      "answer": "A",
      "explanation": "Theo định lí Thalès thuận, $AD/DB = AE/EC$."
    },
    "related": []
  },
  {
    "id": "toan_8_hinh_hoc_dinh_li_thales_dao",
    "subject": "toan",
    "grade": 8,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Định lí Thalès đảo",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Định lí Thalès đảo.",
      "Vận dụng đúng quy tắc/công thức của Định lí Thalès đảo vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Nếu một đường thẳng cắt hai cạnh của tam giác và định ra trên hai cạnh đó những đoạn thẳng tương ứng **tỉ lệ** thì đường thẳng đó **song song** với cạnh còn lại.",
    "formulas": [
      "Nếu $\\frac{AM}{MB} = \\frac{AN}{NC}$ (hoặc $\\frac{AM}{AB} = \\frac{AN}{AC}$) $\\Rightarrow MN \\parallel BC$"
    ],
    "formulaExplain": "Dùng chủ yếu để **chứng minh hai đường thẳng song song**.",
    "conditions": "Điểm $M, N$ nằm tương ứng trên hai cạnh $AB, AC$ (cùng thứ tự).",
    "example": {
      "prompt": "Cho $\\triangle ABC$ có $AM = 3, MB = 6, AN = 4, NC = 8$. Chứng minh $MN \\parallel BC$.",
      "solution": "Ta có $\\frac{AM}{MB} = \\frac{3}{6} = \\frac{1}{2}$ và $\\frac{AN}{NC} = \\frac{4}{8} = \\frac{1}{2}$ nên $MN \\parallel BC$ (Thalès đảo)."
    },
    "method": [
      "Tính riêng 2 tỉ số → thấy bằng nhau → kết luận song song."
    ],
    "commonErrors": [
      "Dùng tỉ lệ đáy $MN/BC$ thay cho hai cạnh bên."
    ],
    "examTraps": [
      "Nhớ kiểm tra 2 điểm chia theo cùng 1 chiều từ đỉnh $A$."
    ],
    "memoryTip": "Thalès thuận: **// → tỉ lệ**. Thalès đảo: **tỉ lệ → //**.",
    "selfCheck": {
      "question": "Định lí Thalès đảo thường được dùng để chứng minh:",
      "options": {
        "A": "Hai góc bằng nhau",
        "B": "Hai đường thẳng song song",
        "C": "Hai đường thẳng vuông góc",
        "D": "Tam giác cân"
      },
      "answer": "B",
      "explanation": "Có cặp đoạn tương ứng tỉ lệ suy ra đường thẳng song song cạnh còn lại."
    },
    "related": []
  },
  {
    "id": "toan_8_hinh_hoc_he_qua_dinh_li_thales",
    "subject": "toan",
    "grade": 8,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Hệ quả định lí Thalès",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Hệ quả định lí Thalès.",
      "Vận dụng đúng quy tắc/công thức của Hệ quả định lí Thalès vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Nếu một đường thẳng cắt hai cạnh của tam giác và **song song** với cạnh còn lại thì nó tạo thành một **tam giác mới** có ba cạnh tương ứng tỉ lệ với ba cạnh của tam giác đã cho.",
    "formulas": [
      "Với $MN \\parallel BC$: $$\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}$$"
    ],
    "formulaExplain": "Khác với Thalès thuận, hệ quả có thêm tỉ lệ của **hai cạnh đáy** ($MN / BC$).",
    "conditions": "Chỉ được dùng tỉ lệ $\\frac{MN}{BC}$ với phần **trên chia toàn bộ** ($\\frac{AM}{AB}$), KHÔNG dùng $\\frac{AM}{MB}$!",
    "example": {
      "prompt": "Cho $MN \\parallel BC$, $AM = 2, MB = 4, BC = 9$. Tính $MN$.",
      "solution": "$AB = 2 + 4 = 6$. Theo hệ quả: $\\frac{MN}{BC} = \\frac{AM}{AB} \\Rightarrow \\frac{MN}{9} = \\frac{2}{6} \\Rightarrow MN = 3$."
    },
    "method": [
      "Muốn tính đáy $MN$ luôn phải tính độ dài **cả cạnh** $AB = AM + MB$ trước."
    ],
    "commonErrors": [
      "Lập sai $\\frac{MN}{BC} = \\frac{AM}{MB}$ (SAI — phải là $\\frac{AM}{AB}$!)."
    ],
    "examTraps": [
      "Hệ quả vẫn đúng khi $MN$ cắt phần kéo dài của hai cạnh (hình đồng hồ cát)."
    ],
    "memoryTip": "Muốn xài đáy $\\frac{MN}{BC}$ → bắt buộc dùng **Nhỏ / Lớn** ($\\frac{AM}{AB}$).",
    "selfCheck": {
      "question": "Cho $MN \\parallel BC$ ($M \\in AB, N \\in AC$), biết $AM = 3, AB = 9, BC = 12$. Độ dài $MN$ là:",
      "options": {
        "A": "4",
        "B": "6",
        "C": "3",
        "D": "9"
      },
      "answer": "A",
      "explanation": "$\\frac{MN}{12} = \\frac{3}{9} = \\frac{1}{3} \\Rightarrow MN = 4$."
    },
    "related": []
  },
  {
    "id": "toan_8_hinh_hoc_duong_trung_binh",
    "subject": "toan",
    "grade": 8,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Đường trung bình",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Đường trung bình.",
      "Vận dụng đúng quy tắc/công thức của Đường trung bình vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Đường trung bình của tam giác là đoạn thẳng nối **trung điểm hai cạnh** của tam giác.",
    "formulas": [
      "Nếu $M, N$ là trung điểm $AB, AC$ thì: $MN \\parallel BC$ và $MN = \\frac{1}{2} BC$"
    ],
    "formulaExplain": "Đường thẳng đi qua trung điểm 1 cạnh và song song cạnh thứ 2 thì đi qua trung điểm cạnh thứ 3.",
    "conditions": "Cần đủ **2 trung điểm** để kết luận đường trung bình.",
    "example": {
      "prompt": "Trong $\\triangle ABC$, $M, N$ là trung điểm $AB, AC$. Biết $BC = 14\\text{ cm}$. Tính $MN$.",
      "solution": "$MN$ là đường trung bình nên $MN = \\frac{1}{2} BC = 7\\text{ cm}$."
    },
    "method": [
      "Thấy bài cho 2 trung điểm → nối lại để có ngay song song và bằng nửa cạnh đối."
    ],
    "commonErrors": [
      "Lấy nhầm $BC = \\frac{1}{2} MN$ (đúng phải là $MN = \\frac{1}{2} BC$)."
    ],
    "examTraps": [
      "Ba đường trung bình chia tam giác thành 4 tam giác nhỏ bằng nhau."
    ],
    "memoryTip": "2 trung điểm → **// và bằng nửa đáy**.",
    "selfCheck": {
      "question": "Đoạn nối trung điểm 2 cạnh bên của tam giác có độ dài bằng:",
      "options": {
        "A": "Cạnh đáy",
        "B": "Nửa cạnh đáy",
        "C": "Hai lần cạnh đáy",
        "D": "1/3 cạnh đáy"
      },
      "answer": "B",
      "explanation": "Đường trung bình của tam giác song song và bằng nửa cạnh thứ ba."
    },
    "related": []
  },
  {
    "id": "toan_8_hinh_hoc_tinh_chat_duong_phan_giac",
    "subject": "toan",
    "grade": 8,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Tính chất đường phân giác",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Tính chất đường phân giác.",
      "Vận dụng đúng quy tắc/công thức của Tính chất đường phân giác vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Trong tam giác, đường phân giác của một góc chia cạnh đối diện thành hai đoạn thẳng **tỉ lệ với hai cạnh kề** hai đoạn ấy.",
    "formulas": [
      "Nếu $AD$ là phân giác góc $A$ ($D \\in BC$): $$\\frac{DB}{DC} = \\frac{AB}{AC}$$"
    ],
    "formulaExplain": "Áp dụng được cho cả đường phân giác trong và phân giác ngoài.",
    "conditions": "Chú ý đặt đúng tương ứng đoạn nào kề cạnh nào.",
    "example": {
      "prompt": "$\\triangle ABC$ có $AB = 6, AC = 9$, phân giác $AD$ ($D \\in BC$). Tính tỉ số $DB/DC$.",
      "solution": "$\\frac{DB}{DC} = \\frac{AB}{AC} = \\frac{6}{9} = \\frac{2}{3}$."
    },
    "method": [
      "Lập tỉ lệ $\\frac{DB}{AB} = \\frac{DC}{AC}$ để dễ tránh nhầm lẫn."
    ],
    "commonErrors": [
      "Đặt nhầm $\\frac{DB}{DC} = \\frac{AC}{AB}$ (ngược thứ tự)."
    ],
    "examTraps": [
      "Thường kết hợp với $DB + DC = BC$ để tính độ dài cụ thể của $DB$ và $DC$."
    ],
    "memoryTip": "Phân giác $AD$: **DB đi với AB — DC đi với AC**.",
    "selfCheck": {
      "question": "Cho $\\triangle ABC$ có $AB = 4, AC = 8$, phân giác trong $AD$. Nếu $BD = 2$ thì $DC$ bằng:",
      "options": {
        "A": "1",
        "B": "2",
        "C": "4",
        "D": "6"
      },
      "answer": "C",
      "explanation": "$\\frac{BD}{DC} = \\frac{AB}{AC} \\Rightarrow \\frac{2}{DC} = \\frac{4}{8} \\Rightarrow DC = 4$."
    },
    "related": []
  },
  {
    "id": "toan_8_hinh_hoc_tam_giac_dong_dang",
    "subject": "toan",
    "grade": 8,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Tam giác đồng dạng",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Tam giác đồng dạng.",
      "Vận dụng đúng quy tắc/công thức của Tam giác đồng dạng vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Hai tam giác đồng dạng có các góc tương ứng bằng nhau và các cạnh tương ứng **tỉ lệ** theo cùng một tỉ số $k$.",
    "formulas": [
      "3 trường hợp: **c.c.c** — **c.g.c** — **g.g** (góc – góc hay dùng nhất!)",
      "Tỉ số chu vi = $k$; tỉ số diện tích = **$k^2$**"
    ],
    "formulaExplain": "Từ 2 tam giác đồng dạng suy ra ngay hệ thức tích chéo (vd: $AB^2 = BH \\cdot BC$).",
    "conditions": "Bắt buộc viết **đúng thứ tự đỉnh tương ứng** khi kí hiệu $\\triangle ABC \\sim \\triangle DEF$.",
    "example": {
      "prompt": "$\\triangle ABC \\sim \\triangle DEF$ theo tỉ số $k = 2$. Tỉ số diện tích là bao nhiêu?",
      "solution": "$\\frac{S_{ABC}}{S_{DEF}} = k^2 = 2^2 = 4$."
    },
    "method": [
      "Để chứng minh 2 tam giác đồng dạng trong đề thi 10, luôn ưu tiên tìm **2 cặp góc bằng nhau (g.g)** trước."
    ],
    "commonErrors": [
      "Viết sai thứ tự đỉnh nên lập sai cặp cạnh tỉ lệ.",
      "Lấy tỉ số diện tích bằng $k$ thay vì $k^2$."
    ],
    "examTraps": [
      "Chú ý góc xen giữa hai cạnh tỉ lệ khi dùng trường hợp c.g.c."
    ],
    "memoryTip": "Ưu tiên **g.g**; Nhớ tỉ số **diện tích = $k^2$**.",
    "selfCheck": {
      "question": "Hai tam giác đồng dạng theo tỉ số $k = 3$ thì tỉ số chu vi bằng:",
      "options": {
        "A": "3",
        "B": "6",
        "C": "9",
        "D": "1/3"
      },
      "answer": "A",
      "explanation": "Tỉ số chu vi bằng đúng tỉ số đồng dạng $k = 3$; tỉ số diện tích mới là $k^2 = 9$."
    },
    "related": []
  },
  {
    "id": "toan_8_thong_ke_va_xac_suat_xac_suat_li_thuyet",
    "subject": "toan",
    "grade": 8,
    "category": "Thống kê và xác suất",
    "subcategory": "Thống kê và xác suất",
    "name": "Xác suất lí thuyết",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Xác suất lí thuyết.",
      "Vận dụng đúng quy tắc/công thức của Xác suất lí thuyết vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Xác suất lí thuyết của một biến cố $A$ là tỉ số giữa số kết quả thuận lợi và tổng số kết quả có thể xảy ra (khi các kết quả đồng khả năng).",
    "formulas": [
      "$$P(A) = \\frac{\\text{Số kết quả thuận lợi cho } A}{\\text{Tổng số kết quả có thể xảy ra}}$$"
    ],
    "formulaExplain": "Xác suất luôn có giá trị từ $0$ (biến cố không thể) đến $1$ (biến cố chắc chắn).",
    "conditions": "Các kết quả phải đồng khả năng.",
    "example": {
      "prompt": "Rút ngẫu nhiên 1 thẻ từ 10 thẻ đánh số 1–10. Tính xác suất rút được số chia hết cho 5.",
      "solution": "Các số thuận lợi: $\\{5, 10\\}$ (2 số) $\\Rightarrow P = \\frac{2}{10} = 0{,}2$."
    },
    "method": [
      "Đếm đúng tổng số phần tử và số phần tử thuận lợi rồi rút gọn."
    ],
    "commonErrors": [
      "Tính ra xác suất $> 1$ hoặc $< 0$."
    ],
    "examTraps": [
      "Biến cố đối: $P(\\overline{A}) = 1 - P(A)$."
    ],
    "memoryTip": "Thuận lợi chia Tất cả — kết quả luôn $\\in [0; 1]$.",
    "selfCheck": {
      "question": "Xác suất của một biến cố chắc chắn luôn bằng:",
      "options": {
        "A": "0",
        "B": "0,5",
        "C": "1",
        "D": "100"
      },
      "answer": "C",
      "explanation": "Biến cố chắc chắn có xác suất bằng $1$ (tức $100\\%$)."
    },
    "related": []
  },
  {
    "id": "toan_8_thong_ke_va_xac_suat_xac_suat_thuc_nghiem",
    "subject": "toan",
    "grade": 8,
    "category": "Thống kê và xác suất",
    "subcategory": "Thống kê và xác suất",
    "name": "Xác suất thực nghiệm",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Xác suất thực nghiệm.",
      "Vận dụng đúng quy tắc/công thức của Xác suất thực nghiệm vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Xác suất thực nghiệm của biến cố $A$ sau $n$ lần thử được tính bằng tỉ số giữa số lần $A$ xảy ra ($k$) và tổng số lần thực hiện phép thử ($n$).",
    "formulas": [
      "$$P_{\\text{thực nghiệm}}(A) = \\frac{k}{n}$$"
    ],
    "formulaExplain": "Khi số lần thử $n$ càng lớn, xác suất thực nghiệm càng tiến gần về xác suất lí thuyết.",
    "conditions": "$0 \\le k \\le n$, $n > 0$.",
    "example": {
      "prompt": "Tung đồng xu 50 lần thấy có 27 lần ra mặt sấp. Tính xác suất thực nghiệm ra mặt sấp.",
      "solution": "$P = \\frac{27}{50} = 0{,}54 = 54\\%$."
    },
    "method": [
      "Lấy số lần xuất hiện thực tế chia cho tổng số lần thử."
    ],
    "commonErrors": [
      "Trả lời mặc định $0{,}5$ theo lí thuyết khi đề hỏi xác suất **thực nghiệm**."
    ],
    "examTraps": [
      "Đọc kỹ đề hỏi xác suất lí thuyết hay thực nghiệm."
    ],
    "memoryTip": "Thực nghiệm = **Số lần xảy ra / Tổng số lần thử**.",
    "selfCheck": {
      "question": "Gieo xúc xắc 20 lần, mặt 6 xuất hiện 5 lần. Xác suất thực nghiệm của mặt 6 là:",
      "options": {
        "A": "1/6",
        "B": "1/4",
        "C": "1/5",
        "D": "1/2"
      },
      "answer": "B",
      "explanation": "$P = 5 / 20 = 1/4 = 0{,}25$."
    },
    "related": []
  },
  {
    "id": "toan_9_dai_so_he_phuong_trinh_bac_nhat_hai_an",
    "subject": "toan",
    "grade": 9,
    "category": "Đại số",
    "subcategory": "Đại số",
    "name": "Hệ phương trình bậc nhất hai ẩn",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Hệ phương trình bậc nhất hai ẩn.",
      "Vận dụng đúng quy tắc/công thức của Hệ phương trình bậc nhất hai ẩn vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Hệ hai phương trình bậc nhất hai ẩn có dạng gồm hai phương trình tuyến tính theo x và y. Nghiệm của hệ là cặp số (x₀; y₀) đồng thời thỏa mãn cả hai phương trình.",
    "formulas": [
      "$$\\begin{cases} ax + by = c \\\\ a'x + b'y = c' \\end{cases}$$",
      "Phương pháp thế: rút 1 ẩn từ phương trình này rồi thế vào phương trình còn lại.",
      "Phương pháp cộng đại số: nhân hệ số thích hợp để hệ số của 1 ẩn bằng nhau hoặc đối nhau, rồi trừ/cộng vế theo vế."
    ],
    "formulaExplain": "x, y là hai ẩn; a, b, c, a', b', c' là các số thực đã biết (trong mỗi phương trình, hệ số của x và y không đồng thời bằng 0).",
    "conditions": "Hệ có nghiệm duy nhất khi a/a' ≠ b/b' (nếu a', b' ≠ 0); vô nghiệm khi a/a' = b/b' ≠ c/c'; vô số nghiệm khi a/a' = b/b' = c/c'.",
    "example": {
      "prompt": "Giải hệ phương trình: { 2x + y = 7 ; x - y = 2 }",
      "solution": "Cộng hai phương trình vế theo vế:\n(2x + y) + (x - y) = 7 + 2 ⇒ 3x = 9 ⇒ x = 3.\nThay x = 3 vào phương trình x - y = 2:\n3 - y = 2 ⇒ y = 1.\nVậy hệ có nghiệm duy nhất (x; y) = (3; 1)."
    },
    "method": [
      "Chọn phương pháp thế nếu có hệ số 1 hoặc -1; chọn cộng đại số nếu dễ khử 1 ẩn.",
      "Tìm giá trị ẩn thứ nhất rồi thế lại phương trình đơn giản nhất để tìm ẩn thứ hai.",
      "Thay (x; y) vào CẢ HAI phương trình ban đầu để kiểm tra."
    ],
    "commonErrors": [
      "Đổi dấu sai khi chuyển vế hoặc khi trừ vế theo vế hai phương trình.",
      "Quên kết luận nghiệm dưới dạng cặp số (x; y)."
    ],
    "examTraps": [
      "Bài toán chứa tham số m yêu cầu tìm m để hệ có nghiệm duy nhất thỏa điều kiện (ví dụ x > 0, y > 0).",
      "Đặt ẩn phụ với hệ phương trình chứa phân thức 1/(x-1), 1/(y+2) nhưng quên điều kiện mẫu khác 0."
    ],
    "memoryTip": "Thế khi thấy hệ số 1, cộng khi thấy đối nhau — thử lại cả hai phương trình mới yên tâm ghi đáp số.",
    "selfCheck": {
      "question": "Nghiệm của hệ phương trình { x + y = 5 ; x - y = 1 } là:",
      "options": {
        "A": "(3; 2)",
        "B": "(2; 3)",
        "C": "(4; 1)",
        "D": "(3; -2)"
      },
      "answer": "A",
      "explanation": "Cộng hai vế: 2x = 6 ⇒ x = 3; thay vào x + y = 5 ⇒ y = 2."
    },
    "related": [
      "Giải toán bằng cách lập hệ phương trình",
      "Hàm số bậc nhất y = ax + b"
    ]
  },
  {
    "id": "toan_9_dai_so_giai_toan_bang_cach_lap_he_phuong_trinh",
    "subject": "toan",
    "grade": 9,
    "category": "Đại số",
    "subcategory": "Đại số",
    "name": "Giải toán bằng cách lập hệ phương trình",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Giải toán bằng cách lập hệ phương trình.",
      "Vận dụng đúng quy tắc/công thức của Giải toán bằng cách lập hệ phương trình vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Là phương pháp chọn hai ẩn biểu thị hai đại lượng chưa biết, lập hai phương trình theo giả thiết bài toán rồi giải hệ phương trình để tìm kết quả thực tế.",
    "formulas": [
      "Chuyển động: $s = v \\cdot t$",
      "Năng suất / Làm chung: $\\text{Năng suất} = \\frac{\\text{Khối lượng công việc}}{\\text{Thời gian}}$",
      "Số có hai chữ số: $\\overline{ab} = 10a + b$ ($1 \\le a \\le 9$, $0 \\le b \\le 9$, $a,b \\in \\mathbb{N}$)"
    ],
    "formulaExplain": "$s$ là quãng đường, $v$ là vận tốc, $t$ là thời gian. Với bài làm chung, coi toàn bộ công việc là $1$ đơn vị.",
    "conditions": "Bắt buộc đặt điều kiện cho ẩn phù hợp thực tế (ví dụ: vận tốc $> 0$, số người nguyên dương, chữ số nguyên từ $0$ đến $9$).",
    "example": {
      "prompt": "Tổng hai số bằng $25$. Số lớn hơn số bé $7$ đơn vị. Tìm hai số đó.",
      "solution": "Gọi số lớn là $x$, số bé là $y$ ($x > y$).\nTheo đề ta có hệ: $\\begin{cases} x + y = 25 \\\\ x - y = 7 \\end{cases}$.\nCộng từng vế: $2x = 32 \\Rightarrow x = 16$.\nThay vào phương trình đầu: $y = 25 - 16 = 9$ (thỏa mãn).\nVậy hai số cần tìm là $16$ và $9$."
    },
    "method": [
      "Bước 1: Chọn hai ẩn, ghi rõ đơn vị và điều kiện thích hợp.",
      "Bước 2: Biểu diễn các đại lượng liên quan qua hai ẩn và lập hai phương trình.",
      "Bước 3: Giải hệ bằng phương pháp thế hoặc cộng đại số.",
      "Bước 4: Đối chiếu điều kiện rồi kết luận đúng yêu cầu đề."
    ],
    "commonErrors": [
      "Quên đặt điều kiện hoặc quên đơn vị cho ẩn.",
      "Không đổi cùng đơn vị thời gian (ví dụ: phút sang giờ) trước khi lập phương trình."
    ],
    "examTraps": [
      "Bài toán phần trăm: tăng $a\\%$ nghĩa là nhân với $(1 + \\frac{a}{100})$, giảm $a\\%$ là nhân với $(1 - \\frac{a}{100})$."
    ],
    "memoryTip": "Chọn ẩn → Lập 2 phương trình → Giải hệ → So điều kiện → Kết luận.",
    "selfCheck": {
      "question": "Gọi $x, y$ là hai số tự nhiên biết tổng là $12$ và hiệu là $4$ ($x > y$). Giá trị của $x$ là:",
      "options": {
        "A": "4",
        "B": "6",
        "C": "8",
        "D": "10"
      },
      "answer": "C",
      "explanation": "Ta có $x + y = 12$ và $x - y = 4 \\Rightarrow 2x = 16 \\Rightarrow x = 8$."
    },
    "related": []
  },
  {
    "id": "toan_9_dai_so_phuong_trinh_tich",
    "subject": "toan",
    "grade": 9,
    "category": "Đại số",
    "subcategory": "Đại số",
    "name": "Phương trình tích",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Phương trình tích.",
      "Vận dụng đúng quy tắc/công thức của Phương trình tích vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Phương trình tích có dạng tích của hai hay nhiều biểu thức đại số bằng $0$. Một tích bằng $0$ khi và chỉ khi ít nhất một thừa số bằng $0$.",
    "formulas": [
      "$$A(x) \\cdot B(x) = 0 \\iff A(x) = 0 \\text{ hoặc } B(x) = 0$$"
    ],
    "formulaExplain": "$A(x), B(x)$ là các đa thức hoặc biểu thức chứa ẩn $x$.",
    "conditions": "Chuyển hết các hạng tử về một vế để vế còn lại bằng $0$ trước khi phân tích thành nhân tử.",
    "example": {
      "prompt": "Giải phương trình: $(2x - 4)(x + 3) = 0$.",
      "solution": "Ta có $2x - 4 = 0$ hoặc $x + 3 = 0$.\n- Với $2x - 4 = 0 \\Rightarrow x = 2$.\n- Với $x + 3 = 0 \\Rightarrow x = -3$.\nVậy tập nghiệm của phương trình là $S = \\{2; -3\\}$."
    },
    "method": [
      "Đưa phương trình về dạng vế phải bằng $0$.",
      "Phân tích vế trái thành nhân tử (đặt nhân tử chung, hằng đẳng thức, nhóm hạng tử).",
      "Cho từng nhân tử bằng $0$ và giải từng phương trình nhỏ.",
      "Kết luận đầy đủ tất cả các nghiệm."
    ],
    "commonErrors": [
      "Chia cả hai vế cho biểu thức chứa ẩn dẫn đến mất nghiệm (nhất là nghiệm làm biểu thức đó bằng $0$)."
    ],
    "examTraps": [
      "Gặp phương trình kiểu $x(x-1) = 2(x-1)$, hãy chuyển vế đặt $(x-1)$ làm nhân tử chung, tuyệt đối không giản ước $(x-1)$."
    ],
    "memoryTip": "Thấy hai vế giống nhau đừng vội gạch — chuyển vế đặt nhân tử chung để khỏi mất nghiệm!",
    "selfCheck": {
      "question": "Tập nghiệm của phương trình $x(x - 5) = 0$ là:",
      "options": {
        "A": "{5}",
        "B": "{0}",
        "C": "{0; 5}",
        "D": "{0; -5}"
      },
      "answer": "C",
      "explanation": "$x(x - 5) = 0 \\iff x = 0$ hoặc $x - 5 = 0 \\iff x = 5$."
    },
    "related": []
  },
  {
    "id": "toan_9_dai_so_phuong_trinh_chua_an_o_mau",
    "subject": "toan",
    "grade": 9,
    "category": "Đại số",
    "subcategory": "Đại số",
    "name": "Phương trình chứa ẩn ở mẫu",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Phương trình chứa ẩn ở mẫu.",
      "Vận dụng đúng quy tắc/công thức của Phương trình chứa ẩn ở mẫu vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Là phương trình có ít nhất một phân thức chứa ẩn ở mẫu. Luôn phải tìm điều kiện xác định (ĐKXĐ) để mọi mẫu thức khác $0$.",
    "formulas": [
      "Điều kiện xác định của phân thức $\\frac{A(x)}{B(x)}$ là $B(x) \\neq 0$"
    ],
    "formulaExplain": "ĐKXĐ giúp loại bỏ nghiệm ngoại lai làm mẫu số bằng $0$ (không có nghĩa).",
    "conditions": "Bắt buộc tìm ĐKXĐ ngay dòng đầu tiên và đối chiếu ĐKXĐ ở bước kết luận.",
    "example": {
      "prompt": "Giải phương trình: $\\frac{x + 1}{x - 2} = 2$.",
      "solution": "ĐKXĐ: $x \\neq 2$.\nQuy đồng và khử mẫu: $x + 1 = 2(x - 2)$\n$\\Leftrightarrow x + 1 = 2x - 4 \\Leftrightarrow x = 5$ (thỏa mãn ĐKXĐ).\nVậy nghiệm của phương trình là $x = 5$."
    },
    "method": [
      "Bước 1: Tìm điều kiện xác định (cho mọi mẫu thức khác $0$).",
      "Bước 2: Quy đồng mẫu hai vế rồi khử mẫu (dùng dấu $\\Rightarrow$ khi khử mẫu).",
      "Bước 3: Giải phương trình mới thu được.",
      "Bước 4: Đối chiếu ĐKXĐ, nhận nghiệm thỏa mãn và loại nghiệm ngoại lai."
    ],
    "commonErrors": [
      "Quên tìm ĐKXĐ hoặc quên loại nghiệm trùng với giá trị làm mẫu bằng $0$.",
      "Quy đồng thiếu mẫu ở hạng tử nguyên."
    ],
    "examTraps": [
      "Kết quả giải ra đúng bằng giá trị bị cấm trong ĐKXĐ → phương trình vô nghiệm."
    ],
    "memoryTip": "Mở bài ghi ĐKXĐ — Kết bài soi ĐKXĐ!",
    "selfCheck": {
      "question": "Điều kiện xác định của phương trình $\\frac{1}{x - 3} + \\frac{2}{x + 1} = 0$ là:",
      "options": {
        "A": "x ≠ 3",
        "B": "x ≠ -1",
        "C": "x ≠ 3 và x ≠ -1",
        "D": "x ≠ 0"
      },
      "answer": "C",
      "explanation": "Cho hai mẫu khác 0: $x - 3 \\neq 0 \\Rightarrow x \\neq 3$ và $x + 1 \\neq 0 \\Rightarrow x \\neq -1$."
    },
    "related": []
  },
  {
    "id": "toan_9_dai_so_bat_dang_thuc",
    "subject": "toan",
    "grade": 9,
    "category": "Đại số",
    "subcategory": "Đại số",
    "name": "Bất đẳng thức",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Bất đẳng thức.",
      "Vận dụng đúng quy tắc/công thức của Bất đẳng thức vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Bất đẳng thức là hệ thức biểu thị quan hệ lớn hơn ($>$), nhỏ hơn ($<$), lớn hơn hoặc bằng ($\\ge$), nhỏ hơn hoặc bằng ($\\le$) giữa hai số hoặc hai biểu thức.",
    "formulas": [
      "Cộng cùng một số: $a < b \\Rightarrow a + c < b + c$",
      "Nhân số dương ($c > 0$): $a < b \\Rightarrow ac < bc$",
      "Nhân số âm ($c < 0$): $a < b \\Rightarrow ac > bc$ (đổi chiều!)",
      "Tính chất bắc cầu: $a < b$ và $b < c \\Rightarrow a < c$"
    ],
    "formulaExplain": "Khi nhân hoặc chia cả hai vế của bất đẳng thức với một số **âm**, bắt buộc phải đổi chiều bất đẳng thức.",
    "conditions": "Chú ý kiểm tra dấu của biểu thức $c$ trước khi nhân/chia hai vế.",
    "example": {
      "prompt": "Cho $a > b$. So sánh $-3a + 5$ và $-3b + 5$.",
      "solution": "Vì $a > b$ và $-3 < 0$, nhân hai vế với $-3$ (đổi chiều): $-3a < -3b$.\nCộng $5$ vào hai vế (giữ nguyên chiều): $-3a + 5 < -3b + 5$."
    },
    "method": [
      "Xuất phát từ giả thiết ban đầu ($a < b$ hoặc $a \\ge b$).",
      "Thực hiện nhân/chia trước rồi mới cộng/trừ.",
      "Luôn kiểm tra dấu số nhân/chia để giữ hay đổi chiều."
    ],
    "commonErrors": [
      "Quên đổi chiều bất đẳng thức khi nhân/chia cho số âm.",
      "Nhầm lẫn giữa dấu $>$ và $\\ge$."
    ],
    "examTraps": [
      "Nếu $a > b$, chưa chắc $a^2 > b^2$ (ví dụ $1 > -2$ nhưng $1^2 < (-2)^2$). Chỉ bình phương khi biết cả hai vế không âm."
    ],
    "memoryTip": "Cộng trừ giữ chiều — Nhân dương giữ chiều — Nhân âm ĐỔI CHIỀU.",
    "selfCheck": {
      "question": "Nếu $a < b$ thì bất đẳng thức nào sau đây đúng?",
      "options": {
        "A": "-2a < -2b",
        "B": "-2a > -2b",
        "C": "a + 3 > b + 3",
        "D": "2a > 2b"
      },
      "answer": "B",
      "explanation": "Nhân hai vế $a < b$ với $-2 < 0$ phải đổi chiều thành $-2a > -2b$."
    },
    "related": []
  },
  {
    "id": "toan_9_dai_so_bat_phuong_trinh_bac_nhat_mot_an",
    "subject": "toan",
    "grade": 9,
    "category": "Đại số",
    "subcategory": "Đại số",
    "name": "Bất phương trình bậc nhất một ẩn",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Bất phương trình bậc nhất một ẩn.",
      "Vận dụng đúng quy tắc/công thức của Bất phương trình bậc nhất một ẩn vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Là bất phương trình có dạng $ax + b < 0$ (hoặc $> 0, \\le 0, \\ge 0$) trong đó $a, b$ là các số đã cho và $a \\neq 0$.",
    "formulas": [
      "$$ax + b < 0 \\quad (a \\neq 0)$$",
      "Nếu $a > 0$: $x < -\\frac{b}{a}$",
      "Nếu $a < 0$: $x > -\\frac{b}{a}$ (đổi chiều!)"
    ],
    "formulaExplain": "Nghiệm của bất phương trình là tất cả giá trị của $x$ làm bất đẳng thức đúng.",
    "conditions": "Bắt buộc xét dấu hệ số $a$ trước khi chia hai vế cho $a$.",
    "example": {
      "prompt": "Giải bất phương trình: $-3x + 6 \\ge 0$.",
      "solution": "Chuyển vế: $-3x \\ge -6$.\nChia hai vế cho $-3 < 0$ (đổi chiều): $x \\le 2$.\nVậy nghiệm của bất phương trình là $x \\le 2$."
    },
    "method": [
      "Chuyển các hạng tử chứa ẩn về một vế, hằng số về vế kia.",
      "Thu gọn thành dạng $ax > m$ (hoặc $<, \\ge, \\le$).",
      "Chia hai vế cho $a$ (đổi chiều nếu $a < 0$) và kết luận."
    ],
    "commonErrors": [
      "Chia cho hệ số âm mà quên đổi chiều bất phương trình."
    ],
    "examTraps": [
      "Bài toán thực tế yêu cầu tìm số nguyên lớn nhất/nhỏ nhất: đọc kỹ xem nghiệm có lấy dấu $=$ hay không."
    ],
    "memoryTip": "Chuyển vế đổi dấu — Chia âm đổi chiều!",
    "selfCheck": {
      "question": "Nghiệm của bất phương trình $2x - 8 > 0$ là:",
      "options": {
        "A": "x > 4",
        "B": "x < 4",
        "C": "x ≥ 4",
        "D": "x > -4"
      },
      "answer": "A",
      "explanation": "$2x > 8 \\Rightarrow x > 4$ (chia cho $2 > 0$ giữ nguyên chiều)."
    },
    "related": []
  },
  {
    "id": "toan_9_dai_so_can_bac_hai",
    "subject": "toan",
    "grade": 9,
    "category": "Đại số",
    "subcategory": "Đại số",
    "name": "Căn bậc hai",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Căn bậc hai.",
      "Vận dụng đúng quy tắc/công thức của Căn bậc hai vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Căn bậc hai của một số thực không âm a là số x sao cho x² = a. Biểu thức √A xác định (có nghĩa) khi và chỉ khi A ≥ 0.",
    "formulas": [
      "$$\\sqrt{A^2} = |A| = \\begin{cases} A & (A \\ge 0) \\\\ -A & (A < 0) \\end{cases}$$",
      "$$\\sqrt{A \\cdot B} = \\sqrt{A}\\cdot\\sqrt{B} \\quad (A \\ge 0, B \\ge 0)$$",
      "$$\\sqrt{\\frac{A}{B}} = \\frac{\\sqrt{A}}{\\sqrt{B}} \\quad (A \\ge 0, B > 0)$$"
    ],
    "formulaExplain": "A, B là các biểu thức đại số dưới dấu căn; |A| là giá trị tuyệt đối của A.",
    "conditions": "Mọi biến đổi rút gọn căn thức đều phải giữ nguyên điều kiện xác định (biểu thức trong căn ≥ 0, mẫu thức ≠ 0).",
    "example": {
      "prompt": "Rút gọn biểu thức √((2 - √5)²).",
      "solution": "√((2 - √5)²) = |2 - √5|.\nVì 2 = √4 < √5 nên 2 - √5 < 0.\nDo đó |2 - √5| = √5 - 2."
    },
    "method": [
      "Tìm điều kiện xác định (ĐKXĐ) ngay từ đầu bài.",
      "Phân tích biểu thức dưới căn thành bình phương hoặc nhân tử.",
      "Dùng √(A²) = |A| và xét dấu trước khi bỏ dấu giá trị tuyệt đối.",
      "Trục căn thức ở mẫu nếu cần."
    ],
    "commonErrors": [
      "Viết sai √(A²) = A khi chưa biết A không âm.",
      "Nhầm lẫn √(A + B) = √A + √B (đây là khẳng định SAI!)."
    ],
    "examTraps": [
      "Đề thi câu rút gọn luôn yêu cầu kết luận kèm ĐKXĐ và kiểm tra ĐKXĐ khi giải phương trình tìm x từ biểu thức đã rút gọn."
    ],
    "memoryTip": "Căn bình phương nhớ mở trị tuyệt đối; cộng trong căn tuyệt đối không tách rời!",
    "selfCheck": {
      "question": "Điều kiện xác định của biểu thức √(2x - 6) là:",
      "options": {
        "A": "x > 3",
        "B": "x ≥ 3",
        "C": "x ≤ 3",
        "D": "x ≥ -3"
      },
      "answer": "B",
      "explanation": "Cần 2x - 6 ≥ 0 ⇔ 2x ≥ 6 ⇔ x ≥ 3."
    },
    "related": [
      "Biến đổi căn thức",
      "Căn bậc ba",
      "Căn bậc hai số học"
    ]
  },
  {
    "id": "toan_9_dai_so_can_bac_ba",
    "subject": "toan",
    "grade": 9,
    "category": "Đại số",
    "subcategory": "Đại số",
    "name": "Căn bậc ba",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Căn bậc ba.",
      "Vận dụng đúng quy tắc/công thức của Căn bậc ba vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Căn bậc ba của một số thực $a$ là số thực $x$ sao cho $x^3 = a$. Kí hiệu là $\\sqrt[3]{a}$. Mọi số thực (âm, dương, $0$) đều có đúng một căn bậc ba.",
    "formulas": [
      "$$\\sqrt[3]{a} = x \\iff x^3 = a$$",
      "$$(\\sqrt[3]{a})^3 = \\sqrt[3]{a^3} = a$$",
      "$$\\sqrt[3]{ab} = \\sqrt[3]{a} \\cdot \\sqrt[3]{b}$$"
    ],
    "formulaExplain": "Khác với căn bậc hai, biểu thức bên trong căn bậc ba **có thể mang giá trị âm**.",
    "conditions": "Xác định với mọi số thực $a \\in \\mathbb{R}$ (không cần $a \\ge 0$).",
    "example": {
      "prompt": "Tính giá trị biểu thức: $\\sqrt[3]{-27} + \\sqrt[3]{64}$.",
      "solution": "Vì $(-3)^3 = -27$ nên $\\sqrt[3]{-27} = -3$.\nVì $4^3 = 64$ nên $\\sqrt[3]{64} = 4$.\nDo đó $\\sqrt[3]{-27} + \\sqrt[3]{64} = -3 + 4 = 1$."
    },
    "method": [
      "Phân tích số trong căn thành lập phương của một số (vd: $8 = 2^3, 27 = 3^3, 64 = 4^3, 125 = 5^3$).",
      "Đưa ra ngoài dấu căn, giữ nguyên dấu âm nếu có."
    ],
    "commonErrors": [
      "Nhầm lẫn đặt điều kiện $a \\ge 0$ như căn bậc hai.",
      "Lấy dấu trị tuyệt đối $|a|$ khi rút gọn $\\sqrt[3]{a^3}$."
    ],
    "examTraps": [
      "$\\sqrt[3]{a^3} = a$ (không có dấu giá trị tuyệt đối!), còn $\\sqrt{a^2} = |a|$."
    ],
    "memoryTip": "Căn bậc ba cực dễ chịu: số âm cũng tính được, ra thẳng $a$ không cần trị tuyệt đối.",
    "selfCheck": {
      "question": "Giá trị của $\\sqrt[3]{-8}$ là:",
      "options": {
        "A": "2",
        "B": "-2",
        "C": "Không tồn tại",
        "D": "±2"
      },
      "answer": "B",
      "explanation": "Vì $(-2)^3 = -8$ nên $\\sqrt[3]{-8} = -2$."
    },
    "related": []
  },
  {
    "id": "toan_9_dai_so_bien_doi_can_thuc",
    "subject": "toan",
    "grade": 9,
    "category": "Đại số",
    "subcategory": "Đại số",
    "name": "Biến đổi căn thức",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Biến đổi căn thức.",
      "Vận dụng đúng quy tắc/công thức của Biến đổi căn thức vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Là các phép biến đổi giúp rút gọn biểu thức chứa căn bậc hai bằng cách đưa thừa số ra/vào dấu căn, khử mẫu của biểu thức lấy căn và trục căn thức ở mẫu.",
    "formulas": [
      "$$\\sqrt{A^2B} = |A|\\sqrt{B} \\quad (B \\ge 0)$$",
      "$$\\frac{A}{\\sqrt{B}} = \\frac{A\\sqrt{B}}{B} \\quad (B > 0)$$",
      "$$\\frac{C}{\\sqrt{A} \\pm \\sqrt{B}} = \\frac{C(\\sqrt{A} \\mp \\sqrt{B})}{A - B} \\quad (A,B \\ge 0, A \\neq B)$$"
    ],
    "formulaExplain": "Dùng biểu thức liên hợp $(\\sqrt{A} + \\sqrt{B})(\\sqrt{A} - \\sqrt{B}) = A - B$ để làm mất căn ở mẫu.",
    "conditions": "Luôn kiểm tra điều kiện xác định của biểu thức trong căn ($\\ge 0$) và ở mẫu ($\\neq 0$).",
    "example": {
      "prompt": "Rút gọn biểu thức: $P = \\sqrt{12} + \\sqrt{27} - \\frac{6}{\\sqrt{3}}$.",
      "solution": "Ta có $\\sqrt{12} = 2\\sqrt{3}$, $\\sqrt{27} = 3\\sqrt{3}$, $\\frac{6}{\\sqrt{3}} = \\frac{6\\sqrt{3}}{3} = 2\\sqrt{3}$.\nVậy $P = 2\\sqrt{3} + 3\\sqrt{3} - 2\\sqrt{3} = 3\\sqrt{3}$."
    },
    "method": [
      "Tìm ĐKXĐ nếu đề chưa cho.",
      "Tách số chính phương đưa ra ngoài căn.",
      "Trục căn thức ở mẫu bằng nhân liên hợp hoặc quy đồng mẫu.",
      "Nhóm các căn thức đồng dạng để thu gọn."
    ],
    "commonErrors": [
      "Quên dấu giá trị tuyệt đối khi đưa thừa số biến ra ngoài căn: $\\sqrt{x^2} = |x|$.",
      "Cộng sai $\\sqrt{a} + \\sqrt{b} = \\sqrt{a+b}$ (hoàn toàn SAI!)."
    ],
    "examTraps": [
      "Với biểu thức chứa ẩn $x$, đọc kỹ đề cho $x \\ge 0$ hay $x < 0$ để phá dấu $|x|$ cho đúng."
    ],
    "memoryTip": "Nhớ trục căn: nhân cả tử và mẫu với lượng liên hợp ngược dấu.",
    "selfCheck": {
      "question": "Kết quả rút gọn $\\frac{2}{\\sqrt{3} - 1}$ là:",
      "options": {
        "A": "√3 - 1",
        "B": "√3 + 1",
        "C": "2√3 + 2",
        "D": "1 - √3"
      },
      "answer": "B",
      "explanation": "Nhân cả tử và mẫu với $(\\sqrt{3}+1)$: $\\frac{2(\\sqrt{3}+1)}{3-1} = \\sqrt{3}+1$."
    },
    "related": []
  },
  {
    "id": "toan_9_dai_so_ham_so_y_ax",
    "subject": "toan",
    "grade": 9,
    "category": "Đại số",
    "subcategory": "Đại số",
    "name": "Hàm số y = ax²",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Hàm số y = ax².",
      "Vận dụng đúng quy tắc/công thức của Hàm số y = ax² vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Hàm số bậc hai dạng $y = ax^2$ ($a \\neq 0$) xác định với mọi $x \\in \\mathbb{R}$. Tính đồng biến/nghịch biến phụ thuộc vào dấu của hệ số $a$.",
    "formulas": [
      "$$y = ax^2 \\quad (a \\neq 0)$$",
      "Nếu $a > 0$: nghịch biến khi $x < 0$, đồng biến khi $x > 0$ (giá trị nhỏ nhất là $0$ tại $x = 0$)",
      "Nếu $a < 0$: đồng biến khi $x < 0$, nghịch biến khi $x > 0$ (giá trị lớn nhất là $0$ tại $x = 0$)"
    ],
    "formulaExplain": "Hàm số luôn nhận $y = 0$ khi $x = 0$, và đối xứng qua trục tung $Oy$ (vì $a(-x)^2 = ax^2$).",
    "conditions": "Hệ số $a$ phải khác $0$.",
    "example": {
      "prompt": "Cho hàm số $y = -2x^2$. Tìm $y$ khi $x = -3$.",
      "solution": "Thay $x = -3$ vào công thức: $y = -2 \\cdot (-3)^2 = -2 \\cdot 9 = -18$."
    },
    "method": [
      "Xác định dấu của $a$ để biết chiều biến thiên.",
      "Lập bảng giá trị gồm ít nhất $5$ điểm đối xứng qua $x = 0$ (thường chọn $x = -2, -1, 0, 1, 2$)."
    ],
    "commonErrors": [
      "Tính sai $(-3)^2 = -9$ (đúng phải là $+9$)."
    ],
    "examTraps": [
      "Điểm $M(x_0; y_0)$ thuộc đồ thị khi và chỉ khi $y_0 = ax_0^2$."
    ],
    "memoryTip": "$a > 0$ cười lên (bề lõm hướng lên) — $a < 0$ buồn xuống (bề lõm hướng xuống).",
    "selfCheck": {
      "question": "Với hàm số $y = 3x^2$, kết luận nào đúng?",
      "options": {
        "A": "Đồng biến khi x < 0",
        "B": "Nghịch biến khi x > 0",
        "C": "Luôn nhận giá trị âm",
        "D": "Đạt giá trị nhỏ nhất bằng 0 tại x = 0"
      },
      "answer": "D",
      "explanation": "Vì $a = 3 > 0$ nên $y = 3x^2 \\ge 0$ với mọi $x$, nhỏ nhất là $0$ khi $x = 0$."
    },
    "related": []
  },
  {
    "id": "toan_9_dai_so_parabol",
    "subject": "toan",
    "grade": 9,
    "category": "Đại số",
    "subcategory": "Đại số",
    "name": "Parabol",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Parabol.",
      "Vận dụng đúng quy tắc/công thức của Parabol vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Đồ thị của hàm số $y = ax^2$ ($a \\neq 0$) là một đường cong đi qua gốc tọa độ $O(0; 0)$ gọi là Parabol $(P)$ có đỉnh $O$ và nhận trục tung $Oy$ làm trục đối xứng.",
    "formulas": [
      "Parabol $(P)$: $y = ax^2$ ($a \\neq 0$)",
      "Hoành độ giao điểm của $(P)$ và đường thẳng $(d): y = mx + n$ là nghiệm của: $ax^2 = mx + n$"
    ],
    "formulaExplain": "Số giao điểm của $(P)$ và $(d)$ bằng số nghiệm của phương trình hoành độ giao điểm (xét $\\Delta$).",
    "conditions": "$(P)$ cắt $(d)$ tại 2 điểm phân biệt $\\iff \\Delta > 0$; tiếp xúc $\\iff \\Delta = 0$; không cắt $\\iff \\Delta < 0$.",
    "example": {
      "prompt": "Tìm tọa độ giao điểm của $(P): y = x^2$ và $(d): y = x + 2$.",
      "solution": "Phương trình hoành độ giao điểm: $x^2 = x + 2 \\Leftrightarrow x^2 - x - 2 = 0$.\nCó $a - b + c = 1 - (-1) + (-2) = 0$ nên $x_1 = -1, x_2 = 2$.\n- Với $x_1 = -1 \\Rightarrow y_1 = 1 \\Rightarrow A(-1; 1)$.\n- Với $x_2 = 2 \\Rightarrow y_2 = 4 \\Rightarrow B(2; 4)$."
    },
    "method": [
      "Vẽ $(P)$: lập bảng $5$ điểm đối xứng qua $O$, nối bằng đường cong mượt.",
      "Tìm giao điểm: lập phương trình hoành độ → giải tìm $x$ → thay lại tìm $y$ → kết luận cặp $(x; y)$."
    ],
    "commonErrors": [
      "Tìm được $x_1, x_2$ xong quên thay vào tìm $y_1, y_2$ khi đề hỏi tọa độ giao điểm."
    ],
    "examTraps": [
      "Dùng cả Vi-ét kết hợp phương trình hoành độ giao điểm là dạng bài kinh điển trong đề thi vào 10."
    ],
    "memoryTip": "Cắt nhau tại 2 điểm phân biệt $\\leftrightarrow$ $\\Delta > 0$; Tiếp xúc $\\leftrightarrow$ $\\Delta = 0$.",
    "selfCheck": {
      "question": "Parabol $y = -x^2$ đi qua điểm nào sau đây?",
      "options": {
        "A": "(1; 1)",
        "B": "(2; -4)",
        "C": "(-2; 4)",
        "D": "(0; 1)"
      },
      "answer": "B",
      "explanation": "Thay $x = 2$ vào $y = -x^2$ được $y = -4$, nên điểm $(2; -4)$ thuộc đồ thị."
    },
    "related": []
  },
  {
    "id": "toan_9_dai_so_phuong_trinh_bac_hai",
    "subject": "toan",
    "grade": 9,
    "category": "Đại số",
    "subcategory": "Đại số",
    "name": "Phương trình bậc hai",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Phương trình bậc hai.",
      "Vận dụng đúng quy tắc/công thức của Phương trình bậc hai vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Phương trình bậc hai một ẩn là phương trình có dạng ax² + bx + c = 0, trong đó x là ẩn và a, b, c là các số cho trước với a ≠ 0.",
    "formulas": [
      "$$ax^2 + bx + c = 0 \\quad (a \\neq 0)$$",
      "$$\\Delta = b^2 - 4ac$$",
      "Nếu $\\Delta > 0$: $x_{1,2} = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}$; nếu $\\Delta = 0$: $x_1 = x_2 = -\\frac{b}{2a}$"
    ],
    "formulaExplain": "a là hệ số bậc hai (a ≠ 0), b là hệ số bậc nhất, c là hạng tử tự do. Δ (delta) là biệt thức dùng xét số nghiệm của phương trình.",
    "conditions": "Bắt buộc a ≠ 0. Nếu a phụ thuộc tham số m, phải xét riêng trường hợp a = 0 trước khi dùng biệt thức Δ.",
    "example": {
      "prompt": "Giải phương trình: x² - 5x + 6 = 0.",
      "solution": "Có a = 1, b = -5, c = 6.\nΔ = (-5)² - 4·1·6 = 25 - 24 = 1 > 0.\nPhương trình có hai nghiệm phân biệt:\nx₁ = (5 + 1)/2 = 3; x₂ = (5 - 1)/2 = 2."
    },
    "method": [
      "Đưa phương trình về dạng chuẩn ax² + bx + c = 0.",
      "Xác định đúng dấu của a, b, c.",
      "Kiểm tra nhẩm nghiệm nhanh (a+b+c=0 hoặc a-b+c=0) hoặc tính Δ / Δ'.",
      "Kết luận đầy đủ tập nghiệm."
    ],
    "commonErrors": [
      "Lấy sai dấu của b khi tính -b (đặc biệt khi b < 0).",
      "Chia cho a thay vì 2a trong công thức nghiệm."
    ],
    "examTraps": [
      "Bài toán chứa tham số yêu cầu phân biệt 'có nghiệm' (Δ ≥ 0) với 'có hai nghiệm phân biệt' (Δ > 0)."
    ],
    "memoryTip": "a+b+c = 0 → nghiệm 1 và c/a; a-b+c = 0 → nghiệm -1 và -c/a.",
    "selfCheck": {
      "question": "Phương trình x² - 4x + 4 = 0 có bao nhiêu nghiệm?",
      "options": {
        "A": "Vô nghiệm",
        "B": "1 nghiệm kép x = 2",
        "C": "2 nghiệm phân biệt",
        "D": "Vô số nghiệm"
      },
      "answer": "B",
      "explanation": "Δ = (-4)² - 4·1·4 = 0 nên phương trình có nghiệm kép x = 4/2 = 2."
    },
    "related": [
      "Công thức nghiệm",
      "Định lí Vi-ét",
      "Ứng dụng định lí Vi-ét"
    ]
  },
  {
    "id": "toan_9_dai_so_cong_thuc_nghiem",
    "subject": "toan",
    "grade": 9,
    "category": "Đại số",
    "subcategory": "Đại số",
    "name": "Công thức nghiệm",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Công thức nghiệm.",
      "Vận dụng đúng quy tắc/công thức của Công thức nghiệm vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Công thức nghiệm (và công thức nghiệm thu gọn khi $b$ chẵn) cho phép giải trực tiếp mọi phương trình bậc hai $ax^2 + bx + c = 0$ ($a \\neq 0$).",
    "formulas": [
      "Tổng quát: $\\Delta = b^2 - 4ac$; nếu $\\Delta > 0$: $x_{1,2} = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}$",
      "Thu gọn ($b = 2b'$): $\\Delta' = b'^2 - ac$; nếu $\\Delta' > 0$: $x_{1,2} = \\frac{-b' \\pm \\sqrt{\\Delta'}}{a}$"
    ],
    "formulaExplain": "Dùng $\\Delta'$ khi $b$ chẵn giúp giảm đáng kể tính toán và hạn chế sai số.",
    "conditions": "Bắt buộc $a \\neq 0$.",
    "example": {
      "prompt": "Giải phương trình $x^2 - 6x + 8 = 0$ bằng công thức nghiệm thu gọn.",
      "solution": "Có $a = 1, b' = -3, c = 8$.\n$\\Delta' = (-3)^2 - 1 \\cdot 8 = 9 - 8 = 1 > 0$.\n$x_1 = \\frac{3 + 1}{1} = 4$; $x_2 = \\frac{3 - 1}{1} = 2$."
    },
    "method": [
      "Xác định đúng dấu của $a, b$ (hoặc $b' = b/2$) và $c$.",
      "Tính $\\Delta$ (hoặc $\\Delta'$).",
      "So sánh với $0$ để kết luận vô nghiệm, nghiệm kép hay $2$ nghiệm phân biệt."
    ],
    "commonErrors": [
      "Dùng công thức $\\Delta'$ nhưng lại chia cho $2a$ thay vì $a$."
    ],
    "examTraps": [
      "Nhớ quy tắc: $\\Delta$ đi với $2a$, còn $\\Delta'$ đi với $a$."
    ],
    "memoryTip": "Chẵn dùng $\\Delta'$ chia $a$ — Lẻ dùng $\\Delta$ chia $2a$.",
    "selfCheck": {
      "question": "Với $ax^2 + bx + c = 0$ có $b = 2b'$, biệt thức thu gọn $\\Delta'$ bằng:",
      "options": {
        "A": "b'² - 4ac",
        "B": "b'² - ac",
        "C": "b² - ac",
        "D": "b'² + ac"
      },
      "answer": "B",
      "explanation": "Công thức chuẩn là $\\Delta' = (b')^2 - ac$."
    },
    "related": []
  },
  {
    "id": "toan_9_dai_so_dinh_li_vi_et",
    "subject": "toan",
    "grade": 9,
    "category": "Đại số",
    "subcategory": "Đại số",
    "name": "Định lí Vi-ét",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Định lí Vi-ét.",
      "Vận dụng đúng quy tắc/công thức của Định lí Vi-ét vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Nếu phương trình bậc hai ax² + bx + c = 0 (a ≠ 0) có hai nghiệm x₁, x₂ thì tổng và tích của chúng liên hệ trực tiếp với các hệ số a, b, c.",
    "formulas": [
      "$$S = x_1 + x_2 = -\\frac{b}{a}$$",
      "$$P = x_1 x_2 = \\frac{c}{a}$$",
      "Hệ thức hay dùng: $x_1^2 + x_2^2 = S^2 - 2P$; $(x_1 - x_2)^2 = S^2 - 4P$"
    ],
    "formulaExplain": "S là tổng hai nghiệm, P là tích hai nghiệm; x₁, x₂ là hai nghiệm (có thể trùng nhau khi Δ = 0).",
    "conditions": "Chỉ được áp dụng định lí Vi-ét KHI ĐÃ CHỨNG MINH phương trình có nghiệm (Δ ≥ 0 hoặc Δ' ≥ 0; hoặc ac < 0).",
    "example": {
      "prompt": "Không giải phương trình, tính x₁² + x₂² với x² - 6x + 5 = 0.",
      "solution": "Có Δ = (-6)² - 4·1·5 = 16 > 0 nên phương trình có 2 nghiệm phân biệt x₁, x₂.\nTheo định lí Vi-ét: x₁ + x₂ = 6; x₁x₂ = 5.\nDo đó x₁² + x₂² = (x₁ + x₂)² - 2x₁x₂ = 36 - 10 = 26."
    },
    "method": [
      "Bước 1: Chứng minh Δ ≥ 0 (hoặc Δ > 0 theo yêu cầu đề).",
      "Bước 2: Viết rõ hệ thức Vi-ét S và P.",
      "Bước 3: Biến đổi biểu thức cần tính về S và P rồi thay số.",
      "Bước 4: Đối chiếu điều kiện của tham số m."
    ],
    "commonErrors": [
      "Quên điều kiện Δ ≥ 0 trước khi dùng Vi-ét — lỗi mất điểm rất phổ biến trong đề thi lớp 10.",
      "Quên dấu trừ trong x₁ + x₂ = -b/a."
    ],
    "examTraps": [
      "Biểu thức không đối xứng (như x₁ + 2x₂ = 5) cần kết hợp với x₁ + x₂ = S để giải tìm x₁, x₂ rồi thế vào x₁x₂ = P."
    ],
    "memoryTip": "Vi-ét: Trước hết xét Đen-ta (Δ ≥ 0), sau đó Tổng âm B chia A, Tích C chia A.",
    "selfCheck": {
      "question": "Với phương trình x² - 7x + 10 = 0, tích hai nghiệm x₁·x₂ bằng:",
      "options": {
        "A": "-7",
        "B": "7",
        "C": "10",
        "D": "-10"
      },
      "answer": "C",
      "explanation": "Δ = 49 - 40 = 9 > 0. Theo Vi-ét, x₁x₂ = c/a = 10/1 = 10."
    },
    "related": [
      "Phương trình bậc hai",
      "Ứng dụng định lí Vi-ét"
    ]
  },
  {
    "id": "toan_9_dai_so_ung_dung_dinh_li_vi_et",
    "subject": "toan",
    "grade": 9,
    "category": "Đại số",
    "subcategory": "Đại số",
    "name": "Ứng dụng định lí Vi-ét",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Ứng dụng định lí Vi-ét.",
      "Vận dụng đúng quy tắc/công thức của Ứng dụng định lí Vi-ét vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Định lí Vi-ét giúp tính nhanh các biểu thức đối xứng giữa hai nghiệm, nhẩm nghiệm phương trình bậc hai, tìm hai số biết tổng và tích, và giải toán tìm tham số $m$.",
    "formulas": [
      "Biểu thức hay gặp: $x_1^2 + x_2^2 = S^2 - 2P$",
      "$(x_1 - x_2)^2 = S^2 - 4P$",
      "$x_1^3 + x_2^3 = S^3 - 3SP$",
      "Tìm 2 số có tổng $S$, tích $P$: giải $X^2 - SX + P = 0$ (điều kiện $S^2 \\ge 4P$)"
    ],
    "formulaExplain": "Trong đó $S = x_1 + x_2 = -\\frac{b}{a}$ và $P = x_1 x_2 = \\frac{c}{a}$.",
    "conditions": "Luôn phải có điều kiện tồn tại nghiệm $\\Delta \\ge 0$ (hoặc $\\Delta > 0$ nếu yêu cầu phân biệt) trước khi áp dụng.",
    "example": {
      "prompt": "Tìm hai số có tổng $S = 9$ và tích $P = 20$.",
      "solution": "Kiểm tra điều kiện: $S^2 - 4P = 81 - 80 = 1 > 0$ (tồn tại).\nHai số là nghiệm của $X^2 - 9X + 20 = 0 \\Rightarrow X_1 = 4, X_2 = 5$."
    },
    "method": [
      "Bước 1: Chứng minh/đặt điều kiện $\\Delta \\ge 0$ (hoặc $> 0$).",
      "Bước 2: Viết hệ thức Vi-ét $S$ và $P$.",
      "Bước 3: Biến đổi yêu cầu bài toán về $S, P$ và giải tìm $m$.",
      "Bước 4: Đối chiếu điều kiện $\\Delta$ ở Bước 1 để loại giá trị $m$ không hợp lệ."
    ],
    "commonErrors": [
      "Quên đối chiếu điều kiện $\\Delta \\ge 0$ sau khi giải ra $m$."
    ],
    "examTraps": [
      "Nhớ điều kiện để hai nghiệm cùng dương ($\\Delta \\ge 0, S > 0, P > 0$) và trái dấu ($a \\cdot c < 0$)."
    ],
    "memoryTip": "Mọi bài Vi-ét chứa $m$ đều phải kẹp $\\Delta$ ở đầu bài và soi lại ở cuối bài.",
    "selfCheck": {
      "question": "Hai nghiệm $x_1, x_2$ trái dấu khi và chỉ khi:",
      "options": {
        "A": "P > 0",
        "B": "a·c < 0",
        "C": "S > 0",
        "D": "Δ = 0"
      },
      "answer": "B",
      "explanation": "Khi $a \\cdot c < 0$ thì chắc chắn $\\Delta > 0$ và tích $P = c/a < 0$, nên phương trình có 2 nghiệm trái dấu."
    },
    "related": []
  },
  {
    "id": "toan_9_hinh_hoc_ti_so_luong_giac_goc_nhon_sin_cos_tan_cot",
    "subject": "toan",
    "grade": 9,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Tỉ số lượng giác góc nhọn: sin, cos, tan, cot",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Tỉ số lượng giác góc nhọn: sin, cos, tan, cot.",
      "Vận dụng đúng quy tắc/công thức của Tỉ số lượng giác góc nhọn: sin, cos, tan, cot vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Trong tam giác vuông có góc nhọn α, bốn tỉ số lượng giác biểu diễn quan hệ giữa độ dài các cạnh với góc α.",
    "formulas": [
      "$$\\sin\\alpha = \\frac{\\text{Đối}}{\\text{Huyền}}, \\quad \\cos\\alpha = \\frac{\\text{Kề}}{\\text{Huyền}}$$",
      "$$\\tan\\alpha = \\frac{\\text{Đối}}{\\text{Kề}}, \\quad \\cot\\alpha = \\frac{\\text{Kề}}{\\text{Đối}}$$",
      "$\\sin^2\\alpha + \\cos^2\\alpha = 1$; $\\tan\\alpha \\cdot \\cot\\alpha = 1$; $\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}$"
    ],
    "formulaExplain": "Với góc nhọn α trong tam giác vuông: cạnh Huyền dài nhất (đối diện góc 90°), cạnh Đối đối diện góc α, cạnh Kề kề góc α.",
    "conditions": "0° < α < 90°, luôn gắn với một tam giác vuông xác định.",
    "example": {
      "prompt": "Tam giác ABC vuông tại A, AB = 3, AC = 4, BC = 5. Tính sin B và tan B.",
      "solution": "Với góc B: đối = AC = 4, kề = AB = 3, huyền = BC = 5.\nsin B = 4/5 = 0,8; tan B = 4/3."
    },
    "method": [
      "Đọc kỹ đề, gạch chân từ khóa và điều kiện.",
      "Nhắc lại công thức/định nghĩa cốt lõi liên quan.",
      "Giải từng bước, không nhảy bước khi biến đổi.",
      "Thử lại kết quả và đối chiếu điều kiện ban đầu."
    ],
    "commonErrors": [
      "Nhầm lẫn dấu, đơn vị hoặc điều kiện áp dụng khi làm bài về Tỉ số lượng giác góc nhọn: sin, cos, tan, cot.",
      "Áp dụng máy móc công thức mà không hiểu bản chất."
    ],
    "examTraps": [
      "Đề bài thường lồng ghép điều kiện ẩn hoặc đổi đơn vị để kiểm tra sự cẩn thận khi vận dụng Tỉ số lượng giác góc nhọn: sin, cos, tan, cot."
    ],
    "memoryTip": "Sin đi học (Đối/Huyền), Cos không hư (Kề/Huyền), Tan đoàn kết (Đối/Kề), Cot kết đoàn (Kề/Đối).",
    "selfCheck": {
      "question": "Trong tam giác vuông, tỉ số giữa cạnh đối và cạnh kề của góc nhọn α là:",
      "options": {
        "A": "sin α",
        "B": "cos α",
        "C": "tan α",
        "D": "cot α"
      },
      "answer": "C",
      "explanation": "tan α = Đối / Kề."
    },
    "related": [
      "Hệ thức lượng trong tam giác vuông",
      "Định lí Pythagore"
    ]
  },
  {
    "id": "toan_9_hinh_hoc_he_thuc_luong_trong_tam_giac_vuong",
    "subject": "toan",
    "grade": 9,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Hệ thức lượng trong tam giác vuông",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Hệ thức lượng trong tam giác vuông.",
      "Vận dụng đúng quy tắc/công thức của Hệ thức lượng trong tam giác vuông vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Liên hệ trực tiếp giữa các cạnh góc vuông, cạnh huyền và tỉ số lượng giác góc nhọn trong tam giác vuông, dùng để giải tam giác vuông và bài toán thực tế đo chiều cao/khoảng cách.",
    "formulas": [
      "$b = a \\cdot \\sin B = a \\cdot \\cos C$",
      "$b = c \\cdot \\tan B = c \\cdot \\cot C$",
      "Tam giác vuông tại $A$, đường cao $AH$: $AH^2 = BH \\cdot CH$; $AB^2 = BH \\cdot BC$"
    ],
    "formulaExplain": "$a$ là cạnh huyền, $b, c$ là hai cạnh góc vuông đối diện với góc $B, C$.",
    "conditions": "Chỉ áp dụng được trong tam giác vuông.",
    "example": {
      "prompt": "Cho $\\triangle ABC$ vuông tại $A$, $BC = 10\\text{ cm}$, $\\widehat{B} = 30^\\circ$. Tính $AC$.",
      "solution": "Ta có $AC = BC \\cdot \\sin B = 10 \\cdot \\sin 30^\\circ = 10 \\cdot 0{,}5 = 5\\text{ cm}$."
    },
    "method": [
      "Vẽ hình và đánh dấu rõ góc vuông, cạnh huyền, cạnh đối, cạnh kề.",
      "Chọn hàm $\\sin, \\cos, \\tan$ phù hợp với dữ kiện đã biết và cạnh cần tìm."
    ],
    "commonErrors": [
      "Nhầm lẫn cạnh đối và cạnh kề khi đổi sang xét góc nhọn còn lại."
    ],
    "examTraps": [
      "Bài toán thực tế nhớ làm tròn kết quả đúng số chữ số thập phân đề yêu cầu."
    ],
    "memoryTip": "Mỗi cạnh góc vuông = Cạnh huyền × sin góc đối (hoặc cos góc kề).",
    "selfCheck": {
      "question": "Trong $\\triangle ABC$ vuông tại $A$ có $\\widehat{C} = 60^\\circ$, $BC = 8$. Độ dài $AB$ là:",
      "options": {
        "A": "4",
        "B": "4√3",
        "C": "8√3",
        "D": "16"
      },
      "answer": "B",
      "explanation": "$AB = BC \\cdot \\sin 60^\\circ = 8 \\cdot \\frac{\\sqrt{3}}{2} = 4\\sqrt{3}$."
    },
    "related": []
  },
  {
    "id": "toan_9_hinh_hoc_duong_tron",
    "subject": "toan",
    "grade": 9,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Đường tròn",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Đường tròn.",
      "Vận dụng đúng quy tắc/công thức của Đường tròn vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Đường tròn tâm $O$ bán kính $R$ (kí hiệu $(O; R)$) là tập hợp tất cả các điểm cách $O$ một khoảng không đổi bằng $R$. Đường kính là dây lớn nhất đi qua tâm ($d = 2R$).",
    "formulas": [
      "Vị trí điểm $M$ với $(O; R)$: nằm ngoài ($OM > R$), trên ($OM = R$), trong ($OM < R$)",
      "Trong đường tròn: $d = 2R$"
    ],
    "formulaExplain": "Đường kính vuông góc với một dây thì đi qua trung điểm của dây ấy.",
    "conditions": "Bán kính $R > 0$.",
    "example": {
      "prompt": "Đường tròn $(O; 5\\text{ cm})$ và điểm $M$ có $OM = 4\\text{ cm}$. Điểm $M$ nằm ở đâu?",
      "solution": "Vì $OM = 4\\text{ cm} < 5\\text{ cm} = R$ nên điểm $M$ nằm bên trong đường tròn $(O; 5\\text{ cm})$."
    },
    "method": [
      "So sánh khoảng cách từ tâm đến điểm hoặc dây với bán kính $R$."
    ],
    "commonErrors": [
      "Nhầm lẫn đường kính $d$ với bán kính $R$ khi thay vào công thức."
    ],
    "examTraps": [
      "Mọi tam giác vuông đều nội tiếp đường tròn có đường kính chính là cạnh huyền."
    ],
    "memoryTip": "Đường kính vuông góc dây → chẻ đôi dây; Dây càng gần tâm càng dài.",
    "selfCheck": {
      "question": "Dây cung lớn nhất của đường tròn $(O; 6\\text{ cm})$ có độ dài là:",
      "options": {
        "A": "6 cm",
        "B": "12 cm",
        "C": "3 cm",
        "D": "18 cm"
      },
      "answer": "B",
      "explanation": "Dây lớn nhất là đường kính $d = 2R = 12\\text{ cm}$."
    },
    "related": []
  },
  {
    "id": "toan_9_hinh_hoc_tiep_tuyen",
    "subject": "toan",
    "grade": 9,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Tiếp tuyến",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Tiếp tuyến.",
      "Vận dụng đúng quy tắc/công thức của Tiếp tuyến vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Tiếp tuyến của đường tròn là đường thẳng chỉ có đúng một điểm chung với đường tròn đó (gọi là tiếp điểm).",
    "formulas": [
      "Đường thẳng $a$ tiếp xúc $(O; R)$ $\\iff d(O, a) = R$",
      "Nếu $a$ là tiếp tuyến tại $A$ thì $a \\perp OA$ tại $A$"
    ],
    "formulaExplain": "Tiếp tuyến luôn vuông góc với bán kính đi qua tiếp điểm.",
    "conditions": "Cần chứng minh đường thẳng đi qua điểm thuộc đường tròn VÀ vuông góc với bán kính tại điểm đó.",
    "example": {
      "prompt": "Cho tiếp tuyến $MA$ của $(O; 3\\text{ cm})$ tại $A$, biết $OM = 5\\text{ cm}$. Tính $MA$.",
      "solution": "Vì $MA$ là tiếp tuyến tại $A$ nên $OA \\perp MA$ ($\\triangle OAM$ vuông tại $A$).\nTheo Pythagore: $MA = \\sqrt{OM^2 - OA^2} = \\sqrt{5^2 - 3^2} = 4\\text{ cm}$."
    },
    "method": [
      "Cách 1: Chỉ ra điểm chung $A \\in (O)$ và chứng minh $a \\perp OA$.",
      "Cách 2: Chứng minh khoảng cách từ $O$ đến $a$ bằng đúng bán kính $R$."
    ],
    "commonErrors": [
      "Chỉ chứng minh vuông góc mà quên chỉ ra tiếp điểm thuộc đường tròn."
    ],
    "examTraps": [
      "Gặp đề 'chứng minh tiếp tuyến' hãy nghĩ ngay đến góc vuông $90^\\circ$ với bán kính."
    ],
    "memoryTip": "Tiếp tuyến = Chạm 1 điểm + Vuông góc bán kính!",
    "selfCheck": {
      "question": "Góc tạo bởi tiếp tuyến và bán kính tại tiếp điểm có số đo là:",
      "options": {
        "A": "45°",
        "B": "60°",
        "C": "90°",
        "D": "180°"
      },
      "answer": "C",
      "explanation": "Tiếp tuyến luôn vuông góc với bán kính đi qua tiếp điểm ($90^\\circ$)."
    },
    "related": []
  },
  {
    "id": "toan_9_hinh_hoc_hai_tiep_tuyen_cat_nhau",
    "subject": "toan",
    "grade": 9,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Hai tiếp tuyến cắt nhau",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Hai tiếp tuyến cắt nhau.",
      "Vận dụng đúng quy tắc/công thức của Hai tiếp tuyến cắt nhau vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Nếu hai tiếp tuyến của đường tròn $(O)$ tại $A$ và $B$ cắt nhau tại $M$ thì $M$ cách đều hai tiếp điểm và $OM$ là trục đối xứng của hình.",
    "formulas": [
      "$MA = MB$",
      "$MO$ là tia phân giác của $\\widehat{AMB}$",
      "$OM$ là tia phân giác của $\\widehat{AOB}$",
      "$OM \\perp AB$ tại trung điểm $H$ của $AB$"
    ],
    "formulaExplain": "Tính chất này là chìa khóa vàng trong hầu hết bài hình thi vào lớp 10.",
    "conditions": "$MA$ và $MB$ phải cùng là tiếp tuyến của $(O)$.",
    "example": {
      "prompt": "Hai tiếp tuyến $MA, MB$ của $(O)$ cắt nhau tại $M$, biết $\\widehat{AMB} = 60^\\circ$. Tính $\\widehat{AOB}$.",
      "solution": "Tứ giác $OAMB$ có $\\widehat{OAM} = \\widehat{OBM} = 90^\\circ$ nên $\\widehat{AOB} = 180^\\circ - 60^\\circ = 120^\\circ$."
    },
    "method": [
      "Vẽ thêm đoạn $OM$ và dây $AB$ để sử dụng ngay tính chất $OM \\perp AB$ và $MA = MB$."
    ],
    "commonErrors": [
      "Quên chứng minh $OM$ là trung trực của $AB$ trước khi dùng $OM \\perp AB$."
    ],
    "examTraps": [
      "Tứ giác $OAMB$ luôn nội tiếp đường tròn đường kính $OM$."
    ],
    "memoryTip": "Hai tiếp tuyến cắt nhau: $MA = MB$, hai tia phân giác, $OM \\perp AB$.",
    "selfCheck": {
      "question": "Hai tiếp tuyến $MA, MB$ cắt nhau tại $M$ thì $\\triangle MAB$ luôn là tam giác:",
      "options": {
        "A": "Vuông",
        "B": "Cân tại M",
        "C": "Đều",
        "D": "Tù"
      },
      "answer": "B",
      "explanation": "Vì $MA = MB$ nên $\\triangle MAB$ cân tại $M$."
    },
    "related": []
  },
  {
    "id": "toan_9_hinh_hoc_vi_tri_tuong_doi_cua_hai_duong_tron",
    "subject": "toan",
    "grade": 9,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Vị trí tương đối của hai đường tròn",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Vị trí tương đối của hai đường tròn.",
      "Vận dụng đúng quy tắc/công thức của Vị trí tương đối của hai đường tròn vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Hai đường tròn phân biệt $(O; R)$ và $(O'; r)$ ($R \\ge r$) có 3 nhóm vị trí tương đối tùy theo khoảng cách hai tâm $d = OO'$.",
    "formulas": [
      "Ngoài nhau: $d > R + r$ (0 điểm chung)",
      "Tiếp xúc ngoài: $d = R + r$ (1 điểm chung)",
      "Cắt nhau: $R - r < d < R + r$ (2 điểm chung)",
      "Tiếp xúc trong: $d = R - r$ (1 điểm chung); Đựng nhau: $d < R - r$ (0 điểm chung)"
    ],
    "formulaExplain": "$d = OO'$ là khoảng cách giữa hai tâm; $R$ là bán kính lớn, $r$ là bán kính nhỏ.",
    "conditions": "Giả sử $R \\ge r > 0$.",
    "example": {
      "prompt": "Cho $(O; 5)$ và $(O'; 3)$ có $OO' = 8$. Hai đường tròn ở vị trí nào?",
      "solution": "Vì $R + r = 5 + 3 = 8 = OO'$ nên hai đường tròn tiếp xúc ngoài."
    },
    "method": [
      "Tính tổng $R + r$ và hiệu $R - r$, sau đó so sánh với $d = OO'$."
    ],
    "commonErrors": [
      "Nhầm lẫn tiếp xúc ngoài ($d = R + r$) với tiếp xúc trong ($d = R - r$)."
    ],
    "examTraps": [
      "Khi hai đường tròn cắt nhau, đường nối tâm $OO'$ là đường trung trực của dây chung $AB$."
    ],
    "memoryTip": "Nằm trên trục số: $[0] \\text{ đựng } [R-r] \\text{ cắt } [R+r] \\text{ ngoài}$.",
    "selfCheck": {
      "question": "Cho $(O; 6\\text{ cm})$ và $(O'; 2\\text{ cm})$ có $OO' = 4\\text{ cm}$. Vị trí tương đối là:",
      "options": {
        "A": "Cắt nhau",
        "B": "Tiếp xúc trong",
        "C": "Tiếp xúc ngoài",
        "D": "Đựng nhau"
      },
      "answer": "B",
      "explanation": "$OO' = 4 = 6 - 2 = R - r$ nên hai đường tròn tiếp xúc trong."
    },
    "related": []
  },
  {
    "id": "toan_9_hinh_hoc_goc_o_tam",
    "subject": "toan",
    "grade": 9,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Góc ở tâm",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Góc ở tâm.",
      "Vận dụng đúng quy tắc/công thức của Góc ở tâm vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Góc ở tâm là góc có đỉnh trùng với tâm đường tròn. Số đo của cung nhỏ bằng số đo của góc ở tâm chắn cung đó.",
    "formulas": [
      "$\\text{sđ}\\widehat{AB} = \\widehat{AOB}$ (với cung nhỏ $AB$)",
      "Cung lớn $AB$: $\\text{sđ}(\\text{cung lớn}) = 360^\\circ - \\text{sđ}(\\text{cung nhỏ})$"
    ],
    "formulaExplain": "Số đo cả đường tròn bằng $360^\\circ$, nửa đường tròn bằng $180^\\circ$.",
    "conditions": "Hai cạnh góc ở tâm là hai bán kính.",
    "example": {
      "prompt": "Góc ở tâm $\\widehat{AOB} = 70^\\circ$. Số đo cung lớn $AB$ là:",
      "solution": "Cung nhỏ $AB$ có số đo $70^\\circ$.\nCung lớn $AB$ có số đo $360^\\circ - 70^\\circ = 290^\\circ$."
    },
    "method": [
      "Xác định cung nhỏ hay cung lớn trước khi tính số đo."
    ],
    "commonErrors": [
      "Đọc nhầm câu hỏi cung lớn nhưng lại ghi đáp án cung nhỏ."
    ],
    "examTraps": [
      "Hai cung bằng nhau khi và chỉ khi hai góc ở tâm tương ứng bằng nhau (trong cùng đường tròn)."
    ],
    "memoryTip": "Đỉnh ở tâm → bằng đúng số đo cung bị chắn.",
    "selfCheck": {
      "question": "Góc ở tâm chắn nửa đường tròn có số đo bằng:",
      "options": {
        "A": "90°",
        "B": "120°",
        "C": "180°",
        "D": "360°"
      },
      "answer": "C",
      "explanation": "Nửa đường tròn có số đo $180^\\circ$."
    },
    "related": []
  },
  {
    "id": "toan_9_hinh_hoc_goc_noi_tiep",
    "subject": "toan",
    "grade": 9,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Góc nội tiếp",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Góc nội tiếp.",
      "Vận dụng đúng quy tắc/công thức của Góc nội tiếp vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Góc nội tiếp là góc có đỉnh nằm trên đường tròn và hai cạnh chứa hai dây cung của đường tròn đó.",
    "formulas": [
      "$$\\widehat{ABC} = \\frac{1}{2}\\text{sđ}\\widehat{AC} = \\frac{1}{2}\\widehat{AOC}$$",
      "Góc nội tiếp chắn nửa đường tròn bằng $90^\\circ$"
    ],
    "formulaExplain": "Số đo góc nội tiếp bằng **một nửa** số đo cung bị chắn và bằng một nửa góc ở tâm cùng chắn một cung.",
    "conditions": "Đỉnh góc phải nằm trên đường tròn.",
    "example": {
      "prompt": "Cho góc ở tâm $\\widehat{AOB} = 110^\\circ$, điểm $C$ nằm trên cung lớn $AB$. Tính $\\widehat{ACB}$.",
      "solution": "$\\widehat{ACB}$ là góc nội tiếp chắn cung nhỏ $AB$ nên $\\widehat{ACB} = \\frac{1}{2}\\widehat{AOB} = 55^\\circ$."
    },
    "method": [
      "Xác định rõ cung mà góc nội tiếp đang chắn.",
      "Tìm các góc nội tiếp khác cùng chắn cung đó để suy ra hai góc bằng nhau."
    ],
    "commonErrors": [
      "Quên chia đôi khi đổi từ góc ở tâm sang góc nội tiếp."
    ],
    "examTraps": [
      "Nhận biết nhanh tam giác vuông khi thấy 1 cạnh là đường kính và đỉnh còn lại nằm trên đường tròn."
    ],
    "memoryTip": "Góc trên vòng = Nửa góc ở tâm = Nửa cung chắn.",
    "selfCheck": {
      "question": "Góc nội tiếp chắn cung $80^\\circ$ có số đo là:",
      "options": {
        "A": "40°",
        "B": "80°",
        "C": "160°",
        "D": "100°"
      },
      "answer": "A",
      "explanation": "Góc nội tiếp bằng nửa số đo cung bị chắn: $80^\\circ / 2 = 40^\\circ$."
    },
    "related": []
  },
  {
    "id": "toan_9_hinh_hoc_do_dai_cung",
    "subject": "toan",
    "grade": 9,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Độ dài cung",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Độ dài cung.",
      "Vận dụng đúng quy tắc/công thức của Độ dài cung vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Độ dài cung tròn $l$ là độ dài đoạn cong ứng với góc ở tâm $n^\\circ$ trên đường tròn bán kính $R$.",
    "formulas": [
      "Chu vi đường tròn: $C = 2\\pi R = \\pi d$",
      "Độ dài cung $n^\\circ$: $l = \\frac{\\pi R n}{180}$"
    ],
    "formulaExplain": "$R$ là bán kính, $n$ là số đo góc ở tâm (tính bằng độ), $\\pi \\approx 3{,}14$.",
    "conditions": "$R > 0$ và $0 < n \\le 360$.",
    "example": {
      "prompt": "Tính độ dài cung $60^\\circ$ của đường tròn bán kính $R = 6\\text{ cm}$.",
      "solution": "$l = \\frac{\\pi \\cdot 6 \\cdot 60}{180} = 2\\pi \\approx 6{,}28\\text{ cm}$."
    },
    "method": [
      "Kiểm tra đề cho bán kính $R$ hay đường kính $d$ (nếu cho $d$ phải chia $2$).",
      "Thay số vào $l = \\frac{\\pi R n}{180}$."
    ],
    "commonErrors": [
      "Nhầm mẫu số $180$ với $360$ (nhớ: độ dài chia $180$, diện tích quạt chia $360$)."
    ],
    "examTraps": [
      "Đề yêu cầu giữ nguyên $\\pi$ hay lấy $\\pi \\approx 3{,}14$ thì làm đúng theo yêu cầu."
    ],
    "memoryTip": "Độ dài cung $l$: mẫu **180**.",
    "selfCheck": {
      "question": "Độ dài cung $90^\\circ$ của đường tròn bán kính $R = 4\\text{ cm}$ là:",
      "options": {
        "A": "π cm",
        "B": "2π cm",
        "C": "4π cm",
        "D": "8π cm"
      },
      "answer": "B",
      "explanation": "$l = \\frac{\\pi \\cdot 4 \\cdot 90}{180} = 2\\pi\\text{ cm}$."
    },
    "related": []
  },
  {
    "id": "toan_9_hinh_hoc_dien_tich_hinh_quat_tron",
    "subject": "toan",
    "grade": 9,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Diện tích hình quạt tròn",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Diện tích hình quạt tròn.",
      "Vận dụng đúng quy tắc/công thức của Diện tích hình quạt tròn vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Hình quạt tròn là phần hình tròn giới hạn bởi một cung tròn và hai bán kính đi qua hai mút của cung đó.",
    "formulas": [
      "Diện tích hình tròn: $S = \\pi R^2$",
      "Diện tích hình quạt: $S_q = \\frac{\\pi R^2 n}{360} = \\frac{l \\cdot R}{2}$"
    ],
    "formulaExplain": "$n$ là số đo độ của cung tròn, $l$ là độ dài cung tròn, $R$ là bán kính.",
    "conditions": "$R > 0$, đơn vị diện tích luôn là đơn vị vuông ($\\text{cm}^2, \\text{m}^2$).",
    "example": {
      "prompt": "Tính diện tích hình quạt tròn bán kính $6\\text{ cm}$, góc ở tâm $120^\\circ$.",
      "solution": "$S_q = \\frac{\\pi \\cdot 6^2 \\cdot 120}{360} = 12\\pi\\text{ cm}^2$."
    },
    "method": [
      "Chọn công thức $\\frac{\\pi R^2 n}{360}$ nếu biết góc $n$, hoặc $\\frac{lR}{2}$ nếu biết độ dài cung $l$."
    ],
    "commonErrors": [
      "Quên bình phương $R$ trong $\\pi R^2 n / 360$."
    ],
    "examTraps": [
      "Diện tích hình viên phân = Diện tích hình quạt trừ Diện tích tam giác tạo bởi 2 bán kính và dây."
    ],
    "memoryTip": "Diện tích quạt $S_q$: mẫu **360** (hoặc $l \\cdot R / 2$).",
    "selfCheck": {
      "question": "Hình quạt tròn có bán kính $R = 4\\text{ cm}$ và độ dài cung $l = 6\\text{ cm}$. Diện tích bằng:",
      "options": {
        "A": "12 cm²",
        "B": "24 cm²",
        "C": "10 cm²",
        "D": "6 cm²"
      },
      "answer": "A",
      "explanation": "$S_q = \\frac{l \\cdot R}{2} = \\frac{6 \\cdot 4}{2} = 12\\text{ cm}^2$."
    },
    "related": []
  },
  {
    "id": "toan_9_hinh_hoc_dien_tich_hinh_vanh_khuyen",
    "subject": "toan",
    "grade": 9,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Diện tích hình vành khuyên",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Diện tích hình vành khuyên.",
      "Vận dụng đúng quy tắc/công thức của Diện tích hình vành khuyên vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Hình vành khuyên (vành khăn) là phần mặt phẳng giới hạn bởi hai đường tròn đồng tâm có bán kính $R$ và $r$ ($R > r$).",
    "formulas": [
      "$$S = \\pi(R^2 - r^2)$$"
    ],
    "formulaExplain": "$R$ là bán kính đường tròn lớn, $r$ là bán kính đường tròn nhỏ.",
    "conditions": "$R > r > 0$, cùng đơn vị đo độ dài.",
    "example": {
      "prompt": "Tính diện tích hình vành khuyên tạo bởi hai đường tròn đồng tâm có bán kính $R = 5\\text{ cm}$ và $r = 3\\text{ cm}$.",
      "solution": "$S = \\pi(5^2 - 3^2) = \\pi(25 - 9) = 16\\pi\\text{ cm}^2$."
    },
    "method": [
      "Lấy diện tích hình tròn lớn trừ diện tích hình tròn nhỏ."
    ],
    "commonErrors": [
      "Nhầm thành $\\pi(R - r)^2$ (hoàn toàn SAI!)."
    ],
    "examTraps": [
      "Có thể áp dụng hằng đẳng thức $R^2 - r^2 = (R - r)(R + r)$ để nhẩm nhanh."
    ],
    "memoryTip": "Lấy hiệu hai bình phương $R^2 - r^2$, KHÔNG phải bình phương của hiệu!",
    "selfCheck": {
      "question": "Diện tích hình vành khuyên có $R = 6\\text{ cm}$, $r = 4\\text{ cm}$ là:",
      "options": {
        "A": "4π cm²",
        "B": "20π cm²",
        "C": "10π cm²",
        "D": "52π cm²"
      },
      "answer": "B",
      "explanation": "$S = \\pi(6^2 - 4^2) = \\pi(36 - 16) = 20\\pi\\text{ cm}^2$."
    },
    "related": []
  },
  {
    "id": "toan_9_hinh_hoc_tu_giac_noi_tiep",
    "subject": "toan",
    "grade": 9,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Tứ giác nội tiếp",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Tứ giác nội tiếp.",
      "Vận dụng đúng quy tắc/công thức của Tứ giác nội tiếp vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Tứ giác nội tiếp đường tròn là tứ giác có bốn đỉnh cùng nằm trên một đường tròn. Đây là câu hình học gần như chắc chắn xuất hiện trong đề thi tuyển sinh lớp 10.",
    "formulas": [
      "Dấu hiệu 1: Tổng hai góc đối bằng $180^\\circ$ ($\\widehat{A} + \\widehat{C} = 180^\\circ$).",
      "Dấu hiệu 2: Hai đỉnh kề nhau cùng nhìn cạnh chứa hai đỉnh còn lại dưới một góc bằng nhau.",
      "Dấu hiệu 3: Góc ngoài tại một đỉnh bằng góc trong tại đỉnh đối diện.",
      "Dấu hiệu 4: Bốn đỉnh cách đều một điểm cố định."
    ],
    "formulaExplain": "Bốn dấu hiệu giúp chứng minh tứ giác nội tiếp dựa trên góc vuông, góc nội tiếp hoặc tâm đường tròn ngoại tiếp.",
    "conditions": "Cần chỉ rõ 2 góc bằng nhau cùng nhìn đoạn thẳng nào, hoặc chỉ rõ hai góc đối cộng lại bằng 180° (thường là 90° + 90°).",
    "example": {
      "prompt": "Từ điểm M ngoài đường tròn (O), kẻ hai tiếp tuyến MA, MB (A, B là tiếp điểm). Chứng minh MAOB nội tiếp.",
      "solution": "Vì MA, MB là tiếp tuyến tại A, B nên ∠OAM = 90° và ∠OBM = 90°.\nXét tứ giác MAOB có ∠OAM + ∠OBM = 90° + 90° = 180°.\nHai góc ở vị trí đối nhau nên tứ giác MAOB nội tiếp đường tròn đường kính OM."
    },
    "method": [
      "Đọc kỹ đề, gạch chân từ khóa và điều kiện.",
      "Nhắc lại công thức/định nghĩa cốt lõi liên quan.",
      "Giải từng bước, không nhảy bước khi biến đổi.",
      "Thử lại kết quả và đối chiếu điều kiện ban đầu."
    ],
    "commonErrors": [
      "Nhầm lẫn dấu, đơn vị hoặc điều kiện áp dụng khi làm bài về Tứ giác nội tiếp.",
      "Áp dụng máy móc công thức mà không hiểu bản chất."
    ],
    "examTraps": [
      "Thường kết hợp với góc nội tiếp cùng chắn một cung ở các ý b, c để chứng minh tam giác đồng dạng hoặc hai đường thẳng song song/vuông góc."
    ],
    "memoryTip": "Gắn Tứ giác nội tiếp với 1 ví dụ điển hình và 1 lỗi sai hay gặp để ghi nhớ lâu hơn.",
    "selfCheck": {
      "question": "Tứ giác ABCD có ∠A = 110°. Để ABCD là tứ giác nội tiếp thì ∠C phải bằng:",
      "options": {
        "A": "110°",
        "B": "70°",
        "C": "80°",
        "D": "90°"
      },
      "answer": "B",
      "explanation": "Tổng hai góc đối của tứ giác nội tiếp bằng 180° ⇒ ∠C = 180° - 110° = 70°."
    },
    "related": [
      "Góc nội tiếp",
      "Tiếp tuyến",
      "Hai tiếp tuyến cắt nhau",
      "Đường tròn ngoại tiếp"
    ]
  },
  {
    "id": "toan_9_hinh_hoc_duong_tron_noi_tiep",
    "subject": "toan",
    "grade": 9,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Đường tròn nội tiếp",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Đường tròn nội tiếp.",
      "Vận dụng đúng quy tắc/công thức của Đường tròn nội tiếp vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Đường tròn nội tiếp tam giác là đường tròn tiếp xúc với cả ba cạnh của tam giác đó. Tâm của nó là giao điểm ba đường phân giác trong của tam giác.",
    "formulas": [
      "Với $\\triangle ABC$ có diện tích $S$ và nửa chu vi $p$: $r = \\frac{S}{p}$",
      "Tam giác đều cạnh $a$: $r = \\frac{a\\sqrt{3}}{6}$"
    ],
    "formulaExplain": "$r$ là bán kính đường tròn nội tiếp, $p = \\frac{a+b+c}{2}$.",
    "conditions": "Mọi tam giác đều có duy nhất một đường tròn nội tiếp.",
    "example": {
      "prompt": "Tam giác đều cạnh $6\\text{ cm}$ có bán kính đường tròn nội tiếp là:",
      "solution": "$r = \\frac{6\\sqrt{3}}{6} = \\sqrt{3}\\text{ cm}$."
    },
    "method": [
      "Nhớ phân biệt: nội tiếp → tâm là giao 3 đường **phân giác**."
    ],
    "commonErrors": [
      "Nhầm tâm đường tròn nội tiếp với giao 3 đường trung trực."
    ],
    "examTraps": [
      "Với tam giác đều: $R = 2r$."
    ],
    "memoryTip": "Nội tiếp — Phân giác ($r$); Ngoại tiếp — Trung trực ($R$).",
    "selfCheck": {
      "question": "Tâm đường tròn nội tiếp tam giác là giao điểm của ba đường:",
      "options": {
        "A": "Trung tuyến",
        "B": "Phân giác trong",
        "C": "Trung trực",
        "D": "Đường cao"
      },
      "answer": "B",
      "explanation": "Giao điểm 3 đường phân giác trong cách đều 3 cạnh tam giác."
    },
    "related": []
  },
  {
    "id": "toan_9_hinh_hoc_duong_tron_ngoai_tiep",
    "subject": "toan",
    "grade": 9,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Đường tròn ngoại tiếp",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Đường tròn ngoại tiếp.",
      "Vận dụng đúng quy tắc/công thức của Đường tròn ngoại tiếp vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Đường tròn ngoại tiếp tam giác là đường tròn đi qua cả ba đỉnh của tam giác. Tâm là giao điểm ba đường trung trực của tam giác.",
    "formulas": [
      "Tam giác vuông có cạnh huyền $a$: $R = \\frac{a}{2}$",
      "Tam giác đều cạnh $a$: $R = \\frac{a\\sqrt{3}}{3}$"
    ],
    "formulaExplain": "Tâm đường tròn ngoại tiếp cách đều 3 đỉnh của tam giác.",
    "conditions": "Tâm đường tròn ngoại tiếp tam giác vuông chính là trung điểm cạnh huyền.",
    "example": {
      "prompt": "Tam giác vuông có hai cạnh góc vuông là $6\\text{ cm}$ và $8\\text{ cm}$. Tính bán kính đường tròn ngoại tiếp $R$.",
      "solution": "Cạnh huyền: $a = \\sqrt{6^2 + 8^2} = 10\\text{ cm}$.\nBán kính đường tròn ngoại tiếp: $R = \\frac{10}{2} = 5\\text{ cm}$."
    },
    "method": [
      "Với tam giác vuông: tính cạnh huyền rồi chia đôi."
    ],
    "commonErrors": [
      "Lấy cả cạnh huyền làm bán kính (phải chia 2)."
    ],
    "examTraps": [
      "Hình chữ nhật và hình vuông luôn ngoại tiếp đường tròn có tâm là giao điểm hai đường chéo."
    ],
    "memoryTip": "Tam giác vuông → $R =$ nửa cạnh huyền.",
    "selfCheck": {
      "question": "Tâm đường tròn ngoại tiếp tam giác vuông nằm ở đâu?",
      "options": {
        "A": "Đỉnh góc vuông",
        "B": "Trung điểm cạnh huyền",
        "C": "Trọng tâm tam giác",
        "D": "Ngoài tam giác"
      },
      "answer": "B",
      "explanation": "Đường trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền nên trung điểm cạnh huyền cách đều 3 đỉnh."
    },
    "related": []
  },
  {
    "id": "toan_9_hinh_hoc_da_giac_deu",
    "subject": "toan",
    "grade": 9,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Đa giác đều",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Đa giác đều.",
      "Vận dụng đúng quy tắc/công thức của Đa giác đều vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Đa giác đều là đa giác có tất cả các cạnh bằng nhau và tất cả các góc bằng nhau (ví dụ: tam giác đều, hình vuông, ngũ giác đều, lục giác đều).",
    "formulas": [
      "Tổng số đo các góc trong đa giác $n$ cạnh: $(n - 2) \\cdot 180^\\circ$",
      "Số đo mỗi góc trong đa giác đều $n$ cạnh: $\\frac{(n - 2) \\cdot 180^\\circ}{n}$"
    ],
    "formulaExplain": "Đa giác đều $n$ cạnh luôn có tâm quay và phép quay góc $\\frac{360^\\circ}{n}$ giữ nguyên hình.",
    "conditions": "$n \\ge 3$, $n \\in \\mathbb{N}$.",
    "example": {
      "prompt": "Tính số đo mỗi góc trong của hình lục giác đều ($n = 6$).",
      "solution": "Mỗi góc bằng $\\frac{(6 - 2) \\cdot 180^\\circ}{6} = 120^\\circ$."
    },
    "method": [
      "Thay số cạnh $n$ vào công thức góc trong hoặc góc quay $\\frac{360^\\circ}{n}$."
    ],
    "commonErrors": [
      "Quên trừ $2$ trong công thức $(n - 2) \\cdot 180^\\circ$."
    ],
    "examTraps": [
      "Mọi đa giác đều đều có đường tròn ngoại tiếp và đường tròn nội tiếp đồng tâm."
    ],
    "memoryTip": "Góc ngoài của đa giác đều luôn là $360^\\circ / n$ → Góc trong $= 180^\\circ - 360^\\circ / n$.",
    "selfCheck": {
      "question": "Mỗi góc trong của ngũ giác đều (5 cạnh) có số đo là:",
      "options": {
        "A": "90°",
        "B": "108°",
        "C": "120°",
        "D": "135°"
      },
      "answer": "B",
      "explanation": "$\\frac{(5 - 2) \\cdot 180^\\circ}{5} = 108^\\circ$."
    },
    "related": []
  },
  {
    "id": "toan_9_hinh_hoc_hinh_tru",
    "subject": "toan",
    "grade": 9,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Hình trụ",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Hình trụ.",
      "Vận dụng đúng quy tắc/công thức của Hình trụ vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Hình trụ được tạo thành khi quay một hình chữ nhật quanh một cạnh cố định. Hai đáy là hai hình tròn bằng nhau có bán kính $R$ và chiều cao $h$.",
    "formulas": [
      "Diện tích xung quanh: $S_{xq} = 2\\pi R h$",
      "Diện tích toàn phần: $S_{tp} = 2\\pi R h + 2\\pi R^2$",
      "Thể tích: $V = \\pi R^2 h$"
    ],
    "formulaExplain": "$R$ là bán kính đáy, $h$ là chiều cao hình trụ.",
    "conditions": "$R > 0, h > 0$, cùng đơn vị đo.",
    "example": {
      "prompt": "Tính thể tích hình trụ có bán kính đáy $R = 3\\text{ cm}$ và chiều cao $h = 5\\text{ cm}$.",
      "solution": "$V = \\pi \\cdot 3^2 \\cdot 5 = 45\\pi\\text{ cm}^3$."
    },
    "method": [
      "Phân biệt rõ đề hỏi diện tích xung quanh, toàn phần (có nắp hay không nắp) hay thể tích."
    ],
    "commonErrors": [
      "Tính hộp không nắp nhưng vẫn cộng cả $2\\pi R^2$ thay vì chỉ $1\\pi R^2$."
    ],
    "examTraps": [
      "Khi đề cho đường kính đáy $d$, phải chia đôi để lấy $R = d/2$."
    ],
    "memoryTip": "Trụ = Đáy × Cao = $\\pi R^2 h$.",
    "selfCheck": {
      "question": "Diện tích xung quanh hình trụ bán kính $R = 2\\text{ cm}$, chiều cao $h = 5\\text{ cm}$ là:",
      "options": {
        "A": "10π cm²",
        "B": "20π cm²",
        "C": "28π cm²",
        "D": "40π cm²"
      },
      "answer": "B",
      "explanation": "$S_{xq} = 2\\pi R h = 2\\pi \\cdot 2 \\cdot 5 = 20\\pi\\text{ cm}^2$."
    },
    "related": []
  },
  {
    "id": "toan_9_hinh_hoc_hinh_non",
    "subject": "toan",
    "grade": 9,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Hình nón",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Hình nón.",
      "Vận dụng đúng quy tắc/công thức của Hình nón vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Hình nón được tạo thành khi quay một tam giác vuông quanh một cạnh góc vuông. Gồm bán kính đáy $R$, chiều cao $h$ và đường sinh $l$.",
    "formulas": [
      "Liên hệ Pythagore: $l^2 = h^2 + R^2$",
      "Diện tích xung quanh: $S_{xq} = \\pi R l$",
      "Thể tích: $V = \\frac{1}{3}\\pi R^2 h$"
    ],
    "formulaExplain": "Đường sinh $l$ là cạnh huyền tam giác vuông tạo nón, luôn lớn hơn $h$ và $R$.",
    "conditions": "$R > 0, h > 0, l > 0$.",
    "example": {
      "prompt": "Hình nón có $R = 3\\text{ cm}, h = 4\\text{ cm}$. Tính diện tích xung quanh và thể tích.",
      "solution": "Đường sinh: $l = \\sqrt{3^2 + 4^2} = 5\\text{ cm}$.\n$S_{xq} = \\pi \\cdot 3 \\cdot 5 = 15\\pi\\text{ cm}^2$.\n$V = \\frac{1}{3}\\pi \\cdot 3^2 \\cdot 4 = 12\\pi\\text{ cm}^3$."
    },
    "method": [
      "Tìm đại lượng còn thiếu trong $(R, h, l)$ bằng Pythagore trước khi áp dụng $S_{xq}$ hoặc $V$."
    ],
    "commonErrors": [
      "Lấy nhầm $h$ thay vào $S_{xq} = \\pi R l$ (đúng phải dùng đường sinh $l$).",
      "Quên hệ số $\\frac{1}{3}$ trong thể tích hình nón."
    ],
    "examTraps": [
      "Nón bằng **1/3** trụ khi cùng đáy và cùng chiều cao."
    ],
    "memoryTip": "Nón: $V = \\frac{1}{3}$ trụ; $S_{xq} = \\pi R l$.",
    "selfCheck": {
      "question": "Thể tích hình nón có $R = 3\\text{ cm}$ và $h = 6\\text{ cm}$ là:",
      "options": {
        "A": "18π cm³",
        "B": "54π cm³",
        "C": "36π cm³",
        "D": "9π cm³"
      },
      "answer": "A",
      "explanation": "$V = \\frac{1}{3}\\pi \\cdot 3^2 \\cdot 6 = 18\\pi\\text{ cm}^3$."
    },
    "related": []
  },
  {
    "id": "toan_9_hinh_hoc_hinh_cau",
    "subject": "toan",
    "grade": 9,
    "category": "Hình học",
    "subcategory": "Hình học",
    "name": "Hình cầu",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Hình cầu.",
      "Vận dụng đúng quy tắc/công thức của Hình cầu vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Hình cầu (mặt cầu) bán kính $R$ được tạo thành khi quay một nửa hình tròn quanh đường kính của nó.",
    "formulas": [
      "Diện tích mặt cầu: $S = 4\\pi R^2 = \\pi d^2$",
      "Thể tích hình cầu: $V = \\frac{4}{3}\\pi R^3$"
    ],
    "formulaExplain": "$R$ là bán kính, $d = 2R$ là đường kính hình cầu.",
    "conditions": "$R > 0$.",
    "example": {
      "prompt": "Tính diện tích mặt cầu có bán kính $R = 3\\text{ cm}$.",
      "solution": "$S = 4\\pi \\cdot 3^2 = 36\\pi\\text{ cm}^2$."
    },
    "method": [
      "Chú ý mũ $2$ cho diện tích và mũ $3$ cho thể tích."
    ],
    "commonErrors": [
      "Nhầm $V = \\frac{4}{3}\\pi R^3$ thành $\\frac{4}{3}\\pi R^2$."
    ],
    "examTraps": [
      "Khi bán kính tăng gấp $k$ lần thì diện tích tăng $k^2$ lần, thể tích tăng $k^3$ lần."
    ],
    "memoryTip": "Mặt cầu $4\\pi R^2$ — Thể tích $\\frac{4}{3}\\pi R^3$.",
    "selfCheck": {
      "question": "Thể tích hình cầu bán kính $R = 3\\text{ cm}$ là:",
      "options": {
        "A": "12π cm³",
        "B": "36π cm³",
        "C": "27π cm³",
        "D": "108π cm³"
      },
      "answer": "B",
      "explanation": "$V = \\frac{4}{3}\\pi \\cdot 3^3 = 36\\pi\\text{ cm}^3$."
    },
    "related": []
  },
  {
    "id": "toan_9_thong_ke_va_xac_suat_bang_tan_so_ghep_nhom",
    "subject": "toan",
    "grade": 9,
    "category": "Thống kê và xác suất",
    "subcategory": "Thống kê và xác suất",
    "name": "Bảng tần số ghép nhóm",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Bảng tần số ghép nhóm.",
      "Vận dụng đúng quy tắc/công thức của Bảng tần số ghép nhóm vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Khi dữ liệu số trải rộng, ta chia dữ liệu thành các nhóm nửa khoảng $[a; b)$ để lập bảng tần số ghép nhóm và tính tần số tương đối của từng nhóm.",
    "formulas": [
      "Tần số tương đối: $f_i = \\frac{n_i}{N} \\cdot 100\\%$",
      "Tổng các tần số: $n_1 + n_2 + \\dots + n_k = N$"
    ],
    "formulaExplain": "$n_i$ là tần số của nhóm thứ $i$, $N$ là tổng số mẫu dữ liệu.",
    "conditions": "Giá trị biên bên trái lấy (dấu `[`), biên bên phải không lấy (dấu `)`).",
    "example": {
      "prompt": "Lớp có $N = 40$ học sinh, nhóm điểm $[8; 10)$ có $n_1 = 10$ học sinh. Tính tần số tương đối.",
      "solution": "$f_1 = \\frac{10}{40} \\cdot 100\\% = 25\\%$."
    },
    "method": [
      "Đếm kỹ từng giá trị thuộc nhóm $[a; b)$ (chú ý quy tắc lấy đầu trái, bỏ đầu phải).",
      "Tính tổng $n_i$ kiểm tra xem có khớp đúng cỡ mẫu $N$ không."
    ],
    "commonErrors": [
      "Đếm trùng giá trị biên vào cả hai nhóm liên tiếp."
    ],
    "examTraps": [
      "Tổng tất cả tần số tương đối luôn bằng đúng $100\\%$."
    ],
    "memoryTip": "Ngoặc vuông `[` là LẤY — Ngoặc tròn `)` là BỎ.",
    "selfCheck": {
      "question": "Số $7$ thuộc nhóm nào sau đây?",
      "options": {
        "A": "[5; 7)",
        "B": "[7; 9)",
        "C": "[3; 5)",
        "D": "[9; 11)"
      },
      "answer": "B",
      "explanation": "Nhóm $[7; 9)$ lấy giá trị từ $7$ đến dưới $9$, nên chứa số $7$."
    },
    "related": []
  },
  {
    "id": "toan_9_thong_ke_va_xac_suat_khong_gian_mau",
    "subject": "toan",
    "grade": 9,
    "category": "Thống kê và xác suất",
    "subcategory": "Thống kê và xác suất",
    "name": "Không gian mẫu",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Không gian mẫu.",
      "Vận dụng đúng quy tắc/công thức của Không gian mẫu vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Không gian mẫu $\\Omega$ là tập hợp tất cả các kết quả có thể xảy ra của một phép thử ngẫu nhiên. Xác suất biến cố $A$ khi các kết quả đồng khả năng là tỉ số giữa số kết quả thuận lợi và số phần tử không gian mẫu.",
    "formulas": [
      "$$P(A) = \\frac{n(A)}{n(\\Omega)}$$",
      "$$0 \\le P(A) \\le 1$$"
    ],
    "formulaExplain": "$n(A)$ là số kết quả thuận lợi cho biến cố $A$, $n(\\Omega)$ là tổng số kết quả có thể xảy ra.",
    "conditions": "Chỉ áp dụng công thức cổ điển khi mọi kết quả trong $\\Omega$ đều có khả năng xảy ra như nhau (đồng khả năng).",
    "example": {
      "prompt": "Gieo 1 con xúc xắc cân đối. Tính xác suất ra mặt chẵn.",
      "solution": "Không gian mẫu $\\Omega = \\{1, 2, 3, 4, 5, 6\\} \\Rightarrow n(\\Omega) = 6$.\nBiến cố $A = \\{2, 4, 6\\} \\Rightarrow n(A) = 3$.\nXác suất: $P(A) = \\frac{3}{6} = \\frac{1}{2} = 0{,}5$."
    },
    "method": [
      "Bước 1: Mô tả không gian mẫu $\\Omega$ và đếm $n(\\Omega)$.",
      "Bước 2: Liệt kê các kết quả thuận lợi cho biến cố $A$ và đếm $n(A)$.",
      "Bước 3: Tính $P(A) = \\frac{n(A)}{n(\\Omega)}$ và rút gọn phân số."
    ],
    "commonErrors": [
      "Đếm thiếu kết quả khi gieo 2 đồng xu hoặc 2 xúc xắc (quên phân biệt thứ tự lần 1 và lần 2)."
    ],
    "examTraps": [
      "Gieo 2 xúc xắc có $6 \\times 6 = 36$ kết quả, KHÔNG phải $12$ hay $21$."
    ],
    "memoryTip": "Xác suất luôn nằm trong $[0; 1]$ — tính ra $> 1$ là biết chắc đếm sai!",
    "selfCheck": {
      "question": "Gieo đồng thời 2 đồng xu cân đối. Số phần tử của không gian mẫu là:",
      "options": {
        "A": "2",
        "B": "3",
        "C": "4",
        "D": "6"
      },
      "answer": "C",
      "explanation": "$\\Omega = \\{(S,S), (S,N), (N,S), (N,N)\\}$ nên $n(\\Omega) = 4$."
    },
    "related": []
  }
];
