import type { PcComponentId, WebElementId } from './workDeskTypes';

export type DeskCategoryId =
  | 'webdev'
  | 'ai'
  | 'cybersecurity'
  | 'explorer3d'
  | 'progress'
  | 'tools';

export type ActivityId =
  | 'web-parts'
  | 'web-builder'
  | 'web-html-css'
  | 'ai-assistant'
  | 'cyber-phishing'
  | 'cyber-passwords'
  | 'cyber-risks'
  | 'exp-pc'
  | 'exp-mobile'
  | 'exp-network';

export interface DeskCategoryMeta {
  id: DeskCategoryId;
  title: string;
  shortTitle: string;
  description: string;
  workspaceIntro: string;
  accentHex: string;
  activityIds: ActivityId[];
}

export interface ActivityCatalogItem {
  id: ActivityId;
  categoryId: Exclude<DeskCategoryId, 'progress' | 'tools'>;
  title: string;
  shortDesc: string;
  presentation: string;
  instructions: string;
  maxScore: number;
}

export interface ActivityCompletionRecord {
  activityId: ActivityId;
  completed: boolean;
  score: number;
  maxScore: number;
  completedAtLabel: string;
}

export const DESK_CATEGORIES: DeskCategoryMeta[] = [
  {
    id: 'webdev',
    title: 'Desarrollo web',
    shortTitle: 'Desarrollo web',
    description: 'Estructura HTML, bloques visuales y estilos CSS con vista previa.',
    workspaceIntro:
      'Explora cómo se construye una página web moderna desde tres prácticas guiadas e interactivas.',
    accentHex: '#2563EB',
    activityIds: ['web-parts', 'web-builder', 'web-html-css'],
  },
  {
    id: 'ai',
    title: 'Inteligencia artificial',
    shortTitle: 'Inteligencia artificial',
    description: 'Asistente educativo local con conceptos, ejemplos y comprobación.',
    workspaceIntro:
      'Consulta conceptos clave de inteligencia artificial en modo local, revisa ejemplos claros y comprueba lo aprendido.',
    accentHex: '#7C3AED',
    activityIds: ['ai-assistant'],
  },
  {
    id: 'cybersecurity',
    title: 'Ciberseguridad',
    shortTitle: 'Ciberseguridad',
    description: 'Retos breves sobre phishing, contraseñas seguras y detección de riesgos.',
    workspaceIntro:
      'Entrena tus hábitos de seguridad digital resolviendo tres retos prácticos con corrección explicada.',
    accentHex: '#06B6D4',
    activityIds: ['cyber-phishing', 'cyber-passwords', 'cyber-risks'],
  },
  {
    id: 'explorer3d',
    title: 'Exploración 3D y RA',
    shortTitle: 'Exploración 3D y RA',
    description: 'Modelos 3D manipulables de ordenador, móvil y red informática.',
    workspaceIntro:
      'Inspecciona tres modelos tecnológicos directamente sobre la mesa 3D: gira, acerca, selecciona piezas y resuelve el reto.',
    accentHex: '#3B82F6',
    activityIds: ['exp-pc', 'exp-mobile', 'exp-network'],
  },
  {
    id: 'progress',
    title: 'Mi aprendizaje',
    shortTitle: 'Mi aprendizaje',
    description: 'Actividades completadas, progreso actual y resultados de ejercicios.',
    workspaceIntro:
      'Consulta tu avance general y los resultados obtenidos durante esta sesión en la mesa de trabajo.',
    accentHex: '#10B981',
    activityIds: [],
  },
  {
    id: 'tools',
    title: 'Herramientas',
    shortTitle: 'Herramientas',
    description: 'Bloc de notas, calculadora, recursos rápidos y ayuda de navegación.',
    workspaceIntro:
      'Utilidades integradas en tu mesa tecnológica para tomar apuntes, calcular y consultar guías rápidas.',
    accentHex: '#0EA5E9',
    activityIds: [],
  },
];

