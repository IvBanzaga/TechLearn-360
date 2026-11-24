import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { DeskCategoryId } from '../../data/workDeskContent';
import type { ExplorerModelId, PcComponentId, WebElementId } from '../../data/workDeskTypes';
import { buildWorkDeskScene, type WorkDeskSceneRefs } from '../../three/workDeskBuilder';
import type { XRCompatibilityState } from '../../hooks/useXRDetection';
import { SITE_CONFIG } from '../../data/siteConfig';

interface WorkDesk3DProps {
  activeCategory: DeskCategoryId | null;
  animationsEnabled: boolean;
  compatibility: XRCompatibilityState;
  selectedWebElement: WebElementId;
  activeExplorerModel: ExplorerModelId;
  selectedExplorerPart: string;
  modelTargetRotationY: number;
  modelTargetZoom: number;
  categoryProgressRatios: [number, number, number, number];
  resetCameraTrigger: number;
  layoutMode: 'split' | 'board' | 'scene3d';
  onSelectCategory: (categoryId: DeskCategoryId) => void;
  onClickWebElement3D: (elementId: WebElementId) => void;
  onClickExplorerPart3D: (partId: string) => void;
  onRendererReady?: (renderer: THREE.WebGLRenderer | null) => void;
  onUserOrbitStart?: () => void;
}

const _raycaster = new THREE.Raycaster();
const _pointer = new THREE.Vector2();
const _targetCamPos = new THREE.Vector3(0, 3.05, 3.35);
const _targetLookAt = new THREE.Vector3(0, 1.05, 0.42);

function getCameraPreset(category: DeskCategoryId | null): {
  pos: [number, number, number];
  look: [number, number, number];
} {
  if (!category) {
    // Clean, unobstructed ergonomic view focused directly on the 6 desk cards
    return { pos: [0, 3.05, 3.35], look: [0, 1.05, 0.42] };
  }
  if (category === 'explorer3d' || category === 'webdev') {
    // Focused view on the rear holographic 3D model while keeping the desk cleanly below
    return { pos: [1.05, 2.75, 1.45], look: [0, 2.32, -1.78] };
  }
  // Balanced framing showing the rear display clearly behind the unobstructed desk
  return { pos: [0, 2.85, 2.55], look: [0, 1.9, -0.95] };
}

