import { useState } from "react";
import { AuthApi } from "../lib/api";
import { Link } from "react-router-dom";

export function LogIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await AuthApi.login({ email, password });
      // TODO: almacenar sesión y redirigir al dashboard
      alert("Ingreso exitoso (stub). Próximamente redirección al panel.");
    } catch (err) {
      setError("No fue posible iniciar sesión. Verifica tus datos e inténtalo nuevamente.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="container py-16 md:py-20">
      <div className="mx-auto max-w-md card p-8">
        <h1 className="text-2xl font-semibold text-ink-900">Ingresar</h1>
        <p className="muted mt-2">
          ¿Aún no tienes una cuenta?{" "}
          <Link to="/registro" className="underline text-shamrock">
            Regístrate
          </Link>
        </p>

        <form className="mt-8 space-y-5" onSubmit={onSubmit} noValidate>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-ink-900">
              Correo electrónico
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="mt-1 w-full rounded-lg border border-ink-100 px-3 py-2 outline-none focus:ring-2 focus:ring-shamrock"
              placeholder="tucorreo@ejemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <p className="sr-only" aria-live="polite">
              Ingresa tu correo electrónico
            </p>
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-ink-900">
              Contraseña
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="mt-1 w-full rounded-lg border border-ink-100 px-3 py-2 outline-none focus:ring-2 focus:ring-shamrock"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <p className="sr-only" aria-live="polite">
              Ingresa tu contraseña
            </p>
          </div>

          {error && (
            <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
              {error}
            </div>
          )}

          <button type="submit" className="btn-primary w-full" disabled={busy} aria-busy={busy}>
            {busy ? "Ingresando..." : "Ingresar"}
          </button>
        </form>
      </div>
    </section>
  );
}