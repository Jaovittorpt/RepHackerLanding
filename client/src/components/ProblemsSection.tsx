import { Card } from "@/components/ui/card";
import { AlertCircle, BookX, ShieldAlert } from "lucide-react";

export default function ProblemsSection() {
  const problems = [
    {
      icon: AlertCircle,
      title: "Déficit de 300 mil especialistas",
      description: "O Brasil enfrentou uma desvantagem crítica de profissionais, deixando empresas vulneráveis a ataques cada vez mais sofisticados.",
    },
    {
      icon: BookX,
      title: "Modelos Educacionais Obsoletos",
      description: "As plataformas tradicionais não acompanham o ritmo das novas ameaças — especialmente em IoT e Inteligência Artificial.",
    },
    {
      icon: ShieldAlert,
      title: "Empresas Desprotegidas",
      description: "A falta de talentos práticos limita a inovação e expõe organizações a riscos operacionais, financeiros e de reputação.",
    },
  ];

  return (
    <section className="py-16 md:py-24 lg:py-32" id="opportunities">
      <div className="container mx-auto px-6 md:px-8 max-w-7xl">
        <div className="text-center space-y-4 mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
            A União Entre IA e Cibersegurança Cria{" "}
            <span className="text-primary">Novas Oportunidades</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            A união entre IA e Cibersegurança está criando novas oportunidades — e nós preparamos você para aproveitá-las.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            return (
              <Card 
                key={index} 
                className="p-6 md:p-8 hover-elevate transition-all"
                data-testid={`card-problem-${index}`}
              >
                <div className="flex flex-col items-start space-y-4">
                  <div className="p-3 rounded-lg bg-destructive/10 text-destructive">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-semibold">{problem.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{problem.description}</p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
