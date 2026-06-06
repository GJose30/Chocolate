import React from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1542843137-8791a6904d14?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxsdXh1cnklMjBkYXJrJTIwY2hvY29sYXRlJTIwcHJlbWl1bXxlbnwxfHx8fDE3ODAwOTgxNjd8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Chocolates artesanales Chocolate Bravo"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(10,4,0,0.92) 0%, rgba(20,8,2,0.78) 48%, rgba(10,4,0,0.45) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 w-full px-6 pt-24 pb-16">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_360px] gap-10 items-center">
          <div className="max-w-2xl">
            <p
              style={{
                color: "#d4a853",
                fontSize: "0.82rem",
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                marginBottom: "1rem",
              }}
            >
              Chocolate artesanal premium
            </p>
            <h1
              style={{
                fontFamily: "Georgia, serif",
                fontSize: "clamp(2.6rem, 7vw, 5rem)",
                fontWeight: "400",
                color: "#fff",
                lineHeight: "1.08",
                marginBottom: "1.25rem",
              }}
            >
              Chocolates listos para regalar y disfrutar
            </h1>
            <p
              style={{
                color: "#d9c6a6",
                fontSize: "1.1rem",
                lineHeight: "1.75",
                maxWidth: "560px",
                marginBottom: "2rem",
              }}
            >
              Elige tu bolsa favorita, revisa nuestros sabores y escríbenos
              para hacer tu pedido en minutos.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a
                href="#productos"
                style={{
                  backgroundColor: "#d4a853",
                  color: "#1a0a00",
                  padding: "0.95rem 2rem",
                  fontFamily: "Georgia, serif",
                  fontSize: "1rem",
                  textAlign: "center",
                  textDecoration: "none",
                  display: "inline-block",
                  transition: "background-color 0.2s",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.backgroundColor = "#c49640")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.backgroundColor = "#d4a853")
                }
              >
                Ver productos
              </a>
              <a
                href="#contacto"
                style={{
                  border: "1px solid rgba(212,168,83,0.8)",
                  color: "#f0dba8",
                  padding: "0.95rem 2rem",
                  fontSize: "1rem",
                  textAlign: "center",
                  textDecoration: "none",
                  display: "inline-block",
                  transition: "all 0.2s",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor =
                    "rgba(212,168,83,0.14)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                }}
              >
                Hacer pedido
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl">
              {["Hecho a mano", "Ingredientes premium", "Entrega por encargo"].map(
                (item) => (
                  <div
                    key={item}
                    style={{
                      border: "1px solid rgba(212,168,83,0.22)",
                      backgroundColor: "rgba(26,15,7,0.72)",
                      color: "#e8d5a3",
                      padding: "0.85rem 1rem",
                      fontSize: "0.9rem",
                    }}
                  >
                    {item}
                  </div>
                ),
              )}
            </div>
          </div>

          <div
            className="hidden lg:block"
            style={{
              border: "1px solid rgba(212,168,83,0.28)",
              backgroundColor: "rgba(15,8,2,0.74)",
              padding: "1.25rem",
            }}
          >
            <div
              style={{
                color: "#d4a853",
                fontSize: "0.78rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                marginBottom: "0.85rem",
              }}
            >
              Más vendido
            </div>
            <h2
              style={{
                fontFamily: "Georgia, serif",
                color: "#fff",
                fontSize: "1.6rem",
                marginBottom: "0.7rem",
              }}
            >
              Trufas clásicas
            </h2>
            <p style={{ color: "#b99b75", lineHeight: "1.6", marginBottom: "1.25rem" }}>
              Una opción segura para probar la colección o enviar un detalle
              elegante.
            </p>
            <a
              href="#productos"
              style={{ color: "#d4a853", textDecoration: "none", fontSize: "0.95rem" }}
            >
              Ver detalles
            </a>
          </div>
        </div>
      </div>

      <a
        href="#productos"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ textDecoration: "none" }}
      >
        <span
          style={{
            color: "#c9b89a",
            fontSize: "0.7rem",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
          }}
        >
          Ver colección
        </span>
        <div
          style={{
            width: "1px",
            height: "48px",
            background: "linear-gradient(to bottom, #d4a853, transparent)",
          }}
        />
      </a>
    </section>
  );
}
