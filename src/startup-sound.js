(() => {
  const makeSound = file => {
    const audio = new Audio('/assets/framerusercontent.com/assets/' + file + '.mp3');
    audio.preload = 'auto'; audio.volume = 0.25;
    return {audio, played: false, pending: false};
  };
  // Resume inside the initial boot gesture, before the delayed password screen.
  // The running context remains authorized when that screen appears.
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  const context = AudioContextClass ? new AudioContextClass() : null;
  const startup = makeSound('TNuCtwiWG8HneplwZMJsoi4I0N0');
  let startupBuffer = null;
  if (context) {
    fetch(startup.audio.src).then(response => response.arrayBuffer())
      .then(bytes => context.decodeAudioData(bytes))
      .then(buffer => { startupBuffer = buffer; update(); })
      .catch(() => {});
    context.addEventListener('statechange', update);
  }
  function playStartup() {
    if (!context) { playOnce(startup); return; }
    if (startup.played || !startupBuffer || context.state !== 'running') return;
    const source = context.createBufferSource();
    const volume = context.createGain();
    source.buffer = startupBuffer;
    volume.gain.value = 0.25;
    source.connect(volume).connect(context.destination);
    startup.played = true;
    source.start();
    source.onended = () => { source.disconnect(); volume.disconnect(); };
  }
  function unlockAndUpdate() {
    if (context?.state === 'suspended') context.resume().then(update).catch(() => {});
    update();
  }
  const alert = makeSound('uAScMrddW5pnUx2eWO2PWeeTipw');
  let inMyPC = false;
  function playOnce(sound) {
    if (sound.played || sound.pending) return;
    sound.pending = true;
    sound.audio.currentTime = 0;
    sound.audio.play().then(() => { sound.played = true; }).catch(() => {
      // If autoplay is blocked, retry on the next user interaction.
    }).finally(() => { sound.pending = false; });
  }
  function update() {
    if (document.querySelector('[data-framer-name="Password Screen"]')) playStartup();
    const myPC = location.pathname.replace(/\/$/, '') === '/404';
    if (myPC && !inMyPC) alert.played = false;
    inMyPC = myPC;
    if (myPC) playOnce(alert);
  }
  new MutationObserver(update).observe(document.documentElement, {childList:true, subtree:true, attributes:true, attributeFilter:['data-framer-name']});
  document.addEventListener('framer:pageview', update);
  document.addEventListener('pointerdown', unlockAndUpdate, true);
  document.addEventListener('keydown', unlockAndUpdate, true);
  update();
})();
