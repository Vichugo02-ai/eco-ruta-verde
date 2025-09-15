import { useState } from "react";
import { Link } from "react-router-dom";

export function Schedule() {
  const [residueType, setResidueType] = useState("");
  const [frequency, setFrequency] = useState("weekly");
  const [dayOfWeek, setDayOfWeek] = useState("monday");
  const [time, setTime] = useState("08:00");
  const [notes, setNotes] = useState("");

  const residueTypes = [
    { id: "organic", label: "Orgánico (FO, FV, poda)" },
    { id: "inorganic", label: "Inorgánico reciclable" },
    { id: "hazardous", label: "Peligroso" }
  ];

  const daysOfWeek = [
    { value: "monday", label: "Lunes" },
    { value: "tuesday", label: "Martes" },
    { value: "wednesday", label: "Miércoles" },
    { value: "thursday", label: "Jueves" },
    { value: "friday", label: "Viernes" },
    { value: "saturday", label: "Sábado" },
    { value: "sunday", label: "Domingo" }
  ];

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: API call to schedule collection
    alert("Recolección programada (stub). Próximamente integración con API.");
  }

  return (
    <section className="container py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-ink-900">Programar recolección</h1>
        <p className="text-ink-600 mt-2">Agenda tu próxima recolección selectiva de residuos.</p>
      </div>

      <div className="max-w-2xl">
        <form className="space-y-6" onSubmit={onSubmit}>
          <div>
            <label htmlFor="residueType" className="block text-sm font-medium text-ink-900 mb-2">
              Tipo de residuo
            </label>
            <select
              id="residueType"
              value={residueType}
              onChange={(e) => setResidueType(e.target.value)}
              className="w-full rounded-lg border border-ink-100 px-3 py-2 outline-none focus:ring-2 focus:ring-shamrock"
              required
            >
              <option value="">Seleccionar tipo</option>
              {residueTypes.map((type) => (
                <option key={type.id} value={type.id}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="frequency" className="block text-sm font-medium text-ink-900 mb-2">
              Frecuencia
            </label>
            <select
              id="frequency"
              value={frequency}
              onChange={(e) => setFrequency(e.target.value)}
              className="w-full rounded-lg border border-ink-100 px-3 py-2 outline-none focus:ring-2 focus:ring-shamrock"
            >
              <option value="weekly">Semanal</option>
              <option value="biweekly">Cada 15 días</option>
              <option value="monthly">Mensual</option>
              <option value="on-demand">Bajo demanda</option>
            </select>
          </div>

          {frequency !== "on-demand" && (
            <div>
              <label htmlFor="dayOfWeek" className="block text-sm font-medium text-ink-900 mb-2">
                Día de la semana
              </label>
              <select
                id="dayOfWeek"
                value={dayOfWeek}
                onChange={(e) => setDayOfWeek(e.target.value)}
                className="w-full rounded-lg border border-ink-100 px-3 py-2 outline-none focus:ring-2 focus:ring-shamrock"
              >
                {daysOfWeek.map((day) => (
                  <option key={day.value} value={day.value}>
                    {day.label}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label htmlFor="time" className="block text-sm font-medium text-ink-900 mb-2">
              Hora preferida
            </label>
            <input
              id="time"
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full rounded-lg border border-ink-100 px-3 py-2 outline-none focus:ring-2 focus:ring-shamrock"
            />
          </div>

          <div>
            <label htmlFor="notes" className="block text-sm font-medium text-ink-900 mb-2">
              Notas adicionales (opcional)
            </label>
            <textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ej: Contenedor especial, cantidad aproximada..."
              className="w-full rounded-lg border border-ink-100 px-3 py-2 outline-none focus:ring-2 focus:ring-shamrock resize-none"
              rows={3}
            />
          </div>

          <div className="flex gap-4">
            <button type="submit" className="btn-primary">
              Programar recolección
            </button>
            <Link to="/panel" className="btn-secondary">
              Cancelar
            </Link>
          </div>
        </form>

        <div className="mt-8 p-4 bg-celadon/10 rounded-lg">
          <h3 className="text-sm font-medium text-ink-900 mb-2">Información importante</h3>
          <ul className="text-sm text-ink-600 space-y-1">
            <li>• Recibirás confirmación por WhatsApp con tu número de turno</li>
            <li>• Te recordaremos el día anterior y el mismo día de recolección</li>
            <li>• Los recolectores pesarán en sitio y registrarán los kg</li>
            <li>• Acumularás puntos por cada recolección válida</li>
          </ul>
        </div>
      </div>
    </section>
  );
}