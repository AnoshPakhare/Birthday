/**
 * A MAGICAL BIRTHDAY SURPRISE FOR SANA ✨
 * Scenes 1-6 + Clean Scene 7 Stub
 * Includes: Envelope, Night-to-Day Room, Bachpan -> Aaj Slider,
 * Interactive Cake Cutting, Make a Wish (Rising Star), and Memories Scrapbook.
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- DOM References ---
  const audio = document.getElementById('bg-music');
  const musicBtn = document.getElementById('music-btn');

  // Scenes
  const scene1 = document.getElementById('scene-1');
  const scene2 = document.getElementById('scene-2');
  const scene3 = document.getElementById('scene-3');
  const scene4 = document.getElementById('scene-4');
  const scene5 = document.getElementById('scene-5');
  const scene6 = document.getElementById('scene-6');
  const scene7 = document.getElementById('scene-7');
  const scene8 = document.getElementById('scene-8');

  // Scene 1 Elements
  const btnOpenSurprise = document.getElementById('btn-open-surprise');
  const envelopeCard = document.getElementById('envelope-card');
  const letterCard = document.getElementById('letter-card');

  // Scene 2 Elements
  const btnTurnLights = document.getElementById('btn-turn-lights');
  const whisperText = document.getElementById('whisper-text');
  const surpriseText = document.getElementById('surprise-text');
  const btnNextScene = document.getElementById('btn-next-scene');
  const sleepingEyes = document.getElementById('teddy-sleeping-eyes');
  const awakeEyes = document.getElementById('teddy-awake-eyes');
  const roomCharAwake = document.getElementById('room-char-awake');

  // Scene 3 Elements (Bachpan -> Aaj)
  const photoSliderCard = document.getElementById('photo-slider-card');
  const captionStateChild = document.getElementById('caption-state-child');
  const captionStateMid = document.getElementById('caption-state-mid');
  const captionStateNow = document.getElementById('caption-state-now');
  const bachpanCompletionLine = document.getElementById('bachpan-completion-line');
  const btnToCake = document.getElementById('btn-to-cake');

  // Scene 4 Elements (Cake Cutting)
  const cakeStage = document.getElementById('cake-stage');
  const cakeBox = document.getElementById('cake-box');
  const knifeSlash = document.getElementById('knife-slash');
  const cakeHeading = document.getElementById('cake-heading');
  const cakeHint = document.getElementById('cake-hint');
  const cakeScriptLine = document.getElementById('cake-script-line');
  const cakeSwipeHint = document.getElementById('cake-swipe-hint');
  const postCutMessage = document.getElementById('post-cut-message');
  const btnMakeWish = document.getElementById('btn-make-wish');

  // Scene 5 Elements (Make a Wish)
  const risingWishStar = document.getElementById('rising-wish-star');
  const wishHeading = document.getElementById('wish-heading');
  const wishSubtitle = document.getElementById('wish-subtitle');
  const wishEyesOpen = document.getElementById('wish-eyes-open');
  const wishEyesClosed = document.getElementById('wish-eyes-closed');
  const btnMakeWishConfirm = document.getElementById('btn-make-wish-confirm');
  const btnToMemories = document.getElementById('btn-to-memories');

  // Scene 6 Elements (Memories Scrapbook)
  const scrapbookTrack = document.getElementById('scrapbook-track');
  const scrapbookDots = document.getElementById('scrapbook-dots');
  const memoriesSwipeHint = document.getElementById('memories-swipe-hint');
  const btnToLetter = document.getElementById('btn-to-letter');

  // Scene 7 Elements (Letter)
  const letterPaperScroll = document.getElementById('letter-paper-scroll');
  const letterParagraphs = letterPaperScroll
    ? Array.from(letterPaperScroll.querySelectorAll('.letter-paragraph'))
    : [];
  const btnLetterSkip = document.getElementById('btn-letter-skip');
  const btnToFinal = document.getElementById('btn-to-final');

  // Scene 8 Elements (Final & Replay)
  const btnReplayAll = document.getElementById('btn-replay-all');

  // Particle Canvas
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');

  // --- States ---
  let isEnvelopeOpened = false;
  let envelopePauseTimerId = null;
  let envelopeAnimFallbackId = null;
  let envelopeAnimEndHandler = null;
  let isLightsOn = false;
  let isMusicPlaying = false;
  let hasMusicStarted = false;
  let isAudioSeekingToStart = false;
  let audioFadeInterval = null;
  const MUSIC_START_TIME = 15; // 00:15
  const MUSIC_END_TIME = 247;  // 04:07

  // Scene 3 Slider states
  let currentDividerPos = 4;
  let isDraggingSlider = false;
  let isAutoplayingSlider = false;
  let autoplayAnimationId = null;
  let scene3HoldTimeoutId = null;
  let isScene3RevealComplete = false;
  let hasScene3AutoPlayed = false;

  // Scene 4 Cake state
  let isCakeCut = false;

  // Scene 5 Wish states
  let isWishMade = false;
  let wishStarAnimId = null;
  let wishBtnTimeoutId = null;

  // Scene 6 Memories states
  let hasSwipedMemories = false;
  let hasUnlockedLetterBtn = false;
  let memoriesUnlockTimerId = null;
  let currentMemoryIndex = 0;

  // Scene 7 Letter states
  let letterRevealTimerId = null;
  let letterAutoScrollEnabled = true;
  let isLetterCompleted = false;

  // Scene 8 Final states
  let finalConfettiIntervalId = null;

  /* ==========================================================================
     AUDIO ENGINE (Segment: 00:15 -> 04:07 loop)
     ========================================================================== */
  function updateMusicButtonUI(playing) {
    isMusicPlaying = playing;
    if (!musicBtn) return;
    musicBtn.classList.toggle('playing', playing);
    musicBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
  }

  function seekAudioToSegmentStart(onSeekComplete = null) {
    if (!audio) return;
    const performSeek = () => {
      if (audio.currentTime >= MUSIC_START_TIME && audio.currentTime < MUSIC_END_TIME) {
        if (onSeekComplete) onSeekComplete();
        return;
      }
      isAudioSeekingToStart = true;
      const done = () => {
        isAudioSeekingToStart = false;
        if (onSeekComplete) onSeekComplete();
      };
      audio.addEventListener('seeked', done, { once: true });
      try {
        audio.currentTime = MUSIC_START_TIME;
      } catch (_) {
        audio.removeEventListener('seeked', done);
        done();
      }
    };

    if (audio.readyState >= 1) {
      performSeek();
    } else {
      audio.addEventListener('loadedmetadata', performSeek, { once: true });
    }
  }

  function clampAudioToSegment(forceStart = false) {
    if (!audio) return;
    if (forceStart || !hasMusicStarted || audio.currentTime < MUSIC_START_TIME || audio.currentTime >= MUSIC_END_TIME) {
      seekAudioToSegmentStart();
    }
  }

  function enforceMusicSegmentBounds() {
    if (!audio || !hasMusicStarted || audio.paused || isAudioSeekingToStart) return;
    if (audio.currentTime >= MUSIC_END_TIME) {
      try {
        audio.currentTime = MUSIC_START_TIME;
      } catch (_) {}
      if (audio.ended) {
        audio.play().catch(() => {});
      }
    } else if (audio.currentTime < MUSIC_START_TIME - 0.25) {
      try {
        audio.currentTime = MUSIC_START_TIME;
      } catch (_) {}
    }
  }

  if (audio) {
    // Pre-position metadata at 00:15 once loaded so first play starts cleanly at 15s
    if (audio.readyState >= 1) {
      try { audio.currentTime = MUSIC_START_TIME; } catch (_) {}
    } else {
      audio.addEventListener('loadedmetadata', () => {
        if (!hasMusicStarted && audio.paused) {
          try { audio.currentTime = MUSIC_START_TIME; } catch (_) {}
        }
      }, { once: true });
    }

    audio.addEventListener('timeupdate', () => {
      if (!hasMusicStarted && audio.paused) return;
      enforceMusicSegmentBounds();
    });

    audio.addEventListener('ended', () => {
      try {
        audio.currentTime = MUSIC_START_TIME;
      } catch (_) {}
      audio.play().catch(() => {});
    });
  }

  function startMusicFadeIn(targetVolume = 0.65, duration = 2400) {
    if (!audio) return;
    if (audioFadeInterval) clearInterval(audioFadeInterval);

    // Keep muted until position is verified >= 00:15 so 00:00 never bleeds through
    const needsInitialSeek = !hasMusicStarted || audio.currentTime < MUSIC_START_TIME || audio.currentTime >= MUSIC_END_TIME;
    audio.volume = 0;
    if (needsInitialSeek) {
      audio.muted = true;
    }
    clampAudioToSegment(!hasMusicStarted);
    const playPromise = audio.play();

    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          const beginFade = () => {
            hasMusicStarted = true;
            audio.muted = false;
            updateMusicButtonUI(true);

            const stepTime = 50;
            const totalSteps = duration / stepTime;
            const volumeIncrement = targetVolume / totalSteps;

            audioFadeInterval = setInterval(() => {
              if (audio.paused) {
                clearInterval(audioFadeInterval);
                audioFadeInterval = null;
                return;
              }
              if (audio.volume + volumeIncrement < targetVolume) {
                audio.volume += volumeIncrement;
              } else {
                audio.volume = targetVolume;
                clearInterval(audioFadeInterval);
                audioFadeInterval = null;
              }
            }, stepTime);
          };

          if (audio.currentTime < MUSIC_START_TIME - 0.1 || audio.currentTime >= MUSIC_END_TIME) {
            seekAudioToSegmentStart(beginFade);
          } else {
            beginFade();
          }
        })
        .catch((err) => {
          audio.muted = false;
          console.log('Audio autoplay waiting for user interaction:', err);
        });
    }
  }

  if (musicBtn) {
    musicBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!audio) return;

      if (audio.paused) {
        const needsStartSeek = !hasMusicStarted || audio.currentTime < MUSIC_START_TIME || audio.currentTime >= MUSIC_END_TIME;
        if (needsStartSeek) {
          audio.muted = true;
          clampAudioToSegment(!hasMusicStarted);
        }
        if (audio.volume <= 0.01) audio.volume = 0.65;
        audio.play().then(() => {
          const finishResume = () => {
            hasMusicStarted = true;
            audio.muted = false;
            updateMusicButtonUI(true);
          };
          if (audio.currentTime < MUSIC_START_TIME - 0.1 || audio.currentTime >= MUSIC_END_TIME) {
            seekAudioToSegmentStart(finishResume);
          } else {
            finishResume();
          }
        }).catch(() => {
          audio.muted = false;
        });
      } else {
        if (audioFadeInterval) {
          clearInterval(audioFadeInterval);
          audioFadeInterval = null;
        }
        audio.pause();
        updateMusicButtonUI(false);
      }
    });
  }

  /* ==========================================================================
     CANVAS PARTICLE ENGINE (SPARKLES, HEARTS, CONFETTI)
     ========================================================================== */
  let particles = [];
  let canvasWidth = 0;
  let canvasHeight = 0;

  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    canvasWidth = rect.width;
    canvasHeight = rect.height;
    canvas.width = canvasWidth;
    canvas.height = canvasHeight;
  }

  window.addEventListener('resize', resizeCanvas);
  if (typeof ResizeObserver !== 'undefined' && canvas.parentElement) {
    const canvasObserver = new ResizeObserver(resizeCanvas);
    canvasObserver.observe(canvas.parentElement);
  }
  resizeCanvas();

  class Particle {
    constructor(x, y, type = 'sparkle') {
      this.x = x !== null && x !== undefined ? x : Math.random() * canvasWidth;
      this.y = y !== null && y !== undefined ? y : Math.random() * canvasHeight;
      this.type = type;

      if (type === 'confetti') {
        this.size = Math.random() * 7 + 4;
        this.vx = (Math.random() - 0.5) * 8;
        this.vy = -(Math.random() * 8 + 4);
        this.gravity = 0.22;
        this.rotation = Math.random() * Math.PI * 2;
        this.vRot = (Math.random() - 0.5) * 0.2;
        this.alpha = 1;
        this.fadeSpeed = Math.random() * 0.008 + 0.004;
        const colors = ['#f8b4c4', '#ffd366', '#d9c2ea', '#f06292', '#ffffff', '#ffd180'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      } else if (type === 'heart') {
        this.size = Math.random() * 10 + 8;
        this.vx = (Math.random() - 0.5) * 4;
        this.vy = -(Math.random() * 4 + 2);
        this.gravity = 0.08;
        this.rotation = Math.random() * 0.4 - 0.2;
        this.vRot = (Math.random() - 0.5) * 0.05;
        this.alpha = 1;
        this.fadeSpeed = 0.012;
        this.color = '#f06292';
      } else if (type === 'trail') {
        this.size = Math.random() * 3.5 + 1.5;
        this.vx = (Math.random() - 0.5) * 1.6;
        this.vy = Math.random() * 1.2 + 0.3;
        this.gravity = 0.01;
        this.alpha = 0.95;
        this.fadeSpeed = 0.022;
        this.pulseSpeed = 0.1;
        this.pulse = Math.random() * Math.PI;
        this.color = Math.random() > 0.35 ? '#fff3b0' : '#f8b4c4';
      } else if (type === 'falling-confetti') {
        this.size = Math.random() * 5 + 3.5;
        this.vx = (Math.random() - 0.5) * 0.7;
        this.vy = Math.random() * 1.1 + 0.85;
        this.gravity = 0;
        this.swaySpeed = Math.random() * 0.04 + 0.02;
        this.swayPhase = Math.random() * Math.PI * 2;
        this.rotation = Math.random() * Math.PI * 2;
        this.vRot = (Math.random() - 0.5) * 0.08;
        this.alpha = 0.9;
        this.fadeSpeed = 0;
        const colors = ['#f8b4c4', '#ffd366', '#d9c2ea', '#f06292', '#ffffff', '#ffd180'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      } else if (type === 'falling-sparkle') {
        this.size = Math.random() * 2.4 + 1.1;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = Math.random() * 0.8 + 0.55;
        this.gravity = 0;
        this.swaySpeed = 0.03;
        this.swayPhase = Math.random() * Math.PI * 2;
        this.alpha = Math.random() * 0.5 + 0.45;
        this.pulseSpeed = Math.random() * 0.06 + 0.03;
        this.pulse = Math.random() * Math.PI;
        this.color = Math.random() > 0.4 ? '#ffe5a3' : '#f8b4c4';
      } else {
        // Floating ambient sparkle
        this.size = Math.random() * 3 + 1;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = -(Math.random() * 0.6 + 0.3);
        this.gravity = 0;
        this.alpha = Math.random() * 0.7 + 0.2;
        this.fadeSpeed = 0.003;
        this.pulseSpeed = Math.random() * 0.05 + 0.02;
        this.pulse = Math.random() * Math.PI;
        this.color = Math.random() > 0.4 ? '#ffe5a3' : '#f8b4c4';
      }
    }

    update() {
      if (this.type === 'confetti' || this.type === 'heart' || this.type === 'trail') {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += this.gravity;
        if (this.type !== 'trail') this.rotation += this.vRot;
        this.alpha -= this.fadeSpeed;
      } else if (this.type === 'falling-confetti' || this.type === 'falling-sparkle') {
        this.swayPhase += this.swaySpeed;
        this.x += this.vx + Math.sin(this.swayPhase) * 0.45;
        this.y += this.vy;
        if (this.type === 'falling-confetti') this.rotation += this.vRot;
        else this.pulse += this.pulseSpeed;
        if (this.y > canvasHeight + 16) return false;
      } else {
        this.x += this.vx;
        this.y += this.vy;
        this.pulse += this.pulseSpeed;
        if (this.y < -10) {
          this.y = canvasHeight + 10;
          this.x = Math.random() * canvasWidth;
        }
      }
      return this.alpha > 0;
    }

    draw(ctx) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, this.alpha);
      ctx.translate(this.x, this.y);

      if (this.type === 'confetti' || this.type === 'falling-confetti') {
        ctx.rotate(this.rotation);
        ctx.fillStyle = this.color;
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size * 0.6);
      } else if (this.type === 'heart') {
        ctx.rotate(this.rotation);
        ctx.fillStyle = this.color;
        ctx.beginPath();
        const topCurveHeight = this.size * 0.3;
        ctx.moveTo(0, topCurveHeight);
        ctx.bezierCurveTo(0, 0, -this.size / 2, 0, -this.size / 2, topCurveHeight);
        ctx.bezierCurveTo(-this.size / 2, (this.size + topCurveHeight) / 2, 0, this.size, 0, this.size);
        ctx.bezierCurveTo(0, this.size, this.size / 2, (this.size + topCurveHeight) / 2, this.size / 2, topCurveHeight);
        ctx.bezierCurveTo(this.size / 2, 0, 0, 0, 0, topCurveHeight);
        ctx.fill();
      } else {
        const dynamicAlpha = this.type === 'trail'
          ? this.alpha
          : this.alpha * (0.6 + 0.4 * Math.sin(this.pulse));
        ctx.globalAlpha = Math.max(0, dynamicAlpha);
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(0, 0, this.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }
  }

  for (let i = 0; i < 24; i++) {
    particles.push(new Particle(null, null, 'sparkle'));
  }

  function emitBurst(originX, originY, count = 35, type = 'confetti') {
    for (let i = 0; i < count; i++) {
      particles.push(new Particle(originX, originY, type));
    }
  }

  function renderParticles() {
    enforceMusicSegmentBounds();
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    particles = particles.filter((p) => {
      const alive = p.update();
      if (alive) p.draw(ctx);
      return alive;
    });
    requestAnimationFrame(renderParticles);
  }

  renderParticles();

  /* ==========================================================================
     SCENE TRANSITION MANAGER
     ========================================================================== */
  function updateMusicPillTheme(targetScene) {
    if (!musicBtn) return;
    const isDark =
      (targetScene === scene2 && !isLightsOn) ||
      targetScene === scene5;
    musicBtn.classList.toggle('dark-mode', isDark);
  }

  function switchScene(currentScene, nextScene, delay = 0, onComplete = null) {
    setTimeout(() => {
      currentScene.classList.add('exiting');

      /* Cross-fade: bring the next scene in while the old one is still fading,
         so the dark backdrop never shows through as a gray/blank flash. */
      setTimeout(() => {
        nextScene.classList.add('active');
        updateMusicPillTheme(nextScene);
      }, 380);

      setTimeout(() => {
        currentScene.classList.remove('active', 'exiting');
        nextScene.classList.add('active');
        updateMusicPillTheme(nextScene);
        if (onComplete) onComplete();
      }, 650);
    }, delay);
  }

  /* ==========================================================================
     SCENE 1: THE MAGICAL ENVELOPE
     ========================================================================== */
  function triggerEnvelopeOpen() {
    if (isEnvelopeOpened) return;
    isEnvelopeOpened = true;

    startMusicFadeIn(0.65, 2400);
    envelopeCard.style.pointerEvents = 'none';
    envelopeCard.classList.add('opening');

    const rect = envelopeCard.getBoundingClientRect();
    const parentRect = canvas.parentElement.getBoundingClientRect();
    const centerX = (rect.left + rect.width / 2) - parentRect.left;
    const centerY = (rect.top + rect.height / 2) - parentRect.top;

    emitBurst(centerX, centerY - 20, 16, 'heart');
    emitBurst(centerX, centerY - 20, 24, 'confetti');

    btnOpenSurprise.style.pointerEvents = 'none';
    btnOpenSurprise.classList.remove('pulse-glow');
    const btnText = btnOpenSurprise.querySelector('.btn-text');
    if (btnText) btnText.textContent = 'Unfolding for you... ♡';

    // Wait for noteEmergeBehind animation to finish, then pause 3.5s for reading
    let hasStartedReadingPause = false;
    function startReadingPause() {
      if (hasStartedReadingPause || !isEnvelopeOpened) return;
      hasStartedReadingPause = true;
      if (envelopeAnimFallbackId) {
        clearTimeout(envelopeAnimFallbackId);
        envelopeAnimFallbackId = null;
      }
      if (letterCard && envelopeAnimEndHandler) {
        letterCard.removeEventListener('animationend', envelopeAnimEndHandler);
        envelopeAnimEndHandler = null;
      }
      envelopePauseTimerId = setTimeout(() => {
        envelopePauseTimerId = null;
        if (!isEnvelopeOpened) return;
        switchScene(scene1, scene2, 0);
      }, 3500);
    }

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (letterCard && !reducedMotion) {
      envelopeAnimEndHandler = (ev) => {
        if (ev.target === letterCard && ev.animationName === 'noteEmergeBehind') {
          startReadingPause();
        }
      };
      letterCard.addEventListener('animationend', envelopeAnimEndHandler);
      // Safety fallback only after the 1.35s reveal animation window
      envelopeAnimFallbackId = setTimeout(startReadingPause, 1800);
    } else {
      envelopeAnimFallbackId = setTimeout(startReadingPause, 1350);
    }
  }

  btnOpenSurprise.addEventListener('click', triggerEnvelopeOpen);
  envelopeCard.addEventListener('click', triggerEnvelopeOpen);

  /* ==========================================================================
     SCENE 2: NIGHT-TO-DAY MAGICAL TRANSFORMATION
     ========================================================================== */
  function triggerLightsOn() {
    if (isLightsOn) return;
    isLightsOn = true;

    scene2.classList.add('lights-on');
    updateMusicPillTheme(scene2);
    btnTurnLights.classList.add('hidden');
    whisperText.classList.add('hidden');
    surpriseText.classList.remove('hidden');

    if (sleepingEyes) sleepingEyes.classList.add('hidden');
    if (awakeEyes) awakeEyes.classList.remove('hidden');
    if (roomCharAwake) roomCharAwake.classList.remove('hidden');

    const parentRect = canvas.parentElement.getBoundingClientRect();
    let teddyX = parentRect.width * 0.5;
    let teddyY = parentRect.height * 0.42;
    if (roomCharAwake) {
      const charRect = roomCharAwake.getBoundingClientRect();
      if (charRect.width > 0 && charRect.height > 0) {
        teddyX = (charRect.left + charRect.width * 0.5) - parentRect.left;
        teddyY = (charRect.top + charRect.height * 0.55) - parentRect.top;
      }
    }
    emitBurst(teddyX, teddyY, 55, 'confetti');
    emitBurst(teddyX, teddyY - 12, 12, 'heart');
    emitBurst(parentRect.width * 0.3, parentRect.height * 0.25, 22, 'sparkle');
    emitBurst(parentRect.width * 0.7, parentRect.height * 0.25, 22, 'sparkle');

    setTimeout(() => {
      btnNextScene.classList.remove('hidden');
    }, 1200);
  }

  btnTurnLights.addEventListener('click', triggerLightsOn);

  btnNextScene.addEventListener('click', () => {
    switchScene(scene2, scene3, 100, () => {
      startScene3Autoplay();
    });
  });

  /* ==========================================================================
     SCENE 3: BACHPAN → AAJ AUTO-REVEAL & SLIDER
     ========================================================================== */
  function setActiveCaptionState(state) {
    if (captionStateChild) captionStateChild.classList.toggle('is-active', state === 'child');
    if (captionStateMid) captionStateMid.classList.toggle('is-active', state === 'mid');
    if (captionStateNow) captionStateNow.classList.toggle('is-active', state === 'now');
  }

  function updateDividerVisuals(percentage) {
    currentDividerPos = percentage;
    photoSliderCard.style.setProperty('--divider-pos', percentage);

    if (percentage > 66) {
      setActiveCaptionState('child');
    } else if (percentage >= 15) {
      setActiveCaptionState('mid');
    } else {
      setActiveCaptionState('now');
    }
  }

  function startScene3Autoplay() {
    if (hasScene3AutoPlayed) return;
    hasScene3AutoPlayed = true;
    isScene3RevealComplete = false;
    isAutoplayingSlider = true;

    photoSliderCard.classList.remove('is-revealed', 'is-circle-revealing');
    photoSliderCard.style.setProperty('--reveal-radius', '0px');
    photoSliderCard.style.setProperty('--divider-pos', '4');
    setActiveCaptionState('child');
    if (bachpanCompletionLine) bachpanCompletionLine.classList.add('hidden');
    if (btnToCake) btnToCake.classList.add('hidden');

    const holdDuration = 1500;
    const revealDuration = 3500;

    function easeInOutQuad(t) {
      return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    }

    scene3HoldTimeoutId = setTimeout(() => {
      scene3HoldTimeoutId = null;
      if (!isAutoplayingSlider) return;

      photoSliderCard.classList.add('is-circle-revealing');
      const startTime = performance.now();
      let lastSparkleTime = 0;

      function animate(currentTime) {
        if (!isAutoplayingSlider) return;

        const rect = photoSliderCard.getBoundingClientRect();
        const innerW = Math.max(100, rect.width - 20);
        const innerH = Math.max(100, rect.height - 20);
        const maxRadius = Math.hypot(innerW / 2, innerH / 2) + 8;

        const elapsed = currentTime - startTime;
        const progress = Math.min(1, elapsed / revealDuration);
        const easedProgress = easeInOutQuad(progress);
        const radius = maxRadius * easedProgress;

        photoSliderCard.style.setProperty('--reveal-radius', `${radius.toFixed(1)}px`);

        if (progress < 0.32) {
          setActiveCaptionState('child');
        } else if (progress < 0.82) {
          setActiveCaptionState('mid');
        } else {
          setActiveCaptionState('now');
        }

        if (currentTime - lastSparkleTime > 85 && radius > 6) {
          lastSparkleTime = currentTime;
          const parentRect = canvas.parentElement.getBoundingClientRect();
          const centerX = (rect.left + rect.width / 2) - parentRect.left;
          const centerY = (rect.top + rect.height / 2) - parentRect.top;
          const halfW = innerW / 2;
          const halfH = innerH / 2;

          for (let i = 0; i < 2; i++) {
            const angle = Math.random() * Math.PI * 2;
            const offsetX = Math.max(-halfW, Math.min(halfW, Math.cos(angle) * radius));
            const offsetY = Math.max(-halfH, Math.min(halfH, Math.sin(angle) * radius));
            emitBurst(centerX + offsetX, centerY + offsetY, 2, 'sparkle');
          }
        }

        if (progress < 1) {
          autoplayAnimationId = requestAnimationFrame(animate);
        } else {
          isAutoplayingSlider = false;
          isScene3RevealComplete = true;
          autoplayAnimationId = null;

          photoSliderCard.classList.remove('is-circle-revealing');
          photoSliderCard.classList.add('is-revealed');
          updateDividerVisuals(4);
          if (bachpanCompletionLine) bachpanCompletionLine.classList.remove('hidden');
          if (btnToCake) btnToCake.classList.remove('hidden');

          const parentRect = canvas.parentElement.getBoundingClientRect();
          const centerX = (rect.left + rect.width / 2) - parentRect.left;
          const centerY = (rect.top + rect.height / 2) - parentRect.top;
          emitBurst(centerX, centerY, 30, 'confetti');
          emitBurst(centerX, centerY, 20, 'sparkle');
        }
      }

      autoplayAnimationId = requestAnimationFrame(animate);
    }, holdDuration);
  }

  function cancelAutoplay() {
    if (scene3HoldTimeoutId) {
      clearTimeout(scene3HoldTimeoutId);
      scene3HoldTimeoutId = null;
    }
    if (isAutoplayingSlider) {
      isAutoplayingSlider = false;
      if (autoplayAnimationId) {
        cancelAnimationFrame(autoplayAnimationId);
        autoplayAnimationId = null;
      }
    }
  }

  function handleSliderPointer(e) {
    const rect = photoSliderCard.getBoundingClientRect();
    const innerWidth = rect.width - 20;
    const relativeX = e.clientX - (rect.left + 10);
    let percentage = (relativeX / innerWidth) * 100;
    percentage = Math.max(4, Math.min(96, percentage));
    updateDividerVisuals(percentage);

    if (Math.random() > 0.6) {
      const parentRect = canvas.parentElement.getBoundingClientRect();
      const sparkX = (rect.left + 10 + innerWidth * (percentage / 100)) - parentRect.left;
      const sparkY = (rect.top + rect.height * 0.5) - parentRect.top + (Math.random() - 0.5) * 40;
      emitBurst(sparkX, sparkY, 1, 'sparkle');
    }
  }

  photoSliderCard.addEventListener('pointerdown', (e) => {
    if (!isScene3RevealComplete) return;
    e.preventDefault();
    isDraggingSlider = true;
    photoSliderCard.setPointerCapture(e.pointerId);
    handleSliderPointer(e);
  });

  photoSliderCard.addEventListener('pointermove', (e) => {
    if (!isDraggingSlider) return;
    e.preventDefault();
    handleSliderPointer(e);
  });

  function stopSliderDrag(e) {
    if (!isDraggingSlider) return;
    isDraggingSlider = false;
    try {
      photoSliderCard.releasePointerCapture(e.pointerId);
    } catch (_) {}
  }

  photoSliderCard.addEventListener('pointerup', stopSliderDrag);
  photoSliderCard.addEventListener('pointercancel', stopSliderDrag);

  btnToCake.addEventListener('click', () => {
    switchScene(scene3, scene4, 100);
  });

  /* ==========================================================================
     SCENE 4: INTERACTIVE CAKE CUTTING
     ========================================================================== */
  function triggerCakeCut() {
    if (isCakeCut) return;
    isCakeCut = true;

    cakeSwipeHint.classList.add('hidden');
    cakeHint.style.opacity = '0';
    knifeSlash.classList.add('slashing');

    setTimeout(() => {
      cakeBox.classList.add('cut');

      const parentRect = canvas.parentElement.getBoundingClientRect();
      emitBurst(parentRect.width * 0.5, parentRect.height * 0.45, 65, 'confetti');
      emitBurst(parentRect.width * 0.35, parentRect.height * 0.35, 25, 'sparkle');
      emitBurst(parentRect.width * 0.65, parentRect.height * 0.35, 25, 'sparkle');

      cakeHeading.textContent = 'You did it! 🎉';
      cakeScriptLine.textContent = 'first cut ✨';
      postCutMessage.classList.remove('hidden');
    }, 220);
  }

  let cakeTouchStartY = 0;
  let cakeTouchStartX = 0;

  cakeStage.addEventListener('pointerdown', (e) => {
    if (!isCakeCut) e.preventDefault();
    cakeTouchStartX = e.clientX;
    cakeTouchStartY = e.clientY;
  });

  cakeStage.addEventListener('pointerup', (e) => {
    if (isCakeCut) return;
    const deltaY = e.clientY - cakeTouchStartY;
    const deltaX = Math.abs(e.clientX - cakeTouchStartX);

    if (deltaY >= 50 || (Math.abs(deltaY) < 15 && deltaX < 15)) {
      triggerCakeCut();
    }
  });

  btnMakeWish.addEventListener('click', () => {
    switchScene(scene4, scene5, 100);
  });

  /* ==========================================================================
     SCENE 5: MAKE A WISH (RISING GLOWING STAR & SPARKLE TRAIL)
     ========================================================================== */
  function launchWishStar() {
    const parentRect = canvas.parentElement.getBoundingClientRect();
    const startY = parentRect.height * 0.88;
    const endY = -24;
    const centerX = parentRect.width * 0.5;
    const duration = 2200;
    const startTime = performance.now();
    let lastTrailTime = 0;

    risingWishStar.style.opacity = '1';

    function easeOutCubic(t) {
      return 1 - Math.pow(1 - t, 3);
    }

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = easeOutCubic(progress);

      const currentY = startY + (endY - startY) * eased;
      // Gentle S-curve drift as it rises
      const swayX = Math.sin(progress * Math.PI * 2.2) * 18 * (1 - progress * 0.5);
      const currentX = centerX + swayX;

      // Grows tiny as it approaches the top sky
      const scale = 1.05 - 0.85 * progress;
      // Fades out smoothly in the final 30%
      const opacity = progress < 0.7 ? 1 : Math.max(0, 1 - (progress - 0.7) / 0.3);

      risingWishStar.style.transform = `translate(calc(-50% + ${swayX}px), 0) scale(${scale})`;
      risingWishStar.style.top = `${currentY}px`;
      risingWishStar.style.bottom = 'auto';
      risingWishStar.style.opacity = `${opacity}`;

      if (now - lastTrailTime > 38 && progress < 0.92) {
        lastTrailTime = now;
        emitBurst(currentX, currentY + 22, 3, 'trail');
      }

      if (progress < 1) {
        wishStarAnimId = requestAnimationFrame(step);
      } else {
        wishStarAnimId = null;
        risingWishStar.style.opacity = '0';
      }
    }

    wishStarAnimId = requestAnimationFrame(step);
  }

  btnMakeWishConfirm.addEventListener('click', () => {
    if (isWishMade) return;
    isWishMade = true;

    // Close teddy eyes peacefully
    if (wishEyesOpen) wishEyesOpen.classList.add('hidden');
    if (wishEyesClosed) wishEyesClosed.classList.remove('hidden');

    // Hide initial wish button
    btnMakeWishConfirm.classList.add('hidden');

    // Launch rising star with sparkle trail
    launchWishStar();

    // Update heading & subtitle smoothly
    wishHeading.classList.add('wish-text-fade-out');
    wishSubtitle.classList.add('wish-text-fade-out');

    setTimeout(() => {
      wishHeading.textContent = 'Your wish is on its way ✨';
      wishSubtitle.textContent = 'Somewhere, a tiny star just said yes.';
      wishHeading.classList.remove('wish-text-fade-out');
      wishSubtitle.classList.remove('wish-text-fade-out');
    }, 360);

    // After ~3 seconds, fade in "Hamari yaadein 📸"
    wishBtnTimeoutId = setTimeout(() => {
      btnToMemories.classList.remove('hidden');
    }, 3000);
  });

  btnToMemories.addEventListener('click', () => {
    switchScene(scene5, scene6, 100, () => {
      initScene6Memories();
    });
  });

  /* ==========================================================================
     SCENE 6: MEMORIES (SCRAPBOOK CAROUSEL)
     ========================================================================== */
  const memorySlides = scrapbookTrack ? Array.from(scrapbookTrack.querySelectorAll('.polaroid-slide')) : [];
  const memoryDots = scrapbookDots ? Array.from(scrapbookDots.querySelectorAll('.dot')) : [];

  function unlockMemoriesNextBtn() {
    if (hasUnlockedLetterBtn) return;
    hasUnlockedLetterBtn = true;
    btnToLetter.classList.remove('hidden');
  }

  function updateCenteredPolaroid() {
    if (!scrapbookTrack || memorySlides.length === 0) return;

    const trackRect = scrapbookTrack.getBoundingClientRect();
    const trackCenter = trackRect.left + trackRect.width / 2;

    let closestIdx = 0;
    let closestDist = Infinity;

    memorySlides.forEach((slide, idx) => {
      const rect = slide.getBoundingClientRect();
      const slideCenter = rect.left + rect.width / 2;
      const dist = Math.abs(slideCenter - trackCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });

    currentMemoryIndex = closestIdx;

    memorySlides.forEach((slide, idx) => {
      slide.classList.toggle('is-centered', idx === closestIdx);
    });

    memoryDots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === closestIdx);
    });

    // Fade swipe hint after first swipe away from slide 0 (or significant scroll)
    if (!hasSwipedMemories && (closestIdx > 0 || scrapbookTrack.scrollLeft > 24)) {
      hasSwipedMemories = true;
      if (memoriesSwipeHint) memoriesSwipeHint.classList.add('faded');
    }

    // Unlock letter button when viewing the last polaroid
    if (closestIdx === memorySlides.length - 1) {
      unlockMemoriesNextBtn();
    }
  }

  function scrollToMemoryIndex(idx) {
    if (!scrapbookTrack || !memorySlides[idx]) return;
    const slide = memorySlides[idx];
    const targetLeft = slide.offsetLeft - (scrapbookTrack.clientWidth - slide.clientWidth) / 2;
    scrapbookTrack.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth'
    });
  }

  function initScene6Memories() {
    if (!scrapbookTrack) return;
    scrapbookTrack.scrollLeft = 0;
    updateCenteredPolaroid();

    // Also unlock after 8 seconds even if user hasn't reached last card
    if (memoriesUnlockTimerId) clearTimeout(memoriesUnlockTimerId);
    memoriesUnlockTimerId = setTimeout(() => {
      unlockMemoriesNextBtn();
    }, 8000);
  }

  if (scrapbookTrack) {
    let scrollTicking = false;
    scrapbookTrack.addEventListener('scroll', () => {
      if (!scrollTicking) {
        requestAnimationFrame(() => {
          updateCenteredPolaroid();
          scrollTicking = false;
        });
        scrollTicking = true;
      }
    }, { passive: true });

    // Mouse drag-to-scroll support (desktop testing & mouse users)
    let isMouseDown = false;
    let mouseStartX = 0;
    let lastDx = 0;
    let scrollStartLeft = 0;
    let dragStartIndex = 0;
    let mouseDragged = false;

    scrapbookTrack.addEventListener('mousedown', (e) => {
      e.preventDefault();
      isMouseDown = true;
      mouseDragged = false;
      lastDx = 0;
      mouseStartX = e.pageX;
      scrollStartLeft = scrapbookTrack.scrollLeft;
      dragStartIndex = currentMemoryIndex;
      scrapbookTrack.classList.add('is-grabbing');
    });

    window.addEventListener('mousemove', (e) => {
      if (!isMouseDown) return;
      const dx = e.pageX - mouseStartX;
      lastDx = dx;
      if (Math.abs(dx) > 4) mouseDragged = true;
      scrapbookTrack.scrollLeft = scrollStartLeft - dx;
    });

    function endMouseDrag() {
      if (!isMouseDown) return;
      isMouseDown = false;
      scrapbookTrack.classList.remove('is-grabbing');
      if (mouseDragged) {
        updateCenteredPolaroid();
        let targetIdx = currentMemoryIndex;
        if (targetIdx === dragStartIndex && Math.abs(lastDx) > 40) {
          targetIdx = lastDx < 0
            ? Math.min(memorySlides.length - 1, dragStartIndex + 1)
            : Math.max(0, dragStartIndex - 1);
        }
        scrollToMemoryIndex(targetIdx);
      }
    }

    window.addEventListener('mouseup', endMouseDrag);

    // Tapping a peeking neighbor card centers it smoothly
    memorySlides.forEach((slide, idx) => {
      slide.addEventListener('click', () => {
        if (mouseDragged) return;
        if (idx !== currentMemoryIndex) {
          scrollToMemoryIndex(idx);
        }
      });
    });

    // Tapping progress dots jumps to that slide
    memoryDots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        scrollToMemoryIndex(idx);
      });
    });
  }

  btnToLetter.addEventListener('click', () => {
    switchScene(scene6, scene7, 100, () => {
      startScene7Letter();
    });
  });

  /* ==========================================================================
     SCENE 7: LETTER (PARAGRAPH-BY-PARAGRAPH REVEAL + AUTO-SCROLL + SKIP)
     ========================================================================== */
  function clearLetterTimer() {
    if (letterRevealTimerId) {
      clearTimeout(letterRevealTimerId);
      letterRevealTimerId = null;
    }
  }

  function completeLetterReveal() {
    if (isLetterCompleted) return;
    isLetterCompleted = true;
    clearLetterTimer();
    if (btnLetterSkip) btnLetterSkip.classList.add('hidden');
    setTimeout(() => {
      if (btnToFinal) btnToFinal.classList.remove('hidden');
    }, 650);
  }

  function scrollLetterToParagraph(paraEl) {
    if (!letterPaperScroll || !paraEl || !letterAutoScrollEnabled) return;
    const paraBottom = paraEl.offsetTop + paraEl.offsetHeight + 42;
    const visibleBottom = letterPaperScroll.scrollTop + letterPaperScroll.clientHeight;
    if (paraBottom > visibleBottom) {
      letterPaperScroll.scrollTo({
        top: Math.max(0, paraBottom - letterPaperScroll.clientHeight),
        behavior: 'smooth',
      });
    }
  }

  function getParagraphDelayMs(text) {
    const len = (text || '').trim().length;
    if (len <= 55) return 1500;
    if (len <= 170) return 2200;
    if (len <= 290) return 2800;
    return 3300;
  }

  function startScene7Letter() {
    clearLetterTimer();
    isLetterCompleted = false;
    letterAutoScrollEnabled = true;

    if (letterPaperScroll) letterPaperScroll.scrollTop = 0;
    if (btnLetterSkip) btnLetterSkip.classList.remove('hidden');
    if (btnToFinal) btnToFinal.classList.add('hidden');

    letterParagraphs.forEach((p) => {
      p.classList.remove('is-visible', 'skip-instant');
    });

    if (letterParagraphs.length === 0) {
      completeLetterReveal();
      return;
    }

    let idx = 0;

    function showNext() {
      if (isLetterCompleted || idx >= letterParagraphs.length) {
        completeLetterReveal();
        return;
      }

      const p = letterParagraphs[idx];
      p.classList.add('is-visible');
      scrollLetterToParagraph(p);
      idx += 1;

      if (idx >= letterParagraphs.length) {
        completeLetterReveal();
      } else {
        const delay = getParagraphDelayMs(p.textContent);
        letterRevealTimerId = setTimeout(showNext, delay);
      }
    }

    letterRevealTimerId = setTimeout(showNext, 350);
  }

  if (letterPaperScroll) {
    const disableAutoScroll = () => {
      letterAutoScrollEnabled = false;
    };
    letterPaperScroll.addEventListener('touchstart', disableAutoScroll, { passive: true });
    letterPaperScroll.addEventListener('wheel', disableAutoScroll, { passive: true });
    letterPaperScroll.addEventListener('pointerdown', disableAutoScroll, { passive: true });
  }

  if (btnLetterSkip) {
    btnLetterSkip.addEventListener('click', () => {
      clearLetterTimer();
      letterParagraphs.forEach((p) => {
        p.classList.add('skip-instant', 'is-visible');
      });
      isLetterCompleted = true;
      btnLetterSkip.classList.add('hidden');
      if (btnToFinal) btnToFinal.classList.remove('hidden');
    });
  }

  if (btnToFinal) {
    btnToFinal.addEventListener('click', () => {
      clearLetterTimer();
      switchScene(scene7, scene8, 100, () => {
        startScene8Final();
      });
    });
  }

  /* ==========================================================================
     SCENE 8: FINAL BIRTHDAY CELEBRATION & FULL REPLAY RESET
     ========================================================================== */
  function stopFinalConfetti() {
    if (finalConfettiIntervalId) {
      clearInterval(finalConfettiIntervalId);
      finalConfettiIntervalId = null;
    }
  }

  function startScene8Final() {
    stopFinalConfetti();
    const parentRect = canvas.parentElement.getBoundingClientRect();

    // Full-screen opening celebration burst
    emitBurst(parentRect.width * 0.2, parentRect.height * 0.35, 35, 'confetti');
    emitBurst(parentRect.width * 0.5, parentRect.height * 0.3, 45, 'confetti');
    emitBurst(parentRect.width * 0.8, parentRect.height * 0.35, 35, 'confetti');
    emitBurst(parentRect.width * 0.5, parentRect.height * 0.45, 18, 'heart');
    emitBurst(parentRect.width * 0.5, parentRect.height * 0.35, 25, 'sparkle');

    // Calm continuous falling small confetti and sparkles
    finalConfettiIntervalId = setInterval(() => {
      if (!scene8.classList.contains('active')) return;
      const x = Math.random() * canvasWidth;
      particles.push(new Particle(x, -8, Math.random() > 0.35 ? 'falling-confetti' : 'falling-sparkle'));
    }, 220);
  }

  function resetMusicToInitial() {
    if (audioFadeInterval) {
      clearInterval(audioFadeInterval);
      audioFadeInterval = null;
    }
    hasMusicStarted = false;
    if (audio) {
      audio.pause();
      try {
        audio.currentTime = MUSIC_START_TIME;
      } catch (_) {}
      audio.volume = 0;
    }
    updateMusicButtonUI(false);
    if (musicBtn) {
      musicBtn.classList.remove('dark-mode');
    }
  }

  if (btnReplayAll) {
    btnReplayAll.addEventListener('click', () => {
      // Reset Audio / Music
      resetMusicToInitial();

      // Reset Scene 1
      if (envelopeAnimFallbackId) {
        clearTimeout(envelopeAnimFallbackId);
        envelopeAnimFallbackId = null;
      }
      if (envelopePauseTimerId) {
        clearTimeout(envelopePauseTimerId);
        envelopePauseTimerId = null;
      }
      if (letterCard && envelopeAnimEndHandler) {
        letterCard.removeEventListener('animationend', envelopeAnimEndHandler);
        envelopeAnimEndHandler = null;
      }
      isEnvelopeOpened = false;
      envelopeCard.style.pointerEvents = 'auto';
      envelopeCard.classList.remove('opening');
      btnOpenSurprise.style.pointerEvents = 'auto';
      btnOpenSurprise.classList.add('pulse-glow');
      const btnText = btnOpenSurprise.querySelector('.btn-text');
      if (btnText) btnText.textContent = 'Open your surprise ♡';

      // Reset Scene 2
      isLightsOn = false;
      scene2.classList.remove('lights-on');
      btnTurnLights.classList.remove('hidden');
      whisperText.classList.remove('hidden');
      surpriseText.classList.add('hidden');
      btnNextScene.classList.add('hidden');
      if (sleepingEyes) sleepingEyes.classList.remove('hidden');
      if (awakeEyes) awakeEyes.classList.add('hidden');
      if (roomCharAwake) roomCharAwake.classList.add('hidden');

      // Reset Scene 3
      cancelAutoplay();
      hasScene3AutoPlayed = false;
      isScene3RevealComplete = false;
      photoSliderCard.classList.remove('is-revealed', 'is-circle-revealing');
      photoSliderCard.style.setProperty('--reveal-radius', '0px');
      photoSliderCard.style.setProperty('--divider-pos', '4');
      setActiveCaptionState('child');
      if (bachpanCompletionLine) bachpanCompletionLine.classList.add('hidden');
      if (btnToCake) btnToCake.classList.add('hidden');

      // Reset Scene 4
      isCakeCut = false;
      cakeBox.classList.remove('cut');
      knifeSlash.classList.remove('slashing');
      cakeSwipeHint.classList.remove('hidden');
      cakeHint.style.opacity = '1';
      cakeHeading.textContent = 'Make the first cut';
      cakeScriptLine.textContent = 'cake time ✨';
      postCutMessage.classList.add('hidden');

      // Reset Scene 5
      isWishMade = false;
      if (wishStarAnimId) {
        cancelAnimationFrame(wishStarAnimId);
        wishStarAnimId = null;
      }
      if (wishBtnTimeoutId) {
        clearTimeout(wishBtnTimeoutId);
        wishBtnTimeoutId = null;
      }
      risingWishStar.style.opacity = '0';
      risingWishStar.style.top = '';
      risingWishStar.style.bottom = '18%';
      risingWishStar.style.transform = 'translate(-50%, 0) scale(0.6)';
      if (wishEyesOpen) wishEyesOpen.classList.remove('hidden');
      if (wishEyesClosed) wishEyesClosed.classList.add('hidden');
      wishHeading.textContent = 'Close your eyes...';
      wishSubtitle.textContent = 'Make a little wish for the year ahead.';
      wishHeading.classList.remove('wish-text-fade-out');
      wishSubtitle.classList.remove('wish-text-fade-out');
      btnMakeWishConfirm.classList.remove('hidden');
      btnToMemories.classList.add('hidden');

      // Reset Scene 6
      hasSwipedMemories = false;
      hasUnlockedLetterBtn = false;
      currentMemoryIndex = 0;
      if (memoriesUnlockTimerId) {
        clearTimeout(memoriesUnlockTimerId);
        memoriesUnlockTimerId = null;
      }
      if (memoriesSwipeHint) memoriesSwipeHint.classList.remove('faded');
      btnToLetter.classList.add('hidden');
      if (scrapbookTrack) {
        scrapbookTrack.scrollLeft = 0;
        updateCenteredPolaroid();
      }

      // Reset Scene 7
      clearLetterTimer();
      isLetterCompleted = false;
      letterAutoScrollEnabled = true;
      letterParagraphs.forEach((p) => {
        p.classList.remove('is-visible', 'skip-instant');
      });
      if (letterPaperScroll) letterPaperScroll.scrollTop = 0;
      if (btnLetterSkip) btnLetterSkip.classList.remove('hidden');
      if (btnToFinal) btnToFinal.classList.add('hidden');

      // Reset Scene 8
      stopFinalConfetti();
      particles = particles.filter((p) => p.type === 'sparkle');

      // Transition back to Scene 1
      switchScene(scene8, scene1, 50);
    });
  }

  /* ==========================================================================
     GLOBAL GESTURES (SWIPE NAVIGATION FOR SCENES 1 & 2)
     ========================================================================== */
  let touchStartX = 0;
  let touchStartY = 0;

  document.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }
  }, { passive: true });

  document.addEventListener('touchend', (e) => {
    if (e.changedTouches.length === 1) {
      const deltaX = e.changedTouches[0].clientX - touchStartX;
      const deltaY = e.changedTouches[0].clientY - touchStartY;
      const absX = Math.abs(deltaX);
      const absY = Math.abs(deltaY);

      if (Math.max(absX, absY) > 55) {
        if (scene1.classList.contains('active') && !isEnvelopeOpened && deltaY < -40) {
          triggerEnvelopeOpen();
        } else if (scene2.classList.contains('active') && isLightsOn && deltaX < -50) {
          switchScene(scene2, scene3, 50, () => {
            startScene3Autoplay();
          });
        }
      }
    }
  }, { passive: true });
});
