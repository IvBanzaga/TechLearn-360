export interface NavItem {
  label: string;
  href: string;
}

export interface ProblemNeed {
  number: string;
  need: string;
  description: string;
  response: string;
}

export interface SolutionCardData {
  id: 'formacion' | 'ia' | 'ra' | 'asistencia';
  title: string;
  shortDescription: string;
  accent: 'electric' | 'ai' | 'turquoise' | 'navy';
  details: {
    overview: string;
    availableNow: string[];
    plannedNext: string[];
    useCase: string;
  };
}

export interface ArExampleItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  interactionHint: string;
  compatibleWith: string;
}

export interface HowItWorksStep {
  number: string;
  title: string;
  description: string;
}

export interface AudienceProfile {
  id: string;
  title: string;
  focus: string;
  description: string;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  summary: string;
  ctaLabel: string;
  highlighted?: boolean;
  serviceValue: string;
  features: string[];
}

export interface DifferentiationItem {
  title: string;
  description: string;
  accent: 'electric' | 'ai' | 'turquoise' | 'navy';
}

export interface RoadmapStatusItem {
  area: string;
  currentPrototype: string;
  futureVersions: string;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Experiencia VR', href: '#experiencia-vr' },
  { label: 'Soluciones', href: '#soluciones' },
  { label: 'Formación', href: '#como-funciona' },
  { label: 'Realidad aumentada', href: '#realidad-aumentada' },
  { label: 'Planes', href: '#planes' },
  { label: 'Contacto', href: '#contacto' },
];

export const PROBLEM_NEEDS: ProblemNeed[] = [
  {
    number: '01',
    need: 'Formación tecnológica adaptada al nivel de cada persona',
    description:
      'Muchos contenidos digitales parten de conocimientos previos desiguales o siguen itinerarios rígidos que dificultan avanzar a un ritmo propio.',
    response:
      'TechLearn 360 organiza itinerarios modulares por nivel y prepara recomendaciones personalizadas asistidas por inteligencia artificial.',
  },
  {
    number: '02',
    need: 'Dificultad para comprender y aplicar conceptos técnicos',
    description:
      'Leer teoría sobre arquitectura web, redes, hardware o ciberseguridad no siempre basta para visualizar cómo interactúan los elementos reales.',
    response:
      'Incorporamos modelos tridimensionales, realidad aumentada y un aula virtual en Meta Quest 3S para practicar sobre entornos seguros e interactivos.',
  },
  {
    number: '03',
    need: 'Falta de asistencia tecnológica accesible para autónomos y pequeñas empresas',
    description:
      'Quienes trabajan por cuenta propia o gestionan pequeños equipos suelen necesitar orientación práctica en configuraciones, seguridad y herramientas diarias.',
    response:
      'Reunimos aprendizaje, guías paso a paso y asistencia tecnológica en un mismo entorno digital, reduciendo la dependencia de múltiples proveedores.',
  },
];

