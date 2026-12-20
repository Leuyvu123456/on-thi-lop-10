/* app.js - Main Application Bootstrapper */
window.App = window.App || {};

(function () {
  function registerRoutes() {
    var R = window.App.Router;

    R.register('dashboard', function () {
      window.App.ExamEngine.stopTimer();
      window.App.Dashboard.render();
    });

    ['toan', 'van', 'english', 'khtn'].forEach(function (subjId) {
      R.register(subjId, function (params) {
        window.App.ExamEngine.stopTimer();
        if (params && params[0] === 'topic' && params[1]) {
          window.App.Learning.renderTopicReader(subjId, params[1]);
        } else if (params && params[0] === 'grade' && params[1]) {
          window.App.Learning.renderSubjectCatalog(subjId, params[1]);
        } else {
          window.App.Learning.renderSubjectCatalog(subjId, '9');
        }
      });
    });

    R.register('practice', function (params) {
      window.App.ExamEngine.renderPracticeSetup(params);
    });

    R.register('mock-exam', function (params) {
      window.App.ExamEngine.renderPracticeSetup(params);
    });

    R.register('speed-arena', function () {
      window.App.ExamEngine.renderSpeedArena();
    });

    R.register('ai-assistant', function () {
      window.App.ExamEngine.stopTimer();
      window.App.Assistants.render();
    });

    R.register('library', function () {
      window.App.ExamEngine.stopTimer();
      if (window.App.KnowledgeLibrary) window.App.KnowledgeLibrary.render();
    });

    R.register('flashcards', function () {
      window.App.ExamEngine.stopTimer();
      window.App.Flashcards.render();
    });

    R.register('mistakes', function () {
      window.App.ExamEngine.stopTimer();
      window.App.MistakeBook.render();
    });

    R.register('statistics', function () {
      window.App.ExamEngine.stopTimer();
      window.App.Statistics.render();
    });

    R.register('quality-control', function () {
      window.App.ExamEngine.stopTimer();
      if (window.App.QualityControl) window.App.QualityControl.render();
    });

    R.register('math-test', function () {
      window.App.ExamEngine.stopTimer();
      window.App.MathRenderer.renderTestPage();
    });

    R.register('guide', function () {
      window.App.ExamEngine.stopTimer();
      if (window.App.UserGuide) window.App.UserGuide.render();
    });

    R.register('settings', function () {
      window.App.ExamEngine.stopTimer();
      window.App.Settings.render();
    });
  }

  function start() {
    window.App.Knowledge.init();
    window.App.DB.init().then(function () {
      window.App.UI.initChrome();
      window.App.Search.init();
      if (window.App.Pomodoro) window.App.Pomodoro.init();
      if (window.App.FloatingChat) window.App.FloatingChat.init();
      registerRoutes();
      window.App.Router.init();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
