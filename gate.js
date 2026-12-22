/* "Coming soon" screen. To relaunch, delete the gate.js line from each page. */
(function () {
  try { if (localStorage.getItem('gl-access') === 'yes') return; } catch (e) {}
  var root = document.documentElement;
  root.classList.add('locked');
  var css = document.createElement('style');
  css.textContent = 'html.locked body>:not(#gate){display:none!important}' +
    '#gate{min-height:100vh;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:1rem;padding:2rem;text-align:center;background:#f8cfe0;color:#4a1028;font:1.2rem/1.5 Newsreader,Georgia,serif}' +
    '#gate h1{margin:0;font-size:clamp(3rem,11vw,7rem);font-weight:500;line-height:1}' +
    '#gate p{margin:0}' +
    '#gate input,#gate button{font:inherit;padding:.6rem 1.2rem;border:1.5px solid #4a1028;border-radius:5px;background:#fff8fb;color:#4a1028;text-align:center}' +
    '#gate button{background:#c2185f;color:#fff;cursor:pointer}';
  document.head.appendChild(css);
  document.addEventListener('DOMContentLoaded', function () {
    var gate = document.createElement('form');
    gate.id = 'gate';
    gate.innerHTML = '<h1>Gilded Lilies</h1><p><em>coming soon...</em></p>' +
      '<label for="pw">please enter password if you have early access</label>' +
      '<input id="pw" type="password" autocomplete="off" required>' +
      '<button type="submit">enter</button><p id="msg" role="alert"></p>';
    gate.onsubmit = function (e) {
      e.preventDefault();
      if (gate.querySelector('#pw').value.trim().toUpperCase() !== 'LILY') {
        gate.querySelector('#msg').textContent = 'that’s not it. try again.';
        return;
      }
      try { localStorage.setItem('gl-access', 'yes'); } catch (err) {}
      root.classList.remove('locked');
      gate.remove();
    };
    document.body.prepend(gate);
  });
})();
