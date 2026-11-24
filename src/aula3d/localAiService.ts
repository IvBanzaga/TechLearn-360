/**
 * Servicio educativo de Inteligencia Artificial desacoplado (v1 local sin API externa).
 * Implementa la interfaz `EducationalAiProvider` para que en una futura v2 pueda
 * sustituirse por llamadas HTTP a un backend seguro sin modificar la interfaz de usuario.
 */

export type LearnerLevel = 'inicial' | 'intermedio';

export interface GuidedAiQuestion {
  id: 'web' | 'ai' | 'security';
  topic: string;
  question: string;
}

export interface GuidedAiAnswer {
  questionId: GuidedAiQuestion['id'];
  level: LearnerLevel;
  explanation: string;
  everydayExample: string;
  checkQuestion: string;
  checkOptions: string[];
  correctOptionIndex: number;
  checkFeedback: string;
}

export interface PromptComparisonChallenge {
  id: string;
  scenario: string;
  weakPrompt: string;
  weakIssues: string[];
  strongPrompt: string;
  strongParts: {
    contexto: string;
    rol: string;
    objetivo: string;
  };
  builderOptions: {
    id: string;
    text: string;
    hasContext: boolean;
    hasRole: boolean;
    hasGoal: boolean;
    feedback: string;
  }[];
}

export interface EducationalAiProvider {
  readonly modeLabel: string;
  getPreparedQuestions(): GuidedAiQuestion[];
  answerQuestion(questionId: GuidedAiQuestion['id'], level: LearnerLevel): Promise<GuidedAiAnswer>;
  getPromptChallenge(): PromptComparisonChallenge;
  evaluateCustomPrompt(promptText: string): {
    score: number;
    maxScore: number;
    hasContext: boolean;
    hasRole: boolean;
    hasGoal: boolean;
    summary: string;
    tip: string;
  };
}

const PREPARED_QUESTIONS: GuidedAiQuestion[] = [
  {
    id: 'web',
    topic: 'Desarrollo web',
    question: '¿Para qué sirve separar HTML y CSS al crear una página web?',
  },
  {
    id: 'ai',
    topic: 'Inteligencia artificial',
    question: '¿Cómo genera sus respuestas una IA generativa y por qué debo revisarlas?',
  },
  {
    id: 'security',
    topic: 'Ciberseguridad',
    question: '¿Por qué activar la verificación en dos pasos (2FA) protege tanto mi cuenta?',
  },
];

const ANSWERS_BY_TOPIC: Record<
  GuidedAiQuestion['id'],
  Record<LearnerLevel, Omit<GuidedAiAnswer, 'questionId' | 'level'>>
