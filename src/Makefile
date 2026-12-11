.PHONY: install deploy
install:
	npm ci
	$(MAKE) -C shared build
	$(MAKE) -C web install-e2e

deploy:
	@if [ -z "$(FIREBASE_TOKEN)" ]; then \
		echo "Error: FIREBASE_TOKEN is not set."; \
		exit 1; \
	fi
	npx firebase --config ../firebase.json deploy --only hosting,functions,firestore
