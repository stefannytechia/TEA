import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Dribbble, Sparkles, Hammer, ListOrdered, ShieldCheck, Play, CheckCircle, 
  RefreshCcw, Star, Compass, HelpCircle, Trophy, Lightbulb
} from 'lucide-react';
import { Activity } from '../types';

const MOTOR_ACTIVITIES: Activity[] = [
  {
    id: 'act_1',
    title: 'Corrida do Caranguejo (Marcha Proprioceptiva)',
    category: 'tonus',
    description: 'Caminhar de costas apoiado nas mãos e nos pés. Excelente para desenvolver a força dos braços, estabilidade escapular e tônus no tronco central.',
    materials: ['Espaço amplo em tapete ou gramado', 'Fita crepe ou almofadas para demarcar início/fim'],
    steps: [
      'Peça para a criança sentar no chão e levantar o quadril, apoiando-se apenas nos pés e nas mãos.',
      'Diga para ela andar para trás ou de lado como se fosse um caranguejo alegre.',
      'Coloque brinquedos leves em cima da barriga dela para ela transportar sem deixar cair.'
    ],
    benefits: 'Trabalha extensores do tronco, estabilidade de ombro e conscientização corporal profunda (propriocepção).',
    duration: '5 - 10 minutos'
  },
  {
    id: 'act_2',
    title: 'Circuito de Almofadas (Instabilidade Saudável)',
    category: 'ampla',
    description: 'Criar um caminho irregular no chão usando almofadas de diferentes tamanhos e densidades. Melhora o equilíbrio, o tônus muscular e o planejamento motor.',
    materials: ['Almofadas de sofá de vários formatos', 'Travesseiros', 'Amortecedores macios'],
    steps: [
      'Disponha as almofadas em linha reta ou curva no tapete da sala.',
      'A criança deve andar por cima do circuito sem pisar no chão de verdade ("o chão é lava!").',
      'Desafie-a a parar no meio do caminho sobre uma perna só por 3 segundos (como um flamingo).'
    ],
    benefits: 'Fortalece os tornozelos, estimula o sistema vestibular (equilíbrio) e ativa pequenos músculos posturais.',
    duration: '10 minutos'
  },
  {
    id: 'act_11',
    title: 'A Caça às Moedas na Massinha Terapêutica',
    category: 'fina',
    description: 'Esconder pequenos objetos na massinha de modelar ou argila macia para a criança encontrar e pinçar. Excelente exercício para a musculatura profunda das mãos e para a pegada do lápis futuramente.',
    materials: ['Massinha de modelar Play-Doh ou argila terapêutica', 'Pequenas miçangas, moedas de brinquedo ou botões'],
    steps: [
      'Amasse a massinha até formar uma bola grande.',
      'Esconda as moedas ou botões bem fundo nela, fechando bem.',
      'A criança deve apertar, rasgar e usar o dedão e o indicador (movimento de pinça) para achar tudo.'
    ],
    benefits: 'Fortalecimento de pequenos músculos intrínsecos da mão, refinamento do movimento de pinça tátil e atenção.',
    duration: '10 - 15 minutos'
  },
  {
    id: 'act_3',
    title: 'Chute à Bexiga (Coordenação e Dyspraxia)',
    category: 'ampla',
    description: 'Brincar de manter a bexiga no ar usando apenas os pés ou as mãos. A bexiga flutua de forma lenta, o que dá tempo extra para o cérebro autista planejar a coordenação visual e o movimento físico.',
    materials: ['Uma bexiga inflada brilhante', 'Espaço seguro livre de quinas de móveis'],
    steps: [
      'Jogue a bexiga para o alto e desafie a criança a dar pequenos tapas para não deixá-la cair.',
      'Aumente o desafio sugerindo que ela só pode usar o pé esquerdo, a cabeça ou o joelho.',
      'Andar pela sala enquanto rebate a bexiga promove dupla-tarefa sensório-motora magnífica.'
    ],
    benefits: 'Facilita o rastreio visual lento, o planejamento motor temporal (timing) e do controle de força dos membros.',
    duration: '8 minutos'
  },
  {
    id: 'act_4',
    title: 'Caminho das Texturas (Túnel Sensorial tátil)',
    category: 'sensorial',
    description: 'Fazer o aluno andar descalço sobre um caminho construído com pedaços de plástico bolha, papelão ondulado, tecidos com texturas e grãos.',
    materials: ['Plástico bolha', 'Tapete de EVA', 'Algodão grudado em papelão', 'Folha de lixa fina', 'Feijão cru ou grama'],
    steps: [
      'Alinhe as diferentes texturas lado a lado no piso.',
      'Com os olhos vendados ou abertos, convide a criança a andar lentamente por cada área.',
      'Pergunte o que ela sente nos pés (maciço, áspero, fofinho, frio, quentinho).'
    ],
    benefits: 'Ajuda a desensibilizar a hipersensibilidade tátil nos pés e oferece input regulador ao sistema nervoso.',
    duration: '15 minutos'
  },
  {
    id: 'act_5',
    title: 'Postura do Super-Homem e Posições Isométricas',
    category: 'tonus',
    description: 'Deitado de bruços no chão (pronação), levantar simultaneamente os braços, peito e pernas. Trabalha diretamente o tônus extensor das costas, vital para posturas de escrita sentada.',
    materials: ['Tapete confortável ou tapete de yoga'],
    steps: [
      'Deite a criança de barriga para baixo.',
      'Peça para esticar os braços para a frente e elevar os braços e pés do chão, fingindo estar voando pelo céu.',
      'Incentive-a a segurar essa postura firme por 5 a 10 segundos, batendo o próprio recorde com sorrisos.'
    ],
    benefits: 'Excelente para tonificar musculatura paravertebral profunda e pescoço, reduzindo cansaço mecânico em sala de aula.',
    duration: '3 - 5 minutos'
  },
  {
    id: 'act_6',
    title: 'Pregador Maluco (Força Dinâmica nos Dedos)',
    category: 'fina',
    description: 'Apertar pregadores de roupa de diferentes pressões para grudá-los nas bordas de um prato de papelão ou copo plásticos. Excelente para o arco palmar.',
    materials: ['Pregadores de roupa de plástico ou madeira', 'Um prato de papelão ou papel grosso colorido'],
    steps: [
      'Desenhe números ou cores na borda do prato de papelão.',
      'A criança deve pinçar o pregador e combiná-lo ao número ou cor correspondente no prato.',
      'Incentive-a a usar apenas os dedos indicadores e polegares, alternando as mãos direita e esquerda.'
    ],
    benefits: 'Refina precisão de preensão, força compressora e coordenação olho-mão.',
    duration: '10 minutos'
  }
];

