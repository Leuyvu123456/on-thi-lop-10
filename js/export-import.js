/* export-import.js - Backup & Restore JSON (excludes API key by default) */
window.App = window.App || {};

window.App.ExportImport = (function () {
  function exportBackup() {
    var stores = window.App.DB.STORES;
    var tasks = stores.map(function (s) { return window.App.DB.getAll(s); });
    return Promise.all(tasks).then(function (results) {
      var dataObj = {};
      for (var i = 0; i < stores.length; i++) dataObj[stores[i]] = results[i];

      var payload = {
        app: window.App.Config.APP_NAME,
        schemaVersion: window.App.Config.BACKUP_SCHEMA_VERSION,
        exportedAt: new Date().toISOString(),
        localSettings: {
          theme: window.App.Storage.getTheme(),
          examDate: window.App.Storage.getExamDate(),
          settings: window.App.Storage.getSettings()
          // Explicitly excludes API key by default!
        },
        stores: dataObj
      };

      var json = JSON.stringify(payload, null, 2);
      var blob = new Blob([json], { type: 'application/json;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'local-ai-learning-backup-' + new Date().toISOString().slice(0, 10) + '.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      window.App.Storage.lsSet(window.App.Config.LOCAL_KEYS.LAST_BACKUP, Date.now());
      window.App.UI.toast('Đã xuất file sao lưu JSON thành công (không bao gồm API Key).', 'success');
    });
  }

  function validateBackupObject(obj) {
    if (!obj || typeof obj !== 'object') return { ok: false, error: 'File JSON không đúng định dạng đối tượng.' };
    if (!obj.schemaVersion || !obj.stores || typeof obj.stores !== 'object') {
      return { ok: false, error: 'Thiếu schemaVersion hoặc stores — không phải file sao lưu hợp lệ.' };
    }
    var counts = {};
    var total = 0;
    window.App.DB.STORES.forEach(function (s) {
      var arr = Array.isArray(obj.stores[s]) ? obj.stores[s] : [];
      counts[s] = arr.length;
      total += arr.length;
    });
    return { ok: true, counts: counts, total: total, version: obj.schemaVersion };
  }

  function applyImport(obj, replaceAll) {
    var prep = replaceAll ? window.App.DB.clearAllStores() : Promise.resolve();
    return prep.then(function () {
      var writes = [];
      window.App.DB.STORES.forEach(function (s) {
        var arr = Array.isArray(obj.stores[s]) ? obj.stores[s] : [];
        arr.forEach(function (item) {
          if (item && item.id) writes.push(window.App.DB.put(s, item));
        });
      });
      if (obj.localSettings && replaceAll) {
        if (obj.localSettings.theme) window.App.Storage.setTheme(obj.localSettings.theme);
        if (typeof obj.localSettings.examDate === 'string') window.App.Storage.setExamDate(obj.localSettings.examDate);
        if (obj.localSettings.settings) window.App.Storage.saveSettings(obj.localSettings.settings);
      }
      return Promise.all(writes);
    });
  }

  return {
    exportBackup: exportBackup,
    validateBackupObject: validateBackupObject,
    applyImport: applyImport
  };
})();
