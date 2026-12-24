(function () {
  var key = 'theme';
  var root = document.documentElement;
  var theme = null;

  try {
    var stored = window.localStorage.getItem(key);
    if (stored === 'light' || stored === 'dark') theme = stored;
  } catch (error) {
    theme = null;
  }

  if (!theme) {
    root.removeAttribute('data-theme');
    return;
  }

  root.setAttribute('data-theme', theme);

  var metas = document.querySelectorAll('meta[name="theme-color"][data-theme-color]');
  for (var i = 0; i < metas.length; i++) {
    var meta = metas[i];
    var scheme = meta.getAttribute('data-theme-color');
    meta.setAttribute('media', scheme === theme ? 'all' : 'not all');
  }
})();
