/* ============================================================
   ESCALA SOCIAL — JavaScript
   ============================================================ */

/* ---- Balance ---- */
let balance = 0.00;

/* ---- Deposit Flow Control ---- */
let isDepositFlow = false; // Flag para controlar se é fluxo de depósito
let depositAmount = 0; // Valor do depósito selecionado

/* ---- Current Service (global scope for checkout) ---- */
let currentSvc = 'seguidores-global';
let currentNetwork = 'instagram'; // Rede social selecionada

/* ---- Price Configuration (global scope) ---- */
// Preços para Instagram
const INSTAGRAM_PRICES = {
  'seguidores-global':   0.002,      // R$ 0,002 por seguidor
  'seguidores-brasil':   0.0099,     // R$ 0,0099 por seguidor
  'curtidas-global':     0.001,      // R$ 0,001 por curtida
  'comentarios':         0.10,       // R$ 0,10 por comentário (50 comentários = R$ 5,00)
  'views-reels':         0.0005,     // R$ 0,0005 por view (10.000 views = R$ 5,00)
  'compartilhamentos':   0.005,      // R$ 0,005 por compartilhamento
};

// Preços para TikTok
const TIKTOK_PRICES = {
  'seguidores-global':   0.00198,    // R$ 9,90 / 5000 = 0.00198 por seguidor
  'seguidores-brasil':   0.01290,    // R$ 12,90 / 1000 = 0.01290 por seguidor
  'curtidas-global':     0.001,      // R$ 5,00 / 5000 = 0.001 por curtida
  'comentarios':         0.10,       // R$ 5,00 / 50 = 0.10 por comentário
  'views-reels':         0.0005,     // R$ 5,00 / 10000 = 0.0005 por view (renomeado para "Visualizações")
  'compartilhamentos':   0.01,       // R$ 5,00 / 500 = 0.01 por compartilhamento
};

// Preços dinâmicos baseados na rede selecionada
let PRICE_PER_UNIT = { ...INSTAGRAM_PRICES };

// Quantidades padrão para Instagram
const INSTAGRAM_DEFAULTS = {
  'seguidores-global':   5000,
  'seguidores-brasil':   1000,
  'curtidas-global':     5000,
  'comentarios':         50,
  'views-reels':         10000,
  'compartilhamentos':   1000,
};

// Quantidades padrão para TikTok
const TIKTOK_DEFAULTS = {
  'seguidores-global':   5000,       // 5k — Base R$ 9,90
  'seguidores-brasil':   1000,       // 1k — Base R$ 12,90
  'curtidas-global':     5000,       // 5k — Base R$ 5,00
  'comentarios':         50,         // 50 — Base R$ 5,00
  'views-reels':         10000,      // 10k — Base R$ 5,00
  'compartilhamentos':   500,        // 500 — Base R$ 5,00
};

// Quantidades padrão dinâmicas
let DEFAULT_QTY = { ...INSTAGRAM_DEFAULTS };

/* ---- Utility Functions (global scope) ---- */
function parseQty(str) {
  return parseInt(String(str).replace(/\./g, '').replace(/[^\d]/g, ''), 10) || 0;
}

function formatQtyDisplay(n) {
  return Number(n).toLocaleString('pt-BR');
}

