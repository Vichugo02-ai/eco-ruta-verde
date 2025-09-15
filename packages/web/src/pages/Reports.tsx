import { useState } from "react";
import { Link } from "react-router-dom";

export function Reports() {
  const [dateFrom, setDateFrom] = useState("2025-08-01");
  const [dateTo, setDateTo] = useState("2025-09-30");

  // Mock data - replace with API calls later
  const reportData = {
    totalCollections: 12,
    totalWeight: 45.6,
    totalPoints: 89,
    byType: [
      { type: "Orgánico", collections: 6, weight: 28.0, points: 54 },
      { type: "Reciclable", collections: 4, weight: 12.1, points: 24 },
      { type: "Peligroso", collections: 2, weight: 5.5, points: 11 }
    ],
    monthlyTrend: [
      { month: "Agosto", collections: 8, weight: 32.2, points: 62 },
      { month: "Septiembre", collections: 4, weight: 13.4, points: 27 }
    ]
  };

  return (
    <section className="container py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-ink-900">Reportes</h1>
        <p className="text-ink-600 mt-2">Analiza tu impacto ambiental y acumulación de puntos.</p>
      </div>

      {/* Filters */}
      <div className="card p-6 mb-8">
        <h2 className="text-lg font-medium text-ink-900 mb-4">Filtros de período</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="dateFrom" className="block text-sm font-medium text-ink-900 mb-2">
              Desde
            </label>
            <input
              id="dateFrom"
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="w-full rounded-lg border border-ink-100 px-3 py-2 outline-none focus:ring-2 focus:ring-shamrock"
            />
          </div>
          <div>
            <label htmlFor="dateTo" className="block text-sm font-medium text-ink-900 mb-2">
              Hasta
            </label>
            <input
              id="dateTo"
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="w-full rounded-lg border border-ink-100 px-3 py-2 outline-none focus:ring-2 focus:ring-shamrock"
            />
          </div>
        </div>
        <div className="mt-4">
          <button className="btn-primary">Actualizar reporte</button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3 mb-8">
        <div className="card p-6">
          <div className="text-3xl font-bold text-shamrock mb-1">{reportData.totalCollections}</div>
          <p className="text-sm text-ink-600">Recolecciones en período</p>
        </div>
        <div className="card p-6">
          <div className="text-3xl font-bold text-emerald mb-1">{reportData.totalWeight.toFixed(1)} kg</div>
          <p className="text-sm text-ink-600">Peso total reciclado</p>
        </div>
        <div className="card p-6">
          <div className="text-3xl font-bold text-aquamarine mb-1">{reportData.totalPoints}</div>
          <p className="text-sm text-ink-600">Puntos acumulados</p>
        </div>
      </div>

      {/* By Type */}
      <div className="card mb-8">
        <div className="p-6 border-b border-ink-100">
          <h2 className="text-xl font-semibold text-ink-900">Por tipo de residuo</h2>
        </div>
        <div className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-ink-100">
                  <th className="text-left py-3 px-4 font-medium text-ink-900">Tipo</th>
                  <th className="text-right py-3 px-4 font-medium text-ink-900">Recolecciones</th>
                  <th className="text-right py-3 px-4 font-medium text-ink-900">Peso (kg)</th>
                  <th className="text-right py-3 px-4 font-medium text-ink-900">Puntos</th>
                </tr>
              </thead>
              <tbody>
                {reportData.byType.map((item, index) => (
                  <tr key={index} className="border-b border-ink-50">
                    <td className="py-3 px-4 font-medium">{item.type}</td>
                    <td className="py-3 px-4 text-right">{item.collections}</td>
                    <td className="py-3 px-4 text-right">{item.weight.toFixed(1)}</td>
                    <td className="py-3 px-4 text-right text-shamrock font-medium">{item.points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Monthly Trend */}
      <div className="card mb-8">
        <div className="p-6 border-b border-ink-100">
          <h2 className="text-xl font-semibold text-ink-900">Tendencia mensual</h2>
        </div>
        <div className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-ink-100">
                  <th className="text-left py-3 px-4 font-medium text-ink-900">Mes</th>
                  <th className="text-right py-3 px-4 font-medium text-ink-900">Recolecciones</th>
                  <th className="text-right py-3 px-4 font-medium text-ink-900">Peso (kg)</th>
                  <th className="text-right py-3 px-4 font-medium text-ink-900">Puntos</th>
                </tr>
              </thead>
              <tbody>
                {reportData.monthlyTrend.map((item, index) => (
                  <tr key={index} className="border-b border-ink-50">
                    <td className="py-3 px-4 font-medium">{item.month}</td>
                    <td className="py-3 px-4 text-right">{item.collections}</td>
                    <td className="py-3 px-4 text-right">{item.weight.toFixed(1)}</td>
                    <td className="py-3 px-4 text-right text-shamrock font-medium">{item.points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Impact Summary */}
      <div className="card p-6 mb-8">
        <h2 className="text-xl font-semibold text-ink-900 mb-4">Tu impacto ambiental</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="p-4 bg-celadon/10 rounded-lg">
            <div className="text-2xl font-bold text-shamrock mb-1">🌱</div>
            <h3 className="font-medium text-ink-900 mb-2">Contribución al compost</h3>
            <p className="text-sm text-ink-600">
              {reportData.byType.find(t => t.type === "Orgánico")?.weight.toFixed(1)} kg de residuos orgánicos
              convertidos en compost para enriquecer suelos.
            </p>
          </div>
          <div className="p-4 bg-aquamarine/10 rounded-lg">
            <div className="text-2xl font-bold text-emerald mb-1">♻️</div>
            <h3 className="font-medium text-ink-900 mb-2">Materiales reciclados</h3>
            <p className="text-sm text-ink-600">
              {reportData.byType.find(t => t.type === "Reciclable")?.weight.toFixed(1)} kg de materiales
              desviados de vertederos y reutilizados.
            </p>
          </div>
        </div>
      </div>

      <div className="text-center">
        <Link to="/panel" className="btn-secondary">Volver al panel</Link>
      </div>
    </section>
  );
}