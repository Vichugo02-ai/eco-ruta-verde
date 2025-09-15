# ♻️ Eco Ruta Verde — Monorepo

Minimalista, accesible y productivo. Este monorepo contiene:
- API (Laravel + PHP-FPM + PostgreSQL + Redis)
- Web (React + Vite + TypeScript + Tailwind)
- Móvil (React Native Expo + TypeScript)

Arquitectura lista para desarrollo local con Docker Compose, colas de notificaciones (stub WhatsApp), métricas básicas y CI.

Archivos raíz:
- [package.json](eco-ruta-verde/package.json)
- [pnpm-workspace.yaml](eco-ruta-verde/pnpm-workspace.yaml)
- [.editorconfig](eco-ruta-verde/.editorconfig)
- [.gitignore](eco-ruta-verde/.gitignore)
- [.env.example](eco-ruta-verde/.env.example)
- [SETUP.md](eco-ruta-verde/SETUP.md) (guía paso a paso)
- docker (se definirá en [docker-compose.yml](eco-ruta-verde/docker-compose.yml))

Estructura de carpetas:
- packages/
  - api/  (Laravel)
  - web/  (React + Vite)
  - mobile/ (Expo)
- docs/ (guías, diagramas, postman, screenshots)
- ops/ (prometheus, grafana, otel)
- tests/ (k6, smoke/perf)

Decisiones base (confirmadas):
- DB: PostgreSQL 15
- Workspaces: pnpm
- WhatsApp: proveedor stub con toggle por .env
- Despliegue: Docker local + guía VPS (NGINX + PHP‑FPM)
- Autenticación: Sanctum (SPA Web) + JWT (móvil)

Paleta (CSS HEX)
--celadon: #bee6ceff;
--aquamarine: #bcffdbff;
--aquamarine-2: #8dffcdff;
--emerald: #68d89bff;
--shamrock-green: #4f9d69ff;

Estilo
- Tipografías: Inter (web), SF/Roboto (nativo).
- Apple-like: jerarquía tipográfica clara, espacios generosos, micro-interacciones sutiles.
- Accesibilidad: WCAG 2.1 AA (contraste, focus visible, labels/aria).
- Localización: Español (es-CO), formatos regionales, kg.

Servicios (desarrollo)
- API: Laravel (PHP 8.2+), colas Redis, jobs idempotentes para notificaciones.
- DB: PostgreSQL 15.
- Redis: colas/cache.
- Mailhog: testing de correo.
- Nginx: proxy local, SPA, API.
- Observabilidad: Prometheus + Grafana + OTel (básico).

Paquetes y .env
- API: [packages/api/.env.example](eco-ruta-verde/packages/api/.env.example) (se creará)
- Web: [packages/web/.env.example](eco-ruta-verde/packages/web/.env.example) (se creará)
- Mobile: [packages/mobile/.env.example](eco-ruta-verde/packages/mobile/.env.example) (se creará)

Contratos y colecciones
- OpenAPI 3.0: [packages/api/openapi.yaml](eco-ruta-verde/packages/api/openapi.yaml) (se creará)
- Postman: [docs/postman/collection.json](eco-ruta-verde/docs/postman/collection.json) (se creará)

Cómo empezar (resumen)
1) Copiar [.env.example](eco-ruta-verde/.env.example) a .env y ajustar si hace falta.
2) docker compose up -d (ver detalles en [SETUP.md](eco-ruta-verde/SETUP.md))
3) pnpm install en la raíz, luego pnpm dev para levantar web/móvil (cuando estén generados).
4) Ejecutar migraciones y seeders del API cuando el paquete exista.

Metas de calidad (RNF)
- p95 <= 2–3 s en operaciones clave (ver tests k6 en tests/perf/k6).
- Cobertura ≥ 75% (Pest/PHPUnit, Vitest, Jest).
- Lint + SAST en CI (GitHub Actions).
- Logs JSON con correlation-id y métricas básicas.

Licencias y activos
- Sin marcas ni activos de Apple. Inspiración visual únicamente.
- No se comitean secretos; usar variables de entorno siempre.

Créditos
- ♻️ Eco Ruta Verde — Arquitectura full‑stack con énfasis en sostenibilidad, trazabilidad y experiencia clara.