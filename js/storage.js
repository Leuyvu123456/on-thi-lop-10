/* storage.js - Unified persistence & in-memory cache layer */
window.App = window.App || {};

window.App.Storage = (function () {
  var KEYS = window.App.Config.LOCAL_KEYS;
  var sessionApiKey = '';

  function lsGet(key, defaultVal) {
    try {
      var val = localStorage.getItem(key);
      return val === null ? defaultVal : val;
    } catch (e) {
      return defaultVal;
    }
  }

  function lsSet(key, val) {
    try {
      localStorage.setItem(key, String(val));
      return true;
    } catch (e) {
      return false;
    }
  }

  function lsRemove(key) {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      // ignore
    }
  }

  function getSettings() {
    var defaults = window.App.Config.DEFAULT_SETTINGS;
    try {
      var raw = lsGet(KEYS.SETTINGS, '');
      if (!raw) return Object.assign({}, defaults);
      var parsed = JSON.parse(raw);
      return Object.assign({}, defaults, parsed);
    } catch (e) {
      return Object.assign({}, defaults);
    }
  }

  function saveSettings(partial) {
    var merged = Object.assign({}, getSettings(), partial);
    lsSet(KEYS.SETTINGS, JSON.stringify(merged));
    return merged;
  }

  function getApiKey() {
    if (sessionApiKey) return sessionApiKey;
    return lsGet(KEYS.API_KEY, '');
  }

  function saveApiKey(key, persist) {
    var clean = (key || '').trim();
    sessionApiKey = clean;
    if (persist) {
      lsSet(KEYS.API_KEY, clean);
    } else {
      lsRemove(KEYS.API_KEY);
    }
  }

  function clearApiKey() {
    sessionApiKey = '';
    lsRemove(KEYS.API_KEY);
  }

  function getTheme() {
    return lsGet(KEYS.THEME, 'dark');
  }

  function setTheme(theme) {
    var t = theme === 'light' ? 'light' : 'dark';
    lsSet(KEYS.THEME, t);
    document.documentElement.setAttribute('data-theme', t);
    return t;
  }

  function getExamDate() {
    return lsGet(KEYS.EXAM_DATE, '');
  }

  function setExamDate(dateStr) {
    lsSet(KEYS.EXAM_DATE, dateStr || '');
  }

  function getSelectedModel() {
    return lsGet(KEYS.MODEL, '');
  }

  function setSelectedModel(model) {
    lsSet(KEYS.MODEL, model || '');
  }

  function getActiveExamState() {
    try {
      var raw = lsGet(KEYS.ACTIVE_EXAM, '');
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function saveActiveExamState(state) {
    if (!state) {
      lsRemove(KEYS.ACTIVE_EXAM);
      return;
    }
    lsSet(KEYS.ACTIVE_EXAM, JSON.stringify(state));
  }


  function getFallbackModels() {
    try {
      var raw = lsGet(KEYS.FALLBACK_MODELS, '[]');
      var arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function setFallbackModels(list) {
    var clean = (Array.isArray(list) ? list : []).map(function (m) { return String(m || '').trim(); }).filter(Boolean);
    lsSet(KEYS.FALLBACK_MODELS, JSON.stringify(clean));
  }

  function recordDailyActivity() {
    try {
      var d = new Date();
      var today = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      var raw = lsGet(KEYS.STUDY_DAYS, '[]');
      var days = JSON.parse(raw);
      if (!Array.isArray(days)) days = [];
      if (days.indexOf(today) === -1) {
        days.push(today);
        if (days.length > 365) days = days.slice(-365);
        lsSet(KEYS.STUDY_DAYS, JSON.stringify(days));
      }
    } catch (e) {}
  }

  function getStreakDays() {
    try {
      var raw = lsGet(KEYS.STUDY_DAYS, '[]');
      var days = JSON.parse(raw);
      if (!Array.isArray(days) || !days.length) return 0;
      var set = {};
      for (var i = 0; i < days.length; i++) set[days[i]] = true;
      var d = new Date();
      var streak = 0;
      while (true) {
        var key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
        if (set[key]) {
          streak++;
          d.setDate(d.getDate() - 1);
        } else if (streak === 0) {
          // Allow checking yesterday if today not yet logged
          d.setDate(d.getDate() - 1);
          var yKey = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
          if (!set[yKey]) break;
        } else {
          break;
        }
      }
      return streak;
    } catch (e) {
      return 0;
    }
  }

  /* High-level DB helpers */
  function getProgressMap() {
    return window.App.DB.getAll('progress').then(function (list) {
      var map = {};
      for (var i = 0; i < list.length; i++) map[list[i].id] = list[i];
      return map;
    });
  }

  function saveTopicProgress(topicId, patch) {
    return window.App.DB.get('progress', topicId).then(function (existing) {
      var record = Object.assign({
        id: topicId,
        status: 'learning', // unlearned | learning | mastered | review | weak
        favorite: false,
        unclear: false,
        lastVisited: Date.now(),
        completedAt: null
      }, existing || {}, patch, { id: topicId, lastVisited: Date.now() });
      return window.App.DB.put('progress', record).then(function () { return record; });
    });
  }

  function saveNote(topicId, content) {
    return window.App.DB.put('notes', {
      id: topicId,
      content: content || '',
      updatedAt: Date.now()
    });
  }

  function getNote(topicId) {
    return window.App.DB.get('notes', topicId);
  }

  return {
    lsGet: lsGet,
    lsSet: lsSet,
    lsRemove: lsRemove,
    getSettings: getSettings,
    saveSettings: saveSettings,
    getApiKey: getApiKey,
    saveApiKey: saveApiKey,
    clearApiKey: clearApiKey,
    getTheme: getTheme,
    setTheme: setTheme,
    getExamDate: getExamDate,
    setExamDate: setExamDate,
    getSelectedModel: getSelectedModel,
    setSelectedModel: setSelectedModel,
    getFallbackModels: getFallbackModels,
    setFallbackModels: setFallbackModels,
    recordDailyActivity: recordDailyActivity,
    getStreakDays: getStreakDays,
    getActiveExamState: getActiveExamState,
    saveActiveExamState: saveActiveExamState,
    getProgressMap: getProgressMap,
    saveTopicProgress: saveTopicProgress,
    saveNote: saveNote,
    getNote: getNote
  };
})();