> = {
  web: {
    inicial: {
      explanation:
        'HTML define qué es cada bloque (títulos, menús, textos, botones) y CSS decide cómo se ve (colores, tamaños y distribución). Separarlos hace que cambiar el diseño sea rápido y ordenado.',
      everydayExample:
        'Como una casa: HTML son los muros, puertas y habitaciones; CSS es la pintura, la luz y la decoración.',
      checkQuestion: 'Si quieres cambiar el color de fondo de toda tu web sin tocar los textos, ¿qué archivo editas?',
      checkOptions: ['El archivo de estilos CSS', 'Solo las etiquetas HTML de texto', 'El router Wi-Fi'],
      correctOptionIndex: 0,
      checkFeedback:
        'Exacto: CSS controla colores, fuentes y diseño visual manteniendo el HTML limpio y semántico.',
    },
    intermedio: {
      explanation:
        'Separar la capa semántica (HTML5) de la capa de presentación (CSS) mejora la accesibilidad para lectores de pantalla, el posicionamiento SEO y el mantenimiento escalable mediante hojas de estilo reutilizables.',
      everydayExample:
        'Un mismo documento HTML puede adaptarse a móvil, ordenador e impresión cambiando únicamente reglas CSS responsivas.',
      checkQuestion: '¿Qué ventaja clave aporta usar etiquetas semánticas (<header>, <nav>, <main>) junto con CSS?',
      checkOptions: [
        'Accesibilidad, orden y mantenimiento claro en cualquier dispositivo',
        'Evita tener que escribir estilos visuales',
        'Hace que el servidor no necesite conexión a internet',
      ],
      correctOptionIndex: 0,
      checkFeedback:
        'Correcto: la semántica HTML estructura el significado y CSS adapta la presentación sin duplicar contenido.',
    },
  },
  ai: {
    inicial: {
      explanation:
        'Una IA generativa no "sabe" hechos como una enciclopedia fija: calcula qué palabras encajan mejor según los patrones que aprendió. Por eso redacta muy bien, pero a veces puede inventar datos.',
      everydayExample:
        'Como un ayudante muy rápido tomando apuntes: te ahorra tiempo redactando el borrador, pero tú siempre revisas los datos antes de entregarlo.',
      checkQuestion: '¿Qué es lo más recomendable hacer tras recibir una explicación o dato importante de una IA?',
      checkOptions: [
        'Revisar el contenido y contrastar datos clave antes de aplicarlo',
        'Copiar y enviar sin leerlo porque nunca se equivoca',
        'Compartir tus contraseñas para que te conozca mejor',
      ],
      correctOptionIndex: 0,
      checkFeedback:
        'Muy bien: la revisión humana crítica convierte a la IA en una herramienta fiable y segura.',
    },
    intermedio: {
      explanation:
        'Los modelos de lenguaje predicen tokens con base probabilística a partir de su entrenamiento y del contexto del prompt. Pueden sufrir "alucinaciones" si falta contexto verificable o si se piden datos exactos no aportados.',
      everydayExample:
        'Cuando le das un documento real como contexto y pides un resumen estructurado, la precisión sube drásticamente frente a preguntar sin referencias.',
      checkQuestion: '¿Qué práctica reduce más los errores al trabajar con un asistente de IA?',
      checkOptions: [
        'Aportar contexto claro, definir el objetivo y verificar el resultado final',
        'Escribir una sola palabra muy genérica',
        'Pedirle que adivine información privada sin contexto',
      ],
      correctOptionIndex: 0,
      checkFeedback:
        'Exacto: contexto específico + objetivo acotado + verificación humana es la base del trabajo profesional con IA.',
    },
  },
  security: {
    inicial: {
      explanation:
        'La verificación en dos pasos (2FA) añade un segundo candado: además de tu contraseña, exige un código temporal en tu móvil o llave de seguridad. Si alguien roba tu clave, no podrá entrar sin ese segundo código.',
      everydayExample:
        'Como entrar a un edificio donde necesitas tanto la llave física como un código temporal en tu teléfono.',
      checkQuestion: 'Si un atacante averigua tu contraseña pero tienes 2FA activado, ¿qué ocurre?',
      checkOptions: [
        'Se frena el acceso porque le falta el segundo código temporal',
        'Tu contraseña deja de ser necesaria',
        'El correo se borra automáticamente',
      ],
      correctOptionIndex: 0,
      checkFeedback:
        'Correcto: el segundo factor bloquea la gran mayoría de intentos de robo de cuentas.',
    },
    intermedio: {
      explanation:
        'La autenticación multifactor (MFA/2FA) combina algo que sabes (contraseña) con algo que posees (app autenticadora o llave FIDO2). Mitiga ataques de relleno de credenciales y phishing básico de contraseñas.',
      everydayExample:
        'Usar una app generadora de códigos TOTP es más resistente que el SMS porque no depende de la tarjeta SIM del operador.',
      checkQuestion: '¿Cuál de estas opciones refuerza mejor la protección de una cuenta crítica?',
      checkOptions: [
        'Contraseña única larga + app autenticadora 2FA',
        'La misma contraseña corta en todos los servicios',
        'Guardar la contraseña en un comentario público',
      ],
      correctOptionIndex: 0,
      checkFeedback:
        'Exacto: contraseña única gestionada de forma segura + 2FA mediante app o llave física.',
    },
  },
};

