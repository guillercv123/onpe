# ============================================================
#  ONPE Resultados — Configuración adicional en angular.json
# ============================================================
#
# En tu angular.json, dentro de "serve" > "options", agrega:
#
#   "proxyConfig": "proxy.conf.json"
#
# Quedará así:
#
# "serve": {
#   "builder": "@angular-devkit/build-angular:dev-server",
#   "options": {
#     "proxyConfig": "proxy.conf.json"   ← AGREGAR ESTO
#   },
#   ...
# }
#
# Luego arranca con:
#   ng serve
#
# El proxy redirige /api/* → https://resultadosegundavuelta.onpe.gob.pe/*
# evitando el bloqueo CORS del navegador.
#
# ============================================================
#  PARA PRODUCCIÓN (EC2)
# ============================================================
# El proxy solo funciona en desarrollo.
# En producción necesitas que nginx haga el proxy inverso:
#
#   location /api/ {
#       proxy_pass https://resultadosegundavuelta.onpe.gob.pe/;
#       proxy_set_header Host resultadosegundavuelta.onpe.gob.pe;
#       proxy_set_header Referer https://resultadosegundavuelta.onpe.gob.pe/main/resumen;
#       proxy_ssl_server_name on;
#   }
#
# Agrégalo al bloque server de tu nginx.conf (el que ya configuraste).
# ============================================================
