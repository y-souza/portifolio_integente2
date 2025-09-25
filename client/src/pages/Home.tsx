import { useState, useRef } from 'react';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { AgentsGrid } from '@/components/AgentsGrid';
import { ChatModal } from '@/components/ChatModal';
import { ParticleSystem } from '@/components/ParticleSystem';
import { Agent } from '@/types/agent';

export const Home = () => {
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const agentsRef = useRef<HTMLDivElement>(null);

  const scrollToAgents = () => {
    const agentsSection = document.getElementById('agents-section');
    if (agentsSection) {
      agentsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAgentSelect = (agent: Agent) => {
    setSelectedAgent(agent);
    setIsChatOpen(true);
  };

  const handleChatClose = () => {
    setIsChatOpen(false);
    setSelectedAgent(null);
  };

  return (
    <div className="min-h-screen relative" data-testid="home-page">
      <ParticleSystem />
      <Header />
      <Hero onScrollToAgents={scrollToAgents} />
      <div ref={agentsRef}>
        <AgentsGrid onAgentSelect={handleAgentSelect} />
      </div>
      
      <ChatModal 
        isOpen={isChatOpen}
        onClose={handleChatClose}
        agent={selectedAgent}
      />
      
      <footer className="text-center py-8 text-muted-foreground" data-testid="footer">
        <p>&copy; 2024 AutoFlow - Transformando negócios com IA</p>
      </footer>
    </div>
  );
};
