/* gemini.js - Direct Browser Gemini REST API Client with Speed-Priority Multi-Model Fallback */
window.App = window.App || {};

window.App.Gemini = (function () {
  var activeController = null;
  var lastUsedModel = '';

  function sanitizeErrorMessage(msg) {
    var key = window.App.Storage.getApiKey();
    var out = String(msg || 'Lỗi không xác định khi gọi Gemini API.');
    if (key && key.length > 6) {
      out = out.split(key).join('[API_KEY_HIDDEN]');
    }
    return out;
  }

  function mapHttpError(status, bodyText) {
    if (!navigator.onLine) return 'Mất kết nối Internet. Vui lòng kiểm tra mạng và thử lại.';
    if (status === 400) return 'Yêu cầu không hợp lệ hoặc API Key sai định dạng. Kiểm tra lại cấu hình trong Cài đặt.';
    if (status === 401 || status === 403) return 'API Key không hợp lệ hoặc không có quyền truy cập mô hình đã chọn.';
    if (status === 404) return 'Mô hình (model) không tồn tại hoặc không hỗ trợ phương thức này.';
    if (status === 429) return 'Vượt giới hạn tốc độ (Rate Limit) hoặc hết quota API trên model này.';
    if (status >= 500) return 'Máy chủ Gemini đang bận tạm thời (HTTP ' + status + ').';
    return 'Lỗi API (HTTP ' + status + '): ' + sanitizeErrorMessage((bodyText || '').slice(0, 180));
  }

  /* Heuristic speed-priority ranking for models fetched from API (flash-lite > flash > others) */
  function scoreModelSpeed(modelName) {
    var n = String(modelName || '').toLowerCase();
    var score = 0;
    if (n.indexOf('flash-lite') !== -1) score += 100;
    else if (n.indexOf('flash') !== -1) score += 80;
    else if (n.indexOf('pro') !== -1) score += 40;
    if (n.indexOf('preview') !== -1 || n.indexOf('exp') !== -1) score -= 5;
    if (n.indexOf('tts') !== -1 || n.indexOf('image') !== -1 || n.indexOf('audio') !== -1) score -= 200;
    if (n.indexOf('2.5') !== -1) score += 10;
    else if (n.indexOf('2.0') !== -1) score += 8;
    else if (n.indexOf('1.5') !== -1) score += 4;
    return score;
  }

  function sortModelsBySpeed(models) {
    return models.slice().sort(function (a, b) {
      var sa = scoreModelSpeed(a.name || a);
      var sb = scoreModelSpeed(b.name || b);
      if (sb !== sa) return sb - sa;
      return String(a.name || a).localeCompare(String(b.name || b));
    });
  }

  function cancelActiveRequest() {
    if (activeController) {
      try { activeController.abort(); } catch (e) {}
      activeController = null;
    }
  }

  function listModels(apiKeyOverride) {
    var key = (apiKeyOverride || window.App.Storage.getApiKey() || '').trim();
    if (!key) return Promise.reject(new Error('Chưa nhập Gemini API Key.'));
    var url = window.App.Config.GEMINI_API_BASE + '/models?key=' + encodeURIComponent(key);

    return fetch(url, { method: 'GET' }).then(function (res) {
      if (!res.ok) {
        return res.text().then(function (txt) {
          throw new Error(mapHttpError(res.status, txt));
        });
      }
      return res.json();
    }).then(function (data) {
      var raw = Array.isArray(data.models) ? data.models : [];
      var filtered = raw.filter(function (m) {
        var methods = m.supportedGenerationMethods || [];
        return methods.indexOf('generateContent') !== -1;
      }).map(function (m) {
        return {
          name: (m.name || '').replace(/^models\//, ''),
          displayName: m.displayName || m.name || '',
          description: m.description || ''
        };
      });
      return sortModelsBySpeed(filtered);
    }).catch(function (err) {
      throw new Error(sanitizeErrorMessage(err.message));
    });
  }

  function buildModelChain(primaryOverride) {
    var primary = (primaryOverride || window.App.Storage.getSelectedModel() || '').trim();
    var fallbacks = window.App.Storage.getFallbackModels ? window.App.Storage.getFallbackModels() : [];
    var chain = [];
    var seen = {};
    [primary].concat(fallbacks).forEach(function (m) {
      var clean = String(m || '').trim();
      if (clean && !seen[clean]) {
        seen[clean] = true;
        chain.push(clean);
      }
    });
    return chain;
  }

  function testConnection(apiKeyOverride, modelOverride) {
    var key = (apiKeyOverride || window.App.Storage.getApiKey() || '').trim();
    var model = (modelOverride || window.App.Storage.getSelectedModel() || '').trim();
    if (!key) return Promise.reject(new Error('Vui lòng nhập API Key trước khi kiểm tra.'));
    if (!model) {
      return listModels(key).then(function (models) {
        if (!models.length) throw new Error('Kết nối được nhưng không tìm thấy model hỗ trợ generateContent.');
        return { ok: true, modelCount: models.length, firstModel: models[0].name, models: models };
      });
    }
    return generateText('Trả lời ngắn gọn 1 từ: OK', {
      apiKey: key,
      model: model,
      maxOutputTokens: 32,
      retries: 0,
      disableFallback: true
    }).then(function (text) {
      return { ok: true, reply: text.trim(), usedModel: model };
    });
  }

  function callSingleModel(key, model, body, timeoutMs) {
    cancelActiveRequest();
    var url = window.App.Config.GEMINI_API_BASE + '/models/' + encodeURIComponent(model) + ':generateContent?key=' + encodeURIComponent(key);
    var controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    activeController = controller;
    var timeoutId = controller ? setTimeout(function () { controller.abort(); }, timeoutMs) : null;

    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: controller ? controller.signal : undefined
    }).then(function (res) {
      if (timeoutId) clearTimeout(timeoutId);
      if (!res.ok) {
        return res.text().then(function (txt) {
          var err = new Error(mapHttpError(res.status, txt));
          err.httpStatus = res.status;
          err.retryableModel = (res.status === 429 || res.status === 404 || res.status >= 500);
          throw err;
        });
      }
      return res.json();
    }).then(function (data) {
      activeController = null;
      if (!data || !Array.isArray(data.candidates) || !data.candidates.length) {
        var blockReason = data && data.promptFeedback && data.promptFeedback.blockReason;
        if (blockReason) {
          var bErr = new Error('Nội dung bị từ chối bởi bộ lọc an toàn (' + blockReason + ').');
          bErr.retryableModel = false;
          throw bErr;
        }
        var eErr = new Error('Gemini trả về response rỗng.');
        eErr.retryableModel = true;
        throw eErr;
      }
      var cand = data.candidates[0];
      if (cand.finishReason === 'SAFETY') {
        var sErr = new Error('Phản hồi bị từ chối vì lý do an toàn nội dung.');
        sErr.retryableModel = false;
        throw sErr;
      }
      var parts = cand.content && cand.content.parts ? cand.content.parts : [];
      var text = parts.map(function (p) { return p.text || ''; }).join('');
      if (!text.trim()) {
        var tErr = new Error('Gemini trả về văn bản trống.');
        tErr.retryableModel = true;
        throw tErr;
      }
      lastUsedModel = model;
      return {
        text: text,
        finishReason: cand.finishReason || 'STOP',
        usedModel: model
      };
    }).catch(function (err) {
      if (timeoutId) clearTimeout(timeoutId);
      activeController = null;
      if (err && err.name === 'AbortError') {
        var ab = new Error('Hết thời gian chờ trên model ' + model + '.');
        ab.retryableModel = true;
        throw ab;
      }
      err.message = sanitizeErrorMessage(err.message);
      throw err;
    });
  }

  function generateText(prompt, options) {
    var opts = options || {};
    var key = (opts.apiKey || window.App.Storage.getApiKey() || '').trim();
    var chain = opts.disableFallback
      ? [(opts.model || window.App.Storage.getSelectedModel() || '').trim()].filter(Boolean)
      : buildModelChain(opts.model);
    var timeoutMs = opts.timeoutMs || window.App.Config.REQUEST_TIMEOUT_MS;

    if (!key) return Promise.reject(new Error('Chưa cấu hình Gemini API Key. Hãy vào mục Cài đặt để nhập Key.'));
    if (!chain.length) return Promise.reject(new Error('Chưa chọn mô hình Gemini. Hãy vào Cài đặt → Tải danh sách model.'));
    if (!navigator.onLine) return Promise.reject(new Error('Không có kết nối Internet. Các tính năng offline vẫn hoạt động bình thường.'));

    var contents = opts.contents || [
      { role: 'user', parts: [{ text: String(prompt || '') }] }
    ];

    var body = { contents: contents };
    if (opts.systemInstruction) {
      body.systemInstruction = { parts: [{ text: String(opts.systemInstruction) }] };
    }

    var genCfg = {};
    if (typeof opts.temperature === 'number') genCfg.temperature = opts.temperature;
    if (typeof opts.maxOutputTokens === 'number') genCfg.maxOutputTokens = opts.maxOutputTokens;
    if (opts.expectJson) genCfg.responseMimeType = 'application/json';
    if (Object.keys(genCfg).length) body.generationConfig = genCfg;

    var errors = [];
    function tryModel(idx) {
      var model = chain[idx];
      if (idx > 0 && window.App.UI && window.App.UI.toast) {
        window.App.UI.toast('Tự chuyển sang model dự phòng: ' + model, 'info');
      }
      return callSingleModel(key, model, body, timeoutMs).catch(function (err) {
        errors.push(model + ': ' + err.message);
        // Try next fallback model if retryable error & more models remain
        if (err.retryableModel !== false && idx + 1 < chain.length) {
          return tryModel(idx + 1);
        }
        throw new Error(chain.length > 1
          ? 'Tất cả model đều thất bại (' + errors.join(' | ') + ')'
          : err.message);
      });
    }

    return tryModel(0).then(function (r) {
      if (opts.returnMeta) return r;
      return r.text;
    });
  }

  return {
    listModels: listModels,
    sortModelsBySpeed: sortModelsBySpeed,
    buildModelChain: buildModelChain,
    testConnection: testConnection,
    generateText: generateText,
    cancelActiveRequest: cancelActiveRequest,
    getLastUsedModel: function () { return lastUsedModel; }
  };
})();
