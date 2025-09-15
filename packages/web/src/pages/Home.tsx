import { Link } from "react-router-dom";
import { Leaf, CalendarDays, Recycle, Weight, Gift, Route } from "lucide-react";

export function Home() {
  return (
    <>
      <section className="gradient-hero border-b border-ink-100">
        <div className="container py-20 md:py-28 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-sm text-ink-700">
            <Leaf size={16} aria-hidden="true" /> Compromiso con el medio ambiente
          </div>
          <h1 className="mt-6 text-4xl md:text-5xl font-semibold tracking-tight text-ink-900">
            ♻️ Eco Ruta Verde
          </h1>
          <p className="mt-4 md:mt-6 text-lg text-ink-700 max-w-2xl mx-auto">
            Programa de recolección selectiva de residuos con puntos y trazabilidad, pensado para las
            comunidades urbanas. Estilo minimalista, accesible y rápido.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <Link to="/registro" className="btn-primary">
              Empezar ahora
            </Link>
            <Link to="/panel" className="btn-secondary">
              Ver panel (demo)
            </Link>
            <a href="#como-funciona" className="text-ink-700 hover:text-ink-900 underline-offset-4">
              Conoce más
            </a>
          </div>
        </div>
      </section>

      <section id="como-funciona" className="container py-16 md:py-20">
        <h2 className="text-2xl md:text-3xl font-semibold">¿Cómo funciona?</h2>
        <p className="muted mt-2 max-w-2xl">
          Suscríbete, agenda tus recolecciones y recibe notificaciones por WhatsApp con tu número de turno.
          Los equipos pesarán en sitio, y acumulas puntos redimibles en comercios aliados.
        </p>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard
            icon={<CalendarDays className="text-shamrock" aria-hidden="true" />}
            title="Agendamiento"
            desc="Orgánicos semanal por localidad; inorgánicos 1–2 veces/semana (programado o bajo demanda); peligrosos mensual."
          />
          <FeatureCard
            icon={<Route className="text-shamrock" aria-hidden="true" />}
            title="Rutas y turnos"
            desc="Orden de visita claro con número de turno visible. Te avisamos el día anterior y el mismo día."
          />
          <FeatureCard
            icon={<Recycle className="text-shamrock" aria-hidden="true" />}
            title="Catálogo de residuos"
            desc="Orgánicos (FO, FV, poda), inorgánicos reciclables y peligrosos con manejo autorizado."
          />
        </div>
      </section>

      <section id="beneficios" className="container py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <div className="card p-8">
            <div className="flex items-center gap-3">
              <Weight className="text-shamrock" aria-hidden="true" />
              <h3 className="text-xl font-semibold">Pesaje y trazabilidad</h3>
            </div>
            <p className="muted mt-3">
              Los recolectores registran el peso en kg por solicitud. Destinos: orgánicos → compost, inorgánicos → plantas recicladoras, peligrosos → gestor autorizado.
            </p>
          </div>
          <div className="card p-8">
            <div className="flex items-center gap-3">
              <Gift className="text-shamrock" aria-hidden="true" />
              <h3 className="text-xl font-semibold">Puntos y redenciones</h3>
            </div>
            <p className="muted mt-3">
              Acumula puntos por recolecciones válidas. Redime como descuentos en comercios aliados. Fórmula parametrizable por administración.
            </p>
          </div>
        </div>
      </section>

      <section id="contacto" className="container py-16 md:py-24">
        <div className="card p-10 text-center">
          <h3 className="text-2xl font-semibold">¿Listo para sumarte?</h3>
          <p className="muted mt-2">Regístrate y agenda tu primera recolección en menos de 2 minutos.</p>
          <div className="mt-6">
            <Link to="/registro" className="btn-primary">Crear cuenta</Link>
          </div>
        </div>
      </section>
    </>
  );
}

function FeatureCard(props: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="card p-6">
      <div className="flex items-start gap-3">
        <div aria-hidden="true">{props.icon}</div>
        <div>
          <h3 className="text-lg font-semibold text-ink-900">{props.title}</h3>
          <p className="muted mt-1">{props.desc}</p>
        </div>
      </div>
    </div>
  );
}