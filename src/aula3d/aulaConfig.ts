/**
 * Configuración centralizada y extensible del entorno "Aula TechLearn 360" (v1 local).
 * Todos los contenidos educativos, ejercicios y coordenadas de estaciones viven aquí
 * para facilitar ampliaciones futuras sin modificar la escena 3D ni los componentes de UI.
 */

export type StationId = 'web' | 'cyber' | 'ai' | 'hardware' | 'progress';
export type WebBlockId = 'header' | 'nav' | 'main' | 'footer';
export type HardwarePartId = 'cpu' | 'ram' | 'storage' | 'motherboard';

export interface StationConfig {
  id: StationId;
  shortLabel: string;
  title: string;
  zoneLabel: string;
  subtitle: string;
  accentHex: string;
  /** Coordenada en la sala donde está ubicada la estructura 3D */
  position: [number, number, number];
  /** Posición de cámara ideal al encuadrar la estación */
  cameraPos: [number, number, number];
  /** Punto al que mira la cámara al llegar a la estación */
  cameraLookAt: [number, number, number];
}

export const STATIONS_CONFIG: StationConfig[] = [
  {
    id: 'web',
    shortLabel: 'Web',
    title: 'Estación Desarrollo Web en 3D',
    zoneLabel: 'Mural izquierdo',
    subtitle: 'Estructura semántica HTML5 con bloques flotantes y ensamblaje práctico.',
    accentHex: '#06B6D4',
    position: [-8.3, 0, 1.4],
    cameraPos: [-4.4, 1.72, 2.05],
    cameraLookAt: [-8.3, 1.95, 1.4],
  },
  {
    id: 'cyber',
    shortLabel: 'Ciberseguridad',
    title: 'Estación Ciberseguridad Visual',
    zoneLabel: 'Consola central-izquierda',
    subtitle: 'Simulador interactivo de detección de phishing con corrección guiada.',
    accentHex: '#38BDF8',
    position: [-4.7, 0, -4.7],
    cameraPos: [-2.6, 1.7, -1.7],
    cameraLookAt: [-4.7, 1.45, -4.7],
  },
  {
    id: 'ai',
    shortLabel: 'IA',
    title: 'Estación Inteligencia Artificial Educativa',
    zoneLabel: 'Zona derecha',
    subtitle: 'Asistente educativo local y laboratorio práctico de diseño de prompts.',
    accentHex: '#22D3EE',
    position: [8.3, 0, 1.4],
    cameraPos: [4.5, 1.72, 2.05],
    cameraLookAt: [8.3, 1.95, 1.4],
  },
  {
    id: 'hardware',
    shortLabel: 'Hardware',
    title: 'Estación Hardware / Ordenador 3D',
    zoneLabel: 'Consola central-derecha',
    subtitle: 'Maqueta 3D explotable de CPU, RAM, almacenamiento y placa base.',
    accentHex: '#0EA5E9',
    position: [4.7, 0, -4.7],
    cameraPos: [2.5, 1.78, -1.65],
    cameraLookAt: [4.7, 1.38, -4.7],
  },
  {
    id: 'progress',
    shortLabel: 'Progreso',
    title: 'Estación Progreso y Control',
    zoneLabel: 'Zona panorámica',
    subtitle: 'Resumen local de tus prácticas completadas y recomendaciones de repaso.',
    accentHex: '#10B981',
    position: [0, 0, -8.5],
    cameraPos: [0, 1.72, -5.0],
    cameraLookAt: [0, 1.75, -8.5],
  },
];

/* ============================================================================
 * ESTACIÓN 1 · DESARROLLO WEB EN 3D
 * ========================================================================== */
export interface WebBlockInfo {
  id: WebBlockId;
  tag: string;
  name: string;
  role: string;
  explanation: string;
  code: string;
  accentHex: string;
}

