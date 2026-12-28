'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { RUTA_DISPONIBILIDAD } from '@/lib/disponibilidad';
import s from './Menu.module.css';

const ENLACES = [
  { href: '/#amenidades', texto: 'Amenidades' },
  { href: '/#ubicacion', texto: 'Ubicación' },
  { href: '/#apartamentos', texto: 'Apartamentos' },
  { href: RUTA_DISPONIBILIDAD, texto: 'Disponibilidad' },
];

/** Menú del sitio. En la portada va sobre la foto y sin logo ni botón: el hero ya los muestra. */
export default function Menu({ activo, portada = false }: { activo?: string; portada?: boolean }) {
  const [abierto, setAbierto] = useState(false);
  return (
    <header className={`${s.menu} ${portada ? s.portada : ''} ${abierto ? s.abierto : ''}`} onKeyDown={e => { if (e.key === 'Escape') setAbierto(false); }}>
      <div className={s.barra}>
        {!portada && (
          <Link href="/" className={s.logo}><Image src="/assets/urbis-logo-horizontal-blanco.png" alt="Urbis EU, inicio" width={694} height={153} sizes="150px" /></Link>
        )}
        <button type="button" className={s.boton} aria-expanded={abierto} aria-controls="menu-enlaces" onClick={() => setAbierto(a => !a)}>
          {abierto ? 'Cerrar' : 'Menú'}
        </button>
        <nav id="menu-enlaces" className={s.enlaces} aria-label="Principal">
          {ENLACES.map(e => (
            <Link key={e.href} href={e.href} aria-current={e.href === activo ? 'page' : undefined} onClick={() => setAbierto(false)}>{e.texto}</Link>
          ))}
          {!portada && <Link href="/#formulario" data-track="cta_primary_click" className={s.cta} onClick={() => setAbierto(false)}>Solicitar información</Link>}
        </nav>
      </div>
    </header>
  );
}