export const SOLUTIONS: SolutionCardData[] = [
  {
    id: 'formacion',
    title: 'Formación tecnológica',
    shortDescription:
      'Cursos y actividades prácticas sobre desarrollo web, informática, herramientas digitales e inteligencia artificial.',
    accent: 'navy',
    details: {
      overview:
        'Contenidos estructurados por bloques prácticos orientados a comprender los fundamentos y llevarlos directamente a proyectos y tareas reales.',
      availableNow: [
        'Actividades iniciales de estructura web 3D, fundamentos de IA y detección de phishing en la demostración interactiva.',
        'Catálogo conceptual organizado por perfiles de aprendizaje.',
      ],
      plannedNext: [
        'Panel completo de estudiante con seguimiento persistente de cursos y ejercicios.',
        'Talleres especializados y rutas guiadas por competencias.',
      ],
      useCase:
        'Ideal para construir una base sólida en desarrollo web, competencias digitales y herramientas de productividad.',
    },
  },
  {
    id: 'ia',
    title: 'Inteligencia artificial',
    shortDescription:
      'Asistente educativo capaz de responder preguntas, explicar conceptos y recomendar contenidos según el progreso del usuario.',
    accent: 'ai',
    details: {
      overview:
        'El módulo de IA actúa como apoyo didáctico continuo para aclarar dudas técnicas, proponer ejercicios y guiar la redacción de instrucciones eficaces.',
      availableNow: [
        'Simulador educativo de instrucciones (prompts) y respuestas predefinidas en la experiencia interactiva.',
        'Arquitectura de software preparada con interfaz desacoplada para conectar un servicio real de IA mediante backend seguro.',
      ],
      plannedNext: [
        'Conexión con API de inteligencia artificial en servidor para tutoría contextual en tiempo real.',
        'Recomendación automática de itinerarios según el historial del usuario.',
      ],
      useCase:
        'Acompaña al estudiante cuando se bloquea con un concepto técnico y ayuda a practicar cómo formular buenas instrucciones.',
    },
  },
  {
    id: 'ra',
    title: 'Realidad aumentada',
    shortDescription:
      'Experiencias visuales mediante modelos tridimensionales y elementos digitales superpuestos al entorno real.',
    accent: 'turquoise',
    details: {
      overview:
        'Permite observar hardware, capas de una aplicación web o escenarios de seguridad informática directamente sobre el escritorio o espacio de estudio.',
      availableNow: [
        'Presentación interactiva de los cuatro escenarios de aplicación en dispositivos móviles y gafas compatibles.',
        'Visor 3D interactivo de componentes y capas digitales en la demostración web.',
      ],
      plannedNext: [
        'Módulos móviles de proyección sobre superficies reales y modo passthrough avanzado en visores compatibles.',
        'Biblioteca ampliada de modelos técnicos con guías paso a paso.',
      ],
      useCase:
        'Facilita la comprensión espacial de componentes informáticos sin necesidad de desmontar equipos físicos.',
    },
  },
  {
    id: 'asistencia',
    title: 'Asistencia tecnológica',
    shortDescription:
      'Orientación en configuraciones, instalaciones y resolución de problemas informáticos habituales.',
    accent: 'electric',
    details: {
      overview:
        'Un espacio de apoyo práctico pensado para particulares, autónomos y pequeñas empresas que necesitan resolver incidencias cotidianas con claridad.',
      availableNow: [
        'Canal de consulta inicial mediante el formulario de contacto para definir necesidades técnicas y formativas.',
        'Guías conceptuales de prevención ante amenazas digitales habituales.',
      ],
      plannedNext: [
        'Centro de guías paso a paso asistidas y soporte técnico bajo demanda integrado en la plataforma.',
        'Planes de acompañamiento digital para pequeñas empresas.',
      ],
      useCase:
        'Ayuda a configurar herramientas en la nube, asegurar cuentas y resolver bloqueos frecuentes sin interrumpir la actividad diaria.',
    },
  },
];

export const AR_EXAMPLES: ArExampleItem[] = [
  {
    id: 'hardware',
    title: 'Visualización tridimensional de componentes tecnológicos',
    subtitle: 'Hardware y arquitectura interna',
    description:
      'Observa placas base, procesadores, memorias y dispositivos de red en 3D con etiquetas explicativas que muestran cómo se conectan entre sí.',
    interactionHint: 'Rotación, zoom e inspección por piezas desde móvil, tableta o gafas compatibles.',
    compatibleWith: 'Móviles · Tabletas · Visores compatibles',
  },
  {
    id: 'web',
    title: 'Representación de la estructura de una página web',
    subtitle: 'Capas de interfaz y maquetación',
    description:
      'Descompone una página web en planos tridimensionales separados —cabecera, navegación, contenido principal y pie de página— para entender su jerarquía.',
    interactionHint: 'Activación y desactivación visual de cada bloque semántico.',
    compatibleWith: 'Móviles · Navegador 3D · Meta Quest 3S',
  },
  {
    id: 'simulaciones',
    title: 'Simulaciones prácticas de situaciones informáticas',
    subtitle: 'Práctica en entornos controlados',
    description:
      'Reproduce configuraciones de red, conexiones de dispositivos y diagnósticos paso a paso sin riesgo de dañar equipos reales.',
    interactionHint: 'Secuencias guiadas con retroalimentación inmediata en cada paso.',
    compatibleWith: 'Tabletas · Ordenador · Entorno inmersivo',
  },
  {
    id: 'ciberseguridad',
    title: 'Ejercicios de identificación y prevención de amenazas de ciberseguridad',
    subtitle: 'Detección de phishing y protección',
    description:
      'Analiza correos electrónicos ficticios, enlaces sospechosos y alertas de seguridad para entrenar la detección temprana antes de actuar.',
    interactionHint: 'Inspección de señales de alerta y selección de medidas de protección.',
    compatibleWith: 'Móviles · Web interactiva · Meta Quest 3S',
  },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    number: '01',
    title: 'Regístrate',
    description:
      'Crea tu perfil en la plataforma y elige el entorno de acceso que mejor se adapte a tu rutina: ordenador, móvil, tableta o visor VR.',
  },
  {
    number: '02',
    title: 'Define tus objetivos',
    description:
      'Indica tu nivel actual y las áreas que quieres reforzar: desarrollo web, herramientas digitales, inteligencia artificial o ciberseguridad.',
  },
  {
    number: '03',
    title: 'Aprende y practica',
    description:
      'Combina explicaciones claras con simulaciones interactivas, modelos en 3D, realidad aumentada y actividades prácticas en el aula virtual.',
  },
  {
    number: '04',
    title: 'Consulta tu progreso',
    description:
      'Revisa las actividades completadas, identifica qué conceptos conviene repasar y continúa avanzando a tu propio ritmo.',
  },
];

