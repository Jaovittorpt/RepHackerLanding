import { Card } from "@/components/ui/card";
import { Play } from "lucide-react";
import { useState } from "react";

export default function VideoSection() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="py-16 md:py-24 lg:py-32" id="video">
      <div className="container mx-auto px-6 md:px-8 max-w-5xl">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
            Conheça Nossa <span className="text-primary">Abordagem</span>
          </h2>
        </div>

        <Card className="relative overflow-hidden group">
          <div className="aspect-video bg-muted flex items-center justify-center">
            {!isPlaying ? (
              <button
                className="flex items-center justify-center w-20 h-20 rounded-full bg-primary/90 hover-elevate transition-all group-hover:scale-110"
                onClick={() => {
                  setIsPlaying(true);
                  console.log('Video play clicked');
                }}
                data-testid="button-play-video"
              >
                <Play className="h-8 w-8 text-primary-foreground ml-1" fill="currentColor" />
              </button>
            ) : (
              <div className="flex items-center justify-center w-full h-full text-muted-foreground">
                <p className="text-lg">Vídeo incorporado aqui</p>
              </div>
            )}
          </div>
        </Card>
      </div>
    </section>
  );
}
