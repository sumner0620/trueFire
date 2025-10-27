SHELL := /bin/sh

.PHONY: dev build start test

dev:
	docker compose up --build

test:
	docker run --rm -v $(PWD):/app -w /app node:22-alpine sh -lc 'npm ci || true; npm test'

