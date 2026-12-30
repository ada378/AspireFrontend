// New Year show, drawn on one canvas: rockets, bursts, falling confetti and the year in sparks.
const COLORS = ['#f5a300', '#008cf0', '#10b981', '#ff5a5f'];
const NIGHT_COLORS = ['#ffc83d', '#4db5ff', '#34d399', '#ff7b7f', '#ffffff'];

const YEAR_AT = 4600; // ms: sparks start forming the year
const YEAR_HOLD = 7600; // ms: the year falls apart
const pick = (list) => list[Math.floor(Math.random() * list.length)];

// Points that spell the text, centred on 0,0
function textPoints(text, width) {
  const c = document.createElement('canvas');
  c.width = Math.round(width);
  c.height = Math.round(width * 0.45);
  const g = c.getContext('2d', { willReadFrequently: true });
  g.font = `900 ${Math.round(width * 0.4)}px "Space Grotesk", Arial, sans-serif`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(text, c.width / 2, c.height / 2, c.width);
  const { data } = g.getImageData(0, 0, c.width, c.height);
  const step = Math.max(5, Math.round(width / 85));
  const points = [];
  for (let y = 0; y < c.height; y += step) {
    for (let x = 0; x < c.width; x += step) {
      if (data[(y * c.width + x) * 4 + 3] > 128) points.push([x - c.width / 2, y - c.height / 2]);
    }
  }
  return { points, step };
}

// Plays the show once and returns a function that stops it. `night` = dark from start to end.
export function startShow(canvas, { year, night = false, onEnd }) {
  const ctx = canvas.getContext('2d');
  const w = window.innerWidth;
  const h = window.innerHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.scale(dpr, dpr);

  const small = w < 640;
  const colors = night ? NIGHT_COLORS : COLORS;
  const perBurst = small ? 34 : 60;
  let sparks = [];
  let rockets = [];
  let confetti = [];
  let letters = null;
  let nextRocket = 0;
  let nextConfetti = 0;
  let frame;
  let begun;
  let last;

  const burst = (x, y) => {
    const color = pick(colors);
    for (let i = 0; i < perBurst; i += 1) {
      const angle = (Math.PI * 2 * i) / perBurst;
      const speed = 90 + Math.random() * 190;
      sparks.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        fade: 0.55 + Math.random() * 0.4,
        color: Math.random() < 0.2 ? colors[0] : color
      });
    }
  };

  const launch = () => rockets.push({
    x: w * (0.12 + Math.random() * 0.76),
    y: h,
    top: h * (0.18 + Math.random() * 0.3),
    speed: h * 1.25,
    color: pick(colors)
  });

  const dropConfetti = () => confetti.push({
    x: Math.random() * w,
    y: -12,
    vy: 90 + Math.random() * 90,
    sway: Math.random() * 6,
    spin: 2 + Math.random() * 4,
    size: 5 + Math.random() * 4,
    color: pick(colors)
  });

  const formYear = () => {
    const { points, step } = textPoints(String(year), Math.min(w * 0.82, 620));
    letters = points.map(([px, py]) => ({
      x: w / 2, y: h * 0.45,
      tx: w / 2 + px, ty: h * 0.45 + py,
      vx: (Math.random() - 0.5) * 120, vy: -Math.random() * 90,
      r: step * 0.42, life: 1, color: pick(NIGHT_COLORS)
    }));
  };

  const tick = (now) => {
    begun ??= now;
    const dt = Math.min((now - (last ?? now)) / 1000, 0.04);
    last = now;
    const t = now - begun;

    if (t < YEAR_AT - 600 && t >= nextRocket) {
      launch();
      nextRocket = t + 340 + Math.random() * 300;
    }
    if (t < YEAR_HOLD && t >= nextConfetti) {
      dropConfetti();
      nextConfetti = t + (small ? 130 : 65);
    }
    if (t >= YEAR_AT && !letters) formYear();

    ctx.clearRect(0, 0, w, h);
    // The page darkens so the year is readable; `night` keeps it dark for the whole show
    const darkFrom = night ? 0 : YEAR_AT - 500;
    if (t > darkFrom) {
      const dim = Math.min((t - darkFrom) / 500, 1) * Math.max(0, Math.min((YEAR_HOLD + 1400 - t) / 900, 1));
      ctx.globalAlpha = 0.82 * dim;
      ctx.fillStyle = '#0b1224';
      ctx.fillRect(0, 0, w, h);
    }

    confetti = confetti.filter((c) => c.y < h + 12);
    confetti.forEach((c) => {
      c.y += c.vy * dt;
      const x = c.x + Math.sin(c.y / 45 + c.sway) * 14;
      ctx.globalAlpha = Math.min(1, Math.max(0, (h - c.y) / 160));
      ctx.fillStyle = c.color;
      ctx.save();
      ctx.translate(x, c.y);
      ctx.rotate(c.sway + (t / 1000) * c.spin * 0.5);
      ctx.scale(1, Math.abs(Math.cos((t / 1000) * c.spin)));
      ctx.fillRect(-c.size / 2, -c.size / 3, c.size, c.size * 0.66);
      ctx.restore();
    });

    ctx.lineCap = 'round';
    ctx.lineWidth = 3;
    rockets = rockets.filter((r) => {
      r.y -= r.speed * dt;
      if (r.y <= r.top) {
        burst(r.x, r.y);
        return false;
      }
      ctx.globalAlpha = 0.8;
      ctx.strokeStyle = r.color;
      ctx.beginPath();
      ctx.moveTo(r.x, r.y);
      ctx.lineTo(r.x, r.y + 34);
      ctx.stroke();
      return true;
    });

    ctx.lineWidth = 2.4;
    sparks = sparks.filter((s) => s.life > 0);
    sparks.forEach((s) => {
      s.vx *= 1 - 1.5 * dt;
      s.vy = s.vy * (1 - 1.5 * dt) + 95 * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.life -= s.fade * dt;
      ctx.globalAlpha = Math.max(s.life, 0);
      ctx.strokeStyle = s.color;
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(s.x - s.vx * 0.06, s.y - s.vy * 0.06);
      ctx.stroke();
    });

    letters?.forEach((p) => {
      if (t < YEAR_HOLD) {
        const pull = 1 - Math.exp(-6 * dt);
        p.x += (p.tx - p.x) * pull;
        p.y += (p.ty - p.y) * pull;
      } else {
        p.vy += 260 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= 0.9 * dt;
      }
      ctx.globalAlpha = Math.max(p.life, 0);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    if (t < YEAR_HOLD + 1500 || confetti.length) {
      frame = requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, w, h);
      onEnd?.();
    }
  };

  frame = requestAnimationFrame(tick);
  return () => {
    cancelAnimationFrame(frame);
    ctx.clearRect(0, 0, w, h);
  };
}
