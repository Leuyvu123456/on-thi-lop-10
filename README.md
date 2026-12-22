<div align="center">

<!-- Header Banner động -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:06b6d4,50:6366f1,100:a855f7&height=200&section=header&text=on-thi-lop-10&fontSize=64&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=LOCAL%20AI%20LEARNING%20SYSTEM%20%E2%80%94%20v2.0&descAlignY=60&descSize=22" width="100%"/>

<!-- Chữ chạy động -->
<a href="https://github.com/Leuyvu123456/on-thi-lop-10">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=21&pause=1000&color=38BDF8&center=true&vCenter=true&width=640&lines=%C3%94n+thi+tuy%E1%BB%83n+sinh+l%E1%BB%9Bp+10+TPHCM+%F0%9F%8E%AF;392+chuy%C3%AAn+%C4%91%E1%BB%81+GDPT+2018+(l%E1%BB%9Bp+6%E2%80%939)+%F0%9F%93%9A;T%C3%ADch+h%E1%BB%A3p+Gemini+AI+ch%E1%BA%A5m+%26+sinh+%C4%91%E1%BB%81+%F0%9F%A4%96;Offline-First+%E2%80%A2+Kh%C3%B4ng+backend+%E2%80%A2+Kh%C3%B4ng+build+tool+%E2%9A%A1" alt="Typing SVG" />
</a>

<br/>

