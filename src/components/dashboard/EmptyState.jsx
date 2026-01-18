import { FileText, Plus } from 'lucide-react';

export default function EmptyState({ onCreateNew }) {
  return (
    <div className="flex items-center justify-center py-16 sm:py-24 md:py-32 px-4">
      <div className="text-center max-w-xl">
        {/* Ícone */}
        <div className="inline-flex items-center justify-center w-20 sm:w-24 md:w-28 h-20 sm:h-24 md:h-28 bg-slate-100 rounded-2xl sm:rounded-3xl mb-6 sm:mb-8 border-2 sm:border-4 border-dashed border-slate-300">
          <FileText className="w-10 sm:w-12 md:w-14 h-10 sm:h-12 md:h-14 text-slate-400" strokeWidth={1.5} />
        </div>

        {/* Título */}
        <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3 sm:mb-4 leading-tight px-4">
          Nenhum checkout criado ainda
        </h3>

        {/* Descrição */}
        <p className="text-base sm:text-lg text-slate-600 mb-8 sm:mb-10 leading-relaxed px-4 sm:px-8">
          Comece criando seu primeiro checkout de pagamento.<br className="hidden sm:inline" />
          <span className="inline sm:hidden"> </span>É rápido, simples e você pode personalizar tudo.
        </p>

        {/* CTA */}
        <button
          onClick={onCreateNew}
          className="inline-flex items-center gap-2 sm:gap-2.5 px-6 sm:px-8 py-3 sm:py-4 bg-blue-600 hover:bg-blue-700 text-white text-base sm:text-lg font-semibold rounded-lg sm:rounded-xl transition-all duration-150 shadow-lg shadow-blue-600/20 hover:shadow-xl hover:shadow-blue-600/30 hover:-translate-y-0.5"
        >
          <Plus className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2.5} />
          Criar meu primeiro checkout
        </button>
      </div>
    </div>
  );
}