const PROMPT_CHALLENGE: PromptComparisonChallenge = {
  id: 'prompt-lab-1',
  scenario:
    'Quieres preparar una guía clara de ciberseguridad básica para un pequeño comercio sin personal informático.',
  weakPrompt: 'Dime cosas de ciberseguridad.',
  weakIssues: [
    'No indica quién escribe ni desde qué perfil (falta rol).',
    'No explica para quién es la guía (falta contexto).',
    'No concreta formato ni extensión (falta objetivo claro).',
  ],
  strongPrompt:
    'Actúa como formador en seguridad digital para pymes (Rol). Trabajo en una tienda pequeña de 4 personas sin equipo técnico (Contexto). Redacta una lista práctica de 5 medidas urgentes en lenguaje sencillo para proteger nuestro correo y copias de seguridad esta semana (Objetivo).',
  strongParts: {
    rol: 'Actúa como formador en seguridad digital para pymes',
    contexto: 'Tienda pequeña de 4 personas sin equipo técnico',
    objetivo: 'Lista práctica de 5 medidas urgentes en lenguaje sencillo para correo y copias',
  },
  builderOptions: [
    {
      id: 'opt-generic',
      text: 'Explícame ciberseguridad para empresas.',
      hasContext: false,
      hasRole: false,
      hasGoal: false,
      feedback:
        'Demasiado amplio: la IA responderá con teoría genérica que puede no encajar con una tienda pequeña.',
    },
    {
      id: 'opt-partial',
      text: 'Tengo una tienda pequeña. Dame 5 consejos de seguridad.',
      hasContext: true,
      hasRole: false,
      hasGoal: true,
      feedback:
        'Buen avance: incluye contexto y objetivo, pero le falta definir el rol o tono didáctico para evitar tecnicismos.',
    },
    {
      id: 'opt-structured',
      text: 'Actúa como asesor de ciberseguridad cercano. Dirijo una tienda de 4 personas sin equipo informático y necesito una lista de 5 pasos claros para proteger contraseñas y copias de seguridad.',
      hasContext: true,
      hasRole: true,
      hasGoal: true,
      feedback:
        'Excelente elección: combina Rol ("asesor cercano"), Contexto ("tienda de 4 personas sin equipo IT") y Objetivo concreto ("5 pasos claros para contraseñas y copias").',
    },
  ],
};

class LocalEducationalAiService implements EducationalAiProvider {
  public readonly modeLabel = 'Modo local v1 (sin API externa)';

  public getPreparedQuestions(): GuidedAiQuestion[] {
    return PREPARED_QUESTIONS;
  }

  public async answerQuestion(
    questionId: GuidedAiQuestion['id'],
    level: LearnerLevel,
  ): Promise<GuidedAiAnswer> {
    const data = ANSWERS_BY_TOPIC[questionId][level];
    return {
      questionId,
      level,
      ...data,
    };
  }

  public getPromptChallenge(): PromptComparisonChallenge {
    return PROMPT_CHALLENGE;
  }

  public evaluateCustomPrompt(promptText: string) {
    const normalized = promptText.toLowerCase();
    const hasRole =
      /act[uú]a como|eres un|como (profesor|formador|asesor|experto|t[eé]cnico|tutor|diseñador)/.test(
        normalized,
      );
    const hasContext =
      /soy |tengo |trabajo |empresa|tienda|estudiante|principiante|equipo|nivel|para un/.test(
        normalized,
      );
    const hasGoal =
      /lista|pasos|ejemplo|explica|resume|redacta|gu[ií]a|tabla|plan|medidas|consejos/.test(
        normalized,
      );

    const score = Number(hasRole) + Number(hasContext) + Number(hasGoal);
    const missing: string[] = [];
    if (!hasRole) missing.push('Rol (ej. "Actúa como tutor...")');
    if (!hasContext) missing.push('Contexto (ej. "Soy principiante / tengo una pyme...")');
    if (!hasGoal) missing.push('Objetivo concreto (ej. "Dame 5 pasos o un ejemplo...")');

    return {
      score,
      maxScore: 3,
      hasContext,
      hasRole,
      hasGoal,
      summary:
        score === 3
          ? 'Prompt completo: incluye rol, contexto y objetivo medible.'
          : `Prompt parcialmente estructurado (${score}/3 elementos detectados).`,
      tip:
        missing.length === 0
          ? 'Listo para obtener respuestas mucho más precisas y útiles.'
          : `Puedes mejorarlo añadiendo: ${missing.join(' · ')}.`,
    };
  }
}

/**
 * Instancia única exportada. En el futuro basta cambiar esta exportación por un
 * `RemoteBackendAiService` que consulte `/api/ai` sin alterar los componentes de la estación.
 */
export const aulaAiService: EducationalAiProvider = new LocalEducationalAiService();
