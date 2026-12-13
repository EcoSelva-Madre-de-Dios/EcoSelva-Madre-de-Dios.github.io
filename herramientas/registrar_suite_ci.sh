registrar_suite() {
  local suite=$1 resultado=0
  shift
  "$@" 2>&1 | tee "$ECOSELVA_DIAGNOSTICO/$suite.log" || resultado=$?
  printf '%s\t%s\n' "$suite" "$resultado" >> "$ECOSELVA_DIAGNOSTICO/resultados-suites.tsv"
  return "$resultado"
}
