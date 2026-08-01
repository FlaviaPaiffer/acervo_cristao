// ==========================================================================
// ACERVO CRISTÃO PARA BORDADO - JAVASCRIPT LOGIC & INTERACTIVITY
// ==========================================================================

// Catalog Data Array
const patternsData = [
  {
    id: 1,
    title: "Espírito Santo",
    category: "santos",
    categoryLabel: "Santos & Devoção",
    level: "Iniciante",
    stitches: "Ponto Haste, Ponto Cheio, Nó Francês",
    threads: "DMC Blanc (Branco), Anchor 265 (Verde Oliva)",
    hoopSize: "Bastidor 18cm a 22cm",
    printSize: "A4 em PDF",
    img: "assets/espirito1.webp",
    description: "Risco delicado da Pomba do Espírito Santo com raios radiantes e ramos de oliveira bordados. Excelente para toalhas de batismo, quadros e enxovais."
  },
  {
    id: 2,
    title: "Jesus Cristo",
    category: "santos",
    categoryLabel: "Jesus Cristo",
    level: "Iniciante",
    stitches: "Ponto Atrás, Nó Francês, Folha",
    threads: "DMC 798 (Azul Marinho), DMC 739 (Creme)",
    hoopSize: "Bastidor 16cm a 20cm",
    printSize: "A4 em PDF",
    img: "assets/jesus1.webp",
    description: "Risco delicado e expressivo de Jesus Cristo com traços suaves. Perfeito para quadros devocionais em bastidor e toalhas."
  },
  {
    id: 3,
    title: "Nossa Senhora Aparecida Delicada",
    category: "nossa-senhora",
    categoryLabel: "Nossa Senhora",
    level: "Iniciante / Intermediário",
    stitches: "Ponto Haste, Ponto Nó Francês",
    threads: "Anchor 150 (Azul), DMC 3820 (Dourado)",
    hoopSize: "Bastidor 18cm",
    printSize: "A4 em PDF",
    img: "assets/nossa_senhora.webp",
    description: "Silhueta suave de Nossa Senhora com manto bordado e pequenas estrelas. Sucesso absoluto de vendas para toalhinhas."
  },
  {
    id: 4,
    title: "Cruz Sagrada Bordada",
    category: "cruzes",
    categoryLabel: "Cruzes & Símbolos",
    level: "Iniciante",
    stitches: "Ponto Corrente, Ponto Cheio, Ponto Atrás",
    threads: "Anchor 46 (Bordô), DMC 3852 (Ouro)",
    hoopSize: "Bastidor 15cm a 20cm",
    printSize: "A4 em PDF",
    img: "assets/cruz_sagrada.webp",
    description: "Risco nítido e elegante da Cruz Sagrada com florais delicados em bastidor. Perfeito para quadros devocionais, batismos e crismas."
  },
  {
    id: 5,
    title: "Versículo: Tudo Posso Naquele Que Me Fortalece",
    category: "frases",
    categoryLabel: "Frases & Versículos",
    level: "Iniciante",
    stitches: "Ponto Haste, Matiz, Cheio, Nó Francês",
    threads: `<table class="pattern-spec-table"><thead><tr><th>Elemento</th><th>Ponto</th><th>Cor</th></tr></thead><tbody><tr><td>Texto principal</td><td>Ponto Haste</td><td>Anchor 403 / DMC 3799</td></tr><tr><td>"me fortalece"</td><td>Ponto Haste</td><td>DMC 3722</td></tr><tr><td>Folhas</td><td>Haste + Matiz</td><td>DMC 470 / 471</td></tr><tr><td>Flores rosas</td><td>Matiz</td><td>DMC 761 + 3722</td></tr><tr><td>Flores brancas</td><td>Cheio</td><td>DMC B5200</td></tr><tr><td>Miolos</td><td>Nó Francês</td><td>DMC 3821</td></tr><tr><td>Cruz</td><td>Cheio</td><td>DMC 3852</td></tr><tr><td>Galhos</td><td>Haste</td><td>DMC 470</td></tr></tbody></table>`,
    hoopSize: "Bastidor 22cm",
    printSize: "A4 em PDF",
    img: "assets/verciculo1.webp",
    description: "Caligrafia cursiva elegante com moldura botânica suave. Um dos riscos de mensagens mais pedidos para presentes."
  },
  {
    id: 6,
    title: "Anjos",
    category: "santos",
    categoryLabel: "Anjos",
    level: "Intermediário",
    stitches: "Ponto Cheio, Ponto Haste, Ponto Teia",
    threads: "Anchor 130 (Azul Celeste), DMC 3855 (Dourado)",
    hoopSize: "Bastidor 20cm",
    printSize: "A4 em PDF",
    img: "assets/anjo1.webp",
    description: "Risco delicado de Anjos com asas ornamentadas e auréola. Perfeito para enxovais de batismo, quadros infantis e lembrancinhas."
  }
];

