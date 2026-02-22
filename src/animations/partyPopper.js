const particles = [];
let animationId;
let container;

function createParticle(x, y) {
  const colors = ['#e94560', '#ffd93d', '#6bcb77', '#4d96ff', '#ff6b6b'];
  return {
    x, y,
    vx: (Math.random() - 0.5) * 12,
    vy: -Math.random() * 15 - 5,
    life: 1,
    color: colors[Math.floor(Math.random() * colors.length)],
    size: Math.random() * 8 + 4,
    rotation: Math.random() * 360,
    rotSpeed: (Math.random() - 0.5) * 20
  };
}

function render(ctx) {
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  particles.forEach(p => {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rotation * Math.PI) / 180);
    ctx.fillStyle = p.color;
    ctx.globalAlpha = p.life;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
    ctx.restore();
  });
}

function update() {
  const width = container.offsetWidth;
  const height = container.offsetHeight;
  
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.4;
    p.life -= 0.015;
    p.rotation += p.rotSpeed;
    if (p.life <= 0 || p.y > height + 50) {
      particles.splice(i, 1);
    }
  }
}

function animate(ctx) {
  update();
  render(ctx);
  if (particles.length > 0) {
    animationId = requestAnimationFrame(() => animate(ctx));
  } else {
    cleanup();
  }
}

function cleanup() {
  if (container && container.contains(container.querySelector('canvas'))) {
    container.removeChild(container.querySelector('canvas'));
  }
}

export function runPartyPopper() {
  stopPartyPopper();
  container = document.getElementById('animation-container');
  if (!container) return;

  const canvas = document.createElement('canvas');
  canvas.width = container.offsetWidth;
  canvas.height = container.offsetHeight;
  canvas.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:1000';
  container.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;

  for (let i = 0; i < 80; i++) {
    particles.push(createParticle(centerX, centerY));
  }

  animate(ctx);
}

export function stopPartyPopper() {
  if (animationId) {
    cancelAnimationFrame(animationId);
    animationId = null;
  }
  particles.length = 0;
  cleanup();
}
