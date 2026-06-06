import React from "react";
import { Button } from "./ui/button";
import { ChevronDown } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function HeroSection() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1610450949065-1f2841536c88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBkYXJrJTIwY2hvY29sYXRlJTIwYmFyc3xlbnwxfHx8fDE3ODAwOTc5NjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Chocolate artesanal de lujo"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>
      
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <h1 className="mb-6 text-5xl md:text-7xl">
          Chocolate Artesanal de Excelencia
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-200">
          Creamos experiencias únicas con los mejores granos de cacao del mundo
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Button size="lg" className="bg-amber-700 hover:bg-amber-800">
            Descubre Nuestra Colección
          </Button>
          <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10">
            Nuestra Historia
          </Button>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <ChevronDown className="text-white" size={32} />
      </div>
    </section>
  );
}
