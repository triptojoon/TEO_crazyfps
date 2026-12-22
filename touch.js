// 휴대폰과 태블릿용 터치 조작. 터치가 기본인 기기에서만 켜지고, 버튼을 누르면 키보드를 누른 것처럼 알려준다.
window.TEO_TOUCH = matchMedia('(pointer: coarse)').matches;
if (window.TEO_TOUCH) (() => {
  document.body.classList.add('touch');
  const down = new Set(); // 지금 눌려 있는 키
  const press = code => { if (!down.has(code)) { down.add(code); dispatchEvent(new KeyboardEvent('keydown', { code, cancelable: true })); } };
  const release = code => { if (down.delete(code)) dispatchEvent(new KeyboardEvent('keyup', { code })); };
  const make = (cls, html = '', label = '') => {
    const el = document.createElement('div');
    el.className = cls;
    el.innerHTML = html;
    if (label) { el.setAttribute('role', 'button'); el.setAttribute('aria-label', label); }
    return el;
  };
  // 손가락 하나를 끝까지 따라간다. 여러 손가락을 동시에 써도 섞이지 않는다.
  const resets = [];
  function track(el, start, move, end) {
    let id = null;
    const stop = () => { if (id === null) return; id = null; el.classList.remove('on'); end?.(); };
    el.addEventListener('touchstart', e => e.preventDefault(), { passive: false }); // 확대, 길게 누르기 메뉴, 가짜 클릭 막기
    el.addEventListener('pointerdown', e => {
      if (id !== null) return;
      id = e.pointerId;
      try { el.setPointerCapture(id); } catch (_) {}
      el.classList.add('on');
      start?.(e);
    });
    el.addEventListener('pointermove', e => { if (e.pointerId === id) move?.(e); });
    for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(t, e => { if (e.pointerId === id) stop(); });
    resets.push(stop);
  }
  const hold = (el, code) => track(el, () => press(code), null, () => release(code));
  const tap = (el, fn) => track(el, fn);

  const hud = document.getElementById('hud');
  const mouse = (type, button) => dispatchEvent(new MouseEvent(type, { button }));
  const game = () => window.crazyTouch; // game.js 가 만들어 준다

  // 화면을 밀어서 둘러보기 (쏘기 버튼을 누른 채 밀어도 된다)
  let lx = 0, ly = 0, looking = 0;
  const lookStart = e => { lx = e.clientX; ly = e.clientY; looking++; game().looking = true; };
  const lookMove = e => { game().look(e.clientX - lx, e.clientY - ly); lx = e.clientX; ly = e.clientY; };
  const lookEnd = () => { looking = Math.max(0, looking - 1); game().looking = looking > 0; };
  const lookArea = make('look');
  track(lookArea, lookStart, lookMove, lookEnd);
  hud.prepend(lookArea);

  // 이동 스틱
  const stick = make('stick', '<b></b>', '이동 스틱'), knob = stick.firstChild;
  const move = e => {
    const r = stick.getBoundingClientRect(), max = r.width / 2;
    let x = (e.clientX - r.left - max) / max, y = (e.clientY - r.top - max) / max;
    const len = Math.hypot(x, y);
    if (len > 1) { x /= len; y /= len; }
    knob.style.transform = `translate(${x * max * 0.6}px, ${y * max * 0.6}px)`;
    for (const [code, on] of [['KeyD', x > 0.35], ['KeyA', x < -0.35], ['KeyS', y > 0.35], ['KeyW', y < -0.35]]) on ? press(code) : release(code);
  };
  track(stick, move, move, () => { knob.style.transform = ''; ['KeyW', 'KeyA', 'KeyS', 'KeyD'].forEach(release); });

  const btn = (cls, text) => { const b = make('tbtn ' + cls, text, text); hud.append(b); return b; };
  hud.append(stick);
  let fx = 0, fy = 0;
  track(btn('fire', '쏘기'),
    e => { fx = e.clientX; fy = e.clientY; mouse('mousedown', 0); },
    e => { game().look(e.clientX - fx, e.clientY - fy); fx = e.clientX; fy = e.clientY; },
    () => mouse('mouseup', 0));

  // 조준: 총은 한 번 누르면 켜지고 다시 누르면 꺼진다. 활과 근접무기는 누르고 있는 동안만.
  const aim = btn('aim', '조준');
  let aiming = false;
  const setAim = on => { if (on === aiming) return; aiming = on; aim.classList.toggle('lit', on); mouse(on ? 'mousedown' : 'mouseup', 2); };
  track(aim, () => setAim(!aiming), null, () => { if (game().holdAim()) setAim(false); });
  resets.push(() => setAim(false));

  hold(btn('leap', '점프'), 'Space');
  hold(btn('dash', '대시'), 'ShiftLeft');
  hold(btn('reload', '장전'), 'KeyR');
  tap(btn('pause', 'Ⅱ'), () => { reset(); game().pause(); });
  document.querySelectorAll('.slot-item').forEach((s, i) => tap(s, () => { setAim(false); press('Digit' + (i + 1)); release('Digit' + (i + 1)); }));

  // 둘이서 키보드 하나를 나눠 쓰는 모드라 휴대폰에서는 고를 수 없다
  const two = document.querySelector('.mode-btn[data-mode="2p"]');
  two.disabled = true;
  two.textContent = '2인용 (컴퓨터에서만)';
  // 화면을 벗어나거나 게임이 끝나면 눌린 버튼을 모두 놓는다
  const reset = () => { resets.forEach(f => f()); [...down].forEach(release); };
  addEventListener('blur', reset);
  document.addEventListener('visibilitychange', () => { if (document.hidden) reset(); });
  new MutationObserver(() => { if (hud.classList.contains('hidden')) reset(); }).observe(hud, { attributes: true, attributeFilter: ['class'] });
})();
