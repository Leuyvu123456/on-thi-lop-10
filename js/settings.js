/* settings.js - Settings, Visual Model & Fallback Picker, and Data Management */
window.App = window.App || {};

window.App.Settings = (function () {
  var cachedModels = [];

  function renderFallbackList(list) {
    var box = document.getElementById('fallbackListBox');
    if (!box) return;
    var Utils = window.App.Utils;
    if (!list.length) {
      box.innerHTML = '<div class="text-xs text-muted mt-2">Chưa có mô hình dự phòng nào. Chọn model ở danh sách phía trên rồi bấm <strong>+ Thêm dự phòng</strong>.</div>';
      return;
    }
    box.innerHTML = list.map(function (m, idx) {
      return '<div class="flex items-center justify-between gap-2 mt-2" style="padding:7px 10px;background:var(--bg-input);border:1px solid var(--border-color);border-radius:var(--radius-sm);">' +
        '<div class="flex items-center gap-2">' +
          '<span class="badge badge-muted">#' + (idx + 1) + '</span>' +
          '<span class="font-mono text-sm">' + Utils.escapeHtml(m) + '</span>' +
        '</div>' +
        '<div class="flex gap-1">' +
          '<button class="btn btn-sm btn-ghost" data-fb-up="' + idx + '" ' + (idx === 0 ? 'disabled' : '') + ' title="Ưu tiên cao hơn">↑</button>' +
          '<button class="btn btn-sm btn-ghost" data-fb-down="' + idx + '" ' + (idx === list.length - 1 ? 'disabled' : '') + ' title="Ưu tiên thấp hơn">↓</button>' +
          '<button class="btn btn-sm btn-ghost" data-fb-del="' + idx + '" style="color:var(--color-error);" title="Xóa">✕</button>' +
        '</div>' +
      '</div>';
    }).join('');

    box.querySelectorAll('[data-fb-up]').forEach(function (b) {
      b.addEventListener('click', function () {
        var i = Number(this.getAttribute('data-fb-up'));
        var arr = window.App.Storage.getFallbackModels();
        if (i > 0) { var t = arr[i - 1]; arr[i - 1] = arr[i]; arr[i] = t; window.App.Storage.setFallbackModels(arr); renderFallbackList(arr); }
      });
    });
    box.querySelectorAll('[data-fb-down]').forEach(function (b) {
      b.addEventListener('click', function () {
        var i = Number(this.getAttribute('data-fb-down'));
        var arr = window.App.Storage.getFallbackModels();
        if (i < arr.length - 1) { var t = arr[i + 1]; arr[i + 1] = arr[i]; arr[i] = t; window.App.Storage.setFallbackModels(arr); renderFallbackList(arr); }
      });
    });
    box.querySelectorAll('[data-fb-del]').forEach(function (b) {
      b.addEventListener('click', function () {
        var i = Number(this.getAttribute('data-fb-del'));
        var arr = window.App.Storage.getFallbackModels();
        arr.splice(i, 1);
        window.App.Storage.setFallbackModels(arr);
        renderFallbackList(arr);
      });
    });
  }

  function populateModelSelects(models) {
    cachedModels = models || [];
    var primarySel = document.getElementById('stModelSelect');
    var fbSel = document.getElementById('stFbAddSelect');
    var Utils = window.App.Utils;
    var opts = models.map(function (m) {
      return '<option value="' + Utils.escapeHtml(m.name) + '">' + Utils.escapeHtml(m.name) + (m.displayName ? ' — ' + Utils.escapeHtml(m.displayName) : '') + '</option>';
    }).join('');
    if (primarySel) {
      primarySel.style.display = 'block';
      primarySel.innerHTML = opts;
      var cur = window.App.Storage.getSelectedModel();
      if (cur) primarySel.value = cur;
    }
    if (fbSel) {
      fbSel.innerHTML = '<option value="">-- Chọn model để thêm vào dự phòng --</option>' + opts;
    }
  }

  function render() {
    window.App.UI.setTopbarTitle('Cài đặt & Quản lý dữ liệu');
    window.App.UI.updateRightPanel(null);
    var Utils = window.App.Utils;
    var settings = window.App.Storage.getSettings();
    var apiKey = window.App.Storage.getApiKey();
    var model = window.App.Storage.getSelectedModel();
    var examDate = window.App.Storage.getExamDate();
    var theme = window.App.Storage.getTheme();

    var html = '<div class="card mb-4">' +
      '<div class="card-header"><div class="card-title">1. Thông tin học tập & Giao diện</div></div>' +
      '<div class="grid grid-3">' +
        '<div class="form-group"><label class="form-label">Tên của bạn</label><input class="form-input" id="stName" value="' + Utils.escapeHtml(settings.studentName) + '"></div>' +
        '<div class="form-group"><label class="form-label">Ngày thi tuyển sinh lớp 10</label><input type="date" class="form-input" id="stExamDate" value="' + Utils.escapeHtml(examDate) + '"></div>' +
        '<div class="form-group"><label class="form-label">Giao diện</label><select class="form-select" id="stTheme"><option value="dark" ' + (theme === 'dark' ? 'selected' : '') + '>Dark Mode</option><option value="light" ' + (theme === 'light' ? 'selected' : '') + '>Light Mode</option></select></div>' +
      '</div>' +
      '<div class="grid grid-2">' +
        '<div class="form-group"><label class="form-label">Thời gian học mỗi ngày (phút)</label><input type="number" class="form-input" id="stDailyMin" value="' + settings.dailyMinutes + '" min="15" max="480"></div>' +
        '<div class="form-group"><label class="form-label">Mục tiêu điểm trung bình (/10)</label><input type="number" step="0.25" class="form-input" id="stTargetScore" value="' + settings.targetScore + '" min="1" max="10"></div>' +
      '</div>' +
      '<button class="btn btn-primary btn-sm" id="saveGeneralSettingsBtn">Lưu cài đặt cá nhân</button>' +
    '</div>' +

    '<div class="card mb-4">' +
      '<div class="card-header"><div class="card-title">2. Cấu hình Gemini API & Chuỗi mô hình Fallback</div></div>' +
      '<div class="alert alert-warning mb-3"><div><strong>Lưu ý bảo mật:</strong> API Key lưu trong <code>localStorage</code> chỉ phù hợp sử dụng cá nhân trên thiết bị đáng tin cậy. Ứng dụng không gửi Key vào prompt và không ghi Key ra Console.</div></div>' +
      '<div class="form-group"><label class="form-label">Gemini API Key</label>' +
        '<div class="flex gap-2">' +
          '<input type="password" class="form-input font-mono" id="stApiKey" value="' + Utils.escapeHtml(apiKey) + '" placeholder="AIza...">' +
          '<button class="btn btn-secondary btn-sm" id="toggleKeyVisBtn">Hiện</button>' +
          '<button class="btn btn-danger btn-sm" id="clearKeyBtn">Xóa Key</button>' +
        '</div>' +
        '<label class="text-xs text-secondary mt-2" style="display:inline-flex;align-items:center;gap:6px;"><input type="checkbox" id="stRememberKey" ' + (settings.rememberApiKey ? 'checked' : '') + '> Lưu Key trong localStorage trên máy này</label>' +
      '</div>' +
      '<div class="form-group"><label class="form-label">Mô hình chính (ưu tiên tốc độ)</label>' +
        '<div class="flex gap-2 flex-wrap">' +
          '<input class="form-input font-mono" style="flex:1;min-width:220px;" id="stModelInput" value="' + Utils.escapeHtml(model) + '" placeholder="Bấm Tải danh sách model hoặc nhập tên...">' +
          '<button class="btn btn-secondary btn-sm" id="loadModelsBtn">Tải danh sách model từ API</button>' +
          '<button class="btn btn-primary btn-sm" id="testConnBtn">Kiểm tra kết nối</button>' +
        '</div>' +
        '<select class="form-select mt-2" id="stModelSelect" style="display:none;"></select>' +
      '</div>' +
      '<div class="form-group" style="border-top:1px solid var(--border-color);padding-top:14px;">' +
        '<label class="form-label">Danh sách mô hình dự phòng (Fallback Chain — tự đổi khi 429/timeout/lỗi)</label>' +
        '<div class="flex gap-2 flex-wrap">' +
          '<select class="form-select" id="stFbAddSelect" style="flex:1;min-width:220px;"><option value="">-- Tải danh sách model từ API trước --</option></select>' +
          '<button class="btn btn-primary btn-sm" id="addFallbackBtn">+ Thêm dự phòng</button>' +
        '</div>' +
        '<div id="fallbackListBox"></div>' +
      '</div>' +
      '<div id="apiStatusBox" class="mt-2"></div>' +
    '</div>' +

    '<div class="card">' +
      '<div class="card-header"><div class="card-title">3. Quản lý dữ liệu (Sao lưu & Khôi phục)</div></div>' +
      '<div class="text-sm text-secondary mb-3">Đang sử dụng: <strong>' + (window.App.DB.isUsingFallback() ? 'localStorage fallback' : 'IndexedDB') + '</strong>.</div>' +
      '<div class="flex flex-wrap gap-3 items-center">' +
        '<button class="btn btn-primary btn-sm" id="exportBackupBtn">⬇ Export Backup (JSON)</button>' +
        '<label class="btn btn-secondary btn-sm" style="cursor:pointer;">⬆ Import Backup (JSON)<input type="file" accept=".json" id="importBackupInput" style="display:none;"></label>' +
        '<button class="btn btn-secondary btn-sm" id="openMathTestBtn">√x Kiểm thử công thức toán</button>' +
        '<button class="btn btn-danger btn-sm" id="wipeDataBtn">Xóa toàn bộ dữ liệu cá nhân</button>' +
      '</div>' +
      '<div id="importPreviewBox" class="mt-3"></div>' +
    '</div>';

    window.App.UI.renderMain(html);
    if (cachedModels.length) populateModelSelects(cachedModels);
    renderFallbackList(window.App.Storage.getFallbackModels());

    document.getElementById('saveGeneralSettingsBtn').addEventListener('click', function () {
      window.App.Storage.saveSettings({
        studentName: document.getElementById('stName').value.trim() || 'Học sinh',
        dailyMinutes: Number(document.getElementById('stDailyMin').value) || 60,
        targetScore: Number(document.getElementById('stTargetScore').value) || 8.5
      });
      window.App.Storage.setExamDate(document.getElementById('stExamDate').value);
      window.App.Storage.setTheme(document.getElementById('stTheme').value);
      window.App.UI.toast('Đã lưu cài đặt cá nhân!', 'success');
    });

    var keyInput = document.getElementById('stApiKey');
    var visBtn = document.getElementById('toggleKeyVisBtn');
    visBtn.addEventListener('click', function () {
      var isPwd = keyInput.type === 'password';
      keyInput.type = isPwd ? 'text' : 'password';
      visBtn.textContent = isPwd ? 'Ẩn' : 'Hiện';
    });

    document.getElementById('clearKeyBtn').addEventListener('click', function () {
      window.App.Storage.clearApiKey();
      keyInput.value = '';
      window.App.UI.toast('Đã xóa API Key.', 'info');
    });

    document.getElementById('addFallbackBtn').addEventListener('click', function () {
      var sel = document.getElementById('stFbAddSelect');
      var picked = (sel && sel.value) ? sel.value.trim() : '';
      if (!picked) { window.App.UI.toast('Hãy chọn một model từ danh sách thả xuống.', 'warning'); return; }
      var arr = window.App.Storage.getFallbackModels();
      if (arr.indexOf(picked) === -1) {
        arr.push(picked);
        window.App.Storage.setFallbackModels(arr);
        renderFallbackList(arr);
        window.App.UI.toast('Đã thêm ' + picked + ' vào danh sách dự phòng.', 'success');
      } else {
        window.App.UI.toast('Model này đã có trong danh sách dự phòng.', 'info');
      }
    });

    var statusBox = document.getElementById('apiStatusBox');
    document.getElementById('loadModelsBtn').addEventListener('click', function () {
      var k = keyInput.value.trim();
      var rem = document.getElementById('stRememberKey').checked;
      window.App.Storage.saveSettings({ rememberApiKey: rem });
      window.App.Storage.saveApiKey(k, rem);
      statusBox.innerHTML = '<div class="alert alert-info"><span class="spinner"></span><div>Đang tải danh sách model...</div></div>';
      window.App.Gemini.listModels(k).then(function (models) {
        if (!models.length) { statusBox.innerHTML = '<div class="alert alert-warning">Không tìm thấy model phù hợp.</div>'; return; }
        populateModelSelects(models);
        var mi = document.getElementById('stModelInput');
        if (!mi.value) {
          mi.value = models[0].name;
          window.App.Storage.setSelectedModel(models[0].name);
        }
        var curFb = window.App.Storage.getFallbackModels();
        if (!curFb.length && models.length > 1) {
          var autoFb = models.slice(1, 4).map(function (m) { return m.name; });
          window.App.Storage.setFallbackModels(autoFb);
          renderFallbackList(autoFb);
        }
        document.getElementById('stModelSelect').onchange = function () {
          mi.value = this.value;
          window.App.Storage.setSelectedModel(this.value);
        };
        statusBox.innerHTML = '<div class="alert alert-success">✓ Đã tải ' + models.length + ' model (xếp ưu tiên tốc độ). Bạn có thể chọn thêm model dự phòng bằng nút <strong>+ Thêm dự phòng</strong>.</div>';
      }).catch(function (err) {
        statusBox.innerHTML = '<div class="alert alert-error">' + Utils.escapeHtml(err.message) + '</div>';
      });
    });

    document.getElementById('testConnBtn').addEventListener('click', function () {
      var k = keyInput.value.trim();
      var m = document.getElementById('stModelInput').value.trim();
      var rem = document.getElementById('stRememberKey').checked;
      window.App.Storage.saveSettings({ rememberApiKey: rem });
      window.App.Storage.saveApiKey(k, rem);
      window.App.Storage.setSelectedModel(m);
      statusBox.innerHTML = '<div class="alert alert-info"><span class="spinner"></span><div>Đang kiểm tra kết nối...</div></div>';
      window.App.Gemini.testConnection(k, m).then(function (res) {
        if (res.firstModel && !m) {
          document.getElementById('stModelInput').value = res.firstModel;
          window.App.Storage.setSelectedModel(res.firstModel);
        }
        statusBox.innerHTML = '<div class="alert alert-success">✓ Kết nối Gemini API thành công!</div>';
      }).catch(function (err) {
        statusBox.innerHTML = '<div class="alert alert-error">' + Utils.escapeHtml(err.message) + '</div>';
      });
    });

    document.getElementById('exportBackupBtn').addEventListener('click', function () {
      window.App.ExportImport.exportBackup();
    });

    document.getElementById('importBackupInput').addEventListener('change', function (ev) {
      var file = ev.target.files && ev.target.files[0];
      if (!file) return;
      var box = document.getElementById('importPreviewBox');
      var reader = new FileReader();
      reader.onload = function (e) {
        try {
          var obj = JSON.parse(e.target.result);
          var check = window.App.ExportImport.validateBackupObject(obj);
          if (!check.ok) {
            box.innerHTML = '<div class="alert alert-error">' + Utils.escapeHtml(check.error) + '</div>';
            return;
          }
          box.innerHTML = '<div class="alert alert-info" style="flex-direction:column;">' +
            '<div><strong>File hợp lệ (phiên bản ' + check.version + ')</strong> — Tổng <strong>' + check.total + '</strong> bản ghi.</div>' +
            '<div class="flex gap-2 mt-2">' +
              '<button class="btn btn-sm btn-primary" id="confirmMergeBtn">Hợp nhất (Merge)</button>' +
              '<button class="btn btn-sm btn-warning" id="confirmReplaceBtn">Thay thế toàn bộ</button>' +
            '</div>' +
          '</div>';
          document.getElementById('confirmMergeBtn').addEventListener('click', function () {
            window.App.ExportImport.applyImport(obj, false).then(function () {
              window.App.UI.toast('Đã hợp nhất dữ liệu sao lưu!', 'success');
              box.innerHTML = '';
              window.App.UI.updateRightPanel(null);
            });
          });
          document.getElementById('confirmReplaceBtn').addEventListener('click', function () {
            if (!confirm('Xác nhận ghi đè TOÀN BỘ dữ liệu hiện tại?')) return;
            window.App.ExportImport.applyImport(obj, true).then(function () {
              window.App.UI.toast('Đã khôi phục toàn bộ dữ liệu!', 'success');
              box.innerHTML = '';
              render();
            });
          });
        } catch (err) {
          box.innerHTML = '<div class="alert alert-error">File JSON hỏng: ' + Utils.escapeHtml(err.message) + '</div>';
        }
      };
      reader.readAsText(file, 'utf-8');
    });

    var mtBtn = document.getElementById('openMathTestBtn');
    if (mtBtn) mtBtn.addEventListener('click', function () { window.App.Router.navigate('#math-test'); });

    document.getElementById('wipeDataBtn').addEventListener('click', function () {
      if (!confirm('Bước 1/2: Bạn chắc chắn muốn xóa toàn bộ dữ liệu học tập cục bộ?')) return;
      var typed = prompt('Bước 2/2: Gõ đúng chữ XOA để xác nhận:');
      if (typed !== 'XOA') { window.App.UI.toast('Đã hủy.', 'info'); return; }
      window.App.DB.clearAllStores().then(function () {
        window.App.Storage.saveActiveExamState(null);
        window.App.UI.toast('Đã xóa toàn bộ dữ liệu cục bộ.', 'warning');
        render();
      });
    });
  }

  return { render: render };
})();
