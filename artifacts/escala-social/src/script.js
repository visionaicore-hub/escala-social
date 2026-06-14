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

  /* Keyboard close */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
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
