(function () {
  var burger = document.getElementById('burger');
  var drawer = document.getElementById('mobmenu');
  var overlay = document.getElementById('mobov');
  var closeBtn = document.getElementById('mobclose');
  if (!burger || !drawer) return;
  var mq = window.matchMedia('(min-width: 901px)');
  function setOpen(open) {
    drawer.classList.toggle('open', open);
    overlay.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (open) { closeBtn.focus(); } else { burger.focus(); }
  }
  burger.addEventListener('click', function () { setOpen(true); });
  closeBtn.addEventListener('click', function () { setOpen(false); });
  overlay.addEventListener('click', function () { setOpen(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && drawer.classList.contains('open')) setOpen(false); });
  var onChange = function (e) { if (e.matches && drawer.classList.contains('open')) setOpen(false); };
  if (mq.addEventListener) { mq.addEventListener('change', onChange); } else if (mq.addListener) { mq.addListener(onChange); }
})();
