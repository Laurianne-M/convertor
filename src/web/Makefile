.PHONY: build

SERVE_PORT ?= 5174
E2E_REPORT_HOST ?= 0.0.0.0
E2E_REPORT_PORT ?= 9323	

BUILD_MODE ?= prod
ENV_FILE = ./.env.$(BUILD_MODE)

generate-env:
	@if [ "$(BUILD_MODE)" = "prod" ] && [ ! -f "$(ENV_FILE)" ]; then \
		printf 'VITE_API_URL="%s"\n' "$(VITE_API_URL)" > "$(ENV_FILE)"; \
		printf 'VITE_EXCHANGE_RATES_API_KEY="%s"\n' "$(VITE_EXCHANGE_RATES_API_KEY)" >> "$(ENV_FILE)"; \
	fi

validate-env: generate-env
	npx tsx --env-file=$(ENV_FILE) ../shared/scripts/validate-env.ts path=$(ENV_FILE) VITE_API_URL=url VITE_EXCHANGE_RATES_API_KEY=string
	
lint:
	npx eslint .

build: validate-env
	npx vite build --mode $(BUILD_MODE)

start: validate-env
	npx vite --port $(SERVE_PORT) --host --mode dev

serve: build
	npx serve build --listen $(SERVE_PORT)

serve-e2e: BUILD_MODE = test
serve-e2e: serve

test-unit: 
	$(MAKE) BUILD_MODE=test validate-env
	npx vitest

test-ui: 
	$(MAKE) BUILD_MODE=test validate-env
	npx vitest --ui

test-coverage:
	$(MAKE) BUILD_MODE=test validate-env
	npx vitest run --coverage

test-e2e:
	$(MAKE) BUILD_MODE=test validate-env
	npx playwright test

report-e2e:
	npx playwright show-report playwright-report --host $(E2E_REPORT_HOST) --port $(E2E_REPORT_PORT)

install-e2e:
	npx playwright install-deps webkit
	npx playwright install webkit

install-firebase:
	npm install -g firebase-tools

install:
	npm ci
	npm install -g firebase-tools
	@if [ "$$GITHUB_ACTIONS" != "true" ]; then \
		npx playwright install-deps; \
	else \
		echo "Running in GitHub Actions, skipping Playwright dependency installation."; \
	fi
	npx playwright install

deploy:
	@if [ -z "$(FIREBASE_TOKEN)" ]; then \
		echo "Error: FIREBASE_TOKEN is not set."; \
		exit 1; \
	fi
	FIREBASE_TOKEN=$(FIREBASE_TOKEN) npx firebase deploy --only hosting