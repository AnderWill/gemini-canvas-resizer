function injectResizerMenu() {
  // 1. Busca ESPECIFICAMENTE o painel de código (evita o extended-response-panel do texto)
  const codePanel = document.querySelector('code-immersive-panel');

  // 2. Verificação de segurança:
  // - Se não tem painel de código, sai.
  // - Se tem painel, mas não tem o componente 'web-preview' (ex: é python ou apenas texto), sai.
  if (!codePanel || !codePanel.querySelector('web-preview')) {
    return;
  }

  // 3. Busca a barra de botões APENAS dentro deste painel de código validado
  const toolbar = codePanel.querySelector('.action-buttons');

  // Se não achou a toolbar ou se o botão já existe, não faz nada
  if (!toolbar || document.getElementById('gemini-resizer-btn')) return;

  const btnContainer = document.createElement('div');
  btnContainer.id = 'gemini-resizer-btn';
  btnContainer.className = 'resizer-wrapper';

  btnContainer.innerHTML = `
    <button class="resizer-main-button" type="button" title="Ajustar Resolução">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
        <line x1="8" y1="21" x2="16" y2="21"></line>
        <line x1="12" y1="17" x2="12" y2="21"></line>
      </svg>
      <span class="resizer-chevron">▼</span>
    </button>
    <div class="resizer-dropdown">
      <div class="resizer-item" data-w="375">📱 Phone (375px)</div>
      <div class="resizer-item" data-w="768">📖 Tablet (768px)</div>
      <div class="resizer-item" data-w="1024">💻 Laptop (1024px)</div>
      <div class="resizer-item" data-w="1280">🖥️ Desktop (1280px)</div>
      <div class="resizer-item" data-w="1536">📺 Wide (1536px)</div>
      <div class="resizer-divider"></div>
      <div class="resizer-item resizer-reset" data-w="100%">🔄 Resetar (100%)</div>
    </div>
  `;

  // Insere no início da toolbar
  toolbar.prepend(btnContainer);

  // Adiciona os eventos de clique
  btnContainer.querySelectorAll('.resizer-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const width = item.getAttribute('data-w');
      applyResize(width);
    });
  });
}

function applyResize(targetWidth) {
  // Busca o iframe especificamente dentro do preview web
  const previewFrame = document.querySelector('web-preview iframe');

  if (!previewFrame) return;

  // Busca o container pai para calcular limites
  // No seu HTML, o pai direto do iframe é uma div genérica dentro de 'web-preview .container'
  const container = previewFrame.parentElement;
  const availableWidth = container.offsetWidth;

  // Função auxiliar para forçar estilos com !important
  const setStyle = (el, prop, val) => el.style.setProperty(prop, val, 'important');

  setStyle(previewFrame, 'transition', 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)');
  setStyle(previewFrame, 'transform-origin', 'top left');

  if (targetWidth.includes('%')) {
    // RESET
    setStyle(previewFrame, 'width', '100%');
    setStyle(previewFrame, 'height', '100%');
    setStyle(previewFrame, 'transform', 'scale(1)');
    setStyle(container, 'overflow', 'auto');
    container.style.removeProperty('height');
  } else {
    // RESIZE
    const widthNum = parseInt(targetWidth);
    setStyle(previewFrame, 'width', widthNum + 'px');

    if (widthNum > availableWidth) {
      // ZOOM OUT (SCALE DOWN)
      const scale = availableWidth / widthNum;
      setStyle(previewFrame, 'transform', `scale(${scale})`);

      const compensationHeight = (100 / scale);
      setStyle(previewFrame, 'height', compensationHeight + '%');
      setStyle(container, 'overflow', 'hidden');
    } else {
      // NORMAL SIZE
      setStyle(previewFrame, 'transform', 'scale(1)');
      setStyle(previewFrame, 'height', '100%');
      setStyle(container, 'overflow', 'auto');
      setStyle(previewFrame, 'margin', '0 auto');
      setStyle(previewFrame, 'display', 'block');
    }
  }
}

// O MutationObserver continua essencial para detectar quando você troca de chat
// ou quando o Gemini renderiza a resposta.
const observer = new MutationObserver(() => injectResizerMenu());
observer.observe(document.body, { childList: true, subtree: true });

// Chamada inicial
injectResizerMenu();