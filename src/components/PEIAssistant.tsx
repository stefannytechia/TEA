import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Building, BookOpen, Scale, Award, FileText, CheckCircle2, AlertTriangle, 
  HelpCircle, Printer, Plus, Info, Sparkles, Download, RefreshCw
} from 'lucide-react';

interface PredefinedAdaptation {
  id: string;
  category: 'ambiente' | 'didatica' | 'avaliacao' | 'social';
  title: string;
  description: string;
}

const PREDEFINED_ADAPTATIONS: PredefinedAdaptation[] = [
  { id: 'adapt_1', category: 'ambiente', title: 'Acesso a Protetor Auricular', description: 'Permitir o uso de abafadores de ruído em momentos de barulho excessivo (recreio, sinal escolar, assembleias).' },
  { id: 'adapt_2', category: 'ambiente', title: 'Cantinho da Calma (Canto Regulador)', description: 'Espaço neutro na escola com poucos estímulos visuais e táteis para autorregulação em caso de sobrecarga.' },
  { id: 'adapt_3', category: 'ambiente', title: 'Assento Estratégico', description: 'Posicionar a carteira nas primeiras fileiras, longe de janelas ou portas para minimizar distração visual/auditiva.' },
  { id: 'adapt_4', category: 'didatica', title: 'Apoio com Cronograma Visual', description: 'Rotina visual colada na mesa do aluno mostrando a sequência de matérias e o tempo estimado.' },
  { id: 'adapt_5', category: 'didatica', title: 'Fracionamento de Comandos', description: 'Explicar as instruções de uma atividade complexa passo a passo (uma tarefa por vez), em vez de uma lista longa.' },
  { id: 'adapt_6', category: 'didatica', title: 'Suporte de Hiperfoco', description: 'Utilizar o tema de interesse especial do aluno (ex: dinossauros, planetas, trens) como contexto em problemas matemáticos ou leituras.' },
  { id: 'adapt_7', category: 'avaliacao', title: 'Tempo Adicional', description: 'Garantir tempo estendido para a realização de provas e avaliações formativas.' },
  { id: 'adapt_8', category: 'avaliacao', title: 'Avaliação em Ambiente Separado', description: 'Realizar exames em uma sala com menos estudantes para evitar sobrecarga tátil e sonora.' },
  { id: 'adapt_9', category: 'avaliacao', title: 'Simplificação de Enunciados', description: 'Enunciados curtos, diretos, sem figuras ambíguas ou metáforas complexas.' },
  { id: 'adapt_10', category: 'social', title: 'Zonas de Mediação de Par', description: 'Incentivar e estruturar brincadeiras com regras simples durante o recreio com 1 ou 2 colegas tutores preparados.' },
  { id: 'adapt_11', category: 'social', title: 'Preparação para Transições', description: 'Avisar o aluno individualmente 5 e 2 minutos antes do término de uma atividade.' },
];

