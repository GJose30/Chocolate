import { useState } from "react";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Inicio", href: "#hero" },
    { label: "Productos", href: "#productos" },
    { label: "Nuestra Historia", href: "#historia" },
    { label: "Contacto", href: "#contacto" },
  ];

  return (
    <nav
      style={{ backgroundColor: "rgba(15,8,2,0.85)", backdropFilter: "blur(12px)" }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-amber-900/30"
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-2">
          <span style={{ color: "#d4a853", fontFamily: "Georgia, serif", fontSize: "1.5rem", letterSpacing: "0.05em" }}>
            Chocolate Bravo
          </span>
        </a>

        {/* Desktop */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                style={{ color: "#e8d5a3", fontSize: "0.9rem", letterSpacing: "0.08em", textTransform: "uppercase" }}
                className="hover:text-amber-400 transition-colors duration-200"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-amber-300"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{ backgroundColor: "rgba(15,8,2,0.97)" }} className="md:hidden px-6 pb-6">
          <ul className="flex flex-col gap-5 pt-2">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  style={{ color: "#e8d5a3", fontSize: "1rem", letterSpacing: "0.06em" }}
                  className="hover:text-amber-400 transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
