import { Link } from "react-router-dom";

export function History() {
  // Mock data - replace with API calls later
  const collections = [
    {
      id: 1,
      date: "2025-09-10",
      time: "08:30",
      type: "Orgánico",
      weight: 5.2,
      points: 10,
      status: "completed",
      turn: 5,
      collector: "EcoTeam Bogotá"
    },
    {
      id: 2,
      date: "2025-09-05",
      time: "09:15",
      type: "Reciclable",
      weight: 3.1,
      points: 6,
      status: "completed",
      turn: 12,
      collector: "GreenCycle Ltda"
    },
    {
      id: 3,
      date: "2025-08-28",
      time: "08:45",
      type: "Orgánico",
      weight: 4.8,
      points: 9,
      status: "completed",
      turn: 3,
      collector: "EcoTeam Bogotá"
    },
    {
      id: 4,
      date: "2025-08-21",
      time: "10:00",
      type: "Peligroso",
      weight: 1.5,
      points: 3,
      status: "completed",
      turn: 8,
      collector: "HazardSafe S.A."
    }
  ];

  const totalCollections = collections.length;
  const totalWeight = collections.reduce((sum, c) => sum + c.weight, 0);
  const totalPoints = collections.reduce((sum, c) => sum + c.points, 0);

  return (
    <section className="container py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-ink-900">Historial de recolecciones</h1>
        <p className="text-ink-600 mt-2">Revisa todas tus recolecciones realizadas y puntos acumulados.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3 mb-8">
        <div className="card p-6">
          <div className="text-2xl font-bold text-shamrock mb-1">{totalCollections}</div>
          <p className="text-sm text-ink-600">Recolecciones totales</p>
        </div>
        <div className="card p-6">
          <div className="text-2xl font-bold text-emerald mb-1">{totalWeight.toFixed(1)} kg</div>
          <p className="text-sm text-ink-600">Peso total reciclado</p>
        </div>
        <div className="card p-6">
          <div className="text-2xl font-bold text-aquamarine mb-1">{totalPoints}</div>
          <p className="text-sm text-ink-600">Puntos acumulados</p>
        </div>
      </div>

      {/* Collections List */}
      <div className="card">
        <div className="p-6 border-b border-ink-100">
          <h2 className="text-xl font-semibold text-ink-900">Recolecciones realizadas</h2>
        </div>

        <div className="divide-y divide-ink-100">
          {collections.map((collection) => (
            <div key={collection.id} className="p-6 hover:bg-ink-50/50 transition-colors">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-shamrock/10 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-shamrock">#{collection.turn}</span>
                    </div>
                    <div>
                      <h3 className="font-medium text-ink-900">{collection.type}</h3>
                      <p className="text-sm text-ink-600">{collection.date} · {collection.time}</p>
                    </div>
                  </div>
                  <p className="text-sm text-ink-600">Recolector: {collection.collector}</p>
                </div>

                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <div className="text-lg font-semibold text-ink-900">{collection.weight} kg</div>
                    <div className="text-sm text-ink-600">Peso</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold text-shamrock">+{collection.points}</div>
                    <div className="text-sm text-ink-600">Puntos</div>
                  </div>
                  <div className="px-3 py-1 bg-emerald/10 text-emerald text-sm font-medium rounded-full">
                    Completada
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {collections.length === 0 && (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-ink-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📋</span>
            </div>
            <h3 className="text-lg font-medium text-ink-900 mb-2">No hay recolecciones aún</h3>
            <p className="text-ink-600 mb-6">Programa tu primera recolección para comenzar a acumular puntos.</p>
            <Link to="/schedule" className="btn-primary">Programar recolección</Link>
          </div>
        )}
      </div>

      <div className="mt-8 text-center">
        <Link to="/panel" className="btn-secondary">Volver al panel</Link>
      </div>
    </section>
  );
}