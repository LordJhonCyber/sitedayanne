// Smooth scrolling para links de navegação
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Validação básica do formulário
document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Obrigado por entrar em contato! Em breve retornaremos.');
    this.reset();
});

// Animações futuristas
const cards = document.querySelectorAll('.card');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 1s ease-out';
        }
    });
}, { threshold: 0.1 });

cards.forEach(card => observer.observe(card));

// ====== GALERIA: carregamento automático de image01 … image11 ======
(function () {
  const grid = document.getElementById('gallery-grid');
  const loadMoreBtn = document.getElementById('load-more');
  if (!grid) return;

  const BATCH_SIZE = 3;      // Quantas fotos carregar por vez

  // Lista das imagens com extensões corretas
  const paths = [
    './image01.jpeg', './image02.jpeg', './image03.jpeg', 
    './image04.jpeg', './image05.jpeg', './image06.jpeg',
    './image07.jfif', './image08.jfif', './image09.jfif', 
    './image10.jfif', './image11.jfif'
  ];

  let currentIndex = 0;

  // Função para carregar lote de imagens
  function loadItems() {
    const nextBatch = paths.slice(currentIndex, currentIndex + BATCH_SIZE);
    
    const html = nextBatch.map((src, i) => {
      const realIndex = currentIndex + i + 1;
      return `
        <div class="gallery-item" data-src="${src}" data-desc="Imagem ${realIndex}" style="cursor:pointer;text-align:center;margin:1rem;">
          <img src="${src}" alt="Imagem ${realIndex}" style="width:200px;height:150px;object-fit:cover;border-radius:8px;box-shadow:0 4px 8px rgba(0,0,0,0.1);transition:transform 0.3s;" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
          <p style="margin:0.5rem 0;color:var(--olive-900);font-size:0.9rem;font-weight:500;">Imagem ${realIndex}</p>
        </div>
      `;
    }).join('');

    grid.insertAdjacentHTML('beforeend', html);

    // Aplica animação nos novos elementos
    if (typeof observer !== 'undefined') {
      const newCards = grid.querySelectorAll(`.card:nth-child(n+${currentIndex + 1})`);
      newCards.forEach(card => observer.observe(card));
    }

    currentIndex += nextBatch.length;

    // Controla visibilidade do botão
    if (loadMoreBtn) {
      loadMoreBtn.style.display = (currentIndex >= paths.length) ? 'none' : 'inline-block';
    }
  }

  // Carrega o primeiro lote
  loadItems();

  // Evento do botão Carregar Mais
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', loadItems);
  }

  // Lógica do Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const captionText = document.getElementById('caption');
  const closeBtn = document.querySelector('.close');

  // Abrir ao clicar na imagem (Event Delegation para funcionar com novos itens)
  grid.addEventListener('click', (e) => {
    const item = e.target.closest('.gallery-item');
    if (item) {
      lightbox.style.display = 'flex';
      lightboxImg.src = item.getAttribute('data-src');
      captionText.textContent = item.getAttribute('data-desc');
    }
  });

  // Fechar ao clicar no X
  if (closeBtn) closeBtn.onclick = () => lightbox.style.display = 'none';

  // Fechar ao clicar fora da imagem
  if (lightbox) lightbox.onclick = (e) => {
    if (e.target === lightbox) lightbox.style.display = 'none';
  };
})();
