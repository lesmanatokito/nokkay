/* ===========================
   BIRTHDAY — MAIN JS
   =========================== */

// ── Page Navigation ──
let currentPage = 1;
const totalPages = 7;

function goToPage(n) {
  const prev = document.getElementById('page' + currentPage);
  const next = document.getElementById('page' + n);
  if (!next) return;

  prev.classList.add('exit');
  setTimeout(() => {
    prev.classList.remove('active', 'exit');
  }, 800);

  next.classList.add('active');
  currentPage = n;

  // Trigger page-specific init
  if (n === 4) initPage4();
  if (n === 7) initPage7();
}

// ── Floating Hearts Background ──
function createFloatingHearts() {
  const bg = document.querySelector('.hearts-bg');
  const hearts = ['💕', '💗', '💖', '🌸', '✨', '💝', '🌷'];
  for (let i = 0; i < 18; i++) {
    const h = document.createElement('div');
    h.className = 'heart-float';
    h.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    h.style.left = Math.random() * 100 + '%';
    h.style.fontSize = (0.8 + Math.random() * 1.2) + 'rem';
    h.style.animationDuration = (6 + Math.random() * 8) + 's';
    h.style.animationDelay = (Math.random() * 8) + 's';
    bg.appendChild(h);
  }
}

// ── Countdown ──
function initCountdown() {
  // Set your birthday target here: new Date('YYYY-MM-DD')
  const target = new Date('2025-07-15T00:00:00'); // ← GANTI TANGGAL DI SINI

  function update() {
    const now  = new Date();
    const diff = target - now;

    if (diff <= 0) {
      document.getElementById('cd-days').textContent  = '0';
      document.getElementById('cd-hours').textContent = '0';
      document.getElementById('cd-mins').textContent  = '0';
      document.getElementById('cd-secs').textContent  = '0';
      return;
    }

    const days  = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins  = Math.floor((diff % 3600000) / 60000);
    const secs  = Math.floor((diff % 60000) / 1000);

    document.getElementById('cd-days').textContent  = days;
    document.getElementById('cd-hours').textContent = hours;
    document.getElementById('cd-mins').textContent  = mins;
    document.getElementById('cd-secs').textContent  = secs;
  }

  update();
  setInterval(update, 1000);
}

// ── Gift Box ──
function initGift() {
  const container = document.getElementById('gift-container');
  container.addEventListener('click', function () {
    if (this.classList.contains('opened')) return;
    this.classList.add('opened');

    // Spawn particles
    const colors = ['#FF6BAE', '#FFD700', '#FF4DA6', '#FFB3D1', '#C2185B'];
    const particleWrap = this.querySelector('.gift-particles');
    for (let i = 0; i < 16; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      const angle = (i / 16) * 2 * Math.PI;
      const dist  = 60 + Math.random() * 60;
      p.style.background = colors[Math.floor(Math.random() * colors.length)];
      p.style.setProperty('--tx', `translate(${Math.cos(angle)*dist}px, ${Math.sin(angle)*dist - 80}px)`);
      p.style.animationDelay = (Math.random() * 0.2) + 's';
      particleWrap.appendChild(p);
    }

    // Auto advance to page 3 after animation
    setTimeout(() => goToPage(3), 1400);
  });
}

// ── Page 4: Scrolling Text ──
function initPage4() {
  const scrollEl = document.getElementById('scroll-message');

  // Reset & jalankan ulang animasi scroll setiap halaman dibuka
  scrollEl.style.animation = 'none';
  scrollEl.style.transform = 'translateX(100vw)';
  void scrollEl.offsetWidth;
  scrollEl.style.transform = '';
  scrollEl.style.animation = 'scrollText 20s linear 0.2s 1 forwards';

  // Tombol langsung muncul — tidak perlu menunggu teks selesai
}

// ── Page 7: Candles + Blow ──
let candlesOut = false;

function initPage7() {
  candlesOut = false;
  // Reset flame visibility
  document.querySelectorAll('.candle-flame').forEach(f => {
    f.style.opacity = '1';
  });
  document.querySelector('.blow-instruction').textContent = 'Tekan tombol untuk meniup lilin! 🎂';
}

function blowCandles() {
  if (candlesOut) return;
  candlesOut = true;

  const flames = document.querySelectorAll('.candle-flame');
  flames.forEach((flame, i) => {
    setTimeout(() => {
      // Smoke puff
      const smoke = document.createElement('div');
      smoke.className = 'smoke';
      smoke.style.width  = '10px';
      smoke.style.height = '10px';
      smoke.style.left   = flame.getAttribute('cx') - 5 + 'px';
      smoke.style.top    = flame.getAttribute('cy') - 5 + 'px';
      flame.closest('svg').parentElement.appendChild(smoke);
      setTimeout(() => smoke.remove(), 1600);
      // Hide flame
      flame.style.transition = 'opacity 0.4s';
      flame.style.opacity = '0';
    }, i * 200);
  });

  document.querySelector('.blow-instruction').textContent = '🎉 Selamat Ulang Tahun! 🎉';
  document.querySelector('.blow-btn').textContent = '🎂 Lilin Sudah Ditiup!';
  document.querySelector('.blow-btn').disabled = true;

  // Launch confetti
  setTimeout(launchConfetti, 800);

  // Tampilkan tombol WhatsApp setelah confetti
  setTimeout(() => {
    const waBtn = document.getElementById('wa-btn');
    if (waBtn) waBtn.classList.add('show');
  }, 1400);
}

function launchConfetti() {
  const colors = ['#FF6BAE', '#FFD700', '#FF4DA6', '#FFB3D1', '#C2185B', '#FFF', '#A8EDEA'];
  for (let i = 0; i < 80; i++) {
    const c = document.createElement('div');
    c.className = 'confetti-piece';
    c.style.background = colors[Math.floor(Math.random() * colors.length)];
    c.style.left = Math.random() * 100 + 'vw';
    c.style.top  = '-10px';
    c.style.width  = (6 + Math.random() * 8) + 'px';
    c.style.height = (6 + Math.random() * 8) + 'px';
    c.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    c.style.animationDuration  = (1.5 + Math.random() * 2) + 's';
    c.style.animationDelay     = (Math.random() * 1) + 's';
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 4000);
  }
}

// ── Init ──
document.addEventListener('DOMContentLoaded', () => {
  createFloatingHearts();
  initCountdown();
  initGift();
  document.getElementById('page1').classList.add('active');
});