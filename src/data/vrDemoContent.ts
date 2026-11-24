import type {
  ClassroomPanelId,
  ClassroomScenarioId,
  PcComponentId,
  WebElementId,
} from '../three/classroomSceneBuilder';

export interface VrScenarioDefinition {
  id: ClassroomScenarioId;
  number: string;
  title: string;
  shortDesc: string;
  accent: string;
}

export interface ClassroomPanelDetail {
  id: ClassroomPanelId;
  title: string;
  areaLabel: string;
  description: string;
  functionality: string;
  targetScenario: ClassroomScenarioId;
  ctaLabel: string;
}

/* =========================================================================
 * A. DESARROLLO WEB — CONSTRUYE UNA PÁGINA (4 ELEMENTOS + EJERCICIO)
 * ========================================================================= */
export interface WebElementInfo {
  id: WebElementId;
  name: string;
  shortLabel: string;
  tag: string;
  colorHex: string;
  summary: string;
  explanation: string;
  htmlExample: string;
}

export interface WebQuizQuestion {
  id: string;
  prompt: string;
  correctElementId: WebElementId;
  explanation: string;
}

/* =========================================================================
 * B. INTELIGENCIA ARTIFICIAL — APRENDE CON UN ASISTENTE (3 CONSULTAS)
 * ========================================================================= */
