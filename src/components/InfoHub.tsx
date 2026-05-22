import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  CheckCircle2, AlertTriangle, HelpCircle, BookOpen, Layers, Heart, 
  Baby, Sparkles, Scale, Search, ShieldX, ChevronDown, Award
} from 'lucide-react';

interface MythFact {
  id: string;
  myth: string;
  fact: string;
  explanation: string;
}

const MYTH_FACTS_DATA: MythFact[] = [
  {
    id: 'mf_1',
    myth: 'Vacinas causam autismo (Teoria de Andrew Wakefield).',
    fact: 'FATO: Vacinas são seguras e não possuem qualquer ligação com o autismo.',
    explanation: 'Dezenas de pesquisas que acompanharam milhões de crianças por décadas confirmam que não há absolutamente nenhuma ligação. O estudo original de 1998 foi retratado por fraude e o pesquisador teve sua licença médica cassada.'
  },
  {
    id: 'mf_2',
    myth: 'O Autismo tem "cura" se for bem tratado.',
    fact: 'FATO: O autismo é uma neurodivergência permanente, e não uma doença.',
    explanation: 'O autismo é uma condição do neurodesenvolvimento caracterizada por uma organização atípica das conexões cerebrais. Intervenções baseadas em evidências (como Psicologia ABA, Terapia Ocupacional e Fonoaudiologia) servem para dar autonomia e bem-estar, não para anular quem o indivíduo é.'
  },
  {
    id: 'mf_3',
    myth: 'Autistas não têm sentimentos ou empatia.',
    fact: 'FATO: Autistas sentem profundamente, mas podem expressar emoções de forma atípica.',
    explanation: 'Autistas frequentemente demonstram afeto incomparável pelas pessoas que amam. O que existe é uma diferença na interpretação e recepção de sinais não verbais ou dificuldade na expressão convencional (alexitimia).'
  },
  {
    id: 'mf_4',
    myth: 'Tudo o que o autista precisa é de dietas especiais (ex: sem glúten ou leite).',
    fact: 'FATO: Não há evidência robusta de que dietas específicas revertam o TEA.',
    explanation: 'Alterações gastrointestinais são comuns em autistas devido à seletividade alimentar tátil ou biologia sensível, mas dietas restritivas drásticas sem acompanhamento médico geram desnutrição e não alteram o diagnóstico neurológico.'
  },
  {
    id: 'mf_5',
    myth: 'Todo autista possui habilidades geniais incríveis (Savantismo).',
    fact: 'FATO: O Savantismo é extremamente raro e afeta apenas uma pequena parcela.',
    explanation: 'O autismo é um espectro vasto. Embora muitos tenham excelente memória ou hiperfoco intenso em certos tópicos, a imensa maioria possui inteligência padrão com pontos de forças e fraquezas, assim como qualquer outra pessoa neurotípica.'
  }
];

