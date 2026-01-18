import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../layouts/DashboardLayout';
import Header from '../components/dashboard/Header';
import CheckoutCard from '../components/dashboard/CheckoutCard';
import EmptyState from '../components/dashboard/EmptyState';
import LoadingSkeleton from '../components/dashboard/LoadingSkeleton';

export default function BuilderList() {
  const navigate = useNavigate();
  const [checkouts, setCheckouts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCheckouts();
  }, []);

  const fetchCheckouts = async () => {
    try {
      const response = await fetch('http://localhost:4000/api/builder');
      const data = await response.json();
      if (data.success) {
        setCheckouts(data.checkouts);
      }
    } catch (error) {
      console.error('Erro ao carregar checkouts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleNew = () => {
    navigate('/builder/new');
  };

  const handleEdit = (id) => {
    navigate(`/builder/${id}`);
  };

  const handleView = (slug) => {
    window.open(`/checkout/${slug}`, '_blank');
  };

  const handleClone = async (id) => {
    try {
      const response = await fetch(`http://localhost:4000/api/builder/${id}/clone`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await response.json();
      if (data.success) {
        fetchCheckouts();
      }
    } catch (error) {
      console.error('Erro ao clonar:', error);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Tem certeza que deseja excluir este checkout?')) return;
    
    try {
      const response = await fetch(`http://localhost:4000/api/builder/${id}`, {
        method: 'DELETE'
      });
      const data = await response.json();
      if (data.success) {
        fetchCheckouts();
      }
    } catch (error) {
      console.error('Erro ao excluir:', error);
    }
  };

  return (
    <DashboardLayout>
      <Header
        title="Meus Checkouts"
        subtitle="Gerencie seus checkouts de vendas"
        onNew={handleNew}
      />

      <div className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <LoadingSkeleton />
          ) : checkouts.length === 0 ? (
            <EmptyState onCreateNew={handleNew} />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {checkouts.map((checkout) => (
                <CheckoutCard
                  key={checkout._id}
                  checkout={checkout}
                  onEdit={handleEdit}
                  onView={handleView}
                  onClone={handleClone}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
