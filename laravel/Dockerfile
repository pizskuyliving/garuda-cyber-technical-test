FROM php:8.4-cli-alpine

# Ekstensi PHP untuk PostgreSQL
RUN apk add --no-cache postgresql-dev unzip \
    && docker-php-ext-install pdo_pgsql

# Composer (pengelola paket PHP)
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /app

# Install dependency dulu (memanfaatkan cache layer Docker)
COPY composer.json composer.lock ./
RUN composer install --no-dev --no-scripts --no-autoloader --prefer-dist --no-interaction

COPY . .
RUN composer dump-autoload --optimize --no-dev \
    && chmod +x docker-entrypoint.sh

EXPOSE 8000
ENTRYPOINT ["./docker-entrypoint.sh"]