export const ACTIVITY_CATALOG: ActivityCatalogItem[] = [
  {
    id: 'web-parts',
    categoryId: 'webdev',
    title: 'Identificar las partes de una página HTML',
    shortDesc: 'Descubre cabecera, menú, contenido y pie y completa el ejercicio.',
    presentation:
      'Toda página web ordenada se divide en cuatro zonas principales que ayudan a orientarse a las personas y a los navegadores.',
    instructions:
      'Pulsa cada bloque en el esquema o sobre el modelo 3D de la mesa para leer su función y luego completa las 4 preguntas.',
    maxScore: 4,
  },
  {
    id: 'web-builder',
    categoryId: 'webdev',
    title: 'Construir una página con bloques visuales',
    shortDesc: 'Activa bloques, elige estilos y comprueba el resultado al instante.',
    presentation:
      'Antes de escribir código complejo, puedes diseñar la estructura de una página combinando bloques visuales y viendo el resultado en vivo.',
    instructions:
      'Añade los bloques esenciales a tu página, personaliza el título y el color, y pulsa «Comprobar mi página» para evaluar el resultado.',
    maxScore: 4,
  },
  {
    id: 'web-html-css',
    categoryId: 'webdev',
    title: 'Reconocer la función de HTML y CSS',
    shortDesc: 'Diferencia qué parte crea la estructura y cuál controla el diseño visual.',
    presentation:
      'HTML organiza el contenido (títulos, párrafos, botones) mientras que CSS define su aspecto visual (colores, fuentes, márgenes y diseño).',
    instructions:
      'Revisa el comparador visual guiado y decide si cada tarea corresponde a HTML o a CSS.',
    maxScore: 4,
  },
  {
    id: 'ai-assistant',
    categoryId: 'ai',
    title: 'Asistente educativo de inteligencia artificial',
    shortDesc: 'Explora 3 consultas preparadas con ejemplos y preguntas de comprensión.',
    presentation:
      'Este asistente funciona en modo local educativo (sin conexión a API externa) para explicarte los fundamentos de la IA de forma clara.',
    instructions:
      'Selecciona cada una de las 3 preguntas, lee la explicación y el ejemplo práctico, y responde su comprobación rápida.',
    maxScore: 3,
  },
  {
    id: 'cyber-phishing',
    categoryId: 'cybersecurity',
    title: 'Identificar un correo sospechoso (Phishing)',
    shortDesc: 'Analiza correos ficticios (.example) y detecta señales de engaño.',
    presentation:
      'El phishing imita mensajes urgentes o conocidos para engañar al usuario y obtener contraseñas o datos bancarios.',
    instructions:
      'Lee cada correo simulado (100 % ficticio y con enlaces inactivos) y decide si es legítimo o sospechoso.',
    maxScore: 3,
  },
  {
    id: 'cyber-passwords',
    categoryId: 'cybersecurity',
    title: 'Reconocer una contraseña segura',
    shortDesc: 'Compara claves reales ficticias y aprende qué criterios las protegen.',
    presentation:
      'Una contraseña robusta combina longitud suficiente, variedad de caracteres y evita datos personales o patrones predecibles.',
    instructions:
      'Revisa los criterios clave y elige la contraseña más segura en cada uno de los 3 casos prácticos.',
    maxScore: 3,
  },
  {
    id: 'cyber-risks',
    categoryId: 'cybersecurity',
    title: 'Detectar riesgos en una situación simulada',
    shortDesc: 'Evalúa escenas cotidianas de Wi-Fi público, USB y descargas.',
    presentation:
      'La seguridad diaria depende de reconocer pequeños riesgos habituales en oficinas, cafeterías o dispositivos compartidos.',
    instructions:
      'Lee cada situación simulada y elige la respuesta que mejor protege tus datos y tu equipo.',
    maxScore: 3,
  },
  {
    id: 'exp-pc',
    categoryId: 'explorer3d',
    title: 'Ordenador y componentes en 3D',
    shortDesc: 'Inspecciona procesador, RAM, almacenamiento y placa base sobre la mesa.',
    presentation:
      'Observa un ordenador abierto directamente sobre la mesa 3D para entender cómo colaboran sus cuatro piezas principales.',
    instructions:
      'Gira y acerca el modelo, pulsa cada componente en la mesa o en los botones y responde las 4 preguntas finales.',
    maxScore: 4,
  },
  {
    id: 'exp-mobile',
    categoryId: 'explorer3d',
    title: 'Dispositivo móvil y sensores RA',
    shortDesc: 'Descubre pantalla táctil, cámaras de profundidad y procesador móvil.',
    presentation:
      'Un smartphone integra en pocos milímetros sensores capaces de reconocer superficies reales y proyectar objetos 3D en realidad aumentada.',
    instructions:
      'Inspecciona las 3 zonas del móvil en el modelo 3D de la mesa y resuelve las 3 preguntas de comprobación.',
    maxScore: 3,
  },
  {
    id: 'exp-network',
    categoryId: 'explorer3d',
    title: 'Elementos de una red informática',
    shortDesc: 'Comprende router, antenas Wi-Fi y puertos cableados LAN en 3D.',
    presentation:
      'Una red local conecta ordenadores, móviles y visores a internet de forma ordenada y segura a través del router.',
    instructions:
      'Explora el router 3D sobre la mesa, selecciona cada elemento y completa las 3 preguntas prácticas.',
    maxScore: 3,
  },
];

