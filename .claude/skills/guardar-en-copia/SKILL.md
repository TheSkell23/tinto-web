---
name: guardar-en-copia
description: Úsala SIEMPRE al terminar cualquier cambio que el usuario pida en el proyecto OLIVA IA (tinto-web-recuperado) — textos, estilos, componentes, precios, pruebas, configuración. Copia los archivos cambiados a la copia del proyecto en "C:\Users\LENOVO\Proyecto 2027\PAGINAS WEB\OLIVA IA" para que las dos carpetas queden iguales.
---

# Guardar cada cambio también en la copia

El usuario tiene dos carpetas del mismo proyecto y quiere que **todo cambio que pida quede guardado en las dos**:

- Original (donde se trabaja): `C:\Users\LENOVO\tinto-web-recuperado`
- Copia: `C:\Users\LENOVO\Proyecto 2027\PAGINAS WEB\OLIVA IA`

## Cuándo

Al final de cada cambio pedido por el usuario, **después** de comprobar que funciona y **antes** de responderle.
No hace falta en preguntas que no cambian archivos.

## Pasos

1. Haz y verifica el cambio en el original, como siempre.
2. Copia los cambios con el script (agrega y actualiza; no borra nada):

   ```powershell
   powershell -NoProfile -ExecutionPolicy Bypass -File "C:\Users\LENOVO\tinto-web-recuperado\.claude\skills\guardar-en-copia\sync.ps1"
   ```

   Debe terminar con `COPIA AL DIA`. Si dice `ERROR` o `NO EXISTE LA COPIA`, avisa al usuario y no digas que se guardó.
3. Si en este cambio **borraste o renombraste** archivos en el original, borra ese mismo archivo (el nombre viejo) en la copia, uno por uno. Nunca borres carpetas enteras ni uses `/MIR`.
4. Comprueba que quedaron iguales (no debe imprimir diferencias):

   ```bash
   diff -rq --exclude=node_modules --exclude=.next --exclude=.git --exclude=tsconfig.tsbuildinfo \
     /c/Users/LENOVO/tinto-web-recuperado "/c/Users/LENOVO/Proyecto 2027/PAGINAS WEB/OLIVA IA"
   ```

5. En la respuesta al usuario, una línea: "También quedó guardado en la copia (`PAGINAS WEB\OLIVA IA`)."

## Cuidado

- `node_modules` y `.next` no se copian: se regeneran con `npm install` / `npm run dev` en la copia.
- Si el usuario editó algo **directamente en la copia**, el script no lo pisa (`/XO` salta archivos más nuevos en la copia), así que el paso 4 mostrará esa diferencia: pregunta al usuario cuál versión se queda antes de copiar a mano.
- Esta skill no aplica a la carpeta `PAGINAS WEB\OLIVA WEB` (el otro sitio en HTML): esa tiene su propio sistema de respaldos en `_respaldos`.