function formatPrice(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2 });
}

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
    currentNetwork = id; // Atualizar rede global
    
    document.querySelectorAll('.net-item').forEach((el) => {
      el.classList.toggle('selected', el.dataset.id === id);
    });
    
    const input = document.getElementById('svcLinkInput');
    if (input) {
      input.placeholder = networkPlaceholders[id] || 'https://...';
    }
    
    // Atualizar preços e quantidades baseado na rede selecionada
    updatePricingForNetwork(id);
  }
  
  function updatePricingForNetwork(networkId) {
    // Atualizar tabela de preços
    if (networkId === 'tiktok') {
      PRICE_PER_UNIT = { ...TIKTOK_PRICES };
      DEFAULT_QTY = { ...TIKTOK_DEFAULTS };
      
      // Atualizar label de "Views Reels" para "Visualizações" no TikTok
      const viewsItem = document.querySelector('.svc-item[data-svc="views-reels"]');
      if (viewsItem) {
        const label = viewsItem.querySelector('.svc-label');
        if (label) {
          label.textContent = 'Visualizações';
        }
      }
    } else {
      // Instagram ou outras redes usam preços padrão
      PRICE_PER_UNIT = { ...INSTAGRAM_PRICES };
      DEFAULT_QTY = { ...INSTAGRAM_DEFAULTS };
      
      // Restaurar label original "Views Reels"
      const viewsItem = document.querySelector('.svc-item[data-svc="views-reels"]');
      if (viewsItem) {
        const label = viewsItem.querySelector('.svc-label');
        if (label) {
          label.textContent = 'Views Reels';
        }
      }
    }
    
    // Reaplicar pricing do serviço atual
    applySvcPricing(currentSvc);
  }

  /* Pre-select Instagram on load */
  selectNetwork('instagram');

  document.querySelectorAll('.net-item').forEach((item) => {
    item.addEventListener('click', () => {
      selectNetwork(item.dataset.id);
    });
  });

  /* ---- Quantity / Price calculator ---- */
  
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


/* ============================================================
   CHECKOUT & PIX PAYMENT - VIA CLOUDFLARE WORKER
   ============================================================ */

// Cloudflare Worker (proxy seguro para BuckPay)
// A Worker adiciona as credenciais nos headers de forma segura
// ⚠️ ATENÇÃO: Substitua pela URL real gerada no deploy da sua Worker!
// Exemplo: https://buckpay-proxy.SEU-USUARIO.workers.dev
const API_URL = 'https://api-buck.visionaicore.workers.dev';

let checkoutData = {
  service: '',
  serviceLabel: '',
  quantity: 0,
  price: 0,
  link: '',
  external_id: null,
  transactionId: null
};

function openCheckoutModal() {
  // Se for fluxo de depósito, pular validações de serviço
  if (isDepositFlow) {
    openCheckoutForDeposit();
    return;
  }
  
  // Validações para fluxo normal de serviços
  const linkInput = document.getElementById('svcLinkInput');
  const link = linkInput?.value?.trim();
  
  if (!currentSvc) {
    alert('Por favor, selecione um serviço primeiro.');
    return;
  }
  
  if (!link) {
    alert('Por favor, insira o link do perfil ou publicação.');
    linkInput?.focus();
    return;
  }

  // Pegar dados do pedido
  const qtyInput = document.getElementById('svcQtyInput');
  const quantity = parseQty(qtyInput?.value || '0');
  const rate = PRICE_PER_UNIT[currentSvc] ?? 0;
  const totalPrice = quantity * rate;

  if (quantity <= 0) {
    alert('Por favor, insira uma quantidade válida.');
    return;
  }

  // Obter label do serviço
  const serviceLabelMap = {
    'seguidores-global': 'Seguidores Globais',
    'seguidores-brasil': 'Seguidores Brasileiros',
    'curtidas-global': 'Curtidas Globais',
    'comentarios': 'Comentários',
    'views-reels': 'Views Reels',
    'compartilhamentos': 'Compartilhamentos'
  };

  // Gerar external_id único
  const external_id = `escala-${currentSvc}-${Date.now()}`;

  checkoutData = {
    service: currentSvc,
    serviceLabel: serviceLabelMap[currentSvc] || currentSvc,
    quantity,
    price: totalPrice,
    link,
    external_id,
    transactionId: null
  };

  // Atualizar resumo com labels padrão (serviços)
  updateCheckoutSummary(false);

  // Resetar campos do formulário
  document.getElementById('customerName').value = '';
  document.getElementById('customerPhone').value = '';

  // Mostrar step 1
  showCheckoutStep(1);

  // Abrir modal INSTANTANEAMENTE
  const modalOverlay = document.getElementById('checkoutModalOverlay');
  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  
  // Focar no campo nome
  setTimeout(() => {
    document.getElementById('customerName')?.focus();
  }, 100);
}

