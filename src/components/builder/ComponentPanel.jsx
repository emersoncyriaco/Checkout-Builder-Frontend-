import { useCheckoutStore } from '../../store/checkoutStore';
import { useState } from 'react';

export default function ComponentPanel() {
  const { config, updateProduct } = useCheckoutStore();
  const [expanded, setExpanded] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validar tipo
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      alert('Tipo de arquivo não permitido. Use JPEG, PNG, GIF ou WEBP.');
      return;
    }

    // Validar tamanho (5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('Arquivo muito grande. Tamanho máximo: 5MB');
      return;
    }

    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('image', file);

      const response = await fetch('http://localhost:4000/api/upload', {
        method: 'POST',
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        const imageUrl = `http://localhost:4000${data.imageUrl}`;
        updateProduct({ image: imageUrl });
      } else {
        alert(data.message || 'Erro ao fazer upload');
      }
    } catch (error) {
      console.error('Erro no upload:', error);
      alert('Erro ao fazer upload da imagem');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-3 rounded-lg transition"
        style={{ 
          backgroundColor: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.1)'
        }}
      >
        <span className="font-semibold text-white text-sm">Conteúdo do Produto</span>
        <svg 
          className={`w-4 h-4 text-slate-400 transition-transform ${expanded ? 'rotate-180' : ''}`}
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {expanded && (
        <div className="mt-2 space-y-3 p-3 rounded-lg" style={{ backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
          <div>
            <label className="block text-xs font-medium mb-1.5 text-slate-300">
              Nome do Produto
            </label>
            <input
              type="text"
              value={config.product.name}
              onChange={(e) => updateProduct({ name: e.target.value })}
              placeholder="Ex: Kit Escolar Premium"
              className="w-full px-3 py-2 rounded text-sm text-white placeholder-slate-500"
              style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
            />
          </div>

          <div>
            <label className="block text-xs font-medium mb-1.5 text-slate-300">
              Descrição
            </label>
            <textarea
              value={config.product.description}
              onChange={(e) => updateProduct({ description: e.target.value })}
              placeholder="Descrição do produto"
              className="w-full px-3 py-2 rounded text-sm text-white placeholder-slate-500"
              style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
              rows="2"
            />
          </div>

          <div>
            <label className="block text-xs font-medium mb-1.5 text-slate-300">
              Preço (R$)
            </label>
            <input
              type="number"
              value={config.product.price}
              onChange={(e) => updateProduct({ price: parseFloat(e.target.value) })}
              placeholder="97.00"
              className="w-full px-3 py-2 rounded text-sm text-white placeholder-slate-500"
              style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
              step="0.01"
            />
          </div>

          <div>
            <label className="block text-xs font-medium mb-1.5 text-slate-300">
              Imagem do Produto
            </label>
            
            {/* Botão de Upload */}
            <label
              htmlFor="image-upload"
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded text-sm font-medium cursor-pointer transition mb-2"
              style={{ 
                backgroundColor: uploading ? 'rgba(100,100,100,0.3)' : 'rgba(0,178,103,0.1)',
                border: uploading ? '1px solid rgba(100,100,100,0.5)' : '1px solid rgba(0,178,103,0.3)',
                color: uploading ? '#999' : '#00B267',
                cursor: uploading ? 'not-allowed' : 'pointer'
              }}
            >
              {uploading ? (
                <>
                  <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Fazendo upload...
                </>
              ) : (
                <>
                  <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 16h6v-6h4l-7-7-7 7h4v6zm-4 2h14v2H5v-2z"/>
                  </svg>
                  Fazer Upload de Imagem
                </>
              )}
            </label>
            <input
              id="image-upload"
              type="file"
              accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
              onChange={handleImageUpload}
              disabled={uploading}
              className="hidden"
            />

            {/* OU */}
            <div className="flex items-center gap-2 my-2">
              <div className="flex-1 h-px" style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}></div>
              <span className="text-xs text-slate-500">ou</span>
              <div className="flex-1 h-px" style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}></div>
            </div>

            {/* URL Manual */}
            <input
              type="url"
              value={config.product.image || ''}
              onChange={(e) => updateProduct({ image: e.target.value })}
              placeholder="Cole a URL da imagem"
              className="w-full px-3 py-2 rounded text-sm text-white placeholder-slate-500"
              style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
            />

            {/* Preview */}
            {config.product.image && (
              <div className="mt-2 relative">
                <img 
                  src={config.product.image} 
                  alt="Preview" 
                  className="w-full h-32 object-cover rounded"
                  style={{ border: '1px solid rgba(255,255,255,0.1)' }}
                />
                <button
                  onClick={() => updateProduct({ image: '' })}
                  className="absolute top-2 right-2 w-6 h-6 flex items-center justify-center rounded-full bg-red-500 hover:bg-red-600 text-white transition"
                  title="Remover imagem"
                >
                  ×
                </button>
              </div>
            )}

            <p className="text-xs text-slate-500 mt-1">
              Formatos: JPG, PNG, GIF, WEBP • Máx: 5MB
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
