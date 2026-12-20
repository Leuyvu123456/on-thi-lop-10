/* database.js - IndexedDB wrapper with safe fallback for file:// environments */
window.App = window.App || {};

window.App.DB = (function () {
  var dbInstance = null;
  var usingFallback = false;
  var STORES = [
    'progress',        // key: topicId
    'notes',           // key: topicId
    'exams',           // key: examId
    'attempts',        // key: attemptId
    'flashcards',      // key: cardId
    'mistakes',        // key: mistakeId
    'chatHistory',     // key: threadId (legacy)
    'roadmap',         // key: itemId
    'questionHistory', // key: historyId (cross-exam dedup)
    'essayGrades',     // key: gradeId (rubric-based reports)
    'libraryDocs',     // key: docId (AI Knowledge Library documents + chunks)
    'libraryFolders',  // key: folderId (AI Knowledge Library folders)
    'aiThreads'        // key: threadId (Multi-thread AI Assistant history)
  ];

  function fallbackKey(storeName) {
    return 'lals_idb_fallback_' + storeName;
  }

  function readFallback(storeName) {
    try {
      var raw = localStorage.getItem(fallbackKey(storeName));
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function writeFallback(storeName, map) {
    try {
      localStorage.setItem(fallbackKey(storeName), JSON.stringify(map));
      return true;
    } catch (e) {
      return false;
    }
  }

  function init() {
    if (dbInstance) return Promise.resolve(true);
    if (!window.indexedDB) {
      usingFallback = true;
      return Promise.resolve(true);
    }

    return new Promise(function (resolve) {
      var settled = false;
      function doneFallback() {
        if (!settled) {
          settled = true;
          usingFallback = true;
          resolve(true);
        }
      }

      try {
        var req = window.indexedDB.open(
          window.App.Config.DB_NAME,
          window.App.Config.DB_VERSION
        );

        req.onupgradeneeded = function (ev) {
          var db = ev.target.result;
          for (var i = 0; i < STORES.length; i++) {
            var name = STORES[i];
            if (!db.objectStoreNames.contains(name)) {
              db.createObjectStore(name, { keyPath: 'id' });
            }
          }
        };

        req.onsuccess = function (ev) {
          if (!settled) {
            settled = true;
            dbInstance = ev.target.result;
            resolve(true);
          }
        };

        req.onerror = doneFallback;
        req.onblocked = doneFallback;
      } catch (err) {
        doneFallback();
      }
    });
  }

  function get(storeName, id) {
    if (usingFallback || !dbInstance) {
      var map = readFallback(storeName);
      return Promise.resolve(map[id] || null);
    }
    return new Promise(function (resolve) {
      try {
        var tx = dbInstance.transaction(storeName, 'readonly');
        var req = tx.objectStore(storeName).get(id);
        req.onsuccess = function () { resolve(req.result || null); };
        req.onerror = function () { resolve(null); };
      } catch (e) {
        resolve(null);
      }
    });
  }

  function getAll(storeName) {
    if (usingFallback || !dbInstance) {
      var map = readFallback(storeName);
      var arr = [];
      for (var k in map) {
        if (Object.prototype.hasOwnProperty.call(map, k)) arr.push(map[k]);
      }
      return Promise.resolve(arr);
    }
    return new Promise(function (resolve) {
      try {
        var tx = dbInstance.transaction(storeName, 'readonly');
        var req = tx.objectStore(storeName).getAll();
        req.onsuccess = function () { resolve(req.result || []); };
        req.onerror = function () { resolve([]); };
      } catch (e) {
        resolve([]);
      }
    });
  }

  function put(storeName, item) {
    if (!item || !item.id) return Promise.resolve(false);
    if (usingFallback || !dbInstance) {
      var map = readFallback(storeName);
      map[item.id] = item;
      return Promise.resolve(writeFallback(storeName, map));
    }
    return new Promise(function (resolve) {
      try {
        var tx = dbInstance.transaction(storeName, 'readwrite');
        tx.objectStore(storeName).put(item);
        tx.oncomplete = function () { resolve(true); };
        tx.onerror = function () {
          var map = readFallback(storeName);
          map[item.id] = item;
          resolve(writeFallback(storeName, map));
        };
      } catch (e) {
        resolve(false);
      }
    });
  }

  function remove(storeName, id) {
    if (usingFallback || !dbInstance) {
      var map = readFallback(storeName);
      delete map[id];
      return Promise.resolve(writeFallback(storeName, map));
    }
    return new Promise(function (resolve) {
      try {
        var tx = dbInstance.transaction(storeName, 'readwrite');
        tx.objectStore(storeName).delete(id);
        tx.oncomplete = function () { resolve(true); };
        tx.onerror = function () { resolve(false); };
      } catch (e) {
        resolve(false);
      }
    });
  }

  function clearStore(storeName) {
    if (usingFallback || !dbInstance) {
      return Promise.resolve(writeFallback(storeName, {}));
    }
    return new Promise(function (resolve) {
      try {
        var tx = dbInstance.transaction(storeName, 'readwrite');
        tx.objectStore(storeName).clear();
        tx.oncomplete = function () { resolve(true); };
        tx.onerror = function () { resolve(false); };
      } catch (e) {
        resolve(false);
      }
    });
  }

  function clearAllStores() {
    var tasks = [];
    for (var i = 0; i < STORES.length; i++) {
      tasks.push(clearStore(STORES[i]));
    }
    return Promise.all(tasks);
  }

  return {
    STORES: STORES,
    init: init,
    get: get,
    getAll: getAll,
    put: put,
    remove: remove,
    clearStore: clearStore,
    clearAllStores: clearAllStores,
    isUsingFallback: function () { return usingFallback; }
  };
})();
