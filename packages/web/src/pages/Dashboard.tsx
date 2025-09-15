import { Link } from "react-router-dom";

export function Dashboard() {
  // Mock data - replace with API calls later
  const nextCollection = {
    date: "2025-09-20",
    time: "08:00",
    type: "Orgánico",
    turn: 5
  };
  const points = 150;
  const recentCollections = [
    { date: "2025-09-10", type: "Orgánico", weight: 5.2, points: 10 },
    { date: "2025-09-05", type: "Reciclable", weight: 3.1, points: 6 }
  ];

  return (
    <section className="container py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-ink-900">Panel de usuario</h1>
        <p className="text-ink-600 mt-2">Bienvenido a Eco Ruta Verde. Gestiona tus residuos y puntos.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Próxima recolección */}
        <div className="card p-6">
          <h2 className="text-xl font-medium text-ink-900 mb-4">Próxima recolección</h2>
          <div className="space-y-2">
            <p className="text-sm text-ink-600">Fecha: {nextCollection.date}</p>
            <p className="text-sm text-ink-600">Hora: {nextCollection.time}</p>
            <p className="text-sm text-ink-600">Tipo: {nextCollection.type}</p>
            <p className="text-sm text-ink-600">Turno: #{nextCollection.turn}</p>
          </div>
          <Link to="/schedule" className="btn-primary mt-4 inline-block">Programar nueva</Link>
        </div>

        {/* Puntos */}
        <div className="card p-6">
          <h2 className="text-xl font-medium text-ink-900 mb-4">Mis puntos</h2>
          <div className="text-3xl font-bold text-shamrock mb-2">{points}</div>
          <p className="text-sm text-ink-600">Puntos acumulados</p>
          <Link to="/redemptions" className="btn-secondary mt-4 inline-block">Canjear</Link>
        </div>

        {/* Recolecciones recientes */}
        <div className="card p-6 md:col-span-2 lg:col-span-1">
          <h2 className="text-xl font-medium text-ink-900 mb-4">Recolecciones recientes</h2>
          <div className="space-y-3">
            {recentCollections.map((item, index) => (
              <div key={index} className="flex justify-between items-center py-2 border-b border-ink-100 last:border-0">
                <div>
                  <p className="text-sm font-medium">{item.date}</p>
                  <p className="text-xs text-ink-600">{item.type} - {item.weight} kg</p>
                </div>
                <span className="text-sm font-medium text-shamrock">+{item.points} pts</span>
              </div>
            ))}
          </div>
          <Link to="/history" className="text-sm text-shamrock hover:underline mt-4 inline-block">Ver historial completo</Link>
        </div>
      </div>

      {/* Acciones rápidas */}
      <div className="mt-8">
        <h2 className="text-xl font-medium text-ink-900 mb-4">Acciones rápidas</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Link to="/schedule" className="card p-4 hover:shadow-soft transition-shadow">
            <div className="text-center">
              <div className="w-12 h-12 bg-celadon rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-xl">📅</span>
              </div>
              <p className="text-sm font-medium">Programar recolección</p>
            </div>
          </Link>
          <Link to="/history" className="card p-4 hover:shadow-soft transition-shadow">
            <div className="text-center">
              <div className="w-12 h-12 bg-aquamarine rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-xl">📊</span>
              </div>
              <p className="text-sm font-medium">Ver historial</p>
            </div>
          </Link>
          <Link to="/reports" className="card p-4 hover:shadow-soft transition-shadow">
            <div className="text-center">
              <div className="w-12 h-12 bg-emerald rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-xl">📈</span>
              </div>
              <p className="text-sm font-medium">Reportes</p>
            </div>
          </Link>
          <Link to="/redemptions" className="card p-4 hover:shadow-soft transition-shadow">
            <div className="text-center">
              <div className="w-12 h-12 bg-shamrock rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-xl">🎁</span>
              </div>
              <p className="text-sm font-medium">Canjear puntos</p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}