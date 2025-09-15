import { useState } from "react";
import { Link } from "react-router-dom";

export function Redemptions() {
  const [selectedPartner, setSelectedPartner] = useState("");
  const [pointsToRedeem, setPointsToRedeem] = useState("");

  // Mock data - replace with API calls later
  const currentPoints = 150;
  const partners = [
    {
      id: "supermercado-verde",
      name: "Supermercado Verde",
      discount: "10% descuento",
      pointsRequired: 50,
      description: "Descuento en productos orgánicos y ecológicos"
    },
    {
      id: "cafe-sostenible",
      name: "Café Sostenible",
      discount: "Café gratis",
      pointsRequired: 30,
      description: "Un café de especialidad por cada 30 puntos"
    },
    {
      id: "tienda-eco",
      name: "Tienda Eco",
      discount: "15% descuento",
      pointsRequired: 75,
      description: "Descuento en productos reutilizables y sostenibles"
    },
    {
      id: "transporte-verde",
      name: "Transporte Verde",
      discount: "Pase mensual gratis",
      pointsRequired: 100,
      description: "Un mes de transporte público sostenible"
    }
  ];

  const redemptionHistory = [
    {
      id: 1,
      date: "2025-09-01",
      partner: "Café Sostenible",
      reward: "Café gratis",
      pointsUsed: 30
    },
    {
      id: 2,
      date: "2025-08-15",
      partner: "Supermercado Verde",
      reward: "10% descuento",
      pointsUsed: 50
    }
  ];

  const selectedPartnerData = partners.find(p => p.id === selectedPartner);

  async function onRedeem() {
    if (!selectedPartnerData || !pointsToRedeem) return;

    const points = parseInt(pointsToRedeem);
    if (points > currentPoints || points < selectedPartnerData.pointsRequired) {
      alert("Puntos insuficientes o cantidad inválida");
      return;
    }

    // TODO: API call to redeem points
    alert(`Canje realizado: ${selectedPartnerData.discount} en ${selectedPartnerData.name} (${points} puntos)`);
  }

  return (
    <section className="container py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-ink-900">Canjear puntos</h1>
        <p className="text-ink-600 mt-2">Convierte tus puntos en descuentos y beneficios con nuestros aliados.</p>
      </div>

      {/* Current Points */}
      <div className="card p-6 mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-ink-900">Tus puntos disponibles</h2>
            <p className="text-ink-600 mt-1">Puntos acumulados por tus recolecciones</p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold text-shamrock">{currentPoints}</div>
            <p className="text-sm text-ink-600">puntos</p>
          </div>
        </div>
      </div>

      {/* Redemption Form */}
      <div className="card p-6 mb-8">
        <h2 className="text-xl font-semibold text-ink-900 mb-6">Seleccionar canje</h2>

        <div className="space-y-6">
          <div>
            <label htmlFor="partner" className="block text-sm font-medium text-ink-900 mb-2">
              Comercio aliado
            </label>
            <select
              id="partner"
              value={selectedPartner}
              onChange={(e) => setSelectedPartner(e.target.value)}
              className="w-full rounded-lg border border-ink-100 px-3 py-2 outline-none focus:ring-2 focus:ring-shamrock"
            >
              <option value="">Seleccionar comercio</option>
              {partners.map((partner) => (
                <option key={partner.id} value={partner.id}>
                  {partner.name} - {partner.discount} ({partner.pointsRequired} pts)
                </option>
              ))}
            </select>
          </div>

          {selectedPartnerData && (
            <div className="p-4 bg-celadon/10 rounded-lg">
              <h3 className="font-medium text-ink-900 mb-2">{selectedPartnerData.name}</h3>
              <p className="text-sm text-ink-600 mb-2">{selectedPartnerData.description}</p>
              <p className="text-sm font-medium text-shamrock">
                Beneficio: {selectedPartnerData.discount} (requiere {selectedPartnerData.pointsRequired} puntos)
              </p>
            </div>
          )}

          <div>
            <label htmlFor="points" className="block text-sm font-medium text-ink-900 mb-2">
              Puntos a canjear
            </label>
            <input
              id="points"
              type="number"
              min={selectedPartnerData?.pointsRequired || 0}
              max={currentPoints}
              value={pointsToRedeem}
              onChange={(e) => setPointsToRedeem(e.target.value)}
              placeholder="Cantidad de puntos"
              className="w-full rounded-lg border border-ink-100 px-3 py-2 outline-none focus:ring-2 focus:ring-shamrock"
            />
            {selectedPartnerData && (
              <p className="text-xs text-ink-600 mt-1">
                Mínimo: {selectedPartnerData.pointsRequired} puntos
              </p>
            )}
          </div>

          <button
            onClick={onRedeem}
            disabled={!selectedPartner || !pointsToRedeem || parseInt(pointsToRedeem) > currentPoints}
            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Canjear puntos
          </button>
        </div>
      </div>

      {/* Available Partners */}
      <div className="card mb-8">
        <div className="p-6 border-b border-ink-100">
          <h2 className="text-xl font-semibold text-ink-900">Comercios aliados disponibles</h2>
        </div>
        <div className="p-6">
          <div className="grid gap-4 md:grid-cols-2">
            {partners.map((partner) => (
              <div key={partner.id} className="p-4 border border-ink-100 rounded-lg hover:border-shamrock transition-colors">
                <h3 className="font-medium text-ink-900 mb-2">{partner.name}</h3>
                <p className="text-sm text-ink-600 mb-2">{partner.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-shamrock">{partner.discount}</span>
                  <span className="text-sm text-ink-600">{partner.pointsRequired} pts</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Redemption History */}
      <div className="card">
        <div className="p-6 border-b border-ink-100">
          <h2 className="text-xl font-semibold text-ink-900">Historial de canjes</h2>
        </div>

        <div className="divide-y divide-ink-100">
          {redemptionHistory.map((redemption) => (
            <div key={redemption.id} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-ink-900">{redemption.partner}</h3>
                  <p className="text-sm text-ink-600">{redemption.reward}</p>
                  <p className="text-xs text-ink-500">{redemption.date}</p>
                </div>
                <div className="text-right">
                  <div className="text-lg font-semibold text-emerald">-{redemption.pointsUsed}</div>
                  <p className="text-sm text-ink-600">puntos</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {redemptionHistory.length === 0 && (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-ink-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🎁</span>
            </div>
            <h3 className="text-lg font-medium text-ink-900 mb-2">Aún no has canjeado puntos</h3>
            <p className="text-ink-600">Realiza tu primera recolección para acumular puntos y canjear beneficios.</p>
          </div>
        )}
      </div>

      <div className="mt-8 text-center">
        <Link to="/panel" className="btn-secondary">Volver al panel</Link>
      </div>
    </section>
  );
}