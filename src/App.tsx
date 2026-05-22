import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Accessibility, MessageSquare, GraduationCap, Brain, Shield, 
  HelpCircle, Volume2, Sparkles, Scale, Heart, Info, X, Menu, Sun, Moon
} from 'lucide-react';

import InfoHub from './components/InfoHub';
import PECSBoard from './components/PECSBoard';
import MotorSkills from './components/MotorSkills';
import PEIAssistant from './components/PEIAssistant';

export default function App() {
  const [activeTab, setActiveTab] = useState<'info' | 'pecs' | 'motor' | 'pei'>('info');
  
  // Accessibility States
  const [isHighContrast, setIsHighContrast] = useState(false);
  const [fontScale, setFontScale] = useState<1 | 2 | 3>(1);
  const [clickToSpeakEnabled, setClickToSpeakEnabled] = useState(false);
  
  // Mobile Navigation toggle
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Quick Crisis Support Overlay
  const [showCrisisGuide, setShowCrisisGuide] = useState(false);

  // Dynamic sound synthesis guide for any text click
  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'pt-BR';
    utterance.rate = 1.0;
    window.speechSynthesis.speak(utterance);
  };

  const handleDocumentClick = (e: MouseEvent) => {
    if (!clickToSpeakEnabled) return;
    const target = e.target as HTMLElement;
    // Walk up to find nearest text element or paragraph to speak
    const clickableTextTags = ['P', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'LI', 'SPAN', 'STRONG'];
    if (clickableTextTags.includes(target.tagName) && target.innerText) {
      speakText(target.innerText);
    }
  };

  useEffect(() => {
    if (clickToSpeakEnabled) {
      document.addEventListener('click', handleDocumentClick);
    }
    return () => {
      document.removeEventListener('click', handleDocumentClick);
    };
  }, [clickToSpeakEnabled]);

  const toggleHighContrast = () => {
    setIsHighContrast(!isHighContrast);
  };

  const handleFontScaling = () => {
    setFontScale((prev) => (prev === 3 ? 1 : ((prev + 1) as any)));
  };

  return (
    <div className={`min-h-screen transition-colors duration-200 bg-slate-50/50 text-slate-800 font-sans ${isHighContrast ? 'high-contrast-mode' : ''} text-scale-${fontScale}`}>
      
      {/* Top Banner & Accessibility Bar */}
      <section className="bg-slate-900 text-slate-100 py-2.5 px-4 sticky top-0 z-50 shadow-xs border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
          
          {/* Quick statement on accessibility */}
          <div className="flex items-center gap-1.5 font-medium text-slate-300">
            <Accessibility size={16} className="text-emerald-400 animate-pulse" />
            <span>Ferramentas de Acessibilidade Neurosensorial:</span>
          </div>

          <div className="flex items-center gap-3">
            {/* Click to speech toggle */}
            <button 
              onClick={() => {
                const toggled = !clickToSpeakEnabled;
                setClickToSpeakEnabled(toggled);
                speakText(toggled ? "Leitor por clique ativado. Clique em qualquer parágrafo para ouvir." : "Leitor desativado.");
              }}
              className={`px-2.5 py-1 rounded-md font-medium flex items-center gap-1.5 transition-all text-[11px] cursor-pointer ${clickToSpeakEnabled ? 'bg-emerald-600 text-white shadow-xs' : 'bg-slate-800 hover:bg-slate-700 text-slate-200'}`}
              title="Ao ativar, clique em qualquer texto estruturado do portal para ouvir a leitura contínua"
            >
              <Volume2 size={13} />
              {clickToSpeakEnabled ? '✓ Leitor por Clique Ativo' : 'Ativar Leitor por Clique'}
            </button>

            {/* Font scaling control button */}
            <button 
              onClick={handleFontScaling}
              className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 rounded-md font-semibold text-[11px] flex items-center gap-1 cursor-pointer text-slate-200"
              title="Ajustar tamanho da fonte para leitura confortável"
            >
              <span>Tamanho Fonte:</span>
              <span className="bg-slate-950 px-1 py-0.5 rounded text-[10px] text-emerald-400">
                {fontScale === 1 ? 'Padrão' : fontScale === 2 ? 'Grande' : 'Muito Grande'}
              </span>
            </button>

            {/* High contrast button toggle */}
            <button 
              onClick={toggleHighContrast}
              className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-md font-semibold text-[11px] flex items-center gap-1 cursor-pointer"
              title="Alternar entre modo convencional e alto contraste"
            >
              {isHighContrast ? <Sun size={12} className="text-amber-400" /> : <Moon size={12} className="text-indigo-400" />}
              {isHighContrast ? 'Contraste Light' : 'Alto Contraste'}
            </button>
          </div>
        </div>
      </section>

      {/* Primary Brand Navigation & Header */}
      <header className="bg-white dark:bg-slate-950 border-b border-slate-150 dark:border-slate-900 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          
          {/* Logo Brand with loop spectrum icon */}
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-400 via-emerald-400 to-indigo-500 p-0.5 flex items-center justify-center shadow-xs">
              <div className="w-full h-full bg-white dark:bg-slate-950 rounded-[10px] flex items-center justify-center font-display font-extrabold text-lg text-indigo-700 dark:text-sky-300">
                ∞
              </div>
            </div>
            <div>
              <h1 className="font-display font-extrabold text-lg md:text-xl text-slate-800 dark:text-slate-100 tracking-tight leading-none">Portal TEA</h1>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold mt-1">Práticas Baseadas em Evidências</p>
            </div>
          </div>

          {/* Desktop Navigation pill deck */}
          <nav className="hidden lg:flex items-center gap-1.5 bg-slate-100 dark:bg-slate-900 p-1 rounded-2xl border border-slate-200/80 dark:border-slate-800/80">
            {[
              { id: 'info', label: 'Conhecer o TEA', icon: <Brain size={15} /> },
              { id: 'pecs', label: 'Fala & Rotina', icon: <MessageSquare size={15} /> },
              { id: 'motor', label: 'Tônus & Coordenação', icon: <Sparkles size={15} /> },
              { id: 'pei', label: 'Inclusão & PEI', icon: <GraduationCap size={15} /> },
            ].map(tab => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => { setActiveTab(tab.id as any); setMobileMenuOpen(false); }}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer relative ${isActive ? 'bg-white dark:bg-slate-850 text-indigo-700 dark:text-sky-305 shadow-xs' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'}`}
                >
                  {tab.icon}
                  {tab.label}
                  {isActive && (
                    <motion.div 
                      layoutId="nav-glow" 
                      className="absolute inset-0 rounded-xl border border-indigo-100 dark:border-sky-950 pointer-events-none"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Call to action button & mobile support */}
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setShowCrisisGuide(true)}
              className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-extrabold flex items-center gap-1 bg-animate cursor-pointer shadow-sm shadow-rose-600/10"
            >
              <Shield size={14} />
              Suporte em Crise
            </button>

            {/* Mobile Hamburger */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 rounded-xl border border-slate-200 dark:border-slate-800 cursor-pointer"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden border-t border-slate-100 dark:border-slate-900 bg-white dark:bg-slate-950 px-4 py-4 space-y-2"
            >
              {[
                { id: 'info', label: 'Conhecer o TEA (Evidências)', icon: <Brain size={16} /> },
                { id: 'pecs', label: 'Fala & Rotina (PECS/Schedules)', icon: <MessageSquare size={16} /> },
                { id: 'motor', label: 'Tônus & Coordenação Motor', icon: <Sparkles size={16} /> },
                { id: 'pei', label: 'Inclusão & Elaboração PEI', icon: <GraduationCap size={16} /> },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => { setActiveTab(tab.id as any); setMobileMenuOpen(false); }}
                  className={`w-full text-left p-3 rounded-xl text-xs font-semibold flex items-center gap-2.5 transition-colors cursor-pointer ${activeTab === tab.id ? 'bg-indigo-50 dark:bg-slate-900 text-indigo-700 dark:text-sky-300' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50'}`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Page Hero Section */}
      <section className="bg-white dark:bg-slate-950 border-b border-slate-100 dark:border-slate-900 py-10 px-4 md:py-14 transition-colors">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-800 dark:text-indigo-300 rounded-full text-xs font-bold border border-indigo-150 dark:border-indigo-900/60">
            <Sparkles size={12} className="text-indigo-600 dark:text-indigo-400" />
            <span>Guia Clínico e Recursos Acessíveis Autismo</span>
          </div>

          <h2 className="font-display font-extrabold text-3xl md:text-5xl text-slate-800 dark:text-slate-100 tracking-tight leading-tight max-w-2xl mx-auto">
            Apoio Prático para Autonomia e Inclusão no TEA
          </h2>

          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Descubra materiais informativos baseados em evidências científicas sólidas para estimular a <strong>comunicação alternativa</strong>, aprimorar a <strong>coordenação e tônus muscular</strong> e formular com a escola o <strong>plano pedagógico unificado (PEI)</strong>.
          </p>

          {/* Quick core pillars summaries */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto pt-6">
            <div 
              onClick={() => setActiveTab('info')} 
              className="p-3 bg-slate-50 dark:bg-slate-900/40 hover:bg-slate-100 dark:hover:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl text-center cursor-pointer transition-all"
            >
              <Brain size={20} className="text-indigo-600 mx-auto mb-1.5" />
              <strong className="block text-xs text-slate-800 dark:text-slate-200">Ciência e Fatos</strong>
              <span className="text-[10px] text-slate-400 block mt-0.5">Sinais e Níveis</span>
            </div>
            <div 
              onClick={() => setActiveTab('pecs')} 
              className="p-3 bg-slate-50 dark:bg-slate-900/40 hover:bg-slate-100 dark:hover:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl text-center cursor-pointer transition-all"
            >
              <MessageSquare size={20} className="text-emerald-600 mx-auto mb-1.5" />
              <strong className="block text-xs text-slate-800 dark:text-slate-200">Comunicação</strong>
              <span className="text-[10px] text-slate-400 block mt-0.5">PECS e Voz</span>
            </div>
            <div 
              onClick={() => setActiveTab('motor')} 
              className="p-3 bg-slate-50 dark:bg-slate-900/40 hover:bg-slate-100 dark:hover:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl text-center cursor-pointer transition-all"
            >
              <Sparkles size={20} className="text-teal-600 mx-auto mb-1.5" />
              <strong className="block text-xs text-slate-800 dark:text-slate-200">Desenv. Motor</strong>
              <span className="text-[10px] text-slate-400 block mt-0.5">Tônus Muscular</span>
            </div>
            <div 
              onClick={() => setActiveTab('pei')} 
              className="p-3 bg-slate-50 dark:bg-slate-900/40 hover:bg-slate-100 dark:hover:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl text-center cursor-pointer transition-all"
            >
              <GraduationCap size={20} className="text-sky-600 mx-auto mb-1.5" />
              <strong className="block text-xs text-slate-800 dark:text-slate-200">Inclusão Escolar</strong>
              <span className="text-[10px] text-slate-400 block mt-0.5">Criador de PEI</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Tab Render Container area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'info' && <InfoHub />}
            {activeTab === 'pecs' && <PECSBoard />}
            {activeTab === 'motor' && <MotorSkills />}
            {activeTab === 'pei' && <PEIAssistant />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Sensory Overload Crisis Support Modal Drawer overlay */}
      <AnimatePresence>
        {showCrisisGuide && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/50 dark:bg-slate-950/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
            onClick={() => setShowCrisisGuide(false)}
          >
            <motion.div 
              initial={{ scale: 0.94, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 15 }}
              className="bg-white dark:bg-slate-950 p-6 md:p-8 rounded-3xl border border-rose-100 dark:border-rose-950/50 max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b-2 border-rose-50 dark:border-rose-950 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <Shield size={22} className="text-rose-600 animate-pulse" />
                  <h4 className="font-display font-bold text-lg md:text-xl text-slate-800 dark:text-slate-100">Como lidar com Sobrecarga Sensorial e Crises</h4>
                </div>
                <button 
                  onClick={() => setShowCrisisGuide(false)}
                  className="p-1 px-3 text-sm text-slate-400 hover:text-slate-600 rounded-lg border border-slate-100 dark:border-slate-850 cursor-pointer"
                >
                  Fechar
                </button>
              </div>

              <div className="space-y-4 text-xs md:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                <p>
                  Uma <strong>crise de colapso (meltdown)</strong> ou <strong>desligamento (shutdown)</strong> sensorial ocorre quando o processamento cerebral da criança fica completamente saturado por estímulos do ambiente ou exaustão emocional. Não é "manha" ou "birra". É um sofrimento neurológico genuíno.
                </p>

                <div className="p-4 bg-rose-50/50 dark:bg-slate-900/60 border border-rose-100 dark:border-rose-950/30 rounded-2xl space-y-3.5">
                  <h5 className="font-display font-bold text-xs text-rose-800 dark:text-rose-450 uppercase flex items-center gap-1.5">
                    <Info size={14} /> Tabela de Ações Imediatas para Pais e Professores:
                  </h5>
                  
                  <div className="space-y-2.5">
                    <div>
                      <strong className="text-slate-800 dark:text-slate-200 text-xs block font-semibold">1. Reduzir Imediatamente o Estímulo</strong>
                      <span className="block mt-0.5">Apague luzes intensas, desligue músicas ou TV, e remova a criança de ambientes cheios de vozes ou aglomerações. Ofereça abafador de ouvidos.</span>
                    </div>
                    <div>
                      <strong className="text-slate-800 dark:text-slate-200 text-xs block font-semibold">2. Mantenha a Calma Física</strong>
                      <span className="block mt-0.5">Não grite, não argumente e tente não tocar na criança sem o consentimento dela. Agir com calidez e quietude sinaliza segurança primitiva ao corpo dela.</span>
                    </div>
                    <div>
                      <strong className="text-slate-800 dark:text-slate-200 text-xs block font-semibold">3. Espaço Seguro e Pressão Profunda</strong>
                      <span className="block mt-0.5">Permita que ela deite num canto ou colchonete. Algumas crianças acalmam-se com pressão moderada (como abraços apertados firmes, cobertores pesados), enquanto outras detestam toque. Respeite as preferências individuais.</span>
                    </div>
                    <div>
                      <strong className="text-slate-800 dark:text-slate-200 text-xs block font-semibold">4. Não force a comunicação verbal</strong>
                      <span className="block mt-0.5">Durante a crise, a fala fica comprometida. Use frases extremamente curtas ou recorra à sua <strong>Prancha PECS/Visual</strong> do Portal para sinalizar "Está seguro", "Água?" ou "Quer deitar?".</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-emerald-50/50 dark:bg-slate-950/20 border border-emerald-150 dark:border-emerald-950/55 rounded-xl flex items-start gap-2 text-xs">
                  <span className="text-emerald-700 font-extrabold flex items-center gap-1 shrink-0">Dica:</span>
                  <p className="text-slate-500 dark:text-slate-400">Tenha sempre uma bolsa de regulação sensorial portátil com abafador, brinquedos de apertar tátil (fidget toys) e garrafinha de água gelada para transições em locais públicos.</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Unified FAQ & Core Guidance section */}
      <section className="bg-white dark:bg-slate-950 border-t border-slate-150 dark:border-slate-900 py-12 px-4 transition-colors">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <h3 className="font-display font-extrabold text-2xl text-slate-800 dark:text-slate-100">Perguntas Frequentes de Apoio às Famílias</h3>
            <p className="text-xs md:text-sm text-slate-400 max-w-lg mx-auto leading-relaxed">Encontre respostas breves fundamentadas nas melhores diretrizes de cuidado pediátrico atuais.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4">
            <div className="p-4 bg-slate-50 dark:bg-slate-900/40 rounded-2xl border border-slate-100 dark:border-slate-800">
              <h5 className="font-display font-semibold text-xs md:text-sm text-slate-800 dark:text-slate-200 mb-1.5">Como iniciar a comunicação alternativa se meu filho não fala?</h5>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Comece associando o cartão visual da nossa prancha (ex: Água) à ação de beber. Entregue o copo e aponte ou reproduza a voz do cartão simultaneamente. Repetição consistente gera a conexão entre imagem, voz sintética e ação desejada.
              </p>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-900/40 rounded-2xl border border-slate-100 dark:border-slate-800">
              <h5 className="font-display font-semibold text-xs md:text-sm text-slate-800 dark:text-slate-200 mb-1.5">Meu filho tem hipotonia postural, como isso afeta a escola?</h5>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                A hipotonia gera cansaço mecânico rápido. Ele pode parecer desatento apenas porque está fisicamente exausto de se manter ereto na carteira tradicional. Adaptações de assento, apoio antiderrapante e pausas motoras curtas mitigam esse desafio.
              </p>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-900/40 rounded-2xl border border-slate-100 dark:border-slate-800">
              <h5 className="font-display font-semibold text-xs md:text-sm text-slate-800 dark:text-slate-200 mb-1.5">A escola comum se recusa a adaptar as avaliações. É legal?</h5>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Não. A recusa constitui conduta discriminatória punível por lei civil. Estudantes com TEA têm pleno direito legítimo a adaptações de materiais, cronogramas e critérios avaliativos singulares previstos no PEI do discente.
              </p>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-900/40 rounded-2xl border border-slate-100 dark:border-slate-800">
              <h5 className="font-display font-semibold text-xs md:text-sm text-slate-800 dark:text-slate-200 mb-1.5">Quais especialidades fazem parte de um tratamento completo?</h5>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Tipicamente, uma equipe integrada engloba neuropediatra, psicólogo especializado em intervenção comportamental (ABA/Denver), terapeuta ocupacional (focada em integração sensorial) e fonoaudiólogo especialista em fala e linguagem.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer copyright */}
      <footer className="bg-slate-900 text-slate-400 py-10 px-4 border-t border-slate-800 transition-colors text-xs text-center space-y-3">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-white font-extrabold tracking-tight">Portal TEA</span>
            <span className="text-slate-600">|</span>
            <span>Estudos Baseados em Evidências para Famílias e Escolas</span>
          </div>

          <p className="text-slate-500">
            © {new Date().getFullYear()} Portal TEA. Todo o material do portal é informativo. Consulte sempre profissionais especializados.
          </p>
        </div>
        <div className="max-w-2xl mx-auto text-slate-600 leading-relaxed text-[10px]">
          Fronteiras de apoio e respaldo teórico compilados em concordância com as orientações brasileiras de inclusão dispostas no Estatuto da Pessoa com Deficiência (Lei 13.146) e Manual de Critérios Clínicos DSM-5-TR.
        </div>
      </footer>

    </div>
  );
}
