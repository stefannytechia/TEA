import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Sun, Moon, Bath, Shirt, Coffee, School, Utensils, Gamepad2, 
  Droplet, Smile, Frown, Check, X, Bell, Volume2, Plus, Trash2, 
  ChevronRight, Sparkles, CheckSquare, Play
} from 'lucide-react';
import { PecsCard } from '../types';

// Voice helper to synthesize speech
const speakText = (text: string) => {
  if ('speechSynthesis' in window) {
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'pt-BR';
    utterance.rate = 0.9; // Slightly slower for clarity
    window.speechSynthesis.speak(utterance);
  } else {
    console.warn('Text-to-speech speech synthesis not supported in this browser.');
  }
};

// Map icons manually to keep complete TS safety
const getIconComponent = (id: string, size = 32) => {
  const iconMap: Record<string, React.ReactNode> = {
    acordar: <Sun size={size} className="text-amber-500" />,
    banho: <Bath size={size} className="text-sky-500" />,
    dentes: <Sparkles size={size} className="text-teal-500" />,
    vestir: <Shirt size={size} className="text-indigo-500" />,
    cafe: <Coffee size={size} className="text-emerald-500" />,
    escola: <School size={size} className="text-blue-500" />,
    refeicao: <Utensils size={size} className="text-orange-500" />,
    brincar: <Gamepad2 size={size} className="text-purple-500" />,
    agua: <Droplet size={size} className="text-sky-600" />,
    feliz: <Smile size={size} className="text-emerald-500" />,
    triste: <Frown size={size} className="text-rose-500" />,
    dormir: <Moon size={size} className="text-indigo-900" />,
    sim: <Check size={size} className="text-emerald-600" />,
    nao: <X size={size} className="text-rose-600" />,
    quero: <Smile size={size} className="text-violet-500" />,
    ajuda: <Bell size={size} className="text-pink-500" />,
  };
  return iconMap[id] || <Sparkles size={size} className="text-slate-500" />;
};

const INITIAL_PECS_CARDS: PecsCard[] = [
  { id: 'quero', label: 'Eu quero', category: 'comunicacao', imageUrl: 'quero', soundText: 'Eu quero' },
  { id: 'ajuda', label: 'Ajuda', category: 'comunicacao', imageUrl: 'ajuda', soundText: 'Ajuda' },
  { id: 'sim', label: 'Sim', category: 'comunicacao', imageUrl: 'sim', soundText: 'Sim' },
  { id: 'nao', label: 'Não', category: 'comunicacao', imageUrl: 'nao', soundText: 'Não' },
  
  { id: 'acordar', label: 'Acordar', category: 'rotina', imageUrl: 'acordar', soundText: 'Acordar' },
  { id: 'banho', label: 'Banho', category: 'rotina', imageUrl: 'banho', soundText: 'Tomar banho' },
  { id: 'dentes', label: 'Escovar dentes', category: 'rotina', imageUrl: 'dentes', soundText: 'Escovar os dentes' },
  { id: 'vestir', label: 'Vestir roupa', category: 'rotina', imageUrl: 'vestir', soundText: 'Vestir a roupa' },
  { id: 'cafe', label: 'Comer', category: 'alimentos', imageUrl: 'cafe', soundText: 'Comer' },
  { id: 'agua', label: 'Água', category: 'alimentos', imageUrl: 'agua', soundText: 'Beber água' },
  
  { id: 'escola', label: 'Ir para Escola', category: 'rotina', imageUrl: 'escola', soundText: 'Ir para a escola' },
  { id: 'brincar', label: 'Brincar', category: 'rotina', imageUrl: 'brincar', soundText: 'Brincar' },
  { id: 'dormir', label: 'Dormir', category: 'rotina', imageUrl: 'dormir', soundText: 'Dormir' },
  
  { id: 'feliz', label: 'Feliz', category: 'sentimentos', imageUrl: 'feliz', soundText: 'Estou feliz' },
  { id: 'triste', label: 'Triste', category: 'sentimentos', imageUrl: 'triste', soundText: 'Estou triste' },
];

