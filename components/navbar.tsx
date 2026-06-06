import { Button } from "./ui/button";
import { ShoppingCart, Menu } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-amber-700 rounded-full flex items-center justify-center">
              <span className="text-white text-xl">🍫</span>
            </div>
            <span className="text-xl text-gray-900">Tu Chocolate</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#inicio" className="text-gray-700 hover:text-amber-700 transition-colors">
              Inicio
            </a>
            <a href="#productos" className="text-gray-700 hover:text-amber-700 transition-colors">
              Productos
            </a>
            <a href="#nosotros" className="text-gray-700 hover:text-amber-700 transition-colors">
              Nosotros
            </a>
            <a href="#contacto" className="text-gray-700 hover:text-amber-700 transition-colors">
              Contacto
            </a>
            <Button variant="outline" size="sm">
              <ShoppingCart size={18} className="mr-2" />
              Carrito
            </Button>
          </div>
          
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            <Menu size={24} />
          </button>
        </div>
        
        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col gap-4">
              <a href="#inicio" className="text-gray-700 hover:text-amber-700 transition-colors">
                Inicio
              </a>
              <a href="#productos" className="text-gray-700 hover:text-amber-700 transition-colors">
                Productos
              </a>
              <a href="#nosotros" className="text-gray-700 hover:text-amber-700 transition-colors">
                Nosotros
              </a>
              <a href="#contacto" className="text-gray-700 hover:text-amber-700 transition-colors">
                Contacto
              </a>
              <Button variant="outline" size="sm" className="w-full">
                <ShoppingCart size={18} className="mr-2" />
                Carrito
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
