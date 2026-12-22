# Local development image. Production gets its own image in the deployment task.
FROM php:8.4-cli-alpine

RUN apk add --no-cache libpq icu-libs libzip \
    && apk add --no-cache --virtual .build libpq-dev icu-dev libzip-dev $PHPIZE_DEPS \
    && docker-php-ext-install -j"$(nproc)" pdo_pgsql pcntl intl zip bcmath \
    && apk del .build

COPY --from=composer:2 /usr/bin/composer /usr/local/bin/composer

WORKDIR /var/www/api
EXPOSE 8000
CMD ["php", "artisan", "serve", "--host=0.0.0.0", "--port=8000"]