export const WEB_BLOCKS: WebBlockInfo[] = [
  {
    id: 'header',
    tag: '<header>',
    name: 'Cabecera',
    role: 'Identidad y título principal del sitio',
    explanation:
      'Es la franja superior que presenta la marca, el logotipo y el mensaje de bienvenida para situar al visitante desde el primer segundo.',
    code: `<header class="cabecera">\n  <h1>TechLearn 360</h1>\n  <p>Aprende. Practica. Aplica.</p>\n</header>`,
    accentHex: '#06B6D4',
  },
  {
    id: 'nav',
    tag: '<nav>',
    name: 'Menú de navegación',
    role: 'Accesos rápidos a las secciones clave',
    explanation:
      'Agrupa los enlaces principales de la página para que cualquier persona (y los lectores de pantalla) recorra el sitio sin perderse.',
    code: `<nav aria-label="Principal">\n  <a href="#cursos">Cursos</a>\n  <a href="#practicas">Prácticas</a>\n  <a href="#ayuda">Ayuda</a>\n</nav>`,
    accentHex: '#38BDF8',
  },
  {
    id: 'main',
    tag: '<main>',
    name: 'Contenido principal',
    role: 'Información central y actividades de la página',
    explanation:
      'Contiene el valor principal del documento: artículos, lecciones, vídeos o ejercicios. Solo debe haber una etiqueta <main> visible por página.',
    code: `<main>\n  <section>\n    <h2>Módulo de HTML semántico</h2>\n    <p>Organiza cada bloque según su función real.</p>\n  </section>\n</main>`,
    accentHex: '#3B82F6',
  },
  {
    id: 'footer',
    tag: '<footer>',
    name: 'Pie de página',
    role: 'Cierre institucional, avisos y contacto',
    explanation:
      'Cierra la estructura con datos de contacto, enlaces legales, accesibilidad y derechos de autor, visibles de forma consistente.',
    code: `<footer>\n  <p>© TechLearn 360 · Formación tecnológica</p>\n  <a href="#contacto">Contacto</a>\n</footer>`,
    accentHex: '#64748B',
  },
];

export interface WebAssemblySlot {
  slotIndex: number;
  label: string;
  clue: string;
  expectedId: WebBlockId;
}

export const WEB_ASSEMBLY_SLOTS: WebAssemblySlot[] = [
  {
    slotIndex: 0,
    label: 'Nivel 1 · Franja superior',
    clue: 'Presenta el logotipo y el título del proyecto.',
    expectedId: 'header',
  },
  {
    slotIndex: 1,
    label: 'Nivel 2 · Barra de rutas',
    clue: 'Permite saltar entre secciones mediante enlaces.',
    expectedId: 'nav',
  },
  {
    slotIndex: 2,
    label: 'Nivel 3 · Bloque central',
    clue: 'Alberga la lección y el contenido único de la página.',
    expectedId: 'main',
  },
  {
    slotIndex: 3,
    label: 'Nivel 4 · Cierre inferior',
    clue: 'Muestra contacto, privacidad y derechos de autor.',
    expectedId: 'footer',
  },
];

/* ============================================================================
 * ESTACIÓN 2 · CIBERSEGURIDAD VISUAL (SIMULADOR DE PHISHING)
 * ========================================================================== */
export interface PhishingIndicatorOption {
  id: string;
  label: string;
  isRealRedFlag: boolean;
  explanation: string;
}

export interface PhishingEmailCase {
  id: string;
  inboxTag: string;
  senderName: string;
  senderEmail: string;
  subject: string;
  timestamp: string;
  bodyParagraphs: string[];
  linkLabel: string;
  linkUrl: string;
  isPhishing: boolean;
  verdictSummary: string;
  indicators: PhishingIndicatorOption[];
}

