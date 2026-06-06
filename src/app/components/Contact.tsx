import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";

export function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ nombre: "", email: "", mensaje: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const inputStyle: React.CSSProperties = {
    backgroundColor: "#1a0f07",
    border: "1px solid #2e1c0e",
    color: "#e8d5a3",
    padding: "0.85rem 1rem",
    width: "100%",
    fontSize: "0.95rem",
    outline: "none",
    fontFamily: "inherit",
    transition: "border-color 0.2s",
  };

  return (
    <section id="contacto" style={{ backgroundColor: "#0a0500", paddingTop: "6rem", paddingBottom: "6rem" }}>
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
            Contáctanos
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
            Hablemos de Chocolate
          </h2>
          <div style={{ width: "60px", height: "1px", backgroundColor: "#d4a853", margin: "0 auto" }} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          {/* Contact info */}
          <div>
            <p style={{ color: "#9a7850", fontSize: "1rem", lineHeight: "1.85", marginBottom: "2.5rem" }}>
              ¿Quieres hacer un pedido, saber más sobre nuestros productos o simplemente charlar sobre chocolate? Estamos aquí para atenderte con mucho gusto.
            </p>

            <div className="flex flex-col gap-6">
              {[
                { icon: Mail, label: "Email", value: "hola@chocolatebravo.com" },
                { icon: Phone, label: "Teléfono", value: "+1 (555) 123-4567" },
                { icon: MapPin, label: "Ubicación", value: "Ciudad de México, México" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-4">
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      border: "1px solid #d4a853",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={18} color="#d4a853" />
                  </div>
                  <div>
                    <p style={{ color: "#5a4030", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                      {label}
                    </p>
                    <p style={{ color: "#e8d5a3", fontSize: "0.95rem" }}>{value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social */}
            <div className="mt-10">
              <p style={{ color: "#5a4030", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.75rem" }}>
                Síguenos
              </p>
              <div className="flex gap-4">
                {["Instagram", "Facebook", "TikTok"].map((s) => (
                  <button
                    key={s}
                    style={{
                      border: "1px solid #2e1c0e",
                      color: "#c9a060",
                      backgroundColor: "transparent",
                      padding: "0.4rem 0.9rem",
                      fontSize: "0.75rem",
                      letterSpacing: "0.08em",
                      cursor: "pointer",
                      transition: "border-color 0.2s, color 0.2s",
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.borderColor = "#d4a853";
                      e.currentTarget.style.color = "#d4a853";
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.borderColor = "#2e1c0e";
                      e.currentTarget.style.color = "#c9a060";
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div>
            {sent ? (
              <div
                style={{
                  backgroundColor: "#1a0f07",
                  border: "1px solid #d4a853",
                  padding: "3rem",
                  textAlign: "center",
                }}
              >
                <CheckCircle size={48} color="#d4a853" style={{ margin: "0 auto 1rem" }} />
                <h3 style={{ fontFamily: "Georgia, serif", color: "#e8d5a3", fontSize: "1.4rem", marginBottom: "0.75rem" }}>
                  ¡Mensaje enviado!
                </h3>
                <p style={{ color: "#7a6040", fontSize: "0.95rem" }}>
                  Gracias por escribirnos. Te responderemos pronto con toda la info sobre nuestros chocolates.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label style={{ color: "#7a6040", fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase", display: "block", marginBottom: "0.4rem" }}>
                    Nombre
                  </label>
                  <input
                    type="text"
                    required
                    value={form.nombre}
                    onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                    placeholder="Tu nombre"
                    style={inputStyle}
                    onFocus={(e) => (e.target.style.borderColor = "#d4a853")}
                    onBlur={(e) => (e.target.style.borderColor = "#2e1c0e")}
                  />
                </div>
                <div>
                  <label style={{ color: "#7a6040", fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase", display: "block", marginBottom: "0.4rem" }}>
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="tu@email.com"
                    style={inputStyle}
                    onFocus={(e) => (e.target.style.borderColor = "#d4a853")}
                    onBlur={(e) => (e.target.style.borderColor = "#2e1c0e")}
                  />
                </div>
                <div>
                  <label style={{ color: "#7a6040", fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase", display: "block", marginBottom: "0.4rem" }}>
                    Mensaje
                  </label>
                  <textarea
                    required
                    value={form.mensaje}
                    onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
                    placeholder="¿En qué podemos ayudarte?"
                    rows={5}
                    style={{ ...inputStyle, resize: "none" }}
                    onFocus={(e) => (e.target.style.borderColor = "#d4a853")}
                    onBlur={(e) => (e.target.style.borderColor = "#2e1c0e")}
                  />
                </div>
                <button
                  type="submit"
                  style={{
                    backgroundColor: "#d4a853",
                    color: "#1a0a00",
                    border: "none",
                    padding: "1rem 2rem",
                    fontSize: "0.95rem",
                    letterSpacing: "0.06em",
                    fontFamily: "Georgia, serif",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.5rem",
                    transition: "background-color 0.2s",
                    marginTop: "0.5rem",
                  }}
                  onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#c49640")}
                  onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#d4a853")}
                >
                  <Send size={16} />
                  Enviar mensaje
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
