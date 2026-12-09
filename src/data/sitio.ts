// Datos de la clínica y contenidos de la web. Para cambiar textos, horarios o el equipo, se edita aquí.

export const EMPRESA = {
  nombre: 'Clínica de Fisioterapia Rafael Atencia',
  nombreCorto: 'Clínica Rafael Atencia',
  razonSocial: 'FISIOATENCIA S.L.U.',
  url: 'https://clinicafisioatencia.com',
  direccion: 'C/ Millán Astray, 6',
  cp: '51001',
  ciudad: 'Ceuta',
  direccionCompleta: 'C/ Millán Astray, 6 (51001, Ceuta)',
  mapa: 'https://maps.google.com/?q=C%2F+Mill%C3%A1n+Astray+6%2C+51001+Ceuta',
  email: 'contacto@clinicafisioatencia.com',
  telefono: '956 51 32 54',
  telefonoHref: 'tel:+34956513254',
  movil: '657 08 70 10',
  movilHref: 'tel:+34657087010',
  whatsapp: 'https://wa.me/34657087010',
  horario: 'Lunes – Viernes : 8:00 – 21:00',
  horarioSchema: { dias: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], abre: '08:00', cierra: '21:00' },
  opiniones: 'Más de 86 opiniones en Google',
  opinionesUrl: 'https://www.google.com/search?q=clinicafisioatencia',
  redes: {
    instagram: { url: 'https://www.instagram.com/fisio_atencia/', usuario: '@Fisio_atencia' },
    facebook: { url: 'https://www.facebook.com/profile.php?id=100063550842577', usuario: 'Clínica de Fisioterapia Rafael Atencia' },
  },
  fundacion: '2004',
  trustindex: 'https://cdn.trustindex.io/loader.js?543ec0a733cf1124fd06c6b3801',
};

export const NAV = [
  { href: '/', texto: 'Inicio' },
  { href: '/servicios/', texto: 'Servicios' },
  { href: '/quienes-somos/', texto: 'Quiénes somos' },
  { href: '/contacto/', texto: 'Contacto' },
];

export type Servicio = {
  slug: string;
  nombre: string; // texto plano (alt, select del formulario, schema)
  titulo: string; // HTML del título en la página de servicios
  tarjeta: string; // HTML del título en la tarjeta de inicio
  eyebrow: string;
  img: string;
  alt: string;
  texto: string;
  nota?: string;
  tarjetaImg?: string;
};

