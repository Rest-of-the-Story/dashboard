// Set the theme before first paint so the app doesn't flash light.
// Kept as a file (not inline) so the CSP in netlify.toml can stay script-src 'self'.
(function () {
  try {
    var stored = localStorage.getItem('theme');
    var dark = stored ? stored === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  } catch (e) {}
})();
