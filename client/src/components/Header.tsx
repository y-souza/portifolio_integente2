export const Header = () => {
  return (
    <header className="fixed top-0 w-full p-6 bg-background/90 backdrop-blur-md z-50 border-b border-border" data-testid="header">
      <div className="flex justify-center">
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent logo-glow" data-testid="logo">
          AutoFlow
        </h1>
      </div>
    </header>
  );
};
