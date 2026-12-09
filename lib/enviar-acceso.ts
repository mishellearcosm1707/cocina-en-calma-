import 'server-only';
import { correoDeAcceso } from '@/lib/correo-acceso';
import { CORREO_LEGAL } from '@/lib/legal';
import { supabaseAdmin } from '@/lib/supabase/admin';

const SITIO = 'https://cocina-en-calma.com';
const REMITENTE = 'Cocina en Calma <acceso@tx.cocina-en-calma.com>';

/**
 * Envía por Resend el correo con el enlace de entrada. Devuelve 'sin_configurar' si todavía no existe la clave de
 * Resend (no es un fallo) y lanza un error si el envío falla, para que quien llama pueda reintentar.
 * SOLO se llama desde el servidor, tras comprobar la compra (aviso de Hotmart) o que quien pide es admin.
 */
export async function enviarCorreoDeAcceso(email: string, nombre?: string): Promise<'enviado' | 'sin_configurar'> {
  const clave = process.env.RESEND_API_KEY;
  if (!clave) return 'sin_configurar';

  const { data, error } = await supabaseAdmin().auth.admin.generateLink({
    type: 'magiclink',
    email,
  });
  if (error || !data.properties?.hashed_token) throw new Error('no se pudo crear el enlace de acceso');

  // Enlace a nuestro dominio (no al de Supabase): ver app/auth/confirmar.
  const enlace = `${SITIO}/auth/confirmar#token_hash=${data.properties.hashed_token}&type=${data.properties.verification_type}`;
  const correo = correoDeAcceso({ nombre, enlace, sitio: SITIO, soporte: CORREO_LEGAL });
  const respuesta = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${clave}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: REMITENTE, to: [email], reply_to: CORREO_LEGAL, ...correo }),
    signal: AbortSignal.timeout(10_000),
  });
  // Solo el código: la respuesta puede traer el correo de la persona y no debe quedar en los registros.
  if (!respuesta.ok) throw new Error(`Resend respondió ${respuesta.status}`);
  return 'enviado';
}
