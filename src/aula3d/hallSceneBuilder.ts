import * as THREE from 'three';
import { STATIONS_CONFIG, type HardwarePartId, type StationId, type WebBlockId } from './aulaConfig';

export interface StationCollider {
  x: number;
  z: number;
  r: number;
}

export interface HallSceneRefs {
  webBlocks: Record<
    WebBlockId,
    {
      group: THREE.Group;
      mat: THREE.MeshStandardMaterial;
      baseZ: number;
      baseY: number;
    }
  >;
  cyberShield: THREE.Group;
  cyberScreens: THREE.Mesh[];
  neuralSphereGroup: THREE.Group;
  neuralCoreMesh: THREE.Mesh;
  hardwareAssembly: THREE.Group;
  hardwareParts: Record<
    HardwarePartId,
    {
      group: THREE.Group;
      mats: THREE.MeshStandardMaterial[];
      basePos: THREE.Vector3;
      explodedOffset: THREE.Vector3;
    }
  >;
  progressBars: THREE.Mesh[];
  stationBeacons: Record<StationId, THREE.MeshStandardMaterial>;
  ambientDust: THREE.Points;
  clickableTargets: THREE.Object3D[];
  colliders: StationCollider[];
  hallWalkRadius: number;
  disposables: {
    geometries: THREE.BufferGeometry[];
    materials: THREE.Material[];
    textures: THREE.Texture[];
  };
}

/** Genera textura de suelo oscuro arquitectónico con retícula sutil */
function createReflectiveFloorTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0B1526';
    ctx.fillRect(0, 0, size, size);

    // Baldosas arquitectónicas sutiles
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
    ctx.lineWidth = 2;
    const step = size / 4;
    for (let i = 0; i <= size; i += step) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, size);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(size, i);
      ctx.stroke();
    }

    // Cruces minimalistas en intersecciones
    ctx.fillStyle = 'rgba(34, 211, 238, 0.22)';
    for (let x = 0; x <= size; x += step) {
      for (let y = 0; y <= size; y += step) {
        ctx.fillRect(x - 2, y - 2, 4, 4);
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(9, 9);
  tex.anisotropy = maxAnisotropy;
  return tex;
}

/** Genera textura panorámica exterior suave para el gran ventanal curvo */
function createWindowPanoramaTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const width = 1024;
  const height = 512;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const sky = ctx.createLinearGradient(0, 0, 0, height);
    sky.addColorStop(0, '#7DD3FC');
    sky.addColorStop(0.38, '#BAE6FD');
    sky.addColorStop(0.66, '#E0F2FE');
    sky.addColorStop(0.84, '#FEF3C7');
    sky.addColorStop(1, '#CBD5E1');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, width, height);

    // Halos de luz solar natural difusa
    const sunGrad = ctx.createRadialGradient(width * 0.52, height * 0.42, 20, width * 0.52, height * 0.42, 260);
    sunGrad.addColorStop(0, 'rgba(255, 251, 235, 0.85)');
    sunGrad.addColorStop(0.5, 'rgba(224, 242, 254, 0.25)');
    sunGrad.addColorStop(1, 'rgba(224, 242, 254, 0)');
    ctx.fillStyle = sunGrad;
    ctx.fillRect(0, 0, width, height);

    // Silueta arquitectónica lejana y colinas suaves en horizonte
    ctx.fillStyle = 'rgba(148, 163, 184, 0.35)';
    ctx.beginPath();
    ctx.moveTo(0, height);
    ctx.lineTo(0, height * 0.78);
    ctx.quadraticCurveTo(width * 0.25, height * 0.72, width * 0.5, height * 0.77);
    ctx.quadraticCurveTo(width * 0.78, height * 0.81, width, height * 0.74);
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fill();

    // Silueta moderna minimalista en el horizonte
    ctx.fillStyle = 'rgba(100, 116, 139, 0.28)';
    const towers = [
      [140, 340, 42, 172],
      [200, 318, 52, 194],
      [272, 354, 38, 158],
      [690, 336, 46, 176],
      [755, 308, 56, 204],
      [832, 348, 44, 164],
    ];
    towers.forEach(([x, y, w, h]) => ctx.fillRect(x, y, w, h));
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

/** Genera cartelera de señalización arquitectónica clara para cada estación */
function createStationSignTexture(
  indexLabel: string,
  title: string,
  subtitle: string,
  accentHex: string,
  maxAnisotropy: number,
): THREE.CanvasTexture {
  const width = 768;
  const height = 192;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#091429');
    grad.addColorStop(1, '#102344');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 0, width, 10);
    ctx.fillRect(0, height - 4, width, 4);

    ctx.fillStyle = accentHex;
    ctx.font = '700 26px "DM Sans", sans-serif';
    ctx.fillText(`ESTACIÓN ${indexLabel}`, 34, 56);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 40px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(title, 34, 108);

    ctx.fillStyle = '#CBD5E1';
    ctx.font = '400 22px "DM Sans", sans-serif';
    ctx.fillText(subtitle, 34, 152);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

