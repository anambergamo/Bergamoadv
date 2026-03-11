import { Scale, Users, ShieldCheck, FileText } from "lucide-react";

const areas = [
  {
    icon: Scale,
    title: "Direito Civil",
    description:
      "Contratos, responsabilidade civil, direito das obrigações, ações indenizatórias e demais questões patrimoniais e extrapatrimoniais.",
  },
  {
    icon: ShieldCheck,
    title: "Direito do Consumidor",
    description:
      "Defesa dos seus direitos nas relações de consumo, cobranças indevidas, vícios em produtos e serviços, negativação indevida.",
  },
  {
    icon: Users,
    title: "Direito de Família",
    description:
      "Divórcio, guarda, pensão alimentícia, inventário, partilha de bens e demais questões familiares com sensibilidade e discrição.",
  },
  {
    icon: FileText,
    title: "Consultoria Jurídica",
    description:
      "Orientação preventiva e estratégica para pessoas físicas e jurídicas, análise de contratos e pareceres jurídicos.",
  },
];

const PracticeAreas = () => {
  return (
    <section id="areas" className="py-24 bg-card">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <p className="text-primary text-sm tracking-widest uppercase mb-3 font-body">Especialidades</p>
          <h2 className="text-3xl md:text-4xl font-heading text-foreground">Áreas de Atuação</h2>
          <div className="w-12 h-px bg-gold mx-auto mt-4" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {areas.map((area) => (
            <div
              key={area.title}
              className="group p-8 bg-background border border-border hover:border-primary/40 transition-colors"
            >
              <area.icon className="w-8 h-8 text-gold mb-5" strokeWidth={1.5} />
              <h3 className="font-heading text-xl text-foreground mb-3">{area.title}</h3>
              <p className="text-muted-foreground font-body text-sm leading-relaxed">
                {area.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PracticeAreas;