/* =========================================================================
 * DESARROLLO WEB DATA
 * ========================================================================= */
export interface WebPartItem {
  id: WebElementId;
  name: string;
  tag: string;
  colorHex: string;
  explanation: string;
  htmlSnippet: string;
}

export const WEB_PARTS: WebPartItem[] = [
  {
    id: 'header',
    name: 'Cabecera',
    tag: '<header>',
    colorHex: '#2563EB',
    explanation:
      'Presenta la página en la parte superior con el logotipo, el nombre del sitio y el mensaje de bienvenida.',
    htmlSnippet: '<header>\n  <h1>Mi Proyecto</h1>\n</header>',
  },
  {
    id: 'nav',
    name: 'Navegación',
    tag: '<nav>',
    colorHex: '#06B6D4',
    explanation:
      'Agrupa los enlaces principales (Inicio, Cursos, Contacto) para que el usuario se desplace sin perderse.',
    htmlSnippet: '<nav>\n  <a href="#inicio">Inicio</a>\n  <a href="#cursos">Cursos</a>\n</nav>',
  },
  {
    id: 'content',
    name: 'Contenido principal',
    tag: '<main>',
    colorHex: '#7C3AED',
    explanation:
      'Concentra la información central de la vista: artículos, imágenes, tarjetas o ejercicios interactivos.',
    htmlSnippet: '<main>\n  <h2>Aprende HTML</h2>\n  <p>Contenido principal.</p>\n</main>',
  },
  {
    id: 'footer',
    name: 'Pie de página',
    tag: '<footer>',
    colorHex: '#475569',
    explanation:
      'Cierra el documento con los datos de contacto, créditos y enlaces legales o de privacidad.',
    htmlSnippet: '<footer>\n  <p>© TechLearn 360 · Contacto</p>\n</footer>',
  },
];

export const WEB_PARTS_QUIZ: {
  id: string;
  prompt: string;
  correctId: WebElementId;
  explanation: string;
}[] = [
  {
    id: 'wp-1',
    prompt: '¿Qué bloque muestra el título principal y el logotipo arriba de todo?',
    correctId: 'header',
    explanation: 'La cabecera (<header>) identifica la web desde el primer segundo.',
  },
  {
    id: 'wp-2',
    prompt: '¿Dónde se colocan los enlaces «Inicio», «Servicios» y «Contacto»?',
    correctId: 'nav',
    explanation: 'La navegación (<nav>) agrupa el menú de enlaces principales.',
  },
  {
    id: 'wp-3',
    prompt: '¿Qué zona guarda los textos, imágenes o actividades centrales de la página?',
    correctId: 'content',
    explanation: 'El contenido principal (<main>) aloja lo más relevante de cada vista.',
  },
  {
    id: 'wp-4',
    prompt: '¿Qué parte cierra la página con el aviso legal y el correo de contacto?',
    correctId: 'footer',
    explanation: 'El pie de página (<footer>) reúne cierre institucional y enlaces legales.',
  },
];

