import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import glevsonImg from "@assets/generated_images/Team_member_Glevson_portrait_3b72f491.png";
import victorImg from "@assets/generated_images/Team_member_Victor_portrait_ee7fa5ba.png";
import icaroImg from "@assets/generated_images/Team_member_Icaro_portrait_fc874aae.png";
import luizImg from "@assets/generated_images/Team_member_Luiz_portrait_d209bb23.png";
import joaoImg from "@assets/generated_images/Team_member_Joao_portrait_1f6cfb86.png";

export default function TeamSection() {
  const team = [
    {
      name: "Glevson da Silva Pinto",
      role: "Coordenador / Hacker Ético",
      image: glevsonImg,
      initials: "GP",
    },
    {
      name: "Victor",
      role: "Especialista em IoT / Hacker Ético",
      image: victorImg,
      initials: "V",
    },
    {
      name: "Ícaro",
      role: "Especialista em IoT / Hacker Ético",
      image: icaroImg,
      initials: "I",
    },
    {
      name: "Luiz Henrique M. de Carvalho",
      role: "Analista de Segurança da Informação",
      image: luizImg,
      initials: "LH",
    },
    {
      name: "João Vitor de Jesus Pinto",
      role: "UI/UX Designer",
      image: joaoImg,
      initials: "JV",
    },
  ];

  return (
    <section className="py-16 md:py-24 lg:py-32 bg-card/50" id="team">
      <div className="container mx-auto px-6 md:px-8 max-w-7xl">
        <div className="text-center space-y-4 mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
            Nossa <span className="text-primary">Equipe</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Uma equipe apaixonada por tecnologia, educação e segurança digital, com 8 anos de experiência desenvolvendo talentos em Alagoas.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-12">
          {team.map((member, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center text-center space-y-4 group"
              data-testid={`member-${index}`}
            >
              <Avatar className="w-32 h-32 border-2 border-border group-hover:border-primary transition-colors">
                <AvatarImage src={member.image} alt={member.name} />
                <AvatarFallback className="text-2xl">{member.initials}</AvatarFallback>
              </Avatar>
              <div className="space-y-1">
                <h3 className="font-semibold text-lg">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
