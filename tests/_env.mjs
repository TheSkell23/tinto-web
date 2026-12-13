/**
 * Configuración común de las pruebas.
 * - TEST_BASE_URL: dirección del sitio a probar (por defecto http://localhost:3000).
 * - PW_EXECUTABLE: ruta a un Chromium ya instalado, si no se quiere descargar el de Playwright
 *   (p. ej. el chrome-headless-shell de %LOCALAPPDATA%\ms-playwright).
 */
export const BASE = (process.env.TEST_BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
export const launchOptions = process.env.PW_EXECUTABLE
  ? { executablePath: process.env.PW_EXECUTABLE }
  : {};
