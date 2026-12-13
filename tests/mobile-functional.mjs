import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { BASE, launchOptions } from './_env.mjs';
const base = process.env.MOBILE_BASE_URL || BASE;
const browser = await chromium.launch(launchOptions);
const passed = [];
const errors = [];
let bookings = 0,
  contacts = 0;
try {
  const context = await browser.newContext({
    viewport: { width: 375, height: 812 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 1,
  });
  await context.route('**/api/*', (r) => {
    const url = new URL(r.request().url());
    if (url.pathname === '/api/agendar') bookings++;
    if (url.pathname === '/api/contacto') contacts++;
    return r.fulfill({ json: { ok: true } });
  });
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  const ok = (name, value) => {
    assert(value, name);
    passed.push(name);
  };
  // Navegación móvil: barra arriba; al bajar se oculta y aparece el dock fijo abajo
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  ok('barra superior visible arriba', await page.locator('header.onav .on-inner').isVisible());
  await page.evaluate(() => scrollTo(0, 900));
  await page.waitForTimeout(1200);
  const dock = page.locator('nav[aria-label="Secciones"]');
  ok('dock aparece al bajar', await dock.isVisible());
  const dockBox = await dock.boundingBox();
  ok('dock cabe en la pantalla', dockBox.y >= 0 && dockBox.y + dockBox.height <= 812);
  await dock.locator('a[aria-label="Servicios"]').tap();
  await page.waitForURL(/\/producto/);
  ok('dock navega a Servicios', true);
  // enlace del pie con ?go= deja el título a la vista, debajo de la barra
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.locator('footer a').filter({ hasText: 'Atención 24/7' }).tap();
  await page.waitForURL(/producto\?go=/);
  await page.waitForTimeout(2200);
  const offset = await page.evaluate(() => {
    const h = [...document.querySelectorAll('h2,h3')].find((x) =>
      x.textContent.trim().startsWith('Elige tu servicio'),
    );
    return { heading: Math.round(h.getBoundingClientRect().top) };
  });
  ok('?go= deja el título a la vista (' + offset.heading + 'px)', offset.heading > 0 && offset.heading < 160);
  await page.goto(base + '/producto', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Medir', exact: true }).tap();
  ok(
    'filtro del catálogo',
    (await page.locator('[data-testid=catalog] article:visible').count()) === 4,
  );
  const table = page.locator('.mobile-scroll').first();
  await table.scrollIntoViewIfNeeded();
  const sc = await table.evaluate((e) => {
    e.scrollLeft = e.scrollWidth;
    return { x: e.scrollLeft, max: e.scrollWidth - e.clientWidth };
  });
  // si la tabla cabe completa no hay nada que desplazar; si no cabe, debe llegar al final
  ok('tabla cabe o se desplaza internamente', sc.max <= 1 || (sc.x > 0 && Math.abs(sc.x - sc.max) < 2));
  await page.goto(base + '/dudas', { waitUntil: 'networkidle' });
  const input = page.getByRole('textbox', { name: 'Escribe tu pregunta' });
  await input.scrollIntoViewIfNeeded();
  await input.fill('¿Cuánto cuesta?');
  await page.getByRole('button', { name: 'Enviar', exact: true }).tap();
  const beforeY = await page.evaluate(() => scrollY);
  await page.waitForFunction(() => document.querySelectorAll('[data-from=bot]').length >= 2);
  ok(
    'chat responde',
    await page
      .locator('#chat-scroll')
      .textContent()
      .then((x) => x.includes('$800')),
  );
  ok('autoscroll no mueve la página', Math.abs((await page.evaluate(() => scrollY)) - beforeY) < 2);
  await page.getByRole('button', { name: '¿Cómo empezamos?', exact: true }).tap();
  ok('FAQ conserva una apertura', (await page.locator('[id^=faq-a-]:visible').count()) === 1);
  // Viewport corto aproxima espacio disponible con teclado, sin afirmar emulación de teclado nativo.
  await page.setViewportSize({ width: 375, height: 480 });
  await input.scrollIntoViewIfNeeded();
  await input.focus();
  ok(
    'input del chat visible en viewport corto',
    await input.evaluate((e) => {
      const r = e.getBoundingClientRect();
      return r.top >= 0 && r.bottom <= innerHeight;
    }),
  );
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(base + '/agendar', { waitUntil: 'networkidle' });
  ok('confirmación deshabilitada al inicio', await page.getByTestId('confirm').isDisabled());
  await page.getByRole('group', { name: 'Día', exact: true }).locator('button').nth(1).tap();
  await page
    .getByRole('group', { name: 'Hora', exact: true })
    .locator('button:not(:disabled)')
    .first()
    .tap();
  await page.locator('input[name=name]').fill('Ana Prueba');
  await page.locator('input[name=email]').fill('ana@example.com');
  await page.locator('input[name=phone]').fill('+573000000000');
  ok('confirmación habilitada al completar datos', await page.getByTestId('confirm').isEnabled());
  await page.getByTestId('confirm').tap();
  await page.getByTestId('booking-done').waitFor();
  ok(
    'reserva simulada muestra éxito',
    await page
      .getByTestId('booking-done')
      .textContent()
      .then((x) => x.includes('Ana')),
  );
  await page.goto(base + '/contacto', { waitUntil: 'networkidle' });
  await page.locator('#form input[name=name]').fill('Luis Prueba');
  await page.locator('#form input[name=email]').fill('luis@example.com');
  await page.locator('#form textarea').fill('Prueba local interceptada');
  await page.locator('#form button[type=submit]').tap();
  await page.getByTestId('contact-success').waitFor();
  ok('contacto simulado muestra éxito', true);
  ok('ningún envío real; endpoints interceptados', bookings === 1 && contacts === 1);
  ok('sin errores de consola', errors.length === 0);
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);
  // al volver arriba reaparece la barra y se va el dock
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.evaluate(() => scrollTo(0, 900));
  await page.waitForTimeout(1000);
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForTimeout(1000);
  ok('barra reaparece al volver arriba', await page.locator('header.onav .on-inner').isVisible());
  await fs.mkdir('reports/mobile', { recursive: true });
  await fs.writeFile(
    'reports/mobile/functional.json',
    JSON.stringify(
      {
        viewport: 375,
        hasTouch: true,
        isMobile: true,
        passed,
        errors,
        bookings,
        contacts,
        offset,
      },
      null,
      2,
    ),
  );
  console.log(passed.map((x) => 'PASS ' + x).join('\n'));
} finally {
  await browser.close();
}
