export default function LoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div
          key={i}
          className="bg-white rounded-xl sm:rounded-2xl border sm:border-2 border-slate-200 p-5 sm:p-6 md:p-8 animate-pulse"
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-4 sm:mb-5">
            <div className="flex-1 space-y-2 sm:space-y-3">
              <div className="h-5 sm:h-6 bg-slate-200 rounded-lg w-3/4"></div>
              <div className="h-4 sm:h-5 bg-slate-100 rounded-lg w-1/2"></div>
            </div>
            <div className="w-5 sm:w-6 h-5 sm:h-6 bg-slate-100 rounded-lg"></div>
          </div>

          {/* Badge */}
          <div className="mb-4 sm:mb-6">
            <div className="h-6 sm:h-8 bg-slate-100 rounded-lg w-24 sm:w-28"></div>
          </div>

          {/* Preço */}
          <div className="mb-5 sm:mb-6 py-4 sm:py-6 border-y sm:border-y-2 border-slate-100">
            <div className="h-8 sm:h-10 bg-slate-200 rounded-lg w-32 sm:w-36"></div>
          </div>

          {/* Data */}
          <div className="mb-5 sm:mb-6">
            <div className="h-3 sm:h-4 bg-slate-100 rounded-lg w-40 sm:w-48"></div>
          </div>

          {/* Botões */}
          <div className="flex flex-col xs:flex-row gap-2 sm:gap-3">
            <div className="flex-1 h-10 sm:h-12 bg-slate-200 rounded-lg sm:rounded-xl"></div>
            <div className="flex-1 h-10 sm:h-12 bg-slate-100 rounded-lg sm:rounded-xl"></div>
          </div>
        </div>
      ))}
    </div>
  );
}