export const HTML_VS_CSS_QUESTIONS: {
  id: string;
  statement: string;
  answer: 'HTML' | 'CSS';
  explanation: string;
}[] = [
  {
    id: 'hc-1',
    statement: 'Crear un título principal, un párrafo de texto y un botón en la página.',
    answer: 'HTML',
    explanation: 'HTML define la estructura y los elementos de contenido de la página.',
  },
  {
    id: 'hc-2',
    statement: 'Cambiar el color de fondo a azul marino y redondear las esquinas de una tarjeta.',
    answer: 'CSS',
    explanation: 'CSS controla colores, bordes, tipografías y estilos visuales.',
  },
  {
    id: 'hc-3',
    statement: 'Organizar tres tarjetas en columnas que se adaptan automáticamente a móviles.',
    answer: 'CSS',
    explanation: 'La disposición visual y el diseño adaptable (Grid/Flexbox) pertenecen a CSS.',
  },
  {
    id: 'hc-4',
    statement: 'Añadir una lista de enlaces de navegación y un formulario de contacto.',
    answer: 'HTML',
    explanation: 'Los enlaces (<nav>, <a>) y formularios (<form>) forman parte del marcado HTML.',
  },
];

/* =========================================================================
 * INTELIGENCIA ARTIFICIAL DATA (LOCAL DEMO)
 * ========================================================================= */
export const AI_QUERIES = [
  {
    id: 'ai-q1',
    question: '¿Qué es la inteligencia artificial?',
    conceptTag: 'Concepto base',
    answer:
      'La inteligencia artificial (IA) es un conjunto de programas capaces de analizar datos, reconocer patrones y ayudar a resolver tareas concretas como traducir textos, resumir información o detectar spam.',
    example:
      'Ejemplo práctico: cuando un filtro de correo identifica automáticamente mensajes sospechosos analizando palabras y remitentes frecuentes.',
    checkPrompt: '¿Cuál describe mejor cómo trabaja un sistema de IA?',
    options: [
      'Detecta patrones en datos para realizar tareas concretas de apoyo.',
      'Tiene emociones humanas propias y no necesita datos previos.',
      'Solo funciona dentro de robots físicos industriales.',
    ],
    correctIndex: 0,
    explanation:
      'Exacto: la IA aprende patrones estadísticos a partir de datos para asistir en tareas específicas.',
  },
  {
    id: 'ai-q2',
    question: '¿Cómo puede ayudarme a aprender?',
    conceptTag: 'Aplicación educativa',
    answer:
      'Un asistente con IA adapta la explicación a tu nivel, propone ejemplos cotidianos relacionados con tu objetivo y te plantea ejercicios breves para comprobar si has comprendido el tema.',
    example:
      'Ejemplo práctico: pedirle «Explícame qué hace la memoria RAM con una comparación sencilla y hazme 2 preguntas de repaso».',
    checkPrompt: '¿Qué práctica aprovecha mejor la IA al estudiar?',
    options: [
      'Copiar respuestas sin leerlas ni contrastarlas.',
      'Pedir explicaciones paso a paso, ejemplos aplicados y ejercicios de práctica.',
      'Hacer preguntas muy vagas sin explicar qué necesitas.',
    ],
    correctIndex: 1,
    explanation:
      'Correcto: usar la IA como guía activa con ejemplos y repaso mejora la comprensión real.',
  },
  {
    id: 'ai-q3',
    question: '¿Qué es un modelo de lenguaje?',
    conceptTag: 'Modelos modernos',
    answer:
      'Un modelo de lenguaje es un tipo de IA entrenado con grandes colecciones de texto para interpretar preguntas escritas y generar respuestas claras, resúmenes, traducciones o ejemplos de código.',
    example:
      'Ejemplo práctico: escribir una duda sobre etiquetas HTML y recibir una explicación estructurada con un pequeño ejemplo de código.',
    checkPrompt: '¿Para qué está diseñado un modelo de lenguaje?',
    options: [
      'Para comprender y redactar texto coherente a partir de instrucciones escritas.',
      'Para sustituir el hardware del ordenador.',
      'Para funcionar sin necesidad de verificar nunca sus respuestas.',
    ],
    correctIndex: 0,
    explanation:
      'Correcto: procesa y redacta texto útil, aunque siempre debemos revisar la información con criterio propio.',
  },
];

