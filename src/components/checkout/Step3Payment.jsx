import { useState } from 'react';

export default function Step3Payment({ formData, product, onBack, onFinish, theme }) {
  const [quantity, setQuantity] = useState(1);
  const shippingCost = formData.shippingMethod === 'sedex' ? 21.87 : 24.89;
  const productTotal = (product.price || 0) * quantity;
  const total = productTotal + shippingCost;

  const handleFinish = () => {
    onFinish({
      quantity,
      productTotal,
      shippingCost,
      total,
    });
  };

  return (
    <div className="max-w-xl mx-auto space-y-6">
      {/* Resumo do Pedido */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-base font-semibold text-gray-900 mb-4">Você está adquirindo:</h3>
        
        <div className="flex gap-4">
          {product.image && (
            <img 
              src={product.image} 
              alt={product.name}
              className="w-20 h-20 object-cover rounded-lg"
            />
          )}
          <div className="flex-1">
            <h4 className="font-semibold text-gray-900">{product.name}</h4>
            <p className="text-green-600 font-bold text-lg">
              R$ {(product.price || 0).toFixed(2).replace('.', ',')}
            </p>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t">
          <div className="flex items-center justify-between mb-4">
            <span className="font-medium text-gray-700">Quantidade</span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-8 h-8 rounded-lg border-2 border-gray-300 flex items-center justify-center font-bold text-gray-700 hover:bg-gray-50"
              >
                -
              </button>
              <span className="w-12 text-center font-semibold">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 rounded-lg border-2 border-gray-300 flex items-center justify-center font-bold text-gray-700 hover:bg-gray-50"
              >
                +
              </button>
            </div>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-medium">R$ {productTotal.toFixed(2).replace('.', ',')}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Frete</span>
              <span className="font-medium">R$ {shippingCost.toFixed(2).replace('.', ',')}</span>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t flex justify-between items-center">
            <span className="text-lg font-bold text-gray-900">Total:</span>
            <span className="text-2xl font-bold" style={{ color: theme.primaryColor || '#E63462' }}>
              R$ {total.toFixed(2).replace('.', ',')}
            </span>
          </div>
        </div>
      </div>

      {/* Método de Pagamento */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-100">
          <div 
            className="w-10 h-10 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: theme.primaryColor + '15' }}
          >
            <svg 
              className="w-5 h-5" 
              style={{ color: theme.primaryColor }}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-gray-900">Pagamento</h2>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <p className="text-sm text-blue-900">
            Pagamento seguro via <strong>PIX</strong> com aprovação imediata.
          </p>
        </div>

        <div className="flex gap-4">
          <button
            type="button"
            onClick={onBack}
            className="flex-1 py-4 rounded-lg border-2 border-gray-300 text-gray-700 font-semibold text-lg transition-all hover:bg-gray-50"
          >
            Voltar
          </button>
          <button
            type="button"
            onClick={handleFinish}
            className="flex-1 py-4 rounded-lg text-white font-bold text-lg transition-all hover:opacity-90"
            style={{ backgroundColor: theme.primaryColor || '#E63462' }}
          >
            PAGAR AGORA
          </button>
        </div>
      </div>

      <p className="text-center text-sm text-gray-600">
        Compra 100% segura. Reembolso garantido em até 7 dias.
      </p>
    </div>
  );
}
