export default function ProductCard({ product }) {
  if (!product) return null;

  // Sanitização segura de preços
  const safePrice = Number(product.price) || 0;
  const safeOriginalPrice = product.originalPrice ? Number(product.originalPrice) : 0;
  const hasDiscount = safeOriginalPrice > 0 && safeOriginalPrice > safePrice;

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '16px',
      padding: '14px 16px',
      backgroundColor: '#f8f9fa',
      borderRadius: '8px',
      marginBottom: '20px',
      border: '1px solid #e9ecef'
    }}>
      {/* LADO ESQUERDO - Informações do Produto */}
      <div style={{ flex: 1, minWidth: 0 }}>
        {/* Nome do Produto */}
        <h3 style={{
          fontSize: '15px',
          fontWeight: '600',
          color: '#1a1a1a',
          margin: 0,
          lineHeight: 1.4,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          marginBottom: '6px'
        }}>
          {product.name}
        </h3>

        {/* Preço */}
        <div style={{ 
          display: 'flex', 
          alignItems: 'baseline', 
          gap: '8px'
        }}>
          <span style={{
            fontSize: '18px',
            fontWeight: '700',
            color: 'var(--cor-primaria, #1a1a1a)',
            letterSpacing: '-0.3px'
          }}>
            R$ {safePrice.toFixed(2).replace('.', ',')}
          </span>

          {hasDiscount && (
            <span style={{
              fontSize: '13px',
              fontWeight: '400',
              color: '#6c757d',
              textDecoration: 'line-through'
            }}>
              R$ {safeOriginalPrice.toFixed(2).replace('.', ',')}
            </span>
          )}
        </div>
      </div>

      {/* LADO DIREITO - Imagem do Produto */}
      {product.image && (
        <div style={{
          width: '64px',
          height: '64px',
          flexShrink: 0,
          borderRadius: '6px',
          overflow: 'hidden',
          backgroundColor: '#ffffff',
          border: '1px solid #e9ecef'
        }}>
          <img 
            src={product.image} 
            alt={product.name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block'
            }}
          />
        </div>
      )}
    </div>
  );
}
