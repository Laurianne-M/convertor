#!/usr/bin/env bash
set -euo pipefail

main() {
  BUILD_MODE=${BUILD_MODE:-prod}
  ENV_FILE=${ENV_FILE:-./.env.${BUILD_MODE}}

  echo "[generate-env] Checking build mode : ${BUILD_MODE} (target file: ${ENV_FILE})"

  if [ "${BUILD_MODE}" = "prod" ]; then
    echo "[generate_env] prod mode detected; checking if ${ENV_FILE} is empty or missing..."
    if [ ! -s "${ENV_FILE}" ]; then
      echo "[generate_env] ${ENV_FILE} doesn't exist or is empty, writing environment variable..."
      echo "VITE_API_URL=\"${VITE_API_URL:-}\"" >> "${ENV_FILE}"
      echo "VITE_EXCHANGE_RATES_API_KEY=\"${VITE_EXCHANGE_RATES_API_KEY:-}\"" >> "${ENV_FILE}"
      echo "[generate_env] Wrote"
    else
      echo "[generate_env] ${ENV_FILE} exists and is not empty. Keeping existing variables"
    fi
  else
    echo "[generate_env] Not in prod mode: ${BUILD_MODE}; skipping ${ENV_FILE} generation"
  fi
}

main "@"

