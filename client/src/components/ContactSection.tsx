import { Card } from "@/components/ui/card";
import { Mail, Phone, Globe } from "lucide-react";

export default function ContactSection() {
  const contacts = [
    {
      icon: Mail,
      label: "E-mail",
      value: "efetividadetecnologia@gmail.com",
      href: "mailto:efetividadetecnologia@gmail.com",
    },
    {
      icon: Phone,
      label: "Telefone",
      value: "(82) 99302-2941",
      href: "tel:+5582993022941",
    },
    {
      icon: Globe,
      label: "Site",
      value: "efetividadetecnologia.com.br",
      href: "https://efetividadetecnologia.com.br",
    },
  ];

  return (
    <section className="py-16 md:py-24 lg:py-32" id="contact">
      <div className="container mx-auto px-6 md:px-8 max-w-7xl">
        <div className="text-center space-y-4 mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
            Fale <span className="text-primary">Conosco</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Pronto para evoluir sua carreira ou fortalecer a segurança de sua empresa? Fale com nossa equipe.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {contacts.map((contact, index) => {
            const Icon = contact.icon;
            return (
              <Card 
                key={index}
                className="p-6 hover-elevate transition-all"
                data-testid={`card-contact-${index}`}
              >
                <a 
                  href={contact.href}
                  className="flex flex-col items-center text-center space-y-3"
                  onClick={() => console.log(`Contact ${contact.label} clicked`)}
                >
                  <div className="p-3 rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">{contact.label}</p>
                    <p className="font-medium text-sm break-all">{contact.value}</p>
                  </div>
                </a>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
