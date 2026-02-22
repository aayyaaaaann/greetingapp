let animationId;
let startTime;
let container;

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function runFrame(canvas) {
  const ctx = canvas.getContext('2d');
  const elapsed = (Date.now() - startTime) / 1500;
  
  if (elapsed >= 1) {
    cancelAnimationFrame(animationId);
    if (container && container.contains(canvas)) {
      container.removeChild(canvas);
    }
    return;
  }

  const progress = easeOutCubic(elapsed);
  const radius = Math.max(canvas.width, canvas.height) * 1.5 * progress;
  const opacity = 1 - progress;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  const gradient = ctx.createRadialGradient(
    canvas.width / 2, canvas.height / 2, 0,
    canvas.width / 2, canvas.height / 2, radius
  );
  gradient.addColorStop(0, `rgba(255, 107, 107, ${opacity * 0.8})`);
  gradient.addColorStop(0.3, `rgba(233, 69, 96, ${opacity * 0.5})`);
  gradient.addColorStop(0.6, `rgba(255, 217, 61, ${opacity * 0.2})`);
  gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
  
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  animationId = requestAnimationFrame(() => runFrame(canvas));
}

export function runGlowingBurst() {
  stopGlowingBurst();
  container = document.getElementById('animation-container');
  if (!container) return;

  const canvas = document.createElement('canvas');
  canvas.width = container.offsetWidth;
  canvas.height = container.offsetHeight;
  canvas.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:1000';
  container.appendChild(canvas);

  startTime = Date.now();
  animationId = requestAnimationFrame(() => runFrame(canvas));
}

export function stopGlowingBurst() {
  if (animationId) {
    cancelAnimationFrame(animationId);
    animationId = null;
  }
  if (container) {
    const canvas = container.querySelector('canvas');
    if (canvas) container.removeChild(canvas);
  }
}
