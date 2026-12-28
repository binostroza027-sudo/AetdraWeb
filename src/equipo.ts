import eonix from './assets/equipo/eonix.webp';
import valkyryie from './assets/equipo/valkyryie.webp';
import ispace121 from './assets/equipo/ispace121.webp';
import jam3r25 from './assets/equipo/jam3r25.webp';
import dumbito from './assets/equipo/dumbito.webp';

export const rangos = [
  { nombre: 'Owner', clase: 'r-owner', icono: 'corona', miembros: [{ nick: '_Eonix', render: eonix }] },
  { nombre: 'Co-Owner', clase: 'r-coowner', icono: 'corona', miembros: [{ nick: 'Valkyryie', render: valkyryie }, { nick: 'iSpace121', render: ispace121 }] },
  { nombre: 'T-Helper', clase: 'r-thelper', icono: 'corazon', miembros: [{ nick: 'Dumbito', render: dumbito }] },
  { nombre: 'Media', clase: 'r-media', icono: 'antorcha', miembros: [{ nick: 'Jam3r25', render: jam3r25 }] },
];
