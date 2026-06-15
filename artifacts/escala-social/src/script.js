/* ============================================================
   ESCALA SOCIAL — JavaScript
   ============================================================ */

/* ---- Balance ---- */
let balance = 0.00;

function formatBalance(value) {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
  });
}

function updateBalanceDisplay() {
  const el = document.getElementById('balanceValue');
  if (el) el.textContent = formatBalance(balance);
}

/* Expose for future integrations */
window.escala = {
  addBalance(amount) {
    balance += amount;
    updateBalanceDisplay();
  },
  setBalance(amount) {
    balance = amount;
    updateBalanceDisplay();
  },
  getBalance() {
    return balance;
  }
};

/* ---- Modal ---- */
function openModal() {
  document.getElementById('modalOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

/* ---- Header scroll effect ---- */
function onScroll() {
  const header = document.getElementById('header');
  if (!header) return;
  if (window.scrollY > 10) {
    header.style.background = 'rgba(255,255,255,0.09)';
  } else {
    header.style.background = 'rgba(255,255,255,0.06)';
  }
}

/* ---- Social Proof ---- */
const socialProofs = [
  { name: 'Ana Paula Ribeiro',    time: '2h',  action: 'curtidas',    phrase: 'Comprou <strong>curtidas</strong> para sua publicação' },
  { name: 'Carlos Eduardo Lima',  time: '4h',  action: 'seguidores',  phrase: 'Comprou <strong>seguidores</strong> para seu perfil no Instagram' },
  { name: 'Fernanda Souza',       time: '1h',  action: 'reels',       phrase: 'Comprou <strong>visualizações</strong> para seu Reels' },
  { name: 'Rafael Oliveira',      time: '3h',  action: 'inscritos',   phrase: 'Comprou <strong>inscritos</strong> para seu perfil no YouTube' },
  { name: 'Juliana Martins',      time: '5h',  action: 'comentários', phrase: 'Comprou <strong>comentários</strong> para seu perfil no Instagram' },
  { name: 'Thiago Alves',         time: '6h',  action: 'curtidas',    phrase: 'Comprou <strong>curtidas</strong> para sua publicação' },
  { name: 'Mariana Costa',        time: '2h',  action: 'seguidores',  phrase: 'Comprou <strong>seguidores</strong> para seu perfil no Instagram' },
  { name: 'Lucas Ferreira',       time: '8h',  action: 'reels',       phrase: 'Comprou <strong>visualizações</strong> para seu Reels' },
  { name: 'Camila Pereira',       time: '1h',  action: 'inscritos',   phrase: 'Comprou <strong>inscritos</strong> para seu perfil no YouTube' },
  { name: 'Bruno Nascimento',     time: '7h',  action: 'curtidas',    phrase: 'Comprou <strong>curtidas</strong> para sua publicação' },
  { name: 'Larissa Gomes',        time: '3h',  action: 'comentários', phrase: 'Comprou <strong>comentários</strong> para seu perfil no Instagram' },
  { name: 'Diego Rodrigues',      time: '9h',  action: 'seguidores',  phrase: 'Comprou <strong>seguidores</strong> para seu perfil no Instagram' },
  { name: 'Priscila Carvalho',    time: '2h',  action: 'reels',       phrase: 'Comprou <strong>visualizações</strong> para seu Reels' },
  { name: 'Henrique Santos',      time: '5h',  action: 'curtidas',    phrase: 'Comprou <strong>curtidas</strong> para sua publicação' },
  { name: 'Isabela Mendes',       time: '4h',  action: 'inscritos',   phrase: 'Comprou <strong>inscritos</strong> para seu perfil no YouTube' },
  { name: 'Vinícius Araújo',      time: '6h',  action: 'comentários', phrase: 'Comprou <strong>comentários</strong> para seu perfil no Instagram' },
  { name: 'Letícia Barros',       time: '1h',  action: 'seguidores',  phrase: 'Comprou <strong>seguidores</strong> para seu perfil no Instagram' },
  { name: 'Gabriel Teixeira',     time: '3h',  action: 'reels',       phrase: 'Comprou <strong>visualizações</strong> para seu Reels' },
  { name: 'Natália Freitas',      time: '7h',  action: 'curtidas',    phrase: 'Comprou <strong>curtidas</strong> para sua publicação' },
  { name: 'Eduardo Pinto',        time: '2h',  action: 'inscritos',   phrase: 'Comprou <strong>inscritos</strong> para seu perfil no YouTube' },
];

function runSocialProof() {
  const toast   = document.getElementById('spToast');
  const nameEl  = document.getElementById('spName');
  const timeEl  = document.getElementById('spTime');
  const bodyEl  = document.getElementById('spBody');
  if (!toast) return;

  let index = 0;

  function showNext() {
    const entry = socialProofs[index % socialProofs.length];
    index++;

    nameEl.textContent  = entry.name;
    timeEl.textContent  = entry.time;
    bodyEl.innerHTML    = entry.phrase;

    /* Slide in */
    toast.classList.add('sp-visible');

    /* Hide after 3 seconds */
    setTimeout(() => {
      toast.classList.remove('sp-visible');
    }, 3000);
  }

  /* First show after 6 seconds, then every 10 seconds */
  setTimeout(() => {
    showNext();
    setInterval(showNext, 10000);
  }, 6000);
}

/* ---- Init ---- */
document.addEventListener('DOMContentLoaded', () => {
  updateBalanceDisplay();

  const btnDeposit = document.getElementById('btnDeposit');
  const modalClose = document.getElementById('modalClose');
  const modalBtnClose = document.getElementById('modalBtnClose');
  const modalOverlay = document.getElementById('modalOverlay');

  if (btnDeposit) btnDeposit.addEventListener('click', openModal);
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalBtnClose) modalBtnClose.addEventListener('click', closeModal);
  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  runSocialProof();

  /* Keyboard close */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  /* Carousel & Reviews — pause on touch/drag */
  document.querySelectorAll('.reviews-carousel-row').forEach((row) => {
    const track = row.querySelector('.reviews-track');
    if (!track) return;
    const pause  = () => { track.style.animationPlayState = 'paused'; };
    const resume = () => { track.style.animationPlayState = 'running'; };
    row.addEventListener('touchstart',  pause,  { passive: true });
    row.addEventListener('touchend',    resume, { passive: true });
    row.addEventListener('touchcancel', resume, { passive: true });
    row.addEventListener('mousedown',   pause);
    row.addEventListener('mouseup',     resume);
    row.addEventListener('mouseleave',  resume);
  });

  document.querySelectorAll('.carousel-row').forEach((row) => {
    const track = row.querySelector('.carousel-track');
    if (!track) return;

    const pause = () => { track.style.animationPlayState = 'paused'; };
    const resume = () => { track.style.animationPlayState = 'running'; };

    row.addEventListener('touchstart',  pause,  { passive: true });
    row.addEventListener('touchend',    resume, { passive: true });
    row.addEventListener('touchcancel', resume, { passive: true });
    row.addEventListener('mousedown',   pause);
    row.addEventListener('mouseup',     resume);
    row.addEventListener('mouseleave',  resume);
  });

  /* Network labels & link placeholders */
  const networkLabels = {
    instagram: 'Instagram', tiktok: 'TikTok', facebook: 'Facebook',
    youtube: 'YouTube', threads: 'Threads', kwai: 'Kwai',
    x: 'X (Twitter)', spotify: 'Spotify', pinterest: 'Pinterest',
    discord: 'Discord', linkedin: 'LinkedIn', telegram: 'Telegram',
  };

  const networkPlaceholders = {
    instagram: 'https://instagram.com/seuperfil',
    tiktok:    'https://tiktok.com/@seuperfil',
    facebook:  'https://facebook.com/seuperfil',
    youtube:   'https://youtube.com/@seucanal',
    threads:   'https://threads.net/@seuperfil',
    kwai:      'https://kwai.com/@seuperfil',
    x:         'https://x.com/seuperfil',
    spotify:   'https://open.spotify.com/artist/...',
    pinterest: 'https://pinterest.com/seuperfil',
    discord:   'https://discord.gg/seuservidor',
    linkedin:  'https://linkedin.com/in/seuperfil',
    telegram:  'https://t.me/seuperfil',
  };

  /* Carousel — single-select network */
  let selectedNetId = 'instagram';

  function selectNetwork(id) {
    selectedNetId = id;
    document.querySelectorAll('.net-item').forEach((el) => {
      el.classList.toggle('selected', el.dataset.id === id);
    });
    const input = document.getElementById('svcLinkInput');
    if (input) {
      input.placeholder = networkPlaceholders[id] || 'https://...';
    }
  }

  /* Pre-select Instagram on load */
  selectNetwork('instagram');

  document.querySelectorAll('.net-item').forEach((item) => {
    item.addEventListener('click', () => {
      selectNetwork(item.dataset.id);
    });
  });

  /* ---- Quantity / Price calculator ---- */
  const PRICE_PER_UNIT = {
    'seguidores-global': 0.002,
    'seguidores-brasil': 0.0099,
    'curtidas-global':   0.001,
  };

  const DEFAULT_QTY = {
    'seguidores-global': 5000,
    'seguidores-brasil': 1000,
    'curtidas-global':   5000,
  };

  let currentSvc = 'seguidores-global';

  function formatQty(n) {
    return Number(n).toLocaleString('pt-BR');
  }

  function formatPrice(value) {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2 });
  }

  function parseQty(str) {
    return parseInt(String(str).replace(/\./g, '').replace(/[^\d]/g, ''), 10) || 0;
  }

  function formatQtyDisplay(n) {
    return Number(n).toLocaleString('pt-BR');
  }

  function updatePrice() {
    const input   = document.getElementById('svcQtyInput');
    const display = document.getElementById('svcPriceDisplay');
    if (!input || !display) return;
    const qty  = Math.max(0, parseQty(input.value));
    const rate = PRICE_PER_UNIT[currentSvc] ?? 0;
    display.textContent = formatPrice(qty * rate);
  }

  function applySvcPricing(svcId) {
    currentSvc = svcId;
    const input = document.getElementById('svcQtyInput');
    const block = document.getElementById('svcQtyBlock');
    if (!input || !block) return;

    if (PRICE_PER_UNIT[svcId] !== undefined) {
      block.style.display = 'flex';
      const def = DEFAULT_QTY[svcId] ?? 5000;
      input.value = formatQtyDisplay(def);
      updatePrice();
    } else {
      block.style.display = 'none';
    }
  }

  const qtyInput = document.getElementById('svcQtyInput');
  if (qtyInput) {
    qtyInput.addEventListener('input', (e) => {
      const raw     = e.target.value.replace(/\./g, '').replace(/[^\d]/g, '');
      const num     = parseInt(raw, 10) || 0;
      const cursor  = e.target.selectionStart;
      const oldLen  = e.target.value.length;
      e.target.value = num > 0 ? formatQtyDisplay(num) : '';
      const newLen  = e.target.value.length;
      e.target.setSelectionRange(cursor + (newLen - oldLen), cursor + (newLen - oldLen));
      updatePrice();
    });
  }

  /* Service type — single-select */
  document.querySelectorAll('.svc-item').forEach((item) => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.svc-item').forEach((el) => el.classList.remove('selected'));
      item.classList.add('selected');
      applySvcPricing(item.dataset.svc);
    });
  });

  /* Init with default service */
  applySvcPricing('seguidores-global');
});
