import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroBackground from "@assets/generated_images/Cybersecurity_hero_background_image_49470342.png";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/90 to-background/95" />
        <div className="absolute inset-0 bg-primary/10" />
      </div>

      <div className="container relative z-10 mx-auto px-6 md:px-8 max-w-7xl">
        <div className="flex flex-col items-center text-center space-y-8">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight max-w-5xl">
            Domine a Cibersegurança do <span className="text-primary">Futuro</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl leading-relaxed">
            A era da Inteligência Artificial está redefinindo a segurança digital. A REP HACKER oferece uma plataforma completa que oferece aprendizado prático, infraestrutura de Pentest em nuvem (IaaS) e oportunidades de carreira. Tudo o que você precisa para crescer e proteger o futuro.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button 
              size="lg" 
              className="text-base px-8"
              data-testid="button-professionals"
              onClick={() => console.log('Para Profissionais clicked')}
            >
              Para Profissionais
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="text-base px-8 backdrop-blur-md bg-background/20"
              data-testid="button-companies"
              onClick={() => console.log('Para Empresas clicked')}
            >
              Para Empresas
            </Button>
          </div>

          <p className="text-sm text-muted-foreground pt-8">
            Confiado por 300+ profissionais de segurança
          </p>
        </div>
      </div>
    </section>
  );
}
