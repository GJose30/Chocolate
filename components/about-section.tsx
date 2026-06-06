import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Award, Heart, Leaf } from "lucide-react";

export function AboutSection() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="mb-6">Nuestra Pasión por el Chocolate</h2>
            <p className="text-lg text-gray-700 mb-6">
              Desde 2010, nos dedicamos a crear chocolates excepcionales utilizando 
              únicamente granos de cacao de origen certificado y métodos tradicionales 
              de elaboración artesanal.
            </p>
            <p className="text-lg text-gray-700 mb-6">
              Cada pieza refleja nuestro compromiso con la excelencia, la sostenibilidad 
              y el respeto por los productores de cacao con quienes trabajamos directamente.
            </p>
          </div>
          <div className="relative h-[400px] rounded-lg overflow-hidden shadow-2xl">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1493925410384-84f842e616fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWNhbyUyMGJlYW5zJTIwcG9kc3xlbnwxfHx8fDE3ODAwOTc5Njh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Granos de cacao"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
              <Leaf className="text-amber-700" size={32} />
            </div>
            <h3 className="mb-3">100% Natural</h3>
            <p className="text-gray-600">
              Sin aditivos artificiales ni conservantes. Solo ingredientes puros y naturales.
            </p>
          </div>
          
          <div className="text-center p-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
              <Heart className="text-amber-700" size={32} />
            </div>
            <h3 className="mb-3">Hecho con Pasión</h3>
            <p className="text-gray-600">
              Cada chocolate es elaborado a mano con dedicación y amor por nuestros maestros chocolateros.
            </p>
          </div>
          
          <div className="text-center p-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
              <Award className="text-amber-700" size={32} />
            </div>
            <h3 className="mb-3">Calidad Premium</h3>
            <p className="text-gray-600">
              Galardonados internacionalmente por la excelencia de nuestros productos.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
