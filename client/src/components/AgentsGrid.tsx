import { Agent } from '@/types/agent';

const agents: Agent[] = [
  {
    id: 'dental',
    name: 'Clínica Odontológica',
    avatar: '🦷',
    context: 'dental_clinic',
    specialization: 'Agendamento de consultas, tratamentos dentários e orientações sobre saúde bucal',
    description: 'Especialista em agendamento de consultas, tratamentos dentários e orientações sobre saúde bucal.',
    gradientClass: 'gradient-border-dental'
  },
  {
    id: 'aesthetic',
    name: 'Clínica de Estética',
    avatar: '✨',
    context: 'aesthetic_clinic',
    specialization: 'Procedimentos estéticos, cuidados com a pele e orientações de beleza personalizada',
    description: 'Especialista em procedimentos estéticos, cuidados com a pele e orientações de beleza personalizada.',
    gradientClass: 'gradient-border-aesthetic'
  },
  {
    id: 'gym',
    name: 'Academia',
    avatar: '💪',
    context: 'gym_fitness',
    specialization: 'Personal trainer virtual, treinos personalizados e orientações nutricionais',
    description: 'Personal trainer virtual para treinos personalizados, orientações nutricionais e motivação fitness.',
    gradientClass: 'gradient-border-gym'
  },
  {
    id: 'therapy',
    name: 'Terapeuta',
    avatar: '🧠',
    context: 'therapy_wellness',
    specialization: 'Suporte emocional, técnicas de relaxamento e orientações para bem-estar mental',
    description: 'Suporte emocional, técnicas de relaxamento e orientações para bem-estar mental e qualidade de vida.',
    gradientClass: 'gradient-border-therapy'
  },
  {
    id: 'realestate',
    name: 'Imobiliária',
    avatar: '🏠',
    context: 'real_estate',
    specialization: 'Consultor imobiliário para compra, venda, aluguel e avaliação de propriedades',
    description: 'Consultor imobiliário especialista em compra, venda, aluguel e avaliação de propriedades.',
    gradientClass: 'gradient-border-realestate'
  },
  {
    id: 'financial',
    name: 'Financeiro',
    avatar: '💰',
    context: 'financial_consulting',
    specialization: 'Consultor financeiro para investimentos e planejamento financeiro',
    description: 'Consultor financeiro para investimentos, planejamento financeiro e orientações sobre economia pessoal.',
    gradientClass: 'gradient-border-financial'
  }
];

interface AgentsGridProps {
  onAgentSelect: (agent: Agent) => void;
}

export const AgentsGrid = ({ onAgentSelect }: AgentsGridProps) => {
  return (
    <section id="agents-section" className="py-16" data-testid="agents-section">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {agents.map((agent, index) => (
            <div
              key={agent.id}
              className={`agent-card bg-card rounded-lg p-8 relative overflow-hidden border border-border hover:border-primary hover:shadow-2xl hover:shadow-primary/20 gradient-border ${agent.gradientClass} fade-in-up cursor-pointer`}
              style={{ animationDelay: `${(index + 1) * 0.1}s` }}
              onClick={() => onAgentSelect(agent)}
              data-testid={`agent-card-${agent.id}`}
            >
              <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1 bg-green-500/10 rounded-full text-sm">
                <div className="w-2 h-2 bg-green-500 rounded-full status-pulse"></div>
                <span className="text-green-400">Online</span>
              </div>
              
              <div className="w-16 h-16 mb-6 text-4xl flex items-center justify-center bg-primary/10 rounded-xl float-icon" data-testid={`agent-avatar-${agent.id}`}>
                {agent.avatar}
              </div>
              
              <h3 className="text-2xl font-bold mb-3 text-foreground" data-testid={`agent-name-${agent.id}`}>
                {agent.name}
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed" data-testid={`agent-description-${agent.id}`}>
                {agent.description}
              </p>
              
              <button 
                className="w-full py-3 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-lg font-semibold hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-primary/25"
                data-testid={`chat-button-${agent.id}`}
              >
                💬 Iniciar Conversa
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { agents };
