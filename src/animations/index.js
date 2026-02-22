import { runConfetti, stopConfetti } from './confetti';
import { runPartyPopper, stopPartyPopper } from './partyPopper';
import { runGlowingBurst, stopGlowingBurst } from './glowingBurst';

const ANIMATIONS = [
  { id: 'confetti', run: runConfetti, stop: stopConfetti },
  { id: 'partyPopper', run: runPartyPopper, stop: stopPartyPopper },
  { id: 'glowingBurst', run: runGlowingBurst, stop: stopGlowingBurst },
];

export function stopAllAnimations() {
  ANIMATIONS.forEach(({ stop }) => stop());
}

export function runRandomAnimation() {
  stopAllAnimations();
  const anim = ANIMATIONS[Math.floor(Math.random() * ANIMATIONS.length)];
  anim.run();
}
