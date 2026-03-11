import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0" style={{ background: "var(--hero-overlay)" }} />

      <div className="relative z-10 text-center px-4 max-w-3xl animate-fade-up">
        <div className="w-16 h-px bg-gold mx-auto mb-8" />
        <h1 className="text-4xl md:text-6xl font-heading text-primary-foreground leading-tight mb-2">
          Ana Maria C. Bergamo
        </h1>
        <p className="text-gold text-sm md:text-base tracking-[0.3em] uppercase font-body mb-8">OAB/SP 473.632</p>
        <p className="text-primary-foreground/80 font-body text-lg md:text-xl font-light mb-10 max-w-xl mx-auto">
          Assessoria jurídica especializada em Direito Civil, do Consumidor e de Família, com atendimento humanizado e personalizado.
        </p>
        <a
          href="#contato"
          className="inline-block bg-primary hover:bg-accent text-primary-foreground px-10 py-4 text-sm tracking-widest uppercase font-body transition-colors"
        >
          Agende sua Consulta
        </a>
      </div>
    </section>
  );
};

export default Hero;