export const SERVICIOS: Servicio[] = [
  {
    slug: 'terapia-manual', nombre: 'Terapia Manual', titulo: 'Terapia Manual', tarjeta: 'Terapia Manual',
    eyebrow: 'Manos expertas para aliviar el dolor y recuperar la movilidad',
    img: 'terapia-manual.webp', alt: 'Fisioterapeuta aplicando terapia manual en la espalda de una paciente',
    texto: '<p>Hoy en día existen muchos avances y tecnología en fisioterapia, pero no podemos olvidarnos de nuestros inicios y principal arma: <strong>Nuestras manos.</strong></p><p>En este centro son fundamentales y la base de nuestros tratamientos.</p><p>Tampoco podemos olvidarnos de esas terapias que nos acompañan desde hace décadas como los universales ultrasonidos; la electroterapia con sus conocidos electrodos; corrientes de alta frecuencia como la onda corta y microondas; la termoterapia y crioterapia aplicados con los eternos Infrarrojos y cold packs; vendajes funcionales y neuromusculares, etc.</p>',
  },
  {
    slug: 'osteopatia', nombre: 'Osteopatía', titulo: 'Osteopatía', tarjeta: 'Osteopatía',
    eyebrow: 'Un enfoque global del cuerpo para tratar la causa del problema',
    img: 'osteopatia.webp', alt: 'Osteópata valorando el hombro y la escápula de una paciente',
    texto: '<p>Disciplina terapeútica y conjunto de conocimientos específicos basados tanto en la anatomía y fisiología del cuerpo humano, como la forma de intervenir los diferentes tejidos en la producción de la enfermedad.</p><p>Consiste en la <strong>aplicación de técnicas manuales de estiramiento, movilización de estructuras musculoesqueléticas, viscerales y craneales con un fin normalizador de las funciones alteradas.</strong></p><p>La Osteopatía funciona, por tanto, respetando y facilitando la autorregulación del organismo en cualquier patología y no tanto en hacerlo dependiente de soluciones puramente externa o pasivas, como es la utilización, a veces excesiva, de medicamentos.</p>',
  },
  {
    slug: 'induccion-miofascial', nombre: 'Inducción Miofascial', titulo: 'Inducción Miofascial', tarjeta: 'Inducción Miofascial',
    eyebrow: 'Liberamos las tensiones del tejido para devolverte la libertad de movimiento',
    img: 'induccion-miofascial.webp', alt: 'Tratamiento de inducción miofascial en la espalda',
    texto: '<p>La Técnica Miofascial es un método de evaluación y de tratamiento en el que mediante movimientos y presiones sostenidas tridimensionalmente se liberan restricciones del sistema miofascial con el objetivo de reestablecer el equilibrio funcional del cuerpo.</p><p>El objetivo de la liberación miofascial es <strong>estirar y disminuir la tensión de la fascia para que ésta y otras estructuras contiguas puedan moverse más libremente y se restaure el movimiento normal del paciente,</strong> ya que sin éste expondremos a nuestro sistema a sufrir disfunciones pudiendo ser patológicas.</p>',
  },
  {
    slug: 'ecografia', nombre: 'Ecografía', titulo: 'Ecografía', tarjeta: 'Ecografía',
    eyebrow: 'Valoración en tiempo real y diagnóstico preciso para un tratamiento seguro y eficaz',
    img: 'ecografia.webp', alt: 'Ecógrafo de alta gama de la clínica',
    texto: '<p>Herramienta que se ha impuesto en los centros de fisioterapia en los últimos años, sobre todo por la seguridad que aporta al utilizarla en fisioterapia invasiva, evitando dañar cualquier estructura no deseada a la hora de cualquier aplicación.</p><p>Igualmente una gran herramienta donde <strong>podemos valorar el estado las estructuras del sistema músculo-esquelético, nervioso y vascular; para poder seguir la evolución de nuestros tratamientos.</strong></p><p>Para ello contamos con varios ecógrafos de alta gama que nos garantiza la visión de tejidos a cualquier profundidad aportándonos la garantía de éxito en nuestros tratamientos y valoración.</p>',
  },
  {
    slug: 'electrolisis-percutanea', nombre: 'Electrólisis Percutánea EPI® EPM® EPTE®',
    titulo: 'Electrólisis Percutánea<br>EPI<sup>®</sup> EPM<sup>®</sup> EPTE<sup>®</sup>',
    tarjeta: 'Electrólisis Percutánea<br>EPI<sup>®</sup> EPM<sup>®</sup> EPTE<sup>®</sup>',
    eyebrow: 'Regeneración del tendón y del músculo guiada por ecografía',
    img: 'electrolisis-percutanea.webp', alt: 'Equipo de electrólisis percutánea EPI junto al ecógrafo',
    texto: '<p>Una de las terapias más novedosas y de mayor impacto mundial en los últimos años. Además del orgullo de saber creador de la misma es español, el Dr. José Manuel Sánchez. <strong>La técnica EPI® ha demostrado una gran eficacia en el tratamiento de las tendinopatías, lesiones musculares y otros tejidos blandos del aparato locomotor.</strong></p><p>Los resultados de su evidencia clínica y científica han sido publicados en revistas científicas de mayor impacto y registrados en PubMed. <strong>Consiste en aplicar corriente galvánica a través de una aguja roma y flexible generando una electrólisis, que estimula una respuesta inflamatoria necesaria para la reparación de aquellos tejidos dañados acompañado de mecanismos analgésicos y vasculares.</strong></p><p>Ésta técnica se puede aplicar las veces necesarias dependiendo de la patología y valoración de nuestros especialistas. Como requisito: aplicarla bajo guía ecográfica para garantizar el éxito y evitar dañar estructuras no deseadas.</p>',
    nota: 'La principal característica de esta técnica es que reduce bastante los tiempos de recuperación, y actualmente está teniendo muy buenos resultados en las lesiones deportivas, sobre todo en las lesiones tendinosas y musculares.',
  },
  {
    slug: 'neuromodulacion-percutanea', nombre: 'Neuromodulación Percutánea NMP®',
    titulo: 'Neuromodulación Percutánea NMP<sup>®</sup>', tarjeta: 'Neuromodulación<br>Percutánea NMP<sup>®</sup>',
    eyebrow: 'Estimulación del nervio para reducir el dolor y mejorar la función',
    img: 'neuromodulacion.webp', alt: 'Agujas de neuromodulación percutánea conectadas a electrodos',
    texto: '<p>La NeuroModulación Percutánea en clínica es una técnica con la cual los fisioterapeutas somos capaces de intervenir en el funcionamiento del sistema nervioso, tanto periférico como central.</p><p>Se trata de una <strong>técnica completamente indolora, mínimamente invasiva, con rápidos efectos frente al alivio del dolor, carece de efectos secundarios, minimiza y/o elimina el uso de fármacos.</strong></p><p>Consiste en la inserción de agujas en zonas específicas del cuerpo (tronco y extremidades), siguiendo trayectos nerviosos, aplicando una corriente eléctrica de baja frecuencia e intensidad. Provocando en un elevado porcentaje de los casos una mejoría notoria de manera inmediata.</p>',
  },
  {
    slug: 'puncion-seca', nombre: 'Punción seca', titulo: 'Punción seca', tarjeta: 'Punción seca',
    eyebrow: 'Tratamiento preciso de los puntos gatillo que causan tu dolor',
    img: 'puncion-seca.webp', alt: 'Fisioterapeuta realizando punción seca en el hombro',
    texto: '<p>Se describen como aquellas técnicas empleadas por los fisioterapeutas que conllevan la <strong>utilización de una aguja para la aplicación a través de la piel de agentes físicos como la electricidad y el calor, o para inyectar fármacos a nivel subcutáneo en el tejido musculoesquelético.</strong> La electrólisis percutánea intratisular (técnica EPI®), la punción seca, la Neuromodulación percutánea o la mesoterapia son actualmente de las más empleadas.</p><p>Todo ello constituye toda una renovación de los conceptos clásicos de la fisioterapia, una nueva fisioterapia que logra mejores resultados en lesiones tan frecuentes en el mundo laboral y deportivo como las tendinopatías y las roturas musculares, y que evita cirugías.</p><p>A diferencia de las técnicas convencionales, la aguja sirve de proyección de las manos del fisioterapeuta para provocar un estímulo local sobre el tejido afectado y una respuesta segmentaria asociada.</p>',
    nota: 'Se recomienda la ayuda frecuente de la ecografía musculoesquelética que permite mejorar la efectividad y la seguridad del procedimiento.',
  },
  {
    slug: 'ondas-de-choque', nombre: 'Ondas de choque focales: Piezowave2T',
    titulo: 'Ondas de choque focales:<br>Piezowave2T', tarjeta: 'Ondas de choque focales:<br>Piezowave2T',
    eyebrow: 'Energía focal para lesiones crónicas de tendón y tejido blando',
    img: 'ondas-de-choque.webp', alt: 'Equipo de ondas de choque focales Piezowave2T',
    texto: '<p><strong>Actualmente, son ampliamente utilizadas en la medicina regeneradora, en la rehabilitación musculoesquelética para tratar tendinopatías, la calcificación, la consolidación y reparación ósea, los procesos condrales y el alivio del dolor.</strong> Es ya, por tanto, un procedimiento terapéutico habitual de primera opción, sobre todo en fisioterapia, ortopedia y medicina deportiva.</p><p>Actúan a nivel celular dirigiendo dichas ondas hacia un solo punto de acción, permitiendo seleccionar la profundidad de acción en los tejidos.</p><p>Sus efectos fisiológicos se basan en causar microscópicos efectos biológicos intersticiales y extracelulares que producen una mecanotransducción que fomenta la regeneración de tejidos, produciendo:</p><ul><li>Efectos analgésicos.</li><li>Efectos antiinflamatorios.</li><li>Aumento temporal de la vascularización.</li><li>Activación de la angiogénesis.</li><li>Fragmentación de los depósitos cálcicos.</li><li>Neo-osteogénesis en procesos de pseudoartrosis y retardos de consolidación.</li></ul>',
  },
  {
    slug: 'muscle-decompression', nombre: 'Muscle Decompression (MD3)',
    titulo: 'Muscle Decompression (MD3)', tarjeta: 'Muscle Decompression<br>(MD3)',
    eyebrow: 'Presión negativa pulsada para relajar el músculo y su fascia',
    img: 'muscle-decompression.webp', alt: 'Equipo de descompresión muscular MD3',
    texto: '<p><strong>La Descompresión Muscular es un método propio que aplica presión negativa pulsada sobre el músculo y su fascia para relajarlos en profundidad, de forma cómoda y no invasiva.</strong></p><p>Más que una herramienta, es una forma concreta de trabajar la musculatura: combina la profundidad de descompresión, la frecuencia y la seguridad con aplicadores específicos para cada músculo y protocolos sencillos de aplicar.</p><p>Para ello contamos con la <strong>MD3</strong>, el equipo diseñado para aplicar de forma controlada esta descompresión pulsada. La utilizamos en <strong>recuperación muscular, readaptación deportiva y relajación muscular.</strong></p>',
  },
  {
    slug: 'laser-alta-potencia', nombre: 'Láser de alta potencia', titulo: 'Láser de alta potencia', tarjeta: 'Láser de alta potencia',
    eyebrow: 'Reduce el dolor y la inflamación y acelera la recuperación del tejido',
    img: 'laser.webp', alt: 'Aplicación de láser de alta potencia en la espalda',
    texto: '<p>La laserterapia o fotobiomodulación es una modalidad de tratamiento no invasivo, seguro y efectivo donde <strong>se emplean longitudes de onda de luz específicas para aliviar el dolor, reducir la inflamación, y estimular la cicatrización de heridas y curación de tejidos blandos.</strong></p><p>Durante este proceso la luz láser infrarroja interactúa con los tejidos a nivel celular permitiendo la regeneración de los tejidos dañados. Estos efectos se producen cuando los fotones del láser son absorbidos por los cromóforos de los tejidos, aumentando la circulación e incrementando el aporte de agua, oxígeno y nutrientes al área dañada.</p><p>Se crea un entorno de curación óptimo que reduce la inflamación, los espasmos musculares, la rigidez y el dolor. A medida que la zona afectada recupera su normalidad, la función es restaurada y el dolor aliviado.</p>',
    nota: 'Para la aplicación de esta técnica tenemos el mejor láser de alta potencia del mercado.',
  },
  {
    slug: 'sistema-super-inductivo', nombre: 'Sistema Super Inductivo (BTL SIS)',
    titulo: 'Sistema Super Inductivo (BTL SIS)', tarjeta: 'Sistema Super Inductivo (BTL SIS)',
    eyebrow: 'Campo magnético de alta intensidad para el dolor, la movilidad y la fuerza',
    img: 'sis.webp', alt: 'Equipo BTL Sistema Super Inductivo',
    texto: '<p>BTL, fabricante de dispositivos médicos con más de 20 años de experiencia ha desarrollado un dispositivo de innovadora tecnología completamente nuevo que utiliza un campo electromagnético de alta intensidad y un amplio rango de frecuencias para tratar todo el aparato musculoesquelético.</p><p>El S.S.I. proporciona un <strong>alivio inmediato del dolor para diversas patologías indicado tanto a estados agudos como crónicos provocando gran disminución del dolor a consecuencia de las distintas frecuencias y modulaciones de la amplitud.</strong> A través de esta acción el S.S.I. es capaz de actuar en el dolor usando la teoría de dolor opioides endógena, la del dolor de control de puerta y la teoría de dolor de patrón periférico.</p><p>Además del fuerte efecto analgésico, también produce movilización conjunta, consolidación de fracturas, mioestimulación y reducción de la espasticidad.</p>',
    nota: 'Una de las últimas adquisiciones en nuestro centro y que nos está resultando muy útil.',
  },
  {
    slug: 'diatermia', nombre: 'Diatermia T-Care', titulo: 'Diatermia T-Care', tarjeta: 'Diatermia T-CARE',
    eyebrow: 'Calor profundo para regenerar el tejido y aliviar el dolor',
    img: 'diatermia.webp', alt: 'Equipo de diatermia T-Care',
    texto: '<p>La termoterapia endógena tiene un efecto dentro de los tejidos biológicos, activando la reparación natural y los procesos antiinflamatorios desde el interior. <strong>La tecarterapia es capaz de reducir significativamente el tiempo de recuperación y rehabilitación, porque estimula la activación de todos los procesos naturales del cuerpo.</strong></p><p>Todo esto gracias a la aplicación de la corriente de radiofrecuencia que provoca una reacción termal en los tejidos que estimula la respuesta al calentamiento natural con efectos inmediatos antiinflamatorios y analgésicos en los músculos, tendones, cartílagos o ligamentos de huesos.</p><p>Combinando el trabajo manual del terapeuta con la tecnología TCare, es posible tratar efectivamente la mayoría de los desordenes del sistema locomotor.</p>',
    nota: 'El incremento en la hiperemia termal y la vascularización obtenida con el TCare facilita la reducción del dolor y el sudado, el rango de movimiento se recupera más rápido.',
  },
  {
    slug: 'winback', nombre: 'BACK 3TX - Winback®', titulo: 'BACK 3TX - Winback<sup>®</sup>', tarjeta: 'BACK 3TX -<br>Winback<sup>®</sup>',
    eyebrow: 'Tecarterapia para acelerar la recuperación desde la primera sesión',
    img: 'winback.webp', alt: 'Tecarterapia Winback BACK 3TX aplicada en la espalda',
    texto: '<p><strong>Tecarterapia multifrecuencia que combina en un solo tratamiento tres corrientes: TECAR, Hi-EMS y Hi-TENS.</strong> Una solución todo en uno para tratar incluso las patologías más complejas.</p><p><strong>TECAR (alta frecuencia):</strong> corriente dinámica de entre 300 kHz y 1 MHz que, según el principio del Dr. D’Arsonval, provoca un flujo de iones mediante rápidas oscilaciones eléctricas, aumentando el intercambio intra y extracelular y generando un efecto diatérmico en el tejido. Bioestimulación celular, alivio del dolor y diatermia.</p><p><strong>Hi-EMS (media frecuencia):</strong> corriente modulada que estimula los músculos superficiales y profundos. A diferencia de la electroestimulación clásica, consigue una contracción casi indolora. Reclutamiento muscular, vascularización y drenaje.</p><p><strong>Hi-TENS (baja frecuencia):</strong> mejora en gran medida la eficacia de la TENS clásica al combinarla con los efectos diatérmicos de la TECAR. Alivio inmediato del dolor agudo, alivio a largo plazo del dolor crónico, control de la inflamación y defibrosis.</p>',
  },
  {
    slug: 'tdcs', nombre: 'TDCS Estimulación Transcraneal', titulo: 'TDCS Estimulación Transcraneal', tarjeta: 'TDCS<br>Estimulación Transcraneal',
    eyebrow: 'Estimulación cerebral no invasiva como apoyo al tratamiento del dolor',
    img: 'tdcs.webp', alt: 'Gorro de estimulación transcraneal TDCS',
    texto: '<p><strong>Técnica de Neuromodulación cerebral NO invasiva e indolora que aplica una corriente galvánica a baja intensidad sobre el cuero cabelludo con el objetivo de estimular áreas específicas del cerebro produciendo una alteración del potencial de membrana de la neurona dependiendo de su polaridad.</strong></p><p>En definitiva favorece la neuroplasticidad cerebral en la zona de aplicación favoreciendo la mejora clínica de múltiples patologías.</p><p><strong>Es una técnica No invasiva, No dolorosa, que reduce el consumo de fármacos, acelera los tiempos de recuperación, es capaz de combinarse con otras técnicas a su vez</strong> y que dispone de más de 6600 artículos científicos publicados que evidencian su eficacia.</p>',
  },
  {
    slug: 'servicios-medicos', nombre: 'Neurocirujía / Servicios Médicos', titulo: 'Neurocirujía / Servicios Médicos', tarjeta: 'Neurocirujía/ Servicios Médicos',
    eyebrow: 'Valoración médica especializada coordinada con tu tratamiento de fisioterapia',
    img: 'servicios-medicos.webp', alt: 'Médico de la clínica con fonendoscopio',
    texto: '<p>En este centro contamos con médico para realizar distintas labores de su competencia como la <strong>infiltración ecoguiada de ácido hialurónico, corticoides, PRP, drenajes percutáneos ecoguiados,</strong> etc.</p>',
  },
  {
    slug: 'readapt-sport', nombre: 'READAPT SPORT', titulo: 'READAPT SPORT', tarjeta: 'READAPT SPORT',
    eyebrow: 'Readaptación físico-deportiva para volver más fuerte y mejor preparado',
    img: 'espacio-gimnasio.webp', tarjetaImg: 'readapt-tarjeta.webp', alt: 'Zona de entrenamiento de READAPT SPORT',
    texto: '<p><strong>READAPT SPORT es nuestro servicio de readaptación físico-deportiva, pensado para acompañarte en la puesta a punto, la vuelta al deporte o la mejora de tu condición física.</strong></p><p>Diseñamos entrenamientos personales adaptados a ti, a tus objetivos y a tu momento, para que avances de forma segura y vuelvas a disfrutar del movimiento al máximo.</p><p>Conoce más en: Instagram: <a href="https://www.instagram.com/readaptsport/" target="_blank" rel="noopener">@ReadaptSport</a> Facebook: <a href="https://www.facebook.com/" target="_blank" rel="noopener">Readapt-Sport</a></p>',
  },
  {
    slug: 'regenera-t', nombre: 'REGENERA-T®', titulo: 'REGENERA-T<sup>®</sup>', tarjeta: 'REGENERA-T<sup>®</sup>',
    eyebrow: 'Salud avanzada y longevidad: siéntete bien hoy, cuídate para mañana',
    img: 'regenera-foto.webp', tarjetaImg: 'regenera-tarjeta.webp', alt: 'Cámaras hiperbáricas de Regenera-T',
    texto: '<p><strong>Regenera-T<sup>®</sup> es nuestro servicio de salud avanzada enfocado en ayudarte a sentirte mejor, rendir mejor y cuidar tu bienestar a largo plazo.</strong></p><p>Un enfoque integral que combina optimización, biohacking, longevidad y antiedad para potenciar tu salud y ayudarte a sacar el máximo partido a tu cuerpo en cada etapa.</p><p>Conoce más en: Instagram: <a href="https://www.instagram.com/regenerat_ceuta/" target="_blank" rel="noopener">@RegeneraT_ceuta</a> Facebook: <a href="https://www.facebook.com/" target="_blank" rel="noopener">Regenera-T</a></p>',
  },
];

