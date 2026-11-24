import * as THREE from 'three';

export type ClassroomScenarioId =
  | 'classroom'
  | 'webdev'
  | 'ai'
  | 'cybersecurity'
  | 'explorer3d';

export type ClassroomPanelId =
  | 'central'
  | 'ai-panel'
  | 'web-panel'
  | 'cyber-panel'
  | 'ar-panel';

export type WebElementId = 'header' | 'nav' | 'content' | 'footer';
export type PcComponentId = 'cpu' | 'ram' | 'storage' | 'motherboard';

export interface SceneRefs {
  classroomGroup: THREE.Group;
  webGroup: THREE.Group;
  aiGroup: THREE.Group;
  cyberGroup: THREE.Group;
  explorerGroup: THREE.Group;
  classroomPanels: Record<ClassroomPanelId, THREE.Group>;
  webLayerGroups: Record<'header' | 'nav' | 'content' | 'footer' | 'css', THREE.Group>;
  webLayerMaterials: Record<WebElementId, THREE.MeshStandardMaterial>;
  hardwareGroups: Record<'pc' | 'mobile' | 'network' | 'interface', THREE.Group>;
  pcComponentMaterials: Record<PcComponentId, THREE.MeshStandardMaterial[]>;
  aiAssistantHead: THREE.Group;
  aiActivityBars: THREE.Mesh[];
  neuralCore: THREE.Group;
  cyberShield: THREE.Group;
  cyberPackets: { mesh: THREE.Mesh; start: THREE.Vector3; end: THREE.Vector3; speed: number; offset: number }[];
  arMiniModels: THREE.Group;
  ambientParticles: THREE.Points;
  clickableTargets: THREE.Object3D[];
  disposables: {
    geometries: THREE.BufferGeometry[];
    materials: THREE.Material[];
    textures: THREE.Texture[];
  };
}

function createFloorGridTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#091326';
    ctx.fillRect(0, 0, size, size);

    // Subtle crisp architectural grid
    ctx.strokeStyle = 'rgba(6, 182, 212, 0.14)';
    ctx.lineWidth = 1.5;
    const step = size / 8;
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

    // Fine inner accent circle
    ctx.strokeStyle = 'rgba(37, 99, 235, 0.25)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size * 0.42, 0, Math.PI * 2);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(7, 7);
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createHolographicPanelTexture(
  kicker: string,
  title: string,
  lines: string[],
  accentHex: string,
  maxAnisotropy: number,
  isCentral = false,
): THREE.CanvasTexture {
  const width = isCentral ? 768 : 512;
  const height = isCentral ? 420 : 320;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Deep navy translucent gradient surface
    const bgGrad = ctx.createLinearGradient(0, 0, width, height);
    bgGrad.addColorStop(0, '#0B1730');
    bgGrad.addColorStop(1, '#102347');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Subtle holographic horizontal scanlines
    ctx.fillStyle = 'rgba(255, 255, 255, 0.025)';
    for (let y = 0; y < height; y += 8) {
      ctx.fillRect(0, y, width, 2);
    }

    // Crisp outer frame
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, width - 16, height - 16);

    // Top accent bar
    ctx.fillStyle = accentHex;
    ctx.fillRect(28, 28, isCentral ? 110 : 76, 8);

    // Kicker
    ctx.fillStyle = accentHex;
    ctx.font = `600 ${isCentral ? 22 : 18}px "DM Sans", sans-serif`;
    ctx.fillText(kicker, 28, isCentral ? 74 : 66);

    // Title
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `700 ${isCentral ? 44 : 30}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText(title, 28, isCentral ? 132 : 112);

    // Body lines
    ctx.fillStyle = '#CBD5E1';
    ctx.font = `400 ${isCentral ? 23 : 19}px "DM Sans", sans-serif`;
    lines.forEach((line, i) => {
      ctx.fillText(line, 28, (isCentral ? 186 : 158) + i * (isCentral ? 36 : 30));
    });

    // Bottom interaction cue
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fillRect(28, height - 62, width - 56, 36);
    ctx.fillStyle = '#E2E8F0';
    ctx.font = `600 ${isCentral ? 18 : 16}px "DM Sans", sans-serif`;
    ctx.fillText(
      isCentral ? 'Haz clic en cualquier panel 3D o usa el menú inferior' : 'Clic para inspeccionar y explorar',
      42,
      height - 38,
    );
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function buildClassroomScene(
  scene: THREE.Scene,
  maxAnisotropy: number,
  isSoftwareGl: boolean,
  isCompactDevice: boolean,
): SceneRefs {
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];
  const clickableTargets: THREE.Object3D[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  // Shared calibrated PBR Materials (varied roughness & metalness >= 0.25 contrast)
  const navyMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x0e1d3b, roughness: 0.62, metalness: 0.22 }),
  );
  const darkSlateMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x16243d, roughness: 0.54, metalness: 0.32 }),
  );
  const brushedMetalMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.2, metalness: 0.88 }),
  );
  const whiteMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.34, metalness: 0.14 }),
  );
  const electricMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      roughness: 0.28,
      metalness: 0.46,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.28,
    }),
  );
  const turquoiseMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      roughness: 0.24,
      metalness: 0.38,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.38,
    }),
  );
  const violetMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x7c3aed,
      roughness: 0.28,
      metalness: 0.42,
      emissive: 0x6d28d9,
      emissiveIntensity: 0.36,
    }),
  );
  const threatMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.3,
      metalness: 0.3,
      emissive: 0xd97706,
      emissiveIntensity: 0.45,
    }),
  );
  const glassPanelMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      roughness: 0.14,
      metalness: 0.05,
      transparent: true,
      opacity: isSoftwareGl ? 0.34 : 0.4,
      transmission: isSoftwareGl ? 0 : 0.42,
      depthWrite: false,
    }),
  );

  // =========================================================================
  // 1. ARCHITECTURAL FUTURISTIC CLASSROOM SHELL
  // =========================================================================
  const floorTex = createFloorGridTexture(maxAnisotropy);
  textures.push(floorTex);
  const floorMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: floorTex,
      roughness: 0.65,
      metalness: 0.24,
    }),
  );
  const floorDisc = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(12.5, 13.0, 0.24, 48)),
    floorMat,
  );
  floorDisc.position.y = -0.12;
  floorDisc.receiveShadow = !isSoftwareGl;
  scene.add(floorDisc);

  // Illuminated floor rings
  const innerFloorRing = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(3.4, 0.032, 10, 64)),
    electricMat,
  );
  innerFloorRing.rotation.x = Math.PI / 2;
  innerFloorRing.position.y = 0.025;
  scene.add(innerFloorRing);

  const outerFloorRing = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(7.6, 0.05, 10, 72)),
    turquoiseMat,
  );
  outerFloorRing.rotation.x = Math.PI / 2;
  outerFloorRing.position.y = 0.03;
  scene.add(outerFloorRing);

  // Curved futuristic architectural ribs + vertical light columns
  const archGroup = new THREE.Group();
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const radius = 9.4;
    const pillar = new THREE.Group();

    const plinth = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.34, 0.42, 0.32, 16)),
      darkSlateMat,
    );
    plinth.position.y = 0.16;

    const column = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.32, 5.0, 0.56)),
      navyMat,
    );
    column.position.y = 2.65;

    const lightBar = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.06, 4.2, 0.06)),
      i % 2 === 0 ? turquoiseMat : violetMat,
    );
    lightBar.position.set(0, 2.65, 0.3);

    const upperBeam = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.22, 0.2, 3.6)),
      darkSlateMat,
    );
    upperBeam.position.set(0, 5.15, 1.65);

    pillar.add(plinth, column, lightBar, upperBeam);
    pillar.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
    pillar.lookAt(0, 0, 0);
    archGroup.add(pillar);
  }

  const ceilingHaloOuter = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(5.6, 0.055, 12, 64)),
    electricMat,
  );
  ceilingHaloOuter.rotation.x = Math.PI / 2;
  ceilingHaloOuter.position.y = 5.15;
  const ceilingHaloInner = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(2.8, 0.035, 10, 48)),
    turquoiseMat,
  );
  ceilingHaloInner.rotation.x = Math.PI / 2;
  ceilingHaloInner.position.y = 5.25;
  archGroup.add(ceilingHaloOuter, ceilingHaloInner);
  scene.add(archGroup);

  // Soft contact grounding shadow disc under center stage
  const contactCanvas = document.createElement('canvas');
  contactCanvas.width = 256;
  contactCanvas.height = 256;
  const cCtx = contactCanvas.getContext('2d');
  if (cCtx) {
    const grad = cCtx.createRadialGradient(128, 128, 14, 128, 128, 122);
    grad.addColorStop(0, 'rgba(3, 8, 22, 0.6)');
    grad.addColorStop(1, 'rgba(3, 8, 22, 0)');
    cCtx.fillStyle = grad;
    cCtx.fillRect(0, 0, 256, 256);
  }
  const contactTex = new THREE.CanvasTexture(contactCanvas);
  textures.push(contactTex);
  const contactPlane = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(6.8, 6.8)),
    trackMat(
      new THREE.MeshBasicMaterial({
        map: contactTex,
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -1,
      }),
    ),
  );
  contactPlane.rotation.x = -Math.PI / 2;
  contactPlane.position.y = 0.022;
  scene.add(contactPlane);

  // Subtle ambient holographic particles (reduced count on software/mobile)
  const particleCount = isSoftwareGl ? 60 : isCompactDevice ? 90 : 160;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const cCyan = new THREE.Color(0x22d3ee);
  const cBlue = new THREE.Color(0x3b82f6);
  const cViolet = new THREE.Color(0xa78bfa);

  for (let i = 0; i < particleCount; i++) {
    const radius = 2.4 + Math.random() * 6.8;
    const theta = Math.random() * Math.PI * 2;
    positions[i * 3] = Math.cos(theta) * radius;
    positions[i * 3 + 1] = 0.5 + Math.random() * 4.2;
    positions[i * 3 + 2] = Math.sin(theta) * radius;

    const chosen = i % 3 === 0 ? cCyan : i % 3 === 1 ? cBlue : cViolet;
    colors[i * 3] = chosen.r;
    colors[i * 3 + 1] = chosen.g;
    colors[i * 3 + 2] = chosen.b;
  }
  const particleGeo = trackGeo(new THREE.BufferGeometry());
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const particleMat = trackMat(
    new THREE.PointsMaterial({
      size: 0.065,
      vertexColors: true,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
    }),
  );
  const ambientParticles = new THREE.Points(particleGeo, particleMat);
  scene.add(ambientParticles);

  // =========================================================================
  // 2. AULA VIRTUAL PRINCIPAL — 5 INTERACTIVE 3D HOLOGRAPHIC STATIONS
  // =========================================================================
  const classroomGroup = new THREE.Group();

  const makeStationPlinth = (accentMaterial: THREE.Material): THREE.Group => {
    const g = new THREE.Group();
    const base = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.55, 0.68, 0.22, 24)),
      darkSlateMat,
    );
    base.position.y = 0.11;
    const stem = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.18, 0.26, 0.68, 20)),
      navyMat,
    );
    stem.position.y = 0.54;
    const emitterRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.46, 0.025, 10, 36)),
      accentMaterial,
    );
    emitterRing.rotation.x = Math.PI / 2;
    emitterRing.position.y = 0.24;
    g.add(base, stem, emitterRing);
    return g;
  };

  // 2A. PANEL CENTRAL — TechLearn 360 Logo + Welcome + Areas
  const centralPanelGroup = new THREE.Group();
  centralPanelGroup.position.set(0, 0, -2.9);
  centralPanelGroup.userData = { baseY: 0 };

  const centralBase = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(1.18, 1.38, 0.24, 32)),
    darkSlateMat,
  );
  centralBase.position.y = 0.12;
  const centralRing = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(1.06, 0.035, 12, 48)),
    turquoiseMat,
  );
  centralRing.rotation.x = Math.PI / 2;
  centralRing.position.y = 0.26;

  const centralTex = createHolographicPanelTexture(
    'TECHLEARN 360 · AULA VIRTUAL',
    'Bienvenido a tu aula',
    [
      'Aprende. Practica. Aplica en un espacio 3D.',
      'Áreas: Desarrollo web · IA · Ciberseguridad · RA 3D',
    ],
    '#06B6D4',
    maxAnisotropy,
    true,
  );
  textures.push(centralTex);
  const centralScreenMat = trackMat(
    new THREE.MeshStandardMaterial({ map: centralTex, roughness: 0.34, metalness: 0.12 }),
  );
  const centralScreen = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(2.85, 1.56, 0.07)),
    centralScreenMat,
  );
  centralScreen.position.y = 1.85;
  centralScreen.userData = { actionType: 'selectClassroomPanel', panelId: 'central' as ClassroomPanelId };
  clickableTargets.push(centralScreen);

  const centralFrame = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(2.96, 1.66, 0.035)),
    brushedMetalMat,
  );
  centralFrame.position.set(0, 1.85, -0.04);

  // Floating 3D Brand Emblem above Central Panel
  const brandDiamond = new THREE.Mesh(trackGeo(new THREE.OctahedronGeometry(0.24, 0)), electricMat);
  brandDiamond.position.set(0, 2.98, 0);
  brandDiamond.name = 'brandDiamond';
  const brandOrbit = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.42, 0.022, 10, 40)), turquoiseMat);
  brandOrbit.position.set(0, 2.98, 0);
  brandOrbit.rotation.set(0.65, 0.3, 0);
  brandOrbit.name = 'brandOrbit';

  centralPanelGroup.add(centralBase, centralRing, centralFrame, centralScreen, brandDiamond, brandOrbit);
  classroomGroup.add(centralPanelGroup);

  // 2B. PANEL DE INTELIGENCIA ARTIFICIAL (Left-Center)
  const aiPanelGroup = new THREE.Group();
  aiPanelGroup.position.set(-2.95, 0, -1.75);
  aiPanelGroup.rotation.y = 0.48;
  aiPanelGroup.userData = { baseY: 0 };

  const aiPanelPlinth = makeStationPlinth(violetMat);
  const aiTex = createHolographicPanelTexture(
    'MÓDULO · INTELIGENCIA ARTIFICIAL',
    'Asistente virtual IA',
    ['Prompts guiados y tutoría', 'Preguntas y respuestas demo'],
    '#8B5CF6',
    maxAnisotropy,
  );
  textures.push(aiTex);
  const aiScreen = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(1.78, 1.12, 0.06)),
    trackMat(new THREE.MeshStandardMaterial({ map: aiTex, roughness: 0.34, metalness: 0.14 })),
  );
  aiScreen.position.set(0, 1.48, 0);
  aiScreen.userData = { actionType: 'selectClassroomPanel', panelId: 'ai-panel' as ClassroomPanelId };
  clickableTargets.push(aiScreen);

  // Composite 3D Holographic AI Virtual Assistant Bust floating above pedestal
  const aiAssistantHead = new THREE.Group();
  aiAssistantHead.position.set(0, 2.48, 0.15);
  const headShell = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.26, 20, 20)), whiteMat);
  const visor = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.36, 0.13, 0.16)), navyMat);
  visor.position.set(0, 0.02, 0.18);
  const eyeLeft = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.036, 12, 12)), turquoiseMat);
  eyeLeft.position.set(-0.08, 0.02, 0.26);
  const eyeRight = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.036, 12, 12)), turquoiseMat);
  eyeRight.position.set(0.08, 0.02, 0.26);
  const haloRing = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.38, 0.022, 10, 36)), violetMat);
  haloRing.rotation.x = Math.PI / 2.2;
  haloRing.position.y = -0.18;
  aiAssistantHead.add(headShell, visor, eyeLeft, eyeRight, haloRing);

  // Animated activity equalizer bars on AI panel
  const aiActivityBars: THREE.Mesh[] = [];
  for (let i = 0; i < 5; i++) {
    const bar = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.28, 0.04)), violetMat);
    bar.position.set(-0.26 + i * 0.13, 2.18, 0.12);
    aiActivityBars.push(bar);
    aiPanelGroup.add(bar);
  }

  aiPanelGroup.add(aiPanelPlinth, aiScreen, aiAssistantHead);
  classroomGroup.add(aiPanelGroup);

  // 2C. PANEL DE DESARROLLO WEB (Right-Center)
  const webPanelGroup = new THREE.Group();
  webPanelGroup.position.set(2.95, 0, -1.75);
  webPanelGroup.rotation.y = -0.48;
  webPanelGroup.userData = { baseY: 0 };

  const webPanelPlinth = makeStationPlinth(electricMat);
  const webTex = createHolographicPanelTexture(
    'MÓDULO · DESARROLLO WEB',
    'Estructura HTML y CSS',
    ['Cabecera, menú, contenido y pie', 'Capas independientes en 3D'],
    '#3B82F6',
    maxAnisotropy,
  );
  textures.push(webTex);
  const webScreen = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(1.78, 1.12, 0.06)),
    trackMat(new THREE.MeshStandardMaterial({ map: webTex, roughness: 0.34, metalness: 0.14 })),
  );
  webScreen.position.set(0, 1.48, 0);
  webScreen.userData = { actionType: 'selectClassroomPanel', panelId: 'web-panel' as ClassroomPanelId };
  clickableTargets.push(webScreen);

  // Floating 3D stacked web mini-blocks above panel
  const miniWebStack = new THREE.Group();
  miniWebStack.position.set(0, 2.45, 0.12);
  const miniHeader = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.82, 0.12, 0.08)), electricMat);
  miniHeader.position.set(0, 0.26, 0.06);
  const miniNav = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.82, 0.08, 0.08)), turquoiseMat);
  miniNav.position.set(0, 0.12, 0.1);
  const miniMain = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.82, 0.26, 0.08)), violetMat);
  miniMain.position.set(0, -0.09, 0.04);
  const miniCss = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.88, 0.62, 0.02)), glassPanelMat);
  miniCss.position.set(0, 0.06, -0.08);
  miniWebStack.add(miniHeader, miniNav, miniMain, miniCss);

  webPanelGroup.add(webPanelPlinth, webScreen, miniWebStack);
  classroomGroup.add(webPanelGroup);

  // 2D. PANEL DE CIBERSEGURIDAD (Far-Left)
  const cyberPanelGroup = new THREE.Group();
  cyberPanelGroup.position.set(-4.35, 0, 0.65);
  cyberPanelGroup.rotation.y = 1.05;
  cyberPanelGroup.userData = { baseY: 0 };

  const cyberPanelPlinth = makeStationPlinth(turquoiseMat);
  const cyberTex = createHolographicPanelTexture(
    'MÓDULO · CIBERSEGURIDAD',
    'Escudo y detección',
    ['Amenazas bloqueadas en red', 'Simulación educativa phishing'],
    '#06B6D4',
    maxAnisotropy,
  );
  textures.push(cyberTex);
  const cyberScreen = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(1.74, 1.08, 0.06)),
    trackMat(new THREE.MeshStandardMaterial({ map: cyberTex, roughness: 0.34, metalness: 0.14 })),
  );
  cyberScreen.position.set(0, 1.45, 0);
  cyberScreen.userData = { actionType: 'selectClassroomPanel', panelId: 'cyber-panel' as ClassroomPanelId };
  clickableTargets.push(cyberScreen);

  const miniShield = new THREE.Mesh(trackGeo(new THREE.OctahedronGeometry(0.28, 0)), turquoiseMat);
  miniShield.position.set(0, 2.42, 0.12);
  const miniShieldRing = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.42, 0.02, 10, 32)), electricMat);
  miniShieldRing.position.set(0, 2.42, 0.12);
  const miniThreatDot = new THREE.Mesh(trackGeo(new THREE.OctahedronGeometry(0.09, 0)), threatMat);
  miniThreatDot.position.set(0.42, 2.58, 0.2);

  cyberPanelGroup.add(cyberPanelPlinth, cyberScreen, miniShield, miniShieldRing, miniThreatDot);
  classroomGroup.add(cyberPanelGroup);

  // 2E. PANEL DE REALIDAD AUMENTADA / EXPLORACIÓN 3D (Far-Right)
  const arPanelGroup = new THREE.Group();
  arPanelGroup.position.set(4.35, 0, 0.65);
  arPanelGroup.rotation.y = -1.05;
  arPanelGroup.userData = { baseY: 0 };

  const arPanelPlinth = makeStationPlinth(electricMat);
  const arTex = createHolographicPanelTexture(
    'MÓDULO · REALIDAD AUMENTADA',
    'Objetos 3D flotantes',
    ['Hardware, móvil y redes', 'Observación 360° interactiva'],
    '#22D3EE',
    maxAnisotropy,
  );
  textures.push(arTex);
  const arScreen = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(1.74, 1.08, 0.06)),
    trackMat(new THREE.MeshStandardMaterial({ map: arTex, roughness: 0.34, metalness: 0.14 })),
  );
  arScreen.position.set(0, 1.45, 0);
  arScreen.userData = { actionType: 'selectClassroomPanel', panelId: 'ar-panel' as ClassroomPanelId };
  clickableTargets.push(arScreen);

  const arMiniModels = new THREE.Group();
  arMiniModels.position.set(0, 2.46, 0.14);
  const wireCube = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.42, 0.42, 0.42)),
    trackMat(new THREE.MeshBasicMaterial({ color: 0x22d3ee, wireframe: true })),
  );
  const innerChip = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.24, 0.08, 0.24)), brushedMetalMat);
  const arOrbit = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.38, 0.018, 10, 32)), electricMat);
  arOrbit.rotation.x = Math.PI / 3;
  arMiniModels.add(wireCube, innerChip, arOrbit);

  arPanelGroup.add(arPanelPlinth, arScreen, arMiniModels);
  classroomGroup.add(arPanelGroup);

  scene.add(classroomGroup);

  // =========================================================================
  // 3. ESCENARIO DEDICADO: DESARROLLO WEB EN 3D (HTML + CSS LAYERS)
  // =========================================================================
  const webGroup = new THREE.Group();
  webGroup.visible = false;

  const webPedestal = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(1.9, 2.1, 0.18, 36)),
    darkSlateMat,
  );
  webPedestal.position.y = 0.09;
  webGroup.add(webPedestal);

  const webLayerMaterials = {} as Record<WebElementId, THREE.MeshStandardMaterial>;

  const makeWebLayer = (
    id: 'header' | 'nav' | 'content' | 'footer' | 'css',
    yBase: number,
    zBase: number,
    width: number,
    height: number,
    colorHex: number,
  ): THREE.Group => {
    const g = new THREE.Group();
    g.position.set(0, yBase, zBase);
    g.userData = { baseY: yBase, baseZ: zBase };

    const isCssLayer = id === 'css';
    const slabMat = isCssLayer
      ? glassPanelMat
      : trackMat(
          new THREE.MeshStandardMaterial({
            color: colorHex,
            roughness: 0.3,
            metalness: 0.38,
            emissive: colorHex,
            emissiveIntensity: 0.14,
          }),
        );
    if (!isCssLayer) {
      webLayerMaterials[id] = slabMat as THREE.MeshStandardMaterial;
    }

    const slab = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(width, height, isCssLayer ? 0.06 : 0.22)),
      slabMat,
    );
    if (!isCssLayer) {
      slab.userData = { actionType: 'selectWebLayer', layerId: id };
      clickableTargets.push(slab);
    }
    g.add(slab);

    if (!isCssLayer) {
      const rim = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(width + 0.08, height + 0.06, 0.08)),
        brushedMetalMat,
      );
      rim.position.z = -0.11;
      g.add(rim);
    }

    if (id === 'header') {
      const logoBlock = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.7, 0.18, 0.12)), whiteMat);
      logoBlock.position.set(-1.1, 0, 0.14);
      const ctaBlock = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.6, 0.18, 0.12)), turquoiseMat);
      ctaBlock.position.set(1.15, 0, 0.14);
      g.add(logoBlock, ctaBlock);
    } else if (id === 'nav') {
      for (let i = 0; i < 4; i++) {
        const rail = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.58, 0.1, 0.1)), whiteMat);
        rail.position.set(-1.05 + i * 0.7, 0, 0.14);
        g.add(rail);
      }
    } else if (id === 'content') {
      const heroCard = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.52, 0.8, 0.12)), whiteMat);
      heroCard.position.set(-0.74, 0, 0.14);
      const sideTop = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.18, 0.35, 0.12)), turquoiseMat);
      sideTop.position.set(0.84, 0.22, 0.14);
      const sideBot = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.18, 0.35, 0.12)), brushedMetalMat);
      sideBot.position.set(0.84, -0.22, 0.14);
      g.add(heroCard, sideTop, sideBot);
    } else if (id === 'footer') {
      for (let i = 0; i < 3; i++) {
        const col = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.84, 0.14, 0.1)), brushedMetalMat);
        col.position.set(-1.02 + i * 1.02, 0, 0.14);
        g.add(col);
      }
    } else {
      // CSS Grid guide frame
      const gridWire = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(width + 0.04, height + 0.04, 0.08)),
        trackMat(new THREE.MeshBasicMaterial({ color: 0x22d3ee, wireframe: true })),
      );
      g.add(gridWire);
    }

    return g;
  };

  const webLayerGroups = {
    header: makeWebLayer('header', 2.52, 0.15, 3.25, 0.38, 0x2563eb),
    nav: makeWebLayer('nav', 2.02, 0.15, 3.25, 0.28, 0x06b6d4),
    content: makeWebLayer('content', 1.24, 0.15, 3.25, 1.04, 0x7c3aed),
    footer: makeWebLayer('footer', 0.48, 0.15, 3.25, 0.32, 0x334155),
    css: makeWebLayer('css', 1.5, -0.55, 3.5, 2.55, 0x22d3ee),
  };

  webGroup.add(
    webLayerGroups.header,
    webLayerGroups.nav,
    webLayerGroups.content,
    webLayerGroups.footer,
    webLayerGroups.css,
  );
  scene.add(webGroup);

  // =========================================================================
  // 4. ESCENARIO DEDICADO: INTELIGENCIA ARTIFICIAL (ASISTENTE + RED NEURONAL)
  // =========================================================================
  const aiGroup = new THREE.Group();
  aiGroup.visible = false;

  const aiPedestal = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(1.6, 1.85, 0.22, 32)),
    darkSlateMat,
  );
  aiPedestal.position.y = 0.11;
  aiGroup.add(aiPedestal);

  const neuralCore = new THREE.Group();
  neuralCore.position.y = 1.72;

  const coreIcosa = new THREE.Mesh(trackGeo(new THREE.IcosahedronGeometry(0.46, 1)), violetMat);
  const coreVisor = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.68, 0.03, 12, 48)), turquoiseMat);
  coreVisor.rotation.x = Math.PI / 2.6;
  const outerRingA = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.06, 0.032, 12, 48)), electricMat);
  outerRingA.rotation.set(Math.PI / 3, 0.4, 0);
  const outerRingB = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.34, 0.024, 12, 48)), violetMat);
  outerRingB.rotation.set(-Math.PI / 4, -0.35, 0);
  neuralCore.add(coreIcosa, coreVisor, outerRingA, outerRingB);

  const nodeGeo = trackGeo(new THREE.SphereGeometry(0.115, 16, 16));
  const nodePositions = [
    new THREE.Vector3(-1.45, 0.52, 0.1),
    new THREE.Vector3(-1.45, 0, 0.35),
    new THREE.Vector3(-1.45, -0.52, 0.1),
    new THREE.Vector3(1.45, 0.52, -0.1),
    new THREE.Vector3(1.45, 0, -0.35),
    new THREE.Vector3(1.45, -0.52, -0.1),
  ];
  nodePositions.forEach((pos, idx) => {
    const node = new THREE.Mesh(nodeGeo, idx < 3 ? turquoiseMat : electricMat);
    node.position.copy(pos);
    neuralCore.add(node);

    const curve = new THREE.LineCurve3(pos, new THREE.Vector3(0, 0, 0));
    const tube = new THREE.Mesh(
      trackGeo(new THREE.TubeGeometry(curve, 4, 0.02, 6, false)),
      brushedMetalMat,
    );
    neuralCore.add(tube);
  });

  aiGroup.add(neuralCore);
  scene.add(aiGroup);

  // =========================================================================
  // 5. ESCENARIO DEDICADO: CIBERSEGURIDAD (ESCUDO 3D + AMENAZAS Y CONEXIONES)
  // =========================================================================
  const cyberGroup = new THREE.Group();
  cyberGroup.visible = false;

  const cyberPedestal = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(1.6, 1.85, 0.22, 32)),
    darkSlateMat,
  );
  cyberPedestal.position.y = 0.11;
  cyberGroup.add(cyberPedestal);

  const cyberShield = new THREE.Group();
  cyberShield.position.y = 1.72;

  const shieldShape = new THREE.Shape();
  shieldShape.moveTo(0, 0.96);
  shieldShape.lineTo(0.78, 0.64);
  shieldShape.lineTo(0.68, -0.22);
  shieldShape.quadraticCurveTo(0.46, -0.74, 0, -1.0);
  shieldShape.quadraticCurveTo(-0.46, -0.74, -0.68, -0.22);
  shieldShape.lineTo(-0.78, 0.64);
  shieldShape.closePath();

  const shieldBody = new THREE.Mesh(
    trackGeo(
      new THREE.ExtrudeGeometry(shieldShape, {
        depth: 0.2,
        bevelEnabled: true,
        bevelThickness: 0.045,
        bevelSize: 0.045,
        bevelSegments: 3,
      }),
    ),
    navyMat,
  );
  shieldBody.position.z = -0.1;
  const shieldCore = new THREE.Mesh(trackGeo(new THREE.OctahedronGeometry(0.3, 0)), turquoiseMat);
  shieldCore.position.z = 0.18;
  const shieldBarrier = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(1.25, 0.032, 12, 48)),
    electricMat,
  );
  shieldBarrier.rotation.x = Math.PI / 2.2;
  cyberShield.add(shieldBody, shieldCore, shieldBarrier);
  cyberGroup.add(cyberShield);

  // Threat source nodes (amber) and protected nodes (turquoise) with animated data packets
  const cyberPackets: SceneRefs['cyberPackets'] = [];
  const packetGeo = trackGeo(new THREE.SphereGeometry(0.075, 12, 12));
  const linkConfigs = [
    { start: new THREE.Vector3(-2.4, 2.15, 0.35), end: new THREE.Vector3(-0.72, 1.85, 0.1), threat: true },
    { start: new THREE.Vector3(-2.2, 1.15, -0.45), end: new THREE.Vector3(-0.68, 1.55, 0.05), threat: true },
    { start: new THREE.Vector3(0.72, 1.85, 0.1), end: new THREE.Vector3(2.35, 2.1, 0.25), threat: false },
    { start: new THREE.Vector3(0.68, 1.5, -0.05), end: new THREE.Vector3(2.25, 1.2, -0.35), threat: false },
  ];

  linkConfigs.forEach((cfg, idx) => {
    const endpointNode = new THREE.Mesh(
      trackGeo(new THREE.OctahedronGeometry(0.18, 0)),
      cfg.threat ? threatMat : turquoiseMat,
    );
    endpointNode.position.copy(cfg.threat ? cfg.start : cfg.end);
    cyberGroup.add(endpointNode);

    const railCurve = new THREE.LineCurve3(cfg.start, cfg.end);
    const railMesh = new THREE.Mesh(
      trackGeo(new THREE.TubeGeometry(railCurve, 4, 0.016, 6, false)),
      cfg.threat ? threatMat : electricMat,
    );
    cyberGroup.add(railMesh);

    const packet = new THREE.Mesh(packetGeo, cfg.threat ? threatMat : turquoiseMat);
    cyberGroup.add(packet);
    cyberPackets.push({
      mesh: packet,
      start: cfg.start,
      end: cfg.end,
      speed: 0.45 + idx * 0.08,
      offset: idx * 0.25,
    });
  });

  scene.add(cyberGroup);

  // =========================================================================
  // 6. ESCENARIO DEDICADO: EXPLORACIÓN 3D / RA (4 MODELOS COMPUESTOS)
  // =========================================================================
  const explorerGroup = new THREE.Group();
  explorerGroup.visible = false;

  const expPedestal = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(1.55, 1.78, 0.24, 36)),
    darkSlateMat,
  );
  expPedestal.position.y = 0.12;
  const expRing = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(1.48, 0.036, 12, 48)),
    turquoiseMat,
  );
  expRing.rotation.x = Math.PI / 2;
  expRing.position.y = 0.25;
  explorerGroup.add(expPedestal, expRing);

  // 6A. Ordenador 3D con 4 componentes seleccionables: Placa base, CPU, RAM y Almacenamiento (SSD)
  const pcGroup = new THREE.Group();
  pcGroup.position.y = 1.25;

  const motherboardMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x10254a,
      roughness: 0.56,
      metalness: 0.28,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.1,
    }),
  );
  const cpuMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      roughness: 0.2,
      metalness: 0.85,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.12,
    }),
  );
  const ramMatA = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      roughness: 0.28,
      metalness: 0.45,
      emissive: 0x2563eb,
      emissiveIntensity: 0.22,
    }),
  );
  const ramMatB = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      roughness: 0.24,
      metalness: 0.4,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.24,
    }),
  );
  const storageMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x7c3aed,
      roughness: 0.28,
      metalness: 0.48,
      emissive: 0x7c3aed,
      emissiveIntensity: 0.24,
    }),
  );

  // Placa base (PCB + circuitos + conectores traseros)
  const pcb = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.2, 0.13, 1.68)), motherboardMat);
  pcb.userData = { actionType: 'selectPcComponent', componentId: 'motherboard' as PcComponentId };
  clickableTargets.push(pcb);

  const ioBlock = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.24, 0.34, 0.92)), darkSlateMat);
  ioBlock.position.set(-0.96, 0.22, -0.26);
  ioBlock.userData = { actionType: 'selectPcComponent', componentId: 'motherboard' as PcComponentId };
  clickableTargets.push(ioBlock);

  const traceBar1 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.75, 0.02, 0.04)), turquoiseMat);
  traceBar1.position.set(0, 0.075, -0.68);
  const traceBar2 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.04, 0.02, 1.25)), electricMat);
  traceBar2.position.set(-0.74, 0.075, 0.08);

  // Procesador (CPU)
  const cpuSocket = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.64, 0.09, 0.64)), darkSlateMat);
  cpuSocket.position.set(-0.22, 0.11, -0.16);
  cpuSocket.userData = { actionType: 'selectPcComponent', componentId: 'cpu' as PcComponentId };
  clickableTargets.push(cpuSocket);

  const cpuIhs = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.48, 0.11, 0.48)), cpuMat);
  cpuIhs.position.set(-0.22, 0.2, -0.16);
  cpuIhs.userData = { actionType: 'selectPcComponent', componentId: 'cpu' as PcComponentId };
  clickableTargets.push(cpuIhs);

  const cpuCoreDie = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.22, 0.03, 0.22)), turquoiseMat);
  cpuCoreDie.position.set(-0.22, 0.265, -0.16);

  // Memoria RAM (dos módulos verticales)
  const ram1 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.1, 0.48, 0.98)), ramMatA);
  ram1.position.set(0.5, 0.3, -0.12);
  ram1.userData = { actionType: 'selectPcComponent', componentId: 'ram' as PcComponentId };
  clickableTargets.push(ram1);

  const ram2 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.1, 0.48, 0.98)), ramMatB);
  ram2.position.set(0.72, 0.3, -0.12);
  ram2.userData = { actionType: 'selectPcComponent', componentId: 'ram' as PcComponentId };
  clickableTargets.push(ram2);

  // Almacenamiento (Unidad SSD M.2 NVMe con disipador)
  const ssdSlot = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.16, 0.14, 0.38)), darkSlateMat);
  ssdSlot.position.set(-0.72, 0.14, 0.48);
  const ssdBody = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.24, 0.18, 0.36)), storageMat);
  ssdBody.position.set(-0.04, 0.17, 0.48);
  ssdBody.userData = { actionType: 'selectPcComponent', componentId: 'storage' as PcComponentId };
  clickableTargets.push(ssdBody);

  const ssdAccentStrip = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.06, 0.035, 0.1)), brushedMetalMat);
  ssdAccentStrip.position.set(-0.04, 0.275, 0.48);
  ssdAccentStrip.userData = { actionType: 'selectPcComponent', componentId: 'storage' as PcComponentId };
  clickableTargets.push(ssdAccentStrip);

  pcGroup.add(
    pcb,
    ioBlock,
    traceBar1,
    traceBar2,
    cpuSocket,
    cpuIhs,
    cpuCoreDie,
    ram1,
    ram2,
    ssdSlot,
    ssdBody,
    ssdAccentStrip,
  );

  const pcComponentMaterials: Record<PcComponentId, THREE.MeshStandardMaterial[]> = {
    cpu: [cpuMat],
    ram: [ramMatA, ramMatB],
    storage: [storageMat],
    motherboard: [motherboardMat],
  };

  // 6B. Mobile Device + Floating AR Projection
  const mobileGroup = new THREE.Group();
  mobileGroup.position.y = 1.48;
  mobileGroup.visible = false;
  const phoneBody = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.9, 1.76, 0.1)), brushedMetalMat);
  const phoneScreen = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.82, 1.62, 0.04)), navyMat);
  phoneScreen.position.z = 0.05;
  phoneScreen.userData = { actionType: 'selectHotspot', hotspotId: 'display' };
  clickableTargets.push(phoneScreen);
  const camModule = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.32, 0.34, 0.06)), darkSlateMat);
  camModule.position.set(-0.2, 0.58, -0.07);
  camModule.userData = { actionType: 'selectHotspot', hotspotId: 'sensors' };
  clickableTargets.push(camModule);
  const arWireCube = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.48, 0.48, 0.48)),
    trackMat(new THREE.MeshBasicMaterial({ color: 0x22d3ee, wireframe: true })),
  );
  arWireCube.position.set(0, 0.15, 0.58);
  arWireCube.rotation.set(0.4, 0.5, 0);
  arWireCube.userData = { actionType: 'selectHotspot', hotspotId: 'soc' };
  clickableTargets.push(arWireCube);
  mobileGroup.add(phoneBody, phoneScreen, camModule, arWireCube);

  // 6C. Network Router + Antennas + LAN Ports
  const networkGroup = new THREE.Group();
  networkGroup.position.y = 1.24;
  networkGroup.visible = false;
  const routerBody = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.8, 0.28, 1.12)), navyMat);
  routerBody.userData = { actionType: 'selectHotspot', hotspotId: 'router' };
  clickableTargets.push(routerBody);
  const routerTopStrip = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.52, 0.04, 0.14)), turquoiseMat);
  routerTopStrip.position.set(0, 0.15, 0.38);
  for (let i = 0; i < 4; i++) {
    const ant = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.032, 0.045, 0.98, 12)), darkSlateMat);
    ant.position.set(-0.68 + i * 0.45, 0.54, -0.48);
    ant.rotation.x = -0.18;
    ant.userData = { actionType: 'selectHotspot', hotspotId: 'antennas' };
    clickableTargets.push(ant);
    networkGroup.add(ant);

    const port = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.16, 0.11, 0.08)), brushedMetalMat);
    port.position.set(-0.45 + i * 0.3, 0, 0.58);
    port.userData = { actionType: 'selectHotspot', hotspotId: 'ports' };
    clickableTargets.push(port);
    networkGroup.add(port);
  }
  networkGroup.add(routerBody, routerTopStrip);

  // 6D. Spatial Digital Interface Rig
  const interfaceGroup = new THREE.Group();
  interfaceGroup.position.y = 1.54;
  interfaceGroup.visible = false;
  const mainPanel = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.74, 1.04, 0.06)), glassPanelMat);
  mainPanel.userData = { actionType: 'selectHotspot', hotspotId: 'primary-panel' };
  clickableTargets.push(mainPanel);
  const mainBorder = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.8, 1.1, 0.02)), electricMat);
  mainBorder.position.z = -0.04;
  const leftWing = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.76, 0.86, 0.05)), glassPanelMat);
  leftWing.position.set(-1.34, 0, 0.25);
  leftWing.rotation.y = 0.42;
  leftWing.userData = { actionType: 'selectHotspot', hotspotId: 'feedback-layer' };
  clickableTargets.push(leftWing);
  const rightWing = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.76, 0.86, 0.05)), glassPanelMat);
  rightWing.position.set(1.34, 0, 0.25);
  rightWing.rotation.y = -0.42;
  rightWing.userData = { actionType: 'selectHotspot', hotspotId: 'feedback-layer' };
  clickableTargets.push(rightWing);
  const dockBar = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.42, 0.16, 0.08)), turquoiseMat);
  dockBar.position.set(0, -0.76, 0.18);
  dockBar.userData = { actionType: 'selectHotspot', hotspotId: 'spatial-nav' };
  clickableTargets.push(dockBar);
  interfaceGroup.add(mainBorder, mainPanel, leftWing, rightWing, dockBar);

  explorerGroup.add(pcGroup, mobileGroup, networkGroup, interfaceGroup);
  scene.add(explorerGroup);

  return {
    classroomGroup,
    webGroup,
    aiGroup,
    cyberGroup,
    explorerGroup,
    classroomPanels: {
      central: centralPanelGroup,
      'ai-panel': aiPanelGroup,
      'web-panel': webPanelGroup,
      'cyber-panel': cyberPanelGroup,
      'ar-panel': arPanelGroup,
    },
    webLayerGroups,
    webLayerMaterials,
    hardwareGroups: {
      pc: pcGroup,
      mobile: mobileGroup,
      network: networkGroup,
      interface: interfaceGroup,
    },
    pcComponentMaterials,
    aiAssistantHead,
    aiActivityBars,
    neuralCore,
    cyberShield,
    cyberPackets,
    arMiniModels,
    ambientParticles,
    clickableTargets,
    disposables: { geometries, materials, textures },
  };
}
