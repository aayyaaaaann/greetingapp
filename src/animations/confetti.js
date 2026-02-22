import confetti from 'canvas-confetti';

let animationFrame;

export function runConfetti() {
  stopAnimation();
  
  const duration = 3000;
  const end = Date.now() + duration;

  const frame = () => {
    confetti({
      particleCount: 3,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: ['#e94560', '#0f3460', '#ff6b6b', '#ffd93d', '#6bcb77']
    });
    confetti({
      particleCount: 3,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: ['#e94560', '#0f3460', '#ff6b6b', '#ffd93d', '#6bcb77']
    });
    if (Date.now() < end) {
      animationFrame = requestAnimationFrame(frame);
    }
  };
  frame();
  
  setTimeout(() => stopAnimation(), duration);
}

export function stopConfetti() {
  if (animationFrame) {
    cancelAnimationFrame(animationFrame);
    animationFrame = null;
  }
  confetti.reset();
}