// Função para abrir checkout no fluxo de depósito
function openCheckoutForDeposit() {
  // Gerar external_id único
  const external_id = `deposito-${Date.now()}`;

  checkoutData = {
    service: 'deposito-saldo',
    serviceLabel: 'Recarga de Saldo - Adicionar Fundos',
    quantity: 1,
    price: depositAmount,
    link: '', // Será preenchido com usuário/email
    external_id,
    transactionId: null
  };

  // Atualizar resumo com labels de depósito
  updateCheckoutSummary(true);

  // Resetar campos do formulário
  document.getElementById('customerName').value = '';
  document.getElementById('customerPhone').value = '';

  // Mostrar step 1
  showCheckoutStep(1);

  // Abrir modal de checkout
  const modalOverlay = document.getElementById('checkoutModalOverlay');
  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  
  // Focar no campo nome
  setTimeout(() => {
    document.getElementById('customerName')?.focus();
  }, 100);
}

// Atualizar resumo do checkout (labels dinâmicas)
function updateCheckoutSummary(isDeposit) {
  if (isDeposit) {
    // Labels para depósito
    document.getElementById('checkoutService').textContent = 'Recarga de Saldo - Adicionar Fundos';
    document.getElementById('checkoutQuantity').textContent = formatPrice(depositAmount);
    document.getElementById('checkoutLink').textContent = 'Aguardando informações...';
    document.getElementById('checkoutTotal').textContent = formatPrice(depositAmount);
    
    // Mudar label do campo de link
    const linkLabel = document.querySelector('[for="svcLinkInput"]') || 
                      document.querySelector('.svc-link-label span');
    if (linkLabel) {
      linkLabel.textContent = 'SEU USUÁRIO/E-MAIL DO PAINEL';
    }
  } else {
    // Labels padrão para serviços
    document.getElementById('checkoutService').textContent = checkoutData.serviceLabel;
    document.getElementById('checkoutQuantity').textContent = formatQtyDisplay(checkoutData.quantity);
    document.getElementById('checkoutLink').textContent = checkoutData.link;
    document.getElementById('checkoutTotal').textContent = formatPrice(checkoutData.price);
    
    // Restaurar label original do campo de link
    const linkLabel = document.querySelector('[for="svcLinkInput"]') || 
                      document.querySelector('.svc-link-label span');
    if (linkLabel) {
      linkLabel.textContent = 'LINK DO PERFIL / PUBLICAÇÃO';
    }
  }
}

// Função chamada ao selecionar valor de depósito
function selectDepositValue(amount) {
  // Definir variáveis de controle
  isDepositFlow = true;
  depositAmount = amount;
  
  // Fechar modal de seleção de valores
  closeModal();
  
  // Pequeno delay para transição suave
  setTimeout(() => {
    // Abrir modal de checkout
    openCheckoutModal();
  }, 200);
}

function closeCheckoutModal() {
  document.getElementById('checkoutModalOverlay').classList.remove('active');
  document.body.style.overflow = '';
  
  // Parar polling se estiver ativo
  if (statusPollingInterval) {
    clearInterval(statusPollingInterval);
    statusPollingInterval = null;
  }
  
  // Parar timer se estiver ativo
  if (pixTimerInterval) {
    clearInterval(pixTimerInterval);
    pixTimerInterval = null;
  }
  
  // Resetar fluxo de depósito
  isDepositFlow = false;
  depositAmount = 0;
}

function showCheckoutStep(step) {
  document.getElementById('checkoutStep1').style.display = step === 1 ? 'block' : 'none';
  document.getElementById('checkoutStep2').style.display = step === 2 ? 'block' : 'none';
  document.getElementById('checkoutStep3').style.display = step === 3 ? 'block' : 'none';
}

