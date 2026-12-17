import { test, expect } from '@playwright/test';
import { readFileSync, existsSync } from 'node:fs';

/** Las redirecciones 301 desde innaedo.com (WordPress) deben apuntar a páginas que existen en el build. */
test('redirecciones de la web anterior apuntan a páginas existentes', () => {
  const config = JSON.parse(readFileSync('vercel.json', 'utf8')) as {
    redirects: { source: string; destination: string; permanent: boolean }[];
  };
  expect(config.redirects.length).toBeGreaterThan(0);
  for (const r of config.redirects) {
    expect(r.permanent, r.source).toBe(true);
    const archivo = r.destination === '/' ? 'dist/index.html' : `dist${r.destination}index.html`;
    expect(existsSync(archivo), `${r.source} → ${r.destination}`).toBe(true);
  }
});
