import { Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="mb-4 text-amber-500">Tu Chocolate</h3>
            <p className="text-gray-400">
              Chocolates artesanales de la más alta calidad desde 2010.
            </p>
          </div>
          
          <div>
            <h4 className="mb-4">Productos</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-amber-500 transition-colors">Trufas</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Tabletas</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Bombones</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Regalos</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="mb-4">Empresa</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-amber-500 transition-colors">Sobre Nosotros</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Sostenibilidad</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Contacto</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="mb-4">Síguenos</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-700 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-700 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-700 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; 2026 Tu Chocolate. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
