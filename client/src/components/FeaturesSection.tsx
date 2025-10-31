import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, FlaskConical, Shield, TrendingUp, Podcast, Calendar, BookOpen, Award, GraduationCap } from "lucide-react";

export default function FeaturesSection() {
  const features = [
    {
      icon: Brain,
      title: "Hiperpersonalização com IA",
      description: "Nossa IA cria uma trilha de aprendizado adaptada ao seu desempenho e objetivos, garantindo foco no que realmente importa.",
    },
    {
      icon: FlaskConical,
      title: "Aprendizagem Prática",
      description: "Enfrente cenários reais de ataque e defesa em laboratórios seguros na nuvem. Aprenda fazendo.",
    },
    {
      icon: Shield,
      title: "Foco em Ameaças do Futuro",
      description: "Prepare-se para os desafios da nova era digital: segurança em IoT, IA e modelos generativos (LLMs).",
    },
    {
      icon: TrendingUp,
      title: "Estratégia de Carreira Contínua",
      description: "Mantenha-se atualizado com os melhores recursos semanais em um só lugar.",
    },
  ];

  const resources = [
    { icon: Podcast, label: "Podcasts" },
    { icon: Calendar, label: "Eventos" },
    { icon: BookOpen, label: "Livros" },
    { icon: Award, label: "Certificações" },
    { icon: GraduationCap, label: "Cursos" },
  ];

  return (
    <section className="py-16 md:py-24 lg:py-32 bg-card/50" id="platform">
      <div className="container mx-auto px-6 md:px-8 max-w-7xl">
        <div className="text-center space-y-4 mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
            REP HACKER: Mais que um Curso — Uma{" "}
            <span className="text-primary">Estratégia Completa de Carreira</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Nossa metodologia combina aprendizagem prática e inteligência artificial para acelerar seu crescimento profissional com curadoria exclusiva de conteúdo e desafios reais.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index} 
                className="p-6 md:p-8 hover-elevate transition-all"
                data-testid={`card-feature-${index}`}
              >
                <div className="flex flex-col items-start space-y-4">
                  <div className="p-3 rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="flex flex-wrap justify-center gap-3 pt-8">
          {resources.map((resource, index) => {
            const Icon = resource.icon;
            return (
              <Badge 
                key={index} 
                variant="secondary" 
                className="px-4 py-2 text-sm flex items-center gap-2"
                data-testid={`badge-resource-${index}`}
              >
                <Icon className="h-4 w-4" />
                {resource.label}
              </Badge>
            );
          })}
        </div>
      </div>
    </section>
  );
}
