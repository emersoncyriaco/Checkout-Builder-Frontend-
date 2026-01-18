import { Edit3, Eye } from 'lucide-react';
import { clsx } from 'clsx';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import DropdownMenu from './DropdownMenu';

const typeBadges = {
  'pix-modal': {
    label: 'PIX Modal',
    className: 'bg-purple-100 text-purple-700 border-purple-300'
  },
  '2-step': {
    label: '2 Etapas',
    className: 'bg-blue-100 text-blue-700 border-blue-300'
  },
  '3-step': {
    label: '3 Etapas',
    className: 'bg-emerald-100 text-emerald-700 border-emerald-300'
  }
};

export default function CheckoutCard({ checkout, onEdit, onView, onClone, onDelete }) {
  const badge = typeBadges[checkout.settings?.checkoutType] || typeBadges['2-step'];
  
  const formatDate = (date) => {
    return format(new Date(date), "dd 'de' MMM, yyyy", { locale: ptBR });
  };

  return (
    <div className="bg-white rounded-xl sm:rounded-2xl border sm:border-2 border-slate-200 p-5 sm:p-6 md:p-8 hover:border-slate-300 hover:shadow-xl transition-all duration-200 group">
      {/* Header com Nome e Menu */}
      <div className="flex items-start justify-between mb-4 sm:mb-5">
        <div className="flex-1 min-w-0 pr-3 sm:pr-4">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-1 sm:mb-2 leading-tight">
            {checkout.name}
          </h3>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {checkout.product.name}
          </p>
        </div>
        
        <DropdownMenu
          onClone={() => onClone?.(checkout._id)}
          onDelete={() => onDelete?.(checkout._id)}
        />
      </div>

      {/* Badge de Tipo */}
      <div className="mb-4 sm:mb-6">
        <span className={clsx(
          'inline-flex items-center px-2.5 sm:px-3.5 py-1 sm:py-1.5 text-xs sm:text-sm font-bold rounded-md sm:rounded-lg border sm:border-2',
          badge.className
        )}>
          {badge.label}
        </span>
      </div>

      {/* Preço em DESTAQUE DOMINANTE */}
      <div className="mb-5 sm:mb-6 py-4 sm:py-6 border-y sm:border-y-2 border-slate-100">
        <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          R$ {checkout.product.price.toFixed(2).replace('.', ',')}
        </p>
      </div>

      {/* Data de Criação */}
      <div className="mb-5 sm:mb-6">
        <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
          Criado em {formatDate(checkout.createdAt)}
        </p>
      </div>

      {/* Ações Principais */}
      <div className="flex flex-col xs:flex-row gap-2 sm:gap-3">
        <button
          onClick={() => onEdit?.(checkout._id)}
          className="flex-1 flex items-center justify-center gap-2 sm:gap-2.5 px-4 sm:px-5 py-3 sm:py-3.5 bg-blue-600 hover:bg-blue-700 text-white text-sm sm:text-base font-semibold rounded-lg sm:rounded-xl transition-all duration-150 shadow-md hover:shadow-lg hover:-translate-y-0.5"
        >
          <Edit3 className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={2.5} />
          Editar
        </button>
        
        <button
          onClick={() => onView?.(checkout.slug)}
          className="flex-1 flex items-center justify-center gap-2 sm:gap-2.5 px-4 sm:px-5 py-3 sm:py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm sm:text-base font-semibold rounded-lg sm:rounded-xl transition-all duration-150"
        >
          <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={2.5} />
          Ver
        </button>
      </div>
    </div>
  );
}
