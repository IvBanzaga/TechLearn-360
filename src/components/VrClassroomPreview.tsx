import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type * as THREE from 'three';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Glasses,
  LogOut,
} from 'lucide-react';
import type { ClassroomScenarioId } from '../three/classroomSceneBuilder';
import {
  clearAulaProgress,
  loadAulaProgress,
  saveAulaProgress,
  STATIONS_CONFIG,
  type AulaProgressState,
  type HardwarePartId,
  type StationId,
  type WebBlockId,
} from '../aula3d/aulaConfig';
import { Aula3DViewport, type TouchMoveState } from '../aula3d/Aula3DViewport';
import { StationPracticeModal } from '../aula3d/StationPracticeModal';
import { useXRDetection } from '../hooks/useXRDetection';

interface VrClassroomPreviewProps {
  initialScenario?: ClassroomScenarioId;
  onExitClassroom: () => void;
}

function mapScenarioToStation(scenario: ClassroomScenarioId): StationId | null {
  switch (scenario) {
    case 'webdev':
      return 'web';
    case 'cybersecurity':
      return 'cyber';
    case 'ai':
      return 'ai';
    case 'explorer3d':
      return 'hardware';
    default:
      return null;
  }
}

export function VrClassroomPreview({
  initialScenario = 'classroom',
  onExitClassroom,
}: VrClassroomPreviewProps) {
  const initialStation = mapScenarioToStation(initialScenario);

  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const focusSeqRef = useRef(0);
  const touchMoveRef = useRef<TouchMoveState>({
    forward: false,
    backward: false,
    left: false,
    right: false,
  });

  const compatibility = useXRDetection();

  // Pantalla de bienvenida al entrar de forma general en el aula
  const [welcomeVisible, setWelcomeVisible] = useState(initialStation === null);
  const [activeStation, setActiveStation] = useState<StationId | null>(initialStation);
  const [focusRequest, setFocusRequest] = useState<{ stationId: StationId; seq: number } | null>(
    initialStation ? { stationId: initialStation, seq: 1 } : null,
  );
  const [nearestZone, setNearestZone] = useState('Sala principal');
  const [webXrStatus, setWebXrStatus] = useState<string | null>(null);

  // Estados sincronizados con objetos 3D interactivos
  const [selectedWebBlock, setSelectedWebBlock] = useState<WebBlockId>('header');
  const [selectedHardwarePart, setSelectedHardwarePart] = useState<HardwarePartId>('cpu');
  const [hardwareExploded, setHardwareExploded] = useState(false);
  const [hardwareRotY, setHardwareRotY] = useState(0);
  const [hardwareZoom, setHardwareZoom] = useState(1);

  // Progreso local persistente en localStorage
  const [progress, setProgress] = useState<AulaProgressState>(loadAulaProgress);

  useEffect(() => {
    saveAulaProgress(progress);
  }, [progress]);

  // Bloquear scroll de la landing mientras el Aula 3D esté a pantalla completa
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Tecla Escape: cierra el panel de estación primero; si no hay panel abierto, sale del aula
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeStation) {
          setActiveStation(null);
        } else {
          onExitClassroom();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeStation, onExitClassroom]);

  const navigateToStation = useCallback((stationId: StationId) => {
    setWelcomeVisible(false);
    focusSeqRef.current += 1;
    setFocusRequest({ stationId, seq: focusSeqRef.current });
    setActiveStation(stationId);
  }, []);

  const handleSelectWebBlock3D = useCallback((blockId: WebBlockId) => {
    setWelcomeVisible(false);
    setSelectedWebBlock(blockId);
    focusSeqRef.current += 1;
    setFocusRequest({ stationId: 'web', seq: focusSeqRef.current });
    setActiveStation('web');
  }, []);

  const handleSelectHardwarePart3D = useCallback((partId: HardwarePartId) => {
    setWelcomeVisible(false);
    setSelectedHardwarePart(partId);
    focusSeqRef.current += 1;
    setFocusRequest({ stationId: 'hardware', seq: focusSeqRef.current });
    setActiveStation('hardware');
  }, []);

  const handleSaveProgress = useCallback(
    (area: Exclude<StationId, 'progress'>, score: number, maxScore: number) => {
      const updatedAt = new Date().toLocaleTimeString('es-ES', {
        hour: '2-digit',
        minute: '2-digit',
      });
      setProgress((prev) => ({
        ...prev,
        [area]: { completed: true, score, maxScore, updatedAt },
      }));
    },
    [],
  );

  const handleResetProgress = useCallback(() => {
    clearAulaProgress();
    setProgress({});
  }, []);

  const handleEnterWebXr = async () => {
    setWebXrStatus(null);
    const navXr = (
      navigator as Navigator & {
        xr?: { requestSession: (mode: string, opts?: object) => Promise<XRSession> };
      }
    ).xr;
    if (!navXr || !rendererRef.current) {
      setWebXrStatus('WebXR no está disponible en este navegador.');
      return;
    }
    try {
      const session = await navXr.requestSession('immersive-vr', {
        optionalFeatures: ['local-floor', 'bounded-floor', 'hand-tracking'],
      });
      await rendererRef.current.xr.setSession(session);
      setWelcomeVisible(false);
    } catch {
      setWebXrStatus('No se pudo iniciar la sesión inmersiva WebXR en este dispositivo.');
    }
  };

  // Ratios de progreso para animar en vivo las 4 barras 3D de la Estación Progreso
  const progressRatios = useMemo<[number, number, number, number]>(() => {
    const order: Exclude<StationId, 'progress'>[] = ['web', 'cyber', 'ai', 'hardware'];
    return order.map((id) => {
      const rec = progress[id];
      if (!rec || !rec.completed || rec.maxScore <= 0) return 0;
      return Math.max(0.25, rec.score / rec.maxScore);
    }) as [number, number, number, number];
  }, [progress]);

  const setTouchDir = (dir: keyof TouchMoveState, pressed: boolean) => {
    touchMoveRef.current[dir] = pressed;
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden bg-[#081224] text-white select-none"
      role="dialog"
      aria-modal={true}
      aria-label="Aula TechLearn 360 · Entorno 3D navegable"
    >
      {/* 1. Escena 3D navegable a pantalla completa */}
      <Aula3DViewport
        welcomeVisible={welcomeVisible}
        activeStation={activeStation}
        focusRequest={focusRequest}
        selectedWebBlock={selectedWebBlock}
        selectedHardwarePart={selectedHardwarePart}
        hardwareExploded={hardwareExploded}
        hardwareRotY={hardwareRotY}
        hardwareZoom={hardwareZoom}
        progressRatios={progressRatios}
        compatibility={compatibility}
        touchMoveRef={touchMoveRef}
        onSelectStation={navigateToStation}
        onSelectWebBlock3D={handleSelectWebBlock3D}
        onSelectHardwarePart3D={handleSelectHardwarePart3D}
        onRendererReady={(r) => {
          rendererRef.current = r;
        }}
        onNearestZoneChange={setNearestZone}
      />

      {/* 2. HUD superior discreto (ubicación izquierda + WebXR real y Salida derecha) */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-start justify-between gap-3 p-3.5 sm:p-5">
        <div className="pointer-events-auto rounded-xl border border-white/15 bg-[#071122]/88 px-3.5 py-2">
          <div className="flex flex-wrap items-center gap-x-2 text-[11px] font-medium text-slate-300">
            <span className="font-semibold text-[#22D3EE]">Aula TechLearn 360</span>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <span className="text-white">{nearestZone}</span>
          </div>
          {!welcomeVisible && (
            <p className="mt-0.5 hidden text-[11px] text-slate-400 md:block">
              WASD / Flechas para caminar · Arrastra para mirar · Clic en cualquier estación
            </p>
          )}
        </div>

        <div className="pointer-events-auto flex flex-wrap items-center justify-end gap-2">
          {/* Botón WebXR real: solo visible si navigator.xr confirma soporte inmersivo */}
          {compatibility.webxrSupported && (
            <button
              type="button"
              onClick={handleEnterWebXr}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#06B6D4] px-3.5 py-2 text-xs font-bold text-[#071122] transition-colors hover:bg-[#22D3EE] cursor-pointer"
            >
              <Glasses className="h-3.5 w-3.5" aria-hidden="true" />
              Entrar en WebXR
            </button>
          )}

          <button
            type="button"
            onClick={onExitClassroom}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/20 bg-[#071122]/90 px-3.5 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-rose-400/50 hover:bg-[#1A1328] hover:text-white cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5 text-rose-300" aria-hidden="true" />
            Salir del Aula 3D
          </button>
        </div>
      </div>

      {/* Aviso puntual si falla el inicio de sesión WebXR */}
      {webXrStatus && (
        <div className="fixed top-20 left-1/2 z-40 -translate-x-1/2 rounded-xl border border-amber-400/40 bg-[#071122]/95 px-4 py-2 text-xs text-amber-200">
          {webXrStatus}
        </div>
      )}

      {/* 3. Pantalla de bienvenida superpuesta sobre la escena 3D desenfocada */}
      {welcomeVisible && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-[#060E1E]/55 p-4">
          <div className="w-full max-w-lg rounded-3xl border border-[#22D3EE]/35 bg-[#071122]/95 p-6 text-center shadow-2xl sm:p-8">
            <p className="text-xs font-semibold tracking-wide text-[#22D3EE]">
              Entorno 3D navegable · WebGL y WebXR
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Aula TechLearn 360
            </h1>
            <p className="mt-2 font-display text-base font-medium text-cyan-200">
              Aprende. Practica. Aplica.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-slate-300 sm:text-sm">
              Recorre libremente la sala curva y acércate a las 5 estaciones independientes de{' '}
              <strong className="text-white">
                Desarrollo Web, Ciberseguridad, IA Educativa, Hardware 3D y Progreso
              </strong>
              .
            </p>

            <div className="mt-5 grid grid-cols-3 gap-2 border-y border-white/10 py-3.5 text-[11px] text-slate-300">
              <div>
                <p className="font-bold text-white">WASD / Flechas</p>
                <p className="mt-0.5 text-slate-400">Caminar libre</p>
              </div>
              <div>
                <p className="font-bold text-white">Arrastrar</p>
                <p className="mt-0.5 text-slate-400">Girar cámara</p>
              </div>
              <div>
                <p className="font-bold text-white">Clic o barra</p>
                <p className="mt-0.5 text-slate-400">Ir a estación</p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setWelcomeVisible(false)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#06B6D4] px-6 py-3 text-sm font-bold text-[#071122] transition-colors hover:bg-[#22D3EE] cursor-pointer"
              >
                Entrar en el Aula 3D
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4. Panel interactivo de estación (cristal oscuro con acentos cian) */}
      {!welcomeVisible && activeStation && (
        <StationPracticeModal
          stationId={activeStation}
          selectedWebBlock={selectedWebBlock}
          selectedHardwarePart={selectedHardwarePart}
          hardwareExploded={hardwareExploded}
          progress={progress}
          onClose={() => setActiveStation(null)}
          onSelectWebBlock={setSelectedWebBlock}
          onSelectHardwarePart={setSelectedHardwarePart}
          onToggleHardwareExplode={() => setHardwareExploded((prev) => !prev)}
          onRotateHardwareLeft={() => setHardwareRotY((prev) => prev - Math.PI / 4)}
          onRotateHardwareRight={() => setHardwareRotY((prev) => prev + Math.PI / 4)}
          onZoomHardwareIn={() =>
            setHardwareZoom((prev) => Math.min(1.4, Number((prev + 0.14).toFixed(2))))
          }
          onZoomHardwareOut={() =>
            setHardwareZoom((prev) => Math.max(0.75, Number((prev - 0.14).toFixed(2))))
          }
          onResetHardwareTransform={() => {
            setHardwareExploded(false);
            setHardwareRotY(0);
            setHardwareZoom(1);
          }}
          onSaveProgress={handleSaveProgress}
          onResetProgress={handleResetProgress}
          onNavigateStation={navigateToStation}
        />
      )}

      {/* 5. Controles táctiles discretos en móvil (esquina inferior izquierda) */}
      {!welcomeVisible && !activeStation && (
        <div
          className="fixed bottom-20 left-3.5 z-20 grid grid-cols-3 gap-1 md:hidden"
          aria-label="Controles táctiles de desplazamiento"
        >
          <div />
          <button
            type="button"
            aria-label="Avanzar"
            onPointerDown={() => setTouchDir('forward', true)}
            onPointerUp={() => setTouchDir('forward', false)}
            onPointerLeave={() => setTouchDir('forward', false)}
            onPointerCancel={() => setTouchDir('forward', false)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-[#071122]/85 text-cyan-200 active:bg-[#06B6D4] active:text-[#071122]"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
          <div />
          <button
            type="button"
            aria-label="Izquierda"
            onPointerDown={() => setTouchDir('left', true)}
            onPointerUp={() => setTouchDir('left', false)}
            onPointerLeave={() => setTouchDir('left', false)}
            onPointerCancel={() => setTouchDir('left', false)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-[#071122]/85 text-cyan-200 active:bg-[#06B6D4] active:text-[#071122]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Retroceder"
            onPointerDown={() => setTouchDir('backward', true)}
            onPointerUp={() => setTouchDir('backward', false)}
            onPointerLeave={() => setTouchDir('backward', false)}
            onPointerCancel={() => setTouchDir('backward', false)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-[#071122]/85 text-cyan-200 active:bg-[#06B6D4] active:text-[#071122]"
          >
            <ArrowDown className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Derecha"
            onPointerDown={() => setTouchDir('right', true)}
            onPointerUp={() => setTouchDir('right', false)}
            onPointerLeave={() => setTouchDir('right', false)}
            onPointerCancel={() => setTouchDir('right', false)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-[#071122]/85 text-cyan-200 active:bg-[#06B6D4] active:text-[#071122]"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* 6. Barra inferior discreta de acceso rápido a las 5 estaciones */}
      {!welcomeVisible && (
        <nav
          aria-label="Acceso rápido a estaciones del Aula 3D"
          className="fixed bottom-3.5 left-1/2 z-40 max-w-[95vw] -translate-x-1/2 rounded-2xl border border-white/15 bg-[#071122]/92 p-1.5 shadow-xl shadow-black/50"
        >
          <div className="flex items-center gap-1 overflow-x-auto">
            {STATIONS_CONFIG.map((st) => {
              const isActive = activeStation === st.id;
              const isCompleted =
                st.id !== 'progress' && Boolean(progress[st.id]?.completed);

              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => navigateToStation(st.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#06B6D4] text-[#071122]'
                      : 'text-slate-200 hover:bg-white/[0.08] hover:text-white'
                  }`}
                >
                  <span>{st.shortLabel}</span>
                  {isCompleted && (
                    <CheckCircle2
                      className={`h-3.5 w-3.5 ${
                        isActive ? 'text-[#071122]' : 'text-emerald-400'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
}