export const AUDIENCE_PROFILES: AudienceProfile[] = [
  {
    id: 'estudiantes',
    title: 'Estudiantes',
    focus: 'Base técnica y práctica visual',
    description:
      'Refuerzan asignaturas tecnológicas y comprenden conceptos abstractos mediante modelos tridimensionales y actividades guiadas.',
  },
  {
    id: 'empleo',
    title: 'Personas en búsqueda de empleo',
    focus: 'Actualización de competencias',
    description:
      'Adquieren habilidades digitales demandadas practicando con escenarios reales de desarrollo web, herramientas online y seguridad informática.',
  },
  {
    id: 'autonomos',
    title: 'Autónomos',
    focus: 'Autonomía y protección digital',
    description:
      'Aprenden a gestionar herramientas en la nube, mejorar su presencia digital y contar con orientación tecnológica práctica.',
  },
  {
    id: 'empresas',
    title: 'Pequeñas empresas',
    focus: 'Formación de equipos y digitalización',
    description:
      'Capacitan a su personal en seguridad, productividad y procesos digitales con itinerarios adaptados a sus necesidades.',
  },
  {
    id: 'profesionales',
    title: 'Profesionales tecnológicos',
    focus: 'Actualización continua',
    description:
      'Exploran nuevas áreas en inteligencia artificial, realidad extendida y arquitectura web a través de laboratorios interactivos.',
  },
];

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'gratuito',
    name: 'Plan gratuito',
    summary: 'Puerta de entrada para explorar la metodología y comenzar a practicar sin barreras.',
    ctaLabel: 'Próximamente',
    serviceValue: 'Plan gratuito',
    features: [
      'Cursos introductorios.',
      'Tutoriales.',
      'Actividades básicas.',
    ],
  },
  {
    id: 'premium',
    name: 'Plan Premium',
    summary: 'Experiencia completa con itinerarios adaptados por IA, simulaciones avanzadas y RA.',
    ctaLabel: 'Consultar planes',
    highlighted: true,
    serviceValue: 'Plan Premium',
    features: [
      'Cursos completos.',
      'Itinerarios personalizados con IA.',
      'Simulaciones avanzadas.',
      'Experiencias de realidad aumentada.',
    ],
  },
  {
    id: 'empresas',
    name: 'Plan Empresas',
    summary: 'Solución diseñada para formar equipos y acompañar la digitalización de pequeñas organizaciones.',
    ctaLabel: 'Consultar planes',
    serviceValue: 'Plan Empresas',
    features: [
      'Cuentas para trabajadores.',
      'Contenidos específicos.',
      'Formación adaptada.',
    ],
  },
];

export const DIFFERENTIATION_ITEMS: DifferentiationItem[] = [
  {
    title: 'Formación personalizada',
    description:
      'Contenidos organizados por nivel y objetivos para evitar recorridos genéricos y facilitar un avance progresivo.',
    accent: 'navy',
  },
  {
    title: 'Aprendizaje práctico',
    description:
      'Cada concepto se acompaña de ejercicios interactivos, análisis de casos y actividades de identificación en entornos controlados.',
    accent: 'electric',
  },
  {
    title: 'Integración de IA y RA',
    description:
      'Combinación de asistencia educativa inteligente con visualización tridimensional superpuesta para comprender cómo funcionan los sistemas.',
    accent: 'ai',
  },
  {
    title: 'Experiencias VR en Meta Quest 3S',
    description:
      'Aula tecnológica virtual independiente desarrollada en Unity y OpenXR para explorar modelos 3D sin depender de un PC.',
    accent: 'turquoise',
  },
  {
    title: 'Asistencia tecnológica',
    description:
      'Orientación práctica en configuraciones, instalaciones y dudas técnicas habituales dentro del mismo ecosistema.',
    accent: 'electric',
  },
];