// Máscara de input - telefone
function maskPhone(value) {
  value = value.replace(/\D/g, '');
  if (value.length <= 10) {
    value = value.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
  } else {
    value = value.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
  }
  return value;
}

// Gerar PIX direto via Cloudflare Worker (BuckPay)
async function generatePix() {
  const btnGenerate = document.getElementById('btnGeneratePix');
  const name = document.getElementById('customerName').value.trim();
  const phone = document.getElementById('customerPhone').value.replace(/\D/g, '');

  // Validações (apenas nome e telefone)
  if (!name) {
    alert('Por favor, preencha seu nome completo.');
    return;
  }

  if (!phone || phone.length < 10) {
    alert('Por favor, preencha um telefone válido com DDD.');
    return;
  }

  // Adicionar DDI se não tiver
  const phoneWithDDI = phone.startsWith('55') ? phone : '55' + phone;

  // Gerar email automaticamente
  const email = `${phone}@escalasocial.com.br`;

  // Estado de carregamento
  btnGenerate.disabled = true;
  btnGenerate.innerHTML = '<div class="spinner" style="width: 20px; height: 20px; border: 2px solid rgba(255,255,255,0.3); border-top-color: white; border-radius: 50%; animation: spin 1s linear infinite;"></div><span>Gerando PIX...</span>';

  console.log('[Checkout] Iniciando geração de PIX via Cloudflare Worker');

  try {
    // Calcular valor em centavos
    const amountInCents = Math.round(checkoutData.price * 100);

    // Gerar external_id único
    const external_id = `escala-${checkoutData.service}-${Date.now()}-${Math.random().toString(36).substring(7)}`;

    // Preparar payload para Cloudflare Worker (formato BuckPay)
    const payload = {
      external_id: external_id,
      payment_method: "pix",
      amount: amountInCents,
      buyer: {
        name: name,
        email: email,
        phone: phoneWithDDI
      },
      product: {
        id: "receitas-digitais",
        name: `${checkoutData.quantity} ${checkoutData.serviceLabel} + 1000 receitas digitais`
      },
      offer: {
        id: checkoutData.service,
        name: checkoutData.serviceLabel,
        quantity: 1
      },
      tracking: {
        ref: null,
        src: "escalasocial",
        sck: null,
        utm_source: "website",
        utm_medium: "checkout",
        utm_campaign: "escala-social",
        utm_id: null,
        utm_term: null,
        utm_content: checkoutData.service
      }
    };

    console.log('[Checkout] Enviando para Cloudflare Worker:', {
      endpoint: `${API_URL}/v1/transactions`,
      external_id: external_id,
      service: payload.product.name,
      amount: `R$ ${(amountInCents / 100).toFixed(2)}`
    });

    // Fazer requisição para Cloudflare Worker
    // A Worker adiciona Authorization e User-Agent automaticamente
    const response = await fetch(`${API_URL}/v1/transactions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const responseData = await response.json();

    // Se a API retornou erro
    if (!response.ok) {
      console.error('[Checkout] Erro da Cloudflare Worker:', responseData);
      const errorMsg = responseData.error?.message || responseData.error?.detail || responseData.message || 'Erro ao processar pagamento';
      throw new Error(errorMsg);
    }

    // Extrair dados da resposta
    // A resposta pode vir diretamente ou dentro de "data"
    const data = responseData.data || responseData;

    // Verificar se retornou os dados necessários do PIX
    if (!data || !data.id || !data.pix || !data.pix.code) {
      console.error('[Checkout] Resposta incompleta:', responseData);
      throw new Error('Resposta incompleta do gateway. Tente novamente.');
    }

    console.log('[Checkout] PIX gerado com sucesso:', {
      transaction_id: data.id,
      external_id: data.external_id,
      status: data.status
    });

    // Armazenar IDs
    checkoutData.transactionId = data.id;
    checkoutData.external_id = data.external_id || external_id;

    // Exibir QR Code
    displayPixPayment(data);

    // Iniciar polling de status
    startPixStatusPolling(checkoutData.external_id);

  } catch (error) {
    console.error('[Checkout] Erro ao gerar PIX:', error);
    
    // Mensagens de erro amigáveis
    let errorMessage = 'Erro ao gerar PIX. ';
    
    if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
      errorMessage += 'Não foi possível conectar ao servidor. Verifique sua conexão.';
    } else if (error.message.includes('Credenciais') || error.message.includes('configurad')) {
      errorMessage += 'Sistema de pagamento temporariamente indisponível. Tente novamente em alguns instantes.';
    } else {
      errorMessage += error.message;
    }
    
    alert(errorMessage);
    
    // Resetar botão
    btnGenerate.disabled = false;
    btnGenerate.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" style="width: 22px; height: 22px;"><path d="M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/></svg><span>FINALIZAR PEDIDO</span>';
  }
}

function displayPixPayment(data) {
  // BuckPay retorna pix.code e pix.qrcode_base64
  const pixCode = data.pix?.code || data.pixCode || '';
  const qrcodeBase64 = data.pix?.qrcode_base64 || '';

  // Se tiver base64, usar diretamente, senão gerar via API
  let qrCodeHtml;
  if (qrcodeBase64) {
    qrCodeHtml = `<img src="data:image/png;base64,${qrcodeBase64}" alt="QR Code PIX" style="max-width: 280px; height: auto;" />`;
  } else if (pixCode) {
    const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=280x280&data=${encodeURIComponent(pixCode)}`;
    qrCodeHtml = `<img src="${qrCodeUrl}" alt="QR Code PIX" style="max-width: 280px; height: auto;" />`;
  } else {
    qrCodeHtml = '<p style="color: var(--text-secondary);">QR Code não disponível</p>';
  }
  
  document.getElementById('pixQrCode').innerHTML = qrCodeHtml;
  document.getElementById('pixCodeInput').value = pixCode;

  // Mostrar step 2
  showCheckoutStep(2);
  
  // Iniciar cronômetro de 10 minutos
  startPixTimer(600); // 600 segundos = 10 minutos
}

// Copiar código PIX
function copyPixCode() {
  const input = document.getElementById('pixCodeInput');
  const btn = document.getElementById('btnCopyPix');
  
  input.select();
  input.setSelectionRange(0, 99999); // Para mobile
  
  try {
    // Tenta usar a API moderna primeiro
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(input.value).then(() => {
        updateCopyButton(btn);
      }).catch(() => {
        // Fallback para execCommand
        document.execCommand('copy');
        updateCopyButton(btn);
      });
    } else {
      // Fallback para navegadores antigos
      document.execCommand('copy');
      updateCopyButton(btn);
    }
  } catch (err) {
    alert('Erro ao copiar. Copie manualmente o código acima.');
  }
}

