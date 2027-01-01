// Run inside the app on the simulator (app/ios/try.sh): uses the page as a person would and tells the app what
// it found. Every line must start with "ok"; one "NOT" fails the test.
setTimeout(function () {
  var notes = [];
  function need(ok, what) { notes.push((ok ? 'ok ' : 'NOT ') + what); }
  function shown(el) { return !!el && getComputedStyle(el).display !== 'none'; }
  try {
    need(window.__EDX_APP__ === 'ios', 'the page knows it is in the app');
    need(!shown(document.getElementById('app')), 'Get the app is hidden');
    need(getComputedStyle(document.querySelector('header.top')).display === 'flex', 'styles applied');
    try { localStorage.setItem('try', '1'); need(localStorage.getItem('try') === '1', 'it can save'); } catch (e) { need(false, 'it can save: ' + e); }
    var box = document.getElementById('date-in');
    box.value = '25 dec 2026';
    box.dispatchEvent(new Event('input', { bubbles: true }));
    need(document.getElementById('result').textContent.indexOf('Friday, 25 December 2026') >= 0, 'it reads 25 dec 2026');
    need(document.querySelectorAll('#cd-list li').length >= 1, 'countdowns are listed');
    need(document.querySelectorAll('#ring *').length > 10, 'the year ring is drawn');
  } catch (e) { notes.push('NOT error: ' + e); }
  window.webkit.messageHandlers.app.postMessage({ result: notes.join('; ') });
}, 3000);
