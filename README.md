# Ôn Thi 10 — GDPT 2018

Ứng dụng ôn thi tuyển sinh vào lớp 10 (Toán, Ngữ văn, Tiếng Anh, Khoa học tự nhiên) bám sát chương trình GDPT 2018, hỗ trợ KaTeX, Flashcard, luyện đề và Gia sư AI.

## Chạy cục bộ

```bash
npm install
npm run dev
```

## Build & kiểm tra

```bash
npx tsc --noEmit
npm run build
```

## Cấu hình AI (BYOK)

Ứng dụng chạy hoàn toàn ở phía trình duyệt theo mô hình **BYOK** (không dùng proxy, relay hay Firebase). Người dùng mở tab **Tiến độ & Cài đặt** (hoặc xem tab **Hướng dẫn**) để dán Gemini API Key cá nhân, khóa được lưu cục bộ trong `localStorage`.
