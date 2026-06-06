import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Mail, MapPin, Phone } from "lucide-react";

export function ContactSection() {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="mb-4">Contáctanos</h2>
          <p className="text-xl text-gray-600">
            ¿Tienes alguna pregunta? Nos encantaría saber de ti
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <form className="space-y-6">
              <div>
                <Input 
                  type="text" 
                  placeholder="Tu nombre"
                  className="w-full"
                />
              </div>
              <div>
                <Input 
                  type="email" 
                  placeholder="Tu correo electrónico"
                  className="w-full"
                />
              </div>
              <div>
                <Input 
                  type="tel" 
                  placeholder="Teléfono (opcional)"
                  className="w-full"
                />
              </div>
              <div>
                <Textarea 
                  placeholder="Tu mensaje"
                  className="w-full min-h-[150px]"
                />
              </div>
              <Button className="w-full bg-amber-700 hover:bg-amber-800">
                Enviar Mensaje
              </Button>
            </form>
          </div>
          
          <div className="space-y-8">
            <div>
              <h3 className="mb-6">Información de Contacto</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                    <MapPin className="text-amber-700" size={24} />
                  </div>
                  <div>
                    <p className="text-gray-900">Calle del Cacao, 123</p>
                    <p className="text-gray-600">28001 Madrid, España</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                    <Phone className="text-amber-700" size={24} />
                  </div>
                  <div>
                    <p className="text-gray-900">+34 123 456 789</p>
                    <p className="text-gray-600">Lun - Vie: 9:00 - 18:00</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                    <Mail className="text-amber-700" size={24} />
                  </div>
                  <div>
                    <p className="text-gray-900">info@tuchocolate.com</p>
                    <p className="text-gray-600">Respondemos en 24h</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="mb-3">Horario de Tienda</h4>
              <div className="space-y-2 text-gray-700">
                <div className="flex justify-between">
                  <span>Lunes - Viernes</span>
                  <span>10:00 - 20:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Sábados</span>
                  <span>10:00 - 14:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Domingos</span>
                  <span>Cerrado</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