export interface AiAssistantQuery {
  id: string;
  question: string;
  answer: string;
  example: string;
  activity: {
    prompt: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

/* =========================================================================
 * C. CIBERSEGURIDAD — IDENTIFICA EL PHISHING (CORREOS FICTICIOS)
 * ========================================================================= */
export interface PhishingSignal {
  id: string;
  title: string;
  detail: string;
  type: 'alert' | 'safe';
}

export interface PhishingEmailCase {
  id: string;
  label: string;
  senderName: string;
  senderEmail: string;
  subject: string;
  bodyParts: { text: string; cueType?: 'alert' | 'safe' }[];
  simulatedLinkText: string | null;
  simulatedLinkDestination: string | null;
  isSuspicious: boolean;
  signals: PhishingSignal[];
  recommendations: string[];
}

/* =========================================================================
 * D. EXPLORACIÓN 3D — COMPONENTES DE UN ORDENADOR (4 COMPONENTES + EJERCICIO)
 * ========================================================================= */
export interface PcComponentInfo {
  id: PcComponentId;
  name: string;
  shortName: string;
  functionTitle: string;
  explanation: string;
  everydayExample: string;
  colorHex: string;
}

export interface PcQuizQuestion {
  id: string;
  prompt: string;
  correctComponentId: PcComponentId;
  explanation: string;
}

export const VR_SCENARIOS: VrScenarioDefinition[] = [
  {
    id: 'classroom',
    number: '01',
    title: 'Aula virtual',
    shortDesc: 'Vista general del Aula TechLearn 360 con acceso a las 4 demostraciones.',
    accent: '#06B6D4',
  },
  {
    id: 'webdev',
    number: '02',
    title: 'Desarrollo web',
    shortDesc: 'Construye una página: cabecera, navegación, contenido y pie con ejercicio final.',
    accent: '#2563EB',
  },
  {
    id: 'ai',
    number: '03',
    title: 'Inteligencia artificial',
    shortDesc: 'Aprende con un asistente local mediante 3 preguntas guiadas y comprobación.',
    accent: '#7C3AED',
  },
  {
    id: 'cybersecurity',
    number: '04',
    title: 'Ciberseguridad',
    shortDesc: 'Identifica correos de phishing ficticios, analiza señales y revisa consejos.',
    accent: '#06B6D4',
  },
  {
    id: 'explorer3d',
    number: '05',
    title: 'Exploración 3D',
    shortDesc: 'Conoce los 4 componentes de un ordenador en 3D y completa el reto final.',
    accent: '#3B82F6',
  },
];

export const CLASSROOM_PANELS: Record<ClassroomPanelId, ClassroomPanelDetail> = {
  central: {
    id: 'central',
    title: 'Panel central · TechLearn 360',
    areaLabel: 'Bienvenida y navegación del aula',
    description:
      'Punto de orientación del Aula TechLearn 360 con acceso directo a las cuatro demostraciones educativas prácticas.',
    functionality:
      'Haz clic en cualquiera de los paneles holográficos de la sala o selecciona un módulo en la barra inferior.',
    targetScenario: 'classroom',
    ctaLabel: 'Ver vista general del aula',
  },
  'web-panel': {
    id: 'web-panel',
    title: 'Panel de desarrollo web',
    areaLabel: 'Construye una página paso a paso',
    description:
      'Explora las cuatro partes básicas de cualquier página web —cabecera, navegación, contenido principal y pie— con código HTML sencillo.',
    functionality:
      'Selecciona cada parte en 3D o en el esquema y completa un ejercicio final de identificación.',
    targetScenario: 'webdev',
    ctaLabel: 'Entrar en Desarrollo web',
  },
  'ai-panel': {
    id: 'ai-panel',
    title: 'Panel de inteligencia artificial',
    areaLabel: 'Aprende con un asistente virtual local',
    description:
      'Interactúa con un asistente educativo preparado con tres preguntas clave sobre inteligencia artificial y modelos de lenguaje.',
    functionality:
      'Cada consulta incluye una explicación clara, un ejemplo práctico y una pregunta breve de comprobación.',
    targetScenario: 'ai',
    ctaLabel: 'Entrar en Inteligencia artificial',
  },
  'cyber-panel': {
    id: 'cyber-panel',
    title: 'Panel de ciberseguridad',
    areaLabel: 'Identifica el phishing en casos ficticios',
    description:
      'Analiza correos electrónicos simulados con datos ficticios para decidir si son legítimos o sospechosos.',
    functionality:
      'Recibe corrección inmediata, señales resaltadas, recomendaciones prácticas y más ejemplos.',
    targetScenario: 'cybersecurity',
    ctaLabel: 'Entrar en Ciberseguridad',
  },
  'ar-panel': {
    id: 'ar-panel',
    title: 'Panel de exploración 3D y RA',
    areaLabel: 'Conoce los componentes de un ordenador',
    description:
      'Inspecciona un ordenador en 3D con cuatro piezas seleccionables: procesador, memoria RAM, almacenamiento y placa base.',
    functionality:
      'Rota y acerca el modelo libremente, consulta la función de cada pieza y resuelve el reto final.',
    targetScenario: 'explorer3d',
    ctaLabel: 'Entrar en Exploración 3D',
  },
};

/* =========================================================================
 * DATOS A: DESARROLLO WEB
 * ========================================================================= */
export const WEB_DEV_ELEMENTS: WebElementInfo[] = [
  {
    id: 'header',
    name: 'Cabecera',
    shortLabel: 'Header · Cabecera',
    tag: '<header>',
    colorHex: '#2563EB',
    summary: 'Parte superior que presenta el sitio web.',
    explanation:
      'Es lo primero que ve una persona al entrar en una página. Suele incluir el nombre del proyecto, el logotipo y un mensaje breve de bienvenida.',
    htmlExample: `<header>\n  <h1>TechLearn 360</h1>\n  <p>Aprende tecnología paso a paso</p>\n</header>`,
  },
  {
    id: 'nav',
    name: 'Navegación',
    shortLabel: 'Nav · Menú',
    tag: '<nav>',
    colorHex: '#06B6D4',
    summary: 'Menú con enlaces para moverse por la web.',
    explanation:
      'Reúne los enlaces principales (como Inicio, Cursos o Contacto) para que el usuario pueda ir de una sección a otra sin perderse.',
    htmlExample: `<nav>\n  <a href="#inicio">Inicio</a>\n  <a href="#cursos">Cursos</a>\n  <a href="#contacto">Contacto</a>\n</nav>`,
  },
  {
    id: 'content',
    name: 'Contenido principal',
    shortLabel: 'Main · Contenido',
    tag: '<main>',
    colorHex: '#7C3AED',
    summary: 'Zona central con la información más importante.',
    explanation:
      'Aquí se muestra lo esencial de la página: textos, imágenes, vídeos o ejercicios. Cada página debe tener un único bloque principal claro.',
    htmlExample: `<main>\n  <h2>Curso de diseño web</h2>\n  <p>Crea tu primera página en 4 pasos.</p>\n</main>`,
  },
  {
    id: 'footer',
    name: 'Pie de página',
    shortLabel: 'Footer · Pie',
    tag: '<footer>',
    colorHex: '#475569',
    summary: 'Cierre inferior con contacto y avisos.',
    explanation:
      'Aparece al final de la página y guarda información útil de cierre, como el correo de contacto, el año de derechos y el aviso legal.',
    htmlExample: `<footer>\n  <p>© TechLearn 360 · Aviso legal</p>\n</footer>`,
  },
];

export const WEB_DEV_QUIZ_QUESTIONS: WebQuizQuestion[] = [
  {
    id: 'q-header',
    prompt: '¿Qué parte coloca el logotipo y el título principal al inicio de la página?',
    correctElementId: 'header',
    explanation:
      'La cabecera (<header>) identifica la web nada más abrirla con su nombre y logotipo.',
  },
  {
    id: 'q-nav',
    prompt: '¿En qué bloque se colocan los enlaces «Inicio», «Cursos» y «Contacto»?',
    correctElementId: 'nav',
    explanation:
      'La navegación (<nav>) agrupa los enlaces para desplazarse entre secciones.',
  },
  {
    id: 'q-content',
    prompt: '¿Qué elemento contiene el artículo, ejercicio o información central de la página?',
    correctElementId: 'content',
    explanation:
      'El contenido principal (<main>) guarda la información central que el visitante viene a consultar.',
  },
  {
    id: 'q-footer',
    prompt: '¿Dónde suelen situarse los datos de contacto y los enlaces legales al final?',
    correctElementId: 'footer',
    explanation:
      'El pie de página (<footer>) cierra el documento con avisos legales y datos de contacto.',
  },
];

/* =========================================================================
 * DATOS B: INTELIGENCIA ARTIFICIAL
 * ========================================================================= */
export const AI_ASSISTANT_QUERIES: AiAssistantQuery[] = [
  {
    id: 'que-es-ia',
    question: '¿Qué es la inteligencia artificial?',
    answer:
      'La inteligencia artificial (IA) es un conjunto de programas capaces de analizar información, reconocer patrones y ayudar a tomar decisiones o generar respuestas útiles, de forma parecida a como lo haría una persona en tareas concretas.',
    example:
      'Ejemplo cotidiano: cuando una app traduce una frase a otro idioma al instante o detecta automáticamente correos de spam en tu bandeja de entrada.',
    activity: {
      prompt: 'Según la explicación, ¿qué hace principalmente un sistema de inteligencia artificial?',
      options: [
        'Reconoce patrones en datos para realizar tareas concretas de apoyo.',
        'Piensa y siente exactamente igual que un ser humano en cualquier situación.',
        'Solo sirve para fabricar robots físicos industriales.',
      ],
      correctIndex: 0,
      explanation:
        'Correcto: la IA detecta patrones en datos para resolver tareas concretas (como traducir, resumir o clasificar), sin tener conciencia humana.',
    },
  },
  {
    id: 'como-ayuda-aprender',
    question: '¿Cómo puede ayudarme a aprender?',
    answer:
      'Un asistente con IA puede adaptarse a tu ritmo: te explica conceptos difíciles con palabras sencillas, propone ejemplos aplicados a tu trabajo o estudios y te plantea ejercicios para comprobar si lo has entendido.',
    example:
      'Ejemplo práctico: si estás estudiando ciberseguridad, puedes pedirle «Explícame qué es una contraseña segura con un ejemplo fácil y hazme 2 preguntas de práctica».',
    activity: {
      prompt: '¿Cuál es una forma eficaz de usar la IA para aprender un tema nuevo?',
      options: [
        'Copiar una respuesta sin leerla ni comprobarla.',
        'Pedir explicaciones sencillas, ejemplos prácticos y preguntas de repaso.',
        'Evitar darle contexto sobre tu nivel o lo que necesitas.',
      ],
      correctIndex: 1,
      explanation:
        'Correcto: pedir explicaciones claras, ejemplos y preguntas de práctica te convierte en participante activo y mejora la comprensión.',
    },
  },
  {
    id: 'que-es-llm',
    question: '¿Qué es un modelo de lenguaje?',
    answer:
      'Un modelo de lenguaje es un tipo de inteligencia artificial entrenado con grandes cantidades de texto para comprender preguntas escritas y redactar respuestas coherentes, resúmenes, traducciones o ejemplos de código.',
    example:
      'Ejemplo práctico: cuando escribes una duda sobre HTML y el asistente redacta una explicación paso a paso adaptada a principiantes.',
    activity: {
      prompt: '¿Para qué está especialmente diseñado un modelo de lenguaje?',
      options: [
        'Para comprender y generar texto útil a partir de instrucciones escritas.',
        'Para sustituir la conexión a internet de un ordenador.',
        'Para garantizar siempre que no hace falta revisar ninguna información.',
      ],
      correctIndex: 0,
      explanation:
        'Correcto: un modelo de lenguaje procesa y genera texto, aunque siempre conviene revisar sus respuestas con criterio propio.',
    },
  },
];

/* =========================================================================
 * DATOS C: CIBERSEGURIDAD (CORREOS FICTICIOS .example)
 * ========================================================================= */
export const PHISHING_EMAIL_CASES: PhishingEmailCase[] = [
  {
    id: 'correo-urgente-ficticio',
    label: 'Ejemplo 1 · Aviso urgente de cuenta',
    senderName: 'Soporte Cuentas',
    senderEmail: 'alerta-seguridad@verificacion-cuenta-urgente.example',
    subject: 'URGENTE: Tu cuenta se bloqueará en 30 minutos',
    bodyParts: [
      { text: 'Estimado usuario, ', cueType: 'alert' },
      { text: 'hemos detectado un problema en su acceso. ' },
      { text: 'Debe confirmar su contraseña en menos de 30 minutos ', cueType: 'alert' },
      { text: 'o perderá todos sus archivos guardados. Pulse el botón inferior para validar sus datos.' },
    ],
    simulatedLinkText: 'Confirmar contraseña ahora',
    simulatedLinkDestination: 'http://acceso-externo-9921.example/pedir-clave',
    isSuspicious: true,
    signals: [
      {
        id: 'sig-sender-1',
        title: 'Remitente no oficial',
        detail:
          'La dirección «verificacion-cuenta-urgente.example» usa un dominio extraño que no pertenece a una entidad oficial.',
        type: 'alert',
      },
      {
        id: 'sig-urgency-1',
        title: 'Urgencia y amenaza de bloqueo',
        detail:
          'Exigir una acción en «30 minutos» busca que actúes con prisa sin pararte a comprobar el mensaje.',
        type: 'alert',
      },
      {
        id: 'sig-link-1',
        title: 'Enlace sin cifrado y solicitud de contraseña',
        detail:
          'El enlace simulado apunta a «http://...» (sin HTTPS) en una web ajena para robar tu clave.',
        type: 'alert',
      },
    ],
    recommendations: [
      'No hagas clic en enlaces de correos que meten prisa o piden contraseñas.',
      'Entra siempre escribiendo tú mismo la dirección oficial en el navegador.',
      'Activa la verificación en dos pasos (2FA) para proteger tus cuentas.',
    ],
  },
  {
    id: 'correo-legitimo-ficticio',
    label: 'Ejemplo 2 · Recordatorio de clase',
    senderName: 'Equipo TechLearn 360',
    senderEmail: 'formacion@techlearn360.example',
    subject: 'Nuevo ejercicio disponible en tu curso de ciberseguridad',
    bodyParts: [
      { text: 'Hola Marta, ', cueType: 'safe' },
      { text: 'ya tienes disponible la práctica semanal de seguridad en el correo electrónico. ' },
      {
        text: 'Puedes entrar desde tu área habitual cuando quieras. Nunca te pediremos tu contraseña por correo.',
        cueType: 'safe',
      },
    ],
    simulatedLinkText: null,
    simulatedLinkDestination: null,
    isSuspicious: false,
    signals: [
      {
        id: 'sig-sender-2',
        title: 'Remitente coherente',
        detail:
          'El dominio «techlearn360.example» coincide con la plataforma educativa esperada y no imita nombres raros.',
        type: 'safe',
      },
      {
        id: 'sig-tone-2',
        title: 'Sin urgencia artificial ni petición de claves',
        detail:
          'Se dirige por nombre propio, no amenaza con cierres y recuerda que nunca pide contraseñas.',
        type: 'safe',
      },
      {
        id: 'sig-nolink-2',
        title: 'Sin enlaces externos dudosos',
        detail:
          'Invita a acceder desde el área habitual en lugar de redirigir a formularios desconocidos.',
        type: 'safe',
      },
    ],
    recommendations: [
      'Aunque un correo parezca legítimo, comprueba siempre el dominio completo del remitente.',
      'Mantén el hábito de abrir tus servicios desde marcadores propios o la app oficial.',
    ],
  },
  {
    id: 'correo-premio-ficticio',
    label: 'Ejemplo 3 · Envío de paquete retenido',
    senderName: 'Mensajería Express',
    senderEmail: 'entregas-paquete@envio-rapido-pagos.example',
    subject: 'Paquete retenido: pague 1,95 € hoy para evitar devolución',
    bodyParts: [
      { text: 'Hola cliente, ', cueType: 'alert' },
      { text: 'su paquete #4419 está retenido en aduanas. ' },
      { text: 'Introduzca los datos de su tarjeta bancaria hoy mismo ', cueType: 'alert' },
      { text: 'para liberar la entrega urgente.' },
    ],
    simulatedLinkText: 'Pagar tasa y desbloquear envío',
    simulatedLinkDestination: 'http://pago-aduanas-ficticio.example/tarjeta',
    isSuspicious: true,
    signals: [
      {
        id: 'sig-card-3',
        title: 'Petición inesperada de datos bancarios',
        detail:
          'Solicitar un pequeño pago urgente con tarjeta es un engaño muy habitual para obtener los datos bancarios.',
        type: 'alert',
      },
      {
        id: 'sig-domain-3',
        title: 'Dominio genérico no verificado',
        detail:
          '«envio-rapido-pagos.example» no identifica a ninguna empresa de transporte real ni incluye detalles de un pedido tuyo.',
        type: 'alert',
      },
      {
        id: 'sig-link-3',
        title: 'Destino externo inseguro',
        detail:
          'El enlace simulado dirige a un dominio sin HTTPS diseñado para recoger datos de pago.',
        type: 'alert',
      },
    ],
    recommendations: [
      'Comprueba tus envíos solo desde la web donde hiciste la compra o la app de la empresa de reparto.',
      'Nunca introduzcas los datos de tu tarjeta desde un enlace recibido por correo o SMS inesperado.',
      'Marca este tipo de mensajes como correo no deseado (spam o phishing).',
    ],
  },
];

/* =========================================================================
 * DATOS D: EXPLORACIÓN 3D — 4 COMPONENTES DE UN ORDENADOR
 * ========================================================================= */
export const PC_COMPONENTS: PcComponentInfo[] = [
  {
    id: 'cpu',
    name: 'Procesador (CPU)',
    shortName: 'Procesador',
    functionTitle: 'El cerebro que calcula y ejecuta órdenes',
    explanation:
      'Se encarga de realizar las operaciones matemáticas y lógicas que hacen funcionar el sistema operativo y cada programa que abres.',
    everydayExample:
      'Es como el director de una cocina: lee cada receta (programa) y coordina qué paso se hace en cada instante.',
    colorHex: '#22D3EE',
  },
  {
    id: 'ram',
    name: 'Memoria RAM',
    shortName: 'Memoria RAM',
    functionTitle: 'Mesa de trabajo temporal ultrarrápida',
    explanation:
      'Guarda temporalmente los datos de las aplicaciones que tienes abiertas ahora mismo para que el procesador acceda a ellos al instante. Al apagar el equipo se vacía.',
    everydayExample:
      'Es como la mesa sobre la que colocas los cuadernos abiertos mientras estudias: cuanta más mesa tengas, más tareas puedes llevar a la vez.',
    colorHex: '#3B82F6',
  },
  {
    id: 'storage',
    name: 'Almacenamiento (SSD)',
    shortName: 'Almacenamiento',
    functionTitle: 'Archivo permanente de fotos, programas y documentos',
    explanation:
      'Conserva el sistema operativo, las aplicaciones y todos tus archivos de forma permanente, incluso cuando apagas el ordenador.',
    everydayExample:
      'Es como la estantería o archivador donde guardas tus carpetas para encontrarlas intactas al día siguiente.',
    colorHex: '#8B5CF6',
  },
  {
    id: 'motherboard',
    name: 'Placa base',
    shortName: 'Placa base',
    functionTitle: 'Tarjeta principal que conecta todas las piezas',
    explanation:
      'Es el circuito central donde se conectan el procesador, la memoria RAM, el almacenamiento y los puertos externos para que puedan comunicarse entre sí.',
    everydayExample:
      'Funciona como la red de carreteras y cables de una ciudad que une todos los edificios y reparte energía e información.',
    colorHex: '#38BDF8',
  },
];

export const PC_COMPONENT_QUIZ: PcQuizQuestion[] = [
  {
    id: 'pc-q-cpu',
    prompt: '¿Qué componente actúa como el «cerebro» que ejecuta las instrucciones de los programas?',
    correctComponentId: 'cpu',
    explanation:
      'El Procesador (CPU) ejecuta las instrucciones y coordina las operaciones del ordenador.',
  },
  {
    id: 'pc-q-ram',
    prompt: '¿Qué pieza guarda temporalmente los programas abiertos mientras trabajas y se vacía al apagar?',
    correctComponentId: 'ram',
    explanation:
      'La Memoria RAM es la memoria temporal de trabajo rápido para las aplicaciones activas.',
  },
  {
    id: 'pc-q-storage',
    prompt: '¿Dónde se guardan de forma permanente tus documentos, fotos y aplicaciones aunque apagues el equipo?',
    correctComponentId: 'storage',
    explanation:
      'El Almacenamiento (SSD) conserva todos tus archivos y el sistema operativo de forma permanente.',
  },
  {
    id: 'pc-q-motherboard',
    prompt: '¿Qué elemento conecta físicamente el procesador, la RAM y el almacenamiento para que se comuniquen?',
    correctComponentId: 'motherboard',
    explanation:
      'La Placa base es el circuito principal que interconecta y coordina todos los componentes.',
  },
];