/* =========================================================================
 * CIBERSEGURIDAD DATA (3 RETOS BREVES)
 * ========================================================================= */
export const CYBER_PHISHING_CASES = [
  {
    id: 'ph-1',
    label: 'Correo 1 · Aviso urgente ficticio',
    sender: 'Soporte Cuentas <alerta@verificacion-urgente.example>',
    subject: 'URGENTE: Tu cuenta se cerrará en 30 minutos',
    body: 'Estimado usuario, confirma tu contraseña ahora en http://acceso-externo-99.example/clave o perderás todos tus datos.',
    isSuspicious: true,
    signals: [
      'Dominio del remitente extraño (.example no oficial).',
      'Presión artificial («en 30 minutos») para que no pienses.',
      'Enlace sin cifrado HTTP que pide tu contraseña.',
    ],
  },
  {
    id: 'ph-2',
    label: 'Correo 2 · Recordatorio de clase ficticio',
    sender: 'Equipo TechLearn 360 <formacion@techlearn360.example>',
    subject: 'Tienes disponible el resumen de la semana',
    body: 'Hola Marta, ya puedes revisar tu práctica en el aula habitual. Nunca te pediremos contraseñas ni pagos por correo.',
    isSuspicious: false,
    signals: [
      'Remitente coherente con la plataforma esperada.',
      'Sin amenazas de bloqueo ni urgencia artificial.',
      'No incluye enlaces dudosos ni solicita contraseñas.',
    ],
  },
  {
    id: 'ph-3',
    label: 'Correo 3 · Paquete retenido ficticio',
    sender: 'Mensajería Express <pagos@paquete-rapido-ext.example>',
    subject: 'Paga 1,95 € hoy o devolveremos tu paquete',
    body: 'Hola cliente, introduce tu tarjeta bancaria hoy en http://tasa-envio-ficticia.example/pagar para desbloquear la entrega.',
    isSuspicious: true,
    signals: [
      'Petición inesperada de tarjeta bancaria por un importe pequeño.',
      'Saludo genérico sin datos reales de ningún pedido.',
      'Enlace externo sin HTTPS hacia un dominio desconocido.',
    ],
  },
];

export const CYBER_PASSWORD_CASES = [
  {
    id: 'pw-1',
    prompt: '¿Cuál de estas contraseñas ficticias ofrece mayor protección para tu correo?',
    options: [
      { value: '12345678', isSafe: false, note: 'Demasiado corta y es una secuencia numérica muy predecible.' },
      { value: 'Marta1995', isSafe: false, note: 'Usa un nombre propio y un año, fáciles de adivinar.' },
      { value: 'Nube#Sol-84!Trigo', isSafe: true, note: 'Segura: más de 14 caracteres, combina palabras no obvias, símbolos y números.' },
    ],
  },
  {
    id: 'pw-2',
    prompt: 'Elige la opción más robusta para acceder a una plataforma de trabajo:',
    options: [
      { value: 'Admin2026', isSafe: false, note: 'Palabra común («Admin») combinada con un año actual.' },
      { value: 'Río!42-Puente_Luz9', isSafe: true, note: 'Segura: frase larga, única y con variedad de caracteres.' },
      { value: 'qwertyuiop', isSafe: false, note: 'Fila consecutiva del teclado; se descifra en segundos.' },
    ],
  },
  {
    id: 'pw-3',
    prompt: '¿Qué hábito complementa mejor una contraseña segura?',
    options: [
      { value: 'Usar la misma clave en todas las páginas para no olvidarla.', isSafe: false, note: 'Si se filtra una cuenta, quedan expuestas todas las demás.' },
      { value: 'Usar una clave única en cada servicio y activar la verificación en dos pasos (2FA).', isSafe: true, note: 'Correcto: claves únicas + 2FA bloquean la gran mayoría de accesos no autorizados.' },
      { value: 'Anotarla en una nota pegada al monitor.', isSafe: false, note: 'Cualquier persona que pase cerca puede leerla.' },
    ],
  },
];

