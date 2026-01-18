import { useState, useRef, useEffect } from 'react';
import { MoreVertical, Copy, Trash2 } from 'lucide-react';

export default function DropdownMenu({ onClone, onDelete }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleClone = () => {
    setIsOpen(false);
    onClone?.();
  };

  const handleDelete = () => {
    setIsOpen(false);
    onDelete?.();
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-400 hover:text-slate-700"
        aria-label="Mais opções"
      >
        <MoreVertical className="w-5 h-5" strokeWidth={2} />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-12 w-48 bg-white rounded-xl shadow-xl border-2 border-slate-200 py-2 z-20">
          <button
            onClick={handleClone}
            className="w-full flex items-center gap-3 px-4 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 transition-colors"
          >
            <Copy className="w-5 h-5" strokeWidth={2} />
            Clonar
          </button>
          
          <div className="my-1 border-t-2 border-slate-100" />
          
          <button
            onClick={handleDelete}
            className="w-full flex items-center gap-3 px-4 py-3 text-base font-medium text-red-600 hover:bg-red-50 transition-colors"
          >
            <Trash2 className="w-5 h-5" strokeWidth={2} />
            Excluir
          </button>
        </div>
      )}
    </div>
  );
}
