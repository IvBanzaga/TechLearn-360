import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  STATIONS_CONFIG,
  type HardwarePartId,
  type StationId,
  type WebBlockId,
} from './aulaConfig';
import { buildHallScene, type HallSceneRefs } from './hallSceneBuilder';
import type { XRCompatibilityState } from '../hooks/useXRDetection';
import { SITE_CONFIG } from '../data/siteConfig';

export interface TouchMoveState {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
}

interface Aula3DViewportProps {
  welcomeVisible: boolean;
  activeStation: StationId | null;
  focusRequest: { stationId: StationId; seq: number } | null;
  selectedWebBlock: WebBlockId;
  selectedHardwarePart: HardwarePartId;
  hardwareExploded: boolean;
  hardwareRotY: number;
  hardwareZoom: number;
  progressRatios: [number, number, number, number];
  compatibility: XRCompatibilityState;
  touchMoveRef: React.MutableRefObject<TouchMoveState>;
  onSelectStation: (stationId: StationId) => void;
  onSelectWebBlock3D: (blockId: WebBlockId) => void;
  onSelectHardwarePart3D: (partId: HardwarePartId) => void;
  onRendererReady?: (renderer: THREE.WebGLRenderer | null) => void;
  onNearestZoneChange?: (label: string) => void;
}

// Pre-allocated math helpers outside render loop (zero GC per frame)
const _raycaster = new THREE.Raycaster();
const _pointer = new THREE.Vector2();
const _forward = new THREE.Vector3();
const _right = new THREE.Vector3();
const _moveVec = new THREE.Vector3();
const _tempTarget = new THREE.Vector3();
const _tempMatrix = new THREE.Matrix4();

