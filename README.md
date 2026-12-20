<div align="center">

# 🚀 LOCAL AI LEARNING SYSTEM — v2.0

**Hệ thống luyện thi tuyển sinh lớp 10 cục bộ thông minh tích hợp Gemini AI**

*HTML5 • CSS3 • Vanilla JS ES5/ES6 — Không backend • Không Node.js • Không build tool • Không ES Modules*

![Version](https://img.shields.io/badge/version-v2.0-7c3aed?style=for-the-badge)
![Status](https://img.shields.io/badge/status-active-10b981?style=for-the-badge)
![Offline First](https://img.shields.io/badge/offline--first-IndexedDB%20%2B%20localStorage-0ea5e9?style=for-the-badge)
![AI Engine](https://img.shields.io/badge/AI-Gemini%20API-f59e0b?style=for-the-badge)
![License](https://img.shields.io/badge/deploy-GitHub%20Pages-ec4899?style=for-the-badge)

</div>

> ✨ **Điểm bùng nổ ở v2.0:** Giao diện **Dashboard thực tế** lột xác, chuẩn **Accessibility (ARIA + bàn phím)**, chuyển **Dark/Light Mode** mượt mà, đồng bộ phiên bản `v2.0` và nâng cấp luồng chấm/sửa bài bằng **Gemini AI**.

---

## 🧭 Mục lục nhanh

- [✨ Có gì mới ở v2.0?](#-có-gì-mới-ở-v20)
- [⚡ Khởi chạy trong 30 giây](#-khởi-chạy-trong-30-giây)
- [🔑 Kết nối Gemini API Key](#-kết- nối-gemini-api-key)
- [💾 Sao lưu, khôi phục & dọn dẹp dữ liệu](#-sao-lưu-khôi-phục--dọn-dẹp-dữ-liệu)
- [🧩 Kho tính năng v2.0](#-kho-tính-năng-v20)
- [⚠️ Giới hạn & cơ chế fallback](#️-giới-hạn--cơ-chế-fallback)
- [🌐 Deploy miễn phí lên GitHub Pages](#-deploy-miễn-phí-lên-github-pages)

---

## ✨ Có gì mới ở v2.0?

| Hạng mục | Nâng cấp nổi bật |
| :--- | :--- |
| 🎨 **Dashboard & A11y** | Stylesheet mới (`css/`), tăng độ tương phản, điều hướng bàn phím, ARIA cho screen reader, tối ưu màn hình nhỏ |
| ⚡ **Hiệu năng & Theme** | Tối ưu `lazy-rendered`, chuyển **Dark/Light Mode** đồng bộ toàn bộ khu vực |
| 🏷️ **Đồng bộ v2.0** | Thống nhất phiên bản `v2.0` giữa `README.md`, `index.html` và các module JS |
| 🤖 **AI & Tự luyện** | Tinh chỉnh rubric chấm Ngữ văn, sửa câu Tiếng Anh 6 bước, parse JSON Gemini ổn định hơn |

---

## ⚡ Khởi chạy trong 30 giây

| Cách chạy | Thao tác | Phù hợp khi |
| :--- | :--- | :--- |
| **1. Mở trực tiếp** | Giải nén `LOCAL-AI-LEARNING/` → nhấp đúp `index.html` (`file://`) | Dùng nhanh cá nhân |
| **2. Live Server** | Mở bằng VS Code Live Server (`http://127.0.0.1:...`) | Dev & test giao diện |
| **3. GitHub Pages** | Mở link Pages đã xuất bản (xem mục 7) | Học mọi lúc, mọi nơi |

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

- 📦 **Export Backup:** *Cài đặt → Quản lý dữ liệu → Export Backup (JSON)* — lưu tiến độ, đề thi, điểm số, flashcard, sổ tay lỗi sai, ghi chú và lịch sử chat (mặc định **không** kèm API Key).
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

## ⚠️ Giới hạn & cơ chế fallback

- 📄 Chưa đọc trực tiếp file PDF/DOCX trên trình duyệt (hỗ trợ dán văn bản và tải `.txt` cho Ngữ văn).
- 🧩 Các bài nền tảng đã đủ 14 mục; cần ví dụ nâng cao có thể bấm **AI giải thích sâu** hoặc **AI chỉ ra bẫy thi**.
- 🗄️ Trên `file://`, nếu trình duyệt chặn `IndexedDB`, hệ thống tự fallback sang `localStorage`.
