import { ImageWithFallback } from "./figma/ImageWithFallback";

const values = [
  { title: "100% Artesanal", desc: "Cada pieza elaborada a mano, sin prisa y con dedicación." },
  { title: "Ingredientes Naturales", desc: "Sin conservantes ni aditivos artificiales. Solo lo mejor." },
  { title: "Origen Selecto", desc: "Granos de cacao seleccionados de las mejores regiones del mundo." },
];

export function Story() {
  return (
    <section id="historia" style={{ backgroundColor: "#100900" }}>
      {/* Our story */}
      <div className="max-w-6xl mx-auto px-6 py-24 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Image side */}
        <div className="relative">
          <div
            style={{ border: "1px solid #d4a853", position: "absolute", top: "-16px", left: "-16px", right: "16px", bottom: "16px", zIndex: 0 }}
          />
          <div className="relative z-10 overflow-hidden" style={{ aspectRatio: "4/5" }}>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1493925410384-84f842e616fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBtYWtpbmclMjBjb2NvYSUyMGJlYW5zJTIwYXJ0aXNhbiUyMGNyYWZ0fGVufDF8fHx8MTc4MDA5ODE3Mnww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Granos de cacao Chocolate Bravo"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Text side */}
        <div>
          <p
            style={{
              color: "#d4a853",
              fontSize: "0.8rem",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              marginBottom: "1rem",
            }}
          >
            Nuestra Historia
          </p>
          <h2
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
              fontWeight: "400",
              color: "#fff",
              lineHeight: "1.3",
              marginBottom: "1.5rem",
            }}
          >
            Pasión por el
            <br />
            <span style={{ color: "#d4a853" }}>Chocolate Auténtico</span>
          </h2>
          <div style={{ width: "50px", height: "1px", backgroundColor: "#d4a853", marginBottom: "1.5rem" }} />
          <p style={{ color: "#9a7850", fontSize: "1rem", lineHeight: "1.85", marginBottom: "1rem" }}>
            Chocolate Bravo nació de un amor profundo por el cacao y sus infinitas posibilidades. Comenzamos como un proyecto familiar con la convicción de que el chocolate verdadero merece tiempo, cuidado y los mejores ingredientes.
          </p>
          <p style={{ color: "#9a7850", fontSize: "1rem", lineHeight: "1.85", marginBottom: "2rem" }}>
            Hoy, cada bolsa que llega a tus manos es el resultado de semanas de trabajo artesanal, desde la selección del grano hasta el empaque final. Bravo no es solo un apellido — es una promesa de calidad.
          </p>

          {/* Values */}
          <div className="flex flex-col gap-5">
            {values.map((v) => (
              <div key={v.title} className="flex items-start gap-4">
                <div
                  style={{
                    width: "8px",
                    height: "8px",
                    backgroundColor: "#d4a853",
                    borderRadius: "50%",
                    marginTop: "6px",
                    flexShrink: 0,
                  }}
                />
                <div>
                  <span style={{ color: "#e8d5a3", fontFamily: "Georgia, serif", fontSize: "0.95rem" }}>{v.title}</span>
                  <p style={{ color: "#6a5030", fontSize: "0.85rem", marginTop: "0.2rem" }}>{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats banner */}
      <div style={{ backgroundColor: "#1a0f07", borderTop: "1px solid #2e1c0e", borderBottom: "1px solid #2e1c0e" }}>
        <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { num: "100%", label: "Artesanal" },
            { num: "4+", label: "Variedades únicas" },
            { num: "$5", label: "Por bolsa" },
            { num: "♥", label: "Hecho con amor" },
          ].map((stat) => (
            <div key={stat.label}>
              <p
                style={{
                  fontFamily: "Georgia, serif",
                  fontSize: "2rem",
                  color: "#d4a853",
                  marginBottom: "0.4rem",
                }}
              >
                {stat.num}
              </p>
              <p style={{ color: "#6a5030", fontSize: "0.8rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
