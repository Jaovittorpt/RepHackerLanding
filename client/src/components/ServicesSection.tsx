import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, Target, CheckCircle2 } from "lucide-react";

export default function ServicesSection() {
  const services = [
    {
      icon: Shield,
      title: "Consultoria Estratégica",
      description: "Avaliamos sua infraestrutura, identificamos vulnerabilidades e desenvolvemos planos robustos de segurança, alinhados aos objetivos e conformidades do seu negócio.",
      features: [
        "Avaliação completa de infraestrutura",
        "Identificação de vulnerabilidades",
        "Planos de segurança personalizados",
        "Conformidade com regulamentações",
      ],
    },
    {
      icon: Target,
      title: "Testes de Invasão (Pentest)",
      description: "Realizamos simulações de ataques reais para detectar falhas críticas antes que os cibercriminosos o façam — garantindo resiliência e confiança.",
      features: [
        "Simulações de ataques reais",
        "Detecção de falhas críticas",
        "Relatórios detalhados",
        "Recomendações de correção",
      ],
    },
  ];

  return (
    <section className="py-16 md:py-24 lg:py-32 bg-card/50" id="services">
      <div className="container mx-auto px-6 md:px-8 max-w-7xl">
        <div className="text-center space-y-4 mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
            Nossos Serviços de <span className="text-primary">Cibersegurança</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Além da nossa plataforma de capacitação, oferecemos consultoria especializada para proteger o seu negócio.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card 
                key={index} 
                className="p-6 md:p-8 hover-elevate transition-all"
                data-testid={`card-service-${index}`}
              >
                <div className="flex flex-col space-y-6">
                  <div className="p-3 rounded-lg bg-primary/10 text-primary w-fit">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-2xl md:text-3xl font-semibold">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                  </div>
                  <ul className="space-y-2">
                    {service.features.map((feature, fIndex) => (
                      <li 
                        key={fIndex} 
                        className="flex items-start gap-2"
                        data-testid={`feature-${index}-${fIndex}`}
                      >
                        <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="text-center">
          <Button 
            size="lg" 
            className="px-8"
            data-testid="button-protect-company"
            onClick={() => console.log('Proteja sua Empresa clicked')}
          >
            Proteja sua Empresa
          </Button>
        </div>
      </div>
    </section>
  );
}
