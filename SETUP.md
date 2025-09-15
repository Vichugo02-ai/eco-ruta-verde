# 🚀 Guía de Configuración — ♻️ Eco Ruta Verde ♻️

Esta guía te permite ejecutar todo el sistema **Eco Ruta Verde** en tu PC local.

## 📋 Requisitos Previos

### Sistema Operativo
- **Windows 10/11** con WSL2 (recomendado) o PowerShell
- **macOS** 12+ o **Linux** (Ubuntu 20.04+)

### Software Requerido
1. **Docker Desktop** 4.0+ ([descargar](https://www.docker.com/products/docker-desktop))
2. **Node.js** 18+ ([descargar](https://nodejs.org/))
3. **PNPM** 9+ (instalar globalmente):
   ```bash
   npm install -g pnpm@9.12.0
   ```
4. **Expo CLI** (opcional, para desarrollo móvil):
   ```bash
   npm install -g @expo/cli
   ```

### Verificar Instalaciones
```bash
# Docker
docker --version
docker compose version

# Node.js y PNPM
node --version
pnpm --version

# Expo (opcional)
expo --version
```

## 🏗️ Paso 1: Clonar y Configurar el Proyecto

```bash
# Navegar al directorio del proyecto
cd eco-ruta-verde

# Instalar dependencias del monorepo
pnpm install

# Copiar archivo de variables de entorno
cp .env.example .env
```

## 🐳 Paso 2: Ejecutar la Infraestructura con Docker

```bash
# Levantar todos los servicios (primera vez toma ~5-10 minutos)
make up

# O equivalentemente:
docker compose -f docker-compose.yml up -d --build
```

### Servicios que se inician:
- **PostgreSQL 15** (puerto 5432)
- **Redis** (puerto 6379)
- **API Laravel** (puerto 8081)
- **Web React** (puerto 5173)
- **Mailhog** (puerto 8025)
- **Prometheus** (puerto 9090)
- **Grafana** (puerto 3000)
- **OpenTelemetry Collector**

### Verificar que todo esté corriendo:
```bash
make ps
# O: docker compose ps
```

## 🗄️ Paso 3: Configurar la Base de Datos

```bash
# Ejecutar migraciones
make api-migrate

# Ejecutar seeders con datos demo
make api-seed

# O hacer ambas cosas:
make api-fresh
```

### Datos Demo Incluidos:
- **3 Roles**: Admin, Collector, User
- **Usuarios Demo**:
  - Admin: `admin@ecorutaverde.local` / `password`
  - Collector: `collector@ecorutaverde.local` / `password`
  - User: `user@ecorutaverde.local` / `password`
- **Localidades**: Bogotá, Medellín, Cali
- **Tipos de Residuo**: Orgánico, Reciclable, Peligroso
- **Empresas Recolectoras**: Con especialidades
- **Rutas y Turnos**: Programados

## 🌐 Paso 4: Acceder a las Aplicaciones

### URLs de Desarrollo

| Servicio | URL | Descripción |
|----------|-----|-------------|
| **Web App** | http://localhost:5173 | React + Vite (SPA) |
| **API** | http://localhost:8081 | Laravel REST API |
| **API Docs** | http://localhost:8081/docs | OpenAPI/Swagger |
| **Mailhog** | http://localhost:8025 | Emails de prueba |
| **Grafana** | http://localhost:3000 | Métricas (admin/admin) |
| **Prometheus** | http://localhost:9090 | Métricas técnicas |

### Credenciales de Prueba

#### Web App (Sanctum)
- **Email**: `user@ecorutaverde.local`
- **Password**: `password`

#### API (JWT - para móvil)
- **Email**: `user@ecorutaverde.local`
- **Password**: `password`

## 📱 Paso 5: Ejecutar la App Móvil (Opcional)

```bash
# En una terminal nueva
cd packages/mobile

# Instalar dependencias
pnpm install

# Iniciar Expo
pnpm start
```

### Ver la App Móvil:
1. Instala **Expo Go** en tu teléfono
2. Escanea el código QR que aparece en la terminal
3. O presiona `w` para web preview

## 🧪 Paso 6: Ejecutar Tests (Opcional)

```bash
# Tests del backend
make api-test

# Tests del frontend web
make web-test

# Tests del móvil
cd packages/mobile && pnpm test
```

## 📊 Paso 7: Ver Métricas y Logs

### Grafana Dashboard
1. Ve a http://localhost:3000
2. Usuario: `admin` / Password: `admin`
3. Explora el dashboard de métricas del sistema

### Logs en Tiempo Real
```bash
# Ver logs de todos los servicios
make logs

# Logs específicos
docker compose logs -f api
docker compose logs -f web
```

## 🛠️ Comandos Útiles de Desarrollo

```bash
# Detener todos los servicios
make down

# Limpiar volúmenes de datos (reinicia DB)
make clean

# Reiniciar servicios
make restart

# Shell dentro del contenedor API
make api-sh

# Shell dentro del contenedor Web
make web-sh

# Ver estado de servicios
make ps
```

## 🔧 Solución de Problemas

### Puerto ya en uso
```bash
# Cambiar puertos en docker-compose.yml o .env
# Ejemplo: cambiar 8081 por 8082
```

### Error de permisos Docker
```bash
# En Windows: Ejecutar Docker Desktop como administrador
# En Linux/Mac: Agregar usuario al grupo docker
sudo usermod -aG docker $USER
```

### Error de memoria Docker
```bash
# Aumentar memoria en Docker Desktop settings (4GB mínimo recomendado)
```

### API no responde
```bash
# Verificar logs del API
docker compose logs api

# Reiniciar API
docker compose restart api
```

### Web no carga
```bash
# Verificar que el contenedor web esté corriendo
docker compose ps web

# Ver logs
docker compose logs web
```

## 📁 Estructura del Proyecto

```
eco-ruta-verde/
├── packages/
│   ├── api/           # Laravel Backend
│   ├── web/           # React Frontend
│   └── mobile/        # Expo React Native
├── ops/               # Configuración Docker/Infra
├── docs/              # Documentación
├── tests/             # Tests de performance
├── docker-compose.yml # Orquestación de servicios
├── Makefile          # Comandos de desarrollo
└── .env              # Variables de entorno
```

## 🎯 Próximos Pasos

1. **Desarrollo**: Modifica código en `packages/` y los cambios se reflejan automáticamente
2. **Producción**: Consulta `docs/deploy-vps.md` para despliegue en servidor
3. **Testing**: Ejecuta `make test` para validar cambios
4. **Documentación**: Lee `docs/README.md` para guías detalladas

## 📞 Soporte

Si encuentras problemas:
1. Verifica los logs con `make logs`
2. Revisa que todos los servicios estén corriendo con `make ps`
3. Consulta la documentación en `docs/`

¡Listo! Ahora tienes **Eco Ruta Verde** corriendo completamente en tu PC. 🌱♻️