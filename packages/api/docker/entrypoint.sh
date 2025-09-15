#!/usr/bin/env sh
set -e

cd /var/www/api

echo "[entrypoint] Iniciando contenedor API (Laravel + PHP-FPM)"

# Instalar Composer si no existe
if ! command -v composer >/dev/null 2>&1; then
  echo "[entrypoint] Composer no encontrado. Instalando..."
  EXPECTED_CHECKSUM="$(wget -q -O - https://composer.github.io/installer.sig)"
  php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
  ACTUAL_CHECKSUM="$(php -r "echo hash_file('sha384', 'composer-setup.php');")"
  if [ "$EXPECTED_CHECKSUM" != "$ACTUAL_CHECKSUM" ]; then
    echo '[entrypoint] ERROR: checksum de Composer inválido' >&2
    rm composer-setup.php
    exit 1
  fi
  php composer-setup.php --quiet --install-dir=/usr/local/bin --filename=composer
  rm composer-setup.php
fi

# Bootstrap del proyecto si no existe artisan (volumen vacío)
if [ ! -f "./artisan" ]; then
  echo "[entrypoint] Proyecto Laravel no detectado. Creando con Composer..."
  composer create-project laravel/laravel . --prefer-dist

  echo "[entrypoint] Instalando dependencias de API"
  composer require laravel/sanctum
  composer require predis/predis:^2.0
  composer require ext-redis:* --ignore-platform-req=ext-redis || true
  composer require open-telemetry/opentelemetry auto
  composer require fruitcake/laravel-cors

  # JWT para móvil (usaremos php-open-source-saver/jwt-auth)
  composer require php-open-source-saver/jwt-auth

  # Publicar assets/config de Sanctum y JWT
  php artisan vendor:publish --provider="Laravel\\Sanctum\\SanctumServiceProvider" --force
  php artisan vendor:publish --provider="PHPOpenSourceSaver\\JWTAuth\\Providers\\LaravelServiceProvider" --force || true

  # Copiar .env si no existe
  if [ ! -f ".env" ] && [ -f ".env.example" ]; then
    cp .env.example .env
  fi

  # Asegurar key de aplicación
  php artisan key:generate

  # Enlace de storage
  php artisan storage:link || true

  echo "[entrypoint] Bootstrap Laravel completado."
fi

# Ajustar permisos mínimos para storage y cache
mkdir -p storage bootstrap/cache
chmod -R 775 storage bootstrap/cache || true

# Inyectar variables de entorno en .env si existe
if [ -f ".env" ]; then
  echo "[entrypoint] Sincronizando variables base en .env"
  php -r '
  $env = file_exists(".env") ? file(".env") : [];
  $kv = [];
  foreach ($env as $line) {
    if (preg_match("/^([A-Z0-9_]+)=(.*)$/", trim($line), $m)) { $kv[$m[1]] = $m[2]; }
  }
  $set = function($k,$v) use (&$kv){ if(getenv($k) !== false){ $kv[$k] = getenv($k); } };
  foreach (["APP_ENV","APP_DEBUG","APP_URL","DB_CONNECTION","DB_HOST","DB_PORT","DB_DATABASE","DB_USERNAME","DB_PASSWORD","REDIS_HOST","REDIS_PORT","MAIL_HOST","QUEUE_CONNECTION","JWT_SECRET"] as $k) { $set($k, getenv($k)); }
  $out = "";
  foreach ($kv as $k => $v) { $out .= $k . "=" . $v . PHP_EOL; }
  file_put_contents(".env", $out);
  '
fi

# Migraciones/seeders opcionales en dev
if [ "${RUN_MIGRATIONS:-1}" = "1" ]; then
  echo "[entrypoint] Ejecutando migraciones..."
  php artisan migrate --force || true
  if [ "${RUN_SEEDERS:-1}" = "1" ]; then
    echo "[entrypoint] Ejecutando seeders..."
    php artisan db:seed --force || true
  fi
fi

# Opcional: cache de config/routes en prod
if [ "${APP_ENV:-local}" != "local" ]; then
  echo "[entrypoint] Optimizando cache de configuración y rutas..."
  php artisan config:cache || true
  php artisan route:cache || true
  php artisan view:cache || true
fi

echo "[entrypoint] Iniciando PHP-FPM..."
exec php-fpm -F