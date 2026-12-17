import type { EraId } from './eras'
import type { ImageKey } from './images'
import type { Localized } from '../i18n/types'

/**
 * Historical milestones. Every entry exists in docs/HISTORY_RESEARCH.md with a
 * verified (✅) source. Uncertain dates are written as periods, never as an
 * invented exact year.
 */
export interface Milestone {
  id: string
  chapter: EraId
  year: Localized
  title: Localized
  text: Localized
  sources: readonly { label: Localized; url: string }[]
  /** Archive image (public domain / CC0 only). */
  image?: ImageKey
  /** Shown as a large exhibit instead of a timeline row. */
  featured?: boolean
}

const y = (year: string): Localized => ({ en: year, es: year })

const CHM = (year: number) => ({
  label: { en: `Computer History Museum, timeline ${year}`, es: `Museo de Historia de la Computación, cronología ${year}` },
  url: `https://www.computerhistory.org/timeline/${year}/`,
})
const MACTUTOR = (name: string | Localized, path: string) => {
  const n = typeof name === 'string' ? { en: name, es: name } : name
  return { label: { en: `MacTutor, ${n.en}`, es: `MacTutor, ${n.es}` }, url: `https://mathshistory.st-andrews.ac.uk/${path}/` }
}
/** Same label in both languages (proper names, journal references, identifiers). */
const same = (label: string): Localized => ({ en: label, es: label })

