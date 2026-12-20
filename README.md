# on-thi-lop-10

Ứng dụng web tĩnh ôn thi tuyển sinh lớp 10 TPHCM (GDPT 2018). HTML, CSS, Vanilla JS — không backend, không bundler, không ES Modules.

Demo: https://leuyvu123456.github.io/on-thi-lop-10/

## Tổng quan

Kho kiến thức và dữ liệu lưu cục bộ (IndexedDB, tự fallback sang `localStorage`). Tính năng AI gọi trực tiếp Gemini API bằng key cá nhân.

- 392 chuyên đề lớp 6–9: Toán (112), KHTN (143), Ngữ văn (85), Tiếng Anh (52 + 12 chủ điểm từ vựng).
- Tìm kiếm offline (`Ctrl + K`), hỗ trợ tiếng Việt có dấu và không dấu.
- Lý thuyết 14 mục/bài, KaTeX (có fallback offline), chỉnh cỡ chữ, câu hỏi tự kiểm tra.
- Gemini 2 bước: sinh đề/rubric rồi kiểm định độc lập; validate JSON 4 lớp (không `eval`), chấm điểm bằng JS.
- Trợ lý môn: chấm Ngữ văn theo rubric (xuất `.txt`), sửa câu Tiếng Anh 6 bước, floating chat hướng dẫn tương tác.
- Ôn tập: Flashcard SRS, Đấu trường tốc độ offline, Sổ tay lỗi sai, Dashboard SVG + Mastery Map.
- Giao diện 3 vùng (sidebar thu gọn, main lazy-render, right panel), Dark/Light Mode.

## Chạy cục bộ

- Mở trực tiếp `index.html` (`file://`), hoặc chạy qua VS Code Live Server (`http://127.0.0.1:...`).
- Lưu ý: `IndexedDB`/`localStorage` tách theo origin, đổi môi trường thì export JSON trước.

## Cấu hình Gemini API Key

Vào **Cài đặt** -> dán key (Google AI Studio) -> tải/nhập model -> **Kiểm tra kết nối**.

Key lưu ở `localStorage` để gọi trực tiếp từ trình duyệt; không hardcode, không log console, không đưa vào prompt hay file backup.

## Sao lưu & Khôi phục

- Export: `Cài đặt -> Quản lý dữ liệu -> Export Backup (JSON)` (mặc định không kèm API key).
- Import: kiểm tra định dạng/phiên bản/số bản ghi, chọn Merge hoặc Replace.
- Reset: xác nhận bằng cách gõ `XOA`.

## Giới hạn hiện tại

- Chưa đọc trực tiếp PDF/DOCX (Ngữ văn nhận text dán hoặc `.txt`).
- Ví dụ mở rộng/bẫy thi sinh thêm theo yêu cầu qua AI.
- Hành vi lưu trữ trên `file://` phụ thuộc trình duyệt.

## Self-host GitHub Pages

Repo có `.nojekyll` và đường dẫn tương đối (`./...`): push lên `main` -> **Settings -> Pages** -> **Deploy from a branch** (`main` / `/ (root)`).
