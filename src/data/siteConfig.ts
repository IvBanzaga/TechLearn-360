export interface SocialLinkConfig {
  id: string;
  label: string;
  url: string;
  enabled: boolean;
}

export const SITE_CONFIG = {
  brandName: 'TechLearn 360',
  vrAppName: 'TechLearn 360 VR',
  slogan: 'Aprende. Practica. Aplica.',
  description:
    'Plataforma digital de formación y asistencia tecnológica con inteligencia artificial, realidad aumentada y experiencias inmersivas.',
  contactEmail: 'contacto@techlearn360.example',
  socialLinks: [
    { id: 'linkedin', label: 'LinkedIn', url: '#contacto', enabled: true },
    { id: 'youtube', label: 'YouTube', url: '#contacto', enabled: true },
    { id: 'github', label: 'GitHub', url: '#experiencia-vr', enabled: true },
    { id: 'instagram', label: 'Instagram', url: '#contacto', enabled: true },
  ] as SocialLinkConfig[],
  assets: {
    heroVrWorkspace: '/src/assets/images/hero_vr_learning_workspace_1795459363216.jpg',
    holographicWorkspace: '/assets/aistudio/Espacio_de_aprendizaje_hologr_fico_con_IA-1_759cb735.png',
    aiAssistantLearning: '/src/assets/images/ai_assistant_learning_1795464986378.jpg',
    arDevices3d: '/src/assets/images/ar_devices_3d_models_1795459363741.jpg',
    metaQuestClassroom: '/src/assets/images/meta_quest_classroom_vr_1795459363708.jpg',
  },
} as const;
