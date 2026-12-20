/* user-guide.js - Interactive User Guide, Keyboard Shortcuts & FAQ */
window.App = window.App || {};

window.App.UserGuide = (function () {
  function render() {
    window.App.UI.setTopbarTitle('Hướng dẫn sử dụng – LOCAL AI LEARNING');
    window.App.UI.updateRightPanel(null);

    var html = '<div class="guide-hero">' +
      '<h1 class="page-heading" style="margin-bottom:6px;">Hướng dẫn sử dụng LOCAL AI LEARNING</h1>' +
      '<div class="text-sm text-secondary">Mọi dữ liệu học tập, tiến độ, đề thi, flashcard và tài liệu RAG đều được lưu <strong>cục bộ trên trình duyệt</strong> (IndexedDB / localStorage).</div>' +
    '</div>';

    // Quick Start 3 steps
    html += '<div class="card mb-4">' +
      '<div class="card-header"><div><div class="card-title">🚀 Bắt đầu nhanh trong 3 bước</div></div></div>' +
      '<div class="guide-step">' +
        '<span class="guide-step-num">1</span>' +
        '<div><strong>Cấu hình Gemini API Key & ngày thi</strong>' +
        '<div class="text-sm text-secondary">Vào <strong>Cài đặt &amp; Backup</strong> → dán API Key từ Google AI Studio → chọn mô hình chính và bấm <em>+ Thêm dự phòng</em> để tự chuyển mô hình khi lỗi/quá tải. Nhập ngày thi tuyển sinh lớp 10 để bật đếm ngược trên Dashboard.</div></div>' +
      '</div>' +
      '<div class="guide-step">' +
        '<span class="guide-step-num">2</span>' +
        '<div><strong>Học kiến thức nền &amp; tải tài liệu ôn tập</strong>' +
        '<div class="text-sm text-secondary">Mở 4 môn <strong>Toán, Ngữ văn, Tiếng Anh, KHTN (lớp 6–9)</strong> để đọc 392 chuyên đề có sẵn. Nếu có đề thi các năm dạng <code>.txt</code>, <code>.md</code>, <code>.pdf</code> hoặc <code>.docx</code>, tải lên <strong>Thư viện tài liệu AI</strong> để AI bám sát tài liệu khi giải đáp và sinh đề.</div></div>' +
      '</div>' +
      '<div class="guide-step">' +
        '<span class="guide-step-num">3</span>' +
        '<div><strong>Luyện đề AI, dùng khung chat nhanh &amp; ôn ngắt quãng</strong>' +
        '<div class="text-sm text-secondary">Tạo đề mô phỏng tại <strong>Luyện đề AI</strong> (có xáo đáp án &amp; kiểm định 2 bước). Khi cần hỏi nhanh bài đang xem, nhấn nút <strong>💬 Hỏi đáp với AI</strong> ở góc phải dưới để mở khung chat ngay tại chỗ.</div></div>' +
      '</div>' +
    '</div>';

    // Feature Map
    html += '<div class="grid grid-2 mb-4">' +
      '<div class="card">' +
        '<div class="card-header"><div class="card-title">🗺 Bản đồ tính năng chính</div></div>' +
        '<ul style="display:flex;flex-direction:column;gap:8px;font-size:0.86rem;color:var(--text-secondary);padding-left:16px;">' +
          '<li><strong>Dashboard:</strong> 6 KPI thực tế, tiến độ theo môn/khối lớp, bản đồ kiến thức (Knowledge Mastery Map) và gợi ý chuyên đề yếu.</li>' +
          '<li><strong>4 môn (6–9):</strong> 392 chuyên đề GDPT 2018, công thức KaTeX, đánh dấu đã học/cần ôn lại/yếu và ghi chú riêng.</li>' +
          '<li><strong>Flashcard:</strong> Có sẵn 61 thẻ mẫu (45 từ vựng Tiếng Anh + 16 kiến thức cốt lõi), hỗ trợ AI sinh thêm thẻ.</li>' +
          '<li><strong>Luyện đề AI:</strong> Ma trận 20/30/30/20, chống trùng 4 lớp, chọn tỉnh/thành &amp; năm tham chiếu, bám sát tài liệu RAG.</li>' +
          '<li><strong>Đấu trường tốc độ:</strong> Luyện trắc nghiệm nhanh offline từ ngân hàng nội bộ.</li>' +
          '<li><strong>Sổ tay lỗi sai:</strong> Tự ghi nhận câu sai để ôn lại và tránh lặp lỗi.</li>' +
          '<li><strong>Thư viện tài liệu AI:</strong> File Manager + chunking trích xuất đoạn liên quan theo trang.</li>' +
          '<li><strong>Hỏi đáp nhanh (nút góc phải):</strong> Chat nổi trên mọi trang, có nút chuyển sang AI Tutor 3 cột &amp; Chấm tự luận Rubric 10đ.</li>' +
        '</ul>' +
      '</div>' +
      '<div class="card">' +
        '<div class="card-header"><div class="card-title">⌨️ Phím tắt hữu ích</div></div>' +
        '<table class="data-table"><thead><tr><th>Phím tắt</th><th>Tác dụng</th></tr></thead><tbody>' +
          '<tr><td><span class="guide-kbd">Ctrl</span> + <span class="guide-kbd">K</span></td><td>Mở tìm kiếm toàn hệ thống (có/không dấu)</td></tr>' +
          '<tr><td><span class="guide-kbd">A</span>–<span class="guide-kbd">D</span> hoặc <span class="guide-kbd">1</span>–<span class="guide-kbd">4</span></td><td>Chọn nhanh đáp án trong phòng thi</td></tr>' +
          '<tr><td><span class="guide-kbd">←</span> / <span class="guide-kbd">→</span></td><td>Chuyển câu trước / câu tiếp theo</td></tr>' +
          '<tr><td><span class="guide-kbd">F</span></td><td>Gắn cờ đánh dấu câu khó</td></tr>' +
          '<tr><td><span class="guide-kbd">Esc</span></td><td>Đóng hộp tìm kiếm hoặc khung chat nổi</td></tr>' +
        '</tbody></table>' +
      '</div>' +
    '</div>';

    // Backup & GitHub Pages + FAQ
    html += '<div class="grid grid-2 mb-4">' +
      '<div class="card">' +
        '<div class="card-header"><div class="card-title">💾 Sao lưu &amp; cập nhật bản mới</div></div>' +
        '<div class="text-sm text-secondary" style="display:flex;flex-direction:column;gap:8px;">' +
          '<p>1. Vào <strong>Cài đặt &amp; Backup</strong> → xuất file <code>.json</code> trước khi đổi máy hoặc xóa cache trình duyệt (mặc định không xuất kèm API Key để an toàn).</p>' +
          '<p>2. Khi tải bản ZIP mới lên GitHub Pages, nhớ giải nén đè đúng vào thư mục gốc của repo <code>on-thi-lop-10</code> và đảm bảo file <strong><code>.nojekyll</code></strong> vẫn giữ dấu chấm ở đầu.</p>' +
          '<p>3. Nhờ mã phiên bản <code>?v=2.1</code> trên CSS/JS, trình duyệt sẽ tự nạp code mới mà không bị kẹt giao diện cũ.</p>' +
        '</div>' +
      '</div>' +
      '<div class="card">' +
        '<div class="card-header"><div class="card-title">❓ Câu hỏi thường gặp (FAQ)</div></div>' +
        '<div class="text-sm text-secondary" style="display:flex;flex-direction:column;gap:8px;">' +
          '<p><strong>Vì sao ảnh/PDF scan không tự đọc chữ?</strong> Website chạy tĩnh trên trình duyệt nên không chạy OCR tự động. Hãy dán phần văn bản tóm tắt vào ô chi tiết trong Thư viện tài liệu AI để dùng RAG.</p>' +
          '<p><strong>API Key trên GitHub Pages có an toàn không?</strong> Trình duyệt lưu key cục bộ để gọi Gemini API trực tiếp; bạn nên dùng key cá nhân có giới hạn hạn mức trên Google AI Studio.</p>' +
          '<p><strong>Đề thi AI tạo có phải đề chính thức của Sở GD&amp;ĐT không?</strong> Không — đó là đề luyện tập mô phỏng theo chương trình GDPT 2018.</p>' +
        '</div>' +
      '</div>' +
    '</div>';

    // Quick Navigation Buttons
    html += '<div class="flex flex-wrap gap-2">' +
      '<button class="btn btn-primary btn-sm" id="guideGoSettings">⚙️ Đi tới Cài đặt</button>' +
      '<button class="btn btn-secondary btn-sm" id="guideGoLibrary">📁 Mở Thư viện tài liệu AI</button>' +
      '<button class="btn btn-secondary btn-sm" id="guideOpenChat">💬 Thử khung Hỏi đáp với AI</button>' +
    '</div>';

    window.App.UI.renderMain(html);

    document.getElementById('guideGoSettings').addEventListener('click', function () { window.App.Router.navigate('#settings'); });
    document.getElementById('guideGoLibrary').addEventListener('click', function () { window.App.Router.navigate('#library'); });
    document.getElementById('guideOpenChat').addEventListener('click', function () {
      if (window.App.FloatingChat) window.App.FloatingChat.open();
    });
  }

  return { render: render };
})();
