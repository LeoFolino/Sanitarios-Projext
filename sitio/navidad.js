/* Decoración navideña de SCF (SCF-12).
   Se activa sola del 1 de diciembre al 6 de enero. Para probarla fuera de fecha: agregar ?navidad=1 a la URL.
   Para forzar que no aparezca: ?navidad=0. Para quitarla del sitio: borrar navidad.css, este archivo y sus dos líneas en index.html. */
(function () {
  var q = new URLSearchParams(location.search).get('navidad');
  var now = new Date(), m = now.getMonth(), d = now.getDate();
  var enFecha = (m === 11) || (m === 0 && d <= 6);
  var activa = q === '1' ? true : q === '0' ? false : enFecha;
  if (!activa) return;

  var root = document.documentElement;
  root.classList.add('xmas');
  var anio = (m === 11 ? now.getFullYear() + 1 : now.getFullYear());

  // 1) Moño sobre la foto de "Quiénes somos"
  var foto = document.querySelector('.about-img');
  if (foto && foto.parentNode) {
    var regalo = document.createElement('div');
    regalo.className = 'xmas-gift';
    foto.parentNode.insertBefore(regalo, foto);
    regalo.appendChild(foto);
    var mono = document.createElement('span');
    mono.className = 'xmas-bow';
    mono.setAttribute('aria-hidden', 'true');
    regalo.appendChild(mono);
  }

  // 2) Banda de saludo antes de "Nuestras marcas"
  var marcas = document.getElementById('marcas');
  if (marcas) {
    var s = document.createElement('section');
    s.className = 'xmas-greet';
    s.setAttribute('aria-label', 'Felices Fiestas');
    s.innerHTML =
      '<span class="xmas-ball xmas-ball--r" style="left:5%" aria-hidden="true"><i></i></span>' +
      '<span class="xmas-ball xmas-ball--y" style="left:12%;animation-delay:-1.2s" aria-hidden="true"><i></i></span>' +
      '<span class="xmas-ball xmas-ball--b" style="left:19%;animation-delay:-2.3s" aria-hidden="true"><i></i></span>' +
      '<span class="xmas-ball xmas-ball--b" style="right:19%;animation-delay:-.6s" aria-hidden="true"><i></i></span>' +
      '<span class="xmas-ball xmas-ball--y" style="right:12%;animation-delay:-1.8s" aria-hidden="true"><i></i></span>' +
      '<span class="xmas-ball xmas-ball--r" style="right:5%;animation-delay:-2.8s" aria-hidden="true"><i></i></span>' +
      '<div class="container">' +
      '<p class="xmas-greet__kicker">Sanitarios Casa Franco te desea</p>' +
      '<h2>¡FELICES <span>FIESTAS</span>!</h2>' +
      '<p class="xmas-greet__sub">Gracias por confiar en nosotros durante todo el año. Que pases una linda Navidad en familia y que ' + anio + ' llegue con muchos proyectos para construir.</p>' +
      '<div class="xmas-greet__stars" aria-hidden="true">✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦</div>' +
      '<p class="xmas-greet__sign">Familia SCF</p>' +
      '</div>';
    marcas.parentNode.insertBefore(s, marcas);
  }

  // 3) Saludo en el pie
  var pie = document.querySelector('.footer__c');
  if (pie) {
    var f = document.createElement('span');
    f.className = 'xmas-foot';
    f.textContent = '🎄 ¡Felices Fiestas!';
    pie.insertBefore(f, pie.firstChild);
  }

  // 4) Nieve (se desactiva con "reducir movimiento" y se pausa si la pestaña no está visible)
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var cv = document.createElement('canvas');
  cv.className = 'xmas-snow';
  cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  var ctx = cv.getContext('2d'), W = 0, H = 0, copos = [], raf = 0, t = 0;

  function medir() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.max(24, Math.min(70, Math.round(W / 20)));
    while (copos.length < n) copos.push(nuevo(true));
    copos.length = n;
  }
  function nuevo(aleatorioY) {
    return {
      x: Math.random() * W,
      y: aleatorioY ? Math.random() * H : -10,
      r: 1.2 + Math.random() * 2.8,
      v: 0.35 + Math.random() * 0.9,
      a: Math.random() * 6.28,
      s: 0.4 + Math.random() * 0.8
    };
  }
  function paso() {
    t += 0.01;
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < copos.length; i++) {
      var c = copos[i];
      c.y += c.v + c.r * 0.12;
      c.x += Math.sin(t * c.s + c.a) * 0.45;
      if (c.y > H + 10) { copos[i] = nuevo(false); continue; }
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r, 0, 6.2832);
      ctx.fillStyle = 'rgba(255,255,255,.95)';
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(95,150,210,.5)';
      ctx.stroke();
    }
    raf = requestAnimationFrame(paso);
  }
  medir();
  window.addEventListener('resize', medir);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { cancelAnimationFrame(raf); raf = 0; }
    else if (!raf) { raf = requestAnimationFrame(paso); }
  });
  raf = requestAnimationFrame(paso);
})();
