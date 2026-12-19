/* pomodoro.js - Lightweight Focus Timer (25/5) & Real Study Streak Badge */
window.App = window.App || {};

window.App.Pomodoro = (function () {
  var timer = null;
  var secsLeft = 25 * 60;
  var running = false;
  var mode = 'focus'; // focus | break

  function updateBtn() {
    var btn = document.getElementById('pomodoroBtn');
    if (!btn) return;
    var mm = String(Math.floor(secsLeft / 60)).padStart(2, '0');
    var ss = String(secsLeft % 60).padStart(2, '0');
    btn.textContent = (mode === 'focus' ? '🍅 ' : '☕ ') + mm + ':' + ss;
    btn.title = running ? 'Đang chạy — nhấn để tạm dừng (nhấn đúp để đặt lại)' : 'Pomodoro 25p học / 5p nghỉ — nhấn để bắt đầu';
    btn.classList.toggle('btn-warning', running && mode === 'focus');
    btn.classList.toggle('btn-success', running && mode === 'break');
  }

  function tick() {
    secsLeft--;
    if (secsLeft <= 0) {
      running = false;
      clearInterval(timer);
      timer = null;
      if (mode === 'focus') {
        mode = 'break';
        secsLeft = 5 * 60;
        if (window.App.Storage.recordDailyActivity) window.App.Storage.recordDailyActivity();
        updateStreakBadge();
        window.App.UI.toast('🎉 Hết 25 phút tập trung! Nghỉ giải lao 5 phút nhé.', 'success');
      } else {
        mode = 'focus';
        secsLeft = 25 * 60;
        window.App.UI.toast('Hết giờ nghỉ — sẵn sàng cho phiên học tiếp theo!', 'info');
      }
    }
    updateBtn();
  }

  function toggle() {
    if (running) {
      running = false;
      clearInterval(timer);
      timer = null;
    } else {
      running = true;
      timer = setInterval(tick, 1000);
    }
    updateBtn();
  }

  function reset() {
    running = false;
    if (timer) { clearInterval(timer); timer = null; }
    mode = 'focus';
    secsLeft = 25 * 60;
    updateBtn();
  }

  function updateStreakBadge() {
    var el = document.getElementById('streakBadge');
    if (!el || !window.App.Storage.getStreakDays) return;
    var days = window.App.Storage.getStreakDays();
    el.textContent = '🔥 ' + days + ' ngày';
    el.title = days > 0 ? 'Chuỗi ngày học liên tục thực tế' : 'Hoàn thành 1 bài học, flashcard hoặc đề thi để bắt đầu chuỗi!';
  }

  function init() {
    var btn = document.getElementById('pomodoroBtn');
    if (btn) {
      btn.addEventListener('click', toggle);
      btn.addEventListener('dblclick', function (e) {
        e.preventDefault();
        reset();
        window.App.UI.toast('Đã đặt lại Pomodoro 25:00.', 'info');
      });
    }
    updateBtn();
    updateStreakBadge();
  }

  return {
    init: init,
    toggle: toggle,
    reset: reset,
    updateStreakBadge: updateStreakBadge
  };
})();