// Orden de las tarjetas en inicio (como la web actual)
export const ORDEN_INICIO = ['terapia-manual', 'osteopatia', 'induccion-miofascial', 'ecografia', 'electrolisis-percutanea', 'neuromodulacion-percutanea', 'puncion-seca', 'ondas-de-choque', 'muscle-decompression', 'laser-alta-potencia', 'sistema-super-inductivo', 'diatermia', 'winback', 'tdcs', 'servicios-medicos', 'readapt-sport', 'regenera-t'];
// Orden de los bloques en la página de servicios (alternan foto izquierda / derecha)
export const ORDEN_SERVICIOS = ['terapia-manual', 'osteopatia', 'induccion-miofascial', 'ecografia', 'electrolisis-percutanea', 'neuromodulacion-percutanea', 'puncion-seca', 'laser-alta-potencia', 'sistema-super-inductivo', 'ondas-de-choque', 'muscle-decompression', 'winback', 'diatermia', 'tdcs', 'servicios-medicos', 'readapt-sport', 'regenera-t'];

export const servicio = (slug: string) => SERVICIOS.find((s) => s.slug === slug)!;

// Enlaces del pie (nombres de la web actual) a su bloque en /servicios/
export const PIE_SERVICIOS: [string, string][] = [
  ['Ecografía', 'ecografia'], ['Fisioterapia Convencional', 'terapia-manual'], ['EPI', 'electrolisis-percutanea'], ['K-Láser', 'laser-alta-potencia'],
  ['Diatermia', 'diatermia'], ['SIS', 'sistema-super-inductivo'], ['Osteopatía', 'osteopatia'], ['Fisioterapia Invasiva', 'puncion-seca'],
  ['NMP', 'neuromodulacion-percutanea'], ['Inducción Miofascial', 'induccion-miofascial'], ['Servicios Médicos', 'servicios-medicos'], ['Readaptación Física', 'readapt-sport'],
];

