/* knowledge-data.js - Unified Knowledge Repository & Indexer */
window.App = window.App || {};

window.App.Knowledge = (function () {
  var allTopics = [];
  var byId = {};
  var originalById = {};
  var bySubject = {};
  var initialized = false;

  function init() {
    if (initialized) return;
    var src = window.App.KnowledgeData || {};
    var patches = window.App.VerifiedContent || {};
    var subjects = ['toan', 'van', 'english', 'khtn'];
    allTopics = [];
    byId = {};
    originalById = {};
    bySubject = {};

    for (var s = 0; s < subjects.length; s++) {
      var sid = subjects[s];
      var list = Array.isArray(src[sid]) ? src[sid] : [];
      var mergedList = [];
      for (var i = 0; i < list.length; i++) {
        var orig = list[i];
        originalById[orig.id] = orig;
        var merged = patches[orig.id] ? Object.assign({}, orig, patches[orig.id]) : orig;
        mergedList.push(merged);
        allTopics.push(merged);
        byId[merged.id] = merged;
      }
      bySubject[sid] = mergedList;
    }
    initialized = true;
  }

  function getOriginalById(id) {
    init();
    return originalById[id] || null;
  }

  function getAll() {
    init();
    return allTopics;
  }

  function getById(id) {
    init();
    return byId[id] || null;
  }

  function getBySubject(subjectId) {
    init();
    return bySubject[subjectId] || [];
  }

  function getBySubjectAndGrade(subjectId, grade) {
    var list = getBySubject(subjectId);
    if (!grade || grade === 'all') return list;
    var g = Number(grade);
    return list.filter(function (t) { return t.grade === g; });
  }

  function getGroupedByCategory(subjectId, grade) {
    var list = getBySubjectAndGrade(subjectId, grade);
    var groups = {};
    for (var i = 0; i < list.length; i++) {
      var t = list[i];
      var key = t.category + (t.subcategory && t.subcategory !== t.category ? ' — ' + t.subcategory : '');
      if (!groups[key]) groups[key] = [];
      groups[key].push(t);
    }
    return groups;
  }

  function getTree(subjectId) {
    var list = getBySubject(subjectId);
    var tree = {};
    for (var i = 0; i < list.length; i++) {
      var t = list[i];
      if (!tree[t.grade]) tree[t.grade] = {};
      if (!tree[t.grade][t.category]) tree[t.grade][t.category] = [];
      tree[t.grade][t.category].push(t);
    }
    return tree;
  }

  function findRelatedTopics(topic) {
    if (!topic) return [];
    init();
    var out = [];
    var seen = {};
    seen[topic.id] = true;

    if (Array.isArray(topic.related) && topic.related.length) {
      for (var i = 0; i < topic.related.length; i++) {
        var rName = topic.related[i].toLowerCase();
        for (var j = 0; j < allTopics.length; j++) {
          var cand = allTopics[j];
          if (!seen[cand.id] && cand.name.toLowerCase() === rName) {
            out.push(cand);
            seen[cand.id] = true;
            break;
          }
        }
      }
    }

    // Fill with same subject & category neighbors up to 5
    for (var k = 0; k < allTopics.length && out.length < 5; k++) {
      var c = allTopics[k];
      if (!seen[c.id] && c.subject === topic.subject && c.category === topic.category) {
        out.push(c);
        seen[c.id] = true;
      }
    }
    return out;
  }

  function countBySubject() {
    init();
    return {
      toan: (bySubject.toan || []).length,
      van: (bySubject.van || []).length,
      english: (bySubject.english || []).length,
      khtn: (bySubject.khtn || []).length,
      total: allTopics.length
    };
  }

  return {
    init: init,
    getAll: getAll,
    getById: getById,
    getOriginalById: getOriginalById,
    getBySubject: getBySubject,
    getBySubjectAndGrade: getBySubjectAndGrade,
    getGroupedByCategory: getGroupedByCategory,
    getTree: getTree,
    findRelatedTopics: findRelatedTopics,
    countBySubject: countBySubject
  };
})();