export const CYBER_RISK_SCENARIOS = [
  {
    id: 'rk-1',
    situation:
      'Estás en una cafetería conectado a una red Wi-Fi abierta sin contraseña y necesitas consultar tu banca online.',
    options: [
      'Entro normalmente porque la red Wi-Fi tiene buena señal.',
      'Evito operaciones sensibles en Wi-Fi abierta y uso los datos móviles de mi teléfono.',
      'Desactivo el antivirus para que la conexión vaya más rápida.',
    ],
    correctIndex: 1,
    explanation:
      'Las redes Wi-Fi públicas abiertas pueden ser interceptadas. Para banca o claves críticas, usa tus datos móviles o una conexión segura.',
  },
  {
    id: 'rk-2',
    situation:
      'Encuentras una memoria USB sin identificar junto a una mesa compartida en un aula o coworking.',
    options: [
      'La conecto a mi ordenador para ver de quién es.',
      'No la conecto a mi equipo y la entrego al responsable del espacio.',
      'Copio sus archivos a mi escritorio para revisarlos después.',
    ],
    correctIndex: 1,
    explanation:
      'Un USB desconocido puede contener software malicioso que se ejecuta al conectarlo. Nunca conectes dispositivos sin origen verificado.',
  },
  {
    id: 'rk-3',
    situation:
      'Al buscar un programa gratuito aparece una ventana emergente llamativa diciendo «Tu equipo tiene 12 virus, descarga este limpiador ahora».',
    options: [
      'Cierro la pestaña o ventana sin descargar nada; es un aviso publicitario engañoso.',
      'Descargo e instalo el archivo cuanto antes.',
      'Llamo al teléfono que aparece en el anuncio emergente.',
    ],
    correctIndex: 0,
    explanation:
      'Es un engaño clásico («scareware»). Un sitio web no puede escanear tu equipo así; cierra la pestaña y usa solo el antivirus del sistema.',
  },
];

/* =========================================================================
 * EXPLORACIÓN 3D DATA (PC, MÓVIL, RED)
 * ========================================================================= */
export interface ExplorerModelPart {
  id: string;
  name: string;
  shortName: string;
  role: string;
  explanation: string;
  analogy: string;
  colorHex: string;
}

export interface ExplorerModelQuizItem {
  id: string;
  prompt: string;
  correctPartId: string;
  explanation: string;
}

export const EXPLORER_PC_PARTS: (ExplorerModelPart & { id: PcComponentId })[] = [
  {
    id: 'cpu',
    name: 'Procesador (CPU)',
    shortName: 'Procesador',
    role: 'Calcula y ejecuta las instrucciones',
    explanation:
      'Realiza las operaciones lógicas y matemáticas que hacen funcionar el sistema operativo y cada programa abierto.',
    analogy: 'Como el director de cocina que coordina cada paso de la receta.',
    colorHex: '#22D3EE',
  },
  {
    id: 'ram',
    name: 'Memoria RAM',
    shortName: 'Memoria RAM',
    role: 'Mesa de trabajo temporal rápida',
    explanation:
      'Guarda temporalmente los datos de las aplicaciones abiertas para acceso inmediato; se vacía al apagar el ordenador.',
    analogy: 'Como tu escritorio mientras estudias: más espacio permite más tareas a la vez.',
    colorHex: '#3B82F6',
  },
  {
    id: 'storage',
    name: 'Almacenamiento (SSD)',
    shortName: 'Almacenamiento',
    role: 'Guarda tus archivos de forma permanente',
    explanation:
      'Conserva el sistema operativo, aplicaciones, fotos y documentos incluso cuando apagas el equipo.',
    analogy: 'Como el archivador donde todo queda guardado para el día siguiente.',
    colorHex: '#8B5CF6',
  },
  {
    id: 'motherboard',
    name: 'Placa base',
    shortName: 'Placa base',
    role: 'Conecta e integra todas las piezas',
    explanation:
      'Es la tarjeta principal donde se conectan CPU, RAM, almacenamiento y puertos externos para comunicarse entre sí.',
    analogy: 'Como la red de calles y cables que conecta toda una ciudad.',
    colorHex: '#38BDF8',
  },
];