export const ESPACIO = [
  { img: 'espacio-gimnasio.webp', alt: 'Gimnasio de readaptación con césped artificial y material de entrenamiento' },
  { img: 'espacio-recepcion.webp', alt: 'Recepción de la clínica' },
  { img: 'espacio-sala-1.webp', alt: 'Sala de tratamiento con camilla' },
  { img: 'espacio-sala-2.webp', alt: 'Sala de tratamiento con camilla y ecógrafo' },
  { img: 'espacio-despacho.webp', alt: 'Despacho de valoración' },
];

export const ZONAS = [
  { titulo: 'Cabeza y cuello', img: 'zona-cabeza-cuello.webp', items: ['Bruxismo', 'Cefaleas', 'Cervicalgias', 'Cervicobraquialgias', 'Whyplash/Latigazo cervical', 'Neuralgia de Arnold', 'Neuralgia del trigémino', 'Parálisis facial', 'Tortícolis', 'Síndrome desfiladeros'] },
  { titulo: 'Hombro, codo y mano', img: 'zona-hombro-codo-mano.webp', items: ['Epicondilopatías', 'Epitrocleopatías', 'Capsulitis retráctil/hombro congelado', 'Tendinopatías manguito rotador', 'Fracturas/edemas óseos', 'Artrosis', 'Luxaciones', 'Esguinces', 'Algoneurodistrofia de Südeck', "D'Quervain", 'Roturas musculares'] },
  { titulo: 'Espalda/ Columna', img: 'zona-espalda.webp', items: ['Cervicalgias', 'Escoliosis', 'Hernias de disco', 'Dorsalgias', 'Lumbalgias', 'Lumbociática', 'Fracturas/edemas óseos'] },
  { titulo: 'Pelvis y cadera', img: 'zona-pelvis-cadera.webp', items: ['Artropatías de cadera', 'Bursitis trocantéreas', 'Pubalgia', 'Fracturas/edemas óseos', 'Roturas musculares'] },
  { titulo: 'Pierna, rodilla y pie', img: 'zona-pierna-rodilla-pie.webp', items: ['Artrosis de rodilla', 'Condropatías', 'Esguinces de rodilla y tobillo', 'Meniscopatías', 'Rotura de ligamentos cruzados', 'Tendinopatías rotulianas', 'Tennis leg', 'Rodilla del corredor', 'Bursitis Anserina', 'Pata de ganso', 'Algoneurodistrofia de Südeck', 'Enfermedad de Sever', 'Fascitis plantar', 'Espolón calcáneo', 'Metatarsalgias', 'Neuroma de Morton', 'Tendinopatías tendón Aquiles', 'Fracturas/edemas óseos', 'Roturas musculares'] },
  { titulo: 'Readaptación física', img: 'zona-readaptacion.webp', items: ['Fracturas', 'Cicatrices', 'Luxaciones', 'Rotura muscular', 'Edema óseo'] },
];

