import test from 'node:test';
import assert from 'node:assert/strict';
import { correoDeAcceso } from '../lib/correo-acceso.ts';

const base = { enlace: 'https://x.test/v?a=1&b=2', sitio: 'https://cocina-en-calma.com', soporte: 'soporte@x.test' };

test('el correo de acceso lleva el enlace y la salida para pedir otro', () => {
  const c = correoDeAcceso(base);
  assert.ok(c.html.includes('href="https://x.test/v?a=1&amp;b=2"'));
  assert.ok(c.text.includes(base.enlace));
  assert.ok(c.text.includes('https://cocina-en-calma.com/login'));
});

test('el nombre que llega de Hotmart no puede meter código en el correo', () => {
  const c = correoDeAcceso({ ...base, nombre: '<img/src=x> Pérez' });
  assert.ok(!c.html.includes('<img'));
});
