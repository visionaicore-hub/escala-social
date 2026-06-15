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

  /* Carousel — pause on touch/drag */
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

  /* Carousel — click to select */
  const selectedIds = new Set();

  document.querySelectorAll('.net-item').forEach((item) => {
    item.addEventListener('click', () => {
      const id = item.dataset.id;
      const isSelected = item.classList.contains('selected');

      /* Toggle all items sharing this data-id (original + duplicate) */
      document.querySelectorAll(`.net-item[data-id="${id}"]`).forEach((el) => {
        if (isSelected) {
          el.classList.remove('selected');
        } else {
          el.classList.add('selected');
        }
      });

      if (isSelected) {
        selectedIds.delete(id);
      } else {
        selectedIds.add(id);
      }
    });
  });
});
