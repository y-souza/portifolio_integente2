interface HeroProps {
  onScrollToAgents: () => void;
}

export const Hero = ({ onScrollToAgents }: HeroProps) => {
  return (
    <section className="mt-24 pt-16 pb-8 text-center relative" data-testid="hero-section">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent slide-in" data-testid="hero-title">
          Agentes IA Especializados
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8 slide-in-delayed" data-testid="hero-description">
          6 agentes de inteligência artificial prontos para revolucionar seu negócio com automação inteligente
        </p>
        <div 
          className="text-4xl text-primary bounce-arrow cursor-pointer" 
          onClick={onScrollToAgents}
          data-testid="scroll-arrow"
        >
          ↓
        </div>
      </div>
    </section>
  );
};
