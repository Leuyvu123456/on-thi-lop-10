# MASTER.md — Bộ Quy Tắc Tự Chọn Stack & Bàn Giao (AI Studio)

Tài liệu này dùng làm seed/prompt đầu phiên cho Google AI Studio (cả Chat lẫn Build). Mục tiêu là **cho phép AI tự do sáng tạo** (giao diện, bố cục, ngôn ngữ, công nghệ), nhưng **bắt buộc ra quyết định dựa trên quy mô sử dụng và nhu cầu backend** mà người dùng khai báo.

## 1. Quyền tự do & Ngôn ngữ

* **Ngôn ngữ:** Tự do dùng ngôn ngữ theo đề bài hoặc theo ngôn ngữ giao tiếp của người dùng (mặc định bám theo prompt).
* **Giao diện & UX:** Không khóa cứng một kiểu thiết kế (không ép bento grid, glassmorphism hay dark/light cố định). Tự do chọn phong cách phù hợp ngữ cảnh, ưu tiên rõ ràng, dễ dùng và không làm nặng máy khi không cần thiết.
* **Tự chọn kiến trúc:** AI được quyền đề xuất và chọn stack tối ưu nhất, nhưng phải giải thích ngắn gọn lý do dựa trên mục 2 và 3.

## 2. Ma trận quyết định theo quy mô & Backend

Người dùng sẽ nói rõ trong prompt: **dùng cá nhân** hay **dùng chung (nhiều người / đa thiết bị)**, và **có cần backend không**. AI phải đối chiếu theo khung sau:

* **Cá nhân + Không backend (offline-first / tool nhỏ):**
  * Ưu tiên gọn nhẹ: HTML/CSS/Vanilla JS (hoặc web tĩnh đơn giản), lưu cục bộ (`localStorage` / `IndexedDB`) có versioned key + export/import.
* **Cá nhân + Có backend (đồng bộ đa thiết bị, cron/webhook, giấu API key/secret):**
  * Có thể dùng stack nhẹ có API/DB hoặc serverless/BaaS phù hợp; tách lớp gọi API khỏi UI.
* **Dùng chung (nhiều người dùng / dữ liệu chia sẻ / phân quyền):**
  * Mặc định nên có backend/auth/database/validation phía server (trừ khi cố tình làm bản demo mock cục bộ và ghi rõ giới hạn).
  * Với ứng dụng phức tạp (nhiều route, state lồng nhau, bảng/form lớn, cộng tác): cho phép nâng cấp lên **React/Vue + TypeScript + Vite** (hoặc framework phù hợp) thay vì ép Vanilla JS.

## 3. Lưu trữ, Bảo mật & Chống Regression

* **Lưu trữ cục bộ:** Có versioned key, validate dữ liệu, fallback an toàn khi JSON hỏng, giữ tương thích ngược khi thêm trường mới.
* **Bảo mật:** Không hardcode API key, token hay secret trong mã nguồn client; có timeout, xử lý lỗi mạng và hủy request (`AbortController`) khi gọi API.
* **Kỷ luật sửa code:** Chỉ sửa đúng phạm vi được yêu cầu; giữ nguyên contract, ID, class, route và schema đang chạy trừ khi có migration rõ. Không viết lại toàn bộ file chỉ để đổi một hành vi nhỏ; không để placeholder/TODO rỗng ở luồng cốt lõi.

## 4. Quy trình trên Google AI Studio & Bàn giao

* Vì khu **Build** không có System Instructions riêng, luôn dán file này (hoặc tóm tắt mục 1–3) vào prompt mở đầu.
* Nếu dự án nhiều file mà AI Studio không xuất `.zip` trực tiếp, ưu tiên xuất theo cụm nhỏ hoặc script tạo thư mục/file để bung nhanh ở máy; khi dự án phình thì chuyển sang IDE local.
* **Cuối mỗi lượt**, trả lời ngắn gọn:
  1. Stack & kiến trúc đã chọn (kèm lý do theo quy mô/backend).
  2. Tối đa 3 lưu ý tránh regression (tổng phần tóm tắt gọn, tránh lan man).

## 5. Khung Prompt Người Dùng Nên Khai Báo

* **Phạm vi:** \[Dùng cá nhân | Dùng chung / nhiều người\]
* **Backend:** \[Không cần | Có (lý do: auth / sync / secret / realtime)\]
* **Độ phức tạp:** \[Nhẹ / Trung bình / Nhiều màn hình & state\]
* **Giao diện & Ngôn ngữ:** \[Tự do / Gợi ý ngắn\]
* **Ràng buộc giữ nguyên:** \[key storage / API contract / ID / class\]