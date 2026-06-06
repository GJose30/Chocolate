import React from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ShoppingBag } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Trufas Clásicas",
    description: "Suaves trufas de chocolate oscuro con cobertura de cacao en polvo. Intensas y cremosas.",
    image:
      "https://images.unsplash.com/photo-1621134283184-5e7881013013?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjB0cnVmZmxlcyUyMGJvbmJvbnMlMjBhcnRpc2FufGVufDF8fHx8MTc4MDA5ODE3MXww&ixlib=rb-4.1.0&q=80&w=1080",
    tag: "Más vendido",
  },
  {
    id: 2,
    name: "Bombones de Pistacho",
    description: "Bombones rellenos de crema de pistacho, cubiertos con chocolate belga de primera calidad.",
    image:
      "https://images.unsplash.com/photo-1744136943096-adae60aff987?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxjaG9jb2xhdGUlMjB0cnVmZmxlcyUyMGJvbmJvbnMlMjBhcnRpc2FufGVufDF8fHx8MTc4MDA5ODE3MXww&ixlib=rb-4.1.0&q=80&w=1080",
    tag: "Nuevo",
  },
  {
    id: 3,
    name: "Tableta Premium Oscura",
    description: "Tableta de chocolate negro 70% cacao, elaborada con granos seleccionados de origen único.",
    image:
      "https://images.unsplash.com/photo-1592290321458-49b80f943a26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBkYXJrJTIwY2hvY29sYXRlJTIwcHJlbWl1bXxlbnwxfHx8fDE3ODAwOTgxNjd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    tag: "Artesanal",
  },
  {
    id: 4,
    name: "Surtido Especial",
    description: "Una selección curada de nuestras mejores piezas: trufas, bombones y tabletas en una sola bolsa.",
    image:
      "https://images.unsplash.com/photo-1523035274455-b2e5c6d5c2e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBkYXJrJTIwY2hvY29sYXRlJTIwcHJlbWl1bXxlbnwxfHx8fDE3ODAwOTgxNjd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    tag: "Favorito",
  },
];

export function Products() {
  return (
    <section id="productos" style={{ backgroundColor: "#0f0802", paddingTop: "6rem", paddingBottom: "6rem" }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p
            style={{
              color: "#d4a853",
              fontSize: "0.8rem",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              marginBottom: "0.75rem",
            }}
          >
            Colección
          </p>
          <h2
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "clamp(2rem, 5vw, 3rem)",
              fontWeight: "400",
              color: "#fff",
              marginBottom: "1rem",
            }}
          >
            Nuestros Chocolates
          </h2>
          <div style={{ width: "60px", height: "1px", backgroundColor: "#d4a853", margin: "0 auto 1.5rem" }} />
          <p style={{ color: "#a08060", fontSize: "1rem", maxWidth: "480px", margin: "0 auto" }}>
            Cada producto es elaborado a mano con ingredientes cuidadosamente seleccionados.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              style={{ backgroundColor: "#1a0f07", border: "1px solid #2e1c0e" }}
              className="group overflow-hidden cursor-pointer"
            >
              {/* Image */}
              <div className="relative overflow-hidden" style={{ aspectRatio: "3/4" }}>
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                  style={{ backgroundColor: "rgba(10,4,0,0.5)" }}
                >
                  <button
                    style={{
                      backgroundColor: "#d4a853",
                      color: "#1a0a00",
                      border: "none",
                      padding: "0.7rem 1.5rem",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      cursor: "pointer",
                      fontFamily: "Georgia, serif",
                    }}
                  >
                    <ShoppingBag size={16} />
                    Pedir ahora
                  </button>
                </div>
                {/* Tag */}
                <span
                  style={{
                    position: "absolute",
                    top: "12px",
                    left: "12px",
                    backgroundColor: "#d4a853",
                    color: "#1a0a00",
                    fontSize: "0.65rem",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    padding: "0.25rem 0.6rem",
                    fontWeight: "600",
                  }}
                >
                  {product.tag}
                </span>
              </div>

              {/* Info */}
              <div style={{ padding: "1.25rem" }}>
                <h3
                  style={{
                    fontFamily: "Georgia, serif",
                    color: "#e8d5a3",
                    fontSize: "1.05rem",
                    marginBottom: "0.5rem",
                  }}
                >
                  {product.name}
                </h3>
                <p style={{ color: "#7a6040", fontSize: "0.85rem", lineHeight: "1.55", marginBottom: "1rem" }}>
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span
                    style={{
                      color: "#d4a853",
                      fontFamily: "Georgia, serif",
                      fontSize: "1.25rem",
                    }}
                  >
                    $5.00
                  </span>
                  <span style={{ color: "#5a4030", fontSize: "0.75rem", letterSpacing: "0.08em" }}>por bolsa</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
