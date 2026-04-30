// js/main.js — bootstraps the application
(function () {
  'use strict';

  function boot() {
    const loader = document.getElementById('loader');
    const app    = document.getElementById('app');

    // Show loader for 2.6s (matches CSS animation), then reveal app
    setTimeout(() => {
      loader.classList.add('out');
      app.style.display = 'block';
      App.init();
      setTimeout(() => loader.remove(), 700);
    }, 2600);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