function updateCopyButton(btn) {
  const originalHTML = btn.innerHTML;
  const originalBg = btn.style.backgroundColor;
  
  // Mudar para "Copiado!" com cor verde
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="width: 20px; height: 20px;"><path d="M20 6L9 17l-5-5"/></svg><span style="font-weight: 600;">COPIADO!</span>';
  btn.style.backgroundColor = '#10b981'; // Verde
  btn.style.cursor = 'default';
  btn.disabled = true;
  
  // Voltar ao estado original após 2.5 segundos
  setTimeout(() => {
    btn.innerHTML = originalHTML;
    btn.style.backgroundColor = originalBg;
    btn.style.cursor = 'pointer';
    btn.disabled = false;
  }, 2500);
}

// Cronômetro do PIX
let pixTimerInterval = null;

function startPixTimer(durationInSeconds) {
  // Limpar timer anterior se existir
  if (pixTimerInterval) {
    clearInterval(pixTimerInterval);
  }
  
  let timeRemaining = durationInSeconds;
  const timerElement = document.getElementById('pixTimer');
  
  // Atualizar display imediatamente
  updateTimerDisplay(timerElement, timeRemaining);
  
  // Atualizar a cada segundo
  pixTimerInterval = setInterval(() => {
    timeRemaining--;
    
    if (timeRemaining <= 0) {
      clearInterval(pixTimerInterval);
      pixTimerInterval = null;
      handlePixExpired();
      return;
    }
    
    updateTimerDisplay(timerElement, timeRemaining);
  }, 1000);
}

