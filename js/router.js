/* router.js - Hash-based SPA router (NO history.pushState, works on file://) */
window.App = window.App || {};

window.App.Router = (function () {
  var routes = {};
  var currentRoute = '';

  function register(routeName, handler) {
    routes[routeName] = handler;
  }

  function parseHash() {
    var hash = (window.location.hash || '#dashboard').replace(/^#/, '');
    var parts = hash.split('/').filter(Boolean);
    return {
      name: parts[0] || 'dashboard',
      params: parts.slice(1)
    };
  }

  function navigate(hashPath) {
    var target = hashPath.charAt(0) === '#' ? hashPath : '#' + hashPath;
    if (window.location.hash === target) {
      dispatch();
    } else {
      window.location.hash = target;
    }
  }

  function dispatch() {
    var parsed = parseHash();
    currentRoute = parsed.name;

    // Update active sidebar items
    var items = document.querySelectorAll('.nav-item[data-route]');
    for (var i = 0; i < items.length; i++) {
      var r = items[i].getAttribute('data-route');
      items[i].classList.toggle('active', r === currentRoute);
    }

    // Close mobile sidebar drawer on navigation
    var sidebar = document.getElementById('sidebar');
    var backdrop = document.getElementById('mobileBackdrop');
    if (sidebar && sidebar.classList.contains('mobile-open')) {
      sidebar.classList.remove('mobile-open');
      if (backdrop) backdrop.classList.remove('open');
    }

    var handler = routes[parsed.name] || routes['dashboard'];
    if (typeof handler === 'function') {
      handler(parsed.params);
    }
    window.scrollTo(0, 0);
  }

  function init() {
    window.addEventListener('hashchange', dispatch);
    dispatch();
  }

  return {
    register: register,
    navigate: navigate,
    dispatch: dispatch,
    init: init,
    getCurrentRoute: function () { return currentRoute; }
  };
})();