export const MILESTONES: readonly Milestone[] = [
  // ─── 01 THE ORIGIN ───────────────────────────────────────────────
  {
    id: 'babylonian-numerals',
    chapter: 'origin',
    year: { en: 'Antiquity', es: 'Antigüedad' },
    title: { en: 'Counting in base 60', es: 'Contar en base 60' },
    text: {
      en: 'Babylonian scribes wrote numbers on clay in a sexagesimal place-value system, the earliest positional system on record. We still use it to divide hours and angles.',
      es: 'Los escribas babilonios escribían números en arcilla con un sistema posicional sexagesimal, el primero documentado. Todavía lo usamos para dividir las horas y los ángulos.',
    },
    sources: [MACTUTOR({ en: 'Babylonian numerals', es: 'numerales babilonios' }, 'HistTopics/Babylonian_numerals')],
    image: 'ybc7289',
    featured: true,
  },
  {
    id: 'abacus',
    chapter: 'origin',
    year: { en: 'Antiquity', es: 'Antigüedad' },
    title: { en: 'The abacus', es: 'El ábaco' },
    text: {
      en: 'Beads sliding on rods made arithmetic fast and portable. The Chinese suanpan is its best-known form.',
      es: 'Cuentas que se deslizan sobre varillas hicieron la aritmética rápida y portátil. El suanpan chino es su forma más conocida.',
    },
    sources: [{ label: { en: 'Computer History Museum, Calculators', es: 'Museo de Historia de la Computación, calculadoras' }, url: 'https://www.computerhistory.org/revolution/calculators/1/38' }],
  },
  {
    id: 'antikythera',
    chapter: 'origin',
    year: { en: 'Late 2nd century BCE', es: 'Finales del s. II a. C.' },
    title: { en: 'The Antikythera Mechanism', es: 'El mecanismo de Anticitera' },
    text: {
      en: 'A geared astronomical calculator recovered from a Greek shipwreck: the most sophisticated mechanism known from the ancient world.',
      es: 'Una calculadora astronómica de engranajes recuperada de un naufragio griego: el mecanismo más sofisticado que se conoce de la Antigüedad.',
    },
    sources: [{ label: { en: 'Antikythera Mechanism Research Project', es: 'Proyecto de investigación del mecanismo de Anticitera' }, url: 'http://www.antikythera-mechanism.gr/project/overview' }],
  },
  {
    id: 'brahmagupta-zero',
    chapter: 'origin',
    year: y('628'),
    title: { en: 'Rules for zero', es: 'Reglas para el cero' },
    text: {
      en: 'In the Brahmasphutasiddhanta, Brahmagupta set out rules for calculating with zero as a number, a cornerstone of positional arithmetic.',
      es: 'En el Brahmasphutasiddhanta, Brahmagupta estableció reglas para calcular con el cero como número, una pieza clave de la aritmética posicional.',
    },
    sources: [MACTUTOR('Brahmagupta', 'Biographies/Brahmagupta')],
  },
  {
    id: 'al-khwarizmi',
    chapter: 'origin',
    year: { en: '9th century', es: 'Siglo IX' },
    title: { en: 'Al-Khwarizmi', es: 'Al-Juarismi' },
    text: {
      en: 'His treatise on calculating with Indian numerals carried the decimal system across the Islamic world. His name gave us the word “algorithm”.',
      es: 'Su tratado sobre el cálculo con numerales indios llevó el sistema decimal por el mundo islámico. De su nombre procede la palabra «algoritmo».',
    },
    sources: [MACTUTOR('Al-Khwarizmi', 'Biographies/Al-Khwarizmi')],
  },
  {
    id: 'liber-abaci',
    chapter: 'origin',
    year: y('1202'),
    title: { en: 'Liber Abaci', es: 'Liber Abaci' },
    text: {
      en: 'Fibonacci’s book introduced Hindu-Arabic numerals to European readers. Merchants gradually adopted them in place of Roman numerals.',
      es: 'El libro de Fibonacci dio a conocer los numerales indoarábigos en Europa. Los comerciantes los adoptaron poco a poco en lugar de los romanos.',
    },
    sources: [MACTUTOR('Fibonacci', 'Biographies/Fibonacci')],
  },
  {
    id: 'napier-bones',
    chapter: 'origin',
    year: y('1617'),
    title: { en: 'Napier’s bones', es: 'Los huesos de Napier' },
    text: {
      en: 'Rods described in Rabdologiae turned multiplication into a mechanical routine of reading and adding digits.',
      es: 'Unas varillas descritas en Rabdologiae convirtieron la multiplicación en una rutina mecánica de leer y sumar cifras.',
    },
    sources: [MACTUTOR('Napier', 'Biographies/Napier')],
  },
  {
    id: 'schickard',
    chapter: 'origin',
    year: y('1623'),
    title: { en: 'The calculating clock', es: 'El reloj calculador' },
    text: {
      en: 'Wilhelm Schickard’s machine is the first mechanical calculator described in documents, known through his letters to Johannes Kepler.',
      es: 'La máquina de Wilhelm Schickard es la primera calculadora mecánica descrita en documentos, conocida por sus cartas a Johannes Kepler.',
    },
    sources: [MACTUTOR('Schickard', 'Biographies/Schickard')],
  },
  {
    id: 'slide-rule',
    chapter: 'origin',
    year: { en: '17th century', es: 'Siglo XVII' },
    title: { en: 'The slide rule', es: 'La regla de cálculo' },
    text: {
      en: 'William Oughtred invented an early form of the slide rule. Sliding logarithmic scales stayed in engineers’ pockets until electronic calculators arrived.',
      es: 'William Oughtred inventó una forma temprana de la regla de cálculo. Las escalas logarítmicas deslizantes acompañaron a la ingeniería hasta la llegada de la calculadora electrónica.',
    },
    sources: [MACTUTOR('Oughtred', 'Biographies/Oughtred')],
  },
  {
    id: 'pascaline',
    chapter: 'origin',
    year: y('1642–1645'),
    title: { en: 'The Pascaline', es: 'La pascalina' },
    text: {
      en: 'Blaise Pascal’s adding machine added and subtracted with geared wheels, and was built in several units.',
      es: 'La máquina de Blaise Pascal sumaba y restaba con ruedas dentadas, y se construyó en varias unidades.',
    },
    sources: [MACTUTOR('Pascal', 'Biographies/Pascal')],
  },
  {
    id: 'stepped-reckoner',
    chapter: 'origin',
    year: { en: '1670s', es: 'Década de 1670' },
    title: { en: 'The Stepped Reckoner', es: 'La calculadora de Leibniz' },
    text: {
      en: 'Gottfried Leibniz’s calculating machine introduced the stepped drum for multiplication, a mechanism that calculators kept using for nearly three centuries.',
      es: 'La máquina de calcular de Gottfried Leibniz introdujo el tambor escalonado para multiplicar, un mecanismo que las calculadoras usaron durante casi tres siglos.',
    },
    sources: [MACTUTOR('Leibniz', 'Biographies/Leibniz'), { label: { en: 'Computer History Museum, Computers timeline', es: 'Museo de Historia de la Computación, cronología de los computadores' }, url: 'https://www.computerhistory.org/timeline/computers/' }],
    image: 'leibniz',
    featured: true,
  },
  {
    id: 'difference-engine',
    chapter: 'origin',
    year: y('1822'),
    title: { en: 'The Difference Engine', es: 'La máquina diferencial' },
    text: {
      en: 'Charles Babbage proposed a machine to calculate polynomial tables automatically: the first design for an automatic calculator.',
      es: 'Charles Babbage propuso una máquina para calcular tablas polinómicas de forma automática: el primer diseño de calculadora automática.',
    },
    sources: [
      {
        label: { en: 'Science Museum, Babbage’s Difference Engines', es: 'Museo de la Ciencia de Londres, las máquinas diferenciales de Babbage' },
        url: 'https://www.sciencemuseum.org.uk/objects-and-stories/charles-babbages-difference-engines-and-science-museum',
      },
    ],
  },
  {
    id: 'analytical-engine',
    chapter: 'origin',
    year: y('1834 →'),
    title: { en: 'The Analytical Engine', es: 'La máquina analítica' },
    text: {
      en: 'Babbage designed a general-purpose machine with a “store” to hold numbers and a separate “mill” to calculate. It was to be programmed with punched cards, an idea borrowed from the Jacquard loom.',
      es: 'Babbage diseñó una máquina de propósito general con un «almacén» para guardar números y un «molino» separado para calcular. Se programaría con tarjetas perforadas, una idea tomada del telar de Jacquard.',
    },
    sources: [{ label: { en: 'Computer History Museum, The Engines', es: 'Museo de Historia de la Computación, las máquinas de Babbage' }, url: 'https://www.computerhistory.org/babbage/engines/' }],
    image: 'analyticalEngine',
    featured: true,
  },
  {
    id: 'lovelace-notes',
    chapter: 'origin',
    year: y('1843'),
    title: { en: 'Ada Lovelace’s notes', es: 'Las notas de Ada Lovelace' },
    text: {
      en: 'Translating an article on the Analytical Engine, Lovelace added notes that include a method for computing Bernoulli numbers with the machine, often described as the first published program.',
      es: 'Al traducir un artículo sobre la máquina analítica, Lovelace añadió notas que incluyen un método para calcular números de Bernoulli con la máquina, a menudo descrito como el primer programa publicado.',
    },
    sources: [
      MACTUTOR('Lovelace', 'Biographies/Lovelace'),
      { label: { en: 'Computer History Museum, Ada Lovelace', es: 'Museo de Historia de la Computación, Ada Lovelace' }, url: 'https://www.computerhistory.org/babbage/adalovelace/' },
    ],
    image: 'lovelace',
    featured: true,
  },
  {
    id: 'boole',
    chapter: 'origin',
    year: y('1854'),
    title: { en: 'Boolean algebra', es: 'El álgebra de Boole' },
    text: {
      en: 'In The Laws of Thought, George Boole gave logic an algebra of its own: the logical foundation of digital circuits.',
      es: 'En Las leyes del pensamiento, George Boole dio a la lógica un álgebra propia: el fundamento lógico de los circuitos digitales.',
    },
    sources: [MACTUTOR('Boole', 'Biographies/Boole')],
  },
  {
    id: 'hollerith',
    chapter: 'origin',
    year: y('1890'),
    title: { en: 'The tabulating machine', es: 'La tabuladora' },
    text: {
      en: 'Herman Hollerith’s punched cards and electric tabulators processed the US census: the beginning of data processing at scale.',
      es: 'Las tarjetas perforadas y las tabuladoras eléctricas de Herman Hollerith procesaron el censo de Estados Unidos: el inicio del procesamiento de datos a gran escala.',
    },
    sources: [
      {
        label: { en: 'U.S. Census Bureau, Tabulation and Processing', es: 'Oficina del Censo de EE. UU., tabulación y procesamiento' },
        url: 'https://www.census.gov/about/history/bureau-history/census-innovations/technology/tabulation-and-processing.html',
      },
    ],
  },
  {
    id: 'turing-machine',
    chapter: 'origin',
    year: y('1936'),
    title: { en: 'The Turing machine', es: 'La máquina de Turing' },
    text: {
      en: 'In On Computable Numbers, Alan Turing defined an abstract model of computation, the theoretical basis of the programmable computer.',
      es: 'En Sobre los números computables, Alan Turing definió un modelo abstracto de computación, la base teórica del computador programable.',
    },
    sources: [MACTUTOR('Turing', 'Biographies/Turing'), { label: { en: 'On Computable Numbers (PDF)', es: 'Artículo original de Turing, 1936 (PDF)' }, url: 'https://www.cs.virginia.edu/~robins/Turing_Paper_1936.pdf' }],
  },

  // ─── 02 THE MACHINES ─────────────────────────────────────────────
  {
    id: 'z3',
    chapter: 'machines',
    year: y('1941'),
    title: { en: 'Zuse Z3', es: 'Zuse Z3' },
    text: {
      en: 'Konrad Zuse completed the Z3, an electromechanical machine and the first programmable computer in operation.',
      es: 'Konrad Zuse terminó el Z3, una máquina electromecánica y el primer computador programable en funcionamiento.',
    },
    sources: [CHM(1941)],
  },
  {
    id: 'abc',
    chapter: 'machines',
    year: y('1942'),
    title: { en: 'Atanasoff-Berry Computer', es: 'El computador Atanasoff-Berry' },
    text: {
      en: 'Completed at Iowa State, the ABC pioneered electronic calculation with vacuum tubes.',
      es: 'Terminado en Iowa State, el ABC fue pionero del cálculo electrónico con válvulas de vacío.',
    },
    sources: [CHM(1942)],
  },
  {
    id: 'colossus',
    chapter: 'machines',
    year: y('1944'),
    title: { en: 'Colossus', es: 'Colossus' },
    text: {
      en: 'The first Colossus went into operation at Bletchley Park, applying digital electronics to codebreaking.',
      es: 'El primer Colossus entró en funcionamiento en Bletchley Park y aplicó la electrónica digital al criptoanálisis.',
    },
    sources: [CHM(1944)],
  },
  {
    id: 'harvard-mark-1',
    chapter: 'machines',
    year: y('1944'),
    title: { en: 'Harvard Mark 1', es: 'Harvard Mark 1' },
    text: {
      en: 'Designed by Howard Aiken and built by IBM, this relay calculator brought automatic computation to a large scale.',
      es: 'Diseñada por Howard Aiken y construida por IBM, esta calculadora de relés llevó el cálculo automático a gran escala.',
    },
    sources: [CHM(1944)],
  },
  {
    id: 'edvac-report',
    chapter: 'machines',
    year: y('1945'),
    title: { en: 'The EDVAC report', es: 'El informe EDVAC' },
    text: {
      en: 'John von Neumann described the stored-program architecture that still carries his name.',
      es: 'John von Neumann describió la arquitectura de programa almacenado que todavía lleva su nombre.',
    },
    sources: [CHM(1945)],
  },
  {
    id: 'eniac',
    chapter: 'machines',
    year: y('1946'),
    title: { en: 'ENIAC', es: 'ENIAC' },
    text: {
      en: 'A general-purpose electronic computer built with vacuum tubes was presented to the public, opening the electronic era of computing.',
      es: 'Se presentó al público un computador electrónico de propósito general construido con válvulas de vacío, que abrió la era electrónica de la computación.',
    },
    sources: [CHM(1946), { label: { en: 'Computer History Museum, Birth of the Computer', es: 'Museo de Historia de la Computación, el nacimiento del computador' }, url: 'https://www.computerhistory.org/revolution/birth-of-the-computer/4' }],
    image: 'eniac',
    featured: true,
  },
  {
    id: 'transistor',
    chapter: 'machines',
    year: y('1947'),
    title: { en: 'The transistor', es: 'El transistor' },
    text: {
      en: 'At Bell Labs, John Bardeen and Walter Brattain demonstrated the point-contact transistor. It would replace the vacuum tube in almost every electronic device.',
      es: 'En Bell Labs, John Bardeen y Walter Brattain demostraron el transistor de contacto puntual. Sustituiría a la válvula en casi todos los aparatos electrónicos.',
    },
    sources: [
      { label: { en: 'Computer History Museum, The Silicon Engine 1947', es: 'Museo de Historia de la Computación, historia del semiconductor, 1947' }, url: 'https://www.computerhistory.org/siliconengine/invention-of-the-point-contact-transistor/' },
      { label: { en: 'Nobel Prize in Physics 1956', es: 'Premio Nobel de Física 1956' }, url: 'https://www.nobelprize.org/prizes/physics/1956/summary/' },
    ],
    featured: true,
  },
  {
    id: 'manchester-baby',
    chapter: 'machines',
    year: y('1948'),
    title: { en: 'Manchester “Baby”', es: 'El «Baby» de Mánchester' },
    text: {
      en: 'The first program stored in a computer’s own memory ran on the Manchester machine.',
      es: 'La máquina de Mánchester ejecutó el primer programa guardado en la memoria del propio computador.',
    },
    sources: [CHM(1948)],
  },
  {
    id: 'edsac',
    chapter: 'machines',
    year: y('1949'),
    title: { en: 'EDSAC', es: 'EDSAC' },
    text: {
      en: 'Completed in Cambridge, EDSAC became the first stored-program computer in regular service.',
      es: 'Terminado en Cambridge, el EDSAC fue el primer computador de programa almacenado en servicio regular.',
    },
    sources: [CHM(1949)],
  },
  {
    id: 'univac',
    chapter: 'machines',
    year: y('1951'),
    title: { en: 'UNIVAC I', es: 'UNIVAC I' },
    text: {
      en: 'The first UNIVAC I was delivered to the US Census Bureau, the start of the commercial computer.',
      es: 'El primer UNIVAC I se entregó a la Oficina del Censo de Estados Unidos: el inicio del computador comercial.',
    },
    sources: [CHM(1951)],
  },
  {
    id: 'integrated-circuit',
    chapter: 'machines',
    year: y('1958–1959'),
    title: { en: 'The integrated circuit', es: 'El circuito integrado' },
    text: {
      en: 'Jack Kilby at Texas Instruments demonstrated a circuit made entirely of semiconductor material in 1958. In 1959 Robert Noyce at Fairchild patented the monolithic planar integrated circuit.',
      es: 'Jack Kilby, en Texas Instruments, demostró en 1958 un circuito hecho por completo de material semiconductor. En 1959, Robert Noyce, en Fairchild, patentó el circuito integrado monolítico planar.',
    },
    sources: [
      { label: { en: 'Computer History Museum, The Silicon Engine 1958', es: 'Museo de Historia de la Computación, historia del semiconductor, 1958' }, url: 'https://www.computerhistory.org/siliconengine/all-semiconductor-solid-circuit-is-demonstrated/' },
      { label: { en: 'Computer History Museum, The Silicon Engine 1959', es: 'Museo de Historia de la Computación, historia del semiconductor, 1959' }, url: 'https://www.computerhistory.org/siliconengine/practical-monolithic-integrated-circuit-concept-patented/' },
      { label: { en: 'Nobel Prize, Jack Kilby', es: 'Premio Nobel, Jack Kilby' }, url: 'https://www.nobelprize.org/prizes/physics/2000/kilby/facts/' },
    ],
  },
  {
    id: 'system-360',
    chapter: 'machines',
    year: y('1964'),
    title: { en: 'IBM System/360', es: 'IBM System/360' },
    text: {
      en: 'A family of compatible computers that standardised the architecture of the mainframe.',
      es: 'Una familia de computadores compatibles que estandarizó la arquitectura del gran computador central.',
    },
    sources: [CHM(1964), { label: { en: 'Computer History Museum, Mainframe Computers', es: 'Museo de Historia de la Computación, los grandes computadores centrales' }, url: 'https://www.computerhistory.org/revolution/mainframe-computers/7' }],
  },
  {
    id: 'moores-law',
    chapter: 'machines',
    year: y('1965'),
    title: { en: 'Moore’s law', es: 'La ley de Moore' },
    text: {
      en: 'Gordon Moore predicted that the number of components on a chip would keep doubling at a regular pace. The industry followed that rhythm for fifty years.',
      es: 'Gordon Moore predijo que el número de componentes por chip seguiría duplicándose a un ritmo regular. La industria siguió ese ritmo durante cincuenta años.',
    },
    sources: [{ label: { en: 'Computer History Museum, The Silicon Engine 1965', es: 'Museo de Historia de la Computación, historia del semiconductor, 1965' }, url: 'https://www.computerhistory.org/siliconengine/moores-law-predicts-the-future-of-integrated-circuits/' }],
  },
  {
    id: 'intel-4004',
    chapter: 'machines',
    year: y('1971'),
    title: { en: 'Intel 4004', es: 'Intel 4004' },
    text: {
      en: 'The first commercial microprocessor put a computer’s central processing unit on a single chip.',
      es: 'El primer microprocesador comercial reunió la unidad central de proceso de un computador en un solo chip.',
    },
    sources: [
      { label: { en: 'Computer History Museum, The Silicon Engine 1971', es: 'Museo de Historia de la Computación, historia del semiconductor, 1971' }, url: 'https://www.computerhistory.org/siliconengine/microprocessor-integrates-cpu-function-onto-a-single-chip/' },
      CHM(1971),
    ],
    featured: true,
  },

  // ─── 03 THE DIGITAL REVOLUTION ───────────────────────────────────
  {
    id: 'mother-of-all-demos',
    chapter: 'digital',
    year: y('1968'),
    title: { en: 'The Mother of All Demos', es: 'La madre de todas las demos' },
    text: {
      en: 'Douglas Engelbart and his team at SRI presented the oN-Line System, showing the mouse, hypertext, windows and video conferencing in a single live session.',
      es: 'Douglas Engelbart y su equipo del SRI presentaron su sistema en línea y mostraron el ratón, el hipertexto, las ventanas y la videoconferencia en una sola sesión en directo.',
    },
    sources: [CHM(1968)],
    featured: true,
  },
  {
    id: 'arpanet',
    chapter: 'digital',
    year: y('1969'),
    title: { en: 'ARPANET', es: 'ARPANET' },
    text: {
      en: 'The first nodes of ARPANET were connected: the origin of the internet.',
      es: 'Se conectaron los primeros nodos de ARPANET: el origen de Internet.',
    },
    sources: [CHM(1969), { label: { en: 'Internet Society, Brief History of the Internet', es: 'Internet Society, breve historia de Internet' }, url: 'https://www.internetsociety.org/internet/history-internet/brief-history-internet/' }],
  },
  {
    id: 'unix',
    chapter: 'digital',
    year: y('1969'),
    title: { en: 'UNIX', es: 'UNIX' },
    text: {
      en: 'An operating system developed at Bell Labs. Its design shaped Linux, macOS, Android and the servers of the internet.',
      es: 'Un sistema operativo desarrollado en Bell Labs. Su diseño marcó a Linux, macOS, Android y los servidores de Internet.',
    },
    sources: [CHM(1969)],
  },
  {
    id: 'xerox-alto',
    chapter: 'digital',
    year: y('1973'),
    title: { en: 'Xerox Alto', es: 'Xerox Alto' },
    text: {
      en: 'Built at Xerox PARC, the Alto combined a graphical interface with a mouse, the reference point for the modern desktop.',
      es: 'Construido en Xerox PARC, el Alto combinó una interfaz gráfica con un ratón, el punto de referencia del escritorio moderno.',
    },
    sources: [CHM(1973)],
  },
  {
    id: 'altair',
    chapter: 'digital',
    year: y('1975'),
    title: { en: 'Altair 8800', es: 'Altair 8800' },
    text: {
      en: 'A microcomputer kit on the cover of Popular Electronics set off the personal computing movement.',
      es: 'Un kit de microcomputador en la portada de Popular Electronics desencadenó la computación personal.',
    },
    sources: [CHM(1975)],
  },
  {
    id: 'trinity-1977',
    chapter: 'digital',
    year: y('1977'),
    title: { en: 'The 1977 trinity', es: 'La trinidad de 1977' },
    text: {
      en: 'The Apple II, the Commodore PET and the TRS-80 brought the computer into homes and schools.',
      es: 'El Apple II, el Commodore PET y el TRS-80 llevaron el computador a hogares y escuelas.',
    },
    sources: [CHM(1977)],
  },
  {
    id: 'ibm-pc',
    chapter: 'digital',
    year: y('1981'),
    title: { en: 'IBM PC', es: 'IBM PC' },
    text: {
      en: 'With an Intel 8088 at 4.77 MHz and MS-DOS, the Model 5150 set the standard for compatible personal computers.',
      es: 'Con un Intel 8088 a 4,77 MHz y MS-DOS, el modelo 5150 fijó el estándar del PC compatible.',
    },
    sources: [CHM(1981)],
  },
  {
    id: 'tcp-ip',
    chapter: 'digital',
    year: y('1983'),
    title: { en: 'TCP/IP', es: 'TCP/IP' },
    text: {
      en: 'ARPANET adopted the TCP/IP protocols, and the internet became a network of networks.',
      es: 'ARPANET adoptó los protocolos TCP/IP e Internet se convirtió en una red de redes.',
    },
    sources: [{ label: { en: 'Internet Society, Brief History of the Internet', es: 'Internet Society, breve historia de Internet' }, url: 'https://www.internetsociety.org/internet/history-internet/brief-history-internet/' }],
  },
  {
    id: 'macintosh',
    chapter: 'digital',
    year: y('1984'),
    title: { en: 'Macintosh', es: 'Macintosh' },
    text: {
      en: 'Apple’s Macintosh brought the graphical interface and the mouse to the general public.',
      es: 'El Macintosh de Apple llevó la interfaz gráfica y el ratón al gran público.',
    },
    sources: [CHM(1984)],
  },
  {
    id: 'windows',
    chapter: 'digital',
    year: y('1985'),
    title: { en: 'Windows', es: 'Windows' },
    text: {
      en: 'The first version of Microsoft Windows brought a graphical interface to IBM-compatible PCs.',
      es: 'La primera versión de Microsoft Windows llevó la interfaz gráfica al PC compatible.',
    },
    sources: [{ label: { en: 'Computer History Museum, Software & Languages timeline', es: 'Museo de Historia de la Computación, cronología de software y lenguajes' }, url: 'https://www.computerhistory.org/timeline/software-languages/' }],
  },
  {
    id: 'world-wide-web',
    chapter: 'digital',
    year: y('1989–1991'),
    title: { en: 'The World Wide Web', es: 'La Web' },
    text: {
      en: 'At CERN, Tim Berners-Lee proposed the Web in March 1989. The first web server ran on a NeXT computer, and the internet became something anyone could browse.',
      es: 'En el CERN, Tim Berners-Lee propuso la Web en marzo de 1989. El primer servidor web funcionó en un computador NeXT, e Internet se volvió algo que cualquiera podía recorrer.',
    },
    sources: [CHM(1990), { label: { en: 'W3C, History', es: 'W3C, historia' }, url: 'https://www.w3.org/History.html' }],
    featured: true,
  },
  {
    id: 'linux',
    chapter: 'digital',
    year: y('1991'),
    title: { en: 'Linux', es: 'Linux' },
    text: {
      en: 'Linus Torvalds published the Linux kernel, and free software grew to a global scale.',
      es: 'Linus Torvalds publicó el núcleo Linux y el software libre alcanzó una escala global.',
    },
    sources: [CHM(1991)],
  },
  {
    id: 'mosaic',
    chapter: 'digital',
    year: y('1993'),
    title: { en: 'NCSA Mosaic', es: 'NCSA Mosaic' },
    text: {
      en: 'A graphical browser that made the Web popular with the public.',
      es: 'Un navegador gráfico que popularizó la Web entre el público.',
    },
    sources: [CHM(1993)],
  },

  // ─── 04 THE CONNECTED WORLD ──────────────────────────────────────
  {
    id: 'dynatac',
    chapter: 'connected',
    year: y('1973'),
    title: { en: 'The first handheld mobile phone', es: 'El primer teléfono móvil portátil' },
    text: {
      en: 'Motorola presented the DynaTAC prototype, in a project led by Martin Cooper: the start of personal cellular telephony.',
      es: 'Motorola presentó el prototipo DynaTAC, en un proyecto dirigido por Martin Cooper: el inicio de la telefonía celular personal.',
    },
    sources: [
      {
        label: { en: 'Motorola Solutions, Cell phone development', es: 'Motorola Solutions, desarrollo del teléfono móvil' },
        url: 'https://www.motorolasolutions.com/en_us/about/company-overview/history/explore-motorola-heritage/cell-phone-development.html',
      },
    ],
    featured: true,
  },
  {
    id: 'wifi',
    chapter: 'connected',
    year: y('1997'),
    title: { en: 'Wi-Fi', es: 'Wi-Fi' },
    text: {
      en: 'IEEE 802.11, the first wireless local area network standard, cut the cable at home and at work.',
      es: 'IEEE 802.11, el primer estándar de red local inalámbrica, eliminó el cable en casas y oficinas.',
    },
    sources: [{ label: { en: 'IEEE, The evolution of Wi-Fi', es: 'IEEE, la evolución del wifi' }, url: 'https://standards.ieee.org/beyond-standards/the-evolution-of-wi-fi-technology-and-standards/' }],
  },
  {
    id: 'internet-of-things',
    chapter: 'connected',
    year: y('1999'),
    title: { en: 'The Internet of Things', es: 'El Internet de las cosas' },
    text: {
      en: 'Kevin Ashton coined the phrase for everyday objects connected to the network.',
      es: 'Kevin Ashton acuñó la expresión para los objetos cotidianos conectados a la red.',
    },
    sources: [{ label: { en: 'RFID Journal, That “Internet of Things” Thing', es: 'RFID Journal, artículo de Kevin Ashton sobre el Internet de las cosas' }, url: 'https://www.rfidjournal.com/that-internet-of-things-thing' }],
  },
  {
    id: 'facebook',
    chapter: 'connected',
    year: y('2004'),
    title: { en: 'Facebook', es: 'Facebook' },
    text: {
      en: 'The launch of Facebook. Social networks became a mass medium.',
      es: 'Se lanzó Facebook. Las redes sociales se convirtieron en un medio de masas.',
    },
    sources: [{ label: { en: 'Meta, Company info', es: 'Meta, información de la empresa' }, url: 'https://about.fb.com/company-info/' }],
  },
  {
    id: 'amazon-s3',
    chapter: 'connected',
    year: y('2006'),
    title: { en: 'Amazon S3', es: 'Amazon S3' },
    text: {
      en: 'Storage on demand, paid for by use: the beginning of commercial cloud computing.',
      es: 'Almacenamiento bajo demanda, pagado por uso: el inicio de la computación en la nube comercial.',
    },
    sources: [{ label: { en: 'AWS, Announcing Amazon S3 (2006)', es: 'AWS, anuncio de Amazon S3 (2006)' }, url: 'https://aws.amazon.com/about-aws/whats-new/2006/03/13/announcing-amazon-s3---simple-storage-service/' }],
  },
  {
    id: 'iphone',
    chapter: 'connected',
    year: y('2007'),
    title: { en: 'The iPhone', es: 'El iPhone' },
    text: {
      en: 'On 9 January 2007 Apple introduced a phone built around a multi-touch screen, defining the shape of the modern smartphone.',
      es: 'El 9 de enero de 2007, Apple presentó un teléfono construido alrededor de una pantalla multitáctil, que definió la forma del teléfono inteligente moderno.',
    },
    sources: [{ label: { en: 'Apple Newsroom, 9 January 2007', es: 'Sala de prensa de Apple, 9 de enero de 2007' }, url: 'https://www.apple.com/newsroom/2007/01/09Apple-Reinvents-the-Phone-with-iPhone/' }, CHM(2007)],
    featured: true,
  },
  {
    id: 'android',
    chapter: 'connected',
    year: y('2008'),
    title: { en: 'Android', es: 'Android' },
    text: {
      en: 'On 23 September 2008, T-Mobile announced the first phone running Android, and the smartphone began to spread worldwide.',
      es: 'El 23 de septiembre de 2008, T-Mobile anunció el primer teléfono con Android, y el teléfono inteligente empezó a extenderse por todo el mundo.',
    },
    sources: [{ label: { en: 'Google Blog, 23 September 2008', es: 'Blog de Google, 23 de septiembre de 2008' }, url: 'https://googleblog.blogspot.com/2008/09/first-android-powered-phone.html' }],
  },
  {
    id: 'imt-2020',
    chapter: 'connected',
    year: y('2020'),
    title: { en: '5G', es: '5G' },
    text: {
      en: 'The ITU completed its evaluation of the radio technologies for IMT-2020, the standards behind fifth-generation mobile networks.',
      es: 'La UIT completó la evaluación de las tecnologías de radio de IMT-2020, los estándares de las redes móviles de quinta generación.',
    },
    sources: [
      {
        label: { en: 'ITU, 26 November 2020', es: 'UIT, 26 de noviembre de 2020' },
        url: 'https://www.itu.int/en/mediacentre/Pages/pr26-2020-evaluation-global-affirmation-imt-2020-5g.aspx',
      },
    ],
  },

  // ─── 05 THE INTELLIGENCE ERA ─────────────────────────────────────
  {
    id: 'mcculloch-pitts',
    chapter: 'intelligence',
    year: y('1943'),
    title: { en: 'An artificial neuron', es: 'Una neurona artificial' },
    text: {
      en: 'Warren McCulloch and Walter Pitts described the neuron as a logical unit: the first mathematical model of a neural network.',
      es: 'Warren McCulloch y Walter Pitts describieron la neurona como una unidad lógica: el primer modelo matemático de red neuronal.',
    },
    sources: [{ label: same('Bulletin of Mathematical Biophysics'), url: 'https://link.springer.com/article/10.1007/BF02478259' }],
  },
  {
    id: 'turing-test',
    chapter: 'intelligence',
    year: y('1950'),
    title: { en: 'Can machines think?', es: '¿Pueden pensar las máquinas?' },
    text: {
      en: 'In Computing Machinery and Intelligence, Alan Turing proposed a test to approach the question.',
      es: 'En Maquinaria computacional e inteligencia, Alan Turing propuso una prueba para abordar la pregunta.',
    },
    sources: [MACTUTOR('Turing', 'Biographies/Turing')],
  },
  {
    id: 'dartmouth',
    chapter: 'intelligence',
    year: y('1956'),
    title: { en: 'Dartmouth', es: 'Dartmouth' },
    text: {
      en: 'A conference at Dartmouth established the term “artificial intelligence”, and with it a new field of research.',
      es: 'Una conferencia en Dartmouth consolidó el término «inteligencia artificial» y, con él, un nuevo campo de investigación.',
    },
    sources: [{ label: { en: 'Dartmouth, Artificial Intelligence coined at Dartmouth', es: 'Dartmouth, el origen del término «inteligencia artificial»' }, url: 'https://home.dartmouth.edu/about/artificial-intelligence-ai-coined-dartmouth' }],
  },
  {
    id: 'perceptron',
    chapter: 'intelligence',
    year: y('1958'),
    title: { en: 'The perceptron', es: 'El perceptrón' },
    text: {
      en: 'Frank Rosenblatt built a neural network that could learn from examples, a direct ancestor of deep learning.',
      es: 'Frank Rosenblatt construyó una red neuronal capaz de aprender de ejemplos, antecesora directa del aprendizaje profundo.',
    },
    sources: [{ label: same('Cornell Chronicle'), url: 'https://news.cornell.edu/stories/2019/09/professors-perceptron-paved-way-ai-60-years-too-soon' }],
    image: 'perceptron',
    featured: true,
  },
  {
    id: 'backpropagation',
    chapter: 'intelligence',
    year: y('1986'),
    title: { en: 'Backpropagation', es: 'Retropropagación' },
    text: {
      en: 'Rumelhart, Hinton and Williams published in Nature a way to train networks with several layers effectively.',
      es: 'Rumelhart, Hinton y Williams publicaron en Nature una forma eficaz de entrenar redes de varias capas.',
    },
    sources: [{ label: same('Nature 323, 533'), url: 'https://www.nature.com/articles/323533a0' }],
  },
  {
    id: 'deep-blue',
    chapter: 'intelligence',
    year: y('1997'),
    title: { en: 'Deep Blue', es: 'Deep Blue' },
    text: {
      en: 'IBM’s Deep Blue won a match against world chess champion Garry Kasparov.',
      es: 'Deep Blue, de IBM, ganó un encuentro al campeón mundial de ajedrez Garri Kaspárov.',
    },
    sources: [CHM(1997), { label: same('IBM, Deep Blue'), url: 'https://www.ibm.com/history/deep-blue' }],
  },
  {
    id: 'alexnet',
    chapter: 'intelligence',
    year: y('2012'),
    title: { en: 'AlexNet', es: 'AlexNet' },
    text: {
      en: 'A convolutional network won the ImageNet challenge by a wide margin, and the deep learning era began.',
      es: 'Una red convolucional ganó el desafío ImageNet por un amplio margen y empezó la era del aprendizaje profundo.',
    },
    sources: [
      { label: same('NeurIPS 2012'), url: 'https://papers.nips.cc/paper/4824-imagenet-classification-with-deep-convolutional-neural-networks' },
      { label: { en: 'Computer History Museum, AlexNet', es: 'Museo de Historia de la Computación, AlexNet' }, url: 'https://computerhistory.org/blog/chm-releases-alexnet-source-code/' },
    ],
  },
  {
    id: 'gan',
    chapter: 'intelligence',
    year: y('2014'),
    title: { en: 'Generative adversarial networks', es: 'Redes generativas adversarias' },
    text: {
      en: 'Ian Goodfellow and colleagues set two networks against each other to generate new data, a foundation of image generation.',
      es: 'Ian Goodfellow y su equipo enfrentaron dos redes para generar datos nuevos, una de las bases de la generación de imágenes.',
    },
    sources: [{ label: same('arXiv:1406.2661'), url: 'https://arxiv.org/abs/1406.2661' }],
  },
  {
    id: 'alphago',
    chapter: 'intelligence',
    year: y('2016'),
    title: { en: 'AlphaGo', es: 'AlphaGo' },
    text: {
      en: 'In March 2016, AlphaGo faced Lee Sedol in a five-game match of Go.',
      es: 'En marzo de 2016, AlphaGo se enfrentó a Lee Sedol en un encuentro de go a cinco partidas.',
    },
    sources: [
      { label: { en: 'Google Blog, 8 March 2016', es: 'Blog de Google, 8 de marzo de 2016' }, url: 'https://blog.google/technology/ai/alphagos-ultimate-challenge/' },
      { label: same('Nature 529'), url: 'https://www.nature.com/articles/nature16961' },
    ],
  },
  {
    id: 'transformer',
    chapter: 'intelligence',
    year: y('2017'),
    title: { en: 'Attention Is All You Need', es: 'La atención es todo lo que necesitas' },
    text: {
      en: 'Researchers proposed the Transformer, a neural network architecture based on attention. It became the foundation of today’s language models.',
      es: 'Un equipo de investigación propuso el Transformer, una arquitectura de red neuronal basada en la atención. Se convirtió en la base de los modelos de lenguaje actuales.',
    },
    sources: [{ label: same('arXiv:1706.03762'), url: 'https://arxiv.org/abs/1706.03762' }],
    featured: true,
  },
  {
    id: 'chatgpt',
    chapter: 'intelligence',
    year: y('2022'),
    title: { en: 'ChatGPT', es: 'ChatGPT' },
    text: {
      en: 'Released to the public on 30 November 2022, it brought generative AI to a mass audience.',
      es: 'Lanzado al público el 30 de noviembre de 2022, llevó la IA generativa al gran público.',
    },
    sources: [{ label: { en: 'OpenAI, Introducing ChatGPT', es: 'OpenAI, presentación de ChatGPT' }, url: 'https://openai.com/index/chatgpt/' }],
  },
  {
    id: 'gpt-4',
    chapter: 'intelligence',
    year: y('2023'),
    title: { en: 'Multimodal models', es: 'Modelos multimodales' },
    text: {
      en: 'GPT-4 accepted both text and images as input, a step towards general multimodal AI.',
      es: 'GPT-4 aceptaba texto e imágenes como entrada, un paso hacia una IA multimodal general.',
    },
    sources: [{ label: same('arXiv:2303.08774'), url: 'https://arxiv.org/abs/2303.08774' }],
  },
  {
    id: 'nobel-2024',
    chapter: 'intelligence',
    year: y('2024'),
    title: { en: 'Two Nobel Prizes', es: 'Dos premios Nobel' },
    text: {
      en: 'Physics went to John Hopfield and Geoffrey Hinton for work on neural networks. Chemistry went to David Baker, Demis Hassabis and John Jumper for protein design and structure prediction.',
      es: 'El de Física fue para John Hopfield y Geoffrey Hinton por su trabajo en redes neuronales. El de Química, para David Baker, Demis Hassabis y John Jumper por el diseño y la predicción de proteínas.',
    },
    sources: [
      { label: { en: 'Nobel Prize in Physics 2024', es: 'Premio Nobel de Física 2024' }, url: 'https://www.nobelprize.org/prizes/physics/2024/summary/' },
      { label: { en: 'Nobel Prize in Chemistry 2024', es: 'Premio Nobel de Química 2024' }, url: 'https://www.nobelprize.org/prizes/chemistry/2024/summary/' },
    ],
  },

  // ─── 06 WHAT COMES NEXT? ─────────────────────────────────────────
  {
    id: 'sycamore',
    chapter: 'next',
    year: y('2019'),
    title: { en: 'Quantum advantage', es: 'Ventaja cuántica' },
    text: {
      en: 'Google published a calculation on its Sycamore processor that it described as beyond the reach of classical supercomputers.',
      es: 'Google publicó un cálculo en su procesador Sycamore que describió como fuera del alcance de los supercomputadores clásicos.',
    },
    sources: [{ label: same('Nature 574, 505'), url: 'https://www.nature.com/articles/s41586-019-1666-5' }],
  },
  {
    id: 'willow',
    chapter: 'next',
    year: y('2024'),
    title: { en: 'Willow', es: 'Willow' },
    text: {
      en: 'Google presented Willow, a quantum chip built to advance quantum error correction.',
      es: 'Google presentó Willow, un chip cuántico creado para avanzar en la corrección de errores cuánticos.',
    },
    sources: [{ label: { en: 'Google Blog, Willow', es: 'Blog de Google, Willow' }, url: 'https://blog.google/technology/research/google-willow-quantum-chip/' }],
  },
  {
    id: 'post-quantum',
    chapter: 'next',
    year: y('2024'),
    title: { en: 'Post-quantum cryptography', es: 'Criptografía post-cuántica' },
    text: {
      en: 'NIST released its first finalised standards for encryption designed to resist attacks from future quantum computers.',
      es: 'El NIST publicó sus primeros estándares definitivos de cifrado diseñados para resistir ataques de futuros computadores cuánticos.',
    },
    sources: [
      {
        label: { en: 'NIST, August 2024', es: 'NIST, agosto de 2024' },
        url: 'https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards',
      },
    ],
    featured: true,
  },
]

export function milestonesFor(chapter: EraId): Milestone[] {
  return MILESTONES.filter((m) => m.chapter === chapter)
}
