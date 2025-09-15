import { Link, NavLink } from "react-router-dom";

export function AppBar() {
  return (
    <header className="sticky top-0 z-50 bg-white/70 backdrop-blur border-b border-ink-100">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2" aria-label="Inicio Eco Ruta Verde">
          <span
            aria-hidden="true"
            className="inline-block h-6 w-6 rounded-full"
            style={{ backgroundColor: "#4f9d69" }}
          />
          <span className="text-lg font-semibold tracking-tight text-ink-900">Eco Ruta Verde</span>
        </Link>

        <nav aria-label="Principal" className="hidden md:flex items-center gap-6">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `text-sm ${isActive ? "text-ink-900" : "text-ink-700 hover:text-ink-900"}`
            }
          >
            Inicio
          </NavLink>
          <a
            href="#como-funciona"
            className="text-sm text-ink-700 hover:text-ink-900"
          >
            ¿Cómo funciona?
          </a>
          <a
            href="#beneficios"
            className="text-sm text-ink-700 hover:text-ink-900"
          >
            Beneficios
          </a>
          <a
            href="#contacto"
            className="text-sm text-ink-700 hover:text-ink-900"
          >
            Contacto
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/ingreso" className="text-sm text-ink-700 hover:text-ink-900 px-3 py-2 rounded-lg">
            Ingresar
          </Link>
          <Link to="/registro" className="btn-primary text-sm">
            Registrarse
          </Link>
        </div>
      </div>
    </header>
  );
}