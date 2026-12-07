// Light or dark. The page follows the computer's setting until the reader
// picks one with the button in the footer; the choice is remembered here.
(function () {
  var KEY = 'school-hub-theme';
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);

  document.addEventListener('DOMContentLoaded', function () {
    var button = document.getElementById('themeToggle');
    if (!button) return;
    var order = ['auto', 'light', 'dark'];
    var names = { auto: 'Same as my computer', light: 'Light', dark: 'Dark' };
    function current() { return root.getAttribute('data-theme') || 'auto'; }
    function show() { button.textContent = 'Colours: ' + names[current()]; }
    button.addEventListener('click', function () {
      var next = order[(order.indexOf(current()) + 1) % order.length];
      if (next === 'auto') root.removeAttribute('data-theme');
      else root.setAttribute('data-theme', next);
      try {
        if (next === 'auto') localStorage.removeItem(KEY);
        else localStorage.setItem(KEY, next);
      } catch (e) {}
      show();
    });
    show();
  });
})();
