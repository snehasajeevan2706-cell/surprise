/* ============================================
   SCRIPT.JS — Romantic Surprise for Dundu 💕
============================================ */

// ─── State ────────────────────────────────────
let currentStage = 'bomb';

// ─── DOM Refs ─────────────────────────────────
let stageBomb, stageGift, stageGreeting, stageWishes, stageWishlist;
let bombWrapper, bombSvg, giftWrapper, giftSvg;
let greetingText, flashOverlay, confettiContainer, heartsContainer;
let proceedWishes, proceedWishlist;
let questionPopup, questionClose, yesBtnEl, noBtnEl;
let celebrationPopup, popupMsg, popupClose;

// ─── Init ─────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  grabDOMRefs();
  createParticles();
  setupBomb();
  setupGift();
  setupWishes();
  setupWishlist();
  setupQuestionPopup();
  setupCelebrationPopup();
});

function grabDOMRefs() {
  stageBomb          = document.getElementById('stage-bomb');
  stageGift          = document.getElementById('stage-gift');
  stageGreeting      = document.getElementById('stage-greeting');
  stageWishes        = document.getElementById('stage-wishes');
  stageWishlist      = document.getElementById('stage-wishlist');
  bombWrapper        = document.getElementById('bomb-wrapper');
  bombSvg            = document.getElementById('bomb-svg');
  giftWrapper        = document.getElementById('gift-wrapper');
  giftSvg            = document.getElementById('gift-svg');
  greetingText       = document.getElementById('greeting-text');
  flashOverlay       = document.getElementById('flash-overlay');
  confettiContainer  = document.getElementById('confetti-container');
  heartsContainer    = document.getElementById('hearts-container');
  proceedWishes      = document.getElementById('proceed-to-wishlist');
  proceedWishlist    = document.getElementById('proceed-to-question');
  questionPopup      = document.getElementById('question-popup');
  questionClose      = document.getElementById('question-popup-close');
  yesBtnEl           = document.getElementById('yes-btn');
  noBtnEl            = document.getElementById('no-btn');
  celebrationPopup   = document.getElementById('celebration-popup');
  popupMsg           = document.getElementById('popup-msg');
  popupClose         = document.getElementById('popup-close');
}

// ═══════════════════════════════════════════════
//  BACKGROUND PARTICLES
// ═══════════════════════════════════════════════
function createParticles() {
  const container = document.getElementById('particles-container');
  const colors = ['#C2185B','#FF8FB1','#FFD6E7','#FF4DA6','#fff0f6'];
  for (let i = 0; i < 38; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 7 + 2;
    p.style.cssText = `
      width:${size}px;height:${size}px;
      left:${Math.random()*100}%;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      animation-duration:${Math.random()*12+8}s;
      animation-delay:${Math.random()*10}s;
    `;
    container.appendChild(p);
  }
}

// ═══════════════════════════════════════════════
//  STAGE 1 — BOMB
// ═══════════════════════════════════════════════
function setupBomb() {
  gsap.fromTo(bombWrapper,
    { opacity:0, scale:0.4, y:60 },
    { opacity:1, scale:1, y:0, duration:1, ease:'back.out(1.7)', delay:0.3 }
  );
  bombWrapper.addEventListener('click', handleBombClick, { once:true });
  bombWrapper.addEventListener('touchend', (e) => {
    e.preventDefault();
    handleBombClick();
  }, { once:true, passive:false });
}

function handleBombClick() {
  if (currentStage !== 'bomb') return;
  currentStage = 'exploding';
  runExplosionSequence();
}

