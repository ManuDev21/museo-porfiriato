import diaz from '../assets/images/diaz.jpg'
import madero from '../assets/images/madero.jpg'
import gonzalez from '../assets/images/gonzalez.jpg'
import bellasartes from '../assets/images/bellasartes.jpg'
import braniff from '../assets/images/braniff.jpg'
import reforma from '../assets/images/reforma.jpg'
import degollado from '../assets/images/degollado.jpg'
import hacienda from '../assets/images/hacienda.jpg'
import cdmx1909 from '../assets/images/cdmx1909.jpg'
import estacion from '../assets/images/estacion.jpg'
import juarez1911 from '../assets/images/juarez1911.jpg'
import rioblanco from '../assets/images/rioblanco.jpg'

export const galleryImages = [
  {
    src: diaz,
    title: 'Retrato de Porfirio Díaz',
    desc: 'Fotografía de época del presidente. El retrato oficial era herramienta de legitimación del régimen.',
    credit: 'Wikimedia Commons · Dominio público',
    room: 'ascenso',
  },
  {
    src: gonzalez,
    title: 'Manuel González',
    desc: 'Presidente interino entre los dos periodos de Díaz (1880-1884).',
    credit: 'Wikimedia Commons · Dominio público',
    room: 'consolidacion',
  },
  {
    src: estacion,
    title: 'Estación de ferrocarril',
    desc: 'Las estaciones eran los nodos del progreso porfirista: conectaban regiones, mercancías y personas.',
    credit: 'Wikimedia Commons · CC BY-SA',
    room: 'modernizacion',
  },
  {
    src: cdmx1909,
    title: 'Ciudad de México, 1909',
    desc: '«Almacén Sorpresa y Primavera Unidas»: una vista de la capital porfiriana en plena modernización.',
    credit: 'Wikimedia Commons · Dominio público',
    room: 'cultura',
  },
  {
    src: hacienda,
    title: 'Hacienda porfiriana',
    desc: 'Las grandes propiedades concentraban la tierra y el poder local; sus trabajadores vivían en condiciones precarias.',
    credit: 'Wikimedia Commons · Dominio público',
    room: 'economia',
  },
  {
    src: rioblanco,
    title: 'Exfábrica de Río Blanco',
    desc: 'Las fábricas textiles del puerto de Veracruz fueron escenario de la huelga reprimida en 1907.',
    credit: 'Wikimedia Commons · CC BY-SA',
    room: 'oposicion',
  },
  {
    src: madero,
    title: 'Francisco I. Madero',
    desc: 'El candidato presidencial que desafió la reelección de Díaz y convocó a la Revolución en 1910.',
    credit: 'Wikimedia Commons · Dominio público',
    room: 'revolucion',
  },
  {
    src: juarez1911,
    title: 'Batalla de Ciudad Juárez, 1911',
    desc: 'Insurgentes en las acequias durante la toma de Ciudad Juárez, episodio clave para la caída de Díaz.',
    credit: 'Wikimedia Commons · Dominio público',
    room: 'revolucion',
  },
  {
    src: bellasartes,
    title: 'Palacio de Bellas Artes',
    desc: 'Su proyecto original data del Porfiriato: símbolo del afrancesamiento cultural.',
    credit: 'Wikimedia Commons · CC BY-SA',
    room: 'cultura',
  },
  {
    src: braniff,
    title: 'Casa Braniff, 1910',
    desc: 'Interior de una residencia porfiriana en el Paseo de la Reforma: la vida de la élite.',
    credit: 'Wikimedia Commons · Dominio público',
    room: 'cultura',
  },
  {
    src: reforma,
    title: 'Paseo de la Emperatriz',
    desc: 'El actual Paseo de la Reforma era el «Paseo de la Emperatriz», un espacio de esparcimiento porfiriano.',
    credit: 'Wikimedia Commons',
    room: 'cultura',
  },
  {
    src: degollado,
    title: 'Teatro Degollado',
    desc: 'Teatro neoclásico de Guadalajara, ejemplo de la arquitectura porfiriana y la vida cultural.',
    credit: 'Wikimedia Commons',
    room: 'cultura',
  },
]

export const imageById = {
  'retrato-diaz': diaz,
  'gonzalez': gonzalez,
  'ferrocarril': estacion,
  'inversion': estacion,
  'haciendas': hacienda,
  'condiciones': hacienda,
  'desigualdad': hacienda,
  'rio-blanco': rioblanco,
  'madero': madero,
  'plan-san-luis': madero,
  'ciudad-juarez': juarez1911,
  'arquitectura': bellasartes,
  'vida-cotidiana': braniff,
  'servicios': reforma,
  'ciencia': degollado,
}
