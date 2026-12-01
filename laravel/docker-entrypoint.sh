#!/bin/sh
set -e

mkdir -p storage/logs storage/framework/cache/data storage/framework/sessions storage/framework/views bootstrap/cache

# Buat .env & APP_KEY saat container pertama kali jalan.
if [ ! -f .env ]; then
  cp .env.example .env
  php artisan key:generate --force
fi

# Salin nilai dari environment docker-compose ke dalam .env.
# Penting: "php artisan serve" menjalankan proses PHP baru yang membaca .env,
# jadi tanpa langkah ini web request tetap memakai DB_HOST=127.0.0.1.
for VAR in APP_ENV APP_DEBUG DB_CONNECTION DB_HOST DB_PORT DB_DATABASE DB_USERNAME DB_PASSWORD; do
  VALUE=$(printenv "$VAR" || true)
  if [ -n "$VALUE" ]; then
    if grep -qE "^#? ?$VAR=" .env; then
      sed -i -E "s|^#? ?$VAR=.*|$VAR=$VALUE|" .env
    else
      echo "$VAR=$VALUE" >> .env
    fi
  fi
done

php artisan config:clear
php artisan package:discover --ansi
php artisan migrate --force
php artisan db:seed --force   # data contoh (aman dijalankan berulang)

exec php artisan serve --host=0.0.0.0 --port=8000
