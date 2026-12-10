log_info() {
  echo "${LOG_TAG:+$LOG_TAG }$*"
}

log_error() {
  echo "${LOG_TAG:+$LOG_TAG }Error: $*" >&2
}