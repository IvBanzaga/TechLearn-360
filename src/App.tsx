import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { VrShowcaseSection } from './components/VrShowcaseSection';
import { SolutionsSection } from './components/SolutionsSection';
import { ProblemSection } from './components/ProblemSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { AiHighlightSection } from './components/AiHighlightSection';
import { ArSection } from './components/ArSection';
import { AudienceSection } from './components/AudienceSection';
import { PlansSection } from './components/PlansSection';
import { DifferentiationSection } from './components/DifferentiationSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { UnityProjectModal } from './components/UnityProjectModal';
import { LegalModal } from './components/LegalModal';
import { VrClassroomPreview } from './components/VrClassroomPreview';
import type { ClassroomScenarioId } from './three/classroomSceneBuilder';

export default function App() {
  const [classroomOpen, setClassroomOpen] = useState(false);
  const [classroomScenario, setClassroomScenario] = useState<ClassroomScenarioId>('classroom');
  const [unityModalOpen, setUnityModalOpen] = useState(false);
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'legal' | null>(null);
  const [preselectedService, setPreselectedService] = useState('');

  const scrollToContactWithService = (serviceName: string) => {
    setPreselectedService(serviceName);
    const contactEl = document.getElementById('contacto');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openClassroom = (scenario: ClassroomScenarioId = 'classroom') => {
    setClassroomScenario(scenario);
    setClassroomOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#0B162C]">
      <Navbar onStartClick={() => openClassroom('classroom')} />

      <main>
        {/* 1. Hero principal */}
        <HeroSection onOpenVrDemo={() => openClassroom('classroom')} />

        {/* 2. Experiencia VR, Aula TechLearn 360 (vista de presentación en landing) */}
        <VrShowcaseSection
          onEnterClassroom={openClassroom}
          onOpenUnitySpecs={() => setUnityModalOpen(true)}
        />

        {/* 3. Soluciones tecnológicas y problema que resolvemos */}
        <SolutionsSection onConsultPlan={scrollToContactWithService} />
        <ProblemSection />

        {/* 4. Formación */}
        <HowItWorksSection />

        {/* 5. Inteligencia artificial */}
        <AiHighlightSection onOpenAiInClassroom={() => openClassroom('ai')} />

        {/* 6. Realidad aumentada */}
        <ArSection onOpenVrDemo={() => openClassroom('explorer3d')} />

        {/* 7. Público objetivo */}
        <AudienceSection />

        {/* 8. Modelo de suscripción y diferenciación */}
        <PlansSection onSelectPlan={scrollToContactWithService} />
        <DifferentiationSection />

        {/* 9. Preguntas frecuentes */}
        <FaqSection />

        {/* 10. Contacto */}
        <ContactSection
          preselectedService={preselectedService}
          onOpenPrivacy={() => setLegalModalType('privacy')}
        />
      </main>

      {/* 11. Footer */}
      <Footer
        onOpenLegal={(type) => setLegalModalType(type)}
        onOpenVrDemo={() => openClassroom('classroom')}
      />

      {/* Aula 3D interactiva — solo se monta cuando el usuario entra explícitamente */}
      {classroomOpen && (
        <VrClassroomPreview
          initialScenario={classroomScenario}
          onExitClassroom={() => setClassroomOpen(false)}
        />
      )}

      <UnityProjectModal
        isOpen={unityModalOpen}
        onClose={() => setUnityModalOpen(false)}
        onLaunchWebPreview={() => {
          setUnityModalOpen(false);
          openClassroom('classroom');
        }}
      />

      <LegalModal type={legalModalType} onClose={() => setLegalModalType(null)} />
    </div>
  );
}
