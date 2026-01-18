(function() {
  'use strict';

  const API_BASE_URL = 'https://checkout-builder-backend.onrender.com/api/pix-modal';

  const PixModalSDK = {
    activeModal: null,

    createModal: function(config) {
      const overlay = document.createElement('div');
      overlay.id = 'pix-modal-overlay';
      overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 999999;
        opacity: 0;
        transition: opacity 0.3s ease;
      `;

      const modal = document.createElement('div');
      modal.id = 'pix-modal-content';
      modal.style.cssText = `
        background: white;
        border-radius: 16px;
        padding: 32px;
        max-width: 500px;
        width: 90%;
        max-height: 90vh;
        overflow-y: auto;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        transform: scale(0.9);
        transition: transform 0.3s ease;
        text-align: center;
      `;

      const primaryColor = config.theme?.primary || '#FF6B9D';
      const buttonBg = config.theme?.buttonBackground || '#FF6B9D';

      modal.innerHTML = `
        <button id="pix-modal-close" style="
          position: absolute;
          top: 16px;
          right: 16px;
          background: transparent;
          border: none;
          font-size: 28px;
          cursor: pointer;
          color: #666;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          transition: background 0.2s ease;
        ">&times;</button>

        ${config.product.image ? `
          <img src="${config.product.image}" alt="${config.product.name}" style="
            width: 120px;
            height: 120px;
            object-fit: cover;
            border-radius: 12px;
            margin: 0 auto 16px;
          ">
        ` : ''}

        <h2 style="
          font-size: 24px;
          font-weight: 700;
          color: #1a1a1a;
          margin: 0 0 8px 0;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        ">${config.product.name}</h2>

        <p style="
          font-size: 14px;
          color: #666;
          margin: 0 0 24px 0;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        ">${config.product.description}</p>

        <div style="
          font-size: 36px;
          font-weight: 800;
          color: ${primaryColor};
          margin-bottom: 32px;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        ">R$ ${config.product.price.toFixed(2).replace('.', ',')}</div>

        <div id="pix-qrcode-container" style="
          background: #f8f9fa;
          padding: 24px;
          border-radius: 12px;
          margin-bottom: 20px;
        ">
          <img id="pix-qrcode" src="" alt="QR Code PIX" style="
            width: 280px;
            height: 280px;
            margin: 0 auto;
            display: block;
          ">
        </div>

        <div style="
          background: #f0f0f0;
          padding: 16px;
          border-radius: 8px;
          margin-bottom: 16px;
          font-family: 'Courier New', monospace;
          font-size: 12px;
          word-break: break-all;
          color: #333;
          position: relative;
        ">
          <div id="pix-code-text" style="max-height: 60px; overflow-y: auto;"></div>
        </div>

        <button id="pix-copy-button" style="
          width: 100%;
          background: ${buttonBg};
          color: white;
          border: none;
          padding: 16px;
          font-size: 16px;
          font-weight: 600;
          border-radius: 8px;
          cursor: pointer;
          margin-bottom: 16px;
          transition: transform 0.2s ease, opacity 0.2s ease;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        ">Copiar Código PIX</button>

        <p style="
          font-size: 13px;
          color: #666;
          margin: 0;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        ">${config.config.modalText}</p>
      `;

      overlay.appendChild(modal);
      document.body.appendChild(overlay);

      setTimeout(() => {
        overlay.style.opacity = '1';
        modal.style.transform = 'scale(1)';
      }, 10);

      const closeButton = modal.querySelector('#pix-modal-close');
      closeButton.addEventListener('click', () => this.closeModal());
      closeButton.addEventListener('mouseenter', (e) => {
        e.target.style.background = '#f0f0f0';
      });
      closeButton.addEventListener('mouseleave', (e) => {
        e.target.style.background = 'transparent';
      });

      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          this.closeModal();
        }
      });

      const copyButton = modal.querySelector('#pix-copy-button');
      copyButton.addEventListener('click', function() {
        const pixCode = modal.querySelector('#pix-code-text').textContent;
        navigator.clipboard.writeText(pixCode).then(() => {
          const originalText = copyButton.textContent;
          copyButton.textContent = '✓ Código Copiado!';
          copyButton.style.background = '#10B981';
          setTimeout(() => {
            copyButton.textContent = originalText;
            copyButton.style.background = buttonBg;
          }, 2000);
        });
      });

      copyButton.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
        this.style.opacity = '0.9';
      });

      copyButton.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.opacity = '1';
      });

      this.activeModal = overlay;

      return { modal, overlay };
    },

    closeModal: function() {
      if (this.activeModal) {
        const modal = this.activeModal.querySelector('#pix-modal-content');
        this.activeModal.style.opacity = '0';
        modal.style.transform = 'scale(0.9)';
        setTimeout(() => {
          if (this.activeModal && this.activeModal.parentNode) {
            this.activeModal.parentNode.removeChild(this.activeModal);
          }
          this.activeModal = null;
        }, 300);
      }
    },

    openPixModal: async function(slug, buttonElement) {
      try {
        if (buttonElement) {
          buttonElement.disabled = true;
          buttonElement.dataset.originalText = buttonElement.textContent;
          buttonElement.textContent = 'Gerando PIX...';
        }

        const response = await fetch(`${API_BASE_URL}/${slug}/create`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          }
        });

        const result = await response.json();

        if (!result.success) {
          throw new Error(result.message || 'Erro ao gerar PIX');
        }

        const { data } = result;
        const { modal } = this.createModal(data);

        const qrcodeImg = modal.querySelector('#pix-qrcode');
        qrcodeImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=280x280&data=${encodeURIComponent(data.qrCodeText)}`;

        const pixCodeText = modal.querySelector('#pix-code-text');
        pixCodeText.textContent = data.qrCodeText;

        if (buttonElement) {
          buttonElement.disabled = false;
          buttonElement.textContent = buttonElement.dataset.originalText;
        }

      } catch (error) {
        console.error('Erro ao abrir PIX Modal:', error);
        alert('Erro ao gerar PIX. Tente novamente.');
        
        if (buttonElement) {
          buttonElement.disabled = false;
          buttonElement.textContent = buttonElement.dataset.originalText;
        }
      }
    }
  };

  window.openPixModal = function(slug) {
    const button = event?.target;
    PixModalSDK.openPixModal(slug, button);
  };

  window.PixModalSDK = PixModalSDK;

})();
