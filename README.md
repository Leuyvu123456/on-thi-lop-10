# LOCAL AI LEARNING SYSTEM – Luyện thi tuyển sinh lớp 10 (v1.0)

Ứng dụng web tĩnh chạy hoàn toàn cục bộ trên máy tính cá nhân (**HTML5 + CSS3 + Vanilla JS ES5/ES6**, **không** backend, **không** Node.js, **không** build tool, **không** ES Modules).

## 1. Cách chạy ứng dụng
- **Cách 1 (Mở trực tiếp):** Giải nén thư mục `LOCAL-AI-LEARNING/`, sau đó nhấp đúp vào `index.html` để mở bằng trình duyệt (`file://`).
- **Cách 2 (VS Code Live Server):** Mở thư mục trong VS Code và chạy **Live Server** (`http://127.0.0.1:...`).
- *Lưu ý:* Trình duyệt tách biệt dữ liệu `IndexedDB`/`localStorage` giữa giao thức `file://` và Live Server. Hãy dùng chức năng **Export Backup (JSON)** khi chuyển đổi môi trường.

## 2. Cấu hình Gemini API Key
1. Vào mục **Cài đặt** trên thanh bên trái.
2. Nhập Gemini API Key của bạn (tạo tại Google AI Studio).
3. Bấm **Tải danh sách model từ API** hoặc nhập tên model thủ công.
4. Bấm **Kiểm tra kết nối** để xác nhận.
5. **Lưu ý bảo mật:** API Key lưu trong `localStorage` chỉ phù hợp sử dụng cá nhân trên thiết bị đáng tin cậy. Không có cách bảo mật API Key tuyệt đối khi gọi trực tiếp từ frontend. Hệ thống không hardcode Key, không log Key ra Console, không đưa Key vào prompt và không xuất Key vào file backup JSON.

## 3. Sao lưu & Khôi phục dữ liệu
- **Export Backup:** Vào **Cài đặt → Quản lý dữ liệu → Export Backup (JSON)**. File sao lưu chứa tiến độ học, bộ đề đã tạo, kết quả, flashcard, sổ tay lỗi sai, ghi chú và lịch sử trò chuyện (mặc định không chứa API Key).
- **Import Backup:** Chọn file `.json` đã sao lưu, hệ thống kiểm tra định dạng/phiên bản/số lượng bản ghi rồi cho phép **Hợp nhất (Merge)** hoặc **Thay thế toàn bộ**.
- **Xóa dữ liệu:** Yêu cầu xác nhận 2 bước (nhập chữ `XOA`) để tránh bấm nhầm.

## 4. Các chức năng đã hoàn thiện
- **Kho kiến thức đầy đủ 392 chuyên đề (GDPT 2018, lớp 6–9):** Toán (112), Ngữ văn (85), Tiếng Anh (52, gồm 12 chủ điểm từ vựng THCS), KHTN (143: Vật lí, Hóa học, Sinh học).
- **Giao diện 3 vùng:** Sidebar thu gọn + Cây kiến thức, Main Content lazy-rendered, Right Panel ẩn/hiện (tiến độ, flashcard đến hạn, ghi chú nhanh, kiến thức liên quan). Dark/Light Mode lưu bền vững.
- **Global Search (`Ctrl + K`):** Tìm kiếm tiếng Việt có dấu và không dấu 100% offline.
- **Dashboard thực tế:** Không dùng số liệu giả; đếm ngược ngày thi tùy chỉnh, 4 thẻ môn, biểu đồ SVG từ dữ liệu thực, bản đồ kiến thức tương tác (Mastery Map).
- **Khu vực học lý thuyết chuẩn sư phạm:** 14 mục cấu trúc thống nhất, chỉnh cỡ chữ, 9 nút chức năng, câu hỏi tự kiểm tra nhanh, KaTeX + fallback offline.
- **Gemini AI Engine:** Sinh đề 2 giai đoạn (Giai đoạn A tạo đề + đáp án chuẩn + lời giải + rubric; Giai đoạn B kiểm định độc lập), kiểm tra JSON 4 lớp (không `eval()`), không lộ đáp án khi làm bài, chấm deterministic bằng JavaScript.
- **Đấu trường tốc độ (Offline):** Luyện nhanh tính điểm chuỗi trực tiếp từ kho câu hỏi tự kiểm tra.
- **Flashcard & Spaced Repetition**, **Sổ tay lỗi sai thông minh**, **Thống kê & Lộ trình cá nhân**, **Trợ lý Ngữ văn AI (chấm bài theo rubric + tải file .txt)**, **Trợ lý Tiếng Anh AI (sửa câu 6 bước)**.

## 5. Giới hạn hiện tại
- Chưa tích hợp đọc file PDF/DOCX trực tiếp phía trình duyệt (hiện hỗ trợ nhập văn bản trực tiếp và tải file `.txt` cho chấm bài Ngữ văn).
- Các chuyên đề nền tảng đã có đầy đủ cấu trúc 14 mục chuẩn; người dùng có thể bấm **AI giải thích sâu** hoặc **AI chỉ ra bẫy thi** để mở rộng ví dụ chuyên sâu cho từng bài học.
- Việc lưu trữ dữ liệu trên `file://` phụ thuộc vào chính sách trình duyệt; nếu trình duyệt chặn IndexedDB, ứng dụng tự chuyển sang chế độ fallback `localStorage`.

## 6. Đưa ứng dụng lên GitHub Pages (Miễn phí)
Dự án đã có sẵn file `.nojekyll`, logo SVG (`./assets/icons/logo.svg`) và dùng 100% đường dẫn tương đối (`./...`), nên chạy ngay trên GitHub Pages:
1. Tạo một repository mới trên GitHub (ví dụ `on-thi-lop-10`), chọn **Public** (hoặc Private nếu dùng gói Pro).
2. Tải toàn bộ **nội dung bên trong** thư mục `LOCAL-AI-LEARNING/` lên nhánh `main` (đảm bảo `index.html` và `.nojekyll` nằm ngay ở thư mục gốc của repo).
3. Vào **Settings → Pages → Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)` → nhấn **Save**.
4. Sau khoảng 1 phút, trang web sẽ hoạt động tại `https://<ten-github>.github.io/<ten-repo>/`.
