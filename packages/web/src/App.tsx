import { Route, Routes, Link } from "react-router-dom";
import { Home } from "./pages/Home";
import { LogIn } from "./pages/LogIn";
import { SignUp } from "./pages/SignUp";
import { Dashboard } from "./pages/Dashboard";
import { Schedule } from "./pages/Schedule";
import { History } from "./pages/History";
import { Reports } from "./pages/Reports";
import { Redemptions } from "./pages/Redemptions";
import { AppBar } from "./components/AppBar";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <AppBar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ingreso" element={<LogIn />} />
          <Route path="/registro" element={<SignUp />} />
          <Route path="/panel" element={<Dashboard />} />
          <Route path="/programar" element={<Schedule />} />
          <Route path="/historial" element={<History />} />
          <Route path="/reportes" element={<Reports />} />
          <Route path="/canjes" element={<Redemptions />} />
          <Route
            path="*"
            element={
              <div className="container py-20 text-center">
                <h1 className="text-3xl font-semibold mb-4">Página no encontrada</h1>
                <p className="muted mb-6">La ruta solicitada no existe.</p>
                <Link to="/" className="btn-primary">Volver al inicio</Link>
              </div>
            }
          />
        </Routes>
      </main>
      <footer className="border-t border-ink-100 py-10 text-center text-sm text-ink-700">
        ♻️ Eco Ruta Verde · Hecho con enfoque minimalista y accesible · es-CO
      </footer>
    </div>
  );
}