function runExplosionSequence() {
  const tl = gsap.timeline();

  tl.to('#spark', { duration:0.25, attr:{ r:10 }, fill:'#ff2200', ease:'power2.in' })
    .to('#spark-rays line', { duration:0.2, stroke:'#ff2200', strokeWidth:3, stagger:0.03 }, '<')
    .to(bombWrapper, {
      duration:0.5,
      x: gsap.utils.wrap([-8,8,-14,14,-6,6,-4,4]),
      ease:'rough({ strength:4, points:15, randomize:true })',
      onStart: () => gsap.to(bombWrapper, { duration:0.04, y:-4, yoyo:true, repeat:12, ease:'none' })
    })
    .to(flashOverlay, { opacity:1, duration:0.07, ease:'power4.in' }, '-=0.1')
    .to(flashOverlay, { opacity:0, duration:0.35, ease:'power2.out' })
    .to(bombSvg, { opacity:0, scale:1.4, duration:0.2, ease:'power3.in' }, '-=0.2')
    .to(bombWrapper.querySelector('.bomb-label'), { opacity:0, duration:0.15 }, '<')
    .add(() => spawnExplosionParticles(), '-=0.15')
    .add(() => spawnSmoke(), '+=0.05')
    .to(document.body, {
      duration:0.4,
      x: gsap.utils.wrap([-5,5,-8,8,-3,3,0]),
      ease:'rough({ strength:3, points:10 })'
    }, '-=0.3')
    .to(stageBomb, { opacity:0, duration:0.4, ease:'power2.out', onComplete: () => {
      stageBomb.classList.remove('active');
      stageBomb.style.pointerEvents = 'none';
    }}, '-=0.1')
    .add(() => showGiftStage(), '-=0.1');
}

function spawnExplosionParticles() {
  const colors = ['#C2185B','#FF8FB1','#FFD6E7','#FF4DA6','#FFF','#FFD700','#FF6600'];
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  for (let i = 0; i < 55; i++) {
    const el = document.createElement('div');
    el.className = 'explosion-particle';
    const size = Math.random() * 14 + 4;
    el.style.cssText = `
      width:${size}px;height:${size}px;left:${cx}px;top:${cy}px;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      border-radius:${Math.random()>0.5?'50%':'20%'};
    `;
    document.body.appendChild(el);
    const angle = (Math.PI * 2 / 55) * i + (Math.random()-0.5)*0.8;
    const dist  = Math.random() * 260 + 80;
    gsap.to(el, {
      x: Math.cos(angle)*dist, y: Math.sin(angle)*dist,
      opacity:0, scale:Math.random()*1.5+0.3,
      duration:Math.random()*0.9+0.5, ease:'power2.out',
      onComplete: () => el.remove()
    });
  }
}

function spawnSmoke() {
  const cx = window.innerWidth / 2, cy = window.innerHeight / 2;
  for (let i = 0; i < 12; i++) {
    const s = document.createElement('div');
    s.className = 'smoke-particle';
    const size = Math.random()*50+20;
    s.style.cssText = `
      width:${size}px;height:${size}px;
      left:${cx+(Math.random()-0.5)*80}px;top:${cy+(Math.random()-0.5)*60}px;
      animation-duration:${Math.random()*1.2+0.8}s;animation-delay:${Math.random()*0.3}s;
    `;
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 2000);
  }
}

// ═══════════════════════════════════════════════
//  STAGE 3 — GIFT
// ═══════════════════════════════════════════════
function showGiftStage() {
  currentStage = 'gift';
  stageGift.classList.add('active');
  gsap.fromTo(stageGift, { opacity:0 }, { opacity:1, duration:0.4 });
  gsap.fromTo(giftWrapper,
    { opacity:0, scale:0.1, y:80 },
    { opacity:1, scale:1, y:0, duration:1.1, ease:'elastic.out(1, 0.5)', delay:0.2 }
  );
  gsap.to(giftSvg, {
    filter:'drop-shadow(0 0 60px rgba(194,24,91,0.9))',
    duration:1.2, yoyo:true, repeat:-1, ease:'sine.inOut', delay:0.8
  });
}

function setupGift() {
  giftWrapper.addEventListener('click', handleGiftClick, { once:true });
  giftWrapper.addEventListener('touchend', (e) => {
    e.preventDefault();
    handleGiftClick();
  }, { once:true, passive:false });
}

function handleGiftClick() {
  if (currentStage !== 'gift') return;
  currentStage = 'opening';
  runGiftOpenSequence();
}