export default function MotorSkills() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'tonus' | 'fina' | 'ampla' | 'sensorial'>('all');
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);
  const [completedActivities, setCompletedActivities] = useState<Record<string, boolean>>({});
  const [dailyPlan, setDailyPlan] = useState<string[]>(['act_1', 'act_11', 'act_4']); // Pre-populate daily choices
  
  // Custom suggestion generator
  const [randomSuggestion, setRandomSuggestion] = useState<Activity | null>(null);

  const toggleCompleted = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setCompletedActivities(prev => {
      const isFinishing = !prev[id];
      if (isFinishing && 'speechSynthesis' in window) {
        // play small congrats
        const congrats = new SpeechSynthesisUtterance("Excelente! Atividade concluída com sucesso! Parabéns!");
        congrats.lang = 'pt-BR';
        window.speechSynthesis.speak(congrats);
      }
      return { ...prev, [id]: isFinishing };
    });
  };

  const selectRandomActivity = () => {
    const arr = MOTOR_ACTIVITIES;
    const randomIndex = Math.floor(Math.random() * arr.length);
    setRandomSuggestion(arr[randomIndex]);
  };

  const addToDailyPlan = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!dailyPlan.includes(id)) {
      setDailyPlan([...dailyPlan, id]);
    }
  };

  const removeFromDailyPlan = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setDailyPlan(dailyPlan.filter(x => x !== id));
  };

  const filtered = activeFilter === 'all' 
    ? MOTOR_ACTIVITIES 
    : MOTOR_ACTIVITIES.filter(a => a.category === activeFilter);

  const completedCount = Object.values(completedActivities).filter(Boolean).length;

  return (
    <div className="space-y-8" id="coordenacao-motora-section">
      {/* Intro Context Card */}
      <div className="bg-gradient-to-r from-teal-50 to-emerald-50 dark:from-slate-900/40 dark:to-slate-800/45 p-6 rounded-3xl border border-teal-100 dark:border-teal-900/30">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 px-3 py-1 rounded-full text-xs font-semibold mb-3">
            <Compass size={14} />
            Prática Pragmática Sólida de Fisioterapia & Terapia Ocupacional
          </div>
          <h3 className="font-display text-2xl text-slate-800 dark:text-slate-100 font-bold mb-2">
            Importância do Tônus e Coordenação no Autismo
          </h3>
          <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
            Dificuldades motoras, hipotonia postural e praxia motora estão presentes em cerca de 80% dos indivíduos com TEA. Atividades divertidas em casa, disfarçadas de jogos lúdicos, ajudam a criar novos caminhos neurais. Elas facilitam atos quotidianos cruciais, como sentar-se reto na cadeira escolar, segurar o garfo, abotoar roupas e recortar papéis de forma harmoniosa.
          </p>
        </div>
      </div>

      {/* Stats tracker & random suggestion */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Daily Progress Tracker */}
        <div className="bg-white dark:bg-slate-950 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-display font-bold text-slate-800 dark:text-slate-200 text-sm uppercase tracking-wide">Plano de Hoje</h4>
              <Trophy size={18} className="text-amber-500" />
            </div>
            <p className="text-xs text-slate-400 mb-4">Complete as atividades propostas para atingir a meta diária e ganhar estrelas.</p>
            <div className="space-y-2 max-h-[140px] overflow-y-auto custom-scrollbar">
              {dailyPlan.map(id => {
                const act = MOTOR_ACTIVITIES.find(x => x.id === id);
                if (!act) return null;
                const isDone = !!completedActivities[id];
                return (
                  <div key={id} className="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800">
                    <span className={`text-xs truncate max-w-[150px] font-medium ${isDone ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-700 dark:text-slate-300'}`}>{act.title}</span>
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => toggleCompleted(id)}
                        className={`p-1 rounded-lg ${isDone ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950/40' : 'bg-slate-200 hover:bg-emerald-500 hover:text-white dark:bg-slate-800 text-slate-500'} cursor-pointer`}
                      >
                        <CheckCircle size={14} />
                      </button>
                      <button 
                        onClick={(e) => removeFromDailyPlan(id, e)}
                        className="text-xs text-rose-500 hover:text-rose-600 px-1 font-medium cursor-pointer"
                        title="Remover do plano"
                      >
                        Remover
                      </button>
                    </div>
                  </div>
                );
              })}
              {dailyPlan.length === 0 && <span className="text-xs text-slate-400 italic block py-3 text-center">Nenhuma atividade no plano de hoje. Adicione abaixo!</span>}
            </div>
          </div>
          <div className="border-t border-slate-100 dark:border-slate-800/80 pt-3 mt-3 flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">{completedCount} concluídas</span>
            <div className="text-amber-500 font-bold text-xs flex items-center gap-0.5"><Star size={12} fill="currentColor" /> {completedCount * 10} pontos</div>
          </div>
        </div>

        {/* Quick sensory break planner */}
        <div className="bg-gradient-to-br from-indigo-50 to-sky-50 dark:from-slate-900/60 dark:to-slate-950/40 p-5 rounded-2xl border border-indigo-100 dark:border-indigo-950/20 md:col-span-2 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <Lightbulb className="text-amber-500" size={18} />
              <h4 className="font-display font-extrabold text-slate-800 dark:text-slate-100 text-sm uppercase">Pausa Motora / Reguladora Rápida</h4>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">Use quando a criança estiver agitada ou com dificuldade de se concentrar. Uma pausa reguladora ativa com estímulo proprioceptivo ajuda a acalmar o cérebro!</p>

            {randomSuggestion ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-3 bg-white dark:bg-slate-950 rounded-xl border border-indigo-100 dark:border-indigo-900 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3"
              >
                <div>
                  <strong className="text-xs font-semibold text-slate-800 dark:text-slate-200 block">{randomSuggestion.title}</strong>
                  <span className="text-[11px] text-slate-400 line-clamp-1">{randomSuggestion.description}</span>
                </div>
                <button 
                  onClick={() => setSelectedActivity(randomSuggestion)}
                  className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-medium cursor-pointer"
                >
                  Ver Instruções
                </button>
              </motion.div>
            ) : (
              <div className="p-3 bg-white/40 dark:bg-slate-950/20 text-center text-xs text-slate-400 italic rounded-xl border border-dashed border-slate-300 dark:border-slate-800">
                Ainda não gerado. Clique abaixo para uma sugestão instantânea baseada em evidência.
              </div>
            )}
          </div>
          <button 
            onClick={selectRandomActivity}
            className="w-full mt-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold transition-all cursor-pointer shadow-indigo-600/10 shadow-sm"
          >
            Sugerir Pausa Motora Aleatória
          </button>
        </div>
      </div>

      {/* Activity Filter Header */}
      <div className="space-y-4">
        <div className="flex flex-wrap gap-1.5 bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-1 rounded-2xl w-fit">
          <button 
            onClick={() => setActiveFilter('all')}
            className={`px-4 py-2 rounded-xl text-xs md:text-sm font-medium transition-colors cursor-pointer ${activeFilter === 'all' ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-slate-100 shadow-xs' : 'text-slate-600 dark:text-slate-400'}`}
          >
            Todas as Atividades
          </button>
          <button 
            onClick={() => setActiveFilter('tonus')}
            className={`px-4 py-2 rounded-xl text-xs md:text-sm font-medium transition-colors cursor-pointer ${activeFilter === 'tonus' ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-slate-100 shadow-xs' : 'text-slate-600 dark:text-slate-400'}`}
          >
            Muscular & Tônus (Força)
          </button>
          <button 
            onClick={() => setActiveFilter('fina')}
            className={`px-4 py-2 rounded-xl text-xs md:text-sm font-medium transition-colors cursor-pointer ${activeFilter === 'fina' ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-slate-100 shadow-xs' : 'text-slate-600 dark:text-slate-400'}`}
          >
            Fina (Dedos / Escrita)
          </button>
          <button 
            onClick={() => setActiveFilter('ampla')}
            className={`px-4 py-2 rounded-xl text-xs md:text-sm font-medium transition-colors cursor-pointer ${activeFilter === 'ampla' ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-slate-100 shadow-xs' : 'text-slate-600 dark:text-slate-400'}`}
          >
            Ampla (Equilíbrio / Corpo)
          </button>
          <button 
            onClick={() => setActiveFilter('sensorial')}
            className={`px-4 py-2 rounded-xl text-xs md:text-sm font-medium transition-colors cursor-pointer ${activeFilter === 'sensorial' ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-slate-100 shadow-xs' : 'text-slate-600 dark:text-slate-400'}`}
          >
            Integração Sensorial tátil
          </button>
        </div>

        {/* Action instruction list grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map(act => {
            const isDone = !!completedActivities[act.id];
            const isPlan = dailyPlan.includes(act.id);
            return (
              <motion.div 
                key={act.id}
                whileHover={{ y: -3 }}
                onClick={() => setSelectedActivity(act)}
                className="bg-white dark:bg-slate-950 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between h-[210px] relative border-b-4 hover:border-b-indigo-400 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 uppercase tracking-widest rounded-md">
                      {act.category === 'tonus' && 'Força/Tônus'}
                      {act.category === 'fina' && 'Coord. Fina'}
                      {act.category === 'ampla' && 'Coord. Ampla'}
                      {act.category === 'sensorial' && 'Sensorial'}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">{act.duration}</span>
                  </div>
                  <h4 className="font-display font-semibold text-sm md:text-base text-slate-800 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 line-clamp-1 mb-1">{act.title}</h4>
                  <p className="text-xs text-slate-400 dark:text-slate-500 line-clamp-3 leading-relaxed">{act.description}</p>
                </div>

                <div className="border-t border-slate-100 dark:border-slate-900 pt-3 mt-3 flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wide flex items-center gap-1">Instruction <Play size={10} className="fill-current text-slate-400" /></span>
                  <div className="flex gap-1">
                    <button 
                      onClick={(e) => { e.stopPropagation(); toggleCompleted(act.id); }}
                      className={`px-2.5 py-1 text-xs rounded-lg font-semibold border ${isDone ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-slate-50 hover:bg-emerald-500 hover:text-white text-slate-600 dark:bg-slate-900 border-slate-200/60'}`}
                    >
                      {isDone ? 'Concluído!' : 'Concluir'}
                    </button>
                    {!isPlan && (
                      <button 
                        onClick={(e) => addToDailyPlan(act.id, e)}
                        className="px-2 py-1 text-xs text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 rounded-lg font-semibold"
                        title="Adicionar ao plano"
                      >
                        + Plano
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Guide details Modal drawer overlay */}
      <AnimatePresence>
        {selectedActivity && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/45 dark:bg-slate-950/70 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
            onClick={() => setSelectedActivity(null)}
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-white dark:bg-slate-950 p-6 md:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-slate-150 dark:border-slate-800 pb-4 mb-4">
                <div>
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-400 uppercase tracking-widest rounded-md">
                    {selectedActivity.category === 'tonus' && 'Melhoria de Tônus Muscular'}
                    {selectedActivity.category === 'fina' && 'Coordenação Fina e Escrita'}
                    {selectedActivity.category === 'ampla' && 'Coordenação Ampla e Equilíbrio'}
                    {selectedActivity.category === 'sensorial' && 'Modulação de Integração Sensorial'}
                  </span>
                  <h4 className="font-display font-bold text-lg md:text-xl text-slate-800 dark:text-slate-105 mt-1">{selectedActivity.title}</h4>
                </div>
                <button 
                  onClick={() => setSelectedActivity(null)}
                  className="p-1 px-3 text-sm text-slate-400 hover:text-slate-600 rounded-lg border border-slate-100 dark:border-slate-800 cursor-pointer"
                >
                  Fechar
                </button>
              </div>

              {/* Description */}
              <div className="space-y-4">
                <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 leading-relaxed italic border-l-2 border-indigo-500 pl-3">
                  {selectedActivity.description}
                </p>

                {/* Materials needed */}
                <div>
                  <h5 className="font-display font-bold text-xs text-slate-700 dark:text-slate-350 flex items-center gap-1.5 uppercase mb-2">
                    <Hammer size={14} className="text-slate-400" /> Materiais Necessários
                  </h5>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pl-4 list-disc text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {selectedActivity.materials.map((m, idx) => (
                      <li key={idx}>{m}</li>
                    ))}
                  </ul>
                </div>

                {/* Steps of activity */}
                <div>
                  <h5 className="font-display font-bold text-xs text-slate-700 dark:text-slate-350 flex items-center gap-1.5 uppercase mb-2">
                    <ListOrdered size={14} className="text-slate-400" /> Passo a Passo Prático
                  </h5>
                  <ol className="space-y-2 list-decimal list-inside pl-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {selectedActivity.steps.map((step, idx) => (
                      <li key={idx} className="marker:text-indigo-500 font-medium pl-1">{step}</li>
                    ))}
                  </ol>
                </div>

                {/* Therapeutic benefits */}
                <div className="p-3.5 bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900 rounded-2xl flex items-start gap-3">
                  <ShieldCheck size={18} className="text-emerald-505 shrink-0 mt-0.5" />
                  <div>
                    <h6 className="font-display font-bold text-xs text-slate-800 dark:text-slate-200">Benefício da Intervenção baseada em Evidência</h6>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal mt-0.5">{selectedActivity.benefits}</p>
                  </div>
                </div>
              </div>

              {/* Complete trigger inside modal */}
              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2">
                <button 
                  onClick={() => { toggleCompleted(selectedActivity.id); setSelectedActivity(null); }}
                  className={`px-5 py-2.5 rounded-xl font-bold text-sm text-white ${completedActivities[selectedActivity.id] ? 'bg-emerald-700' : 'bg-indigo-600 hover:bg-indigo-505 shadow-sm shadow-indigo-600/10'} cursor-pointer`}
                >
                  {completedActivities[selectedActivity.id] ? '✓ Marcado como Feito' : 'Marcar como Concluído'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
