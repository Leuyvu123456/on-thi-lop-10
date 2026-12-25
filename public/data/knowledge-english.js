/* knowledge-english.js - Complete GDPT 2018 Grade 6-9 Knowledge Base */
window.App = window.App || {};
window.App.KnowledgeData = window.App.KnowledgeData || {};
window.App.KnowledgeData.english = [
  {
    "id": "english_6_ngu_am_va_trong_am_nguyen_am",
    "subject": "english",
    "grade": 6,
    "category": "Ngữ âm và trọng âm",
    "subcategory": "Ngữ âm",
    "name": "Nguyên âm",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Nguyên âm.",
      "Vận dụng chính xác Nguyên âm vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Nguyên âm (Vowels) là các âm phát ra không bị luồng hơi cản lại; trong tiếng Anh gồm 5 chữ cái `a, e, i, o, u` với các âm **ngắn** và âm **dài**.",
    "formulas": [
      "Cặp hay thi: `/ɪ/` (`sit`) vs `/iː/` (`seat`) | `/ʊ/` (`book`) vs `/uː/` (`school`) | `/æ/` (`cat`) vs `/e/` (`bed`)."
    ],
    "formulaExplain": "Dấu `:` trong phiên âm IPA kí hiệu nguyên âm **dài**.",
    "conditions": "Phải dựa vào cách đọc thực tế, không nhìn mặt chữ đoán bừa.",
    "example": {
      "prompt": "Chọn từ có phần gạch chân phát âm khác: `seat`, `meat`, `head`, `read`.",
      "solution": "`head` (`/e/`), các từ còn lại đọc `/iː/`."
    },
    "method": [
      "Đọc to từng từ theo nhóm nguyên âm ngắn/dài để phân biệt nhanh."
    ],
    "commonErrors": [
      "Cho rằng `ea` lúc nào cũng đọc `/iː/`."
    ],
    "examTraps": [
      "Lưu ý từ ngoại lệ phổ biến: `bread, head, heavy, weather` (`ea` đọc `/e/`)."
    ],
    "memoryTip": "Gặp `ea` coi chừng `head / bread / weather` đọc `/e/`!",
    "selfCheck": {
      "question": "Từ nào có âm gạch chân phát âm khác?",
      "options": {
        "A": "s**ea**t",
        "B": "m**ea**t",
        "C": "br**ea**d",
        "D": "t**ea**"
      },
      "answer": "C",
      "explanation": "`bread` đọc `/e/`, ba từ còn lại đọc `/iː/`."
    },
    "related": []
  },
  {
    "id": "english_6_ngu_am_va_trong_am_phu_am",
    "subject": "english",
    "grade": 6,
    "category": "Ngữ âm và trọng âm",
    "subcategory": "Ngữ âm",
    "name": "Phụ âm",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ kiến thức nền tảng và quy tắc về Phụ âm.",
      "Vận dụng chính xác Phụ âm vào bài tập lớp 6 và tạo gốc vững chắc ôn thi lớp 10."
    ],
    "definition": "Phụ âm (Consonants) tạo ra khi luồng hơi bị môi, răng hoặc lưỡi cản lại; chia thành âm **hữu thanh** (rung dây thanh) và **vô thanh** (không rung).",
    "formulas": [
      "Đuôi `-s/-es`: `/ɪz/` (s, x, z, ch, sh) | `/s/` (p, k, t, f, θ) | `/z/` (còn lại).",
      "Đuôi `-ed`: `/ɪd/` (t, d) | `/t/` (p, k, f, s, ch, sh) | `/d/` (còn lại)."
    ],
    "formulaExplain": "Nắm chắc quy tắc `-s/-es` và `-ed` giúp ăn trọn điểm câu phát âm thi vào 10.",
    "conditions": "Chú ý phụ âm câm: `hour` (câm `h`), `know` (câm `k`), `listen` (câm `t`).",
    "example": {
      "prompt": "Từ nào phát âm `-ed` là `/ɪd/`?",
      "solution": "`wanted`, `needed`, `visited` (kết thúc bằng âm `t` hoặc `d`)."
    },
    "method": [
      "Đặt tay lên cổ họng để cảm nhận độ rung (hữu thanh) hay không rung (vô thanh)."
    ],
    "commonErrors": [
      "Nhìn chữ cái cuối mà quên âm phát ra (`watched` tận cùng `ch` nên đọc `/t/`)."
    ],
    "examTraps": [
      "Ngoại lệ `th` đọc `/θ/` (`think, thank`) khác `/ð/` (`this, that, mother`)."
    ],
    "memoryTip": "Đuôi `-ed`: **T**ôi **Đ**i → `/ɪd/`; **P**hải **K**hông **S**ao **Ch**ứ **Sh** → `/t/`.",
    "selfCheck": {
      "question": "Từ nào có đuôi `-ed` phát âm là `/ɪd/`?",
      "options": {
        "A": "played",
        "B": "watched",
        "C": "needed",
        "D": "worked"
      },
      "answer": "C",
      "explanation": "`need` kết thúc bằng âm `/d/` nên `-ed` đọc `/ɪd/`."
    },
    "related": []
  },
  {
    "id": "english_6_ngu_am_va_trong_am_phat_am_duoi_s_es",
    "subject": "english",
    "grade": 6,
    "category": "Ngữ âm và trọng âm",
    "subcategory": "Ngữ âm",
    "name": "Phát âm đuôi -s/-es",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Phát âm đuôi -s/-es.",
      "Vận dụng đúng quy tắc/công thức của Phát âm đuôi -s/-es vào giải bài tập lớp 6 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Ba cách phát âm đuôi -s/-es dựa vào âm cuối (phiên âm, KHÔNG phải chữ cái cuối) của từ gốc.",
    "formulas": [
      "/ɪz/: tận cùng bằng âm xuýt /s/, /z/, /ʃ/, /tʃ/, /ʒ/, /dʒ/ (chữ thường gặp: s, ss, sh, ch, x, z, ce, ge).",
      "/s/: tận cùng bằng âm vô thanh /p/, /t/, /k/, /f/, /θ/.",
      "/z/: các âm hữu thanh còn lại (nguyên âm và phụ âm hữu thanh)."
    ],
    "formulaExplain": "Các kí hiệu và thành phần trong quy tắc của Phát âm đuôi -s/-es cần được đối chiếu đúng đơn vị, điều kiện xác định và ngữ cảnh đề bài.",
    "conditions": "Áp dụng đúng phạm vi kiến thức lớp 6; luôn kiểm tra điều kiện xác định/giả thiết trước khi biến đổi.",
    "example": {
      "prompt": "Bài tập minh họa áp dụng kiến thức: Phát âm đuôi -s/-es.",
      "solution": "Bước 1: Xác định dữ kiện và yêu cầu đề bài liên quan đến Phát âm đuôi -s/-es.\nBước 2: Chọn đúng định nghĩa/công thức và kiểm tra điều kiện.\nBước 3: Trình bày phép tính/lập luận rõ ràng và kết luận."
    },
    "method": [
      "Đọc kỹ đề, gạch chân từ khóa và điều kiện.",
      "Nhắc lại công thức/định nghĩa cốt lõi liên quan.",
      "Giải từng bước, không nhảy bước khi biến đổi.",
      "Thử lại kết quả và đối chiếu điều kiện ban đầu."
    ],
    "commonErrors": [
      "Nhầm lẫn dấu, đơn vị hoặc điều kiện áp dụng khi làm bài về Phát âm đuôi -s/-es.",
      "Áp dụng máy móc công thức mà không hiểu bản chất."
    ],
    "examTraps": [
      "Đề bài thường lồng ghép điều kiện ẩn hoặc đổi đơn vị để kiểm tra sự cẩn thận khi vận dụng Phát âm đuôi -s/-es."
    ],
    "memoryTip": "/s/: Phong kiến phương Tây (p, k, f, t). /ɪz/: Sóng gió chẳng sợ xe Z (s, g, ch, sh, x, z).",
    "selfCheck": {
      "question": "Từ nào có phần gạch chân -s/-es phát âm là /ɪz/?",
      "options": {
        "A": "books",
        "B": "watches",
        "C": "plays",
        "D": "cats"
      },
      "answer": "B",
      "explanation": "'watch' kết thúc bằng âm /tʃ/ nên -es phát âm là /ɪz/."
    },
    "related": []
  },
  {
    "id": "english_6_ngu_am_va_trong_am_phat_am_duoi_ed",
    "subject": "english",
    "grade": 6,
    "category": "Ngữ âm và trọng âm",
    "subcategory": "Ngữ âm",
    "name": "Phát âm đuôi -ed",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Phát âm đuôi -ed.",
      "Vận dụng đúng quy tắc/công thức của Phát âm đuôi -ed vào giải bài tập lớp 6 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Ba cách phát âm đuôi -ed cho động từ có quy tắc ở quá khứ đơn / phân từ hai.",
    "formulas": [
      "/ɪd/: tận cùng bằng âm /t/, /d/.",
      "/t/: tận cùng bằng âm vô thanh /p/, /k/, /f/, /s/, /ʃ/, /tʃ/.",
      "/d/: các âm hữu thanh còn lại."
    ],
    "formulaExplain": "Các kí hiệu và thành phần trong quy tắc của Phát âm đuôi -ed cần được đối chiếu đúng đơn vị, điều kiện xác định và ngữ cảnh đề bài.",
    "conditions": "Áp dụng đúng phạm vi kiến thức lớp 6; luôn kiểm tra điều kiện xác định/giả thiết trước khi biến đổi.",
    "example": {
      "prompt": "Bài tập minh họa áp dụng kiến thức: Phát âm đuôi -ed.",
      "solution": "Bước 1: Xác định dữ kiện và yêu cầu đề bài liên quan đến Phát âm đuôi -ed.\nBước 2: Chọn đúng định nghĩa/công thức và kiểm tra điều kiện.\nBước 3: Trình bày phép tính/lập luận rõ ràng và kết luận."
    },
    "method": [
      "Đọc kỹ đề, gạch chân từ khóa và điều kiện.",
      "Nhắc lại công thức/định nghĩa cốt lõi liên quan.",
      "Giải từng bước, không nhảy bước khi biến đổi.",
      "Thử lại kết quả và đối chiếu điều kiện ban đầu."
    ],
    "commonErrors": [
      "Nhầm lẫn dấu, đơn vị hoặc điều kiện áp dụng khi làm bài về Phát âm đuôi -ed.",
      "Áp dụng máy móc công thức mà không hiểu bản chất."
    ],
    "examTraps": [
      "Đề bài thường lồng ghép điều kiện ẩn hoặc đổi đơn vị để kiểm tra sự cẩn thận khi vận dụng Phát âm đuôi -ed."
    ],
    "memoryTip": "/ɪd/: Tiền Đô. /t/: Phải Kể Sách Chính Pháp Sớm (p, k, s, ch, f, sh).",
    "selfCheck": {
      "question": "Từ nào có đuôi -ed phát âm là /ɪd/?",
      "options": {
        "A": "wanted",
        "B": "played",
        "C": "watched",
        "D": "laughed"
      },
      "answer": "A",
      "explanation": "'want' kết thúc bằng âm /t/ nên -ed phát âm là /ɪd/."
    },
    "related": []
  },
  {
    "id": "english_9_ngu_am_va_trong_am_quy_tac_trong_am_tu_hai_am_tiet",
    "subject": "english",
    "grade": 9,
    "category": "Ngữ âm và trọng âm",
    "subcategory": "Trọng âm",
    "name": "Quy tắc trọng âm từ hai âm tiết",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Quy tắc trọng âm từ hai âm tiết.",
      "Vận dụng đúng quy tắc/công thức của Quy tắc trọng âm từ hai âm tiết vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Từ tiếng Anh có 2 âm tiết có quy tắc đánh trọng âm dựa vào từ loại: danh từ/tính từ thường nhấn âm 1, động từ thường nhấn âm 2.",
    "formulas": [
      "Danh từ & Tính từ 2 âm tiết: thường nhấn âm 1 (vd: 'table, 'happy, 'doctor)",
      "Động từ & Giới từ 2 âm tiết: thường nhấn âm 2 (vd: de'cide, be'gin, a'gree)",
      "Cùng 1 từ đổi loại: 'record (N) ↔ re'cord (V); 'present (N/Adj) ↔ pre'sent (V)"
    ],
    "formulaExplain": "Dấu trọng âm (') đặt ngay trước âm tiết được đọc to, dài và cao hơn.",
    "conditions": "Chú ý một số ngoại lệ phổ biến như 'answer, 'visit, 'listen, 'open (động từ nhấn âm 1) hoặc ho'tel, po'lice, ma'chine (danh từ nhấn âm 2).",
    "example": {
      "prompt": "Chọn từ có trọng âm khác: A. happy   B. teacher   C. begin   D. sunny",
      "solution": "happy /'hæpi/ (1), teacher /'tiːtʃə/ (1), sunny /'sʌni/ (1) là tính từ/danh từ nhấn âm 1.\nbegin /bɪ'ɡɪn/ (2) là động từ nhấn âm 2. Đáp án đúng: C."
    },
    "method": [
      "Xác định từ loại (danh từ, tính từ hay động từ).",
      "Áp dụng quy tắc N/Adj → âm 1, V → âm 2.",
      "Kiểm tra nhanh các ngoại lệ hay thi."
    ],
    "commonErrors": [
      "Quên nhóm động từ tận cùng -en, -er, -ow (open, enter, follow) thường nhấn âm 1."
    ],
    "examTraps": [
      "Từ 2 âm tiết có nguyên âm yếu /ə/ ở âm 1 (about, again, alone) luôn nhấn âm 2."
    ],
    "memoryTip": "N/Adj hay nhấn 1 — Verb hay nhấn 2 — Thấy âm /ə/ né ra không nhấn!",
    "selfCheck": {
      "question": "Choose the word with a different stress pattern:",
      "options": {
        "A": "enjoy",
        "B": "doctor",
        "C": "window",
        "D": "clever"
      },
      "answer": "A",
      "explanation": "'enjoy' (động từ) nhấn âm 2 (/ɪn'dʒɔɪ/); các từ còn lại nhấn âm 1."
    },
    "related": []
  },
  {
    "id": "english_9_ngu_am_va_trong_am_quy_tac_trong_am_tu_ba_am_tiet",
    "subject": "english",
    "grade": 9,
    "category": "Ngữ âm và trọng âm",
    "subcategory": "Trọng âm",
    "name": "Quy tắc trọng âm từ ba âm tiết",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Quy tắc trọng âm từ ba âm tiết.",
      "Vận dụng đúng quy tắc/công thức của Quy tắc trọng âm từ ba âm tiết vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Từ có 3 âm tiết trở lên thường nhấn âm tiết thứ 3 tính từ cuối lên, hoặc dựa vào hậu tố đứng cuối từ.",
    "formulas": [
      "Đuôi -cy, -ty, -phy, -gy, -al: nhấn âm thứ 3 từ cuối lên (vd: de'mocracy, 'national)",
      "Đuôi -tion, -sion, -ic: nhấn ngay trước nó (vd: edu'cation, eco'nomic)",
      "Từ 3 âm tiết không có hậu tố đặc biệt: ưu tiên kiểm tra âm yếu /ə/ hoặc /ɪ/"
    ],
    "formulaExplain": "Đếm ngược từ âm tiết cuối cùng (âm 1 từ cuối) sang trái.",
    "conditions": "Không tính hậu tố giữ nguyên trọng âm như -ment, -ness, -ful, -less khi xét từ gốc.",
    "example": {
      "prompt": "Chọn từ có trọng âm khác: A. cinema   B. family   C. computer   D. energy",
      "solution": "cinema, family, energy nhấn âm 1; computer (/kəm'pjuːtə/) nhấn âm 2. Đáp án: C."
    },
    "method": [
      "Tách âm tiết và kiểm tra hậu tố cuối từ trước.",
      "Áp dụng quy tắc đếm ngược từ cuối lên."
    ],
    "commonErrors": [
      "Đếm nhầm số lượng âm tiết do chữ cái câm (vd: interesting thường đọc 3 âm tiết)."
    ],
    "examTraps": [
      "Các từ đuôi -ee, -eer, -ese thường nhấn ngay chính đuôi đó."
    ],
    "memoryTip": "Đuôi -tion/-ic nhấn kề trước; đuôi -cy/-ty/-phy/-gy nhấn cách 1 âm về trước.",
    "selfCheck": {
      "question": "Choose the word with a different stress pattern:",
      "options": {
        "A": "engineer",
        "B": "history",
        "C": "hospital",
        "D": "beautiful"
      },
      "answer": "A",
      "explanation": "'engineer' nhấn âm 3 (-eer); history, hospital, beautiful nhấn âm 1."
    },
    "related": []
  },
  {
    "id": "english_9_ngu_am_va_trong_am_trong_am_theo_hau_to",
    "subject": "english",
    "grade": 9,
    "category": "Ngữ âm và trọng âm",
    "subcategory": "Trọng âm",
    "name": "Trọng âm theo hậu tố",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Trọng âm theo hậu tố.",
      "Vận dụng đúng quy tắc/công thức của Trọng âm theo hậu tố vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Nhiều hậu tố tiếng Anh quyết định trực tiếp vị trí trọng âm của từ mà không cần nhớ nghĩa từng từ riêng lẻ.",
    "formulas": [
      "Nhấn CHÍNH hậu tố: -ee, -eer, -ese, -ette, -ique (vd: Vietna'mese, volun'teer)",
      "Nhấn NGAY TRƯỚC hậu tố: -tion, -sion, -ic, -ial, -ity (vd: infor'mation, 'magic, a'bility)",
      "KHÔNG làm đổi trọng âm từ gốc: -ment, -ness, -less, -ful, -ly, -er, -ing"
    ],
    "formulaExplain": "Phân thành 3 nhóm rõ ràng giúp xử lý nhanh câu hỏi trọng âm trong 5 giây.",
    "conditions": "Chú ý một số ngoại lệ với đuôi -ee như 'coffee, com'mittee.",
    "example": {
      "prompt": "Xác định trọng âm của: 'economic', 'Japanese', 'happiness'.",
      "solution": "eco'nomic (trước -ic: âm 3); Japa'nese (chính -ese: âm 3); 'happiness (giữ nguyên 'happy: âm 1)."
    },
    "method": [
      "Nhìn đuôi từ → xếp vào 1 trong 3 nhóm (nhấn chính nó / nhấn trước nó / giữ nguyên gốc)."
    ],
    "commonErrors": [
      "Đánh trọng âm vào các hậu tố yếu như -ment, -ness."
    ],
    "examTraps": [
      "Từ có đuôi -ic thường nhấn ngay trước nó (a'tomic, scien'tific), ngoại trừ 'politics, 'Catholic."
    ],
    "memoryTip": "E-E-S (ee, eer, ese) nhấn chính nó; T-I (tion, sion, ic) nhấn trước nó.",
    "selfCheck": {
      "question": "Which word has stress on the SECOND syllable?",
      "options": {
        "A": "Japanese",
        "B": "decision",
        "C": "happiness",
        "D": "careful"
      },
      "answer": "B",
      "explanation": "'decision' có đuôi -sion nên nhấn ngay trước nó: de'cision (âm 2)."
    },
    "related": []
  },
  {
    "id": "english_9_ngu_am_va_trong_am_trong_am_theo_tien_to",
    "subject": "english",
    "grade": 9,
    "category": "Ngữ âm và trọng âm",
    "subcategory": "Trọng âm",
    "name": "Trọng âm theo tiền tố",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Trọng âm theo tiền tố.",
      "Vận dụng đúng quy tắc/công thức của Trọng âm theo tiền tố vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Hầu hết các tiền tố (un-, in-, im-, dis-, re-, pre-, mis-...) KHÔNG nhận trọng âm và không làm đổi trọng âm của từ gốc.",
    "formulas": [
      "un- / im- / in- / dis- + từ gốc → giữ nguyên trọng âm gốc (vd: un'happy, im'possible, dis'agree)",
      "re- / pre- / mis- + từ gốc → giữ nguyên trọng âm gốc (vd: re'write, misunder'stand)"
    ],
    "formulaExplain": "Khi bỏ tiền tố đi, từ gốc nhấn âm nào thì từ mới vẫn nhấn đúng âm đó.",
    "conditions": "Ngoại lệ nhỏ với một số danh từ ghép có tiền tố như 'preview, 'discount (N), 'outcome.",
    "example": {
      "prompt": "Trọng âm của 'uncomfortable' nằm ở âm tiết thứ mấy?",
      "solution": "Bỏ tiền tố un- còn 'comfortable (/ˈkʌmftəbəl/ - âm 1). Thêm un- vẫn nhấn gốc: un'comfortable (âm 2)."
    },
    "method": [
      "Che tiền tố đi, xác định trọng âm của từ gốc, rồi đếm lại số thứ tự âm tiết của cả từ."
    ],
    "commonErrors": [
      "Quên cộng thêm 1 âm tiết của tiền tố khi đếm thứ tự."
    ],
    "examTraps": [
      "So sánh 'impolite' (nhấn âm 3: impo'lite) với 'impossible' (nhấn âm 2: im'possible)."
    ],
    "memoryTip": "Tiền tố chỉ là áo khoác — không bao giờ giành trọng âm của từ gốc!",
    "selfCheck": {
      "question": "Which word has stress on the FIRST syllable?",
      "options": {
        "A": "unhappy",
        "B": "rewrite",
        "C": "dislike",
        "D": "preview"
      },
      "answer": "D",
      "explanation": "'preview' nhấn âm 1; unhappy, rewrite, dislike giữ trọng âm ở từ gốc (âm 2)."
    },
    "related": []
  },
  {
    "id": "english_7_ngu_phap_cot_loi_present_simple",
    "subject": "english",
    "grade": 7,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Các thì",
    "name": "Present Simple",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Present Simple.",
      "Vận dụng chính xác Present Simple để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Thì Hiện tại đơn diễn tả thói quen, sự thật hiển nhiên, chân lí hoặc lịch trình cố định.",
    "formulas": [
      "Khẳng định: $S + V(s/es)$ | $S + am/is/are$",
      "Phủ định: $S + don't/doesn't + V_0$ | Nghi vấn: $Do/Does + S + V_0?$"
    ],
    "formulaExplain": "Với chủ ngữ ngôi 3 số ít ($he, she, it$), thêm `-s/-es` (động từ tận cùng `o, s, ch, x, sh, z` thêm `-es`).",
    "conditions": "Dấu hiệu: `always, usually, often, sometimes, never, every day`.",
    "example": {
      "prompt": "She ___ (go) to school by bike every morning.",
      "solution": "`goes` (ngôi 3 số ít, kết thúc bằng `-o` thêm `-es`)."
    },
    "method": [
      "Nhìn chủ ngữ số ít hay nhiều rồi mới chia `V(s/es)` hoặc `do/does`."
    ],
    "commonErrors": [
      "Chia `-s` cả trong câu phủ định/nghi vấn (`She doesn't goes` → sai, đúng: `She doesn't go`)."
    ],
    "examTraps": [
      "Lịch tàu xe, giờ mở cửa luôn dùng Hiện tại đơn."
    ],
    "memoryTip": "He/She/It → thêm s/es; có does/doesn't → động từ về nguyên mẫu.",
    "selfCheck": {
      "question": "My brother usually ___ football on Sundays.",
      "options": {
        "A": "play",
        "B": "plays",
        "C": "is playing",
        "D": "played"
      },
      "answer": "B",
      "explanation": "Thói quen lặp lại với chủ ngữ số ít `My brother`."
    },
    "related": []
  },
  {
    "id": "english_7_ngu_phap_cot_loi_present_continuous",
    "subject": "english",
    "grade": 7,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Các thì",
    "name": "Present Continuous",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Present Continuous.",
      "Vận dụng chính xác Present Continuous để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Thì Hiện tại tiếp diễn diễn tả hành động đang xảy ra ngay lúc nói hoặc kế hoạch gần đã sắp xếp.",
    "formulas": [
      "$S + am/is/are + V\\text{-ing}$",
      "Phủ định: $S + am/is/are + not + V\\text{-ing}$"
    ],
    "formulaExplain": "Phải có đủ cả trợ động từ `am/is/are` và đuôi `-ing`.",
    "conditions": "Dấu hiệu: `now, right now, at the moment, Look!, Listen!`.",
    "example": {
      "prompt": "Listen! The birds ___ (sing) outside.",
      "solution": "`are singing`."
    },
    "method": [
      "Không dùng thì tiếp diễn với động từ chỉ trạng thái (`know, like, love, want, understand`)."
    ],
    "commonErrors": [
      "Quên `is/are` trước `V-ing`."
    ],
    "examTraps": [
      "`always` đi với tiếp diễn diễn tả sự phàn nàn."
    ],
    "memoryTip": "Thấy `Look! / Listen! / now` → `am/is/are + V-ing`.",
    "selfCheck": {
      "question": "Be quiet! The baby ___.",
      "options": {
        "A": "sleeps",
        "B": "sleep",
        "C": "is sleeping",
        "D": "slept"
      },
      "answer": "C",
      "explanation": "Hành động đang diễn ra ngay lúc nói."
    },
    "related": []
  },
  {
    "id": "english_7_ngu_phap_cot_loi_present_perfect",
    "subject": "english",
    "grade": 7,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Các thì",
    "name": "Present Perfect",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Present Perfect.",
      "Vận dụng chính xác Present Perfect để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Thì Hiện tại hoàn thành diễn tả hành động bắt đầu ở quá khứ kéo dài đến hiện tại, hoặc trải nghiệm không rõ thời điểm.",
    "formulas": [
      "$S + have/has + V_3/V\\text{-ed}$"
    ],
    "formulaExplain": "`have` đi với $I/You/We/They$; `has` đi với $He/She/It$.",
    "conditions": "Dấu hiệu: `since, for, already, yet, just, ever, never, recently`.",
    "example": {
      "prompt": "I ___ (live) in Ho Chi Minh City for 10 years.",
      "solution": "`have lived`."
    },
    "method": [
      "`since` + mốc thời gian (`since 2015`); `for` + khoảng thời gian (`for 5 years`)."
    ],
    "commonErrors": [
      "Dùng nhầm `yesterday / last year` với thì Hiện tại hoàn thành."
    ],
    "examTraps": [
      "`yet` thường đứng cuối câu phủ định hoặc câu hỏi."
    ],
    "memoryTip": "Since + mốc, For + khoảng → `have/has + V3`.",
    "selfCheck": {
      "question": "She ___ her homework yet.",
      "options": {
        "A": "didn't finish",
        "B": "hasn't finished",
        "C": "doesn't finish",
        "D": "won't finish"
      },
      "answer": "B",
      "explanation": "Có dấu hiệu `yet` ở câu phủ định."
    },
    "related": []
  },
  {
    "id": "english_7_ngu_phap_cot_loi_past_simple",
    "subject": "english",
    "grade": 7,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Các thì",
    "name": "Past Simple",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Past Simple.",
      "Vận dụng chính xác Past Simple để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Thì Quá khứ đơn diễn tả hành động đã xảy ra và chấm dứt hoàn toàn tại một thời điểm xác định trong quá khứ.",
    "formulas": [
      "$S + V_2/V\\text{-ed}$ | Phủ định: $S + didn't + V_0$ | Câu hỏi: $Did + S + V_0?$"
    ],
    "formulaExplain": "Động từ `be` chia thành `was` (số ít, $I$) và `were` (số nhiều).",
    "conditions": "Dấu hiệu: `yesterday, last week/year, ... ago, in 2020`.",
    "example": {
      "prompt": "We ___ (visit) Da Lat last summer.",
      "solution": "`visited`."
    },
    "method": [
      "Nhớ học bảng động từ bất quy tắc (`go–went`, `buy–bought`, `see–saw`)."
    ],
    "commonErrors": [
      "Dùng `didn't went` thay vì `didn't go`."
    ],
    "examTraps": [
      "Có `did/didn't` thì động từ chính luôn trả về nguyên mẫu $V_0$."
    ],
    "memoryTip": "Yesterday / last / ago → chia $V_2/ed$.",
    "selfCheck": {
      "question": "They ___ to the cinema yesterday evening.",
      "options": {
        "A": "go",
        "B": "went",
        "C": "have gone",
        "D": "are going"
      },
      "answer": "B",
      "explanation": "Mốc thời gian `yesterday evening` đã chấm dứt."
    },
    "related": []
  },
  {
    "id": "english_7_ngu_phap_cot_loi_past_continuous",
    "subject": "english",
    "grade": 7,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Các thì",
    "name": "Past Continuous",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Past Continuous.",
      "Vận dụng chính xác Past Continuous để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Thì Quá khứ tiếp diễn diễn tả hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ.",
    "formulas": [
      "$S + was/were + V\\text{-ing}$"
    ],
    "formulaExplain": "Thường kết hợp với Quá khứ đơn: hành động đang xảy ra (`was/were V-ing`) thì hành động khác xen vào (`V2/ed`).",
    "conditions": "Dấu hiệu: `at 8 p.m. yesterday, while, when`.",
    "example": {
      "prompt": "While I ___ (study), my phone rang.",
      "solution": "`was studying`."
    },
    "method": [
      "Dùng `while` với hành động dài (tiếp diễn), `when` thường đi với hành động ngắn xen vào."
    ],
    "commonErrors": [
      "Dùng nhầm `were` cho chủ ngữ $I/he/she/it$."
    ],
    "examTraps": [
      "Hai hành động diễn ra song song trong quá khứ đều chia `was/were + V-ing`."
    ],
    "memoryTip": "Đang làm thì bị xen ngang: dài dùng `was/were V-ing`, xen dùng `V2/ed`.",
    "selfCheck": {
      "question": "At 9 o'clock last night, we ___ TV.",
      "options": {
        "A": "watched",
        "B": "watch",
        "C": "were watching",
        "D": "are watching"
      },
      "answer": "C",
      "explanation": "Có thời điểm cụ thể trong quá khứ (`At 9 o'clock last night`)."
    },
    "related": []
  },
  {
    "id": "english_7_ngu_phap_cot_loi_past_perfect",
    "subject": "english",
    "grade": 7,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Các thì",
    "name": "Past Perfect",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Past Perfect.",
      "Vận dụng chính xác Past Perfect để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Thì Quá khứ hoàn thành diễn tả hành động đã hoàn tất **trước** một hành động hoặc một mốc thời gian khác trong quá khứ.",
    "formulas": [
      "$S + had + V_3/V\\text{-ed}$"
    ],
    "formulaExplain": "Hành động xảy ra trước dùng `had + V3`; xảy ra sau dùng Quá khứ đơn (`V2/ed`).",
    "conditions": "Dấu hiệu: `before, after, by the time, when`.",
    "example": {
      "prompt": "When I arrived, the bus ___ (already/leave).",
      "solution": "`had already left`."
    },
    "method": [
      "Xác định thứ tự thời gian: trước → `had + V3`, sau → `V2/ed`."
    ],
    "commonErrors": [
      "Dùng `has/have` thay vì `had` trong ngữ cảnh quá khứ."
    ],
    "examTraps": [
      "`By the time + V2/ed, S + had + V3`."
    ],
    "memoryTip": "Quá khứ của quá khứ → `had + V3`.",
    "selfCheck": {
      "question": "After she ___ dinner, she washed the dishes.",
      "options": {
        "A": "cooked",
        "B": "has cooked",
        "C": "had cooked",
        "D": "cooks"
      },
      "answer": "C",
      "explanation": "Nấu ăn xảy ra trước khi rửa chén trong quá khứ."
    },
    "related": []
  },
  {
    "id": "english_7_ngu_phap_cot_loi_future_simple",
    "subject": "english",
    "grade": 7,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Các thì",
    "name": "Future Simple",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Future Simple.",
      "Vận dụng chính xác Future Simple để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Thì Tương lai đơn diễn tả quyết định tức thời tại lúc nói, lời hứa, dự đoán không có căn cứ chắc chắn.",
    "formulas": [
      "$S + will + V_0$ | Phủ định: $S + won't + V_0$"
    ],
    "formulaExplain": "Chủ ngữ nào cũng dùng chung `will` + động từ nguyên mẫu.",
    "conditions": "Dấu hiệu: `tomorrow, next week, in the future, I think, maybe`.",
    "example": {
      "prompt": "I think it ___ (rain) tomorrow.",
      "solution": "`will rain`."
    },
    "method": [
      "Dùng `will` cho lời hứa (`I will help you`) và dự đoán cảm tính (`I think...`)."
    ],
    "commonErrors": [
      "Thêm `to` sau `will` (`will to go` → sai)."
    ],
    "examTraps": [
      "Không dùng `will` trong mệnh đề thời gian bắt đầu bằng `when, as soon as, before, after`."
    ],
    "memoryTip": "Quyết định tức thời / dự đoán → `will + V0`.",
    "selfCheck": {
      "question": "Don't worry, I ___ you carry that bag.",
      "options": {
        "A": "help",
        "B": "will help",
        "C": "helped",
        "D": "am helping"
      },
      "answer": "B",
      "explanation": "Lời đề nghị giúp đỡ ngay lúc nói."
    },
    "related": []
  },
  {
    "id": "english_7_ngu_phap_cot_loi_be_going_to",
    "subject": "english",
    "grade": 7,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Các thì",
    "name": "Be going to",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Be going to.",
      "Vận dụng chính xác Be going to để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Cấu trúc `be going to` diễn tả dự định/kế hoạch đã có từ trước hoặc dự đoán dựa trên dấu hiệu rõ ràng ở hiện tại.",
    "formulas": [
      "$S + am/is/are + going\\ to + V_0$"
    ],
    "formulaExplain": "Sau `to` luôn là động từ nguyên mẫu không chia.",
    "conditions": "Nhìn thấy dấu hiệu (mây đen sắp mưa → `It is going to rain`).",
    "example": {
      "prompt": "Look at those dark clouds! It ___ (rain).",
      "solution": "`is going to rain`."
    },
    "method": [
      "Phân biệt: dự định sẵn / có bằng chứng → `be going to`; ngẫu hứng → `will`."
    ],
    "commonErrors": [
      "Quên chia `am/is/are` trước `going to`."
    ],
    "examTraps": [
      "Nếu không có bằng chứng cụ thể, chọn `will`."
    ],
    "memoryTip": "Có kế hoạch hoặc có bằng chứng → `be going to`.",
    "selfCheck": {
      "question": "We bought the tickets. We ___ visit Hue next month.",
      "options": {
        "A": "will",
        "B": "are going to",
        "C": "visited",
        "D": "visit"
      },
      "answer": "B",
      "explanation": "Đã mua vé tức là kế hoạch đã chuẩn bị sẵn."
    },
    "related": []
  },
  {
    "id": "english_7_ngu_phap_cot_loi_danh_tu",
    "subject": "english",
    "grade": 7,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Từ loại và Word Formation",
    "name": "Danh từ",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Danh từ.",
      "Vận dụng chính xác Danh từ để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Danh từ (Noun) là từ chỉ người, vật, địa điểm, sự việc hoặc khái niệm; chia làm đếm được và không đếm được.",
    "formulas": [
      "Đuôi danh từ thường gặp: `-tion, -ment, -ness, -ity, -er, -or, -ist`."
    ],
    "formulaExplain": "Đứng sau mạo từ (`a/an/the`), tính từ sở hữu (`my/his`), hoặc lượng từ (`many/much`).",
    "conditions": "Danh từ không đếm được (`water, advice, information, money`) không thêm `-s/-es`.",
    "example": {
      "prompt": "Biến động từ `educate` thành danh từ:",
      "solution": "`education`."
    },
    "method": [
      "Trong bài Word Form, nhìn vị trí đứng sau `the/a/adj` để điền danh từ."
    ],
    "commonErrors": [
      "Thêm `-s` vào danh từ không đếm được (`informations`, `advices` → sai)."
    ],
    "examTraps": [
      "Nhớ số nhiều bất quy tắc: `child–children, foot–feet, tooth–teeth, person–people`."
    ],
    "memoryTip": "Sau `a/an/the/my` + tính từ → điền Danh từ.",
    "selfCheck": {
      "question": "Từ nào là danh từ?",
      "options": {
        "A": "beautiful",
        "B": "happiness",
        "C": "quickly",
        "D": "develop"
      },
      "answer": "B",
      "explanation": "Đuôi `-ness` tạo thành danh từ."
    },
    "related": []
  },
  {
    "id": "english_7_ngu_phap_cot_loi_dong_tu",
    "subject": "english",
    "grade": 7,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Từ loại và Word Formation",
    "name": "Động từ",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Động từ.",
      "Vận dụng chính xác Động từ để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Động từ (Verb) diễn tả hành động hoặc trạng thái; làm vị ngữ chính trong câu.",
    "formulas": [
      "Đuôi động từ thường gặp: `-ize, -ify, -ate, -en`."
    ],
    "formulaExplain": "Chia theo thì, chủ ngữ (số ít/nhiều) và thể (chủ động/bị động).",
    "conditions": "Sau `to` hoặc động từ khuyết thiếu (`can, must, should`) dùng động từ nguyên mẫu.",
    "example": {
      "prompt": "Biến tính từ `modern` thành động từ:",
      "solution": "`modernize`."
    },
    "method": [
      "Xác định câu đang thiếu động từ chính hay động từ sau `to`."
    ],
    "commonErrors": [
      "Nhầm `advice` (danh từ) với `advise` (động từ)."
    ],
    "examTraps": [
      "Sau giới từ (`in, on, at, about, of`) dùng `V-ing`."
    ],
    "memoryTip": "Giới từ + `V-ing`; `can/should/will` + `V0`.",
    "selfCheck": {
      "question": "My teacher advised me ___ harder.",
      "options": {
        "A": "study",
        "B": "to study",
        "C": "studying",
        "D": "studied"
      },
      "answer": "B",
      "explanation": "Cấu trúc `advise + sb + to V`."
    },
    "related": []
  },
  {
    "id": "english_7_ngu_phap_cot_loi_tinh_tu",
    "subject": "english",
    "grade": 7,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Từ loại và Word Formation",
    "name": "Tính từ",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Tính từ.",
      "Vận dụng chính xác Tính từ để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Tính từ (Adjective) bổ nghĩa cho danh từ hoặc đứng sau động từ nối (`be, look, feel, seem, become`).",
    "formulas": [
      "Đuôi tính từ thường gặp: `-ful, -less, -ous, -al, -ive, -able, -ic`."
    ],
    "formulaExplain": "Phân biệt tính từ `-ed` (chỉ cảm xúc con người) và `-ing` (chỉ tính chất sự vật/sự việc).",
    "conditions": "Luôn đứng trước danh từ trong cụm danh từ tiếng Anh.",
    "example": {
      "prompt": "The movie is really ___ (bore/boring/bored).",
      "solution": "`boring` (miêu tả tính chất bộ phim)."
    },
    "method": [
      "Nhìn trước có `be/feel/look` hoặc sau có danh từ → chọn tính từ."
    ],
    "commonErrors": [
      "Dùng `I am boring` (sai nghĩa) thay vì `I am bored`."
    ],
    "examTraps": [
      "Không thêm `-s` vào tính từ khi bổ nghĩa danh từ số nhiều."
    ],
    "memoryTip": "Người → `-ed`; Vật/sự việc → `-ing`.",
    "selfCheck": {
      "question": "She felt very ___ after the long trip.",
      "options": {
        "A": "tiring",
        "B": "tired",
        "C": "tire",
        "D": "tiredly"
      },
      "answer": "B",
      "explanation": "Miêu tả cảm giác của người dùng `-ed`."
    },
    "related": []
  },
  {
    "id": "english_7_ngu_phap_cot_loi_trang_tu",
    "subject": "english",
    "grade": 7,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Từ loại và Word Formation",
    "name": "Trạng từ",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Trạng từ.",
      "Vận dụng chính xác Trạng từ để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Trạng từ (Adverb) bổ nghĩa cho động từ thường, tính từ hoặc cả câu (trả lời câu hỏi *như thế nào?*).",
    "formulas": [
      "Phần lớn tạo thành bằng `Adj + -ly` (`quick → quickly`, `careful → carefully`)."
    ],
    "formulaExplain": "Ngoại lệ bất quy tắc: `good → well`, `fast → fast`, `hard → hard`, `late → late`.",
    "conditions": "Dùng trạng từ cho động từ thường, không dùng cho `be/look/feel`.",
    "example": {
      "prompt": "He runs very ___ (quick).",
      "solution": "`quickly`."
    },
    "method": [
      "Phân biệt `hard` (chăm chỉ/cứng) với `hardly` (hầu như không)."
    ],
    "commonErrors": [
      "Viết `goodly` hoặc `fastly` (không tồn tại)."
    ],
    "examTraps": [
      "Sau `speak, drive, work, study` thường cần trạng từ."
    ],
    "memoryTip": "`good → well`; `fast, hard, late` giữ nguyên.",
    "selfCheck": {
      "question": "Nam speaks English very ___.",
      "options": {
        "A": "good",
        "B": "well",
        "C": "fluent",
        "D": "nice"
      },
      "answer": "B",
      "explanation": "Bổ nghĩa cho động từ thường `speaks` nên dùng trạng từ `well`."
    },
    "related": []
  },
  {
    "id": "english_7_ngu_phap_cot_loi_mao_tu_a_an_the",
    "subject": "english",
    "grade": 7,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Từ loại và Word Formation",
    "name": "Mạo từ a/an/the",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Mạo từ a/an/the.",
      "Vận dụng chính xác Mạo từ a/an/the để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Mạo từ không xác định `a/an` dùng với danh từ đếm được số ít nhắc lần đầu; `the` dùng cho vật xác định hoặc duy nhất.",
    "formulas": [
      "`a` + phụ âm phát âm | `an` + nguyên âm phát âm (`a, e, i, o, u`)."
    ],
    "formulaExplain": "Xét **âm phát âm** chứ không chỉ chữ cái (`an hour`, `a university`).",
    "conditions": "Không dùng mạo từ trước danh từ số nhiều/không đếm được nói chung, tên môn thể thao, bữa ăn.",
    "example": {
      "prompt": "___ sun rises in ___ east.",
      "solution": "`The` sun / `the` east (vật duy nhất và phương hướng)."
    },
    "method": [
      "Kiểm tra: đã xác định/duy nhất chưa? Có bắt đầu bằng âm nguyên âm không?"
    ],
    "commonErrors": [
      "Dùng `a hour` (sai vì `h` câm) hoặc `an uniform` (sai vì âm `/j/`)."
    ],
    "examTraps": [
      "`play the piano` (nhạc cụ dùng `the`), nhưng `play football` (thể thao không dùng)."
    ],
    "memoryTip": "An hour, a university — nghe âm chứ đừng nhìn chữ!",
    "selfCheck": {
      "question": "We waited for ___ hour at the airport.",
      "options": {
        "A": "a",
        "B": "an",
        "C": "the",
        "D": "no article"
      },
      "answer": "B",
      "explanation": "`hour` phát âm bắt đầu bằng nguyên âm `/aʊ/`."
    },
    "related": []
  },
  {
    "id": "english_7_ngu_phap_cot_loi_dai_tu",
    "subject": "english",
    "grade": 7,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Từ loại và Word Formation",
    "name": "Đại từ",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Đại từ.",
      "Vận dụng chính xác Đại từ để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Đại từ (Pronoun) thay thế cho danh từ để tránh lặp từ: chủ ngữ (`I, he...`), tân ngữ (`me, him...`), sở hữu (`mine, yours...`), phản thân (`myself...`).",
    "formulas": [
      "Tính từ sở hữu + Danh từ (`my book`) = Đại từ sở hữu (`mine`)."
    ],
    "formulaExplain": "Phân biệt `by myself` = tự mình làm.",
    "conditions": "Đứng trước động từ dùng chủ ngữ; sau động từ/giới từ dùng tân ngữ.",
    "example": {
      "prompt": "This pen is ___ (my/mine).",
      "solution": "`mine` (vì không có danh từ theo sau)."
    },
    "method": [
      "Kiểm tra phía sau chỗ trống có danh từ không để chọn `my` hay `mine`."
    ],
    "commonErrors": [
      "Nhầm `it's` (`it is`) với `its` (của nó)."
    ],
    "examTraps": [
      "Sau giới từ `between you and ___` luôn dùng tân ngữ (`me`)."
    ],
    "memoryTip": "Có danh từ đi sau → `my/your/her`; đứng 1 mình → `mine/yours/hers`.",
    "selfCheck": {
      "question": "My bike is red, and ___ is blue.",
      "options": {
        "A": "her",
        "B": "she",
        "C": "hers",
        "D": "herself"
      },
      "answer": "C",
      "explanation": "Đứng một mình thay thế `her bike` nên dùng `hers`."
    },
    "related": []
  },
  {
    "id": "english_7_ngu_phap_cot_loi_gioi_tu",
    "subject": "english",
    "grade": 7,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Từ loại và Word Formation",
    "name": "Giới từ",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Giới từ.",
      "Vận dụng chính xác Giới từ để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Giới từ chỉ thời gian, nơi chốn (`in, on, at`) và các cụm cố định (`interested in, good at, fond of`).",
    "formulas": [
      "`in` (tháng/năm/mùa/buổi) | `on` (thứ/ngày) | `at` (giờ chính xác/lễ nhỏ/địa điểm cụ thể)."
    ],
    "formulaExplain": "Phạm vi thu hẹp dần: `in` (lớn) → `on` (trung bình) → `at` (nhỏ, cụ thể).",
    "conditions": "Lưu ý ngoại lệ: `at night`, `at the weekend`.",
    "example": {
      "prompt": "I was born ___ May 12th, 2012.",
      "solution": "`on` (vì có ngày cụ thể)."
    },
    "method": [
      "Thấy ngày đi kèm tháng/năm → luôn ưu tiên `on`."
    ],
    "commonErrors": [
      "Dùng `in Sunday` (đúng: `on Sunday`)."
    ],
    "examTraps": [
      "`in the morning` nhưng `on Monday morning`."
    ],
    "memoryTip": "IN năm tháng, ON thứ ngày, AT giờ giấc.",
    "selfCheck": {
      "question": "The class starts ___ 7:30 a.m.",
      "options": {
        "A": "in",
        "B": "on",
        "C": "at",
        "D": "for"
      },
      "answer": "C",
      "explanation": "Dùng `at` trước giờ cụ thể."
    },
    "related": []
  },
  {
    "id": "english_7_ngu_phap_cot_loi_luong_tu",
    "subject": "english",
    "grade": 7,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Từ loại và Word Formation",
    "name": "Lượng từ",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ khái niệm và quy tắc trọng tâm về Lượng từ.",
      "Vận dụng chính xác Lượng từ để giải bài tập lớp 7 và tạo nền tảng thi vào lớp 10."
    ],
    "definition": "Lượng từ (Quantifiers) diễn tả số lượng đứng trước danh từ: `many, much, a lot of, some, any, a few, a little`.",
    "formulas": [
      "Đếm được số nhiều: `many, (a) few` | Không đếm được: `much, (a) little`."
    ],
    "formulaExplain": "`a lot of / lots of` dùng được cho cả hai loại. `some` (khẳng định, mời mọc), `any` (phủ định, nghi vấn).",
    "conditions": "Xác định danh từ sau chỗ trống đếm được hay không đếm được.",
    "example": {
      "prompt": "There isn't ___ (many/much) sugar left.",
      "solution": "`much` (`sugar` không đếm được)."
    },
    "method": [
      "`a few / a little` mang nghĩa tích cực (một ít đủ dùng); `few / little` mang nghĩa tiêu cực (rất ít, gần như không)."
    ],
    "commonErrors": [
      "Dùng `many water` hoặc `much apples`."
    ],
    "examTraps": [
      "Câu mời `Would you like some tea?` dùng `some` dù là câu hỏi."
    ],
    "memoryTip": "Many/Few đếm được; Much/Little không đếm được.",
    "selfCheck": {
      "question": "How ___ students are there in your class?",
      "options": {
        "A": "much",
        "B": "many",
        "C": "little",
        "D": "any"
      },
      "answer": "B",
      "explanation": "`students` là danh từ đếm được số nhiều."
    },
    "related": []
  },
  {
    "id": "english_9_ngu_phap_cot_loi_so_sanh_bang",
    "subject": "english",
    "grade": 9,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Cấu trúc ngữ pháp",
    "name": "So sánh bằng",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về So sánh bằng.",
      "Vận dụng đúng quy tắc/công thức của So sánh bằng vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Dùng để so sánh hai đối tượng có mức độ giống nhau hoặc không giống nhau về tính chất, hành động.",
    "formulas": [
      "Khẳng định: S + V + as + adj/adv + as + N/Pronoun",
      "Phủ định: S + V (not) + as/so + adj/adv + as + N/Pronoun",
      "Giống nhau về danh từ: the same + (N) + as"
    ],
    "formulaExplain": "Ở dạng phủ định có thể dùng `not so ... as` hoặc `not as ... as` đều đúng.",
    "conditions": "Tính từ/trạng từ đứng giữa hai chữ `as` luôn ở dạng **nguyên thể** (không thêm -er hay more).",
    "example": {
      "prompt": "Viết lại: Nam is taller than Minh. (dùng as...as)",
      "solution": "Minh is not as/so tall as Nam."
    },
    "method": [
      "Xác định V là động từ to be (dùng adj) hay động từ thường (dùng adv).",
      "Giữ nguyên thể adj/adv giữa `as...as`."
    ],
    "commonErrors": [
      "Dùng `as taller as` (thừa -er) hoặc dùng `than` thay cho `as`."
    ],
    "examTraps": [
      "`different from` nhưng `the same as` — đừng nhầm giới từ!"
    ],
    "memoryTip": "Kẹp giữa hai `as` là adj/adv **nguyên chất**.",
    "selfCheck": {
      "question": "This book is not ______ interesting as that one.",
      "options": {
        "A": "as",
        "B": "more",
        "C": "most",
        "D": "than"
      },
      "answer": "A",
      "explanation": "Cấu trúc so sánh không bằng: `not as/so + adj + as`."
    },
    "related": []
  },
  {
    "id": "english_9_ngu_phap_cot_loi_so_sanh_hon",
    "subject": "english",
    "grade": 9,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Cấu trúc ngữ pháp",
    "name": "So sánh hơn",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về So sánh hơn.",
      "Vận dụng đúng quy tắc/công thức của So sánh hơn vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Dùng để so sánh sự khác biệt về mức độ giữa HAI người, vật hoặc sự việc.",
    "formulas": [
      "Tính/trạng từ ngắn: S1 + V + adj/adv-er + than + S2",
      "Tính/trạng từ dài: S1 + V + more + adj/adv + than + S2",
      "Bất quy tắc: good/well → better; bad/badly → worse; far → farther/further; many/much → more; little → less"
    ],
    "formulaExplain": "Nhấn mạnh mức độ hơn bằng `much / far / a lot / a bit` đặt trước so sánh hơn (vd: much taller).",
    "conditions": "Không dùng đồng thời `more` và đuôi `-er` (sai: more taller).",
    "example": {
      "prompt": "Chia đúng: Learning English is (easy) ______ than Chinese.",
      "solution": "'easy' kết thúc bằng -y → đổi thành i + er: **easier**."
    },
    "method": [
      "Đếm âm tiết (1 âm tiết hoặc 2 âm tiết tận cùng -y, -er, -ow, -le là ngắn).",
      "Kiểm tra xem có thuộc nhóm bất quy tắc không."
    ],
    "commonErrors": [
      "Dùng `more better` hoặc quên gấp đôi phụ âm (big → bigger, hot → hotter)."
    ],
    "examTraps": [
      "Tính từ 2 âm tiết tận cùng -y (happy, easy, noisy) được chia như tính từ ngắn (happier, easier)."
    ],
    "memoryTip": "Ngắn thêm -er, dài thêm more; thấy `than` nhớ ngay so sánh hơn.",
    "selfCheck": {
      "question": "My sister drives ______ carefully than I do.",
      "options": {
        "A": "more",
        "B": "most",
        "C": "as",
        "D": "much"
      },
      "answer": "A",
      "explanation": "'carefully' là trạng từ dài nên dùng `more carefully than`."
    },
    "related": []
  },
  {
    "id": "english_9_ngu_phap_cot_loi_so_sanh_nhat",
    "subject": "english",
    "grade": 9,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Cấu trúc ngữ pháp",
    "name": "So sánh nhất",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về So sánh nhất.",
      "Vận dụng đúng quy tắc/công thức của So sánh nhất vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Dùng để so sánh MỘT đối tượng nổi bật nhất trong một nhóm từ **3 đối tượng trở lên**.",
    "formulas": [
      "Tính/trạng từ ngắn: S + V + the + adj/adv-est + (in + N số ít / of + N số nhiều)",
      "Tính/trạng từ dài: S + V + the most + adj/adv + (in/of...)",
      "Bất quy tắc: the best, the worst, the farthest/furthest, the most, the least"
    ],
    "formulaExplain": "Luôn có mạo từ **`the`** đứng trước hình thức so sánh nhất.",
    "conditions": "Dùng `in` với danh từ nơi chốn/tập thể (in the class, in the world) và `of` với khoảng thời gian/số lượng (of the three, of all).",
    "example": {
      "prompt": "Chọn đúng: Mount Everest is ______ mountain in the world.",
      "solution": "So sánh nhất với 'high' (ngắn): **the highest**."
    },
    "method": [
      "Nhìn dấu hiệu `in the world`, `of all`, `ever` để nhận diện so sánh nhất.",
      "Luôn nhớ mạo từ `the`."
    ],
    "commonErrors": [
      "Quên `the` trước `most`/`-est`."
    ],
    "examTraps": [
      "`One of the + so sánh nhất + danh từ SỐ NHIỀU` (vd: one of the best students)."
    ],
    "memoryTip": "So sánh nhất phải có `THE` dẫn đầu — `in` nơi chốn, `of` tất cả.",
    "selfCheck": {
      "question": "She is one of ______ students in our school.",
      "options": {
        "A": "smart",
        "B": "smarter",
        "C": "the smartest",
        "D": "most smart"
      },
      "answer": "C",
      "explanation": "Cấu trúc `one of the + adj-est + N số nhiều`."
    },
    "related": []
  },
  {
    "id": "english_9_ngu_phap_cot_loi_so_sanh_kep",
    "subject": "english",
    "grade": 9,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Cấu trúc ngữ pháp",
    "name": "So sánh kép",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về So sánh kép.",
      "Vận dụng đúng quy tắc/công thức của So sánh kép vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Diễn tả hai hành động hoặc tính chất biến đổi song song theo kiểu 'càng... càng...' (so sánh kép đồng tiến).",
    "formulas": [
      "$$\\text{The} + \\text{so sánh hơn} + S + V, \\quad \\text{the} + \\text{so sánh hơn} + S + V$$",
      "Ví dụ: The harder you study, the better results you get."
    ],
    "formulaExplain": "Cả hai vế đều bắt đầu bằng **`The`** đi kèm dạng so sánh hơn (adj-er / more adj / more N).",
    "conditions": "Không dùng so sánh nhất ở hai vế.",
    "example": {
      "prompt": "Hoàn thành: ______ (much) you practice, ______ (confident) you feel.",
      "solution": "**The more** you practice, **the more confident** you feel."
    },
    "method": [
      "Kiểm tra 2 vế xem từ đứng sau `the` là tính từ ngắn, dài hay danh từ để chọn đúng `-er` hoặc `more`."
    ],
    "commonErrors": [
      "Quên `the` ở vế thứ hai hoặc dùng `most` thay cho `more`."
    ],
    "examTraps": [
      "Dạng ngắn gọn: `The sooner, the better` (Càng sớm càng tốt)."
    ],
    "memoryTip": "Càng... càng... = **The + hơn, the + hơn**.",
    "selfCheck": {
      "question": "The older he gets, ______ he becomes.",
      "options": {
        "A": "wiser",
        "B": "the wiser",
        "C": "the wisest",
        "D": "more wise"
      },
      "answer": "B",
      "explanation": "So sánh kép bắt buộc có `the + so sánh hơn`: `the wiser`."
    },
    "related": []
  },
  {
    "id": "english_9_ngu_phap_cot_loi_modal_verbs",
    "subject": "english",
    "grade": 9,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Cấu trúc ngữ pháp",
    "name": "Modal verbs",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Modal verbs.",
      "Vận dụng đúng quy tắc/công thức của Modal verbs vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Động từ khuyết thiếu (can, could, may, might, must, have to, should, ought to) diễn đạt khả năng, lời khuyên, sự bắt buộc hoặc dự đoán.",
    "formulas": [
      "Chủ động: S + modal verb + V(bare)",
      "Bị động: S + modal verb + be + V3/ed",
      "Dạng phủ định/nghi vấn: không thêm trợ động từ do/does (trừ `have to`)"
    ],
    "formulaExplain": "`must` là bắt buộc từ bản thân/luật lệ; `have to` là bắt buộc do hoàn cảnh. `mustn't` = cấm, `don't have to` = không cần.",
    "conditions": "Động từ theo sau modal verb luôn ở dạng **nguyên thể không `to`**.",
    "example": {
      "prompt": "Chọn đúng: You ______ park here. It's a no-parking zone.",
      "solution": "Diễn tả điều bị cấm → **mustn't**."
    },
    "method": [
      "Xác định sắc thái nghĩa (khả năng / xin phép / lời khuyên / cấm đoán / không cần thiết) để chọn modal phù hợp."
    ],
    "commonErrors": [
      "Nhầm `mustn't` (cấm) với `don't have to` (không cần thiết)."
    ],
    "examTraps": [
      "Modal verbs không chia `-s/-es` ở ngôi thứ 3 số ít (sai: She cans)."
    ],
    "memoryTip": "`mustn't` = Cấm tiệt; `don't have to` = Làm hay không tùy bạn!",
    "selfCheck": {
      "question": "You ______ wear a helmet when riding a motorbike. It's the law.",
      "options": {
        "A": "must",
        "B": "might",
        "C": "can't",
        "D": "don't have to"
      },
      "answer": "A",
      "explanation": "Quy định luật pháp bắt buộc → dùng `must`."
    },
    "related": []
  },
  {
    "id": "english_9_ngu_phap_cot_loi_to_v",
    "subject": "english",
    "grade": 9,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Cấu trúc ngữ pháp",
    "name": "To-V",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về To-V.",
      "Vận dụng đúng quy tắc/công thức của To-V vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Động từ nguyên mẫu có `to` (To-infinitive) dùng sau một số động từ, tính từ hoặc để chỉ mục đích của hành động.",
    "formulas": [
      "Sau động từ: decide, want, hope, agree, refuse, promise, offer, manage, plan, learn, expect + to-V",
      "Sau tính từ: It is + adj + (for O) + to-V",
      "Chỉ mục đích: to / in order to / so as to + V(bare)"
    ],
    "formulaExplain": "Dạng phủ định là **`not to + V`** (không phải `to not V`).",
    "conditions": "Một số động từ có `O + to-V`: ask, tell, advise, allow, encourage, remind, warn + O + to-V.",
    "example": {
      "prompt": "Chia động từ: They decided (visit) ______ Ha Long Bay this summer.",
      "solution": "Sau `decide` dùng `to-V` → **to visit**."
    },
    "method": [
      "Nhìn từ đứng ngay trước chỗ trống (động từ hay tính từ) để chọn To-V."
    ],
    "commonErrors": [
      "Dùng `want + V-ing` hoặc `decide + V-ing`."
    ],
    "examTraps": [
      "Cấu trúc `stop to V` (dừng lại để làm việc khác) khác với `stop V-ing` (dừng hẳn việc đang làm)."
    ],
    "memoryTip": "Mong muốn, quyết định, hy vọng, hứa hẹn (want, decide, hope, promise) → kéo theo `to-V`.",
    "selfCheck": {
      "question": "My parents advised me ______ harder for the entrance exam.",
      "options": {
        "A": "study",
        "B": "studying",
        "C": "to study",
        "D": "studied"
      },
      "answer": "C",
      "explanation": "Cấu trúc `advise + O + to-V`: `advised me to study`."
    },
    "related": []
  },
  {
    "id": "english_9_ngu_phap_cot_loi_v_ing",
    "subject": "english",
    "grade": 9,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Cấu trúc ngữ pháp",
    "name": "V-ing",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về V-ing.",
      "Vận dụng đúng quy tắc/công thức của V-ing vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Danh động từ (Gerund: `V-ing`) đóng vai trò như danh từ, đứng làm chủ ngữ, sau giới từ và sau một số động từ cố định.",
    "formulas": [
      "Sau động từ: enjoy, avoid, mind, finish, suggest, practice, keep, admit, deny, fancy + V-ing",
      "Sau giới từ: in, on, at, of, for, about, without, before, after + V-ing",
      "Cụm hay thi: look forward to, be worth, be busy, can't help, can't stand, spend time + V-ing"
    ],
    "formulaExplain": "Mọi động từ đứng ngay sau giới từ đều phải thêm `-ing`.",
    "conditions": "Cẩn thận `to` là giới từ trong `look forward to`, `used to` (ở cấu trúc `be used to`), `object to` → cộng **V-ing**.",
    "example": {
      "prompt": "Chia động từ: I look forward to (hear) ______ from you soon.",
      "solution": "`look forward to` + V-ing → **hearing**."
    },
    "method": [
      "Kiểm tra giới từ hoặc động từ kích hoạt V-ing phía trước."
    ],
    "commonErrors": [
      "Thấy chữ `to` trong `look forward to` lại chia nguyên mẫu."
    ],
    "examTraps": [
      "`remember/forget + V-ing` (đã làm rồi) vs `remember/forget + to-V` (cần phải làm)."
    ],
    "memoryTip": "Sau giới từ luôn là V-ing; nhớ đặc biệt `look forward to + V-ing`!",
    "selfCheck": {
      "question": "Would you mind ______ the window? It's a bit hot here.",
      "options": {
        "A": "open",
        "B": "to open",
        "C": "opening",
        "D": "opened"
      },
      "answer": "C",
      "explanation": "Cấu trúc `Would you mind + V-ing?`."
    },
    "related": []
  },
  {
    "id": "english_9_ngu_phap_cot_loi_bare_v",
    "subject": "english",
    "grade": 9,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Cấu trúc ngữ pháp",
    "name": "Bare-V",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Bare-V.",
      "Vận dụng đúng quy tắc/công thức của Bare-V vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Động từ nguyên mẫu không `to` (Bare infinitive) giữ nguyên dạng gốc, không chia thì, không thêm -s/-ed/-ing.",
    "formulas": [
      "Sau modal verbs: can, could, may, might, must, should, will, would + V(bare)",
      "Cấu trúc sai khiến: make / let + O + V(bare)",
      "Cấu trúc lời khuyên/thích: had better / would rather + V(bare)"
    ],
    "formulaExplain": "Ngoài ra còn gặp sau `help + O + V(bare) / to-V`.",
    "conditions": "Chú ý khi đổi `make + O + V(bare)` sang **bị động** phải thêm `to`: `be made + to-V`!",
    "example": {
      "prompt": "Chia động từ: The teacher let us (leave) ______ early yesterday.",
      "solution": "`let + O + V(bare)` → **leave**."
    },
    "method": [
      "Nhìn trước chỗ trống có `let`, `make`, `had better`, `would rather` hoặc modal verb không."
    ],
    "commonErrors": [
      "Chia `let us to leave` hoặc `make him to cry`."
    ],
    "examTraps": [
      "Bị động của `make`: He made me clean the room → I was made **to clean** the room."
    ],
    "memoryTip": "`let / make / had better / would rather` đi với **V nguyên chất** (bị động của make mới gắn `to`).",
    "selfCheck": {
      "question": "You had better ______ an umbrella in case it rains.",
      "options": {
        "A": "take",
        "B": "to take",
        "C": "taking",
        "D": "took"
      },
      "answer": "A",
      "explanation": "`had better + V(bare)` → `take`."
    },
    "related": []
  },
  {
    "id": "english_9_ngu_phap_cot_loi_used_to",
    "subject": "english",
    "grade": 9,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Cấu trúc ngữ pháp",
    "name": "Used to",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Used to.",
      "Vận dụng đúng quy tắc/công thức của Used to vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Diễn tả một thói quen hoặc tình trạng từng xảy ra thường xuyên trong **quá khứ** nhưng hiện tại **không còn nữa**.",
    "formulas": [
      "Khẳng định: S + used to + V(bare)",
      "Phủ định: S + didn't use to + V(bare)",
      "Nghi vấn: Did + S + use to + V(bare)?"
    ],
    "formulaExplain": "Trong câu phủ định và nghi vấn đã mượn trợ động từ `did` nên `used` phải bỏ `-d` thành `use`.",
    "conditions": "Chỉ dùng cho quá khứ, không dùng cho thói quen ở hiện tại.",
    "example": {
      "prompt": "Viết lại: He smoked a lot in the past, but now he doesn't.",
      "solution": "He **used to smoke** a lot."
    },
    "method": [
      "Xác định hành động là thói quen cũ trong quá khứ đã chấm dứt → chọn `used to + V(bare)`."
    ],
    "commonErrors": [
      "Viết `didn't used to` (thừa chữ d) hoặc nhầm với `be used to + V-ing`."
    ],
    "examTraps": [
      "Không có dạng `use to` ở thì hiện tại."
    ],
    "memoryTip": "`used to + V` = Đã từng làm (nay hết rồi).",
    "selfCheck": {
      "question": "Did you ______ live in Hanoi when you were a child?",
      "options": {
        "A": "used to",
        "B": "use to",
        "C": "using to",
        "D": "uses to"
      },
      "answer": "B",
      "explanation": "Câu hỏi có trợ động từ `Did` nên phải dùng nguyên mẫu `use to`."
    },
    "related": []
  },
  {
    "id": "english_9_ngu_phap_cot_loi_be_used_to",
    "subject": "english",
    "grade": 9,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Cấu trúc ngữ pháp",
    "name": "Be used to",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Be used to.",
      "Vận dụng đúng quy tắc/công thức của Be used to vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "`be / get used to` diễn tả việc **đã quen với** hoặc **đang dần quen với** một việc gì đó ở hiện tại, quá khứ hoặc tương lai.",
    "formulas": [
      "Đã quen với: S + be (am/is/are/was/were) + used to + V-ing / N",
      "Dần quen với: S + get + used to + V-ing / N"
    ],
    "formulaExplain": "Chữ `to` ở đây là **giới từ**, nên theo sau luôn là danh từ hoặc `V-ing`.",
    "conditions": "Động từ `be` hoặc `get` chia theo thì và chủ ngữ của câu.",
    "example": {
      "prompt": "Chia đúng: She is used to (wake) ______ up at 6 a.m.",
      "solution": "Có `is used to` → cộng V-ing: **waking**."
    },
    "method": [
      "Thấy có `be` hoặc `get` đứng ngay trước `used to` → chọn ngay `V-ing` hoặc danh từ."
    ],
    "commonErrors": [
      "Thấy `used to` là chia V(bare) mà bỏ sót chữ `be/get` phía trước."
    ],
    "examTraps": [
      "So sánh: `used to get up` (đã từng dậy sớm) ≠ `be used to getting up` (đã quen việc dậy sớm)."
    ],
    "memoryTip": "Có `be/get` trước `used to` → phải đuôi `-ing`!",
    "selfCheck": {
      "question": "I quickly got used to ______ on the left side of the road.",
      "options": {
        "A": "drive",
        "B": "drove",
        "C": "driving",
        "D": "to drive"
      },
      "answer": "C",
      "explanation": "`get used to + V-ing` → `driving`."
    },
    "related": []
  },
  {
    "id": "english_9_ngu_phap_cot_loi_cau_dieu_kien_loai_1",
    "subject": "english",
    "grade": 9,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Cấu trúc ngữ pháp",
    "name": "Câu điều kiện loại 1",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Câu điều kiện loại 1.",
      "Vận dụng đúng quy tắc/công thức của Câu điều kiện loại 1 vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Diễn tả điều kiện có thể xảy ra ở hiện tại hoặc tương lai.",
    "formulas": [
      "If + S + V(s/es), S + will/can/may + V(bare)"
    ],
    "formulaExplain": "Các kí hiệu và thành phần trong quy tắc của Câu điều kiện loại 1 cần được đối chiếu đúng đơn vị, điều kiện xác định và ngữ cảnh đề bài.",
    "conditions": "Áp dụng đúng phạm vi kiến thức lớp 9; luôn kiểm tra điều kiện xác định/giả thiết trước khi biến đổi.",
    "example": {
      "prompt": "Bài tập minh họa áp dụng kiến thức: Câu điều kiện loại 1.",
      "solution": "Bước 1: Xác định dữ kiện và yêu cầu đề bài liên quan đến Câu điều kiện loại 1.\nBước 2: Chọn đúng định nghĩa/công thức và kiểm tra điều kiện.\nBước 3: Trình bày phép tính/lập luận rõ ràng và kết luận."
    },
    "method": [
      "Đọc kỹ đề, gạch chân từ khóa và điều kiện.",
      "Nhắc lại công thức/định nghĩa cốt lõi liên quan.",
      "Giải từng bước, không nhảy bước khi biến đổi.",
      "Thử lại kết quả và đối chiếu điều kiện ban đầu."
    ],
    "commonErrors": [
      "Nhầm lẫn dấu, đơn vị hoặc điều kiện áp dụng khi làm bài về Câu điều kiện loại 1.",
      "Áp dụng máy móc công thức mà không hiểu bản chất."
    ],
    "examTraps": [
      "Đề bài thường lồng ghép điều kiện ẩn hoặc đổi đơn vị để kiểm tra sự cẩn thận khi vận dụng Câu điều kiện loại 1."
    ],
    "memoryTip": "Gắn Câu điều kiện loại 1 với 1 ví dụ điển hình và 1 lỗi sai hay gặp để ghi nhớ lâu hơn.",
    "selfCheck": {
      "question": "If it ______ tomorrow, we will stay at home.",
      "options": {
        "A": "rains",
        "B": "will rain",
        "C": "rained",
        "D": "raining"
      },
      "answer": "A",
      "explanation": "Mệnh đề If trong câu điều kiện loại 1 chia thì hiện tại đơn."
    },
    "related": []
  },
  {
    "id": "english_9_ngu_phap_cot_loi_cau_dieu_kien_loai_2",
    "subject": "english",
    "grade": 9,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Cấu trúc ngữ pháp",
    "name": "Câu điều kiện loại 2",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Câu điều kiện loại 2.",
      "Vận dụng đúng quy tắc/công thức của Câu điều kiện loại 2 vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Diễn tả điều kiện không có thật ở hiện tại hoặc tương lai (giả định).",
    "formulas": [
      "If + S + V2/ed (to be: were), S + would/could + V(bare)"
    ],
    "formulaExplain": "Các kí hiệu và thành phần trong quy tắc của Câu điều kiện loại 2 cần được đối chiếu đúng đơn vị, điều kiện xác định và ngữ cảnh đề bài.",
    "conditions": "Áp dụng đúng phạm vi kiến thức lớp 9; luôn kiểm tra điều kiện xác định/giả thiết trước khi biến đổi.",
    "example": {
      "prompt": "Bài tập minh họa áp dụng kiến thức: Câu điều kiện loại 2.",
      "solution": "Bước 1: Xác định dữ kiện và yêu cầu đề bài liên quan đến Câu điều kiện loại 2.\nBước 2: Chọn đúng định nghĩa/công thức và kiểm tra điều kiện.\nBước 3: Trình bày phép tính/lập luận rõ ràng và kết luận."
    },
    "method": [
      "Đọc kỹ đề, gạch chân từ khóa và điều kiện.",
      "Nhắc lại công thức/định nghĩa cốt lõi liên quan.",
      "Giải từng bước, không nhảy bước khi biến đổi.",
      "Thử lại kết quả và đối chiếu điều kiện ban đầu."
    ],
    "commonErrors": [
      "Nhầm lẫn dấu, đơn vị hoặc điều kiện áp dụng khi làm bài về Câu điều kiện loại 2.",
      "Áp dụng máy móc công thức mà không hiểu bản chất."
    ],
    "examTraps": [
      "Đề bài thường lồng ghép điều kiện ẩn hoặc đổi đơn vị để kiểm tra sự cẩn thận khi vận dụng Câu điều kiện loại 2."
    ],
    "memoryTip": "Gắn Câu điều kiện loại 2 với 1 ví dụ điển hình và 1 lỗi sai hay gặp để ghi nhớ lâu hơn.",
    "selfCheck": {
      "question": "If I ______ you, I would study harder.",
      "options": {
        "A": "am",
        "B": "were",
        "C": "will be",
        "D": "have been"
      },
      "answer": "B",
      "explanation": "Câu điều kiện loại 2 dùng 'were' cho mọi chủ ngữ."
    },
    "related": []
  },
  {
    "id": "english_9_ngu_phap_cot_loi_cau_bi_dong",
    "subject": "english",
    "grade": 9,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Cấu trúc ngữ pháp",
    "name": "Câu bị động",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Câu bị động.",
      "Vận dụng đúng quy tắc/công thức của Câu bị động vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Câu bị động dùng khi muốn nhấn mạnh vào **đối tượng chịu tác động** hoặc không cần/không rõ ai thực hiện hành động.",
    "formulas": [
      "Công thức gốc: S + be (chia theo thì) + V3/ed + (by O)",
      "Hiện tại đơn: am/is/are + V3/ed | Quá khứ đơn: was/were + V3/ed",
      "Hiện tại hoàn thành: have/has been + V3/ed | Modal: modal + be + V3/ed"
    ],
    "formulaExplain": "Tân ngữ câu chủ động chuyển lên làm chủ ngữ câu bị động; động từ chính chuyển thành `V3/ed`.",
    "conditions": "Động từ `be` phải chia đúng theo thì gốc và số ít/số nhiều của **chủ ngữ mới**.",
    "example": {
      "prompt": "Chuyển sang bị động: They built this bridge in 2010.",
      "solution": "This bridge **was built** in 2010."
    },
    "method": [
      "Xác định S, V (thì gì?), O của câu chủ động.",
      "Đưa O lên đầu → chia `be` theo thì + V3/ed → đưa cụm thời gian/nơi chốn về đúng vị trí."
    ],
    "commonErrors": [
      "Đặt `by O` sau trạng từ chỉ thời gian (đúng: **by O + thời gian**; **nơi chốn + by O**)."
    ],
    "examTraps": [
      "Loại bỏ `by them / by people / by someone` khi không có thông tin cụ thể."
    ],
    "memoryTip": "Nơi chốn → BY → Thời gian (N-B-T).",
    "selfCheck": {
      "question": "A new library ______ in our neighborhood last year.",
      "options": {
        "A": "built",
        "B": "was built",
        "C": "is built",
        "D": "has built"
      },
      "answer": "B",
      "explanation": "Có `last year` (quá khứ đơn) và chủ ngữ vật → bị động `was built`."
    },
    "related": []
  },
  {
    "id": "english_9_ngu_phap_cot_loi_cau_tuong_thuat",
    "subject": "english",
    "grade": 9,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Cấu trúc ngữ pháp",
    "name": "Câu tường thuật",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Câu tường thuật.",
      "Vận dụng đúng quy tắc/công thức của Câu tường thuật vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Câu tường thuật (Reported Speech) dùng để kể lại lời nói của người khác mà không trích dẫn nguyên văn trong ngoặc kép.",
    "formulas": [
      "Câu kể: S + said (that) / told O (that) + S + V (lùi 1 thì)",
      "Câu hỏi Yes/No: S + asked (O) + if/whether + S + V (lùi 1 thì)",
      "Câu hỏi Wh-: S + asked (O) + Wh-word + S + V (lùi 1 thì)"
    ],
    "formulaExplain": "Lùi thì: Hiện tại đơn → Quá khứ đơn; Hiện tại tiếp diễn → Quá khứ tiếp diễn; will → would; can → could; now → then; today → that day; tomorrow → the next day.",
    "conditions": "Bắt buộc đổi **đại từ**, **tính từ sở hữu**, **thì của động từ** và **trạng từ thời gian/nơi chốn** khi động từ dẫn ở quá khứ.",
    "example": {
      "prompt": "Tường thuật: \"I will visit Da Lat tomorrow,\" Lan said.",
      "solution": "Lan said (that) she **would visit** Da Lat **the next day**."
    },
    "method": [
      "Bước 1: Chọn động từ dẫn (`said`, `told`, `asked`).",
      "Bước 2: Đổi ngôi nhân xưng.",
      "Bước 3: Lùi 1 thì.",
      "Bước 4: Đổi trạng từ thời gian/nơi chốn."
    ],
    "commonErrors": [
      "Giữ nguyên trật tự đảo ngữ trong câu hỏi tường thuật (sai: asked where was I)."
    ],
    "examTraps": [
      "Không dùng `said me` (phải là `told me` hoặc `said to me`)."
    ],
    "memoryTip": "Câu hỏi tường thuật **KHÔNG đảo ngữ**, **KHÔNG dấu ?**.",
    "selfCheck": {
      "question": "He asked me where ______ the previous summer.",
      "options": {
        "A": "did I go",
        "B": "I had gone",
        "C": "had I gone",
        "D": "do I go"
      },
      "answer": "B",
      "explanation": "Câu hỏi Wh- tường thuật giữ trật tự khẳng định (S + V) và lùi thì quá khứ đơn → quá khứ hoàn thành (`I had gone`)."
    },
    "related": []
  },
  {
    "id": "english_9_ngu_phap_cot_loi_menh_de_quan_he_xac_dinh",
    "subject": "english",
    "grade": 9,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Cấu trúc ngữ pháp",
    "name": "Mệnh đề quan hệ xác định",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Mệnh đề quan hệ xác định.",
      "Vận dụng đúng quy tắc/công thức của Mệnh đề quan hệ xác định vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Mệnh đề quan hệ xác định dùng để bổ sung thông tin **bắt buộc** nhằm xác định rõ người hoặc vật đang được nói đến (KHÔNG có dấu phẩy).",
    "formulas": [
      "who (chủ ngữ/người) | whom (tân ngữ/người) | which (vật) | whose (sở hữu) | that (người hoặc vật)",
      "Ví dụ: The woman who lives next door is a doctor."
    ],
    "formulaExplain": "Trong mệnh đề quan hệ xác định, có thể dùng **`that`** thay cho `who`, `whom`, `which`.",
    "conditions": "Không đặt dấu phẩy ngăn cách mệnh đề này với danh từ phía trước.",
    "example": {
      "prompt": "Nối câu: The book is on the table. I bought it yesterday.",
      "solution": "The book **which/that** I bought yesterday is on the table."
    },
    "method": [
      "Xác định danh từ chung đứng trước (người hay vật), rồi xem chỗ trống đóng vai trò chủ ngữ, tân ngữ hay sở hữu."
    ],
    "commonErrors": [
      "Lặp lại đại từ `it/he/she` thừa ở cuối mệnh đề quan hệ."
    ],
    "examTraps": [
      "Sau giới từ (in, on, at, with...) chỉ dùng `which` / `whom`, không dùng `that`."
    ],
    "memoryTip": "Người chọn `who/whom`, Vật chọn `which`, Sở hữu chọn `whose`.",
    "selfCheck": {
      "question": "The girl ______ won the first prize is my classmate.",
      "options": {
        "A": "who",
        "B": "which",
        "C": "whose",
        "D": "where"
      },
      "answer": "A",
      "explanation": "'The girl' là người và chỗ trống làm chủ ngữ nên dùng `who`."
    },
    "related": []
  },
  {
    "id": "english_9_ngu_phap_cot_loi_menh_de_quan_he_khong_xac_dinh",
    "subject": "english",
    "grade": 9,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Cấu trúc ngữ pháp",
    "name": "Mệnh đề quan hệ không xác định",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Mệnh đề quan hệ không xác định.",
      "Vận dụng đúng quy tắc/công thức của Mệnh đề quan hệ không xác định vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Mệnh đề quan hệ không xác định cung cấp thông tin **bổ sung thêm** cho một danh từ đã rõ nghĩa (tên riêng, `this/that/my + N`), luôn được tách bởi **dấu phẩy**.",
    "formulas": [
      "S (đã xác định), who/which/whose + ..., V ...",
      "Ví dụ: Mr. Nam, who teaches us Math, is very kind."
    ],
    "formulaExplain": "Dù bỏ mệnh đề nằm giữa hai dấu phẩy, câu chính vẫn giữ nguyên nghĩa đầy đủ.",
    "conditions": "**TUYỆT ĐỐI KHÔNG dùng `that`** trong mệnh đề quan hệ không xác định (sau dấu phẩy).",
    "example": {
      "prompt": "Chọn đúng: Hanoi, ______ is the capital of Vietnam, has many lakes.",
      "solution": "Sau dấu phẩy và chỉ nơi/vật → **which** (không được chọn `that`)."
    },
    "method": [
      "Thấy dấu phẩy hoặc tên riêng (`Hanoi`, `Lan`, `my father`) → loại ngay phương án `that`."
    ],
    "commonErrors": [
      "Dùng `that` ngay sau dấu phẩy."
    ],
    "examTraps": [
      "`which` có thể thay thế cho cả một mệnh đề phía trước (luôn đứng sau dấu phẩy)."
    ],
    "memoryTip": "Thấy **dấu phẩy** → gạch ngay chữ **`that`**!",
    "selfCheck": {
      "question": "My brother, ______ lives in Da Nang, is visiting us next week.",
      "options": {
        "A": "that",
        "B": "who",
        "C": "whom",
        "D": "which"
      },
      "answer": "B",
      "explanation": "Có dấu phẩy (mệnh đề không xác định) nên cấm dùng `that`; 'my brother' là người → `who`."
    },
    "related": []
  },
  {
    "id": "english_9_ngu_phap_cot_loi_menh_de_trang_ngu_chi_nguyen_nhan",
    "subject": "english",
    "grade": 9,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Cấu trúc ngữ pháp",
    "name": "Mệnh đề trạng ngữ chỉ nguyên nhân",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Mệnh đề trạng ngữ chỉ nguyên nhân.",
      "Vận dụng đúng quy tắc/công thức của Mệnh đề trạng ngữ chỉ nguyên nhân vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Dùng để giải thích lí do xảy ra một sự việc, được nối bởi liên từ hoặc cụm giới từ mang nghĩa 'bởi vì'.",
    "formulas": [
      "Because / Since / As + S + V",
      "Because of / Due to / Owing to + N / V-ing"
    ],
    "formulaExplain": "Hai nhóm mang nghĩa giống hệt nhau nhưng **khác nhau về cấu trúc phía sau**.",
    "conditions": "`Because` đi với mệnh đề (có đủ S + V); `Because of` đi với cụm danh từ hoặc `V-ing`.",
    "example": {
      "prompt": "Viết lại: Because it rained heavily, we stayed home.",
      "solution": "**Because of the heavy rain**, we stayed home."
    },
    "method": [
      "Nhìn sau chỗ trống: nếu có chủ ngữ + động từ → chọn `Because/Since/As`; nếu chỉ là cụm danh từ/V-ing → chọn `Because of`."
    ],
    "commonErrors": [
      "Dùng `Because ... so ...` trong cùng một câu (tiếng Anh CẤM lặp cả hai!)."
    ],
    "examTraps": [
      "Chuyển `the rain was heavy` → `the heavy rain` (tính từ + danh từ)."
    ],
    "memoryTip": "Because + Mệnh đề; Because **of** + Cụm N/V-ing. Cấm đi cặp với `so`!",
    "selfCheck": {
      "question": "The flight was delayed ______ the bad weather.",
      "options": {
        "A": "because",
        "B": "because of",
        "C": "although",
        "D": "despite"
      },
      "answer": "B",
      "explanation": "'the bad weather' là cụm danh từ → dùng `because of`."
    },
    "related": []
  },
  {
    "id": "english_9_ngu_phap_cot_loi_menh_de_trang_ngu_chi_nhuong_bo",
    "subject": "english",
    "grade": 9,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Cấu trúc ngữ pháp",
    "name": "Mệnh đề trạng ngữ chỉ nhượng bộ",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Mệnh đề trạng ngữ chỉ nhượng bộ.",
      "Vận dụng đúng quy tắc/công thức của Mệnh đề trạng ngữ chỉ nhượng bộ vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Dùng để diễn tả hai ý tương phản nhau theo nghĩa 'mặc dù... nhưng...'.",
    "formulas": [
      "Although / Though / Even though + S + V",
      "In spite of / Despite + N / V-ing / the fact that + S + V"
    ],
    "formulaExplain": "`Although/Though/Even though` theo sau bởi mệnh đề; `Despite/In spite of` theo sau bởi cụm danh từ hoặc `V-ing`.",
    "conditions": "**KHÔNG dùng `but`** trong cùng câu đã có `Although / Though / Despite`.",
    "example": {
      "prompt": "Chọn đúng: ______ being tired, he finished his homework.",
      "solution": "Sau chỗ trống là `V-ing` (`being tired`) → **Despite** hoặc **In spite of**."
    },
    "method": [
      "Kiểm tra xem sau chỗ trống là mệnh đề (S + V) hay cụm danh từ / V-ing."
    ],
    "commonErrors": [
      "Viết `Despite of` (sai — `despite` KHÔNG đi kèm `of`!)."
    ],
    "examTraps": [
      "Câu hỏi hay bẫy `Although ... but ...` — chọn câu bỏ `but`."
    ],
    "memoryTip": "Although cấm đi với `but`; **Despite** không bao giờ có `of`!",
    "selfCheck": {
      "question": "______ he is very young, he speaks English fluently.",
      "options": {
        "A": "Despite",
        "B": "In spite of",
        "C": "Although",
        "D": "Because of"
      },
      "answer": "C",
      "explanation": "'he is very young' là một mệnh đề hoàn chỉnh → dùng `Although`."
    },
    "related": []
  },
  {
    "id": "english_9_ngu_phap_cot_loi_menh_de_trang_ngu_chi_ket_qua",
    "subject": "english",
    "grade": 9,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Cấu trúc ngữ pháp",
    "name": "Mệnh đề trạng ngữ chỉ kết quả",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Mệnh đề trạng ngữ chỉ kết quả.",
      "Vận dụng đúng quy tắc/công thức của Mệnh đề trạng ngữ chỉ kết quả vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Dùng để diễn đạt kết quả của một mức độ tính chất hoặc số lượng ('quá... đến nỗi mà...').",
    "formulas": [
      "S + V + so + adj/adv + that + S + V",
      "S + V + such + (a/an) + adj + N + that + S + V"
    ],
    "formulaExplain": "`so` đứng trước tính từ/trạng từ; `such` đứng trước **cụm danh từ**.",
    "conditions": "Chú ý `a/an` khi danh từ sau `such` là danh từ đếm được số ít.",
    "example": {
      "prompt": "Viết lại: It was such a hot day that we went swimming.",
      "solution": "The day was **so hot that** we went swimming."
    },
    "method": [
      "Nhìn ngay sau chỗ trống: nếu có `(a/an) + adj + N` chọn `such`; nếu chỉ có `adj/adv` chọn `so`."
    ],
    "commonErrors": [
      "Nhầm `so a hot day` (phải là `such a hot day`)."
    ],
    "examTraps": [
      "Gặp `many/much/few/little + N` luôn dùng **`so`** (so many books, so much rain)."
    ],
    "memoryTip": "`so` đi với adj/adv lẻ; `such` đi với cả cụm N!",
    "selfCheck": {
      "question": "It was ______ an interesting film that I watched it twice.",
      "options": {
        "A": "so",
        "B": "such",
        "C": "too",
        "D": "very"
      },
      "answer": "B",
      "explanation": "Có cụm danh từ `an interesting film` nên dùng `such ... that`."
    },
    "related": []
  },
  {
    "id": "english_9_ngu_phap_cot_loi_menh_de_trang_ngu_chi_muc_dich",
    "subject": "english",
    "grade": 9,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Cấu trúc ngữ pháp",
    "name": "Mệnh đề trạng ngữ chỉ mục đích",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Mệnh đề trạng ngữ chỉ mục đích.",
      "Vận dụng đúng quy tắc/công thức của Mệnh đề trạng ngữ chỉ mục đích vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Dùng để nói rõ hành động được thực hiện **để nhằm đạt mục đích gì**.",
    "formulas": [
      "Cụm từ: to / in order to / so as to + V(bare) (phủ định: in order not to / so as not to + V)",
      "Mệnh đề: so that / in order that + S + can/could/will/would + V(bare)"
    ],
    "formulaExplain": "Dùng `so that` khi hai chủ ngữ khác nhau hoặc cần diễn tả đầy đủ mệnh đề có động từ khuyết thiếu.",
    "conditions": "Phủ định của `in order to` là **`in order not to`**, không phải `not in order to`.",
    "example": {
      "prompt": "Chọn đúng: She gets up early ______ she won't miss the bus.",
      "solution": "Sau chỗ trống là mệnh đề `she won't miss...` → **so that** (hoặc `in order that`)."
    },
    "method": [
      "Kiểm tra sau chỗ trống là V nguyên thể hay cả một mệnh đề (S + V)."
    ],
    "commonErrors": [
      "Dùng `so that + V(bare)` (sai!)."
    ],
    "examTraps": [
      "Thì hiện tại đi với `can/will`; thì quá khứ đi với `could/would`."
    ],
    "memoryTip": "`in order to` + V; `so that` + S + can/will + V.",
    "selfCheck": {
      "question": "He spoke slowly ______ everyone could understand him.",
      "options": {
        "A": "in order to",
        "B": "so as to",
        "C": "so that",
        "D": "because of"
      },
      "answer": "C",
      "explanation": "'everyone could understand him' là mệnh đề → dùng `so that`."
    },
    "related": []
  },
  {
    "id": "english_9_ngu_phap_cot_loi_menh_de_trang_ngu_chi_thoi_gian",
    "subject": "english",
    "grade": 9,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Cấu trúc ngữ pháp",
    "name": "Mệnh đề trạng ngữ chỉ thời gian",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Mệnh đề trạng ngữ chỉ thời gian.",
      "Vận dụng đúng quy tắc/công thức của Mệnh đề trạng ngữ chỉ thời gian vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Xác định thời điểm xảy ra hành động chính, bắt đầu bằng `when, while, before, after, as soon as, until, since`.",
    "formulas": [
      "Tương lai: When/As soon as/Until + S + V(hiện tại đơn), S + will + V(bare)",
      "Quá khứ: When + S + V2/ed, S + was/were + V-ing (hành động ngắn xen hành động dài)",
      "Since + mốc quá khứ (S + V2/ed), S + have/has + V3/ed"
    ],
    "formulaExplain": "Trong mệnh đề trạng ngữ chỉ thời gian, **KHÔNG dùng `will`** cho ý tương lai.",
    "conditions": "Hai vế phải có sự phối hợp thì logic về thời gian.",
    "example": {
      "prompt": "Chia đúng: As soon as I (arrive) ______ home, I will call you.",
      "solution": "Mệnh đề `As soon as` chia hiện tại đơn → **arrive**."
    },
    "method": [
      "Nhìn liên từ (`while`, `since`, `as soon as`, `by the time`) để khóa cặp thì tương ứng."
    ],
    "commonErrors": [
      "Chia `As soon as I will arrive` (sai — cấm dùng `will`!)."
    ],
    "examTraps": [
      "`While` thường đi với thì tiếp diễn (`was/were + V-ing`)."
    ],
    "memoryTip": "Mệnh đề thời gian tương lai: **cấm dùng `will`**, hạ về hiện tại đơn!",
    "selfCheck": {
      "question": "We will wait here until the rain ______.",
      "options": {
        "A": "will stop",
        "B": "stops",
        "C": "stopped",
        "D": "stopping"
      },
      "answer": "B",
      "explanation": "Trong mệnh đề thời gian bắt đầu bằng `until` (ý tương lai), chia thì hiện tại đơn: `stops`."
    },
    "related": []
  },
  {
    "id": "english_9_ngu_phap_cot_loi_cau_uoc_wish",
    "subject": "english",
    "grade": 9,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Cấu trúc ngữ pháp",
    "name": "Câu ước Wish",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Câu ước Wish.",
      "Vận dụng đúng quy tắc/công thức của Câu ước Wish vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Câu ước với `wish` dùng để bày tỏ mong muốn trái với thực tế ở hiện tại, tương lai hoặc quá khứ.",
    "formulas": [
      "Ước ở hiện tại (trái hiện tại): S + wish(es) + S + V2/ed (`to be` → **were** cho mọi ngôi)",
      "Ước ở tương lai: S + wish(es) + S + would/could + V(bare)",
      "Ước ở quá khứ: S + wish(es) + S + had + V3/ed"
    ],
    "formulaExplain": "Trong chương trình lớp 9 thi vào 10, dạng phổ biến nhất là ước trái hiện tại (lùi về quá khứ đơn / `were`).",
    "conditions": "Nếu câu thực tế ở **khẳng định** thì câu ước thường chuyển về **phủ định** và ngược lại.",
    "example": {
      "prompt": "Viết lại: I don't have a bicycle. → I wish...",
      "solution": "I wish **I had** a bicycle."
    },
    "method": [
      "Xác định mốc thời gian câu gốc (now → lùi V2/ed; tomorrow → would/could; yesterday → had V3)."
    ],
    "commonErrors": [
      "Dùng `wish I am` hoặc `wish I can` (chưa lùi thì)."
    ],
    "examTraps": [
      "`I wish I were taller` chuẩn ngữ pháp hơn `was` trong bài thi viết lại câu."
    ],
    "memoryTip": "Ước hiện tại → lùi V2/ed & ưu tiên **`were`** cho mọi chủ ngữ.",
    "selfCheck": {
      "question": "I wish I ______ more free time to travel with my family.",
      "options": {
        "A": "have",
        "B": "had",
        "C": "will have",
        "D": "having"
      },
      "answer": "B",
      "explanation": "Ước trái với thực tế ở hiện tại → lùi về quá khứ đơn: `had`."
    },
    "related": []
  },
  {
    "id": "english_9_ngu_phap_cot_loi_cau_hoi_duoi",
    "subject": "english",
    "grade": 9,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Cấu trúc ngữ pháp",
    "name": "Câu hỏi đuôi",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Câu hỏi đuôi.",
      "Vận dụng đúng quy tắc/công thức của Câu hỏi đuôi vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Câu hỏi đuôi (Tag Question) là câu hỏi ngắn gắn ở cuối câu trần thuật để xác nhận thông tin.",
    "formulas": [
      "Mệnh đề chính KHẲNG ĐỊNH → đuôi PHỦ ĐỊNH (+ , -?)",
      "Mệnh đề chính PHỦ ĐỊNH → đuôi KHẲNG ĐỊNH (- , +?)",
      "Đặc biệt: I am → aren't I? | Let's → shall we? | Câu mệnh lệnh → will you?"
    ],
    "formulaExplain": "Chủ ngữ ở phần đuôi **luôn phải là đại từ** (`he, she, it, they, we, you, I`).",
    "conditions": "Các từ mang nghĩa phủ định ngầm như `never, rarely, seldom, hardly, nobody, nothing` khiến mệnh đề chính là **phủ định** → đuôi phải **khẳng định**.",
    "example": {
      "prompt": "Điền đuôi câu hỏi: She rarely goes out at night, ______?",
      "solution": "Vì có `rarely` (phủ định) và động từ `goes` (hiện tại đơn) → **does she?**"
    },
    "method": [
      "Bước 1: Xác định mệnh đề chính khẳng định hay phủ định.",
      "Bước 2: Chọn đúng trợ động từ theo thì.",
      "Bước 3: Đổi chủ ngữ thành đại từ."
    ],
    "commonErrors": [
      "Gặp `I am late` lại ghi `amn't I?` (đúng phải là **`aren't I?`**)."
    ],
    "examTraps": [
      "`Everybody / Everyone / Someone / Nobody` làm chủ ngữ → đuôi dùng đại từ **`they`**."
    ],
    "memoryTip": "Trái dấu nhau; `I am` → `aren't I?`; `Let's` → `shall we?`.",
    "selfCheck": {
      "question": "Let's go for a picnic this weekend, ______?",
      "options": {
        "A": "will we",
        "B": "shall we",
        "C": "don't we",
        "D": "aren't we"
      },
      "answer": "B",
      "explanation": "Câu bắt đầu bằng `Let's` luôn có câu hỏi đuôi là `shall we?`."
    },
    "related": []
  },
  {
    "id": "english_9_ngu_phap_cot_loi_cau_goi_y_suggest",
    "subject": "english",
    "grade": 9,
    "category": "Ngữ pháp cốt lõi",
    "subcategory": "Cấu trúc ngữ pháp",
    "name": "Câu gợi ý Suggest",
    "isExamFocus": true,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Câu gợi ý Suggest.",
      "Vận dụng đúng quy tắc/công thức của Câu gợi ý Suggest vào giải bài tập lớp 9 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Cấu trúc `suggest` dùng để đưa ra lời đề nghị, gợi ý cùng làm hoặc khuyên ai đó làm gì.",
    "formulas": [
      "Gợi ý cùng làm: S + suggest + V-ing",
      "Gợi ý cho ai làm: S + suggest + (that) + S + (should) + V(bare)",
      "Cấu trúc tương đương: Why don't we + V? / Shall we + V? / Let's + V / How about + V-ing?"
    ],
    "formulaExplain": "Trong mệnh đề `that`, dù chủ ngữ là ngôi thứ 3 số ít (`he/she`), động từ vẫn giữ **nguyên thể** (bản chất là `should + V`).",
    "conditions": "**KHÔNG** dùng `suggest + to-V` hoặc `suggest + someone + to-V`.",
    "example": {
      "prompt": "Viết lại: \"Why don't we recycle plastic bottles?\" said Mai.",
      "solution": "Mai suggested **recycling** plastic bottles. (Hoặc: Mai suggested that we (should) recycle plastic bottles.)"
    },
    "method": [
      "Xem sau `suggest` có chủ ngữ mới hay không: không có → `V-ing`; có chủ ngữ → `(that) + S + (should) + V(bare)`."
    ],
    "commonErrors": [
      "Viết `I suggest to go` hoặc `She suggested that he goes`."
    ],
    "examTraps": [
      "`How about / What about + V-ing?` nhưng `Why don't we / Let's + V(bare)`."
    ],
    "memoryTip": "`suggest` cấm đi với `to-V`! Chỉ chơi với **`V-ing`** hoặc **`that S V(bare)`**.",
    "selfCheck": {
      "question": "My teacher suggested ______ a short break after studying for an hour.",
      "options": {
        "A": "take",
        "B": "to take",
        "C": "taking",
        "D": "took"
      },
      "answer": "C",
      "explanation": "Không có chủ ngữ mới sau `suggest` → dùng `V-ing`: `taking`."
    },
    "related": []
  },
  {
    "id": "english_8_tu_vung_va_giao_tiep_muoi_hai_chu_diem_tu_vung_thcs",
    "subject": "english",
    "grade": 8,
    "category": "Từ vựng và giao tiếp",
    "subcategory": "Từ vựng & Giao tiếp",
    "name": "Mười hai chủ điểm từ vựng THCS",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Mười hai chủ điểm từ vựng THCS.",
      "Vận dụng đúng quy tắc/công thức của Mười hai chủ điểm từ vựng THCS vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Danh mục 12 chủ điểm từ vựng THCS do hệ thống biên soạn phục vụ ôn thi (LƯU Ý: đây là khung chủ đề tổng hợp theo định hướng chương trình THCS, không phải danh sách từ vựng nguyên văn SGK):\n1. Family & Friends (Lớp 6 – giao tiếp làm quen, giới thiệu).\n2. School & Education (Lớp 6–9 – môn học, áp lực học tập, thi cử).\n3. My House & Neighbourhood (Lớp 6–7 – nơi ở, chỉ đường).\n4. Leisure & Hobbies (Lớp 7–8 – sở thích, hoạt động cuối tuần).\n5. Health & Lifestyle (Lớp 7–9 – dinh dưỡng, thể thao, sức khỏe tinh thần).\n6. Food & Drink (Lớp 6–7 – gọi món, ẩm thực địa phương).\n7. Travel & Tourism (Lớp 6–9 – đặt phòng, hỏi đường, trải nghiệm du lịch).\n8. Environment & Nature (Lớp 6–9 – ô nhiễm, tái chế, biến đổi khí hậu).\n9. Science & Technology (Lớp 8–9 – thiết bị, Internet, AI, mạng xã hội).\n10. Community & Culture (Lớp 7–9 – lễ hội, di sản, tình nguyện).\n11. Cities & Transport (Lớp 7–9 – giao thông đô thị, đời sống thành thị/nông thôn).\n12. Future Jobs & Global World (Lớp 9 – định hướng nghề nghiệp, tiếng Anh toàn cầu).",
    "formulas": [
      "Học từ theo cụm (collocation) + từ loại (N/V/Adj/Adv) + tình huống giao tiếp thực tế."
    ],
    "formulaExplain": "Các kí hiệu và thành phần trong quy tắc của Mười hai chủ điểm từ vựng THCS cần được đối chiếu đúng đơn vị, điều kiện xác định và ngữ cảnh đề bài.",
    "conditions": "Áp dụng đúng phạm vi kiến thức lớp 8; luôn kiểm tra điều kiện xác định/giả thiết trước khi biến đổi.",
    "example": {
      "prompt": "Bài tập minh họa áp dụng kiến thức: Mười hai chủ điểm từ vựng THCS.",
      "solution": "Bước 1: Xác định dữ kiện và yêu cầu đề bài liên quan đến Mười hai chủ điểm từ vựng THCS.\nBước 2: Chọn đúng định nghĩa/công thức và kiểm tra điều kiện.\nBước 3: Trình bày phép tính/lập luận rõ ràng và kết luận."
    },
    "method": [
      "Đọc kỹ đề, gạch chân từ khóa và điều kiện.",
      "Nhắc lại công thức/định nghĩa cốt lõi liên quan.",
      "Giải từng bước, không nhảy bước khi biến đổi.",
      "Thử lại kết quả và đối chiếu điều kiện ban đầu."
    ],
    "commonErrors": [
      "Nhầm lẫn dấu, đơn vị hoặc điều kiện áp dụng khi làm bài về Mười hai chủ điểm từ vựng THCS.",
      "Áp dụng máy móc công thức mà không hiểu bản chất."
    ],
    "examTraps": [
      "Không học từ rời rạc — đề thi lớp 10 thường kiểm tra collocation, giới từ đi kèm và Word Formation."
    ],
    "memoryTip": "Gắn Mười hai chủ điểm từ vựng THCS với 1 ví dụ điển hình và 1 lỗi sai hay gặp để ghi nhớ lâu hơn.",
    "selfCheck": {
      "question": "Khi học chủ điểm 'Environment & Nature', cách nào hiệu quả nhất cho bài thi vào 10?",
      "options": {
        "A": "Chỉ học nghĩa tiếng Việt",
        "B": "Học theo word family, collocation và giới từ đi kèm",
        "C": "Học thuộc bảng chữ cái",
        "D": "Bỏ qua phát âm"
      },
      "answer": "B",
      "explanation": "Giúp làm tốt cả Word Formation, đọc hiểu, điền từ và viết lại câu."
    },
    "related": []
  },
  {
    "id": "english_8_tu_vung_va_giao_tiep_phrasal_verbs",
    "subject": "english",
    "grade": 8,
    "category": "Từ vựng và giao tiếp",
    "subcategory": "Từ vựng & Giao tiếp",
    "name": "Phrasal verbs",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Phrasal verbs.",
      "Vận dụng đúng quy tắc/công thức của Phrasal verbs vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Phrasal verb (cụm động từ) là sự kết hợp giữa **động từ + giới từ/trạng từ** tạo thành một nghĩa mới hoàn toàn khác nghĩa gốc.",
    "formulas": [
      "Hay thi lớp 9–10: `look after` (chăm sóc), `look up` (tra cứu), `give up` (từ bỏ), `turn on/off` (bật/tắt), `put off` (trì hoãn), `run out of` (hết), `get on with` (hòa thuận), `find out` (tìm ra)"
    ],
    "formulaExplain": "Một cụm động từ có thể có nhiều nghĩa khác nhau tùy ngữ cảnh.",
    "conditions": "Với phrasal verb tách được (như `turn off`), đại từ (`it, them`) phải đặt **ở giữa**: `turn it off` (không nói `turn off it`).",
    "example": {
      "prompt": "Chọn đúng: Please ______ the lights when you leave the room.",
      "solution": "Tắt đèn → **turn off**."
    },
    "method": [
      "Học theo nhóm động từ gốc (`look`, `turn`, `give`, `take`, `put`, `get`) kèm ví dụ ngắn."
    ],
    "commonErrors": [
      "Đặt đại từ sau `turn off` (sai: `turn off it`)."
    ],
    "examTraps": [
      "`look for` (tìm kiếm) ≠ `look after` (chăm sóc) ≠ `look forward to` (mong đợi)."
    ],
    "memoryTip": "Nhìn cả cặp từ — nghĩa mới khác hẳn nghĩa gốc!",
    "selfCheck": {
      "question": "We have ______ sugar, so I need to go to the supermarket.",
      "options": {
        "A": "run out of",
        "B": "looked after",
        "C": "turned on",
        "D": "given up"
      },
      "answer": "A",
      "explanation": "`run out of` nghĩa là cạn kiệt, hết sạch."
    },
    "related": []
  },
  {
    "id": "english_8_tu_vung_va_giao_tiep_idioms",
    "subject": "english",
    "grade": 8,
    "category": "Từ vựng và giao tiếp",
    "subcategory": "Từ vựng & Giao tiếp",
    "name": "Idioms",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Idioms.",
      "Vận dụng đúng quy tắc/công thức của Idioms vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Idiom (thành ngữ) là cụm từ cố định có nghĩa bóng riêng, **không dịch nghĩa từng chữ** (nghĩa đen).",
    "formulas": [
      "Quen thuộc: `piece of cake` (rất dễ), `break a leg` (chúc may mắn), `under the weather` (không khỏe), `once in a blue moon` (rất hiếm khi)"
    ],
    "formulaExplain": "Thường gặp trong phần **Đọc hiểu** và **Từ đồng nghĩa/trái nghĩa**.",
    "conditions": "Không tự ý đổi trật tự từ hoặc thay danh từ trong thành ngữ.",
    "example": {
      "prompt": "Nghĩa của câu 'The math test was a piece of cake' là gì?",
      "solution": "Bài kiểm tra toán **rất dễ** (không phải miếng bánh!)."
    },
    "method": [
      "Dựa vào ngữ cảnh cả câu để đoán nghĩa bóng khi gặp idiom mới."
    ],
    "commonErrors": [
      "Dịch máy móc từng từ theo nghĩa đen."
    ],
    "examTraps": [
      "`cost an arm and a leg` = rất đắt đỏ."
    ],
    "memoryTip": "Idiom → luôn đoán **nghĩa bóng theo ngữ cảnh**.",
    "selfCheck": {
      "question": "\"It's raining cats and dogs\" means:",
      "options": {
        "A": "Animals are falling",
        "B": "It is raining very heavily",
        "C": "It is sunny",
        "D": "It is snowing"
      },
      "answer": "B",
      "explanation": "`rain cats and dogs` là thành ngữ chỉ trời mưa rất to."
    },
    "related": []
  },
  {
    "id": "english_8_tu_vung_va_giao_tiep_mau_cau_giao_tiep_chuc_nang",
    "subject": "english",
    "grade": 8,
    "category": "Từ vựng và giao tiếp",
    "subcategory": "Từ vựng & Giao tiếp",
    "name": "Mẫu câu giao tiếp chức năng",
    "isExamFocus": false,
    "objectives": [
      "Hiểu rõ bản chất và nhận diện chính xác kiến thức về Mẫu câu giao tiếp chức năng.",
      "Vận dụng đúng quy tắc/công thức của Mẫu câu giao tiếp chức năng vào giải bài tập lớp 8 và bài toán nền tảng thi vào lớp 10."
    ],
    "definition": "Các mẫu câu đối đáp lịch sự theo tình huống thực tế (cảm ơn, xin lỗi, khen ngợi, mời, đồng ý/không đồng ý, hỏi đường...).",
    "formulas": [
      "Cảm ơn: `Thank you!` → `You're welcome! / Not at all.`",
      "Xin lỗi: `I'm sorry.` → `That's alright / Never mind.`",
      "Khen ngợi: `What a nice dress!` → `Thank you. I'm glad you like it.`",
      "Đề nghị/Rủ rê: `Let's...` → `That's a great idea!`"
    ],
    "formulaExplain": "Luôn chọn câu đáp **lịch sự, tự nhiên, đúng chức năng** của câu nói trước.",
    "conditions": "Cẩn thận câu đáp khi được hỏi `Would you mind...?` → đồng ý là **`No, not at all` / `No, I don't mind`**!",
    "example": {
      "prompt": "A: \"Thanks for helping me!\" — B: \"______\"",
      "solution": "**You're welcome!** (hoặc *No problem / Don't mention it*)."
    },
    "method": [
      "Xác định ngay tình huống (cảm ơn / khen / xin phép / phàn nàn) rồi loại các đáp án bất lịch sự."
    ],
    "commonErrors": [
      "Trả lời `Yes, of course` cho câu `Would you mind opening the door?` (mang nghĩa là 'Có, tôi thấy phiền đấy!')."
    ],
    "examTraps": [
      "Nhận lời khen luôn phải có **`Thank you`**."
    ],
    "memoryTip": "Mind...? → **No, not at all** mới là đồng ý giúp!",
    "selfCheck": {
      "question": "A: \"What a beautiful painting you drew!\" — B: \"______\"",
      "options": {
        "A": "You're welcome.",
        "B": "Thank you. I'm glad you like it.",
        "C": "Yes, I do.",
        "D": "Never mind."
      },
      "answer": "B",
      "explanation": "Đáp lại lời khen một cách lịch sự và tự nhiên."
    },
    "related": []
  }
];