function runGiftOpenSequence() {
  const tl = gsap.timeline();
  const bow = giftSvg.getElementById('gift-bow');
  const lid = giftSvg.getElementById('gift-lid');

  tl.to(bow, { rotation:8, transformOrigin:'50% 100%', duration:0.12, yoyo:true, repeat:5, ease:'power1.inOut' })
    .to(giftSvg, { filter:'drop-shadow(0 0 80px rgba(194,24,91,1))', duration:0.3 }, '-=0.1')
    .to(lid, { y:-30, duration:0.45, ease:'power2.inOut' })
    .to(lid, { y:-200, opacity:0, duration:0.55, ease:'power3.in' })
    .to(bow, { y:-220, rotation:720, opacity:0, duration:0.55, ease:'power3.in' }, '<')
    .add(() => {
      const rect = giftSvg.getBoundingClientRect();
      launchConfetti(rect.left + rect.width/2, rect.top + rect.height/2, 100);
      launchHearts(rect.left + rect.width/2, rect.top + rect.height/2, 30);
    })
    .add(() => spawnSparkles(), '-=0.2')
    .to(giftWrapper, { scale:1.15, duration:0.3, ease:'power2.in' })
    .to(giftWrapper, { opacity:0, scale:0, duration:0.4, ease:'power2.in' })
    .to(stageGift, { opacity:0, duration:0.4, onComplete:() => stageGift.classList.remove('active') })
    .add(() => showGreetingStage());
}

// ═══════════════════════════════════════════════
//  STAGE 5 — GREETING
// ═══════════════════════════════════════════════
function showGreetingStage() {
  currentStage = 'greeting';
  stageGreeting.classList.add('active');
  gsap.fromTo(stageGreeting, { opacity:0 }, { opacity:1, duration:0.5 });
  gsap.fromTo(greetingText,
    { scale:0.1, opacity:0, rotation:-15 },
    {
      scale:1, opacity:1, rotation:0, duration:1.4,
      ease:'elastic.out(1, 0.45)', delay:0.2,
      onComplete: () => {
        launchConfetti(window.innerWidth/2, window.innerHeight/2, 80);
        launchHearts(window.innerWidth/2, window.innerHeight*0.7, 25);
        setTimeout(() => showWishesStage(), 2800);
      }
    }
  );
}

// ═══════════════════════════════════════════════
//  STAGE 6 — WISHES
// ═══════════════════════════════════════════════
function showWishesStage() {
  currentStage = 'wishes';
  stageGreeting.classList.remove('active');
  gsap.to(stageGreeting, { opacity:0, duration:0.4 });
  stageWishes.classList.add('active');
  gsap.fromTo(stageWishes, { opacity:0 }, { opacity:1, duration:0.5 });
  const cards = stageWishes.querySelectorAll('.wish-card');
  gsap.to(cards, { opacity:1, y:0, duration:0.6, stagger:0.12, ease:'back.out(1.5)', delay:0.2 });
  gsap.fromTo(proceedWishes,
    { opacity:0, y:20 },
    { opacity:1, y:0, duration:0.5, delay:0.2 + cards.length*0.12 + 0.3 }
  );
}

function setupWishes() {
  proceedWishes.addEventListener('click', () => showWishlistStage());
}

// ═══════════════════════════════════════════════
//  STAGE 7 — WISHLIST
// ═══════════════════════════════════════════════
function showWishlistStage() {
  currentStage = 'wishlist';
  stageWishes.classList.remove('active');
  gsap.to(stageWishes, { opacity:0, duration:0.4 });
  stageWishlist.classList.add('active');
  gsap.fromTo(stageWishlist, { opacity:0 }, { opacity:1, duration:0.5 });
  const cards = stageWishlist.querySelectorAll('.product-card');
  gsap.to(cards, { opacity:1, y:0, duration:0.65, stagger:0.1, ease:'back.out(1.4)', delay:0.2 });
  gsap.fromTo(proceedWishlist,
    { opacity:0, y:20 },
    { opacity:1, y:0, duration:0.5, delay:0.2 + cards.length*0.1 + 0.3 }
  );
}

function setupWishlist() {
  proceedWishlist.addEventListener('click', () => openQuestionPopup());
}