export const PHISHING_EMAILS: PhishingEmailCase[] = [
  {
    id: 'mail-1',
    inboxTag: 'Correo 1 de 3',
    senderName: 'Soporte Técnico Cuenta',
    senderEmail: 'alerta@soporte-cuentas-urgente.example',
    subject: 'URGENTE: Tu acceso caduca en 30 minutos — verifica tu clave',
    timestamp: 'Hoy · 09:14',
    bodyParagraphs: [
      'Estimado usuario,',
      'Hemos detectado un fallo crítico en tu perfil. Si no confirmas tu contraseña y código de verificación en menos de 30 minutos, bloquearemos tu cuenta de forma irreversible.',
    ],
    linkLabel: 'Confirmar contraseña ahora',
    linkUrl: 'http://acceso-seguro-rapido.example/login-verificar',
    isPhishing: true,
    verdictSummary:
      'Es un correo fraudulento (phishing): combina un dominio ajeno al oficial, presión extrema de tiempo y solicitud directa de contraseñas mediante un enlace HTTP sin cifrar.',
    indicators: [
      {
        id: 'm1-domain',
        label: 'Dominio del remitente sospechoso y no oficial (.example externo)',
        isRealRedFlag: true,
        explanation:
          'El dominio "soporte-cuentas-urgente.example" no pertenece a ninguna plataforma oficial.',
      },
      {
        id: 'm1-urgency',
        label: 'Urgencia artificial ("caduca en 30 minutos") para evitar que reflexiones',
        isRealRedFlag: true,
        explanation:
          'Crear miedo y prisa es la táctica más usada en ingeniería social para forzar un clic impulsivo.',
      },
      {
        id: 'm1-link',
        label: 'Enlace sin HTTPS que pide introducir contraseña directamente',
        isRealRedFlag: true,
        explanation:
          'Un servicio legítimo nunca te pide tu contraseña ni códigos 2FA desde un enlace externo sin cifrar.',
      },
      {
        id: 'm1-time',
        label: 'Se recibió a las 09:14 de la mañana',
        isRealRedFlag: false,
        explanation:
          'La hora de envío por sí sola no determina si un correo es seguro o fraudulento.',
      },
    ],
  },
  {
    id: 'mail-2',
    inboxTag: 'Correo 2 de 3',
    senderName: 'Campus TechLearn 360',
    senderEmail: 'notificaciones@techlearn360.example',
    subject: 'Resumen semanal de tus sesiones completadas',
    timestamp: 'Ayer · 18:30',
    bodyParagraphs: [
      'Hola Marta,',
      'Esta semana has completado dos prácticas de introducción a HTML y hardware. No necesitas realizar ninguna acción desde este mensaje: cuando quieras continuar, entra directamente desde tu navegador habitual.',
    ],
    linkLabel: 'Consultar calendario del curso (solo lectura)',
    linkUrl: 'https://techlearn360.example/calendario',
    isPhishing: false,
    verdictSummary:
      'Es un correo legítimo: utiliza un dominio coherente con la plataforma, se dirige por tu nombre, usa HTTPS, no mete prisa y no solicita contraseñas ni datos bancarios.',
    indicators: [
      {
        id: 'm2-urgent',
        label: 'Amenaza con cierre inmediato de cuenta',
        isRealRedFlag: false,
        explanation: 'No existe ninguna amenaza ni presión temporal en este mensaje.',
      },
      {
        id: 'm2-creds',
        label: 'Pide enviar tu contraseña o tarjeta',
        isRealRedFlag: false,
        explanation: 'Al contrario, te recomienda entrar directamente desde tu navegador habitual.',
      },
      {
        id: 'm2-clean',
        label: 'No hay señales de fraude: dominio coherente y tono informativo',
        isRealRedFlag: true,
        explanation:
          'Correcto: saber confirmar un correo seguro evita falsas alarmas sin bajar la guardia.',
      },
    ],
  },
  {
    id: 'mail-3',
    inboxTag: 'Correo 3 de 3',
    senderName: 'Envíos Express Paquetería',
    senderEmail: 'entregas@paquete-retenido-pago.example',
    subject: 'Paquete retenido en aduana — abona 1,95 € para liberar',
    timestamp: 'Hoy · 11:42',
    bodyParagraphs: [
      'Aviso automático de reparto:',
      'Tu pedido #88412 no pudo entregarse por una tasa pendiente de 1,95 €. Introduce los datos de tu tarjeta antes de medianoche para evitar la devolución.',
    ],
    linkLabel: 'Pagar tasa de 1,95 €',
    linkUrl: 'http://pagos-aduana-express.example/tarjeta',
    isPhishing: true,
    verdictSummary:
      'Es phishing de paquetería (muy frecuente): usa un importe diminuto (1,95 €) para bajar tus defensas y robar los datos completos de tu tarjeta en una web falsa.',
    indicators: [
      {
        id: 'm3-smallfee',
        label: 'Pide tarjeta bancaria para un pago pequeño inesperado (1,95 €)',
        isRealRedFlag: true,
        explanation:
          'Los atacantes usan cantidades pequeñas para que parezca inofensivo introducir la tarjeta.',
      },
      {
        id: 'm3-generic',
        label: 'No identifica qué compraste ni a qué dirección va el paquete',
        isRealRedFlag: true,
        explanation:
          'El número de pedido genérico y la falta de destinatario delatan un envío masivo automatizado.',
      },
      {
        id: 'm3-url',
        label: 'El enlace apunta a un dominio extraño y sin cifrado HTTPS',
        isRealRedFlag: true,
        explanation:
          'Nunca introduzcas datos de pago en enlaces recibidos por correo; consulta siempre la web oficial del transportista.',
      },
      {
        id: 'm3-currency',
        label: 'El importe aparece escrito en euros',
        isRealRedFlag: false,
        explanation: 'Usar la moneda local no es por sí solo un indicador de ataque.',
      },
    ],
  },
];