export const ROADMAP_STATUS: RoadmapStatusItem[] = [
  {
    area: 'Landing page y arquitectura web',
    currentPrototype: 'Disponible: presentación de servicios, catálogo conceptual, demostración 3D/WebXR y formulario validado localmente.',
    futureVersions: 'Previsto: registro real de usuarios, panel de alumno, catálogo completo y pagos.',
  },
  {
    area: 'Inteligencia artificial educativa',
    currentPrototype: 'Disponible: simulador interactivo de prompts con respuestas predefinidas y arquitectura desacoplada.',
    futureVersions: 'Previsto: integración mediante API segura en servidor para tutoría adaptativa y seguimiento real.',
  },
  {
    area: 'Aplicación Meta Quest 3S (Unity 6 + OpenXR)',
    currentPrototype: 'Disponible: estructura del proyecto Unity, scripts C# de las 4 experiencias, sistema de comodidad y guía de compilación APK.',
    futureVersions: 'Previsto: compilación y validación física en Meta Quest 3S, más escenas y sincronización con el backend.',
  },
  {
    area: 'Realidad aumentada y asistencia técnica',
    currentPrototype: 'Disponible: demostración visual de escenarios RA y visor 3D interactivo de componentes.',
    futureVersions: 'Previsto: módulos RA nativos en móvil/visor y soporte técnico gestionado en la plataforma.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-plataforma',
    category: 'Plataforma',
    question: '¿Qué es TechLearn 360 y qué incluye esta primera versión?',
    answer:
      'TechLearn 360 es un proyecto de plataforma digital que integra formación tecnológica, inteligencia artificial, realidad aumentada, experiencias de realidad virtual y asistencia tecnológica. Esta primera versión entrega la landing page profesional, una demostración web interactiva en 3D/WebXR del aula virtual y el código fuente estructurado del proyecto Unity para Meta Quest 3S.',
  },
  {
    id: 'faq-ia',
    category: 'Inteligencia artificial',
    question: '¿Cómo funciona la inteligencia artificial dentro de la experiencia?',
    answer:
      'En el prototipo inicial se incluyen ejemplos guiados de prompts, ejercicios para distinguir instrucciones bien planteadas y una simulación de preguntas y respuestas basada en respuestas locales predefinidas. La arquitectura está diseñada mediante interfaces desacopladas para conectar posteriormente un servicio real de IA a través de un backend seguro, sin incluir claves privadas en la aplicación.',
  },
  {
    id: 'faq-ra',
    category: 'Realidad aumentada',
    question: '¿Qué tipo de actividades se pueden realizar con realidad aumentada?',
    answer:
      'La realidad aumentada se plantea para visualizar componentes de hardware en 3D, descomponer la estructura de una página web por capas, practicar configuraciones informáticas en entornos controlados y entrenar la detección de amenazas de ciberseguridad.',
  },
  {
    id: 'faq-quest',
    category: 'Meta Quest 3S',
    question: '¿Puedo ejecutar directamente la aplicación nativa de Meta Quest 3S desde esta web?',
    answer:
      'No. Una web no lanza directamente una aplicación nativa APK en Meta Quest 3S sin una integración específica. Desde esta página puedes abrir una vista previa interactiva en 3D (con soporte WebXR cuando el navegador lo ofrece) y consultar el proyecto Unity 6 con OpenXR y Meta XR SDK preparado para compilar el APK e instalarlo de forma autónoma en el visor.',
  },
  {
    id: 'faq-planes',
    category: 'Planes',
    question: '¿Cuál es el precio de los planes gratuito, Premium y Empresas?',
    answer:
      'Las tarifas definitivas se publicarán próximamente. Por el momento puedes consultar las modalidades previstas —Plan gratuito, Plan Premium y Plan Empresas— y solicitar información mediante el formulario de contacto.',
  },
  {
    id: 'faq-dispositivos',
    category: 'Dispositivos compatibles',
    question: '¿Qué dispositivos son compatibles con TechLearn 360?',
    answer:
      'La plataforma web y la demostración 3D funcionan en navegadores modernos de ordenador, tableta y teléfono móvil. La aplicación independiente TechLearn 360 VR está diseñada específicamente para Meta Quest 3S mediante Unity OpenXR y compilación Android autónoma.',
  },
];
