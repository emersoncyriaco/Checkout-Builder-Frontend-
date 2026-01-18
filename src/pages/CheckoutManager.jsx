import { useState, useEffect } from 'react';
import { useCheckoutStore } from '../store/checkoutStore';

export default function CheckoutManager({ onClose, onLoad }) {
  const [checkouts, setCheckouts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCheckouts();
  }, []);

  const fetchCheckouts = async () => {
    try {
      const res = await fetch('http://localhost:4000/api/builder');
      const data = await res.json();
      if (data.success) {
        setCheckouts(data.checkouts);
      }
    } catch (error) {
      console.error('Erro ao carregar checkouts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLoad = (checkout) => {
    const config = {
      id: checkout._id,
      name: checkout.name,
      theme: checkout.theme,
      components: [
        { id: 'header', type: 'header', enabled: true, order: 0, props: { title: checkout.product.name } },
        { id: 'offer', type: 'offer', enabled: true, order: 1, props: { title: checkout.product.name, description: checkout.product.description } },
        { id: 'price', type: 'price', enabled: true, order: 2, props: { value: checkout.product.price } },
        { id: 'form', type: 'form', enabled: true, order: 3, props: {} },
        { id: 'cta', type: 'cta', enabled: true, order: 4, props: { text: 'Finalizar Pedido' } },
      ]
    };
    onLoad(config);
  };

  const handleDelete = async (id, name) => {
    if (!confirm(`Deseja realmente deletar o checkout "${name}"?\n\nEsta ação não pode ser desfeita.`)) return;
    
    try {
      const res = await fetch(`http://localhost:4000/api/builder/${id}`, { method: 'DELETE' });
      const data = await res.json();
      
      if (data.success) {
        setCheckouts(checkouts.filter(c => c._id !== id));
      } else {
        alert('Erro ao deletar checkout');
      }
    } catch (error) {
      console.error('Erro ao deletar:', error);
      alert('Erro ao deletar checkout');
    }
  };

  const handleClone = async (id) => {
    try {
      const res = await fetch(`http://localhost:4000/api/builder/${id}/clone`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'Cópia' })
      });
      if (res.ok) {
        fetchCheckouts();
      }
    } catch (error) {
      console.error('Erro ao clonar:', error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[80vh] overflow-hidden">
        <div className="p-6 border-b flex items-center justify-between">
          <h2 className="text-2xl font-bold">Meus Checkouts</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full mx-auto"></div>
            </div>
          ) : checkouts.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              Nenhum checkout salvo ainda
            </div>
          ) : (
            <div className="grid gap-4">
              {checkouts.map((checkout) => (
                <div key={checkout._id} className="border rounded-lg p-4 hover:border-blue-500 transition">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-bold text-lg mb-1">{checkout.name}</h3>
                      <p className="text-sm text-gray-600 mb-2">{checkout.product.name}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span>Template: {checkout.template}</span>
                        <span>R$ {checkout.product.price.toFixed(2)}</span>
                        <span className="text-xs">
                          {new Date(checkout.createdAt).toLocaleDateString('pt-BR')}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleLoad(checkout)}
                        className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
                      >
                        Carregar
                      </button>
                      <button
                        onClick={() => handleClone(checkout._id)}
                        className="px-3 py-1 bg-gray-200 text-gray-700 rounded text-sm hover:bg-gray-300"
                      >
                        Clonar
                      </button>
                      <button
                        onClick={() => handleDelete(checkout._id, checkout.name)}
                        className="px-3 py-1 bg-red-100 text-red-700 rounded text-sm hover:bg-red-200 transition"
                      >
                        Deletar
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
