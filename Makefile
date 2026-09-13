PORT ?= 3000

.PHONY: run

run:
	@pids=$$(lsof -tiTCP:$(PORT) -sTCP:LISTEN); \
	if [ -n "$$pids" ]; then \
		echo "Stopping process(es) on port $(PORT): $$pids"; \
		kill $$pids 2>/dev/null || true; \
		sleep 1; \
	fi; \
	echo "Starting Next.js on port $(PORT)"; \
	npm run dev -- -p $(PORT)