/* ============================================================================
 * ESTACIÓN 4 · HARDWARE / ORDENADOR 3D INTERACTIVO
 * ========================================================================== */
export interface HardwarePartInfo {
  id: HardwarePartId;
  name: string;
  shortName: string;
  summary: string;
  connections: string;
  analogy: string;
  accentHex: string;
}

export const HARDWARE_PARTS: HardwarePartInfo[] = [
  {
    id: 'cpu',
    name: 'Procesador (CPU)',
    shortName: 'CPU',
    summary:
      'Ejecuta las instrucciones aritméticas y lógicas de todos los programas y coordina el ritmo de trabajo del ordenador.',
    connections:
      'Se inserta en el zócalo (socket) de la placa base y se comunica a alta velocidad con la memoria RAM mediante buses internos.',
    analogy: 'El director técnico que interpreta y ejecuta cada paso de las instrucciones.',
    accentHex: '#22D3EE',
  },
  {
    id: 'ram',
    name: 'Memoria RAM',
    shortName: 'RAM',
    summary:
      'Memoria volátil ultrarrápida donde se cargan las aplicaciones y datos que estás usando en ese instante.',
    connections:
      'Se conecta en las ranuras DIMM de la placa base y suministra datos de forma inmediata a la CPU.',
    analogy: 'Una mesa de trabajo amplia: cuanto mayor es, más tareas abiertas caben sin atascarse.',
    accentHex: '#38BDF8',
  },
  {
    id: 'storage',
    name: 'Almacenamiento (SSD)',
    shortName: 'SSD',
    summary:
      'Guarda de forma permanente el sistema operativo, tus aplicaciones, proyectos y archivos aunque apagues el equipo.',
    connections:
      'Se enchufa al puerto M.2 o SATA de la placa base y transfiere programas hacia la RAM cuando los abres.',
    analogy: 'El archivo ordenado donde permanecen guardados tus libros y carpetas día tras día.',
    accentHex: '#818CF8',
  },
  {
    id: 'motherboard',
    name: 'Placa base',
    shortName: 'Placa base',
    summary:
      'Circuito impreso principal que integra físicamente todos los componentes, distribuye energía y transporta datos entre ellos.',
    connections:
      'Enlaza CPU, módulos RAM, unidad SSD, fuente de alimentación y puertos externos (USB, red, vídeo).',
    analogy: 'La red de carreteras y suministro eléctrico que conecta toda la ciudad.',
    accentHex: '#0EA5E9',
  },
];

export interface HardwareQuizItem {
  id: string;
  question: string;
  correctPartId: HardwarePartId;
  explanation: string;
}

export const HARDWARE_QUIZ: HardwareQuizItem[] = [
  {
    id: 'hq-1',
    question: '¿Qué pieza ejecuta los cálculos e instrucciones de cada aplicación abierta?',
    correctPartId: 'cpu',
    explanation: 'El procesador (CPU) interpreta y ejecuta las instrucciones del sistema.',
  },
  {
    id: 'hq-2',
    question: '¿Dónde se almacenan temporalmente los programas activos y se borra al apagar?',
    correctPartId: 'ram',
    explanation: 'La memoria RAM es memoria de acceso rápido volátil para el trabajo en curso.',
  },
  {
    id: 'hq-3',
    question: '¿Qué componente conserva tus documentos y el sistema operativo al apagar el PC?',
    correctPartId: 'storage',
    explanation: 'La unidad SSD mantiene la información guardada de forma permanente.',
  },
  {
    id: 'hq-4',
    question: '¿Qué elemento interconecta y comunica la CPU, la RAM y el almacenamiento?',
    correctPartId: 'motherboard',
    explanation: 'La placa base integra los buses de datos y la energía para todas las piezas.',
  },
];

/* ============================================================================
 * ESTACIÓN 5 · PROGRESO LOCAL (localStorage)
 * ========================================================================== */
export interface StationProgressRecord {
  completed: boolean;
  score: number;
  maxScore: number;
  updatedAt: string;
}

export type AulaProgressState = Partial<
  Record<Exclude<StationId, 'progress'>, StationProgressRecord>
>;

export const AULA_PROGRESS_STORAGE_KEY = 'aula_techlearn360_progress_v1';

export function loadAulaProgress(): AulaProgressState {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(AULA_PROGRESS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as AulaProgressState;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveAulaProgress(progress: AulaProgressState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(AULA_PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignorar restricciones de cuota o modo privado
  }
}

export function clearAulaProgress(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(AULA_PROGRESS_STORAGE_KEY);
  } catch {
    // Ignorar
  }
}
