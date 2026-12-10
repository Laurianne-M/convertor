#!/usr/bin/env bash
set -euo pipefail

readonly LOG_TAG="[generate-env]"

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
source "${SCRIPT_DIR}/logger.sh"

generate_prod_env_file() {
  local ENV_FILE="$1"

  log_info "Checking if ${ENV_FILE} already exists..."

  if [ ! -e "${ENV_FILE}" ]; then
    log_info "${ENV_FILE} doesn't exist or is empty, writing environment variable..."
    echo "VITE_API_URL=\"${VITE_API_URL}\"" >> "${ENV_FILE}"
    echo "VITE_EXCHANGE_RATES_API_KEY=\"${VITE_EXCHANGE_RATES_API_KEY}\"" >> "${ENV_FILE}"
    log_info "Successfully generated environment file at: ${ENV_FILE}"
    return 0
  else
    log_error "${ENV_FILE} already exists; aborting."
    return 1
  fi
}

main() {
  local BUILD_MODE="${1:?[generate-env] Missing BUILD_MODE argument (\$1)}"
  local ENV_FILE="./.env.${BUILD_MODE}"
  local exit_code=0

  log_info "Checking build mode : ${BUILD_MODE} (target file: ${ENV_FILE})"

  if [ "${BUILD_MODE}" = "prod" ]; then
    log_info "prod mode detected"
    generate_prod_env_file "${ENV_FILE}" || exit_code=$?
  else
    log_info "Not in prod mode: ${BUILD_MODE}; skipping ${ENV_FILE} generation"
  fi

  exit "${exit_code}"
}

main "$@"

