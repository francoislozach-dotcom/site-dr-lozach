document.querySelectorAll('.neuro-motion').forEach(section => {
  const visual = section.querySelector('.neuro-motion-contact');
  const controls = section.querySelector('.neuro-motion-controls');
  const status = section.querySelector('.neuro-motion-state');
  const play = controls.querySelector('[data-action="play"]');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let animation;

  function setFrame(after) {
    animation?.cancel();
    animation = undefined;
    section.classList.toggle('is-after', after);
    status.textContent = after ? status.dataset.after : status.dataset.before;
    play.textContent = play.dataset.play;
  }

  function applyMotionPreference() {
    if (motion.matches && animation) setFrame(true);
    play.hidden = motion.matches || typeof visual.animate !== 'function';
  }

  play.addEventListener('click', () => {
    if (motion.matches) return;
    if (animation?.playState === 'running') {
      animation.pause();
      play.textContent = play.dataset.play;
      return;
    }
    if (!animation) {
      setFrame(false);
      animation = visual.animate([
        { transform: 'translateY(0)', offset: 0 },
        { transform: 'translateY(0)', offset: .3 },
        { transform: 'translateY(-76%)', offset: 1 },
      ], { duration: 3000, easing: 'ease-in-out', fill: 'forwards' });
      animation.onfinish = () => setFrame(true);
    } else {
      animation.play();
    }
    play.textContent = play.dataset.pause;
  });

  controls.querySelector('[data-action="after"]').addEventListener('click', () => setFrame(true));
  controls.querySelector('[data-action="reset"]').addEventListener('click', () => setFrame(false));
  motion.addEventListener('change', applyMotionPreference);
  applyMotionPreference();
  controls.hidden = false;
});