export const EXPLORER_PC_QUIZ: ExplorerModelQuizItem[] = [
  {
    id: 'epc-1',
    prompt: '¿Qué componente ejecuta las instrucciones y cálculos de los programas?',
    correctPartId: 'cpu',
    explanation: 'El Procesador (CPU) ejecuta las instrucciones del sistema.',
  },
  {
    id: 'epc-2',
    prompt: '¿Qué memoria guarda los programas activos mientras trabajas y se vacía al apagar?',
    correctPartId: 'ram',
    explanation: 'La Memoria RAM es la memoria temporal ultrarrápida.',
  },
  {
    id: 'epc-3',
    prompt: '¿Dónde permanecen guardados tus documentos y aplicaciones al apagar el equipo?',
    correctPartId: 'storage',
    explanation: 'El Almacenamiento (SSD) conserva los archivos de forma permanente.',
  },
  {
    id: 'epc-4',
    prompt: '¿Qué tarjeta principal interconecta CPU, RAM y almacenamiento?',
    correctPartId: 'motherboard',
    explanation: 'La Placa base comunica y alimenta a todas las piezas.',
  },
];

export const EXPLORER_MOBILE_PARTS: ExplorerModelPart[] = [
  {
    id: 'display',
    name: 'Pantalla táctil capacitiva',
    shortName: 'Pantalla táctil',
    role: 'Muestra la interfaz y detecta gestos',
    explanation:
      'Combina la visualización de alta nitidez con sensores que traducen toques, deslizamientos y pellizcos en acciones.',
    analogy: 'Es a la vez el lienzo y el panel de mando directo con tus dedos.',
    colorHex: '#22D3EE',
  },
  {
    id: 'sensors',
    name: 'Cámaras y sensores de profundidad',
    shortName: 'Cámaras y sensores',
    role: 'Reconocen el entorno físico real',
    explanation:
      'Captan luz, distancia y superficies (mesas, paredes, suelos) para situar objetos digitales en realidad aumentada.',
    analogy: 'Son los ojos espaciales que miden el entorno para anclar modelos 3D.',
    colorHex: '#3B82F6',
  },
  {
    id: 'soc',
    name: 'Proyección RA y chip integrado (SoC)',
    shortName: 'Chip y proyección RA',
    role: 'Procesa gráficos 3D en tiempo real',
    explanation:
      'Un único chip compacto integra procesador, gráficos y aceleración de IA para renderizar modelos 3D sin cables.',
    analogy: 'Un ordenador completo reducido al tamaño de una moneda.',
    colorHex: '#8B5CF6',
  },
];

export const EXPLORER_MOBILE_QUIZ: ExplorerModelQuizItem[] = [
  {
    id: 'emob-1',
    prompt: '¿Qué elemento detecta mesas y paredes reales para colocar objetos en realidad aumentada?',
    correctPartId: 'sensors',
    explanation: 'Las cámaras y sensores de profundidad miden las superficies del espacio real.',
  },
  {
    id: 'emob-2',
    prompt: '¿Qué parte traduce tus gestos de toque y pellizco directamente sobre la imagen?',
    correctPartId: 'display',
    explanation: 'La pantalla táctil capacitiva combina imagen y detección táctil.',
  },
  {
    id: 'emob-3',
    prompt: '¿Qué componente compacto reúne CPU, GPU e IA para dibujar el objeto 3D en tiempo real?',
    correctPartId: 'soc',
    explanation: 'El chip integrado (SoC) procesa los gráficos 3D y la proyección RA.',
  },
];

