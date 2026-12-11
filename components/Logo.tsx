type LogoVariant = 'full' | 'nav' | 'mark' | 'word' | 'bird' | 'hero';
/* `navy` solo existe para el flamenco suelto (`bird`): es el MISMO dibujo
   repintado en el azul marino del logotipo original. Los SVG no tienen esa
   tinta, así que ahí se comporta como `ink`. `white` sí existe para todos:
   en los SVG es el archivo `-white`, y en el pájaro una tercera copia. */
type LogoTone = 'ink' | 'white' | 'navy';

/**
 * Logotipo oficial del cliente, vectorizado desde el original de
 * "Contenido recibido/Logo" y servido como SVG desde public/brand/:
 *   wordmark-bold  FLAMINGO + YACHT CLUB, SIN el flamenco (decisión del
 *               cliente 2026-08-10: solo texto; es la variante de barra y
 *               footer — variant="word")
 *   logo-full   lockup completo con el flamenco (ya no se usa en la web)
 *   logo-nav    flamenco + FLAMINGO YACHT CLUB, sin tagline (ya no se usa)
 *   logo-mark   el flamenco VIEJO sobre el agua. Ya no se usa en ningun
 *               sitio desde 2026-09-29; se conserva por si hiciera falta
 *               recuperar el arte original
 *   logo-bird   el flamenco NUEVO del cliente — arte distinto al de arriba,
 *               de trazo grueso. Es la marca del footer (2026-09-23) y es el
 *               ÚNICO archivo que no es SVG: llegó como PNG y así se queda
 *               hasta que el cliente mande el vectorial (variant="bird")
 * El wordmark lleva un stroke del mismo color sobre el trazado (petición del
 * cliente 2026-08-14): la vectorización salía demasiado fina y en la barra
 * sobre el vídeo el nombre se deshacía. El grosor va en el propio SVG para que
 * barra, footer y sellos engorden a la vez — distinto por línea (10 en
 * FLAMINGO, 3 en YACHT CLUB: las letras pequeñas son 4,5 veces menores y con
 * el mismo trazo salían como una negrita) y con esquinas en inglete
 * (miterlimit 2): con `round` los remates de la serifa se ablandaban y a
 * tamaño de barra parecía desenfocado.
 * Cada uno en dos tintas (-white para fondos oscuros). Al ser vectorial se ve
 * nítido a cualquier tamaño y en pantallas retina — por eso va en <img> y no
 * en next/image: el optimizador rasterizaría el SVG y volveríamos al problema
 * que resolvimos.
 */
const RATIO: Record<LogoVariant, number> = {
  full: 2823 / 1825,
  nav: 2823 / 1481,
  mark: 1163 / 925,
  word: 2823 / 487,
  bird: 249 / 440,
  hero: 1200 / 203,
};

/* Nombre de archivo por variante. El wordmark vive en un nombre NUEVO
   (wordmark-bold) en lugar de logo-word: tras varias iteraciones de grosor el
   cliente seguía viendo la versión fina y un ?v= en la query no basta para
   burlar todos los cachés intermedios; una ruta nueva sí. */
const FILE: Record<LogoVariant, string> = {
  full: 'logo-full',
  nav: 'logo-nav',
  mark: 'logo-mark',
  word: 'wordmark-bold',
  bird: 'logo-bird',
  hero: 'logo-hero',
};

interface LogoProps {
  variant?: LogoVariant;
  tone?: LogoTone;
  width?: number;
  className?: string;
  alt?: string;
}

export default function Logo({
  variant = 'full',
  tone = 'ink',
  width = 220,
  className = '',
  alt = 'Flamingo Yacht Club',
}: LogoProps) {
  /* Variantes que son mapa de bits y no SVG: el arte nuevo del diseñador llegó
     en WebP y se sirve recortado como PNG. Cada archivo ya viene en su color
     —`hero` trae la palabra en BLANCO, así que solo vale sobre fondo oscuro, y
     `tone` no le afecta—; la única excepción es el pájaro, que tiene una
     segunda copia en azul. Si el diseñador manda los vectoriales: sustituirlos,
     vaciar este mapa y actualizar `RATIO`. */
  const RASTER: Partial<Record<LogoVariant, string>> = {
    /* El pájaro tiene tres tintas, y las tres son el MISMO dibujo con los
       píxeles visibles repintados y el alfa intacto:
         ink (por defecto)  el rosa del diseñador — funnel y 404
         navy  #112852, el azul del logotipo viejo — hito de 2026 (2026-12-10)
         white  blanco puro — el pie (2026-12-11)
       El cliente se está alejando del rosa y espera arte nuevo del flamenco
       en azul oscuro; mientras llega, el pie va en blanco. Cuando llegue ese
       arte (o el SVG) hay que sustituir LAS TRES. */
    bird:
      tone === 'navy'
        ? '/brand/logo-bird-navy.png'
        : tone === 'white'
          ? '/brand/logo-bird-white.png'
          : '/brand/logo-bird.png',
    /* Solo FLAMINGO / YACHT CLUB, sin el flamenco encima (2026-11-09). Es el
       MISMO archivo del disenador recortado por abajo: filas 408-610 del
       logo-hero.png original, a ancho completo. Ese ancho completo es
       deliberado — pintado a 560px las letras salen exactamente del tamano
       que tenian con el pajaro. El lockup entero sigue en
       `logo-hero.png`: para volver atras, esta linea y RATIO.hero. */
    hero: '/brand/logo-hero-word.png',
  };
  const src =
    RASTER[variant] ?? `/brand/${FILE[variant]}${tone === 'white' ? '-white' : ''}.svg`;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={width}
      height={Math.round(width / RATIO[variant])}
      className={className}
    />
  );
}

/* El flamenco suelto que se usa como sello (funnel, 404, hitos de Nosotros).
   Desde 2026-09-29 es el arte NUEVO (`bird`) y ya no el viejo `logo-mark`
   sobre el agua: era el último sitio donde sobrevivía el flamenco antiguo.
   `size` es el ALTO, no el ancho: el pájaro nuevo es vertical (0,57:1) donde
   el viejo era apaisado (1,26:1), así que medirlo por el ancho cambiaba el
   alto de golpe y descuadraba los cuatro sitios. El arte viene en rosa; el
   único `tone` que lo cambia es `navy` (ver arriba). */
export function FlamingoMark({
  size = 76,
  tone = 'ink',
  className = '',
}: {
  /** Alto en px. */
  size?: number;
  tone?: LogoTone;
  className?: string;
}) {
  return <Logo variant="bird" tone={tone} width={Math.round(size * RATIO.bird)} className={className} alt="" />;
}
