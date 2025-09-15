# PHP-FPM para Laravel API (PostgreSQL + Redis)
FROM php:8.2-fpm-alpine

# Dependencias del sistema
RUN apk add --no-cache \
    bash git unzip curl \
    libpq-dev postgresql-dev \
    oniguruma-dev icu-dev libzip-dev \
    linux-headers autoconf g++ make

# Extensiones PHP necesarias
RUN docker-php-ext-configure intl \
  && docker-php-ext-install -j$(nproc) intl mbstring zip pdo pdo_pgsql

# Redis via PECL
RUN pecl install redis \
  && docker-php-ext-enable redis

# Opcional: opcache para prod (activado luego por env)
RUN docker-php-ext-install opcache

# Configuración PHP recomendada
COPY --chown=www-data:www-data docker/php.ini /usr/local/etc/php/conf.d/php.ini

# Directorio de la app
WORKDIR /var/www/api

# Entrypoint (bootstrap dinámico del proyecto Laravel)
COPY --chown=www-data:www-data docker/entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

# Exponer FPM
EXPOSE 9000

# Usuario por defecto
USER www-data

# Ejecutar FPM a través del entrypoint (que además migra/seed en dev)
CMD ["/entrypoint.sh"]