// ═══════════════════════════════════════════════
//  QUESTION POPUP — "Would you buy these?"
// ═══════════════════════════════════════════════
function setupQuestionPopup() {
  // X close button
  questionClose.addEventListener('click', closeQuestionPopup);

  // Close on backdrop click
  questionPopup.addEventListener('click', (e) => {
    if (e.target === questionPopup) closeQuestionPopup();
  });

  // YES button → pop out celebration
  yesBtnEl.addEventListener('click', handleYes);

  // NO button — runs away
  noBtnEl.addEventListener('mouseenter', runAway);
  noBtnEl.addEventListener('touchstart', (e) => {
    e.preventDefault();
    runAway();
  }, { passive:false });
  noBtnEl.addEventListener('click', handleNo);
}

function openQuestionPopup() {
  currentStage = 'question';
  questionPopup.classList.add('active');

  const card = questionPopup.querySelector('.popup-card');

  // Reset NO button position first
  gsap.set(noBtnEl, { x:0, y:0 });

  // Pop-in animation: scale from 0 with elastic bounce
  gsap.fromTo(card,
    { scale:0, opacity:0, rotation:-8 },
    { scale:1, opacity:1, rotation:0, duration:0.7, ease:'back.out(2)', delay:0.05 }
  );

  // Question emoji bounces
  gsap.fromTo(document.getElementById('question-emoji'),
    { y:-30, opacity:0 },
    { y:0, opacity:1, duration:0.5, ease:'bounce.out', delay:0.4 }
  );

  // Heading slides up
  gsap.fromTo(document.getElementById('question-popup-heading'),
    { y:20, opacity:0 },
    { y:0, opacity:1, duration:0.45, ease:'power3.out', delay:0.5 }
  );

  // Buttons pop in
  gsap.fromTo([yesBtnEl, noBtnEl],
    { scale:0, opacity:0 },
    { scale:1, opacity:1, duration:0.4, stagger:0.12, ease:'back.out(2)', delay:0.65 }
  );
}

function closeQuestionPopup() {
  const card = questionPopup.querySelector('.popup-card');
  gsap.to(card, {
    scale:0.7, opacity:0, duration:0.25, ease:'power2.in',
    onComplete: () => questionPopup.classList.remove('active')
  });
}

// ═══════════════════════════════════════════════
//  YES — celebration pop-out
// ═══════════════════════════════════════════════
function handleYes() {
  // 1. Close question popup with a fun spin-out
  const qCard = questionPopup.querySelector('.popup-card');
  gsap.to(qCard, {
    scale:0, rotation:20, opacity:0, duration:0.35, ease:'back.in(2)',
    onComplete: () => {
      questionPopup.classList.remove('active');
      // 2. Show celebration popup with pop-out burst
      showCelebrationPopup();
    }
  });
}

function showCelebrationPopup() {
  popupMsg.textContent = 'Yayyy! Thank you ❤️✨';
  document.querySelector('#celebration-popup .popup-card p').textContent = "You're the absolute best! 💝";

  celebrationPopup.classList.add('active');
  const card = celebrationPopup.querySelector('.popup-card');

  // Pop-OUT burst: starts tiny, overshoots, settles
  gsap.fromTo(card,
    { scale:0, opacity:0, rotation:-10 },
    { scale:1, opacity:1, rotation:0, duration:0.65, ease:'elastic.out(1.2, 0.5)' }
  );

  // Emoji spins in
  gsap.fromTo('#celebration-popup .popup-emoji',
    { rotation:-180, scale:0 },
    { rotation:0, scale:1, duration:0.6, ease:'back.out(2)', delay:0.2 }
  );

  // Burst confetti from center
  launchConfetti(window.innerWidth/2, window.innerHeight/2, 140);
  launchHearts(window.innerWidth/2, window.innerHeight/2, 50);
  spawnSparkles();

  // Repeat confetti waves
  setTimeout(() => launchConfetti(window.innerWidth*0.2, window.innerHeight*0.3, 60), 400);
  setTimeout(() => launchConfetti(window.innerWidth*0.8, window.innerHeight*0.3, 60), 700);
  setTimeout(() => launchHearts(window.innerWidth/2, window.innerHeight*0.6, 30), 900);
}

// ═══════════════════════════════════════════════
//  NO — runs away
// ═══════════════════════════════════════════════
function runAway() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const margin = 70;

  let newX = (Math.random()-0.5) * (vw - margin*2);
  let newY = (Math.random()-0.5) * (vh - margin*2);

  // Clamp inside viewport
  newX = Math.max(-vw/2 + margin, Math.min(vw/2 - margin, newX));
  newY = Math.max(-vh/2 + margin, Math.min(vh/2 - margin, newY));

  gsap.to(noBtnEl, { x:newX, y:newY, duration:0.22, ease:'power3.out' });
}

