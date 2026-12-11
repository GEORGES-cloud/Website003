import { SOCIALS } from '@/lib/contact';

/* Los tres perfiles del club en el pie. Son ENLACES, no una integración: no
   hay API, ni token, ni feed incrustado — solo la URL pública de cada cuenta.
   Si algún día el cliente quiere el carrete de Instagram DENTRO de la web, eso
   sí es otra cosa (app de Meta y token que caduca).

   Van en COLOR DE MARCA, cada uno el suyo (petición del cliente 2026-12-11:
   los quería "como son de verdad"). Antes eran de línea blanca al 60% como el
   resto del pie; él prefiere los logos reconocibles. Es la segunda excepción
   consciente al monocromo de la web, después del azul del hito de 2026 — aquí
   el color no es nuestro, es de Meta y de LinkedIn.

   Los iconos van dibujados a mano en SVG y NO como imagen: pesan nada, se ven
   nítidos a cualquier tamaño y no hay que pedirle archivos al cliente. Son los
   distintivos oficiales: Instagram cámara sobre degradado, Facebook círculo
   azul y LinkedIn cuadrado azul. Las formas son las suyas de verdad (dos
   cuadrados y un círculo) — igualarlas los haría irreconocibles.

   Si `SOCIALS` está vacío no se pinta nada: la web no enseña un enlace roto
   mientras no haya cuenta. */

/* El degradado de Instagram necesita un id único dentro del documento. Solo
   hay una instancia de este componente por página, pero el id va con prefijo
   por si algún día aparece otra. */
const IG_GRADIENT_ID = 'fyc-instagram-gradient';

const ICONS: Record<string, JSX.Element> = {
  instagram: (
    <>
      <defs>
        {/* Degradado oficial de Instagram, en diagonal desde abajo-izquierda:
            amarillo → naranja → magenta → morado → azul. */}
        <linearGradient id={IG_GRADIENT_ID} x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEDA75" />
          <stop offset="25%" stopColor="#FA7E1E" />
          <stop offset="50%" stopColor="#D62976" />
          <stop offset="75%" stopColor="#962FBF" />
          <stop offset="100%" stopColor="#4F5BD5" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="22" height="22" rx="6.5" fill={`url(#${IG_GRADIENT_ID})`} />
      <rect
        x="6.1"
        y="6.1"
        width="11.8"
        height="11.8"
        rx="3.6"
        fill="none"
        stroke="#fff"
        strokeWidth="1.7"
      />
      <circle cx="12" cy="12" r="3.05" fill="none" stroke="#fff" strokeWidth="1.7" />
      <circle cx="16.1" cy="7.9" r="1" fill="#fff" />
    </>
  ),
  facebook: (
    <>
      {/* El distintivo de Facebook es un CÍRCULO azul (#1877F2) con la f
          blanca calada, no un cuadrado. */}
      <circle cx="12" cy="12" r="11" fill="#1877F2" />
      <path
        fill="#fff"
        d="M13.26 19.8v-6.6h2.2l.33-2.56h-2.53V8.99c0-.74.2-1.24 1.27-1.24h1.36V5.46c-.24-.03-1.05-.1-1.99-.1-1.97 0-3.32 1.2-3.32 3.41v1.9H8.4v2.55h2.18v6.6z"
      />
    </>
  ),
  linkedin: (
    <>
      {/* LinkedIn: cuadrado azul (#0A66C2) con el "in" blanco. */}
      <rect x="1" y="1" width="22" height="22" rx="4" fill="#0A66C2" />
      <circle cx="7.3" cy="7.4" r="1.55" fill="#fff" />
      <path fill="#fff" d="M5.95 9.9h2.7v8.5h-2.7z" />
      <path
        fill="#fff"
        d="M10.55 9.9h2.59v1.16h.04c.36-.66 1.24-1.36 2.56-1.36 2.73 0 3.24 1.72 3.24 3.95v4.75h-2.7v-4.21c0-1 -.02-2.3-1.42-2.3-1.42 0-1.64 1.1-1.64 2.23v4.28h-2.67z"
      />
    </>
  ),
};

export default function SocialLinks({ className = '' }: { className?: string }) {
  if (SOCIALS.length === 0) return null;

  return (
    <ul className={`flex items-center gap-4 ${className}`}>
      {SOCIALS.map(({ id, label, href }) => (
        <li key={id}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            // `-m-2 p-2` agranda el area tactil a 38px sin mover nada de
            // sitio: el icono mide 22 y en movil eso se falla con el dedo.
            // El color ya no cambia al pasar por encima (es el de la marca):
            // la senal de "esto se puede pulsar" es un leve realce.
            className="-m-2 block p-2 opacity-90 transition-opacity hover:opacity-100"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
              {ICONS[id]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