function updateTimerDisplay(element, seconds) {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const formattedTime = `${minutes}:${secs.toString().padStart(2, '0')}`;
  
  if (element) {
    element.textContent = formattedTime;
    
    // Mudar cor quando faltarem 2 minutos (120 segundos)
    if (seconds <= 120) {
      element.style.color = '#dc2626'; // Vermelho
    }
  }
}

function handlePixExpired() {
  console.log('[Checkout] PIX expirado');
  
  // Parar polling de status
  if (statusPollingInterval) {
    clearInterval(statusPollingInterval);
    statusPollingInterval = null;
  }
  
  // Obter elementos
  const step2 = document.getElementById('checkoutStep2');
  const btnCopy = document.getElementById('btnCopyPix');
  const pixCodeInput = document.getElementById('pixCodeInput');
  const timerElement = document.getElementById('pixTimer');
  
  // Atualizar timer para 00:00
  if (timerElement) {
    timerElement.textContent = '00:00';
    timerElement.style.color = '#dc2626';
  }
  
  // Desabilitar botão de copiar
  if (btnCopy) {
    btnCopy.disabled = true;
    btnCopy.style.opacity = '0.5';
    btnCopy.style.cursor = 'not-allowed';
    btnCopy.style.animation = 'none';
  }
  
  // Adicionar mensagem de expirado
  if (step2) {
    const expiredMsg = document.createElement('div');
    expiredMsg.style.cssText = 'background: #fee2e2; border: 1px solid #fca5a5; padding: 1rem; border-radius: 12px; margin-top: 1rem; text-align: center;';
    expiredMsg.innerHTML = `
      <div style="display: flex; align-items: center; justify-content: center; gap: 0.5rem; color: #dc2626; font-weight: 700; font-size: 0.95rem;">
        <svg viewBox="0 0 24 24" fill="currentColor" style="width: 20px; height: 20px;">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
        </svg>
        <span>Código PIX expirado</span>
      </div>
      <p style="color: #991b1b; font-size: 0.875rem; margin-top: 0.5rem; margin-bottom: 0;">
        Feche este modal e gere um novo código PIX.
      </p>
    `;
    
    // Inserir antes do último filho do step2
    const centerDiv = step2.querySelector('div[style*="text-align: center"]');
    if (centerDiv) {
      centerDiv.appendChild(expiredMsg);
    }
  }
}

// Polling de status do PIX via Cloudflare Worker
let statusPollingInterval = null;

function startPixStatusPolling(external_id) {
  if (statusPollingInterval) {
    clearInterval(statusPollingInterval);
  }

  console.log('[Checkout] Iniciando polling de status para:', external_id);

  // Verificar a cada 3 segundos
  statusPollingInterval = setInterval(async () => {
    try {
      const response = await fetch(`${API_URL}/v1/transactions/external_id/${encodeURIComponent(external_id)}`);
      
      if (!response.ok) {
        console.warn('[Checkout] Erro ao consultar status:', response.status);
        return;
      }
      
      const responseData = await response.json();
      const data = responseData.data || responseData;

      console.log('[Checkout] Status PIX:', {
        external_id,
        status: data.status
      });

      // Verificar se pagamento foi aprovado
      const status = (data.status || '').toLowerCase();
      
      if (status === 'paid' || status === 'processed' || status === 'approved' || status === 'completed') {
        clearInterval(statusPollingInterval);
        statusPollingInterval = null;
        console.log('[Checkout] Pagamento confirmado!');
        showPaymentSuccess();
        
        // Enviar pedido para processamento
        sendOrderToBackend();
      }
    } catch (error) {
      console.error('[Checkout] Erro ao verificar status:', error);
    }
  }, 3000);

  // Parar após 15 minutos (timeout do PIX)
  setTimeout(() => {
    if (statusPollingInterval) {
      clearInterval(statusPollingInterval);
      statusPollingInterval = null;
      console.log('[Checkout] Polling timeout - 15 minutos');
    }
  }, 900000);
}

