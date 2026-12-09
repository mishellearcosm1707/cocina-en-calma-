// Correo de acceso que recibe quien compra. Es SOLO de servicio (sin promociones) para no caer en spam.
// Asunto A (en uso): "Tu acceso a Cocina en Calma está listo" · Asunto B (alternativa): "Entra a tu Menú Calma".
// Voz y frases: FICHA-AVATAR.md (tuteo, "qué cocino hoy", "sin pesar ni contar").

export const ASUNTO_ACCESO = 'Tu acceso a Cocina en Calma está listo';
const PREHEADER = 'Entra sin contraseña y deja resuelto qué cocinar hoy.';

const escapar = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function correoDeAcceso(d: { nombre?: string; enlace: string; sitio: string; soporte: string }) {
  const nombre = d.nombre?.trim().split(/\s+/)[0]?.slice(0, 40);
  const saludo = nombre ? `Hola, ${nombre}:` : 'Hola:';
  const login = `${d.sitio}/login`;
  const html = `<!doctype html>
<html lang="es"><body style="margin:0;background:#F4F0E4;">
<div style="display:none;max-height:0;overflow:hidden;">${PREHEADER}</div>
<div style="font-family:Arial,Helvetica,sans-serif;max-width:480px;margin:0 auto;padding:24px;color:#23291F;">
  <h1 style="margin:0 0 16px;font-size:24px;line-height:1.3;">Tu Menú Calma ya te espera</h1>
  <p style="font-size:16px;line-height:1.5;">${escapar(saludo)}</p>
  <p style="font-size:16px;line-height:1.5;">Tu compra quedó confirmada. Entra y deja resuelto qué cocinar hoy, sin pesar ni contar.</p>
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:24px 0;"><tr><td align="center" bgcolor="#4F6F2B" style="background:#4F6F2B;border-radius:12px;padding:16px 32px;"><a href="${escapar(d.enlace)}" style="color:#FFFFFF;text-decoration:none;font-weight:bold;font-size:18px;font-family:Arial,Helvetica,sans-serif;display:inline-block;"><span style="color:#FFFFFF;">Entrar a mi app</span></a></td></tr></table>
  <p style="font-size:14px;line-height:1.5;color:#6B6F62;">El botón funciona una sola vez y vence pronto. Si ya no sirve, pide otro en <a href="${escapar(login)}" style="color:#4F6F2B;">${escapar(login.replace('https://', ''))}</a> con este mismo correo.</p>
  <p style="font-size:14px;line-height:1.5;color:#6B6F62;">¿No puedes entrar? Escríbenos a ${escapar(d.soporte)}.</p>
</div></body></html>`;
  const text = `${saludo}

Tu compra quedó confirmada. Entra y deja resuelto qué cocinar hoy, sin pesar ni contar.

Entrar a mi app: ${d.enlace}

El enlace funciona una sola vez y vence pronto. Si ya no sirve, pide otro en ${login} con este mismo correo.

¿No puedes entrar? Escríbenos a ${d.soporte}.`;
  return { subject: ASUNTO_ACCESO, html, text };
}
