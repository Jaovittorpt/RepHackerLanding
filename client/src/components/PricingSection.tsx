import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2 } from "lucide-react";

export default function PricingSection() {
  const plans = [
    {
      name: "Para Profissionais e Estudantes",
      price: "R$ 49,90",
      period: "/mês",
      description: "O caminho mais rápido para se destacar em Cibersegurança.",
      features: [
        "Acesso completo à plataforma",
        "Trilhas de aprendizado com IA",
        "Laboratórios práticos ilimitados",
        "Certificado de conclusão",
      ],
      cta: "Quero ser um REP HACKER",
      highlighted: false,
    },
    {
      name: "Para Empresas",
      price: "R$ 80",
      period: "/usuário/mês",
      description: "Capacite sua equipe com uma plataforma prática e escalável.",
      features: [
        "Todos os benefícios do plano profissional",
        "Painel de gerenciamento de equipes",
        "Relatórios de progresso",
        "Suporte prioritário",
      ],
      cta: "Solicite uma Demonstração",
      highlighted: true,
    },
  ];

  return (
    <section className="py-16 md:py-24 lg:py-32" id="pricing">
      <div className="container mx-auto px-6 md:px-8 max-w-7xl">
        <div className="text-center space-y-4 mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
            Planos da Plataforma de <span className="text-primary">Treinamento</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index}
              className={`p-6 md:p-8 relative hover-elevate transition-all ${
                plan.highlighted ? 'border-primary' : ''
              }`}
              data-testid={`card-pricing-${index}`}
            >
              {plan.highlighted && (
                <Badge 
                  className="absolute -top-3 left-1/2 -translate-x-1/2"
                  data-testid="badge-popular"
                >
                  Popular
                </Badge>
              )}
              
              <div className="flex flex-col space-y-6">
                <div className="space-y-2">
                  <h3 className="text-2xl font-semibold">{plan.name}</h3>
                  <p className="text-muted-foreground text-sm">{plan.description}</p>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-4xl md:text-5xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>

                <ul className="space-y-3">
                  {plan.features.map((feature, fIndex) => (
                    <li 
                      key={fIndex} 
                      className="flex items-start gap-2"
                      data-testid={`feature-${index}-${fIndex}`}
                    >
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  className="w-full"
                  variant={plan.highlighted ? "default" : "outline"}
                  data-testid={`button-cta-${index}`}
                  onClick={() => console.log(`${plan.cta} clicked`)}
                >
                  {plan.cta}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
