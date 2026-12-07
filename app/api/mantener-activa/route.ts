import { connection } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';

/**
 * Lo llama una vez al día la tarea programada de Vercel (vercel.json) para que Supabase (plan gratis) no pause la base
 * de datos por falta de uso. Es pública a propósito: solo hace una consulta mínima y no devuelve ningún dato.
 */
export async function GET() {
  await connection();
  const { error } = await supabaseAdmin().from('webhook_log').select('id').limit(1);
  return Response.json({ ok: !error }, { status: error ? 503 : 200 });
}