export default function PEIAssistant() {
  const [studentName, setStudentName] = useState('');
  const [studentAge, setStudentAge] = useState('');
  
  // Custom Strengths and Triggers
  const [strengths, setStrengths] = useState<string[]>([]);
  const [triggers, setTriggers] = useState<string[]>([]);
  const [newStrength, setNewStrength] = useState('');
  const [newTrigger, setNewTrigger] = useState('');

  // Selected Adaptations
  const [selectedAdaptations, setSelectedAdaptations] = useState<string[]>(['adapt_1', 'adapt_4', 'adapt_7']);
  
  // Custom Adaptation Added by User
  const [customAdaptations, setCustomAdaptations] = useState<string[]>([]);
  const [newCustomAdapt, setNewCustomAdapt] = useState('');

  const [isGenerated, setIsGenerated] = useState(false);

  const addStrength = () => {
    if (newStrength.trim() && !strengths.includes(newStrength.trim())) {
      setStrengths([...strengths, newStrength.trim()]);
      setNewStrength('');
    }
  };

  const removeStrength = (item: string) => {
    setStrengths(strengths.filter(s => s !== item));
  };

  const addTrigger = () => {
    if (newTrigger.trim() && !triggers.includes(newTrigger.trim())) {
      setTriggers([...triggers, newTrigger.trim()]);
      setNewTrigger('');
    }
  };

  const removeTrigger = (item: string) => {
    setTriggers(triggers.filter(t => t !== item));
  };

  const addCustomAdaptation = () => {
    if (newCustomAdapt.trim() && !customAdaptations.includes(newCustomAdapt.trim())) {
      setCustomAdaptations([...customAdaptations, newCustomAdapt.trim()]);
      setNewCustomAdapt('');
    }
  };

  const removeCustomAdaptation = (idx: number) => {
    setCustomAdaptations(customAdaptations.filter((_, i) => i !== idx));
  };

  const toggleAdaptation = (id: string) => {
    setSelectedAdaptations(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const handlePrint = () => {
    window.print();
  };

  const handlePrepopulate = () => {
    setStudentName('Lucca');
    setStudentAge('7');
    setStrengths(['Excelente memória visual', 'Hiperfoco em Astronomia/Planetas', 'Facilidade com quebra-cabeças e números']);
    setTriggers(['Sinal escolar barulhento', 'Ambiente muito tumultuado ou com luz piscando', 'Mudanças imprevistas na grade de aulas']);
    setSelectedAdaptations(['adapt_1', 'adapt_2', 'adapt_4', 'adapt_5', 'adapt_6', 'adapt_7', 'adapt_11']);
    setIsGenerated(true);
  };

  return (
    <div className="space-y-8" id="inclusao-escolar-section">
      {/* Legislative Rights Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-gradient-to-r from-sky-50 to-blue-50 dark:from-slate-900/40 dark:to-slate-800/45 p-6 rounded-3xl border border-sky-100 dark:border-sky-900/30">
            <div className="inline-flex items-center gap-2 bg-sky-100 dark:bg-sky-950/70 text-sky-800 dark:text-sky-300 px-3 py-1 rounded-full text-xs font-semibold mb-3">
              <Scale size={14} />
              Marco Legal Brasileiro do Transtorno do Espectro Autista
            </div>
            <h3 className="font-display text-2xl text-slate-800 dark:text-slate-100 font-bold mb-2">
              Direitos que Garantem a Inclusão
            </h3>
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-4">
              A inclusão de estudantes autistas não é um favor concedido pela escola, mas um direito público garantido por leis federais robustas no Brasil. Conhecer as bases legais é fundamental para dialogar ativamente com coordenações pedagógicas.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-white dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-2xs">
                <h4 className="font-display font-semibold text-sky-800 dark:text-sky-400 text-sm mb-1.5 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-500"></span>
                  Lei Berenice Piana (12.764)
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Estabelece que pessoas com TEA são consideradas pessoas com deficiência para todos os efeitos legais, assegurando o direito de matrícula obrigatória em escolas comuns.
                </p>
              </div>

              <div className="p-4 bg-white dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-2xs">
                <h4 className="font-display font-semibold text-indigo-700 dark:text-indigo-400 text-sm mb-1.5 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                  Plano e Mediação Escolar
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Garante o direito a acompanhante especializado em classe comum (mediador pedagógico) caso haja necessidade comprovada de apoio à comunicação, locomoção e higiene.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* What is PEI */}
        <div className="bg-slate-50 dark:bg-slate-900/60 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <BookOpen className="text-sky-600" size={20} />
              <h4 className="font-display font-bold text-slate-800 dark:text-slate-100 text-base">O que é o PEI?</h4>
            </div>
            <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
              O **Plano de Ensino Individualizado (PEI)** é uma bússola terapêutico-pedagógica. Ele registra, de maneira personalizada, os objetivos académicos do aluno, as flexibilizações curriculares e os apoios que serão ofertados para que ele participe ativamente das atividades escolares.
            </p>
            <div className="p-3.5 bg-sky-100/30 dark:bg-sky-950/20 rounded-xl flex items-start gap-2 border border-sky-100/60 dark:border-sky-950/40">
              <Info size={16} className="text-sky-600 shrink-0 mt-0.5" />
              <span className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Recomenda-se que o PEI seja elaborado em conjunto entre a equipe escolar, terapeutas da criança e a família.
              </span>
            </div>
          </div>

          <button 
            onClick={handlePrepopulate}
            className="w-full mt-4 py-2.5 px-4 bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <RefreshCw size={14} />
            Preencher Exemplo Prático
          </button>
        </div>
      </div>

      {/* Interactive PEI Adaptive Builder */}
      <h3 className="font-display font-semibold text-lg text-slate-800 dark:text-slate-100 mb-2 flex items-center gap-1.5">
        <Sparkles size={20} className="text-sky-500" />
        Simulador de Adaptações e Coleta de Dados para o PEI
      </h3>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form Inputs */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-950 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-5">
          <h4 className="font-display font-semibold text-sm text-slate-700 dark:text-slate-300 border-b border-slate-100 dark:border-slate-800 pb-2 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-sky-500"></span>
            1. Perfil do Estudante
          </h4>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Nome</label>
              <input 
                type="text" 
                placeholder="Ex: Lucca"
                value={studentName}
                onChange={(e) => { setStudentName(e.target.value); setIsGenerated(true); }}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 bg-transparent"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Idade (anos)</label>
              <input 
                type="number" 
                placeholder="Ex: 7"
                value={studentAge}
                onChange={(e) => { setStudentAge(e.target.value); setIsGenerated(true); }}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 bg-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
              Forças, Interesses Especiais e Recursos Facilitadores
            </label>
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="Gosta de robótica, boa atenção visual..."
                value={newStrength}
                onChange={(e) => setNewStrength(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addStrength())}
                className="flex-1 px-3 py-2 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none bg-transparent"
              />
              <button 
                type="button" 
                onClick={addStrength}
                className="p-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-950 dark:hover:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 rounded-xl cursor-pointer"
              >
                <Plus size={18} />
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {strengths.map(s => (
                <span key={s} className="inline-flex items-center gap-1 bg-emerald-50 dark:bg-slate-900 text-emerald-800 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/50 px-2.5 py-1 rounded-xl text-xs font-medium">
                  {s}
                  <button type="button" onClick={() => removeStrength(s)} className="hover:text-rose-500 ml-0.5 cursor-pointer">&times;</button>
                </span>
              ))}
              {strengths.length === 0 && <span className="text-xs text-slate-400 italic">Nenhuma força inserida ainda.</span>}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
              Desafios e Sensibilidades Sensoriais conhecidos
            </label>
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="Medo de palmas, texturas molhadas..."
                value={newTrigger}
                onChange={(e) => setNewTrigger(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTrigger())}
                className="flex-1 px-3 py-2 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none bg-transparent"
              />
              <button 
                type="button" 
                onClick={addTrigger}
                className="p-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-950 dark:hover:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 rounded-xl cursor-pointer"
              >
                <Plus size={18} />
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {triggers.map(t => (
                <span key={t} className="inline-flex items-center gap-1 bg-amber-50 dark:bg-slate-900 text-amber-800 dark:text-amber-400 border border-amber-100 dark:border-amber-950/30 px-2.5 py-1 rounded-xl text-xs font-medium">
                  {t}
                  <button type="button" onClick={() => removeTrigger(t)} className="hover:text-rose-500 ml-0.5 cursor-pointer">&times;</button>
                </span>
              ))}
              {triggers.length === 0 && <span className="text-xs text-slate-400 italic">Nenhum desafio inserido ainda.</span>}
            </div>
          </div>

          {/* User Custom adaptation */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
              Adaptação Personalizada Adicional
            </label>
            <div className="flex gap-2 border-b border-dashed border-slate-100 dark:border-slate-800 pb-3">
              <input 
                type="text" 
                placeholder="Nova providência metodológica..."
                value={newCustomAdapt}
                onChange={(e) => setNewCustomAdapt(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addCustomAdaptation())}
                className="flex-1 px-3 py-2 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none bg-transparent"
              />
              <button 
                type="button" 
                onClick={addCustomAdaptation}
                className="p-2 bg-sky-100 hover:bg-sky-200 dark:bg-sky-950 dark:hover:bg-sky-900 text-sky-800 dark:text-sky-300 rounded-xl font-bold cursor-pointer"
              >
                Incluir
              </button>
            </div>
          </div>
        </div>

        {/* Adaptation Checklist Catalog */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-950 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-5">
          <h4 className="font-display font-semibold text-sm text-slate-700 dark:text-slate-300 border-b border-slate-100 dark:border-slate-800 pb-2 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-sky-500"></span>
            2. Selecione as Adaptações Pedagógicas Evidenciadas
          </h4>

          {/* Group adaptations by category */}
          <div className="space-y-4 max-h-[440px] overflow-y-auto pr-2 custom-scrollbar">
            {(['ambiente', 'didatica', 'avaliacao', 'social'] as const).map(cat => {
              const items = PREDEFINED_ADAPTATIONS.filter(item => item.category === cat);
              const catLabelMap: Record<string, string> = {
                ambiente: 'Ambiente de Sala de Aula e Físico',
                didatica: 'Estratégias Didáticas & Currículo',
                avaliacao: 'Avaliação & Provas',
                social: 'Sensibilidade & Apoio Social',
              };

              return (
                <div key={cat} className="space-y-2">
                  <h5 className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{catLabelMap[cat]}</h5>
                  <div className="space-y-2">
                    {items.map(item => {
                      const selected = selectedAdaptations.includes(item.id);
                      return (
                        <div 
                          key={item.id}
                          onClick={() => toggleAdaptation(item.id)}
                          className={`p-3 rounded-2xl border text-left cursor-pointer transition-all flex items-start gap-3 ${selected ? 'bg-sky-50/70 border-sky-300/80 dark:bg-sky-950/20 dark:border-sky-900' : 'bg-slate-50 border-slate-100 dark:bg-slate-900/40 dark:border-slate-800/80 hover:bg-slate-100/60'}`}
                        >
                          <input 
                            type="checkbox" 
                            checked={selected}
                            onChange={() => {}} // toggled on div click
                            className="mt-1 w-4 h-4 text-sky-600 border-slate-300 dark:border-slate-700 rounded-sm bg-transparent pointer-events-none"
                          />
                          <div>
                            <h6 className="text-xs md:text-sm font-semibold text-slate-800 dark:text-slate-200 leading-tight mb-0.5">{item.title}</h6>
                            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{item.description}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Output / Document view */}
      {isGenerated && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 shadow-md rounded-3xl p-6 md:p-8 space-y-6"
        >
          {/* Header Action bar for the document */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <h4 className="font-display font-semibold text-lg text-slate-800 dark:text-slate-100">
                Diretrizes de Apoio ao PEI para {studentName || 'o Estudante'}
              </h4>
              <p className="text-xs text-slate-400">Visualização de impressão. Clique no botão de imprimir para enviar para a escola.</p>
            </div>
            <button 
              onClick={handlePrint}
              className="px-5 py-2.5 bg-sky-600 hover:bg-sky-500 text-white rounded-xl font-medium text-sm flex items-center gap-2 transition-all shadow-sm cursor-pointer shadow-sky-600/10"
            >
              <Printer size={16} />
              Imprimir / Salvar PDF
            </button>
          </div>

          {/* Printable page layout */}
          <div className="bg-white dark:bg-slate-950 p-6 md:p-8 rounded-2xl border border-slate-100 dark:border-slate-900 text-slate-900 dark:text-slate-100 space-y-6 print-target">
            {/* Print Header */}
            <div className="text-center space-y-2 border-b-2 border-slate-100 dark:border-slate-800 pb-5">
              <h1 className="font-display font-extrabold text-xl md:text-2xl text-slate-900 dark:text-slate-105 tracking-tight flex items-center justify-center gap-2">
                <BookOpen size={24} className="text-sky-600" />
                Diretrizes do Plano de Ensino Individualizado (PEI)
              </h1>
              <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold flex items-center justify-center gap-2">
                <span>Relatório Preliminar de Inclusão Escolar</span>
              </p>
            </div>

            {/* Student metadata */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-slate-50 dark:bg-slate-900 rounded-xl">
              <div>
                <span className="block text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase">Estudante</span>
                <span className="text-sm font-semibold text-slate-800 dark:text-slate-150">{studentName || 'Não Informado'}</span>
              </div>
              <div>
                <span className="block text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase">Idade</span>
                <span className="text-sm font-semibold text-slate-800 dark:text-slate-150">{studentAge ? `${studentAge} anos` : 'Não Informada'}</span>
              </div>
              <div>
                <span className="block text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase">Classificação</span>
                <span className="text-sm font-semibold text-orange-600 dark:text-orange-400">Classificação TEA</span>
              </div>
              <div>
                <span className="block text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase">Emissão de Apoio</span>
                <span className="text-sm font-semibold text-slate-800 dark:text-slate-150">{new Date().toLocaleDateString('pt-BR')}</span>
              </div>
            </div>

            {/* Strengths & Sensitivities grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2.5">
                <h5 className="font-display font-bold text-sm text-slate-700 dark:text-slate-300 flex items-center gap-1.5 border-b border-indigo-100 dark:border-indigo-950 pb-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  Habilidades e Meios de Engajamento
                </h5>
                <ul className="space-y-1.5 list-disc list-inside">
                  {strengths.map((s, idx) => (
                    <li key={idx} className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{s}</li>
                  ))}
                  {strengths.length === 0 && (
                    <li className="text-xs text-slate-400 italic">Nenhum meio específico listado.</li>
                  )}
                </ul>
              </div>

              <div className="space-y-2.5">
                <h5 className="font-display font-bold text-sm text-slate-700 dark:text-slate-300 flex items-center gap-1.5 border-b border-indigo-100 dark:border-indigo-950 pb-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                  Gatilhos e Sobrecargas Sensoriais
                </h5>
                <ul className="space-y-1.5 list-disc list-inside">
                  {triggers.map((t, idx) => (
                    <li key={idx} className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{t}</li>
                  ))}
                  {triggers.length === 0 && (
                    <li className="text-xs text-slate-400 italic">Nenhum gatilho específico listado.</li>
                  )}
                </ul>
              </div>
            </div>

            {/* Adaptation steps list */}
            <div className="space-y-3 pt-2">
              <h5 className="font-display font-bold text-sm text-slate-800 dark:text-slate-100 flex items-center gap-1.5 border-b border-sky-100 dark:border-sky-950/80 pb-2">
                <CheckCircle2 size={16} className="text-sky-500" />
                Quadro de Adaptações Curriculares Solicitadas
              </h5>

              <div className="space-y-3.5">
                {selectedAdaptations.map(id => {
                  const item = PREDEFINED_ADAPTATIONS.find(x => x.id === id);
                  if (!item) return null;
                  return (
                    <div key={item.id} className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-100 dark:border-slate-800 flex items-start gap-2.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-1.5 shrink-0"></div>
                      <div>
                        <strong className="text-xs md:text-sm text-slate-800 dark:text-slate-200 block font-semibold">{item.title}</strong>
                        <span className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{item.description}</span>
                      </div>
                    </div>
                  );
                })}

                {customAdaptations.map((item, idx) => (
                  <div key={'custom-' + idx} className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-100 dark:border-slate-800 flex items-start gap-2.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-violet-500 mt-1.5 shrink-0"></div>
                    <div className="flex-1 flex justify-between items-center">
                      <div>
                        <strong className="text-xs md:text-sm text-slate-800 dark:text-slate-200 block font-semibold">Providência Personalizada #{idx + 1}</strong>
                        <span className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{item}</span>
                      </div>
                      <button 
                        type="button" 
                        onClick={() => removeCustomAdaptation(idx)}
                        className="text-xs text-rose-500 hover:text-rose-600 px-2 font-medium cursor-pointer"
                      >
                        Remover
                      </button>
                    </div>
                  </div>
                ))}

                {selectedAdaptations.length === 0 && customAdaptations.length === 0 && (
                  <div className="text-center p-6 text-xs text-slate-400 italic">Selecione ou crie algumas adaptações no configurador acima.</div>
                )}
              </div>
            </div>

            {/* Note on validity & signature placeholder */}
            <div className="border-t border-slate-100 dark:border-slate-800 pt-6 mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
              <p className="text-[10px] text-slate-400 dark:text-slate-500 italic max-w-sm">
                *Este rascunho de PEI foi estruturado com base em evidências científicas de intervenção precoce no autismo. É expressamente recomendado validar os tópicos junto à coordenação inclusiva da instituição de ensino.
              </p>
              <div className="flex justify-start md:justify-end gap-12 text-center pt-4">
                <div className="border-t border-slate-300 dark:border-slate-700 w-36 pt-1 text-[10px] text-slate-500 text-center uppercase tracking-wide">
                  Equipe de Mediação
                </div>
                <div className="border-t border-slate-300 dark:border-slate-700 w-36 pt-1 text-[10px] text-slate-500 text-center uppercase tracking-wide font-medium">
                  Família / Terapeutas
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