// Load Catalog Items
function renderCatalog(filter = 'all') {
  const catalogGrid = document.getElementById('catalog-grid');
  if (!catalogGrid) return;

  const filtered = filter === 'all' 
    ? patternsData 
    : patternsData.filter(item => item.category === filter);

  catalogGrid.innerHTML = filtered.map(item => `
    <div class="pattern-card">
      <div class="pattern-img-wrap">
        <img src="${item.img}" alt="${item.title}" loading="lazy">
        <span class="pattern-tag">${item.categoryLabel}</span>
      </div>
      <div class="pattern-details">
        <h3 class="pattern-title">${item.title}</h3>
        <div class="pattern-meta">
          <span>🎯 Nível: ${item.level}</span>
          <span>📐 ${item.hoopSize}</span>
        </div>
        <button class="pattern-preview-btn" onclick="openModal(${item.id})">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          Ver Risco & Guia de Pontos
        </button>
      </div>
    </div>
  `).join('');
}

// Filter Tab Click Handlers
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    const filter = e.target.getAttribute('data-filter');
    renderCatalog(filter);
  });
});

// Modal Logic
function openModal(id) {
  const item = patternsData.find(p => p.id === id);
  if (!item) return;

  const modalOverlay = document.getElementById('pattern-modal');
  const modalBody = document.getElementById('modal-body-content');

  modalBody.innerHTML = `
    <div class="modal-img-container">
      <img src="${item.img}" alt="${item.title}">
    </div>
    <div class="modal-info">
      <span class="modal-badge">${item.categoryLabel} • Nível ${item.level}</span>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
      
      <div class="modal-spec-list">
        <div class="modal-spec-item">
          <span class="modal-spec-label">🪡 Pontos Recomendados:</span>
          <span class="modal-spec-val">${item.stitches}</span>
        </div>
        <div class="modal-spec-item ${item.threads.includes('<table') ? 'has-table' : ''}">
          <span class="modal-spec-label">🎨 Cores de Linhas:</span>
          <span class="modal-spec-val">${item.threads}</span>
        </div>
        <div class="modal-spec-item">
          <span class="modal-spec-label">📐 Bastidor Indicado:</span>
          <span class="modal-spec-val">${item.hoopSize}</span>
        </div>
        <div class="modal-spec-item">
          <span class="modal-spec-label">📄 Formato Digital:</span>
          <span class="modal-spec-val">${item.printSize}</span>
        </div>
      </div>

      <a href="#oferta" class="cta-button" style="padding: 14px 24px; font-size: 0.95rem; width: 100%;" onclick="closeModal()">
        <span>GARANTIR ESTE RISCO NO ACERVO ›</span>
      </a>
    </div>
  `;

  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modalOverlay = document.getElementById('pattern-modal');
  if (modalOverlay) {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
}

// Close modal on background click
window.addEventListener('click', (e) => {
  const modalOverlay = document.getElementById('pattern-modal');
  if (e.target === modalOverlay) {
    closeModal();
  }
});



// FAQ Accordion Logic
document.querySelectorAll('.faq-question').forEach(button => {
  button.addEventListener('click', () => {
    const faqItem = button.parentElement;
    const isActive = faqItem.classList.contains('active');

    // Close all FAQs
    document.querySelectorAll('.faq-item').forEach(item => item.classList.remove('active'));

    // Open if wasn't active
    if (!isActive) {
      faqItem.classList.add('active');
    }
  });
});

// Countdown Timer Logic (15 minutes)
function startCountdown() {
  const timerElement = document.getElementById('countdown-timer');
  if (!timerElement) return;

  let totalSeconds = 15 * 60; // 15 mins

  setInterval(() => {
    if (totalSeconds <= 0) {
      totalSeconds = 15 * 60; // loop timer for urgency demo
    } else {
      totalSeconds--;
    }

    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    timerElement.innerText = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }, 1000);
}

// Real-time Simulated Purchase Toasts
const samplePurchases = [
  { name: "Luciana M.", city: "Porto Alegre - RS" },
  { name: "Tereza C.", city: "Belo Horizonte - MG" },
  { name: "Camila R.", city: "São Paulo - SP" },
  { name: "Beatriz A.", city: "Curitiba - PR" },
  { name: "Gisele F.", city: "Salvador - BA" }
];

function showPurchaseToast() {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const randomBuyer = samplePurchases[Math.floor(Math.random() * samplePurchases.length)];
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <div class="toast-icon">✓</div>
    <div class="toast-text">
      <strong>${randomBuyer.name} (${randomBuyer.city})</strong>
      Acabou de adquirir o Acervo Cristão!
    </div>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.5s ease';
    setTimeout(() => toast.remove(), 500);
  }, 4500);
}

// Checkout Action
function checkoutSimulate() {
  window.location.href = "https://pay.wiapy.com/xzJ1QOljrz0v";
}

// Initialize on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  renderCatalog('all');
  startCountdown();

  // Show first toast after 4 seconds, then periodically
  setTimeout(showPurchaseToast, 4000);
  setInterval(showPurchaseToast, 18000);
});
