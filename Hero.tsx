const About = () => {
  return (
    <section id="sobre" className="py-24 bg-background">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16 animate-fade-up">
          <p className="text-primary text-sm tracking-widest uppercase mb-3 font-body">Sobre</p>
          <h2 className="text-3xl md:text-4xl font-heading text-foreground mb-2">Ana Maria C. Bergamo</h2>
          <div className="w-12 h-px bg-gold mx-auto mt-4" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-5 text-muted-foreground font-body leading-relaxed">
            <p>
              Formada em Direito pela <strong className="text-foreground">Unimetrocamp</strong> em 2020, 
              Ana Maria C. Bergamo iniciou sua carreira com a convicção de que o exercício da advocacia 
              vai além da técnica jurídica — é, acima de tudo, um ato de cuidado com as pessoas.
            </p>
            <p>
              Atualmente pós-graduanda em <strong className="text-foreground">Direito Tributário</strong>, 
              busca constantemente ampliar seus conhecimentos para oferecer soluções jurídicas completas 
              e estratégicas aos seus clientes.
            </p>
            <p>
              Com atuação nas áreas de Direito Civil, Direito do Consumidor e Direito de Família, 
              preza pelo atendimento humanizado, ético e comprometido com os melhores resultados.
            </p>
          </div>

          <div className="bg-card p-8 border border-border">
            <h3 className="font-heading text-xl text-foreground mb-6">Formação</h3>
            <div className="space-y-4">
              <div className="border-l-2 border-gold pl-4">
                <p className="text-sm text-muted-foreground uppercase tracking-wide">2020</p>
                <p className="text-foreground font-body">Bacharelado em Direito</p>
                <p className="text-muted-foreground text-sm">Unimetrocamp</p>
              </div>
              <div className="border-l-2 border-gold pl-4">
                <p className="text-sm text-muted-foreground uppercase tracking-wide">Em andamento</p>
                <p className="text-foreground font-body">Pós-Graduação em Direito Tributário</p>
              </div>
              <div className="border-l-2 border-gold pl-4">
                <p className="text-sm text-muted-foreground uppercase tracking-wide">Registro</p>
                <p className="text-foreground font-body">OAB/SP 473.632</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
