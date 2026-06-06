export function Footer() {
  return (
    <footer style={{ backgroundColor: "#080400", borderTop: "1px solid #1e1008" }}>
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <p style={{ fontFamily: "Georgia, serif", color: "#d4a853", fontSize: "1.3rem", marginBottom: "1rem" }}>
              Chocolate Bravo
            </p>
            <p style={{ color: "#5a4030", fontSize: "0.85rem", lineHeight: "1.7" }}>
              Chocolates artesanales elaborados con pasión, dedicación y los mejores ingredientes del mundo.
            </p>
          </div>

          {/* Links */}
          <div>
            <p style={{ color: "#7a6040", fontSize: "0.75rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "1rem" }}>
              Navegación
            </p>
            <ul className="flex flex-col gap-3">
              {["Inicio", "Productos", "Nuestra Historia", "Contacto"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link === "Inicio" ? "hero" : link === "Productos" ? "productos" : link === "Nuestra Historia" ? "historia" : "contacto"}`}
                    style={{ color: "#5a4030", fontSize: "0.9rem", textDecoration: "none", transition: "color 0.2s" }}
                    onMouseOver={(e) => (e.currentTarget.style.color = "#d4a853")}
                    onMouseOut={(e) => (e.currentTarget.style.color = "#5a4030")}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p style={{ color: "#7a6040", fontSize: "0.75rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "1rem" }}>
              Contacto
            </p>
            <div className="flex flex-col gap-2">
              <p style={{ color: "#5a4030", fontSize: "0.85rem" }}>hola@chocolatebravo.com</p>
              <p style={{ color: "#5a4030", fontSize: "0.85rem" }}>+1 (555) 123-4567</p>
              <p style={{ color: "#5a4030", fontSize: "0.85rem" }}>Ciudad de México, México</p>
            </div>
          </div>
        </div>

        <div style={{ borderTop: "1px solid #1e1008", paddingTop: "1.5rem", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
          <p style={{ color: "#3a2818", fontSize: "0.8rem" }}>
            © 2026 Chocolate Bravo. Todos los derechos reservados.
          </p>
          <p style={{ color: "#3a2818", fontSize: "0.8rem" }}>
            Hecho con ♥ y mucho chocolate
          </p>
        </div>
      </div>
    </footer>
  );
}