function shortestAngleDiff(current: number, target: number): number {
  let diff = ((target - current + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return diff;
}

function computeYawPitch(
  from: [number, number, number],
  to: [number, number, number],
): { yaw: number; pitch: number } {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const dz = to[2] - from[2];
  const horiz = Math.hypot(dx, dz) || 0.0001;
  const yaw = Math.atan2(-dx, -dz);
  const pitch = THREE.MathUtils.clamp(Math.atan2(dy, horiz), -0.52, 0.52);
  return { yaw, pitch };
}

export function Aula3DViewport({
  welcomeVisible,
  activeStation,
  focusRequest,
  selectedWebBlock,
  selectedHardwarePart,
  hardwareExploded,
  hardwareRotY,
  hardwareZoom,
  progressRatios,
  compatibility,
  touchMoveRef,
  onSelectStation,
  onSelectWebBlock3D,
  onSelectHardwarePart3D,
  onRendererReady,
  onNearestZoneChange,
}: Aula3DViewportProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const sceneRefs = useRef<HallSceneRefs | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);

  const [sceneReady, setSceneReady] = useState(false);
  const [webglError, setWebglError] = useState(!compatibility.webglSupported);

  // Estado mutable leído desde el loop de animación sin desmontar el canvas WebGL
  const stateRef = useRef({
    welcomeVisible,
    activeStation,
    selectedWebBlock,
    selectedHardwarePart,
    hardwareExploded,
    hardwareRotY,
    hardwareZoom,
    progressRatios,
  });
  stateRef.current = {
    welcomeVisible,
    activeStation,
    selectedWebBlock,
    selectedHardwarePart,
    hardwareExploded,
    hardwareRotY,
    hardwareZoom,
    progressRatios,
  };

  const callbacksRef = useRef({
    onSelectStation,
    onSelectWebBlock3D,
    onSelectHardwarePart3D,
    onNearestZoneChange,
  });
  callbacksRef.current = {
    onSelectStation,
    onSelectWebBlock3D,
    onSelectHardwarePart3D,
    onNearestZoneChange,
  };

  // Estado de cámara en primera persona + transición guiada por estación
  const camNavRef = useRef({
    yaw: 0,
    pitch: -0.02,
    glideActive: false,
    targetPos: new THREE.Vector3(0, 1.72, 7.6),
    targetYaw: 0,
    targetPitch: -0.02,
    cursorNdcX: 0,
    cursorNdcY: 0,
  });

  // Activar transición suave cuando el usuario elige una estación
  useEffect(() => {
    if (!focusRequest) return;
    const st = STATIONS_CONFIG.find((s) => s.id === focusRequest.stationId);
    if (!st) return;
    const { yaw, pitch } = computeYawPitch(st.cameraPos, st.cameraLookAt);
    camNavRef.current.targetPos.set(...st.cameraPos);
    camNavRef.current.targetYaw = yaw;
    camNavRef.current.targetPitch = pitch;
    camNavRef.current.glideActive = true;
  }, [focusRequest]);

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
    renderer.toneMappingExposure = 1.08;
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
    scene.background = new THREE.Color(0x0b162a);
    scene.fog = new THREE.FogExp2(0x0b162a, 0.018);

    // Entorno PBR de estudio obligatorio para reflejos realistas en metales y suelo
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(
      58,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      65,
    );
    camera.rotation.order = 'YXZ';
    camera.position.set(0, 1.72, 7.6);
    camera.rotation.set(-0.02, 0, 0);

    // Iluminación arquitectónica equilibrada: luz natural suave desde el ventanal + relleno frío + acento cian
    const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0x0f1c36, 1.05);
    scene.add(hemiLight);

    const windowDaylight = new THREE.DirectionalLight(0xfffbeb, 1.55);
    windowDaylight.position.set(0, 7.2, -13.5);
    if (!isSoftwareGl && !isCompactDevice) {
      windowDaylight.castShadow = true;
      windowDaylight.shadow.mapSize.set(1024, 1024);
      windowDaylight.shadow.camera.left = -12;
      windowDaylight.shadow.camera.right = 12;
      windowDaylight.shadow.camera.top = 12;
      windowDaylight.shadow.camera.bottom = -12;
      windowDaylight.shadow.bias = -0.0005;
      windowDaylight.shadow.normalBias = 0.02;
    }
    scene.add(windowDaylight);

    const fillLeft = new THREE.DirectionalLight(0x38bdf8, 0.45);
    fillLeft.position.set(-9, 4.5, 6);
    scene.add(fillLeft);

    const fillRight = new THREE.DirectionalLight(0x93c5fd, 0.4);
    fillRight.position.set(9, 4.5, 6);
    scene.add(fillRight);

    const built = buildHallScene(
      scene,
      renderer.capabilities.getMaxAnisotropy(),
      isSoftwareGl,
      isCompactDevice,
    );
    sceneRefs.current = built;

    // Punteros láser WebXR para visores compatibles (Meta Quest 3S)
    const xrRayGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0, -5),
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

    // Gestión de pérdida/restauración de contexto WebGL
    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    const onContextRestored = () => setWebglError(false);
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    // Controles de teclado WASD / Flechas
    const keys: Record<string, boolean> = {};
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA' ||
        document.activeElement?.tagName === 'SELECT'
      ) {
        return;
      }
      keys[e.code] = true;
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keys[e.code] = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    // Raycasting e interacción de clic / arrastre de cámara
    const handleHit = (obj: THREE.Object3D) => {
      const data = obj.userData;
      if (data.actionType === 'selectWebBlock' && data.blockId) {
        callbacksRef.current.onSelectWebBlock3D(data.blockId as WebBlockId);
      } else if (data.actionType === 'selectHardwarePart' && data.partId) {
        callbacksRef.current.onSelectHardwarePart3D(data.partId as HardwarePartId);
      } else if (data.actionType === 'focusStation' && data.stationId) {
        callbacksRef.current.onSelectStation(data.stationId as StationId);
      }
    };

    const raycastAtClient = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      _pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      _raycaster.setFromCamera(_pointer, camera);
      const hits = _raycaster.intersectObjects(built.clickableTargets, false);
      return hits[0] ?? null;
    };

    const onXrSelect = (event: { target: THREE.Object3D }) => {
      const ctrl = event.target;
      _tempMatrix.identity().extractRotation(ctrl.matrixWorld);
      _raycaster.ray.origin.setFromMatrixPosition(ctrl.matrixWorld);
      _raycaster.ray.direction.set(0, 0, -1).applyMatrix4(_tempMatrix);
      const hits = _raycaster.intersectObjects(built.clickableTargets, false);
      if (hits[0]) handleHit(hits[0].object);
    };
    controller0.addEventListener('selectstart', onXrSelect);
    controller1.addEventListener('selectstart', onXrSelect);

    let isDragging = false;
    let downX = 0;
    let downY = 0;
    let lastX = 0;
    let lastY = 0;
    let dragDistance = 0;
    let lastHoverTs = 0;

    const onPointerDown = (e: PointerEvent) => {
      if (stateRef.current.welcomeVisible) return;
      isDragging = true;
      downX = e.clientX;
      downY = e.clientY;
      lastX = e.clientX;
      lastY = e.clientY;
      dragDistance = 0;
      renderer.domElement.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      camNavRef.current.cursorNdcX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      camNavRef.current.cursorNdcY = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        dragDistance += Math.hypot(dx, dy);

        if (dragDistance > 3) {
          camNavRef.current.glideActive = false;
          camNavRef.current.yaw -= dx * 0.0042;
          camNavRef.current.pitch = THREE.MathUtils.clamp(
            camNavRef.current.pitch - dy * 0.0034,
            -0.52,
            0.52,
          );
        }
        renderer.domElement.style.cursor = 'grabbing';
        return;
      }

      const now = performance.now();
      if (now - lastHoverTs < 65) return;
      lastHoverTs = now;
      const hit = raycastAtClient(e.clientX, e.clientY);
      renderer.domElement.style.cursor = hit ? 'pointer' : 'grab';
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      if (renderer.domElement.hasPointerCapture(e.pointerId)) {
        renderer.domElement.releasePointerCapture(e.pointerId);
      }
      const totalMove = Math.hypot(e.clientX - downX, e.clientY - downY);
      if (totalMove < 7 && !stateRef.current.welcomeVisible) {
        const hit = raycastAtClient(e.clientX, e.clientY);
        if (hit) handleHit(hit.object);
      }
      renderer.domElement.style.cursor = 'grab';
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
    let elapsed = 0;
    let lastZoneCheck = 0;
    let currentZoneLabel = 'Plaza central';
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
      const nav = camNavRef.current;
      if (!refs) return;

      elapsed += delta;

      // 1. Movimiento libre en primera persona (WASD / flechas / D-pad táctil) con colisiones suaves
      if (!st.welcomeVisible && !renderer.xr.isPresenting) {
        const tm = touchMoveRef.current;
        const moveF =
          Number(Boolean(keys['KeyW'] || keys['ArrowUp'] || tm.forward)) -
          Number(Boolean(keys['KeyS'] || keys['ArrowDown'] || tm.backward));
        const moveR =
          Number(Boolean(keys['KeyD'] || keys['ArrowRight'] || tm.right)) -
          Number(Boolean(keys['KeyA'] || keys['ArrowLeft'] || tm.left));

        if (moveF !== 0 || moveR !== 0) {
          nav.glideActive = false;
          _forward.set(-Math.sin(nav.yaw), 0, -Math.cos(nav.yaw));
          _right.set(Math.cos(nav.yaw), 0, -Math.sin(nav.yaw));
          _moveVec
            .set(0, 0, 0)
            .addScaledVector(_forward, moveF)
            .addScaledVector(_right, moveR);
          if (_moveVec.lengthSq() > 0) {
            _moveVec.normalize().multiplyScalar(4.2 * delta);
            camera.position.x += _moveVec.x;
            camera.position.z += _moveVec.z;
          }

          // Colisión suave contra el perímetro curvo de la sala
          const distFromOrigin = Math.hypot(camera.position.x, camera.position.z);
          if (distFromOrigin > refs.hallWalkRadius) {
            const ratio = refs.hallWalkRadius / distFromOrigin;
            camera.position.x *= ratio;
            camera.position.z *= ratio;
          }

          // Colisiones suaves circulares contra cada una de las 5 estaciones
          const playerRadius = 0.68;
          for (const col of refs.colliders) {
            const dx = camera.position.x - col.x;
            const dz = camera.position.z - col.z;
            const dist = Math.hypot(dx, dz) || 0.001;
            const minD = col.r + playerRadius;
            if (dist < minD) {
              const push = (minD - dist) / dist;
              camera.position.x += dx * push;
              camera.position.z += dz * push;
            }
          }
        }
      }

      // 2. Desplazamiento guiado suave hacia la estación seleccionada
      if (nav.glideActive && !renderer.xr.isPresenting) {
        camera.position.x = THREE.MathUtils.damp(camera.position.x, nav.targetPos.x, 4.8, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, nav.targetPos.y, 4.8, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, nav.targetPos.z, 4.8, delta);

        const yawDiff = shortestAngleDiff(nav.yaw, nav.targetYaw);
        nav.yaw += yawDiff * (1 - Math.exp(-5.4 * delta));
        nav.pitch = THREE.MathUtils.damp(nav.pitch, nav.targetPitch, 5.4, delta);

        if (
          camera.position.distanceTo(nav.targetPos) < 0.04 &&
          Math.abs(yawDiff) < 0.015 &&
          Math.abs(nav.pitch - nav.targetPitch) < 0.015
        ) {
          nav.glideActive = false;
        }
      }

      if (!renderer.xr.isPresenting) {
        camera.rotation.y = nav.yaw;
        camera.rotation.x = nav.pitch;
      }

      // 3. Animaciones sutiles en cada estación (optimizadas para 60 FPS)
      refs.ambientDust.rotation.y = elapsed * 0.025;

      // Estación 1: bloques HTML flotantes con elevación suave y foco en el seleccionado
      (['header', 'nav', 'main', 'footer'] as WebBlockId[]).forEach((bid, idx) => {
        const blk = refs.webBlocks[bid];
        const isSel = st.selectedWebBlock === bid;
        const floatY = blk.baseY + Math.sin(elapsed * 1.4 + idx * 0.9) * 0.022;
        const targetZ = blk.baseZ + (isSel ? 0.24 : 0);
        blk.group.position.y = THREE.MathUtils.damp(blk.group.position.y, floatY, 6, delta);
        blk.group.position.z = THREE.MathUtils.damp(blk.group.position.z, targetZ, 7, delta);
        blk.mat.emissiveIntensity = THREE.MathUtils.damp(
          blk.mat.emissiveIntensity,
          isSel ? 0.58 : 0.16,
          7,
          delta,
        );
      });

      // Estación 2: escudo holográfico de ciberseguridad
      refs.cyberShield.rotation.y = elapsed * 0.55;
      refs.cyberShield.position.y = 2.52 + Math.sin(elapsed * 1.8) * 0.045;

      // Estación 3: red neuronal 3D esférica que rota y reacciona suavemente al cursor
      refs.neuralSphereGroup.rotation.y += delta * (0.28 + Math.abs(nav.cursorNdcX) * 0.22);
      refs.neuralSphereGroup.rotation.x = THREE.MathUtils.damp(
        refs.neuralSphereGroup.rotation.x,
        nav.cursorNdcY * 0.35,
        4.5,
        delta,
      );
      refs.neuralSphereGroup.rotation.z = THREE.MathUtils.damp(
        refs.neuralSphereGroup.rotation.z,
        -nav.cursorNdcX * 0.22,
        4.5,
        delta,
      );
      refs.neuralCoreMesh.rotation.y = -elapsed * 0.6;

      // Estación 4: maqueta 3D explotable de PC (rotación, zoom, despiece y resalte de pieza)
      const hwScale = THREE.MathUtils.damp(refs.hardwareAssembly.scale.x, st.hardwareZoom, 7, delta);
      refs.hardwareAssembly.scale.setScalar(hwScale);
      refs.hardwareAssembly.rotation.y = THREE.MathUtils.damp(
        refs.hardwareAssembly.rotation.y,
        st.hardwareRotY,
        6,
        delta,
      );

      (['cpu', 'ram', 'storage', 'motherboard'] as HardwarePartId[]).forEach((pid) => {
        const part = refs.hardwareParts[pid];
        const isSel = st.selectedHardwarePart === pid;
        const expFactor = st.hardwareExploded ? 1 : 0;
        _tempTarget.copy(part.basePos).addScaledVector(part.explodedOffset, expFactor);
        if (isSel) _tempTarget.y += 0.08;
        part.group.position.x = THREE.MathUtils.damp(part.group.position.x, _tempTarget.x, 7, delta);
        part.group.position.y = THREE.MathUtils.damp(part.group.position.y, _tempTarget.y, 7, delta);
        part.group.position.z = THREE.MathUtils.damp(part.group.position.z, _tempTarget.z, 7, delta);
        part.mats.forEach((m) => {
          m.emissiveIntensity = THREE.MathUtils.damp(
            m.emissiveIntensity,
            isSel ? 0.72 : 0.18,
            7,
            delta,
          );
        });
      });

      // Estación 5: barras 3D vivas sincronizadas con el progreso guardado en localStorage
      refs.progressBars.forEach((bar, i) => {
        const ratio = Math.max(0.14, st.progressRatios[i] ?? 0.14);
        const targetH = ratio * 1.15;
        const h = THREE.MathUtils.damp(bar.scale.y, targetH, 6, delta);
        bar.scale.y = h;
        bar.position.y = 0.88 + h * 0.5;
      });

      // Señalización luminosa sutil para la estación activa
      (Object.keys(refs.stationBeacons) as StationId[]).forEach((sid) => {
        const mat = refs.stationBeacons[sid];
        mat.emissiveIntensity = THREE.MathUtils.damp(
          mat.emissiveIntensity,
          st.activeStation === sid ? 0.78 : 0.3,
          6,
          delta,
        );
      });

      // Detectar zona más cercana al caminar libremente (cada 350 ms)
      if (elapsed - lastZoneCheck > 0.35) {
        lastZoneCheck = elapsed;
        let nearestLabel = 'Sala principal';
        let bestDist = 4.6;
        for (const sc of STATIONS_CONFIG) {
          const d = Math.hypot(
            camera.position.x - sc.position[0],
            camera.position.z - sc.position[2],
          );
          if (d < bestDist) {
            bestDist = d;
            nearestLabel = sc.title;
          }
        }
        if (nearestLabel !== currentZoneLabel) {
          currentZoneLabel = nearestLabel;
          callbacksRef.current.onNearestZoneChange?.(nearestLabel);
        }
      }
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      updateScene(delta);
      renderer.render(scene, camera);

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
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      controller0.removeEventListener('selectstart', onXrSelect);
      controller1.removeEventListener('selectstart', onXrSelect);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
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
      <div
        ref={mountRef}
        className={`absolute inset-0 h-full w-full transition-[filter] duration-300 ${
          welcomeVisible ? 'blur-[6px] scale-[1.02]' : ''
        }`}
      />

      {!sceneReady && !webglError && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-3 bg-[#081224] p-6 text-center">
          <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#06B6D4]/30 border-t-[#22D3EE]" />
          <p className="font-display text-sm font-semibold text-white">
            Cargando Aula TechLearn 360...
          </p>
          <p className="text-xs text-slate-400">
            Preparando la sala curva 3D y las 5 estaciones interactivas.
          </p>
        </div>
      )}

      {webglError && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#081224] p-6 text-center">
          <img
            src={SITE_CONFIG.assets.metaQuestClassroom}
            alt="Vista alternativa del Aula TechLearn 360"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover opacity-35"
          />
          <div className="relative z-10 max-w-md rounded-2xl border border-[#22D3EE]/30 bg-[#071122]/95 p-5">
            <p className="font-display text-base font-bold text-white">
              Alternativa visual · WebGL no disponible
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              Puedes abrir cualquiera de las 5 estaciones interactivas desde la barra inferior de
              acceso rápido.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
