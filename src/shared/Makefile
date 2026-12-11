.PHONY: build test-unit

install:
	cd .. && npm ci --workspace=@convertor/shared

build:
	npm run build

test-unit: build
	npx vitest

evaluate-workflow-status:
	./scripts/evaluate-workflow-status.sh $(ARGS)