/** Genera textura limpia para cada uno de los 4 bloques flotantes HTML */
function createWebBlockTexture(
  tag: string,
  title: string,
  hint: string,
  accentHex: string,
  maxAnisotropy: number,
): THREE.CanvasTexture {
  const width = 640;
  const height = 180;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0C1A36';
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 0, 14, height);

    ctx.fillStyle = accentHex;
    ctx.font = '700 34px "JetBrains Mono", monospace';
    ctx.fillText(tag, 38, 66);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 34px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(title, 250, 66);

    ctx.fillStyle = '#CBD5E1';
    ctx.font = '400 24px "DM Sans", sans-serif';
    ctx.fillText(hint, 38, 124);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

/** Genera textura holográfica para las pantallas de ciberseguridad */
function createCyberScreenTexture(
  variant: 'inbox' | 'alert' | 'radar',
  maxAnisotropy: number,
): THREE.CanvasTexture {
  const width = 512;
  const height = 320;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#071327';
    ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.55)';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, width - 12, height - 12);

    ctx.fillStyle = '#22D3EE';
    ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
    if (variant === 'inbox') {
      ctx.fillText('BANDEJA SIMULADA · PHISHING', 28, 46);
      const rows = [
        ['! URGENTE: Acceso caduca', '#F59E0B'],
        ['OK Resumen semanal campus', '#10B981'],
        ['! Paquete retenido 1,95 €', '#F43F5E'],
      ];
      rows.forEach(([label, color], i) => {
        ctx.fillStyle = 'rgba(255,255,255,0.06)';
        ctx.fillRect(28, 76 + i * 70, width - 56, 54);
        ctx.fillStyle = color;
        ctx.fillRect(28, 76 + i * 70, 8, 54);
        ctx.fillStyle = '#E2E8F0';
        ctx.font = '600 20px "DM Sans", sans-serif';
        ctx.fillText(label, 52, 110 + i * 70);
      });
    } else if (variant === 'alert') {
      ctx.fillText('ANÁLISIS DE REMITENTE', 28, 46);
      ctx.fillStyle = 'rgba(245, 158, 11, 0.14)';
      ctx.fillRect(28, 76, width - 56, 86);
      ctx.fillStyle = '#FBBF24';
      ctx.font = '700 20px "JetBrains Mono", monospace';
      ctx.fillText('soporte-cuentas-urgente.example', 42, 116);
      ctx.fillStyle = '#CBD5E1';
      ctx.font = '400 18px "DM Sans", sans-serif';
      ctx.fillText('Dominio externo + urgencia artificial', 42, 146);

      ctx.fillStyle = '#22D3EE';
      ctx.font = '600 18px "DM Sans", sans-serif';
      ctx.fillText('Pulsa la consola para iniciar la práctica →', 28, 250);
    } else {
      ctx.fillText('ESCUDO DE INSPECCIÓN', 28, 46);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
      ctx.lineWidth = 2;
      [44, 78, 110].forEach((r) => {
        ctx.beginPath();
        ctx.arc(width / 2, 184, r, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.fillStyle = '#22D3EE';
      ctx.beginPath();
      ctx.arc(width / 2, 184, 14, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

/** Construye una consola arquitectónica curva reutilizable para las estaciones */
function createCurvedConsole(
  width: number,
  height: number,
  depth: number,
  whiteMat: THREE.Material,
  navyMat: THREE.Material,
  cyanMat: THREE.Material,
  trackGeo: <T extends THREE.BufferGeometry>(g: T) => T,
): THREE.Group {
  const g = new THREE.Group();

  const plinth = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(width * 0.56, width * 0.62, 0.14, 32)),
    navyMat,
  );
  plinth.position.y = 0.07;

  const baseBody = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(width * 0.78, height - 0.24, depth * 0.68)),
    whiteMat,
  );
  baseBody.position.y = (height - 0.24) / 2 + 0.14;

  const counterTop = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(width, 0.1, depth)),
    navyMat,
  );
  counterTop.position.y = height;

  const frontLed = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(width + 0.02, 0.032, 0.04)),
    cyanMat,
  );
  frontLed.position.set(0, height - 0.04, depth / 2 + 0.01);

  const plinthRing = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(width * 0.58, 0.018, 10, 44)),
    cyanMat,
  );
  plinthRing.rotation.x = Math.PI / 2;
  plinthRing.position.y = 0.14;

  g.add(plinth, baseBody, counterTop, frontLed, plinthRing);
  return g;
}