function handleNo() {
  // Flash "Nice try" text briefly on the button, then run
  const orig = noBtnEl.textContent;
  noBtnEl.textContent = 'Nice try 😜';
  setTimeout(() => { noBtnEl.textContent = orig; }, 900);
  runAway();
}

// ═══════════════════════════════════════════════
//  CELEBRATION POPUP CLOSE
// ═══════════════════════════════════════════════
function setupCelebrationPopup() {
  popupClose.addEventListener('click', () => {
    const card = celebrationPopup.querySelector('.popup-card');
    gsap.to(card, {
      scale:1.15, opacity:0, duration:0.3, ease:'power2.in',
      onComplete: () => celebrationPopup.classList.remove('active')
    });
    launchConfetti(window.innerWidth/2, window.innerHeight/2, 60);
    launchHearts(window.innerWidth/2, window.innerHeight/2, 20);
  });
}

// ═══════════════════════════════════════════════
//  CONFETTI
// ═══════════════════════════════════════════════
function launchConfetti(cx, cy, count) {
  const colors = ['#C2185B','#FF8FB1','#FFD6E7','#FF4DA6','#FFD700','#00E5FF','#69F0AE','#FFFFFF'];
  const shapes = ['circle','square','triangle'];
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    const size  = Math.random()*10+6;
    const color = colors[Math.floor(Math.random()*colors.length)];
    const shape = shapes[Math.floor(Math.random()*shapes.length)];
    el.style.cssText = `
      left:${cx}px;top:${cy}px;
      width:${size}px;height:${size}px;
      background:${color};
      border-radius:${shape==='circle'?'50%':'2px'};
      clip-path:${shape==='triangle'?'polygon(50% 0%,0% 100%,100% 100%)':'none'};
    `;
    confettiContainer.appendChild(el);
    const angle = Math.random()*Math.PI*2;
    const dist  = Math.random()*320+100;
    gsap.to(el, {
      x: Math.cos(angle)*dist,
      y: Math.sin(angle)*dist + Math.random()*200,
      rotation: Math.random()*720-360,
      opacity:0,
      duration: Math.random()*1.5+1,
      ease:'power2.out',
      delay: Math.random()*0.3,
      onComplete: () => el.remove()
    });
  }
}

// ═══════════════════════════════════════════════
//  HEARTS
// ═══════════════════════════════════════════════
function launchHearts(cx, cy, count) {
  const emojis = ['❤️','💖','💗','💓','💝','💕','🩷'];
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'heart-float';
    el.textContent = emojis[Math.floor(Math.random()*emojis.length)];
    el.style.cssText = `
      left:${cx+(Math.random()-0.5)*200}px;
      top:${cy+(Math.random()-0.5)*100}px;
      font-size:${Math.random()*1.5+0.8}rem;
      animation-duration:${Math.random()*2+1.5}s;
      animation-delay:${Math.random()*0.6}s;
    `;
    heartsContainer.appendChild(el);
    setTimeout(() => el.remove(), 4500);
  }
}

// ═══════════════════════════════════════════════
//  SPARKLES
// ═══════════════════════════════════════════════
function spawnSparkles() {
  const emojis = ['✨','⭐','💫','🌟','✦'];
  for (let i = 0; i < 22; i++) {
    const el = document.createElement('div');
    el.style.cssText = `
      position:fixed;left:${Math.random()*100}vw;top:${Math.random()*100}vh;
      font-size:${Math.random()*1.5+0.8}rem;pointer-events:none;z-index:6000;opacity:0;
    `;
    el.textContent = emojis[Math.floor(Math.random()*emojis.length)];
    document.body.appendChild(el);
    gsap.fromTo(el,
      { opacity:0, scale:0.3 },
      { opacity:1, scale:1.4, duration:0.4, delay:Math.random()*0.6,
        yoyo:true, repeat:3, ease:'power2.inOut',
        onComplete: () => el.remove() }
    );
  }
}
