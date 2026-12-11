/* Teléfono público del club — el mismo número que atiende el WhatsApp, así que
   sale de WA_PHONE (y del env de Hostinger) en vez de repetirse a mano.
   Dos formatos: E.164 para el href tel: y agrupado para leerlo en pantalla. */
import { WA_PHONE } from './whatsapp';

export const CLUB_PHONE_E164 = `+${WA_PHONE}`;

/** +34633090801 → +34 633 09 08 01. Si el número no es un móvil español de
 *  9 dígitos se queda como está: mejor sin agrupar que mal agrupado. */
export const CLUB_PHONE_DISPLAY = CLUB_PHONE_E164.replace(
  /^(\+34)(\d{3})(\d{2})(\d{2})(\d{2})$/,
  '$1 $2 $3 $4 $5',
);

export const PHONE_LABEL: Record<string, string> = {
  es: 'Teléfono',
  en: 'Phone',
  sv: 'Telefon',
  ru: 'Телефон',
  de: 'Telefon',
  fr: 'Téléphone',
};

/* Buzon publico del club. Ya aparece en la pagina de Contacto y en los
   textos legales, asi que mostrarlo tambien en el footer no expone nada
   nuevo. Literal, como en lib/legal.ts: CONTACT_EMAIL solo existe en el
   servidor y el footer se renderiza sin el. */
export const CLUB_EMAIL = 'Hello@flamingoyachtclub.com';

/* Perfiles publicos del club. UNICA fuente de verdad: los usa el pie
   (`SocialLinks`) y, si algun dia hace falta, los datos estructurados de
   Google (`sameAs`). Son enlaces y nada mas: sin API, sin token, sin app de
   desarrollador. Para anadir o quitar una red, se toca SOLO esta lista; con
   la lista vacia el pie no pinta nada.
   OJO: `id` tiene que coincidir con una clave de ICONS en SocialLinks.tsx.
   Las URLs van LIMPIAS, sin parametros: el cliente mando la de LinkedIn con
   `?viewAsMember=true` pegado, que es el modo "ver como visitante" que le
   anade LinkedIn al administrador cuando mira su propia pagina. No pinta nada
   en un enlace publico. Comprobado el 2026-12-11 sin sesion iniciada: la
   pagina responde 200 y se titula "Flamingo Yacht Club".
   La de Facebook llego como enlace "compartir" de la app del movil
   (`facebook.com/share/18uCR4h1xU/?mibextid=...`): eso es un redirector con
   seguimiento, nunca la direccion de la pagina. De ahi se saco la canonica,
   que entonces era la fea con el ID numerico
   (`/people/Flamingo-Yacht-Club/61595887266818/`) porque la pagina aun no
   tenia nombre de usuario. El cliente lo reservo el mismo 2026-12-11 y desde
   entonces la canonica es la corta, igual que el handle de Instagram. La del
   ID numerico sigue funcionando, pero esta es la buena. */
export const SOCIALS: { id: string; label: string; href: string }[] = [
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/flamingoyachtclub/' },
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/flamingoyachtclub' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/flamingo-yacht-club/' },
];