export const PASOS = [
  { titulo: 'Escuchamos tu caso', texto: 'Conocemos tus molestias, tus antecedentes y<br>cómo afectan a tu día a día.' },
  { titulo: 'Realizamos una valoración completa', texto: 'Analizamos el origen del problema, no solo la zona<br>donde aparece el dolor.' },
  { titulo: 'Diseñamos tu tratamiento', texto: 'Combinamos las técnicas más adecuadas según<br>tus necesidades y objetivos.' },
  { titulo: 'Acompañamos tu evolución', texto: 'Revisamos tus avances y adaptamos el tratamiento<br>durante todo el proceso.' },
];

export const VENTAJAS = [
  { titulo: 'Experiencia<br>clínica', texto: 'Fisioterapeutas, osteópatas, readaptadores y preparadores físicos trabajando juntos.', icono: 'estrellas' },
  { titulo: 'Equipo<br>multidisciplinar', texto: 'Fisioterapeutas, osteópatas, readaptadores y preparadores físicos trabajando juntos.', icono: 'puzzle' },
  { titulo: 'Formación<br>continua', texto: 'Siempre al día para ofrecer tratamientos eficaces y actuales.', icono: 'grafica' },
  { titulo: 'Atención<br>personalizada', texto: 'Cada tratamiento se adapta a la lesión, los objetivos y el ritmo de recuperación de cada paciente.', icono: 'chat' },
];

