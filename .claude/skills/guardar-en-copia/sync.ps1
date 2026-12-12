# Copia los cambios del proyecto OLIVA IA a su copia en "Proyecto 2027\PAGINAS WEB\OLIVA IA".
# Solo agrega o actualiza archivos: nunca borra nada en la copia (los borrados se hacen a mano, ver SKILL.md).
# Uso:  powershell -NoProfile -ExecutionPolicy Bypass -File .claude\skills\guardar-en-copia\sync.ps1

$src = 'C:\Users\LENOVO\tinto-web-recuperado'
$dst = 'C:\Users\LENOVO\Proyecto 2027\PAGINAS WEB\OLIVA IA'

if (-not (Test-Path $dst)) {
  Write-Output "NO EXISTE LA COPIA: $dst"
  exit 2
}

# /E subcarpetas · sin /MIR para no borrar nada · /XO no pisa archivos que sean más nuevos en la copia
# · fuera node_modules, .next y el caché de TypeScript
robocopy $src $dst /E /XO /XD "$src\node_modules" "$src\.next" /XF tsconfig.tsbuildinfo /R:1 /W:1 /NDL /NP /NJH | Out-String | Write-Output
$code = $LASTEXITCODE

# robocopy: 0 = nada que copiar, 1 = copió, 2-7 = avisos sin error, 8+ = error
if ($code -ge 8) {
  Write-Output "ERROR al copiar (robocopy $code)"
  exit 1
}
Write-Output "COPIA AL DIA (robocopy $code)"
exit 0
