# ♻️ Eco Ruta Verde — Make targets (DX)
SHELL := /bin/bash

.PHONY: help bootstrap up down logs ps restart clean prune api-sh web-sh db-sh \
	api-migrate api-seed api-fresh api-test api-tinker queue-work \
	web-dev web-build mobile-start mobile-export k6-smoke lighthouse

help:
	@echo "Targets:"
	@echo "  bootstrap     - Instala dependencias pnpm"
	@echo "  up            - Levanta todo el stack (Docker Compose)"
	@echo "  down          - Detiene y elimina contenedores"
	@echo "  logs          - Sigue logs de todos los servicios"
	@echo "  ps            - Lista servicios"
	@echo "  restart       - Reinicia servicios"
	@echo "  clean         - down + volúmenes locales de datos"
	@echo "  prune         - Limpia recursos huérfanos de Docker"
	@echo "  api-sh        - Shell dentro del contenedor API"
	@echo "  web-sh        - Shell dentro del contenedor Web"
	@echo "  db-sh         - PSQL dentro del contenedor de DB"
	@echo "  api-migrate   - Ejecuta migraciones"
	@echo "  api-seed      - Ejecuta seeders"
	@echo "  api-fresh     - fresh + seed"
	@echo "  api-test      - Tests backend"
	@echo "  api-tinker    - Tinker (artisan)"
	@echo "  queue-work    - Inicia worker de colas (si no está corriendo)"
	@echo "  web-dev       - Dev server Vite"
	@echo "  web-build     - Build web"
	@echo "  mobile-start  - Inicia Expo"
	@echo "  mobile-export - Export estático de Expo"
	@echo "  k6-smoke      - Pruebas de desempeño (smoke)"
	@echo "  lighthouse    - Auditoría Lighthouse (CI/local)"

bootstrap:
	pnpm install

up:
	docker compose -f docker-compose.yml up -d --build

down:
	docker compose -f docker-compose.yml down

logs:
	docker compose -f docker-compose.yml logs -f --tail=200

ps:
	docker compose -f docker-compose.yml ps

restart:
	docker compose -f docker-compose.yml restart

clean: down
	-docker volume rm eco-ruta-verde_db-data || true
	-docker volume rm eco-ruta-verde_redis-data || true
	-docker volume rm eco-ruta-verde_grafana-data || true
	-docker volume rm eco-ruta-verde_prometheus-data || true

prune:
	docker system prune -f

api-sh:
	docker compose -f docker-compose.yml exec -u www-data api sh

web-sh:
	docker compose -f docker-compose.yml exec web sh

db-sh:
	docker compose -f docker-compose.yml exec db bash -lc "psql -U $${DB_USERNAME:-erv} -d $${DB_DATABASE:-erv}"

api-migrate:
	docker compose -f docker-compose.yml exec api php artisan migrate --force

api-seed:
	docker compose -f docker-compose.yml exec api php artisan db:seed --force

api-fresh:
	docker compose -f docker-compose.yml exec api php artisan migrate:fresh --seed --force

api-test:
	docker compose -f docker-compose.yml exec api php artisan test

api-tinker:
	docker compose -f docker-compose.yml exec api php artisan tinker

queue-work:
	docker compose -f docker-compose.yml exec api-queue sh -lc "php artisan queue:work --tries=3 --timeout=90"

web-dev:
	pnpm --filter ./packages/web dev

web-build:
	pnpm --filter ./packages/web build

mobile-start:
	pnpm --filter ./packages/mobile start

mobile-export:
	pnpm --filter ./packages/mobile export

k6-smoke:
	@echo "TODO: ejecutar k6 desde tests/perf/k6 una vez generados los scripts"

lighthouse:
	@echo "TODO: ejecutar Lighthouse CI cuando esté configurado .github/workflows/web-lighthouse.yml"