<!-- Badges -->
![Version](https://img.shields.io/badge/Version-2.0-06b6d4?style=for-the-badge&logo=semver)
![Status](https://img.shields.io/badge/Status-Active-22c55e?style=for-the-badge&logo=checkmarx)
![Offline First](https://img.shields.io/badge/Mode-Offline_First-8b5cf6?style=for-the-badge&logo=pwa)
![AI Engine](https://img.shields.io/badge/AI-Gemini_API-4285F4?style=for-the-badge&logo=googlegemini&logoColor=white)

<br/>

<!-- Tech Stack Badges -->
![JavaScript](https://img.shields.io/badge/JavaScript-97.3%25-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![CSS](https://img.shields.io/badge/CSS-2.1%25-1572B6?style=flat-square&logo=css3&logoColor=white)
![HTML](https://img.shields.io/badge/HTML-0.6%25-E34F26?style=flat-square&logo=html5&logoColor=white)

<br/>

<sub><b>HTML5 • CSS3 • Vanilla JS ES5/ES6</b> — Không backend • Không Node.js • Không build tool • Không ES Modules</sub>

</div>

> ✨ **Điểm bùng nổ ở v2.0:** Giao diện *Dashboard thực tế* lột xác, chuẩn *Accessibility (ARIA + bàn phím)*, chuyển *Dark/Light Mode* mượt mà, đồng bộ phiên bản v2.0 và nâng cấp luồng chấm/sửa bài bằng *Gemini AI*.

---

## 🧭 Mục lục nhanh

- [✨ Có gì mới ở v2.0?](#-có-gì-mới-ở-v20)
- [⚡ Khởi chạy trong 30 giây](#-khởi-chạy-trong-30-giây)
- [🔑 Kết nối Gemini API Key](#-kết-nối-gemini-api-key)
- [💾 Sao lưu, khôi phục & dọn dẹp dữ liệu](#-sao-lưu-khôi-phục--dọn-dẹp-dữ-liệu)
- [🧩 Kho tính năng v2.0](#-kho-tính-năng-v20)
- [📂 Cấu trúc thư mục](#-cấu-trúc-thư-mục)
- [⚠️ Giới hạn & cơ chế fallback](#-giới-hạn--cơ-chế-fallback)

---

## ✨ Có gì mới ở v2.0?

| Hạng mục | Nâng cấp nổi bật |
| :--- | :--- |
| 🎨 **Dashboard & A11y** | Stylesheet mới (`css/`), tăng độ tương phản, điều hướng bàn phím, ARIA cho screen reader, tối ưu màn hình nhỏ |
| ⚡ **Hiệu năng & Theme** | Tối ưu `lazy-rendered`, chuyển **Dark/Light Mode** đồng bộ toàn bộ khu vực |
| 🏷️ **Đồng bộ v2.0** | Thống nhất phiên bản v2.0 giữa `README.md`, `index.html` và các module JS |
| 🤖 **AI & Tự luyện** | Tinh chỉnh rubric chấm Ngữ văn, sửa câu Tiếng Anh 6 bước, parse JSON Gemini ổn định hơn |

---

## ⚡ Khởi chạy trong 30 giây

| Cách chạy | Thao tác | Phù hợp khi |
| :--- | :--- | :--- |
| **1. Mở trực tiếp** | Tải ZIP / giải nén → nhấp đúp **`index.html`** (`file://`) | Dùng nhanh cá nhân |
| **2. Live Server** | Mở bằng VS Code Live Server (`http://127.0.0.1:...`) | Dev & test giao diện |
| **3. GitHub Pages** | Mở trực tiếp từ đường dẫn GitHub Pages đã xuất bản | Học mọi lúc, mọi nơi |

> 💡 **Lưu ý cô lập dữ liệu:** `IndexedDB` và `localStorage` tách biệt giữa `file://`, Live Server và GitHub Pages. Nhớ **Export Backup (JSON)** trước khi đổi môi trường.

---

## 🔑 Kết nối Gemini API Key

1. Mở **Cài đặt** ở thanh bên trái.
2. Dán API Key tạo từ [Google AI Studio](https://aistudio.google.com/).
3. Nhấn **Tải danh sách model từ API** (hoặc tự nhập tên model).
4. Nhấn **Kiểm tra kết nối**.

> 🛡️ **Cam kết bảo mật phía client:** API Key lưu ở `localStorage` để dùng cá nhân. Hệ thống **không** hardcode Key, **không** log ra Console, **không** nhét vào prompt và **không** xuất ra file backup JSON.

---

## 💾 Sao lưu, khôi phục & dọn dẹp dữ liệu

- 📦 **Export Backup:** `Cài đặt` → `Quản lý dữ liệu` → `Export Backup (JSON)` — lưu tiến độ, đề thi, điểm số, flashcard, sổ tay lỗi sai, ghi chú và lịch sử chat (mặc định **không** kèm API Key).
- 📥 **Import Backup:** Kiểm tra schema/phiên bản/số bản ghi trước khi chọn **Hợp nhất (Merge)** hoặc **Thay thế toàn bộ**.
- 🗑️ **Xóa dữ liệu:** Bắt buộc xác nhận 2 bước (gõ `XOA`).

---

## 🧩 Kho tính năng v2.0

- 📚 **392 chuyên đề GDPT 2018 (lớp 6–9):** Toán (`112`), Ngữ văn (`85`), Tiếng Anh (`52`, gồm 12 chủ điểm từ vựng THCS), KHTN (`143`: Vật lí, Hóa học, Sinh học).
- 🏛️ **Layout 3 vùng chuẩn A11y:** Sidebar cây kiến thức + Main `lazy-rendered` + Right Panel (tiến độ, flashcard tới hạn, ghi chú nhanh, bài liên quan), lưu Dark/Light Mode bền vững.
- 🔎 **Global Search (`Ctrl + K`):** Tìm tiếng Việt có dấu & không dấu hoàn toàn offline.
- 📊 **Dashboard thực tế (v2.0):** Đếm ngược ngày thi, 4 thẻ môn, biểu đồ SVG từ dữ liệu thật, **Mastery Map** tương tác.
- 📖 **Học lý thuyết 14 mục chuẩn:** Chỉnh cỡ chữ, 9 nút chức năng, trắc nghiệm nhanh, **KaTeX** + fallback offline.
- 🧠 **Gemini AI Engine:** Sinh đề 2 giai đoạn (tạo đề + kiểm định độc lập), validate JSON 4 lớp (không `eval()`), giấu đáp án khi làm bài, chấm deterministic bằng JS.
- 🔥 **Đấu trường tốc độ (Offline):** Luyện phản xạ tính điểm chuỗi từ kho câu hỏi tự kiểm tra.
- 🃏 **Flashcard SRS**, 📓 **Sổ tay lỗi sai**, 📈 **Lộ trình cá nhân**, ✍️ **Trợ lý Ngữ văn AI** (rubric + xuất `.txt`), 🗣️ **Trợ lý Tiếng Anh AI** (6 bước).

---

## 📂 Cấu trúc thư mục

```text
on-thi-lop-10/
├── 📁 assets/icons/   # Biểu tượng & tài nguyên giao diện
├── 📁 css/            # Stylesheet Dashboard, Dark/Light Mode & A11y
├── 📁 js/             # Logic học tập, 392 chuyên đề, Gemini AI & Backup
├── 📄 index.html      # Trang chính — mở trực tiếp để chạy ngay
└── 📄 README.md       # Tài liệu hướng dẫn sử dụng
```

---

## ⚠️ Giới hạn & cơ chế fallback

- 📄 Chưa đọc trực tiếp file PDF/DOCX trên trình duyệt (hỗ trợ dán văn bản và tải `.txt` cho Ngữ văn).
- 🧩 Các bài nền tảng đã đủ 14 mục; cần ví dụ nâng cao có thể bấm **AI giải thích sâu** hoặc **AI chỉ ra bẫy thi**.
- 🗄️ Trên `file://`, nếu trình duyệt chặn `IndexedDB`, hệ thống tự fallback sang `localStorage`.

---

## 📊 Tỉ lệ ngôn ngữ

| Ngôn ngữ | Tỉ lệ |
| :--- | :---: |
| 🟨 **JavaScript** | `97.3%` |
| 🟦 **CSS** | `2.1%` |
| 🟧 **HTML** | `0.6%` |

---

## 👤 Tác giả

<div align="center">

[![GitHub](https://img.shields.io/badge/GitHub-Leuyvu123456-181717?style=for-the-badge&logo=github)](https://github.com/Leuyvu123456)

<sub>⭐ Nếu thấy dự án hữu ích cho kỳ thi vào 10, đừng quên cho repo một ngôi sao nhé!</sub>

</div>

<!-- Footer Banner động -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:a855f7,50:6366f1,100:06b6d4&height=120&section=footer" width="100%"/>
