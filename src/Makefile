.PHONY: install
install:
	npm ci
	npm run build --workspace=@convertor/shared
	$(MAKE) -C web/ install-tools
