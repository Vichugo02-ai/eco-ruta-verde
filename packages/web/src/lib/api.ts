import axios from "axios";

const baseURL =
  import.meta.env.VITE_API_BASE_URL?.toString() ||
  (typeof window !== "undefined" ? `${window.location.origin}` : "http://localhost:8081");

export const api = axios.create({
  baseURL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json"
  },
  timeout: 12000
});

// Correlation ID simple para trazabilidad
api.interceptors.request.use((config) => {
  const cid = crypto.randomUUID();
  config.headers.set("x-correlation-id", cid);
  return config;
});

// Manejo básico de errores
api.interceptors.response.use(
  (r) => r,
  (error) => {
    // Centralizar mensajes (se puede integrar con un Toast)
    if (error.response) {
      console.error("[API]", error.response.status, error.response.data);
    } else {
      console.error("[API] Network/Timeout error", error.message);
    }
    return Promise.reject(error);
  }
);

// Endpoints mínimos (se irán ampliando con el contrato REST)
export const AuthApi = {
  login: (payload: { email: string; password: string }) => api.post("/auth/login", payload),
  register: (payload: { name: string; email: string; phone: string; password: string }) =>
    api.post("/auth/register", payload),
  me: () => api.get("/auth/me")
};

export const CatalogApi = {
  residueTypes: () => api.get("/residue-types"),
  localities: () => api.get("/localities")
};

export const RequestsApi = {
  create: (payload: Record<string, unknown>) => api.post("/requests", payload),
  list: (params?: Record<string, unknown>) => api.get("/requests", { params }),
  update: (id: number | string, payload: Record<string, unknown>) => api.patch(`/requests/${id}`, payload)
};

export const RoutesApi = {
  list: (params?: { date?: string; locality?: string }) => api.get("/routes", { params }),
  stops: (routeId: number | string) => api.get(`/routes/${routeId}/stops`)
};

export const CollectionsApi = {
  create: (payload: { request_id: number; weight_kg: number }) => api.post("/collections", payload)
};

export const PointsApi = {
  me: () => api.get("/me/points"),
  redeem: (payload: { partner_id: number; points_used: number }) => api.post("/redemptions", payload)
};

export const ReportsApi = {
  user: (params: { from?: string; to?: string }) => api.get("/reports/user", { params }),
  users: (params: { locality?: string; from?: string; to?: string }) => api.get("/reports/users", { params }),
  company: (params: { companyId?: string; from?: string; to?: string; type?: string }) =>
    api.get("/reports/company", { params })
};