export const EQUIPO = [
  { nombre: 'Rafael Atencia', cargo: 'Fisioterapeuta / Osteópata<br><strong>CEO</strong>', img: 'equipo-rafael-atencia.webp' },
  { nombre: 'Antonio Vallejo', cargo: 'Fisioterapeuta/ Preparador Físico', img: 'equipo-antonio-vallejo.webp' },
  { nombre: 'Pablo J. Pérez', cargo: 'Fisioterapeuta', img: 'equipo-pablo-perez.webp' },
  { nombre: 'Nacho Atencia', cargo: 'Fisioterapeuta', img: 'equipo-nacho-atencia.webp' },
  { nombre: 'Antonio Pasamar', cargo: 'Preparador Físico', img: 'equipo-antonio-pasamar.webp' },
  { nombre: 'Javier Espinosa', cargo: 'Preparador Físico', img: 'equipo-javier-espinosa.webp' },
  { nombre: 'Jorge García', cargo: 'Preparador Físico', img: 'equipo-jorge-garcia.webp' },
  { nombre: 'Ignacio Torres', cargo: 'Preparador Físico', img: 'equipo-ignacio-torres.webp' },
  { nombre: 'Tamara Ortíz', cargo: 'Preparadora Física', img: 'equipo-tamara-ortiz.webp' },
  { nombre: 'María Conejo', cargo: 'Preparadora Física', img: 'equipo-maria-conejo.webp' },
  { nombre: 'Verónica Rey', cargo: 'Auxiliar', img: 'equipo-veronica-rey.webp' },
  { nombre: 'Isabel Ruiz', cargo: 'Auxiliar', img: 'equipo-isabel-ruiz.webp' },
  { nombre: 'África Ramírez', cargo: 'Auxiliar', img: 'equipo-africa-ramirez.webp' },
  { nombre: 'Ana León', cargo: 'Recepcionista', img: 'equipo-ana-leon.webp' },
  { nombre: 'María Lamorena', cargo: 'Recepcionista', img: 'equipo-maria-lamorena.webp' },
];
