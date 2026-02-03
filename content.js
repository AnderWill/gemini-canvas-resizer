function injectResizerMenu() {
  const toolbar = document.querySelector('.action-buttons');
  
  if (!toolbar || document.getElementById('gemini-resizer-btn')) return;

  const btnContainer = document.createElement('div');
  btnContainer.id = 'gemini-resizer-btn';
  btnContainer.className = 'resizer-wrapper';
  
  btnContainer.innerHTML = `
    <button class="resizer-main-button" type="button">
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

  toolbar.prepend(btnContainer);

  btnContainer.querySelectorAll('.resizer-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const width = item.getAttribute('data-w');
      console.log("Tentando redimensionar para:", width); // Log para debug
      applyResize(width);
    });
  });
}

function applyResize(targetWidth) {
  // O Gemini pode ter múltiplos iframes ou trocar o seletor. 
  // Vamos buscar o iframe que está dentro do container de preview.
  const previewFrame = document.querySelector('canvas-preview iframe') || 
                       document.querySelector('.preview-container iframe') ||
                       document.querySelector('iframe'); 

  if (!previewFrame) {
    console.error("Iframe não encontrado! Verifique se a aba 'Prévia' está ativa.");
    return;
  }

  const container = previewFrame.closest('.preview-container') || previewFrame.parentElement;
  const availableWidth = container.offsetWidth;
  
  // Forçamos o estilo com !important via JavaScript para vencer o CSS do Gemini
  const setStyle = (el, prop, val) => el.style.setProperty(prop, val, 'important');

  setStyle(previewFrame, 'transition', 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)');
  setStyle(previewFrame, 'transform-origin', 'top left');

  if (targetWidth.includes('%')) {
    // Reset
    setStyle(previewFrame, 'width', '100%');
    setStyle(previewFrame, 'height', '100%');
    setStyle(previewFrame, 'transform', 'scale(1)');
    setStyle(container, 'overflow', 'auto');
    container.style.removeProperty('height');
  } else {
    const widthNum = parseInt(targetWidth);
    setStyle(previewFrame, 'width', widthNum + 'px');

    if (widthNum > availableWidth) {
      const scale = availableWidth / widthNum;
      setStyle(previewFrame, 'transform', `scale(${scale})`);
      
      const compensationHeight = (100 / scale);
      setStyle(previewFrame, 'height', compensationHeight + '%');
      setStyle(container, 'overflow', 'hidden'); 
    } else {
      setStyle(previewFrame, 'transform', 'scale(1)');
      setStyle(previewFrame, 'height', '100%');
      setStyle(container, 'overflow', 'auto');
      // Centraliza se for menor que o espaço disponível
      setStyle(previewFrame, 'margin', '0 auto');
      setStyle(previewFrame, 'display', 'block');
    }
  }
}

// Observer para reinjetar o botão caso o Angular reconstrua o cabeçalho
const observer = new MutationObserver(() => injectResizerMenu());
observer.observe(document.body, { childList: true, subtree: true });

injectResizerMenu();