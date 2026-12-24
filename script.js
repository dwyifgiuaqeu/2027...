(() => {
  const SENDER_NAME = 'Durgesh Tiwari';
  const PHOTO_CANDIDATES = [
    'assets/my-photo.jpeg',
    'assets/my-photo.jpg',
    'assets/my-photo.png',
    'assets/my-photo.webp',
  ];

  // --------------------------------------------
  // 1. Dynamic Recipient Name (?name=Rahul, ?to=Rahul, or #rahul)
  // --------------------------------------------
  function formatName(raw) {
    if (!raw) return 'Friend';
    let decoded = raw;
    try {
      decoded = decodeURIComponent(raw);
    } catch {
      decoded = raw;
    }
    const clean = decoded
      .replace(/[-_+]+/g, ' ')
      .replace(/[^a-zA-Z0-9\s.'']/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 32);

    if (!clean) return 'Friend';
    return clean
      .split(' ')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join(' ');
  }

  const params = new URLSearchParams(window.location.search);
  const hashName = window.location.hash ? window.location.hash.replace(/^#/, '') : '';
  const rawRecipient = params.get('name') || params.get('to') || hashName;
  const recipientName = formatName(rawRecipient);

  const recipientEl = document.getElementById('recipient-name');
  if (recipientEl) recipientEl.textContent = recipientName;

  if (rawRecipient) {
    document.title = `Happy New Year 2027 ${recipientName} | Best Wishes from ${SENDER_NAME}`;
  }

  // --------------------------------------------
  // 2. Auto-fallback Sender Photo loader
  // --------------------------------------------
  const photoEl = document.getElementById('sender-photo');
  const fallbackEl = document.getElementById('photo-fallback');
  let photoIdx = 0;

  if (photoEl) {
    photoEl.addEventListener('error', () => {
      photoIdx += 1;
      if (photoIdx < PHOTO_CANDIDATES.length) {
        photoEl.src = PHOTO_CANDIDATES[photoIdx];
      } else {
        photoEl.hidden = true;
        if (fallbackEl) fallbackEl.hidden = false;
      }
    });
  }

  // --------------------------------------------
  // 3. Share Button (Native Share on mobile, WhatsApp fallback on desktop)
  // --------------------------------------------
  const shareBtn = document.getElementById('share-btn');
  if (shareBtn) {
    shareBtn.addEventListener('click', async (e) => {
      e.stopPropagation();
      const url = window.location.href;
      const text = `Hey ${recipientName}! Happy New Year 2027 from ${SENDER_NAME}. Open this link: ${url}`;

      if (typeof navigator.share === 'function') {
        try {
          await navigator.share({
            title: `Happy New Year 2027 | Best Wishes from ${SENDER_NAME}`,
            text: `Hey ${recipientName}! Happy New Year 2027 from ${SENDER_NAME}.`,
            url,
          });
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return;
        }
      }

      window.open(
        `https://wa.me/?text=${encodeURIComponent(text)}`,
        '_blank',
        'noopener,noreferrer'
      );
    });
  }

  // --------------------------------------------
  // 4. Optional Background Music (assets/music.mp3)
  // --------------------------------------------
  const audio = document.getElementById('bg-music');
  const musicBtn = document.getElementById('music-btn');
  const iconOn = document.getElementById('music-icon-on');
  const iconOff = document.getElementById('music-icon-off');
  let musicAvailable = false;
  let musicStarted = false;

  if (audio && musicBtn) {
    audio.volume = 0.45;
    // Check cleanly whether assets/music.mp3 exists before showing the button
    fetch('assets/music.mp3', { method: 'HEAD' })
      .then((res) => {
        if (res.ok) {
          musicAvailable = true;
          musicBtn.hidden = false;
        }
      })
      .catch(() => {
        // Music file is optional; keep button hidden quietly
      });

    const syncIcon = () => {
      const playing = !audio.paused && !audio.muted;
      if (iconOn) iconOn.hidden = !playing;
      if (iconOff) iconOff.hidden = playing;
    };

    musicBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!musicAvailable) return;
      if (audio.paused) {
        audio.muted = false;
        audio.play().then(syncIcon).catch(() => {});
      } else {
        audio.muted = !audio.muted;
        syncIcon();
      }
    });

    // Gentle start on first tap anywhere if user added assets/music.mp3
    window.addEventListener(
      'pointerdown',
      () => {
        if (musicAvailable && !musicStarted && audio.paused) {
          musicStarted = true;
          audio.play().then(syncIcon).catch(() => {});
        }
      },
      { once: true }
    );
  }

  // --------------------------------------------
  // 5. Realistic Multi-Shell Champagne Gold Fireworks Canvas
  // --------------------------------------------
  const reducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = document.getElementById('fireworks-canvas');
  if (!canvas || reducedMotion) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const SHELL_THEMES = [
    { primary: '#f3d285', secondary: '#fff3cc', core: '#ffffff' },
    { primary: '#e8b658', secondary: '#ffdf9e', core: '#fff9e6' },
    { primary: '#dce6f5', secondary: '#f0cf82', core: '#ffffff' },
    { primary: '#e8b0a8', secondary: '#ffe3c9', core: '#fff7f0' },
    { primary: '#bfd6f2', secondary: '#ffffff', core: '#ffffff' },
    { primary: '#d4af63', secondary: '#ffeaad', core: '#fffbe8' },
  ];

  let width = window.innerWidth;
  let height = window.innerHeight;
  let isMobile = width < 768;
  let dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
  let maxSparks = isMobile ? 320 : 560;

  function resize(forceClear = false) {
    const nextW = window.innerWidth;
    const nextH = window.innerHeight;
    const widthChanged = nextW !== width;
    width = nextW;
    height = nextH;
    isMobile = width < 768;
    dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
    maxSparks = isMobile ? 320 : 560;

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (forceClear || widthChanged) {
      ctx.fillStyle = '#02040b';
      ctx.fillRect(0, 0, width, height);
    }
  }
  resize(true);

  const stars = Array.from({ length: isMobile ? 55 : 95 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height * 0.85,
    r: Math.random() * 1.15 + 0.3,
    alpha: Math.random() * 0.5 + 0.15,
    phase: Math.random() * Math.PI * 2,
    speed: Math.random() * 1.1 + 0.4,
  }));

  const dust = Array.from({ length: isMobile ? 18 : 30 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 1.6 + 0.5,
    vx: (Math.random() - 0.5) * 0.25,
    vy: -(Math.random() * 0.22 + 0.08),
    phase: Math.random() * Math.PI * 2,
    color: Math.random() > 0.35 ? '#f3d285' : '#dce6f5',
  }));

  const rockets = [];
  const sparks = [];
  const blooms = [];

  const pickTheme = () => SHELL_THEMES[Math.floor(Math.random() * SHELL_THEMES.length)];

  function createShellBurst(x, y, forcedTheme = null, forceBig = false) {
    const theme = forcedTheme || pickTheme();
    const roll = Math.random();
    const type =
      roll < 0.28 ? 'willow' : roll < 0.58 ? 'peony' : roll < 0.82 ? 'chrysanthemum' : 'palm';
    const scale = (isMobile ? 0.82 : 1.08) * (forceBig ? 1.2 : 1);

    blooms.push({
      x,
      y,
      r: (isMobile ? 95 : 145) * (forceBig ? 1.25 : 1),
      maxR: (isMobile ? 220 : 340) * (forceBig ? 1.3 : 1),
      color: theme.primary,
      alpha: 0.25,
      decay: 0.012,
    });
    blooms.push({
      x,
      y,
      r: 22,
      maxR: 90,
      color: '#ffffff',
      alpha: 0.5,
      decay: 0.065,
    });

    if (type === 'willow') {
      const count = isMobile ? 54 : 84;
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (Math.random() * 2.8 + 1.2) * scale;
        sparks.push({
          x, y, prevX: x, prevY: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.35,
          color: i % 4 === 0 ? '#fff5cc' : '#f3d285',
          alpha: 1,
          decay: Math.random() * 0.0055 + 0.0045,
          gravity: 0.052,
          drag: 0.972,
          size: Math.random() * 1.4 + 1.1,
          strobe: Math.random() > 0.65,
          phase: Math.random() * Math.PI * 2,
          crackle: Math.random() > 0.88,
        });
      }
      return;
    }

    if (type === 'peony') {
      const outer = isMobile ? 46 : 72;
      for (let i = 0; i < outer; i++) {
        const angle = (Math.PI * 2 * i) / outer + (Math.random() - 0.5) * 0.06;
        const speed = (3.4 + Math.random() * 0.55) * scale;
        sparks.push({
          x, y, prevX: x, prevY: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: theme.primary,
          alpha: 1,
          decay: Math.random() * 0.009 + 0.008,
          gravity: 0.036,
          drag: 0.964,
          size: Math.random() * 1.5 + 1.3,
          strobe: Math.random() > 0.72,
          phase: Math.random() * Math.PI * 2,
          crackle: false,
        });
      }
      const inner = isMobile ? 22 : 34;
      for (let i = 0; i < inner; i++) {
        const angle = (Math.PI * 2 * i) / inner + (Math.random() - 0.5) * 0.14;
        const speed = (1.6 + Math.random() * 0.5) * scale;
        sparks.push({
          x, y, prevX: x, prevY: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: theme.secondary,
          alpha: 1,
          decay: Math.random() * 0.011 + 0.01,
          gravity: 0.032,
          drag: 0.962,
          size: Math.random() * 1.4 + 1.1,
          strobe: true,
          phase: Math.random() * Math.PI * 2,
          crackle: false,
        });
      }
      return;
    }

    if (type === 'palm') {
      const fronds = isMobile ? 14 : 20;
      for (let i = 0; i < fronds; i++) {
        const angle = (Math.PI * 2 * i) / fronds + (Math.random() - 0.5) * 0.12;
        const speed = (Math.random() * 1.6 + 2.8) * scale;
        sparks.push({
          x, y, prevX: x, prevY: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: theme.core,
          alpha: 1,
          decay: Math.random() * 0.008 + 0.007,
          gravity: 0.048,
          drag: 0.968,
          size: 2.3,
          strobe: false,
          phase: 0,
          crackle: true,
          secondaryColor: theme.primary,
        });
      }
      return;
    }

    const count = isMobile ? 54 : 84;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16;
      const speed = (Math.random() * 3.8 + 1.0) * scale;
      sparks.push({
        x, y, prevX: x, prevY: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: Math.random() > 0.25 ? theme.primary : theme.secondary,
        alpha: 1,
        decay: Math.random() * 0.0085 + 0.007,
        gravity: 0.04,
        drag: 0.966,
        size: Math.random() * 1.5 + 1.15,
        strobe: Math.random() > 0.78,
        phase: Math.random() * Math.PI * 2,
        crackle: false,
      });
    }
  }

  function launchRocket(targetX, targetY) {
    const startX =
      targetX !== undefined
        ? targetX + (Math.random() - 0.5) * 45
        : width * (0.1 + Math.random() * 0.8);
    const goalY =
      targetY !== undefined ? targetY : height * (0.12 + Math.random() * 0.42);
    rockets.push({
      x: startX,
      y: height + 10,
      prevX: startX,
      prevY: height + 10,
      vx: (Math.random() - 0.5) * 1.6,
      vy: -(8.8 + Math.random() * 4.2),
      wobblePhase: Math.random() * Math.PI * 2,
      targetY: goalY,
      theme: pickTheme(),
      isBig: Math.random() > 0.62,
    });
  }

  // Opening salvo
  launchRocket(width * 0.18, height * 0.32);
  launchRocket(width * 0.82, height * 0.3);
  window.setTimeout(() => {
    createShellBurst(width * 0.22, height * 0.28, SHELL_THEMES[0], true);
    createShellBurst(width * 0.78, height * 0.34, SHELL_THEMES[1], true);
  }, 280);
  window.setTimeout(() => {
    createShellBurst(width * 0.5, height * 0.22, SHELL_THEMES[2], true);
  }, 760);

  function scheduleNext() {
    const delay = 520 + Math.random() * 780;
    window.setTimeout(() => {
      const volley = Math.random() > 0.7 ? 2 : 1;
      for (let i = 0; i < volley; i++) launchRocket();
      scheduleNext();
    }, delay);
  }
  scheduleNext();

  function animate(now) {
    const t = now * 0.001;
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = 'rgba(2, 4, 11, 0.17)';
    ctx.fillRect(0, 0, width, height);

    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const twinkle = 0.55 + 0.45 * Math.sin(t * s.speed + s.phase);
      ctx.fillStyle = `rgba(225, 238, 255, ${(s.alpha * twinkle).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalCompositeOperation = 'lighter';

    for (let i = blooms.length - 1; i >= 0; i--) {
      const b = blooms[i];
      b.r += (b.maxR - b.r) * 0.07;
      b.alpha -= b.decay;
      if (b.alpha <= 0.005) {
        blooms.splice(i, 1);
        continue;
      }
      const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
      grad.addColorStop(0, b.color);
      grad.addColorStop(0.35, b.color);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = b.alpha;
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.prevX = r.x;
      r.prevY = r.y;
      r.x += r.vx + Math.sin(t * 14 + r.wobblePhase) * 0.35;
      r.y += r.vy;
      r.vy *= 0.986;

      ctx.beginPath();
      ctx.moveTo(r.prevX, r.prevY);
      ctx.lineTo(r.x, r.y);
      ctx.strokeStyle = r.theme.primary;
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.shadowColor = r.theme.primary;
      ctx.shadowBlur = 14;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(r.x, r.y, 2, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();

      if (Math.random() > 0.45) {
        sparks.push({
          x: r.x, y: r.y, prevX: r.x, prevY: r.y,
          vx: (Math.random() - 0.5) * 0.45,
          vy: Math.random() * 0.9,
          color: '#ffd984',
          alpha: 0.75,
          decay: 0.04,
          gravity: 0.02,
          drag: 0.95,
          size: 1.1,
          strobe: false,
          phase: 0,
          crackle: false,
        });
      }

      if (r.y <= r.targetY || r.vy >= -2.1) {
        createShellBurst(r.x, r.y, r.theme, r.isBig);
        rockets.splice(i, 1);
      }
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.prevX = s.x;
      s.prevY = s.y;
      s.vx *= s.drag;
      s.vy *= s.drag;
      s.vy += s.gravity;
      s.x += s.vx;
      s.y += s.vy;
      s.alpha -= s.decay;

      if (s.crackle && s.alpha < 0.38 && s.alpha > 0.28) {
        const miniColor = s.secondaryColor || '#fff2b2';
        for (let k = 0; k < 4; k++) {
          const a = Math.random() * Math.PI * 2;
          const sp = Math.random() * 1.4 + 0.5;
          sparks.push({
            x: s.x, y: s.y, prevX: s.x, prevY: s.y,
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp,
            color: miniColor,
            alpha: 0.85,
            decay: 0.032,
            gravity: 0.035,
            drag: 0.94,
            size: 1.1,
            strobe: true,
            phase: Math.random() * Math.PI * 2,
            crackle: false,
          });
        }
        s.crackle = false;
      }

      if (s.alpha <= 0.02) {
        sparks.splice(i, 1);
        continue;
      }

      const flicker = s.strobe ? 0.45 + 0.55 * Math.sin(t * 28 + s.phase) : 1;
      ctx.globalAlpha = Math.max(0, s.alpha * flicker);
      ctx.beginPath();
      ctx.moveTo(s.prevX, s.prevY);
      ctx.lineTo(s.x, s.y);
      ctx.strokeStyle = s.color;
      ctx.lineWidth = s.size;
      ctx.lineCap = 'round';
      ctx.shadowColor = s.color;
      ctx.shadowBlur = s.size > 1.7 ? 12 : 7;
      ctx.stroke();
    }

    ctx.shadowBlur = 0;
    for (let i = 0; i < dust.length; i++) {
      const d = dust[i];
      d.x += d.vx + Math.sin(t * 0.7 + d.phase) * 0.12;
      d.y += d.vy;
      if (d.y < -8) {
        d.y = height + 8;
        d.x = Math.random() * width;
      }
      ctx.globalAlpha = 0.14 + 0.12 * Math.sin(t * 1.6 + d.phase);
      ctx.fillStyle = d.color;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (sparks.length > maxSparks) {
      sparks.splice(0, sparks.length - maxSparks);
    }

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
    window.requestAnimationFrame(animate);
  }

  window.requestAnimationFrame(animate);
  window.addEventListener('resize', () => resize(false), { passive: true });
  window.addEventListener('pointerdown', (e) => {
    if (e.target && typeof e.target.closest === 'function' && e.target.closest('button, a')) {
      return;
    }
    createShellBurst(e.clientX, e.clientY, pickTheme(), true);
  });
})();
