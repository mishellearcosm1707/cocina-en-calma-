'use client';

import { useState } from 'react';
import Link from 'next/link';
import { supabaseNavegador } from '@/lib/supabase/navegador';

/**
 * Destino del enlace de los correos, en nuestro propio dominio (un enlace a otro dominio parece sospechoso a los filtros
 * de spam). El token viaja después del # (no llega a los registros del servidor) y solo se canjea al tocar el botón, para
 * que los antivirus del correo, que abren los enlaces solos, no lo gasten.
 */
export default function Confirmar() {
  const [estado, setEstado] = useState<'inicio' | 'entrando' | 'fallo'>('inicio');

  async function entrar() {
    setEstado('entrando');
    const datos = new URLSearchParams(window.location.hash.replace(/^#/, ''));
    const token = datos.get('token_hash');
    const pedido = datos.get('type');
    const tipo = pedido === 'signup' || pedido === 'email' ? pedido : 'magiclink';
    if (!token) return setEstado('fallo');
    const { error } = await supabaseNavegador().auth.verifyOtp({ token_hash: token, type: tipo });
    if (error) return setEstado('fallo');
    window.location.replace('/app');
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center gap-4 bg-[var(--bg)] px-5 text-center text-[var(--text-primary)] [font-family:var(--font-body)]">
      {estado === 'fallo' ? (
        <>
          <h1 className="text-2xl font-bold [font-family:var(--font-display)]">Este enlace ya no sirve</h1>
          <p className="text-base text-[var(--text-secondary)]">Cada enlace funciona una sola vez y dura poco. Pide uno nuevo y ábrelo enseguida.</p>
          <Link href="/login" className="flex min-h-14 items-center justify-center rounded-[var(--radius-button)] bg-[var(--accent)] px-6 text-base font-bold text-[var(--bg)]">
            Pedir un enlace nuevo
          </Link>
        </>
      ) : (
        <>
          <h1 className="text-2xl font-bold [font-family:var(--font-display)]">Tu Menú Calma te espera</h1>
          <p className="text-base text-[var(--text-secondary)]">Toca el botón para entrar. No necesitas contraseña.</p>
          <button
            type="button"
            onClick={() => void entrar()}
            disabled={estado === 'entrando'}
            className="flex min-h-14 w-full items-center justify-center rounded-[var(--radius-button)] bg-[var(--accent)] px-6 text-base font-bold text-[var(--bg)] transition-transform active:scale-[0.97] disabled:opacity-70"
          >
            {estado === 'entrando' ? 'Entrando a tu app…' : 'Entrar a mi app'}
          </button>
        </>
      )}
    </main>
  );
}