export default function PECSBoard() {
  const [cards, setCards] = useState<PecsCard[]>(() => {
    const saved = localStorage.getItem('portal_tea_custom_pecs');
    if (saved) {
      try { return [...INITIAL_PECS_CARDS, ...JSON.parse(saved)]; } catch (e) { return INITIAL_PECS_CARDS; }
    }
    return INITIAL_PECS_CARDS;
  });

  const [activePhrase, setActivePhrase] = useState<PecsCard[]>([]);
  const [activeTab, setActiveTab] = useState<'all' | 'rotina' | 'comunicacao' | 'sentimentos' | 'alimentos'>('all');
  
  // Custom Card Creator state
  const [showCreator, setShowCreator] = useState(false);
  const [newLabel, setNewLabel] = useState('');
  const [newCat, setNewCat] = useState<'rotina' | 'comunicacao' | 'sentimentos' | 'alimentos'>('comunicacao');
  const [newPronun, setNewPronun] = useState('');

  const [routineStatus, setRoutineStatus] = useState<Record<string, boolean>>({});

  const handleCardClick = (card: PecsCard) => {
    speakText(card.soundText);
    setActivePhrase((prev) => [...prev, card]);
  };

  const clearPhrase = () => {
    setActivePhrase([]);
  };

  const removeLastFromPhrase = () => {
    setActivePhrase((prev) => prev.slice(0, -1));
  };

  const playWholePhrase = () => {
    if (activePhrase.length === 0) return;
    const fullText = activePhrase.map(c => c.soundText).join(', ');
    speakText(fullText);
  };

  const handleCreateCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLabel.trim()) return;

    const customId = 'custom_' + Date.now();
    const newCard: PecsCard = {
      id: customId,
      label: newLabel,
      category: newCat,
      imageUrl: 'custom',
      soundText: newPronun.trim() || newLabel
    };

    const saved = localStorage.getItem('portal_tea_custom_pecs');
    const customList = saved ? JSON.parse(saved) : [];
    const updatedCustom = [...customList, newCard];
    localStorage.setItem('portal_tea_custom_pecs', JSON.stringify(updatedCustom));

    setCards([...INITIAL_PECS_CARDS, ...updatedCustom]);
    setNewLabel('');
    setNewPronun('');
    setShowCreator(false);
    speakText("Novo cartão criado");
  };

  const handleDeleteCustomCard = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const saved = localStorage.getItem('portal_tea_custom_pecs');
    if (!saved) return;
    const customList = JSON.parse(saved) as PecsCard[];
    const filtered = customList.filter(c => c.id !== id);
    localStorage.setItem('portal_tea_custom_pecs', JSON.stringify(filtered));
    setCards([...INITIAL_PECS_CARDS, ...filtered]);
  };

  const toggleRoutineItem = (id: string) => {
    setRoutineStatus(prev => {
      const updated = { ...prev, [id]: !prev[id] };
      if (updated[id]) {
        speakText("Feito!");
      }
      return updated;
    });
  };

  const filteredCards = activeTab === 'all' 
    ? cards 
    : cards.filter(c => c.category === activeTab);

  return (
    <div className="space-y-8" id="pecs-communication-section">
      <div className="bg-gradient-to-r from-emerald-50 to-sky-50 dark:from-slate-900/40 dark:to-slate-800/45 p-6 rounded-3xl border border-emerald-100 dark:border-emerald-900/30">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 px-3 py-1 rounded-full text-sm font-semibold mb-3">
            <Sparkles size={16} />
            Evidência Científica: Comunicação Alternativa (CAA)
          </div>
          <h3 className="font-display text-2xl md:text-3xl text-slate-800 dark:text-slate-100 font-bold mb-2">
            Comunicação Funcional e Organização Diária
          </h3>
          <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed">
            O uso de suportes visuais de comunicação (como PECS) e de rotinas estruturadas é uma das práticas com maior evidência científica no autismo. Eles diminuem a ansiedade, prevenindo crises ao tornar o dia previsível, e estimulam a fala funcional pelo pareamento visual e sonoro.
          </p>
        </div>
      </div>

      {/* Phrase Builder Board */}
      <div className="bg-slate-50 dark:bg-slate-900/80 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm relative">
        <h4 className="font-display font-semibold text-slate-800 dark:text-slate-100 text-lg mb-4 flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
          Prancha de Comunicação Ativa / Construa sua Frase
        </h4>

        {/* Selected Cards Bar */}
        <div className="min-h-[140px] bg-white dark:bg-slate-950 rounded-2xl p-4 border-2 border-dashed border-slate-300 dark:border-slate-800 flex flex-wrap items-center gap-3 transition-colors mb-4">
          {activePhrase.length === 0 ? (
            <div className="w-full text-center py-6 text-slate-400 dark:text-slate-500 text-sm">
              <Volume2 className="mx-auto mb-2 opacity-60" size={28} />
              Clique nos cartões abaixo para montar uma solicitação de voz.
            </div>
          ) : (
            activePhrase.map((card, idx) => (
              <motion.div 
                key={card.id + '-' + idx}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                onClick={() => speakText(card.soundText)}
                className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 p-3 rounded-xl flex flex-col items-center justify-between w-24 h-24 shadow-sm cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors relative group"
              >
                {getIconComponent(card.id, 28)}
                <span className="text-[11px] font-medium text-slate-700 dark:text-slate-300 truncate w-full text-center mt-1">
                  {card.label}
                </span>
              </motion.div>
            ))
          )}
        </div>

        {/* Sound controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            <button 
              onClick={playWholePhrase}
              disabled={activePhrase.length === 0}
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded-xl font-medium text-sm flex items-center gap-2 transition-all shadow-sm shadow-emerald-600/10 cursor-pointer"
            >
              <Volume2 size={18} />
              Ouvir Frase Completa
            </button>
            <button 
              onClick={removeLastFromPhrase}
              disabled={activePhrase.length === 0}
              className="px-4 py-2.5 bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 disabled:opacity-50 rounded-xl font-medium text-sm transition-colors cursor-pointer"
            >
              Desfazer
            </button>
          </div>
          <button 
            onClick={clearPhrase}
            disabled={activePhrase.length === 0}
            className="text-rose-500 hover:text-rose-600 font-medium text-sm flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Trash2 size={16} />
            Limpar Prancha
          </button>
        </div>
      </div>

      {/* PECS Catalog */}
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1.5 rounded-2xl w-fit">
            <button 
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-xl text-xs md:text-sm font-medium transition-colors cursor-pointer ${activeTab === 'all' ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'}`}
            >
              Todos
            </button>
            <button 
              onClick={() => setActiveTab('comunicacao')}
              className={`px-4 py-2 rounded-xl text-xs md:text-sm font-medium transition-colors cursor-pointer ${activeTab === 'comunicacao' ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'}`}
            >
              Interação / Fala
            </button>
            <button 
              onClick={() => setActiveTab('rotina')}
              className={`px-4 py-2 rounded-xl text-xs md:text-sm font-medium transition-colors cursor-pointer ${activeTab === 'rotina' ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'}`}
            >
              Rotina Principal
            </button>
            <button 
              onClick={() => setActiveTab('alimentos')}
              className={`px-4 py-2 rounded-xl text-xs md:text-sm font-medium transition-colors cursor-pointer ${activeTab === 'alimentos' ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'}`}
            >
              Necessidades/Comida
            </button>
            <button 
              onClick={() => setActiveTab('sentimentos')}
              className={`px-4 py-2 rounded-xl text-xs md:text-sm font-medium transition-colors cursor-pointer ${activeTab === 'sentimentos' ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'}`}
            >
              Opinião/Sentimento
            </button>
          </div>

          <button 
            onClick={() => setShowCreator(!showCreator)}
            className="px-4 py-2.5 bg-sky-100 hover:bg-sky-200 dark:bg-sky-950 dark:hover:bg-sky-900 text-sky-800 dark:text-sky-300 rounded-xl font-semibold text-xs md:text-sm flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Plus size={16} />
            Criar Novo Cartão
          </button>
        </div>

        {/* Custom card creator panel */}
        {showCreator && (
          <motion.form 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleCreateCard}
            className="p-5 bg-white dark:bg-slate-950 border border-sky-100 dark:border-sky-950/80 rounded-2xl grid grid-cols-1 md:grid-cols-4 gap-4"
          >
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Nome do Cartão (Rótulo)</label>
              <input 
                type="text" 
                placeholder="Ex: Escovar os dentes" 
                value={newLabel}
                onChange={(e) => setNewLabel(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 bg-transparent text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Pronúncia por Áudio (Opcional)</label>
              <input 
                type="text" 
                placeholder="Ex: Quero escovar os dentes agora" 
                value={newPronun}
                onChange={(e) => setNewPronun(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 bg-transparent text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Categoria</label>
              <select 
                value={newCat}
                onChange={(e) => setNewCat(e.target.value as any)}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 bg-white dark:bg-slate-900 text-sm"
              >
                <option value="comunicacao">Interação / Fala</option>
                <option value="rotina">Rotina Principal</option>
                <option value="alimentos">Necessidades/Comida</option>
                <option value="sentimentos">Opinião/Sentimento</option>
              </select>
            </div>
            <div className="flex items-end">
              <button 
                type="submit" 
                className="w-full h-10 bg-sky-600 hover:bg-sky-500 text-white rounded-xl font-medium text-sm transition-colors cursor-pointer"
              >
                Salvar Cartão
              </button>
            </div>
          </motion.form>
        )}

        {/* PECS Cards Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
          {filteredCards.map((card) => {
            const isCustom = card.id.startsWith('custom_');
            return (
              <motion.div 
                key={card.id}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleCardClick(card)}
                className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl flex flex-col items-center justify-between text-center min-h-[110px] sm:min-h-[120px] shadow-xs hover:shadow-md cursor-pointer group active:bg-emerald-50 dark:active:bg-emerald-950/20 transition-all relative border-b-4 hover:border-b-emerald-400"
              >
                <div className="relative flex-1 flex items-center justify-center p-2">
                  {getIconComponent(card.id, 34)}
                </div>
                
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 truncate w-full pt-1.5 tracking-tight">
                  {card.label}
                </span>

                {isCustom && (
                  <button 
                    onClick={(e) => handleDeleteCustomCard(card.id, e)}
                    className="absolute top-1.5 right-1.5 p-1 text-slate-300 hover:text-rose-500 rounded-lg scale-0 group-hover:scale-100 transition-all"
                    title="Excluir cartão customizado"
                  >
                    <Trash2 size={12} />
                  </button>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Routine Planner & Checklist */}
      <div className="bg-white dark:bg-slate-950 p-6 rounded-3xl border border-slate-200 dark:border-slate-800">
        <h4 className="font-display font-semibold text-lg text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
          <CheckSquare size={20} className="text-emerald-500" />
          Acompanhamento de Passos para Autonomia Diária
        </h4>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-5 leading-relaxed">
          Tornar etapas complexas em passos menores é chamado de <strong>Encadeamento de Tarefas</strong>. Marque as atividades completadas ao longo do dia para incentivar a autonomia.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Daily morning task checklist */}
          <div className="p-4 bg-amber-50/50 dark:bg-slate-900/40 rounded-2xl border border-amber-100 dark:border-amber-950/30">
            <h5 className="font-display font-semibold text-amber-800 dark:text-amber-400 text-sm mb-3 flex items-center gap-1.5">
              <Sun size={16} />
              Rotina da Manhã Autônoma
            </h5>
            <div className="space-y-2.5">
              {[
                { id: 'rot_acorda', text: 'Acordar descansado e espreguiçar' },
                { id: 'rot_banheiro', text: 'Usar o banheiro' },
                { id: 'rot_dentes', text: 'Escovar os dentes' },
                { id: 'rot_vestir', text: 'Colocar a roupa do dia' },
                { id: 'rot_cafe', text: 'Comer o café da manhã' },
              ].map(item => (
                <label 
                  key={item.id} 
                  className="flex items-center gap-3 p-2 bg-white dark:bg-slate-950/80 rounded-xl cursor-pointer hover:bg-white/80 dark:hover:bg-slate-900 border border-slate-100 dark:border-slate-900 transition-colors"
                >
                  <input 
                    type="checkbox" 
                    checked={!!routineStatus[item.id]} 
                    onChange={() => toggleRoutineItem(item.id)}
                    className="w-4 h-4 text-emerald-600 border-slate-300 dark:border-slate-700 rounded-sm focus:ring-emerald-500 bg-transparent"
                  />
                  <span className={`text-xs md:text-sm ${routineStatus[item.id] ? 'line-through text-slate-400 dark:text-slate-500 font-medium' : 'text-slate-700 dark:text-slate-300'}`}>
                    {item.text}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Daily evening task checklist */}
          <div className="p-4 bg-indigo-50/40 dark:bg-slate-900/45 rounded-2xl border border-indigo-100/80 dark:border-indigo-950/20">
            <h5 className="font-display font-semibold text-indigo-800 dark:text-indigo-400 text-sm mb-3 flex items-center gap-1.5">
              <Moon size={16} />
              Rotina para Adormecer com Calma
            </h5>
            <div className="space-y-2.5">
              {[
                { id: 'rot_brinqued', text: 'Guardar os brinquedos / Organizar o quarto' },
                { id: 'rot_eletr', text: 'Desligar tablets e celulares (1h antes)' },
                { id: 'rot_banho', text: 'Banho morno relaxante' },
                { id: 'rot_pijama', text: 'Colocar o pijama confortável' },
                { id: 'rot_cama', text: 'Deitar e ler uma história visual' },
              ].map(item => (
                <label 
                  key={item.id} 
                  className="flex items-center gap-3 p-2 bg-white dark:bg-slate-950/80 rounded-xl cursor-pointer hover:bg-white/80 dark:hover:bg-slate-900 border border-slate-100 dark:border-slate-900 transition-colors"
                >
                  <input 
                    type="checkbox" 
                    checked={!!routineStatus[item.id]} 
                    onChange={() => toggleRoutineItem(item.id)}
                    className="w-4 h-4 text-emerald-600 border-slate-300 dark:border-slate-700 rounded-sm focus:ring-emerald-500 bg-transparent"
                  />
                  <span className={`text-xs md:text-sm ${routineStatus[item.id] ? 'line-through text-slate-400 dark:text-slate-500 font-medium' : 'text-slate-700 dark:text-slate-300'}`}>
                    {item.text}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
