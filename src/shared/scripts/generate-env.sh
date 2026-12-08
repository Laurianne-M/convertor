#!/usr/bin/env bash
set -euo pipefail

generate_env_file() {
  local ENV_FILE="$1"

  : "${VITE_API_URL:?[generate-env] VITE_API_URL is required but missing}"
  : "${VITE_EXCHANGE_RATES_API_KEY:?[generate-env] VITE_EXCHANGE_RATES_API_KEY is required but missing}"

  if [ ! -s "${ENV_FILE}" ]; then
    echo "[generate_env] ${ENV_FILE} doesn't exist or is empty, writing environment variable..."
    echo "VITE_API_URL=\"${VITE_API_URL}\"" >> "${ENV_FILE}"
    echo "VITE_EXCHANGE_RATES_API_KEY=\"${VITE_EXCHANGE_RATES_API_KEY}\"" >> "${ENV_FILE}"
    echo "[generate_env] Wrote ${ENV_FILE}"
  else
    echo "[generate_env] ${ENV_FILE} exists and is not empty. Keeping existing variables"
  fi
}

main() {
  local BUILD_MODE="${1:?[generate-env] Missing BUILD_MODE argument (\$1)}"
  local ENV_FILE="${2:?[generate-env] Missing ENV_FILE argument (\$2)}"

  echo "[generate-env] Checking build mode : ${BUILD_MODE} (target file: ${ENV_FILE})"

  if [ "${BUILD_MODE}" = "prod" ]; then
    echo "[generate_env] prod mode detected; checking if ${ENV_FILE} is empty or missing..."
    generate_env_file "${ENV_FILE}"
  else
    echo "[generate_env] Not in prod mode: ${BUILD_MODE}; skipping ${ENV_FILE} generation"
  fi
}

main "$@"