export function buildHallScene(
  scene: THREE.Scene,
  maxAnisotropy: number,
  isSoftwareGl: boolean,
  isCompactDevice: boolean,
): HallSceneRefs {
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];
  const clickableTargets: THREE.Object3D[] = [];
  const colliders: StationCollider[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  // =========================================================================
  // PALETA DE MATERIALES PBR (BLANCO MATE, AZUL MARINO OSCURO, CIAN LED)
  // =========================================================================
  const matteWhiteMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xeef3f8, roughness: 0.78, metalness: 0.04 }),
  );
  const darkNavyMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x0c1932, roughness: 0.52, metalness: 0.24 }),
  );
  const slateTrimMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x1a2c4d, roughness: 0.4, metalness: 0.42 }),
  );
  const brushedMetalMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.22, metalness: 0.88 }),
  );
  const cyanLedMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      roughness: 0.2,
      metalness: 0.25,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.72,
    }),
  );
  const electricBlueMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      roughness: 0.26,
      metalness: 0.4,
      emissive: 0x2563eb,
      emissiveIntensity: 0.45,
    }),
  );
  const emeraldMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x10b981,
      roughness: 0.28,
      metalness: 0.35,
      emissive: 0x10b981,
      emissiveIntensity: 0.48,
    }),
  );
  const holoGlassMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      roughness: 0.14,
      metalness: 0.08,
      transparent: true,
      opacity: isSoftwareGl ? 0.26 : 0.32,
      transmission: isSoftwareGl ? 0 : 0.45,
      depthWrite: false,
    }),
  );

  // =========================================================================
  // 1. ARQUITECTURA DE LA SALA CURVA TECNOLÓGICA + GRAN VENTANAL PANORÁMICO
  // =========================================================================
  const hallRadius = 13.0;
  const hallHeight = 5.6;

  // Suelo oscuro ligeramente reflectante
  const floorTex = createReflectiveFloorTexture(maxAnisotropy);
  textures.push(floorTex);
  const floorMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: floorTex,
      roughness: 0.24,
      metalness: 0.36,
    }),
  );
  const floorDisc = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(hallRadius + 0.3, hallRadius + 0.3, 0.2, 64)),
    floorMat,
  );
  floorDisc.position.y = -0.1;
  floorDisc.receiveShadow = !isSoftwareGl;
  scene.add(floorDisc);

  // Anillos LED sutiles en el suelo para orientar el recorrido por la sala
  [3.2, 9.6, 12.2].forEach((radius, idx) => {
    const ring = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(radius, idx === 1 ? 0.025 : 0.018, 8, 80)),
      idx === 1 ? cyanLedMat : electricBlueMat,
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.012;
    scene.add(ring);
  });

  // Senderos luminosos sutiles desde la zona central hacia las 5 estaciones
  STATIONS_CONFIG.forEach((st) => {
    const start = new THREE.Vector3(0, 0.015, 2.2);
    const end = new THREE.Vector3(st.position[0] * 0.72, 0.015, st.position[2] * 0.72);
    const curve = new THREE.LineCurve3(start, end);
    const pathStrip = new THREE.Mesh(
      trackGeo(new THREE.TubeGeometry(curve, 6, 0.016, 6, false)),
      cyanLedMat,
    );
    scene.add(pathStrip);
  });

  // Paredes curvas exteriores: blanco mate + zócalo azul marino + gran ventanal curvo al fondo (-Z)
  // El ángulo 0 de CylinderGeometry está en +Z, PI está en -Z (ventanal panorámico)
  const windowArc = Math.PI * 0.56; // ~100° de ventanal panorámico en la zona -Z
  const solidStart = Math.PI + windowArc / 2;
  const solidLength = Math.PI * 2 - windowArc;

  const whiteWallUpper = new THREE.Mesh(
    trackGeo(
      new THREE.CylinderGeometry(
        hallRadius,
        hallRadius,
        hallHeight - 1.35,
        56,
        1,
        true,
        solidStart,
        solidLength,
      ),
    ),
    trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xeef3f8,
        roughness: 0.8,
        metalness: 0.04,
        side: THREE.BackSide,
      }),
    ),
  );
  whiteWallUpper.position.y = 1.35 + (hallHeight - 1.35) / 2;
  scene.add(whiteWallUpper);

  const navyWallDado = new THREE.Mesh(
    trackGeo(
      new THREE.CylinderGeometry(
        hallRadius - 0.04,
        hallRadius - 0.04,
        1.35,
        56,
        1,
        true,
        solidStart,
        solidLength,
      ),
    ),
    trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x0d1b36,
        roughness: 0.52,
        metalness: 0.24,
        side: THREE.BackSide,
      }),
    ),
  );
  navyWallDado.position.y = 1.35 / 2;
  scene.add(navyWallDado);

  // Línea LED horizontal cian separando blanco mate y azul marino
  const midLedStrip = new THREE.Mesh(
    trackGeo(
      new THREE.CylinderGeometry(
        hallRadius - 0.08,
        hallRadius - 0.08,
        0.055,
        56,
        1,
        true,
        solidStart,
        solidLength,
      ),
    ),
    trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x22d3ee,
        emissive: 0x06b6d4,
        emissiveIntensity: 0.85,
        side: THREE.BackSide,
      }),
    ),
  );
  midLedStrip.position.y = 1.36;
  scene.add(midLedStrip);

  // Gran ventanal curvo al fondo (-Z) con panorama exterior luminoso y montantes arquitectónicos
  const panoramaTex = createWindowPanoramaTexture(maxAnisotropy);
  textures.push(panoramaTex);
  const windowPanorama = new THREE.Mesh(
    trackGeo(
      new THREE.CylinderGeometry(
        hallRadius + 0.35,
        hallRadius + 0.35,
        hallHeight - 0.6,
        36,
        1,
        true,
        Math.PI - windowArc / 2,
        windowArc,
      ),
    ),
    trackMat(
      new THREE.MeshBasicMaterial({
        map: panoramaTex,
        side: THREE.BackSide,
      }),
    ),
  );
  windowPanorama.position.y = hallHeight / 2;
  scene.add(windowPanorama);

  // Antepecho bajo del ventanal + travesaño superior
  const windowSill = new THREE.Mesh(
    trackGeo(
      new THREE.CylinderGeometry(
        hallRadius - 0.05,
        hallRadius - 0.05,
        0.52,
        32,
        1,
        true,
        Math.PI - windowArc / 2,
        windowArc,
      ),
    ),
    trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x0c1932,
        roughness: 0.5,
        metalness: 0.3,
        side: THREE.BackSide,
      }),
    ),
  );
  windowSill.position.y = 0.26;
  scene.add(windowSill);

  // Montantes verticales del ventanal curvo
  const mullionCount = 7;
  for (let i = 0; i <= mullionCount; i++) {
    const theta = Math.PI - windowArc / 2 + (i / mullionCount) * windowArc;
    const mullion = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.14, hallHeight, 0.22)),
      slateTrimMat,
    );
    mullion.position.set(
      Math.sin(theta) * (hallRadius - 0.05),
      hallHeight / 2,
      Math.cos(theta) * (hallRadius - 0.05),
    );
    mullion.lookAt(0, hallHeight / 2, 0);
    scene.add(mullion);
  }

  // Costillas arquitectónicas verticales con tiras LED en la pared sólida
  const ribCount = 10;
  for (let i = 0; i < ribCount; i++) {
    const theta = solidStart + ((i + 0.5) / ribCount) * solidLength;
    const ribGroup = new THREE.Group();
    const ribBody = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.24, hallHeight, 0.32)),
      darkNavyMat,
    );
    const ribLed = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.045, hallHeight - 0.8, 0.045)),
      cyanLedMat,
    );
    ribLed.position.z = 0.17;
    ribGroup.add(ribBody, ribLed);
    ribGroup.position.set(
      Math.sin(theta) * (hallRadius - 0.14),
      hallHeight / 2,
      Math.cos(theta) * (hallRadius - 0.14),
    );
    ribGroup.lookAt(0, hallHeight / 2, 0);
    scene.add(ribGroup);
  }

  // Techo curvo blanco mate + anillo lucernario luminoso
  const ceilingDisc = new THREE.Mesh(
    trackGeo(new THREE.RingGeometry(4.2, hallRadius + 0.2, 56)),
    matteWhiteMat,
  );
  ceilingDisc.rotation.x = Math.PI / 2;
  ceilingDisc.position.y = hallHeight;
  scene.add(ceilingDisc);

  const ceilingCenterDome = new THREE.Mesh(
    trackGeo(new THREE.CircleGeometry(4.25, 48)),
    trackMat(
      new THREE.MeshBasicMaterial({
        color: 0xdbeafe,
        side: THREE.DoubleSide,
      }),
    ),
  );
  ceilingCenterDome.rotation.x = Math.PI / 2;
  ceilingCenterDome.position.y = hallHeight + 0.16;
  scene.add(ceilingCenterDome);

  const ceilingHalo = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(4.2, 0.075, 12, 64)),
    cyanLedMat,
  );
  ceilingHalo.rotation.x = Math.PI / 2;
  ceilingHalo.position.y = hallHeight - 0.04;
  scene.add(ceilingHalo);

  // Partículas luminosas ambientales muy sutiles (rendimiento ligero)
  const dustCount = isSoftwareGl ? 36 : isCompactDevice ? 55 : 95;
  const dustPositions = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    const r = 2.0 + Math.random() * 9.5;
    const a = Math.random() * Math.PI * 2;
    dustPositions[i * 3] = Math.cos(a) * r;
    dustPositions[i * 3 + 1] = 0.7 + Math.random() * 4.2;
    dustPositions[i * 3 + 2] = Math.sin(a) * r;
  }
  const dustGeo = trackGeo(new THREE.BufferGeometry());
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
  const ambientDust = new THREE.Points(
    dustGeo,
    trackMat(
      new THREE.PointsMaterial({
        color: 0x38bdf8,
        size: 0.045,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
      }),
    ),
  );
  scene.add(ambientDust);

  // Helper para crear señalética superior clicable de cada estación
  const stationBeacons = {} as Record<StationId, THREE.MeshStandardMaterial>;
  const addStationSignage = (
    parent: THREE.Group,
    stationId: StationId,
    indexLabel: string,
    title: string,
    subtitle: string,
    accentHex: string,
    yPos: number,
    zOffset = 0,
  ) => {
    const signTex = createStationSignTexture(indexLabel, title, subtitle, accentHex, maxAnisotropy);
    textures.push(signTex);

    const signFrameMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: accentHex,
        roughness: 0.25,
        metalness: 0.45,
        emissive: accentHex,
        emissiveIntensity: 0.35,
      }),
    );
    stationBeacons[stationId] = signFrameMat;

    const frame = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.58, 0.7, 0.08)), signFrameMat);
    frame.position.set(0, yPos, zOffset);
    frame.userData = { actionType: 'focusStation', stationId };
    clickableTargets.push(frame);

    const face = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(2.48, 0.62)),
      trackMat(new THREE.MeshBasicMaterial({ map: signTex })),
    );
    face.position.set(0, yPos, zOffset + 0.045);
    face.userData = { actionType: 'focusStation', stationId };
    clickableTargets.push(face);

    parent.add(frame, face);
  };

  // =========================================================================
  // ESTACIÓN 1 · DESARROLLO WEB EN 3D (MURAL IZQUIERDO CON 4 BLOQUES FLOTANTES)
  // =========================================================================
  const webStation = new THREE.Group();
  webStation.position.set(-8.3, 0, 1.4);
  webStation.rotation.y = Math.PI / 2 - 0.16;
  colliders.push({ x: -8.3, z: 1.4, r: 1.65 });

  // Mural arquitectónico blanco mate y azul marino
  const webMuralBack = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(3.6, 3.6, 0.28)),
    matteWhiteMat,
  );
  webMuralBack.position.set(0, 1.8, -0.38);
  const webMuralRecess = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(3.15, 2.75, 0.1)),
    darkNavyMat,
  );
  webMuralRecess.position.set(0, 1.78, -0.22);
  const webMuralPlinth = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(3.8, 0.22, 0.95)),
    darkNavyMat,
  );
  webMuralPlinth.position.set(0, 0.11, -0.05);
  const webMuralLedTop = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(3.2, 0.04, 0.05)),
    cyanLedMat,
  );
  webMuralLedTop.position.set(0, 3.22, -0.18);
  webStation.add(webMuralBack, webMuralRecess, webMuralPlinth, webMuralLedTop);

  // 4 bloques flotantes tridimensionales separados (<header>, <nav>, <main>, <footer>)
  const webBlocks = {} as HallSceneRefs['webBlocks'];
  const webBlockSpecs: {
    id: WebBlockId;
    tag: string;
    title: string;
    hint: string;
    accentHex: string;
    colorHex: number;
    y: number;
    height: number;
  }[] = [
    {
      id: 'header',
      tag: '<header>',
      title: 'Cabecera',
      hint: 'Identidad y título principal',
      accentHex: '#06B6D4',
      colorHex: 0x06b6d4,
      y: 2.86,
      height: 0.42,
    },
    {
      id: 'nav',
      tag: '<nav>',
      title: 'Menú',
      hint: 'Enlaces y navegación',
      accentHex: '#38BDF8',
      colorHex: 0x38bdf8,
      y: 2.34,
      height: 0.36,
    },
    {
      id: 'main',
      tag: '<main>',
      title: 'Contenido principal',
      hint: 'Información y práctica central',
      accentHex: '#3B82F6',
      colorHex: 0x3b82f6,
      y: 1.56,
      height: 0.88,
    },
    {
      id: 'footer',
      tag: '<footer>',
      title: 'Pie de página',
      hint: 'Contacto y cierre legal',
      accentHex: '#94A3B8',
      colorHex: 0x64748b,
      y: 0.84,
      height: 0.38,
    },
  ];

  webBlockSpecs.forEach((spec) => {
    const blockGrp = new THREE.Group();
    const baseZ = 0.16;
    blockGrp.position.set(0, spec.y, baseZ);

    const blockMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: spec.colorHex,
        roughness: 0.3,
        metalness: 0.42,
        emissive: spec.colorHex,
        emissiveIntensity: 0.18,
      }),
    );

    const slab = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(2.62, spec.height, 0.16)),
      blockMat,
    );
    slab.userData = { actionType: 'selectWebBlock', stationId: 'web', blockId: spec.id };
    clickableTargets.push(slab);

    const faceTex = createWebBlockTexture(
      spec.tag,
      spec.title,
      spec.hint,
      spec.accentHex,
      maxAnisotropy,
    );
    textures.push(faceTex);

    const face = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(2.5, spec.height - 0.06)),
      trackMat(new THREE.MeshBasicMaterial({ map: faceTex })),
    );
    face.position.z = 0.086;
    face.userData = { actionType: 'selectWebBlock', stationId: 'web', blockId: spec.id };
    clickableTargets.push(face);

    blockGrp.add(slab, face);
    webStation.add(blockGrp);

    webBlocks[spec.id] = {
      group: blockGrp,
      mat: blockMat,
      baseZ,
      baseY: spec.y,
    };
  });

  addStationSignage(
    webStation,
    'web',
    '01',
    'Desarrollo Web 3D',
    'Bloques HTML5 flotantes y ejercicio de ensamblaje',
    '#06B6D4',
    4.02,
    -0.25,
  );
  scene.add(webStation);

  // =========================================================================
  // ESTACIÓN 2 · CIBERSEGURIDAD VISUAL (CONSOLA CENTRAL-IZQUIERDA)
  // =========================================================================
  const cyberStation = new THREE.Group();
  cyberStation.position.set(-4.7, 0, -4.7);
  cyberStation.rotation.y = Math.PI / 5;
  colliders.push({ x: -4.7, z: -4.7, r: 1.55 });

  const cyberConsole = createCurvedConsole(
    2.5,
    0.96,
    1.1,
    matteWhiteMat,
    darkNavyMat,
    cyanLedMat,
    trackGeo,
  );
  cyberConsole.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.userData = { actionType: 'focusStation', stationId: 'cyber' };
      clickableTargets.push(child);
    }
  });
  cyberStation.add(cyberConsole);

  // 3 pantallas holográficas flotantes sobre la consola
  const cyberScreens: THREE.Mesh[] = [];
  const screenSpecs: {
    variant: 'inbox' | 'alert' | 'radar';
    pos: [number, number, number];
    rotY: number;
    w: number;
    h: number;
  }[] = [
    { variant: 'inbox', pos: [0, 1.72, -0.25], rotY: 0, w: 1.38, h: 0.86 },
    { variant: 'alert', pos: [-1.12, 1.66, 0.05], rotY: 0.34, w: 0.96, h: 0.62 },
    { variant: 'radar', pos: [1.12, 1.66, 0.05], rotY: -0.34, w: 0.96, h: 0.62 },
  ];
  screenSpecs.forEach((sc) => {
    const tex = createCyberScreenTexture(sc.variant, maxAnisotropy);
    textures.push(tex);
    const mesh = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(sc.w, sc.h)),
      trackMat(
        new THREE.MeshBasicMaterial({
          map: tex,
          transparent: true,
          opacity: 0.94,
          side: THREE.DoubleSide,
        }),
      ),
    );
    mesh.position.set(...sc.pos);
    mesh.rotation.y = sc.rotY;
    mesh.userData = { actionType: 'focusStation', stationId: 'cyber' };
    clickableTargets.push(mesh);
    cyberScreens.push(mesh);
    cyberStation.add(mesh);
  });

  // Escudo geométrico flotante sobre el panel central
  const cyberShield = new THREE.Group();
  cyberShield.position.set(0, 2.52, -0.15);
  const shieldCore = new THREE.Mesh(trackGeo(new THREE.OctahedronGeometry(0.24, 0)), cyanLedMat);
  const shieldRing = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(0.38, 0.022, 10, 36)),
    electricBlueMat,
  );
  shieldRing.rotation.x = Math.PI / 2.6;
  cyberShield.add(shieldCore, shieldRing);
  cyberStation.add(cyberShield);

  addStationSignage(
    cyberStation,
    'cyber',
    '02',
    'Ciberseguridad Visual',
    'Simulador de detección de phishing y corrección',
    '#38BDF8',
    3.28,
    -0.2,
  );
  scene.add(cyberStation);

  // =========================================================================
  // ESTACIÓN 3 · INTELIGENCIA ARTIFICIAL EDUCATIVA (ZONA DERECHA · RED NEURONAL 3D)
  // =========================================================================
  const aiStation = new THREE.Group();
  aiStation.position.set(8.3, 0, 1.4);
  aiStation.rotation.y = -Math.PI / 2 + 0.16;
  colliders.push({ x: 8.3, z: 1.4, r: 1.65 });

  // Pedestal circular luminoso
  const aiBaseOuter = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(1.38, 1.52, 0.24, 40)),
    darkNavyMat,
  );
  aiBaseOuter.position.y = 0.12;
  const aiBaseInner = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(1.02, 1.15, 0.42, 40)),
    matteWhiteMat,
  );
  aiBaseInner.position.y = 0.32;
  const aiBaseRing = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(1.1, 0.032, 12, 56)),
    cyanLedMat,
  );
  aiBaseRing.rotation.x = Math.PI / 2;
  aiBaseRing.position.y = 0.54;
  aiStation.add(aiBaseOuter, aiBaseInner, aiBaseRing);

  // Red neuronal 3D esférica suspendida que rota y reacciona al cursor
  const neuralSphereGroup = new THREE.Group();
  neuralSphereGroup.position.set(0, 1.98, 0);

  const neuralCoreMesh = new THREE.Mesh(
    trackGeo(new THREE.IcosahedronGeometry(0.38, 1)),
    trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x06b6d4,
        roughness: 0.2,
        metalness: 0.45,
        emissive: 0x06b6d4,
        emissiveIntensity: 0.52,
        wireframe: true,
      }),
    ),
  );
  neuralSphereGroup.add(neuralCoreMesh);

  // Esfera invisible de impacto para clic fluido sobre toda la red neuronal
  const neuralHitSphere = new THREE.Mesh(
    trackGeo(new THREE.SphereGeometry(1.22, 16, 16)),
    trackMat(new THREE.MeshBasicMaterial({ visible: false })),
  );
  neuralHitSphere.userData = { actionType: 'focusStation', stationId: 'ai' };
  clickableTargets.push(neuralHitSphere);
  neuralSphereGroup.add(neuralHitSphere);

  // Distribución uniforme de 26 nodos sobre esfera Fibonacci + conexiones sinápticas
  const nodeCount = 26;
  const sphereRadius = 1.04;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const nodePoints: THREE.Vector3[] = [];
  const nodeGeo = trackGeo(new THREE.SphereGeometry(0.068, 12, 12));

  for (let i = 0; i < nodeCount; i++) {
    const y = 1 - (i / (nodeCount - 1)) * 2;
    const radiusAtY = Math.sqrt(1 - y * y);
    const theta = goldenAngle * i;
    const pt = new THREE.Vector3(
      Math.cos(theta) * radiusAtY * sphereRadius,
      y * sphereRadius,
      Math.sin(theta) * radiusAtY * sphereRadius,
    );
    nodePoints.push(pt);
    const nodeMesh = new THREE.Mesh(nodeGeo, i % 3 === 0 ? cyanLedMat : electricBlueMat);
    nodeMesh.position.copy(pt);
    neuralSphereGroup.add(nodeMesh);
  }

  const linePositions: number[] = [];
  for (let i = 0; i < nodePoints.length; i++) {
    for (let j = i + 1; j < nodePoints.length; j++) {
      if (nodePoints[i].distanceTo(nodePoints[j]) < 0.92) {
        linePositions.push(
          nodePoints[i].x,
          nodePoints[i].y,
          nodePoints[i].z,
          nodePoints[j].x,
          nodePoints[j].y,
          nodePoints[j].z,
        );
      }
    }
    // Conectar algunos nodos con el núcleo central
    if (i % 4 === 0) {
      linePositions.push(0, 0, 0, nodePoints[i].x, nodePoints[i].y, nodePoints[i].z);
    }
  }
  const filamentGeo = trackGeo(new THREE.BufferGeometry());
  filamentGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
  const filamentLines = new THREE.LineSegments(
    filamentGeo,
    trackMat(
      new THREE.LineBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.55,
      }),
    ),
  );
  neuralSphereGroup.add(filamentLines);

  const aiHaloRing = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(1.24, 0.016, 10, 56)),
    cyanLedMat,
  );
  aiHaloRing.rotation.set(0.65, 0.4, 0);
  neuralSphereGroup.add(aiHaloRing);
  aiStation.add(neuralSphereGroup);

  addStationSignage(
    aiStation,
    'ai',
    '03',
    'IA Educativa',
    'Asistente guiado local y laboratorio de prompts',
    '#22D3EE',
    3.68,
    -0.25,
  );
  scene.add(aiStation);

  // =========================================================================
  // ESTACIÓN 4 · HARDWARE / ORDENADOR 3D INTERACTIVO (CONSOLA CENTRAL-DERECHA)
  // =========================================================================
  const hardwareStation = new THREE.Group();
  hardwareStation.position.set(4.7, 0, -4.7);
  hardwareStation.rotation.y = -Math.PI / 5;
  colliders.push({ x: 4.7, z: -4.7, r: 1.55 });

  const hardwareConsole = createCurvedConsole(
    2.5,
    0.94,
    1.2,
    matteWhiteMat,
    darkNavyMat,
    cyanLedMat,
    trackGeo,
  );
  hardwareStation.add(hardwareConsole);

  // Maqueta 3D explotable de PC (Placa base, CPU, RAM, Almacenamiento SSD)
  const hardwareAssembly = new THREE.Group();
  hardwareAssembly.position.set(0, 1.38, 0);

  const motherboardMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x10254a,
      roughness: 0.54,
      metalness: 0.3,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.14,
    }),
  );
  const cpuMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      roughness: 0.2,
      metalness: 0.88,
      emissive: 0x22d3ee,
      emissiveIntensity: 0.18,
    }),
  );
  const ramMatA = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x0ea5e9,
      roughness: 0.26,
      metalness: 0.5,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.22,
    }),
  );
  const ramMatB = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      roughness: 0.24,
      metalness: 0.45,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.22,
    }),
  );
  const storageMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x6366f1,
      roughness: 0.28,
      metalness: 0.52,
      emissive: 0x6366f1,
      emissiveIntensity: 0.24,
    }),
  );

  // Placa base
  const mbGroup = new THREE.Group();
  const pcb = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.72, 0.09, 1.32)), motherboardMat);
  const ioShield = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.18, 0.26, 0.72)), slateTrimMat);
  ioShield.position.set(-0.76, 0.16, -0.2);
  const pcieSlot = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.95, 0.04, 0.08)), brushedMetalMat);
  pcieSlot.position.set(0.05, 0.06, 0.34);
  [pcb, ioShield, pcieSlot].forEach((m) => {
    m.userData = { actionType: 'selectHardwarePart', stationId: 'hardware', partId: 'motherboard' };
    clickableTargets.push(m);
  });
  mbGroup.add(pcb, ioShield, pcieSlot);

  // Procesador (CPU)
  const cpuGroup = new THREE.Group();
  cpuGroup.position.set(-0.22, 0.09, -0.14);
  const cpuSocket = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.48, 0.06, 0.48)), slateTrimMat);
  const cpuIhs = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.36, 0.09, 0.36)), cpuMat);
  cpuIhs.position.y = 0.07;
  const cpuDie = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.18, 0.025, 0.18)), cyanLedMat);
  cpuDie.position.y = 0.125;
  [cpuSocket, cpuIhs, cpuDie].forEach((m) => {
    m.userData = { actionType: 'selectHardwarePart', stationId: 'hardware', partId: 'cpu' };
    clickableTargets.push(m);
  });
  cpuGroup.add(cpuSocket, cpuIhs, cpuDie);

  // Memoria RAM (doble módulo DIMM)
  const ramGroup = new THREE.Group();
  ramGroup.position.set(0.46, 0.24, -0.1);
  const ramStick1 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.075, 0.38, 0.78)), ramMatA);
  ramStick1.position.x = -0.09;
  const ramStick2 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.075, 0.38, 0.78)), ramMatB);
  ramStick2.position.x = 0.09;
  [ramStick1, ramStick2].forEach((m) => {
    m.userData = { actionType: 'selectHardwarePart', stationId: 'hardware', partId: 'ram' };
    clickableTargets.push(m);
  });
  ramGroup.add(ramStick1, ramStick2);

  // Almacenamiento (SSD NVMe)
  const storageGroup = new THREE.Group();
  storageGroup.position.set(-0.04, 0.12, 0.38);
  const ssdBody = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.96, 0.13, 0.28)), storageMat);
  const ssdFin = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.84, 0.028, 0.09)), brushedMetalMat);
  ssdFin.position.y = 0.08;
  [ssdBody, ssdFin].forEach((m) => {
    m.userData = { actionType: 'selectHardwarePart', stationId: 'hardware', partId: 'storage' };
    clickableTargets.push(m);
  });
  storageGroup.add(ssdBody, ssdFin);

  hardwareAssembly.add(mbGroup, cpuGroup, ramGroup, storageGroup);
  hardwareStation.add(hardwareAssembly);

  const hardwareParts: HallSceneRefs['hardwareParts'] = {
    motherboard: {
      group: mbGroup,
      mats: [motherboardMat],
      basePos: mbGroup.position.clone(),
      explodedOffset: new THREE.Vector3(0, -0.16, 0),
    },
    cpu: {
      group: cpuGroup,
      mats: [cpuMat],
      basePos: cpuGroup.position.clone(),
      explodedOffset: new THREE.Vector3(-0.22, 0.42, -0.15),
    },
    ram: {
      group: ramGroup,
      mats: [ramMatA, ramMatB],
      basePos: ramGroup.position.clone(),
      explodedOffset: new THREE.Vector3(0.32, 0.36, 0),
    },
    storage: {
      group: storageGroup,
      mats: [storageMat],
      basePos: storageGroup.position.clone(),
      explodedOffset: new THREE.Vector3(0, 0.28, 0.36),
    },
  };

  addStationSignage(
    hardwareStation,
    'hardware',
    '04',
    'Hardware 3D Interactivo',
    'CPU, RAM, SSD y Placa base explotables',
    '#0EA5E9',
    3.28,
    -0.2,
  );
  scene.add(hardwareStation);

  // =========================================================================
  // ESTACIÓN 5 · PROGRESO Y CONTROL (ZONA PANORÁMICA JUNTO AL VENTANAL)
  // =========================================================================
  const progressStation = new THREE.Group();
  progressStation.position.set(0, 0, -8.5);
  colliders.push({ x: 0, z: -8.5, r: 1.35 });

  // Tótem flotante minimalista
  const totemBase = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.92, 1.05, 0.14, 36)),
    darkNavyMat,
  );
  totemBase.position.y = 0.07;
  const totemGlass = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(2.35, 1.75, 0.08)),
    holoGlassMat,
  );
  totemGlass.position.set(0, 1.65, 0);
  totemGlass.userData = { actionType: 'focusStation', stationId: 'progress' };
  clickableTargets.push(totemGlass);

  const totemFrameTop = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.42, 0.05, 0.12)), emeraldMat);
  totemFrameTop.position.set(0, 2.54, 0);
  const totemFrameBot = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.42, 0.05, 0.12)), cyanLedMat);
  totemFrameBot.position.set(0, 0.76, 0);
  const totemPillarL = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.06, 2.48, 0.1)), brushedMetalMat);
  totemPillarL.position.set(-1.18, 1.32, 0);
  const totemPillarR = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.06, 2.48, 0.1)), brushedMetalMat);
  totemPillarR.position.set(1.18, 1.32, 0);
  progressStation.add(
    totemBase,
    totemGlass,
    totemFrameTop,
    totemFrameBot,
    totemPillarL,
    totemPillarR,
  );

  // 4 barras 3D vivas sincronizadas con el progreso real en localStorage
  const progressBars: THREE.Mesh[] = [];
  const barMats = [cyanLedMat, electricBlueMat, cyanLedMat, emeraldMat];
  for (let i = 0; i < 4; i++) {
    const bar = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.28, 1.0, 0.16)), barMats[i]);
    bar.position.set(-0.69 + i * 0.46, 1.32, 0.06);
    bar.userData = { actionType: 'focusStation', stationId: 'progress' };
    clickableTargets.push(bar);
    progressBars.push(bar);
    progressStation.add(bar);
  }

  addStationSignage(
    progressStation,
    'progress',
    '05',
    'Progreso y Control',
    'Avance guardado en localStorage y recomendaciones',
    '#10B981',
    3.12,
    0,
  );
  scene.add(progressStation);

  return {
    webBlocks,
    cyberShield,
    cyberScreens,
    neuralSphereGroup,
    neuralCoreMesh,
    hardwareAssembly,
    hardwareParts,
    progressBars,
    stationBeacons,
    ambientDust,
    clickableTargets,
    colliders,
    hallWalkRadius: hallRadius - 1.35,
    disposables: { geometries, materials, textures },
  };
}
