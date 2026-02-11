FROM mysql:5.7

COPY ./init.sql /docker-entrypoint-initdb.d/

RUN mkdir -p /docker-entrypoint-initdb.d
