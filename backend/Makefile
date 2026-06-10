DB_URL ?= postgres://talindaga@localhost:5432/task_management?sslmode=disable

.PHONY: run build migrate-up migrate-down

run:
	go run ./cmd/api

build:
	go build -o bin/api ./cmd/api

migrate-up:
	psql "$(DB_URL)" -f migrations/000001_create_users_table.up.sql
	psql "$(DB_URL)" -f migrations/000002_create_tasks_table.up.sql

migrate-down:
	psql "$(DB_URL)" -f migrations/000002_create_tasks_table.down.sql
	psql "$(DB_URL)" -f migrations/000001_create_users_table.down.sql