export default function InfoHub() {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [activeMythIdx, setActiveMythIdx] = useState<number | null>(null);

  const toggleSection = (id: string) => {
    setExpandedSection(prev => prev === id ? null : id);
  };

  const filteredMyths = MYTH_FACTS_DATA.filter(
    item => item.myth.toLowerCase().includes(searchTerm.toLowerCase()) || 
            item.fact.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8" id="evidencias-cientificas-hub">
      {/* Intro info card banner */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-slate-900/40 dark:to-slate-800/45 p-6 rounded-3xl border border-blue-100 dark:border-blue-900/30">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-indigo-100 dark:bg-indigo-950/70 text-indigo-800 dark:text-indigo-300 px-3 py-1 rounded-full text-xs font-semibold mb-3">
            <Award size={14} />
            Princípio das Clínicas de Saúde baseadas em Evidências
          </div>
          <h3 className="font-display text-2xl text-slate-800 dark:text-slate-100 font-bold mb-2">
            Informações com Segurança Científica
          </h3>
          <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
            Diagnósticos e planos terapêuticos de TEA necessitam estar intimamente atrelados a campos científicos com dados documentados (como a Psicopedagogia Cognitiva e a Análise do Comportamento Aplicada). Fuja de pacotes terapêuticos milagrosos sem respaldo de periódicos revisados por pares.
          </p>
        </div>
      </div>

      {/* Core Spectrum Guide */}
      <div className="bg-white dark:bg-slate-950 p-6 rounded-3xl border border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2 mb-4">
          <Layers className="text-indigo-600" size={22} />
          <h4 className="font-display font-bold text-slate-800 dark:text-slate-100 text-base">Níveis de Suporte no Espectro Autista</h4>
        </div>
        <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
          O DSM-5-TR (Manual Diagnóstico e Estatístico de Transtornos Mentais) define o grau de autismo de acordo com o **nível de suporte e assistência** que o indivíduo necessita para comunicação social e padrões repetitivos e restritos de comportamento.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Level 1 */}
          <div className="p-5 bg-sky-50/50 dark:bg-slate-900/40 rounded-2xl border border-sky-100 dark:border-sky-950/40 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold text-sky-800 dark:text-sky-400">GRAU 1</span>
              <h5 className="font-display font-bold text-sm text-slate-800 dark:text-slate-100 mt-1 mb-2">Suporte Leve</h5>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Dificuldade mínima para iniciar interações sociais. Costuma apresentar linguagem verbal fluida, mas o comportamento rígido interfere um pouco no planejamento autônomo escolar ou de trabalho.
              </p>
            </div>
            <div className="text-[10px] text-slate-400 font-bold mt-4 border-t border-sky-100 dark:border-slate-800 pt-2 uppercase">Independente com pequenos auxílios</div>
          </div>

          {/* Level 2 */}
          <div className="p-5 bg-indigo-50/40 dark:bg-slate-900/40 rounded-2xl border border-indigo-100/50 dark:border-indigo-950/20 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold text-indigo-700 dark:text-indigo-400">GRAU 2</span>
              <h5 className="font-display font-bold text-sm text-slate-800 dark:text-slate-100 mt-1 mb-2">Suporte Moderado</h5>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Lacunas marcantes na comunicação verbal e não verbal. Mesmo com apoios, os comportamentos repetitivos e o hiperfoco são visíveis ao observador casual. Mudanças de rotina geram sentimentos fortes de angústia.
              </p>
            </div>
            <div className="text-[10px] text-slate-400 font-bold mt-4 border-t border-slate-100 dark:border-slate-800/80 pt-2 uppercase">Necessita suporte contínuo</div>
          </div>

          {/* Level 3 */}
          <div className="p-5 bg-rose-50/35 dark:bg-slate-900/40 rounded-2xl border border-rose-100/40 dark:border-rose-950/30 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold text-rose-700 dark:text-rose-400">GRAU 3</span>
              <h5 className="font-display font-bold text-sm text-slate-800 dark:text-slate-100 mt-1 mb-2">Suporte Substancial</h5>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Graves limitações para interagir socialmente. Geralmente não verbal ou com fala restrita a poucas palavras. Reação de intensa frustração a transições de atividades e alta frequência de autorregulações físicas (stereotypies).
              </p>
            </div>
            <div className="text-[10px] text-slate-400 font-bold mt-4 border-t border-rose-100/60 dark:border-rose-900/20 pt-2 uppercase">Especialmente dependente de mediação</div>
          </div>
        </div>
      </div>

      {/* Warning signs checklist for parents */}
      <div className="bg-slate-50 dark:bg-slate-900/30 rounded-3xl p-6 border border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2 mb-3">
          <Baby className="text-emerald-600" size={20} />
          <h4 className="font-display font-bold text-slate-800 dark:text-slate-100 text-base">Sinais de Alerta Precoce (Bebês e Crianças)</h4>
        </div>
        <p className="text-xs text-slate-400 mb-5 leading-normal">
          Identificar traços de autismo de forma precoce (dos 6 meses aos 2 anos) possibilita a Intervenção Precoce, que reconfigura circuitos cerebrais devido à alta neuroplasticidade da idade. Veja sinais clínicos comuns em que prestar atenção:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { title: 'Não responder ao nome', desc: 'A criança parece não ouvir seu chamado com frequência aos 12 meses de idade, mesmo sem problemas auditivos.' },
            { title: 'Ausência de Olhar Sustentado', desc: 'Baixo ou nulo contato olho no olho de forma regular durante mamadas ou diálogos afetivos.' },
            { title: 'Ausência de Atenção Compartilhada', desc: 'Não aponta para um objeto interessante para mostrá-lo aos pais, ou não segue o m apontado do adulto.' },
            { title: 'Brinquedo Incomum / Não Funcional', desc: 'Em vez de fingir que o carrinho anda, a criança passa muito tempo girando apenas as rodinhas de cabeça para baixo.' },
            { title: 'Atraso na Balbuciação ou Fala', desc: 'Ausência completa de monossílabos aos 12 meses ou atraso severo em articular palavras completas por volta dos 18 meses.' },
            { title: 'Movimentos repetitivos atípicos', desc: 'Mexer as mãozinhas (flapping/bater asas), girar o corpo no próprio eixo ou balançar-se para frente e trás frequentemente.' },
          ].map((item, idx) => (
            <div key={idx} className="p-3 bg-white dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800 flex items-start gap-2.5">
              <span className="w-5 h-5 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-500 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">{idx + 1}</span>
              <div>
                <strong className="text-xs font-semibold text-slate-800 dark:text-slate-200 block">{item.title}</strong>
                <span className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{item.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Myths vs Facts interactive explorer */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h4 className="font-display font-bold text-slate-800 dark:text-slate-100 text-base flex items-center gap-1.5">
              <ShieldX className="text-rose-500" size={20} />
              Desmistificando o Transtorno (Mitos vs. Fatos)
            </h4>
            <p className="text-xs text-slate-400">Clique em qualquer mito abaixo para expandir e ler a refutação científica baseada em evidências.</p>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Pesquisar mitos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-1.5 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white dark:bg-slate-950 w-full sm:w-60"
            />
          </div>
        </div>

        {/* Myths list accordion styled */}
        <div className="space-y-3">
          {filteredMyths.map((item, idx) => {
            const isExpanded = activeMythIdx === idx;
            return (
              <div 
                key={item.id}
                onClick={() => setActiveMythIdx(isExpanded ? null : idx)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all ${isExpanded ? 'bg-white border-red-200 dark:bg-slate-950 dark:border-red-950 shadow-sm' : 'bg-white border-slate-150 dark:bg-slate-950 dark:border-slate-850 hover:bg-slate-50/50'}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-extrabold px-2 py-0.5 bg-red-100 text-red-700 dark:bg-red-950/40 rounded-sm uppercase tracking-wider">Mito</span>
                    <h5 className="font-display font-bold text-xs md:text-sm text-slate-800 dark:text-slate-250 leading-snug">{item.myth}</h5>
                  </div>
                  <ChevronDown size={16} className={`text-slate-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                </div>

                {isExpanded && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/80 space-y-2.5"
                  >
                    <div className="text-emerald-700 dark:text-emerald-400 font-bold text-xs flex items-center gap-1.5">
                      <CheckCircle2 size={14} />
                      {item.fact}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed pl-5">
                      {item.explanation}
                    </p>
                  </motion.div>
                )}
              </div>
            );
          })}
          {filteredMyths.length === 0 && (
            <div className="text-center py-8 text-xs text-slate-400 italic">Nenhum mito encontrado para "{searchTerm}".</div>
          )}
        </div>
      </div>
    </div>
  );
}
