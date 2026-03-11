import { Mail, Phone, MapPin } from "lucide-react";

const Contact = () => {
  return (
    <section id="contato" className="py-24 bg-foreground">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <p className="text-gold text-sm tracking-widest uppercase mb-3 font-body">Fale Conosco</p>
          <h2 className="text-3xl md:text-4xl font-heading text-primary-foreground">Entre em Contato</h2>
          <div className="w-12 h-px bg-gold mx-auto mt-4" />
        </div>

        <div className="grid md:grid-cols-3 gap-8 text-center">
          <a
            href="https://wa.me/5519991191358"
            target="_blank"
            rel="noopener noreferrer"
            className="group p-8 border border-primary/20 hover:border-gold/50 transition-colors"
          >
            <Phone className="w-7 h-7 text-gold mx-auto mb-4" strokeWidth={1.5} />
            <p className="text-primary-foreground/60 text-xs tracking-widest uppercase mb-2 font-body">WhatsApp</p>
            <p className="text-primary-foreground font-body">(19) 99119-1358</p>
          </a>

          <a
            href="mailto:bergamo@adv.oabsp.org.br"
            className="group p-8 border border-primary/20 hover:border-gold/50 transition-colors"
          >
            <Mail className="w-7 h-7 text-gold mx-auto mb-4" strokeWidth={1.5} />
            <p className="text-primary-foreground/60 text-xs tracking-widest uppercase mb-2 font-body">E-mail</p>
            <p className="text-primary-foreground font-body text-sm">bergamo@adv.oabsp.org.br</p>
          </a>

          <div className="p-8 border border-primary/20">
            <MapPin className="w-7 h-7 text-gold mx-auto mb-4" strokeWidth={1.5} />
            <p className="text-primary-foreground/60 text-xs tracking-widest uppercase mb-2 font-body">Localização</p>
            <p className="text-primary-foreground font-body text-sm">Campinas - SP</p>
          </div>
        </div>

        <div className="text-center mt-16">
          <a
            href="https://wa.me/5519991191358"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-gold hover:bg-accent text-primary-foreground px-10 py-4 text-sm tracking-widest uppercase font-body transition-colors"
          >
            Agendar Consulta via WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
