import { useState } from 'react';
import { useCheckoutStore } from '../store/checkoutStore';
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, useSortable, arrayMove } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import CheckoutManager from './CheckoutManager';
import TemplateGallery from './TemplateGallery';

function SortableItem({ id, children }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });
  
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };
  
  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      {children}
    </div>
  );
}

export default function Builder() {
  const { config, updateTheme, toggleComponent, updateComponent, reorderComponents, saveConfig, loadConfig } = useCheckoutStore();
  const [selectedComp, setSelectedComp] = useState(null);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('components');
  const [showManager, setShowManager] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  
  const sensors = useSensors(useSensor(PointerSensor));
  
  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      const oldIndex = config.components.findIndex(c => c.id === active.id);
      const newIndex = config.components.findIndex(c => c.id === over.id);
      const reordered = arrayMove(config.components, oldIndex, newIndex).map((c, i) => ({
        ...c,
        order: i
      }));
      reorderComponents(reordered);
    }
  };
  
  const handleSave = async () => {
    setSaving(true);
    try {
      await saveConfig();
      alert('Checkout salvo com sucesso!');
    } catch (error) {
      alert('Erro ao salvar: ' + error.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      {showManager && (
        <CheckoutManager 
          onClose={() => setShowManager(false)} 
          onLoad={(config) => {
            loadConfig(config);
            setShowManager(false);
          }} 
        />
      )}
      
      {showTemplates && (
        <TemplateGallery
          onClose={() => setShowTemplates(false)}
          onSelect={(template) => {
            loadConfig({ ...config, theme: template.theme, components: template.components });
            setShowTemplates(false);
          }}
        />
      )}
      
      <div className="flex h-screen bg-gray-100">
        <div className="w-80 bg-white border-r border-gray-200 overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-2xl font-bold">Builder</h1>
            </div>
            
            <div className="grid grid-cols-2 gap-2 mb-4">
              <button
                onClick={handleSave}
                disabled={saving}
                className="px-3 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
              >
                {saving ? 'Salvando...' : 'Salvar'}
              </button>
              <button
                onClick={() => setShowManager(true)}
                className="px-3 py-2 bg-gray-700 text-white rounded-lg text-sm font-medium hover:bg-gray-800"
              >
                Carregar
              </button>
            </div>
            
            <button
              onClick={() => setShowTemplates(true)}
              className="w-full px-3 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 mb-6"
            >
              Templates
            </button>
          
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setActiveTab('components')}
              className={`flex-1 py-2 px-3 rounded text-sm font-medium ${
                activeTab === 'components' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-700'
              }`}
            >
              Componentes
            </button>
            <button
              onClick={() => setActiveTab('theme')}
              className={`flex-1 py-2 px-3 rounded text-sm font-medium ${
                activeTab === 'theme' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-700'
              }`}
            >
              Tema
            </button>
          </div>

          {activeTab === 'theme' && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Cor Primária</label>
                <input
                  type="color"
                  value={config.theme.primaryColor}
                  onChange={(e) => updateTheme({ primaryColor: e.target.value })}
                  className="w-full h-10 rounded cursor-pointer"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Cor Secundária</label>
                <input
                  type="color"
                  value={config.theme.secondaryColor}
                  onChange={(e) => updateTheme({ secondaryColor: e.target.value })}
                  className="w-full h-10 rounded cursor-pointer"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Cor de Fundo</label>
                <input
                  type="color"
                  value={config.theme.backgroundColor}
                  onChange={(e) => updateTheme({ backgroundColor: e.target.value })}
                  className="w-full h-10 rounded cursor-pointer"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Cor do Texto</label>
                <input
                  type="color"
                  value={config.theme.textColor}
                  onChange={(e) => updateTheme({ textColor: e.target.value })}
                  className="w-full h-10 rounded cursor-pointer"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Raio de Borda</label>
                <select
                  value={config.theme.radius}
                  onChange={(e) => updateTheme({ radius: e.target.value })}
                  className="w-full px-3 py-2 border rounded"
                >
                  <option value="0px">Sem bordas</option>
                  <option value="4px">Pequeno</option>
                  <option value="8px">Médio</option>
                  <option value="16px">Grande</option>
                </select>
              </div>
            </div>
          )}

          {activeTab === 'components' && (
            <div>
              <h2 className="text-sm font-semibold mb-3 text-gray-700">
                Arraste para reordenar
              </h2>
              <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                <SortableContext items={config.components.map(c => c.id)} strategy={verticalListSortingStrategy}>
                  <div className="space-y-2">
                    {config.components.map((comp) => (
                      <SortableItem key={comp.id} id={comp.id}>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded cursor-move hover:bg-gray-100">
                          <div className="flex items-center gap-2">
                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
                            </svg>
                            <span className="font-medium capitalize">{comp.type}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setSelectedComp(comp.id === selectedComp ? null : comp.id)}
                              className="text-xs text-blue-600 hover:text-blue-800"
                            >
                              Editar
                            </button>
                            <button
                              onClick={() => toggleComponent(comp.id)}
                              className={`px-3 py-1 rounded text-xs font-medium ${
                                comp.enabled ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-600'
                              }`}
                            >
                              {comp.enabled ? 'ON' : 'OFF'}
                            </button>
                          </div>
                        </div>
                        
                        {selectedComp === comp.id && (
                          <div className="mt-2 p-3 bg-white border rounded space-y-2">
                            {comp.type === 'header' && (
                              <input
                                type="text"
                                value={comp.props.title}
                                onChange={(e) => updateComponent(comp.id, { title: e.target.value })}
                                placeholder="Título"
                                className="w-full px-3 py-2 border rounded text-sm"
                              />
                            )}
                            {comp.type === 'offer' && (
                              <>
                                <input
                                  type="text"
                                  value={comp.props.title}
                                  onChange={(e) => updateComponent(comp.id, { title: e.target.value })}
                                  placeholder="Título"
                                  className="w-full px-3 py-2 border rounded text-sm"
                                />
                                <textarea
                                  value={comp.props.description}
                                  onChange={(e) => updateComponent(comp.id, { description: e.target.value })}
                                  placeholder="Descrição"
                                  className="w-full px-3 py-2 border rounded text-sm"
                                  rows="2"
                                />
                              </>
                            )}
                            {comp.type === 'price' && (
                              <>
                                <input
                                  type="number"
                                  value={comp.props.value}
                                  onChange={(e) => updateComponent(comp.id, { value: parseFloat(e.target.value) })}
                                  placeholder="Valor"
                                  className="w-full px-3 py-2 border rounded text-sm"
                                  step="0.01"
                                />
                                <input
                                  type="number"
                                  value={comp.props.discount || ''}
                                  onChange={(e) => updateComponent(comp.id, { discount: parseFloat(e.target.value) || null })}
                                  placeholder="Valor antigo (opcional)"
                                  className="w-full px-3 py-2 border rounded text-sm"
                                  step="0.01"
                                />
                              </>
                            )}
                            {comp.type === 'cta' && (
                              <input
                                type="text"
                                value={comp.props.text}
                                onChange={(e) => updateComponent(comp.id, { text: e.target.value })}
                                placeholder="Texto do botão"
                                className="w-full px-3 py-2 border rounded text-sm"
                              />
                            )}
                          </div>
                        )}
                      </SortableItem>
                    ))}
                  </div>
                </SortableContext>
              </DndContext>
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8"
          style={{ 
            backgroundColor: config.theme.backgroundColor,
            color: config.theme.textColor,
          }}
        >
          {config.components
            .filter(c => c.enabled)
            .sort((a, b) => a.order - b.order)
            .map((comp) => (
              <div key={comp.id} className="mb-6">
                {comp.type === 'header' && (
                  <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold" style={{ color: config.theme.primaryColor }}>
                      {comp.props.title}
                    </h1>
                  </div>
                )}
                
                {comp.type === 'offer' && (
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold mb-2">{comp.props.title}</h2>
                    <p className="text-gray-600">{comp.props.description}</p>
                  </div>
                )}
                
                {comp.type === 'price' && (
                  <div className="mb-6 p-6 bg-gray-50 rounded-lg" style={{ borderRadius: config.theme.radius }}>
                    <div className="flex items-center gap-4">
                      <span className="text-3xl font-bold" style={{ color: config.theme.primaryColor }}>
                        R$ {comp.props.value.toFixed(2)}
                      </span>
                      {comp.props.discount && (
                        <span className="text-xl text-gray-400 line-through">
                          R$ {comp.props.discount.toFixed(2)}
                        </span>
                      )}
                    </div>
                  </div>
                )}
                
                {comp.type === 'form' && (
                  <div className="mb-6">
                    <div className="space-y-4">
                      <input
                        type="text"
                        placeholder="Nome completo"
                        className="w-full px-4 py-3 border rounded-lg"
                        style={{ borderRadius: config.theme.radius }}
                      />
                      <input
                        type="email"
                        placeholder="E-mail"
                        className="w-full px-4 py-3 border rounded-lg"
                        style={{ borderRadius: config.theme.radius }}
                      />
                      <input
                        type="tel"
                        placeholder="Telefone"
                        className="w-full px-4 py-3 border rounded-lg"
                        style={{ borderRadius: config.theme.radius }}
                      />
                    </div>
                  </div>
                )}
                
                {comp.type === 'cta' && (
                  <button
                    className="w-full py-4 rounded-lg text-white font-bold text-lg"
                    style={{ 
                      backgroundColor: config.theme.primaryColor,
                      borderRadius: config.theme.radius 
                    }}
                  >
                    {comp.props.text}
                  </button>
                )}
              </div>
            ))}
        </div>
      </div>
    </div>
    </>
  );
}