export function WorkDesk3D({
  activeCategory,
  animationsEnabled,
  compatibility,
  selectedWebElement,
  activeExplorerModel,
  selectedExplorerPart,
  modelTargetRotationY,
  modelTargetZoom,
  categoryProgressRatios,
  resetCameraTrigger,
  layoutMode,
  onSelectCategory,
  onClickWebElement3D,
  onClickExplorerPart3D,
  onRendererReady,
  onUserOrbitStart,
}: WorkDesk3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const sceneRefs = useRef<WorkDeskSceneRefs | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const cameraTransitionActive = useRef(false);
  const hoveredCategoryRef = useRef<DeskCategoryId | null>(null);

  const [sceneReady, setSceneReady] = useState(false);
  const [webglError, setWebglError] = useState(!compatibility.webglSupported);

  const stateRef = useRef({
    activeCategory,
    animationsEnabled,
    selectedWebElement,
    activeExplorerModel,
    selectedExplorerPart,
    modelTargetRotationY,
    modelTargetZoom,
    categoryProgressRatios,
    layoutMode,
  });

  stateRef.current = {
    activeCategory,
    animationsEnabled,
    selectedWebElement,
    activeExplorerModel,
    selectedExplorerPart,
    modelTargetRotationY,
    modelTargetZoom,
    categoryProgressRatios,
    layoutMode,
  };

  const callbacksRef = useRef({
    onSelectCategory,
    onClickWebElement3D,
    onClickExplorerPart3D,
    onUserOrbitStart,
  });
  callbacksRef.current = {
    onSelectCategory,
    onClickWebElement3D,
    onClickExplorerPart3D,
    onUserOrbitStart,
  };

  // Smooth camera transition whenever active category or reset trigger changes
  useEffect(() => {
    const preset = getCameraPreset(activeCategory);
    _targetCamPos.set(...preset.pos);
    _targetLookAt.set(...preset.look);
    cameraTransitionActive.current = true;
  }, [activeCategory, resetCameraTrigger]);

  // Immediate resize sync when layout mode switches (split / board / scene3d)
  useEffect(() => {
    if (layoutMode === 'board') return;
    const raf = requestAnimationFrame(() => {
      if (!mountRef.current || !rendererRef.current || !cameraRef.current) return;
      const w = mountRef.current.clientWidth;
      const h = Math.max(mountRef.current.clientHeight, 1);
      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    });
    return () => cancelAnimationFrame(raf);
  }, [layoutMode]);

  useEffect(() => {
    if (!mountRef.current) return;
    const container = mountRef.current;
    const isSoftwareGl = compatibility.isSoftwareRenderer;
    const isCompactDevice = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      setSceneReady(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, isCompactDevice ? 1.5 : 2),
    );
    renderer.shadowMap.enabled = !isSoftwareGl && !isCompactDevice;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setSize(container.clientWidth, Math.max(container.clientHeight, 1));
    renderer.xr.enabled = true;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;
    onRendererReady?.(renderer);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x070f1f);
    scene.fog = new THREE.FogExp2(0x070f1f, 0.036);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    const initialPreset = getCameraPreset(stateRef.current.activeCategory);
    const camera = new THREE.PerspectiveCamera(
      48,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      65,
    );
    camera.position.set(...initialPreset.pos);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.065;
    controls.enablePan = true;
    controls.enableZoom = true;
    controls.enableRotate = true;
    controls.maxPolarAngle = Math.PI / 2 - 0.08;
    controls.minPolarAngle = 0.25;
    controls.minDistance = 1.85;
    controls.maxDistance = 8.5;
    controls.target.set(...initialPreset.look);
    controls.update();

    controls.addEventListener('start', () => {
      cameraTransitionActive.current = false;
      callbacksRef.current.onUserOrbitStart?.();
    });

    // Conserved warm/cool studio 3-point + hemisphere lighting
    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x091326, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.65);
    keyLight.position.set(4.5, 8.2, 5.2);
    if (!isSoftwareGl && !isCompactDevice) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimCyan = new THREE.DirectionalLight(0x22d3ee, 0.95);
    rimCyan.position.set(-5.5, 4.5, -4.8);
    scene.add(rimCyan);

    const rimViolet = new THREE.DirectionalLight(0x8b5cf6, 0.72);
    rimViolet.position.set(5.5, 3.8, -4.5);
    scene.add(rimViolet);

    const built = buildWorkDeskScene(
      scene,
      renderer.capabilities.getMaxAnisotropy(),
      isSoftwareGl,
      isCompactDevice,
    );
    sceneRefs.current = built;

    // WebXR laser pointers for compatible VR headsets (Meta Quest 3S)
    const xrRayGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0, -4.5),
    ]);
    const xrRayMat = new THREE.LineBasicMaterial({ color: 0x22d3ee });
    const controller0 = renderer.xr.getController(0);
    controller0.add(new THREE.Line(xrRayGeo, xrRayMat));
    scene.add(controller0);

    const controller1 = renderer.xr.getController(1);
    controller1.add(new THREE.Line(xrRayGeo, xrRayMat));
    scene.add(controller1);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }
    setSceneReady(true);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    const onContextRestored = () => setWebglError(false);
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const isObjectVisible = (obj: THREE.Object3D | null): boolean => {
      let cur: THREE.Object3D | null = obj;
      while (cur) {
        if (!cur.visible) return false;
        cur = cur.parent;
      }
      return true;
    };

    const handleIntersectHit = (hitObj: THREE.Object3D) => {
      const data = hitObj.userData;
      if (data.actionType === 'selectDeskCategory' && data.categoryId) {
        callbacksRef.current.onSelectCategory(data.categoryId as DeskCategoryId);
      } else if (data.actionType === 'selectWebLayer' && data.layerId) {
        callbacksRef.current.onClickWebElement3D(data.layerId as WebElementId);
      } else if (data.actionType === 'selectExplorerPart' && data.partId) {
        callbacksRef.current.onClickExplorerPart3D(data.partId as string);
      }
    };

    const getVisibleHit = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      _pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      _raycaster.setFromCamera(_pointer, camera);
      const hits = _raycaster.intersectObjects(built.clickableTargets, false);
      return hits.find((hit) => isObjectVisible(hit.object));
    };

    const tempMatrix = new THREE.Matrix4();
    const onXrSelect = (event: { target: THREE.Object3D }) => {
      const ctrl = event.target;
      tempMatrix.identity().extractRotation(ctrl.matrixWorld);
      _raycaster.ray.origin.setFromMatrixPosition(ctrl.matrixWorld);
      _raycaster.ray.direction.set(0, 0, -1).applyMatrix4(tempMatrix);
      const hits = _raycaster.intersectObjects(built.clickableTargets, false);
      const visibleHit = hits.find((hit) => isObjectVisible(hit.object));
      if (visibleHit) {
        handleIntersectHit(visibleHit.object);
      }
    };
    controller0.addEventListener('selectstart', onXrSelect);
    controller1.addEventListener('selectstart', onXrSelect);

    let pointerDownX = 0;
    let pointerDownY = 0;
    let lastHoverCheck = 0;

    const onPointerDown = (event: PointerEvent) => {
      pointerDownX = event.clientX;
      pointerDownY = event.clientY;
    };

    const onPointerMove = (event: PointerEvent) => {
      const now = performance.now();
      if (now - lastHoverCheck < 65) return;
      lastHoverCheck = now;
      const hit = getVisibleHit(event.clientX, event.clientY);
      renderer.domElement.style.cursor = hit ? 'pointer' : 'grab';
      if (hit?.object.userData.actionType === 'selectDeskCategory') {
        hoveredCategoryRef.current = hit.object.userData.categoryId as DeskCategoryId;
      } else {
        hoveredCategoryRef.current = null;
      }
    };

    const onPointerUp = (event: PointerEvent) => {
      const dist = Math.hypot(event.clientX - pointerDownX, event.clientY - pointerDownY);
      if (dist > 7) return;
      const hit = getVisibleHit(event.clientX, event.clientY);
      if (hit) {
        handleIntersectHit(hit.object);
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    const resizeObserver = new ResizeObserver(() => {
      if (!mountRef.current) return;
      const w = mountRef.current.clientWidth;
      const h = Math.max(mountRef.current.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let frameId = 0;
    let disposed = false;
    let animTime = 0;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function updateScene(delta: number) {
      const st = stateRef.current;
      const refs = sceneRefs.current;
      if (!refs) return;

      if (st.animationsEnabled) {
        animTime += delta;
        refs.ambientParticles.rotation.y = animTime * 0.03;
      }

      // Highlight & subtly elevate hovered or selected 3D desk cards
      (Object.keys(refs.deskCategoryCards) as DeskCategoryId[]).forEach((cid) => {
        const card = refs.deskCategoryCards[cid];
        const isSelected = st.activeCategory === cid;
        const isHovered = hoveredCategoryRef.current === cid;
        const targetY = card.baseLocalY + (isSelected ? 0.045 : isHovered ? 0.025 : 0);
        const targetEmissive = isSelected ? 0.78 : isHovered ? 0.52 : 0.22;
        card.group.position.y = THREE.MathUtils.damp(card.group.position.y, targetY, 8, delta);
        card.borderMat.emissiveIntensity = THREE.MathUtils.damp(
          card.borderMat.emissiveIntensity,
          targetEmissive,
          8,
          delta,
        );
      });

      // Keep the main desk board 100% clean: show decorative animations only when enabled
      refs.ambientParticles.visible = st.animationsEnabled;
      refs.idleEmblemGroup.visible = st.activeCategory === null && st.animationsEnabled;
      refs.webGroup.visible = st.activeCategory === 'webdev';
      refs.aiGroup.visible = st.activeCategory === 'ai';
      refs.cyberGroup.visible = st.activeCategory === 'cybersecurity';
      refs.explorerGroup.visible = st.activeCategory === 'explorer3d';
      refs.progressGroup.visible = st.activeCategory === 'progress';
      refs.toolsGroup.visible = st.activeCategory === 'tools';

      if (st.animationsEnabled) {
        const diamond = refs.idleEmblemGroup.getObjectByName('brandDiamond');
        const orbitA = refs.idleEmblemGroup.getObjectByName('brandOrbitA');
        const orbitB = refs.idleEmblemGroup.getObjectByName('brandOrbitB');
        if (diamond && orbitA && orbitB) {
          diamond.rotation.y = animTime * 0.65;
          orbitA.rotation.z = animTime * 0.45;
          orbitB.rotation.x = -0.55 + Math.sin(animTime * 0.5) * 0.15;
        }
        refs.neuralCore.rotation.y = animTime * 0.36;
        refs.neuralCore.position.y = 0.72 + Math.sin(animTime * 1.4) * 0.04;
        refs.cyberShield.rotation.y = Math.sin(animTime * 0.7) * 0.25;
        refs.cyberPackets.forEach((p) => {
          const t = (animTime * p.speed + p.offset) % 1;
          p.mesh.position.lerpVectors(p.start, p.end, t);
        });
        refs.toolsGroup.rotation.y = animTime * 0.35;
      }

      // Highlight selected Web Dev 3D block on the desk stage
      (['header', 'nav', 'content', 'footer'] as const).forEach((layerKey) => {
        const grp = refs.webLayerGroups[layerKey];
        const isSel = st.selectedWebElement === layerKey;
        const baseZ = grp.userData.baseZ as number;
        grp.position.z = THREE.MathUtils.damp(grp.position.z, isSel ? baseZ + 0.36 : baseZ, 7, delta);
        const s = THREE.MathUtils.damp(grp.scale.x, isSel ? 1.04 : 1.0, 7, delta);
        grp.scale.setScalar(s);
        refs.webLayerMaterials[layerKey].emissiveIntensity = THREE.MathUtils.damp(
          refs.webLayerMaterials[layerKey].emissiveIntensity,
          isSel ? 0.6 : 0.14,
          7,
          delta,
        );
      });

      // Explorer 3D models (PC, Mobile, Network) on the desk stage
      (['pc', 'mobile', 'network'] as const).forEach((mKey) => {
        const grp = refs.explorerModels[mKey];
        grp.visible = st.activeExplorerModel === mKey;
        if (grp.visible) {
          const sc = THREE.MathUtils.damp(grp.scale.x, st.modelTargetZoom, 7, delta);
          grp.scale.setScalar(sc);
          grp.rotation.y = THREE.MathUtils.damp(grp.rotation.y, st.modelTargetRotationY, 6, delta);
        }
      });

      (['cpu', 'ram', 'storage', 'motherboard'] as PcComponentId[]).forEach((cid) => {
        const isSel = st.selectedExplorerPart === cid;
        refs.pcComponentMaterials[cid].forEach((m) => {
          m.emissiveIntensity = THREE.MathUtils.damp(
            m.emissiveIntensity,
            isSel ? 0.72 : 0.14,
            7,
            delta,
          );
        });
      });

      (['display', 'sensors', 'soc'] as const).forEach((pid) => {
        const isSel = st.selectedExplorerPart === pid;
        refs.mobilePartMaterials[pid].emissiveIntensity = THREE.MathUtils.damp(
          refs.mobilePartMaterials[pid].emissiveIntensity,
          isSel ? 0.72 : 0.18,
          7,
          delta,
        );
      });

      (['router', 'antennas', 'ports'] as const).forEach((pid) => {
        const isSel = st.selectedExplorerPart === pid;
        refs.networkPartMaterials[pid].emissiveIntensity = THREE.MathUtils.damp(
          refs.networkPartMaterials[pid].emissiveIntensity,
          isSel ? 0.72 : 0.18,
          7,
          delta,
        );
      });

      // Live 3D progress bars reflecting real session completion per educational area
      refs.progressBars.forEach((bar, i) => {
        const ratio = Math.max(0.18, st.categoryProgressRatios[i] ?? 0.18);
        const h = THREE.MathUtils.damp(bar.scale.y, ratio * 1.25, 6, delta);
        bar.scale.y = h;
        bar.position.y = h * 0.5 + 0.08;
      });

      if (cameraTransitionActive.current && !renderer.xr.isPresenting) {
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetCamPos.x, 5.5, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetCamPos.y, 5.5, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetCamPos.z, 5.5, delta);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetLookAt.x, 5.5, delta);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetLookAt.y, 5.5, delta);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetLookAt.z, 5.5, delta);

        if (
          camera.position.distanceTo(_targetCamPos) < 0.03 &&
          controls.target.distanceTo(_targetLookAt) < 0.03
        ) {
          cameraTransitionActive.current = false;
        }
      }

      if (!renderer.xr.isPresenting) {
        controls.update();
      }
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      if (stateRef.current.layoutMode !== 'board') {
        updateScene(delta);
        renderer.render(scene, camera);
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else if (!renderer.xr.isPresenting) {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      renderer.setAnimationLoop(null);
      resizeObserver.disconnect();
      controller0.removeEventListener('selectstart', onXrSelect);
      controller1.removeEventListener('selectstart', onXrSelect);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      controls.dispose();
      xrRayGeo.dispose();
      xrRayMat.dispose();
      built.disposables.geometries.forEach((g) => g.dispose());
      built.disposables.materials.forEach((m) => m.dispose());
      built.disposables.textures.forEach((t) => t.dispose());
      envRT.dispose();
      renderer.dispose();
      rendererRef.current = null;
      sceneRefs.current = null;
      onRendererReady?.(null);
    };
  }, [compatibility.isSoftwareRenderer]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <div ref={mountRef} className="absolute inset-0 h-full w-full" />

      {!sceneReady && !webglError && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-3 bg-[#070F1F] p-6 text-center">
          <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#06B6D4]/30 border-t-[#22D3EE]" />
          <p className="font-display text-sm font-semibold text-white">
            Preparando la mesa de trabajo 3D...
          </p>
          <p className="text-xs text-slate-400">
            Cargando superficie interactiva, iluminación del aula y modelos educativos.
          </p>
        </div>
      )}

      {webglError && (
        <div className="absolute inset-0 z-10 flex flex-col justify-between bg-[#070F1F]">
          <img
            src={SITE_CONFIG.assets.metaQuestClassroom}
            alt="Vista alternativa del Aula TechLearn 360"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-50"
          />
          <div className="absolute inset-x-4 top-24 mx-auto max-w-lg rounded-2xl border border-white/15 bg-[#070F1F]/92 p-5 text-center">
            <p className="font-display text-base font-bold text-white">
              Alternativa visual · WebGL no disponible en este navegador
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              Todas las categorías, actividades educativas y herramientas siguen completamente
              operativas en el tablero inferior.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