export const EXPLORER_NETWORK_PARTS: ExplorerModelPart[] = [
  {
    id: 'router',
    name: 'Enrutador (Router)',
    shortName: 'Router',
    role: 'Conecta tu red local con internet',
    explanation:
      'Asigna direcciones internas a cada dispositivo y dirige el tráfico de datos hacia internet aplicando reglas básicas de seguridad.',
    analogy: 'Como una oficina postal que sabe exactamente a qué equipo entregar cada paquete.',
    colorHex: '#22D3EE',
  },
  {
    id: 'antennas',
    name: 'Antenas Wi-Fi',
    shortName: 'Antenas Wi-Fi',
    role: 'Transmiten señal inalámbrica cifrada',
    explanation:
      'Permiten conectar portátiles, móviles y visores VR sin cables utilizando cifrado seguro (como WPA3).',
    analogy: 'Como repetidores de radio privados y cifrados para tu aula u oficina.',
    colorHex: '#3B82F6',
  },
  {
    id: 'ports',
    name: 'Puertos Ethernet (LAN)',
    shortName: 'Puertos LAN',
    role: 'Conexión por cable estable y rápida',
    explanation:
      'Enlazan equipos fijos, servidores o impresoras directamente mediante cable para obtener baja latencia y máxima estabilidad.',
    analogy: 'Un carril directo exclusivo sin interferencias inalámbricas.',
    colorHex: '#8B5CF6',
  },
];

export const EXPLORER_NETWORK_QUIZ: ExplorerModelQuizItem[] = [
  {
    id: 'enet-1',
    prompt: '¿Qué dispositivo dirige los paquetes entre tu red local e internet?',
    correctPartId: 'router',
    explanation: 'El enrutador (router) gestiona la puerta de enlace y asigna direcciones internas.',
  },
  {
    id: 'enet-2',
    prompt: '¿Qué componente emite la señal inalámbrica para móviles y visores VR?',
    correctPartId: 'antennas',
    explanation: 'Las antenas Wi-Fi proporcionan conectividad inalámbrica cifrada.',
  },
  {
    id: 'enet-3',
    prompt: '¿Dónde conectarías un ordenador de sobremesa para lograr la conexión por cable más estable?',
    correctPartId: 'ports',
    explanation: 'Los puertos Ethernet (LAN) ofrecen conexión cableada directa y estable.',
  },
];

/* =========================================================================
 * RECURSOS DE CONSULTA Y AYUDA (HERRAMIENTAS)
 * ========================================================================= */
export const QUICK_REFERENCE_RESOURCES = [
  {
    term: 'HTML',
    area: 'Desarrollo web',
    summary: 'Lenguaje de marcado que estructura títulos, menús, párrafos, imágenes y pie de página.',
  },
  {
    term: 'CSS',
    area: 'Desarrollo web',
    summary: 'Hojas de estilo que definen colores, tipografías, márgenes y diseño adaptable a cada pantalla.',
  },
  {
    term: 'Prompt',
    area: 'Inteligencia artificial',
    summary: 'Instrucción que das a un asistente de IA; cuanto más clara y contextualizada, más útil es la respuesta.',
  },
  {
    term: 'Phishing y 2FA',
    area: 'Ciberseguridad',
    summary: 'El phishing engaña para robar claves; la verificación en dos pasos (2FA) añade un código extra de protección.',
  },
  {
    term: 'CPU / RAM / SSD',
    area: 'Hardware 3D',
    summary: 'CPU procesa órdenes, RAM guarda el trabajo abierto al instante y SSD almacena tus archivos de forma permanente.',
  },
  {
    term: 'WebGL y WebXR',
    area: 'Entorno inmersivo',
    summary: 'Estándares web que permiten ver gráficos 3D en el navegador y conectar visores compatibles como Meta Quest 3S.',
  },
];

export const HELP_GUIDE_ITEMS = [
  {
    title: 'Explorar la mesa 3D',
    detail: 'Haz clic o toca cualquiera de las 6 tarjetas sobre la mesa 3D (o en el tablero inferior) para abrir su espacio de trabajo.',
  },
  {
    title: 'Mover la cámara',
    detail: 'Arrastra sobre la escena 3D para girar la vista y usa la rueda del ratón o pellizco en pantalla táctil para acercar o alejar.',
  },
  {
    title: 'Interactuar con modelos 3D',
    detail: 'En Desarrollo web y Exploración 3D puedes pulsar directamente sobre los bloques o piezas 3D que aparecen sobre la mesa.',
  },
  {
    title: 'Atajos rápidos y salida',
    detail: 'Pulsa «Volver al tablero» para regresar a las 6 áreas, la tecla H para ocultar/mostrar el tablero y «Salir del aula» (o Esc) para volver a la web.',
  },
];
