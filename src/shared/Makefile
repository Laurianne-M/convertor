.PHONY: build test-unit install

install:
	$(MAKE) -C .. install

build:
	npm run build

test-unit: build
	npx vitest

evaluate-workflow-status:
	./scripts/evaluate-workflow-status.sh $(ARGS)