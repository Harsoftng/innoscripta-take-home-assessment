SHELL := /bin/bash

-include .env

# Docker operations.

configure-env:
	rm -rf .env;\
	cp .env.example .env;\

setup:
	make start;\
	make setup-db;\

start:
	docker compose up -d ;\

stop:
	docker compose down ;\

restart:
	make stop;\
	make start;

list:
	docker compose ps ;\

setup-db:
	docker compose exec backend php artisan migrate;\
	docker compose exec backend php artisan key:generate;\
	docker compose exec backend php artisan articles:scrape;\

scrape:
	docker compose exec backend php artisan articles:scrape;\

docker-update: stop
	docker compose pull ;\
	docker volume prune -f || true ;\
	docker compose up -d --build ;\

docker-clean:
	docker ps -qa --no-trunc --filter "status=exited" | xargs docker rm || true ;\
	docker images -f "dangling=true" -q | xargs docker rmi || true ;\
	docker volume prune -f || true ;\

ssh-backend:
	docker compose exec app_backend sh