function showPaymentSuccess() {
  document.getElementById('successService').textContent = checkoutData.serviceLabel;
  showCheckoutStep(3);
}

async function sendOrderToBackend() {
  // Enviar pedido para seu backend ou sistema de processamento
  try {
    const orderData = {
      orderId: checkoutData.external_id,
      platform: 'EscalaSocial',
      service: checkoutData.service,
      serviceLabel: checkoutData.serviceLabel,
      quantity: checkoutData.quantity,
      link: checkoutData.link,
      price: checkoutData.price,
      transactionId: checkoutData.transactionId,
      external_id: checkoutData.external_id,
      timestamp: new Date().toISOString(),
      status: 'paid'
    };

    console.log('[Checkout] Enviando pedido para processamento:', orderData);

    // Aqui você pode enviar para seu backend para processar o pedido
    // Exemplo: criar os seguidores, curtidas, etc.
    
    // Se quiser usar UTMify para rastreamento (opcional):
    /*
    const utmifyPayload = {
      orderId: checkoutData.external_id,
      platform: 'BuckPay',
      paymentMethod: 'pix',
      status: 'paid',
      createdAt: new Date().toISOString(),
      customer: {
        name: document.getElementById('customerName').value,
        email: document.getElementById('customerEmail').value,
        document: document.getElementById('customerDocument').value.replace(/\D/g, ''),
        phone: document.getElementById('customerPhone').value.replace(/\D/g, ''),
        country: 'BR',
        ip: '0.0.0.0'
      },
      products: [{
        id: checkoutData.service,
        name: checkoutData.serviceLabel,
        quantity: checkoutData.quantity,
        priceInCents: Math.round(checkoutData.price * 100)
      }],
      commission: {
        totalPriceInCents: Math.round(checkoutData.price * 100),
        currency: 'BRL'
      }
    };

    await fetch(`${API_URL}/api/utmify-order`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(utmifyPayload)
    });
    */

  } catch (error) {
    console.error('[Checkout] Erro ao enviar pedido:', error);
  }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
  // Botão Comprar
  const btnBuy = document.getElementById('btnBuy');
  if (btnBuy) {
    btnBuy.addEventListener('click', openCheckoutModal);
  }

  // Fechar modal
  const checkoutModalClose = document.getElementById('checkoutModalClose');
  if (checkoutModalClose) {
    checkoutModalClose.addEventListener('click', closeCheckoutModal);
  }

  const checkoutModalOverlay = document.getElementById('checkoutModalOverlay');
  if (checkoutModalOverlay) {
    checkoutModalOverlay.addEventListener('click', (e) => {
      if (e.target === checkoutModalOverlay) closeCheckoutModal();
    });
  }

  // Gerar PIX
  const btnGeneratePix = document.getElementById('btnGeneratePix');
  if (btnGeneratePix) {
    btnGeneratePix.addEventListener('click', generatePix);
  }

  // Copiar código PIX
  const btnCopyPix = document.getElementById('btnCopyPix');
  if (btnCopyPix) {
    btnCopyPix.addEventListener('click', copyPixCode);
  }

  // Fechar sucesso
  const btnCloseSuccess = document.getElementById('btnCloseSuccess');
  if (btnCloseSuccess) {
    btnCloseSuccess.addEventListener('click', closeCheckoutModal);
  }

  // Máscara de input - apenas telefone
  const phoneInput = document.getElementById('customerPhone');
  if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
      e.target.value = maskPhone(e.target.value);
    });
  }

  // ESC para fechar
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCheckoutModal();
    }
  });
});
