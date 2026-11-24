import * as THREE from 'three';
import type { DeskCategoryId } from '../data/workDeskContent';
import type { ExplorerModelId, PcComponentId, WebElementId } from '../data/workDeskTypes';

export interface WorkDeskSceneRefs {
  deskGroup: THREE.Group;
  deskCategoryCards: Record<
    DeskCategoryId,
    {
      group: THREE.Group;
      borderMat: THREE.MeshStandardMaterial;
      baseLocalY: number;
    }
  >;
  stageGroup: THREE.Group;
  idleEmblemGroup: THREE.Group;
  webGroup: THREE.Group;
  webLayerGroups: Record<'header' | 'nav' | 'content' | 'footer' | 'css', THREE.Group>;
  webLayerMaterials: Record<WebElementId, THREE.MeshStandardMaterial>;
  aiGroup: THREE.Group;
  neuralCore: THREE.Group;
  cyberGroup: THREE.Group;
  cyberShield: THREE.Group;
  cyberPackets: {
    mesh: THREE.Mesh;
    start: THREE.Vector3;
    end: THREE.Vector3;
    speed: number;
    offset: number;
  }[];
  explorerGroup: THREE.Group;
  explorerModels: Record<ExplorerModelId, THREE.Group>;
  pcComponentMaterials: Record<PcComponentId, THREE.MeshStandardMaterial[]>;
  mobilePartMaterials: Record<'display' | 'sensors' | 'soc', THREE.MeshStandardMaterial>;
  networkPartMaterials: Record<'router' | 'antennas' | 'ports', THREE.MeshStandardMaterial>;
  progressGroup: THREE.Group;
  progressBars: THREE.Mesh[];
  toolsGroup: THREE.Group;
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

function createDeskHeaderTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 1024, 0);
    grad.addColorStop(0, '#0B1730');
    grad.addColorStop(0.5, '#112447');
    grad.addColorStop(1, '#1A1538');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 128);

    // Subtle accent bar
    const barGrad = ctx.createLinearGradient(32, 0, 992, 0);
    barGrad.addColorStop(0, '#06B6D4');
    barGrad.addColorStop(0.5, '#3B82F6');
    barGrad.addColorStop(1, '#8B5CF6');
    ctx.fillStyle = barGrad;
    ctx.fillRect(32, 108, 960, 5);

    ctx.fillStyle = '#22D3EE';
    ctx.font = '700 26px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('TECHLEARN 360', 36, 52);

    ctx.fillStyle = '#E2E8F0';
    ctx.font = '600 22px "DM Sans", sans-serif';
    ctx.fillText('MESA DE TRABAJO INTERACTIVA · SELECCIONA UN ÁREA', 286, 52);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '400 18px "DM Sans", sans-serif';
    ctx.fillText('Haz clic o toca cualquiera de las 6 tarjetas digitales de la superficie', 36, 88);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function drawCategoryIcon(
  ctx: CanvasRenderingContext2D,
  categoryId: DeskCategoryId,
  accent: string,
) {
  ctx.save();
  ctx.strokeStyle = accent;
  ctx.fillStyle = accent;
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Icon container box
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.beginPath();
  ctx.roundRect(26, 26, 68, 68, 14);
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.strokeStyle = accent;
  ctx.lineWidth = 4;

  if (categoryId === 'webdev') {
    // Code brackets < />
    ctx.beginPath();
    ctx.moveTo(49, 48);
    ctx.lineTo(39, 60);
    ctx.lineTo(49, 72);
    ctx.moveTo(71, 48);
    ctx.lineTo(81, 60);
    ctx.lineTo(71, 72);
    ctx.moveTo(63, 45);
    ctx.lineTo(57, 75);
    ctx.stroke();
  } else if (categoryId === 'ai') {
    // Neural nodes
    const pts = [
      [44, 46],
      [76, 46],
      [60, 60],
      [44, 74],
      [76, 74],
    ];
    ctx.beginPath();
    ctx.moveTo(44, 46);
    ctx.lineTo(60, 60);
    ctx.lineTo(76, 46);
    ctx.moveTo(44, 74);
    ctx.lineTo(60, 60);
    ctx.lineTo(76, 74);
    ctx.stroke();
    ctx.fillStyle = accent;
    pts.forEach(([x, y]) => {
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (categoryId === 'cybersecurity') {
    // Shield
    ctx.beginPath();
    ctx.moveTo(60, 39);
    ctx.lineTo(77, 46);
    ctx.lineTo(74, 64);
    ctx.quadraticCurveTo(69, 75, 60, 80);
    ctx.quadraticCurveTo(51, 75, 46, 64);
    ctx.lineTo(43, 46);
    ctx.closePath();
    ctx.stroke();
  } else if (categoryId === 'explorer3d') {
    // 3D Cube wireframe
    ctx.beginPath();
    ctx.moveTo(60, 39);
    ctx.lineTo(78, 49);
    ctx.lineTo(78, 70);
    ctx.lineTo(60, 80);
    ctx.lineTo(42, 70);
    ctx.lineTo(42, 49);
    ctx.closePath();
    ctx.moveTo(60, 59);
    ctx.lineTo(60, 80);
    ctx.moveTo(60, 59);
    ctx.lineTo(78, 49);
    ctx.moveTo(60, 59);
    ctx.lineTo(42, 49);
    ctx.stroke();
  } else if (categoryId === 'progress') {
    // Bar chart
    ctx.fillStyle = accent;
    ctx.fillRect(42, 62, 8, 16);
    ctx.fillRect(56, 52, 8, 26);
    ctx.fillRect(70, 42, 8, 36);
  } else {
    // Tools grid / sliders
    ctx.beginPath();
    ctx.moveTo(42, 48);
    ctx.lineTo(78, 48);
    ctx.moveTo(42, 60);
    ctx.lineTo(78, 60);
    ctx.moveTo(42, 72);
    ctx.lineTo(78, 72);
    ctx.stroke();
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(52, 48, 4.5, 0, Math.PI * 2);
    ctx.arc(68, 60, 4.5, 0, Math.PI * 2);
    ctx.arc(56, 72, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function createCategoryCardTexture(
  categoryId: DeskCategoryId,
  indexLabel: string,
  title: string,
  subtitle: string,
  accentHex: string,
  maxAnisotropy: number,
): THREE.CanvasTexture {
  const width = 512;
  const height = 290;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#0C1A35');
    grad.addColorStop(1, '#13264B');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle top accent strip
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 0, width, 9);

    drawCategoryIcon(ctx, categoryId, accentHex);

    ctx.fillStyle = accentHex;
    ctx.font = '700 20px "DM Sans", sans-serif';
    ctx.fillText(`ÁREA ${indexLabel}`, 112, 54);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 32px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(title, 112, 92);

    // Subtitle wrapped cleanly into up to 2 lines
    ctx.fillStyle = '#CBD5E1';
    ctx.font = '400 22px "DM Sans", sans-serif';
    const words = subtitle.split(' ');
    let line = '';
    let y = 152;
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > width - 56) {
        ctx.fillText(line, 28, y);
        line = word;
        y += 32;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, 28, y);

    // Subtle footer action prompt
    ctx.fillStyle = 'rgba(255, 255, 255, 0.07)';
    ctx.beginPath();
    ctx.roundRect(26, height - 56, width - 52, 34, 8);
    ctx.fill();
    ctx.fillStyle = '#E2E8F0';
    ctx.font = '600 18px "DM Sans", sans-serif';
    ctx.fillText('Pulsar para abrir espacio de trabajo →', 42, height - 33);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function buildWorkDeskScene(
  scene: THREE.Scene,
  maxAnisotropy: number,
  isSoftwareGl: boolean,
  isCompactDevice: boolean,
): WorkDeskSceneRefs {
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

  // Shared calibrated PBR materials (matching existing TechLearn 360 visual identity)
  const navyMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x0e1d3b, roughness: 0.62, metalness: 0.24 }),
  );
  const darkSlateMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x14223b, roughness: 0.48, metalness: 0.36 }),
  );
  const anodizedMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x0a1326, roughness: 0.38, metalness: 0.55 }),
  );
  const brushedMetalMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.22, metalness: 0.88 }),
  );
  const whiteMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.34, metalness: 0.14 }),
  );
  const electricMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      roughness: 0.26,
      metalness: 0.46,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.32,
    }),
  );
  const turquoiseMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      roughness: 0.22,
      metalness: 0.4,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.46,
    }),
  );
  const violetMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x7c3aed,
      roughness: 0.26,
      metalness: 0.44,
      emissive: 0x7c3aed,
      emissiveIntensity: 0.44,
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
      opacity: isSoftwareGl ? 0.32 : 0.38,
      transmission: isSoftwareGl ? 0 : 0.4,
      depthWrite: false,
    }),
  );

  // =========================================================================
  // 1. CONSERVED CIRCULAR FUTURISTIC CLASSROOM SHELL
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

  // Soft contact grounding shadow under desk
  const contactCanvas = document.createElement('canvas');
  contactCanvas.width = 256;
  contactCanvas.height = 256;
  const cCtx = contactCanvas.getContext('2d');
  if (cCtx) {
    const grad = cCtx.createRadialGradient(128, 128, 16, 128, 128, 122);
    grad.addColorStop(0, 'rgba(3, 8, 22, 0.7)');
    grad.addColorStop(1, 'rgba(3, 8, 22, 0)');
    cCtx.fillStyle = grad;
    cCtx.fillRect(0, 0, 256, 256);
  }
  const contactTex = new THREE.CanvasTexture(contactCanvas);
  textures.push(contactTex);
  const contactPlane = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(7.2, 5.2)),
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

  // Subtle ambient holographic particles
  const particleCount = isSoftwareGl ? 50 : isCompactDevice ? 80 : 140;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const cCyan = new THREE.Color(0x22d3ee);
  const cBlue = new THREE.Color(0x3b82f6);
  const cViolet = new THREE.Color(0xa78bfa);

  for (let i = 0; i < particleCount; i++) {
    const radius = 3.2 + Math.random() * 6.0;
    const theta = Math.random() * Math.PI * 2;
    positions[i * 3] = Math.cos(theta) * radius;
    positions[i * 3 + 1] = 0.6 + Math.random() * 4.0;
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
      size: 0.06,
      vertexColors: true,
      transparent: true,
      opacity: 0.56,
      depthWrite: false,
    }),
  );
  const ambientParticles = new THREE.Points(particleGeo, particleMat);
  scene.add(ambientParticles);

  // =========================================================================
  // 2. CENTRAL INTERACTIVE 3D WORK DESK (MESA TECNOLÓGICA)
  // =========================================================================
  const deskGroup = new THREE.Group();
  deskGroup.position.set(0, 0, 0.4);

  // Sculpted floor plinth base under desk legs
  const deskPlinth = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(3.85, 0.1, 1.85)),
    anodizedMat,
  );
  deskPlinth.position.set(0, 0.05, 0);
  deskGroup.add(deskPlinth);

  const plinthTrimFront = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(3.9, 0.025, 0.03)),
    turquoiseMat,
  );
  plinthTrimFront.position.set(0, 0.08, 0.93);
  const plinthTrimBack = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(3.9, 0.025, 0.03)),
    violetMat,
  );
  plinthTrimBack.position.set(0, 0.08, -0.93);
  deskGroup.add(plinthTrimFront, plinthTrimBack);

  // Twin architectural side pedestals + central structural beam
  [-1.62, 1.62].forEach((xPos, idx) => {
    const leg = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.28, 0.92, 1.32)),
      darkSlateMat,
    );
    leg.position.set(xPos, 0.54, -0.05);
    leg.castShadow = !isSoftwareGl;

    const legAccent = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.035, 0.74, 0.06)),
      idx === 0 ? turquoiseMat : violetMat,
    );
    legAccent.position.set(xPos + (idx === 0 ? -0.15 : 0.15), 0.54, 0.52);

    deskGroup.add(leg, legAccent);
  });

  const underBeam = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(3.0, 0.22, 0.42)),
    anodizedMat,
  );
  underBeam.position.set(0, 0.74, -0.18);
  deskGroup.add(underBeam);

  // Ergonomic angled tabletop assembly (tilted 19° toward user for crystal-clear card legibility)
  const tabletopGroup = new THREE.Group();
  tabletopGroup.position.set(0, 1.06, 0.12);
  tabletopGroup.rotation.x = 0.33;

  const deskWidth = 4.45;
  const deskDepth = 2.3;

  // Main dark anodized chassis slab
  const deskSlab = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(deskWidth, 0.14, deskDepth)),
    anodizedMat,
  );
  deskSlab.receiveShadow = !isSoftwareGl;
  tabletopGroup.add(deskSlab);

  // Brushed aluminum inner bezel
  const innerBezel = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(deskWidth - 0.14, 0.04, deskDepth - 0.14)),
    brushedMetalMat,
  );
  innerBezel.position.y = 0.072;
  tabletopGroup.add(innerBezel);

  // Recessed digital board surface
  const boardGlass = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(deskWidth - 0.24, 0.042, deskDepth - 0.24)),
    navyMat,
  );
  boardGlass.position.y = 0.076;
  tabletopGroup.add(boardGlass);

  // Illuminated perimeter strips: turquoise (front & left) + violet (back & right)
  const frontGlowRail = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(deskWidth + 0.04, 0.045, 0.045)),
    turquoiseMat,
  );
  frontGlowRail.position.set(0, 0.03, deskDepth / 2 + 0.01);

  const leftGlowRail = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.045, 0.045, deskDepth + 0.04)),
    turquoiseMat,
  );
  leftGlowRail.position.set(-deskWidth / 2 - 0.01, 0.03, 0);

  const backGlowRail = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(deskWidth + 0.04, 0.045, 0.045)),
    violetMat,
  );
  backGlowRail.position.set(0, 0.03, -deskDepth / 2 - 0.01);

  const rightGlowRail = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.045, 0.045, deskDepth + 0.04)),
    violetMat,
  );
  rightGlowRail.position.set(deskWidth / 2 + 0.01, 0.03, 0);

  tabletopGroup.add(frontGlowRail, leftGlowRail, backGlowRail, rightGlowRail);

  // Digital Header Banner integrated on top of the desk board
  const headerTex = createDeskHeaderTexture(maxAnisotropy);
  textures.push(headerTex);
  const headerBanner = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(3.86, 0.36)),
    trackMat(new THREE.MeshBasicMaterial({ map: headerTex })),
  );
  headerBanner.rotation.x = -Math.PI / 2;
  headerBanner.position.set(0, 0.102, -0.82);
  tabletopGroup.add(headerBanner);

  // 6 Interactive 3D Category Cards arranged in a balanced 3×2 grid directly on the desk
  const cardConfigs: {
    id: DeskCategoryId;
    indexLabel: string;
    title: string;
    subtitle: string;
    accentHex: string;
    accentColor: number;
    col: number;
    row: number;
  }[] = [
    {
      id: 'webdev',
      indexLabel: '01',
      title: 'Desarrollo web',
      subtitle: 'Partes HTML, bloques visuales y CSS en vivo.',
      accentHex: '#3B82F6',
      accentColor: 0x3b82f6,
      col: -1,
      row: 0,
    },
    {
      id: 'ai',
      indexLabel: '02',
      title: 'Inteligencia artificial',
      subtitle: 'Asistente local, ejemplos y comprensión.',
      accentHex: '#8B5CF6',
      accentColor: 0x8b5cf6,
      col: 0,
      row: 0,
    },
    {
      id: 'cybersecurity',
      indexLabel: '03',
      title: 'Ciberseguridad',
      subtitle: 'Phishing, contraseñas y detección de riesgos.',
      accentHex: '#06B6D4',
      accentColor: 0x06b6d4,
      col: 1,
      row: 0,
    },
    {
      id: 'explorer3d',
      indexLabel: '04',
      title: 'Exploración 3D y RA',
      subtitle: 'Ordenador, móvil y red manipulables en 3D.',
      accentHex: '#38BDF8',
      accentColor: 0x38bdf8,
      col: -1,
      row: 1,
    },
    {
      id: 'progress',
      indexLabel: '05',
      title: 'Mi aprendizaje',
      subtitle: 'Avance, actividades completadas y notas.',
      accentHex: '#10B981',
      accentColor: 0x10b981,
      col: 0,
      row: 1,
    },
    {
      id: 'tools',
      indexLabel: '06',
      title: 'Herramientas',
      subtitle: 'Notas, calculadora, recursos y ayuda.',
      accentHex: '#22D3EE',
      accentColor: 0x22d3ee,
      col: 1,
      row: 1,
    },
  ];

  const deskCategoryCards = {} as WorkDeskSceneRefs['deskCategoryCards'];

  cardConfigs.forEach((cfg) => {
    const cardGroup = new THREE.Group();
    const baseLocalY = 0.115;
    const x = cfg.col * 1.32;
    const z = cfg.row === 0 ? -0.18 : 0.62;
    cardGroup.position.set(x, baseLocalY, z);

    const borderMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: cfg.accentColor,
        roughness: 0.25,
        metalness: 0.45,
        emissive: cfg.accentColor,
        emissiveIntensity: 0.25,
      }),
    );

    const cardFrame = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.22, 0.036, 0.72)),
      borderMat,
    );
    cardFrame.userData = { actionType: 'selectDeskCategory', categoryId: cfg.id };
    clickableTargets.push(cardFrame);

    const cardTex = createCategoryCardTexture(
      cfg.id,
      cfg.indexLabel,
      cfg.title,
      cfg.subtitle,
      cfg.accentHex,
      maxAnisotropy,
    );
    textures.push(cardTex);

    const cardFace = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(1.16, 0.66)),
      trackMat(new THREE.MeshBasicMaterial({ map: cardTex })),
    );
    cardFace.rotation.x = -Math.PI / 2;
    cardFace.position.y = 0.02;
    cardFace.userData = { actionType: 'selectDeskCategory', categoryId: cfg.id };
    clickableTargets.push(cardFace);

    cardGroup.add(cardFrame, cardFace);
    tabletopGroup.add(cardGroup);

    deskCategoryCards[cfg.id] = {
      group: cardGroup,
      borderMat,
      baseLocalY,
    };
  });

  deskGroup.add(tabletopGroup);

  // =========================================================================
  // 3. COMPACT REAR HOLOGRAPHIC PROJECTOR PAD (CLEARLY BEHIND THE DESK BOARD)
  // =========================================================================
  const emitterDeck = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.76, 0.88, 0.12, 36)),
    anodizedMat,
  );
  emitterDeck.position.set(0, 1.66, -2.18);
  const emitterRingOuter = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(0.74, 0.024, 12, 48)),
    turquoiseMat,
  );
  emitterRingOuter.rotation.x = Math.PI / 2;
  emitterRingOuter.position.set(0, 1.73, -2.18);
  const emitterRingInner = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(0.46, 0.018, 10, 40)),
    violetMat,
  );
  emitterRingInner.rotation.x = Math.PI / 2;
  emitterRingInner.position.set(0, 1.735, -2.18);
  deskGroup.add(emitterDeck, emitterRingOuter, emitterRingInner);

  // Sleek rear pedestal column supporting the holographic pad well behind the tabletop
  const rearRiser = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.18, 0.24, 1.62, 20)),
    darkSlateMat,
  );
  rearRiser.position.set(0, 0.82, -2.18);
  deskGroup.add(rearRiser);

  scene.add(deskGroup);

  // Stage container mounted cleanly behind and above the desk (never overlaps the 6 desk cards)
  const stageGroup = new THREE.Group();
  stageGroup.position.set(0, 1.76, -1.78);
  scene.add(stageGroup);

  // --- 3A. Minimalist TechLearn 360 Beacon (compact, sits well behind the board) ---
  const idleEmblemGroup = new THREE.Group();
  const brandDiamond = new THREE.Mesh(trackGeo(new THREE.OctahedronGeometry(0.2, 0)), electricMat);
  brandDiamond.position.y = 0.56;
  brandDiamond.name = 'brandDiamond';
  const brandOrbitA = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.36, 0.018, 10, 40)), turquoiseMat);
  brandOrbitA.position.y = 0.56;
  brandOrbitA.rotation.set(0.65, 0.3, 0);
  brandOrbitA.name = 'brandOrbitA';
  const brandOrbitB = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.48, 0.014, 10, 40)), violetMat);
  brandOrbitB.position.y = 0.56;
  brandOrbitB.rotation.set(-0.55, 0.6, 0);
  brandOrbitB.name = 'brandOrbitB';
  idleEmblemGroup.add(brandDiamond, brandOrbitA, brandOrbitB);
  stageGroup.add(idleEmblemGroup);

  // --- 3B. Reusable Web Development 3D Stack (4 selectable HTML blocks + CSS grid) ---
  const webGroup = new THREE.Group();
  webGroup.visible = false;
  webGroup.scale.setScalar(0.5);
  webGroup.position.y = 0.14;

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

    const isCss = id === 'css';
    const slabMat = isCss
      ? glassPanelMat
      : trackMat(
          new THREE.MeshStandardMaterial({
            color: colorHex,
            roughness: 0.3,
            metalness: 0.38,
            emissive: colorHex,
            emissiveIntensity: 0.16,
          }),
        );
    if (!isCss) {
      webLayerMaterials[id] = slabMat as THREE.MeshStandardMaterial;
    }

    const slab = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(width, height, isCss ? 0.06 : 0.22)),
      slabMat,
    );
    if (!isCss) {
      slab.userData = { actionType: 'selectWebLayer', layerId: id };
      clickableTargets.push(slab);
    }
    g.add(slab);

    if (!isCss) {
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
      const gridWire = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(width + 0.04, height + 0.04, 0.08)),
        trackMat(new THREE.MeshBasicMaterial({ color: 0x22d3ee, wireframe: true })),
      );
      g.add(gridWire);
    }
    return g;
  };

  const webLayerGroups = {
    header: makeWebLayer('header', 2.48, 0.15, 3.25, 0.38, 0x2563eb),
    nav: makeWebLayer('nav', 1.98, 0.15, 3.25, 0.28, 0x06b6d4),
    content: makeWebLayer('content', 1.2, 0.15, 3.25, 1.04, 0x7c3aed),
    footer: makeWebLayer('footer', 0.44, 0.15, 3.25, 0.32, 0x475569),
    css: makeWebLayer('css', 1.46, -0.45, 3.45, 2.5, 0x22d3ee),
  };
  webGroup.add(
    webLayerGroups.header,
    webLayerGroups.nav,
    webLayerGroups.content,
    webLayerGroups.footer,
    webLayerGroups.css,
  );
  stageGroup.add(webGroup);

  // --- 3C. Reusable AI Neural Core Hologram ---
  const aiGroup = new THREE.Group();
  aiGroup.visible = false;
  const neuralCore = new THREE.Group();
  neuralCore.position.y = 0.72;
  neuralCore.scale.setScalar(0.48);

  const coreIcosa = new THREE.Mesh(trackGeo(new THREE.IcosahedronGeometry(0.46, 1)), violetMat);
  const coreVisor = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.68, 0.032, 12, 48)), turquoiseMat);
  coreVisor.rotation.x = Math.PI / 2.6;
  const outerRingA = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.06, 0.032, 12, 48)), electricMat);
  outerRingA.rotation.set(Math.PI / 3, 0.4, 0);
  const outerRingB = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.34, 0.024, 12, 48)), violetMat);
  outerRingB.rotation.set(-Math.PI / 4, -0.35, 0);
  neuralCore.add(coreIcosa, coreVisor, outerRingA, outerRingB);

  const nodeGeo = trackGeo(new THREE.SphereGeometry(0.11, 14, 14));
  const nodePositions = [
    new THREE.Vector3(-1.45, 0.5, 0.1),
    new THREE.Vector3(-1.45, 0, 0.35),
    new THREE.Vector3(-1.45, -0.5, 0.1),
    new THREE.Vector3(1.45, 0.5, -0.1),
    new THREE.Vector3(1.45, 0, -0.35),
    new THREE.Vector3(1.45, -0.5, -0.1),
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
  stageGroup.add(aiGroup);

  // --- 3D. Reusable Cybersecurity Shield + Data Packets ---
  const cyberGroup = new THREE.Group();
  cyberGroup.visible = false;
  cyberGroup.scale.setScalar(0.5);
  cyberGroup.position.y = 0.08;

  const cyberShield = new THREE.Group();
  cyberShield.position.y = 1.28;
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
    trackGeo(new THREE.TorusGeometry(1.22, 0.032, 12, 48)),
    electricMat,
  );
  shieldBarrier.rotation.x = Math.PI / 2.2;
  cyberShield.add(shieldBody, shieldCore, shieldBarrier);
  cyberGroup.add(cyberShield);

  const cyberPackets: WorkDeskSceneRefs['cyberPackets'] = [];
  const packetGeo = trackGeo(new THREE.SphereGeometry(0.075, 12, 12));
  const linkConfigs = [
    { start: new THREE.Vector3(-2.3, 1.75, 0.25), end: new THREE.Vector3(-0.72, 1.42, 0.1), threat: true },
    { start: new THREE.Vector3(-2.1, 0.85, -0.35), end: new THREE.Vector3(-0.68, 1.15, 0.05), threat: true },
    { start: new THREE.Vector3(0.72, 1.42, 0.1), end: new THREE.Vector3(2.25, 1.7, 0.2), threat: false },
    { start: new THREE.Vector3(0.68, 1.12, -0.05), end: new THREE.Vector3(2.15, 0.85, -0.25), threat: false },
  ];
  linkConfigs.forEach((cfg, idx) => {
    const endpointNode = new THREE.Mesh(
      trackGeo(new THREE.OctahedronGeometry(0.17, 0)),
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
  stageGroup.add(cyberGroup);

  // --- 3E. Reusable 3D Explorer Models (PC, Mobile, Network) on the desk stage ---
  const explorerGroup = new THREE.Group();
  explorerGroup.visible = false;

  // 1) PC with 4 individually highlightable components
  const pcGroup = new THREE.Group();
  pcGroup.position.y = 0.65;

  const motherboardMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x10254a,
      roughness: 0.56,
      metalness: 0.28,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.12,
    }),
  );
  const cpuMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      roughness: 0.2,
      metalness: 0.85,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.14,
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
      emissiveIntensity: 0.22,
    }),
  );
  const storageMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x7c3aed,
      roughness: 0.28,
      metalness: 0.48,
      emissive: 0x7c3aed,
      emissiveIntensity: 0.22,
    }),
  );

  const pcb = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.95, 0.11, 1.48)), motherboardMat);
  pcb.userData = { actionType: 'selectExplorerPart', partId: 'motherboard' };
  clickableTargets.push(pcb);

  const ioBlock = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.22, 0.3, 0.82)), darkSlateMat);
  ioBlock.position.set(-0.85, 0.19, -0.22);
  ioBlock.userData = { actionType: 'selectExplorerPart', partId: 'motherboard' };
  clickableTargets.push(ioBlock);

  const cpuSocket = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.56, 0.08, 0.56)), darkSlateMat);
  cpuSocket.position.set(-0.2, 0.1, -0.14);
  cpuSocket.userData = { actionType: 'selectExplorerPart', partId: 'cpu' };
  clickableTargets.push(cpuSocket);

  const cpuIhs = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.42, 0.1, 0.42)), cpuMat);
  cpuIhs.position.set(-0.2, 0.18, -0.14);
  cpuIhs.userData = { actionType: 'selectExplorerPart', partId: 'cpu' };
  clickableTargets.push(cpuIhs);

  const cpuCoreDie = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.2, 0.028, 0.2)), turquoiseMat);
  cpuCoreDie.position.set(-0.2, 0.24, -0.14);

  const ram1 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.09, 0.44, 0.86)), ramMatA);
  ram1.position.set(0.44, 0.27, -0.1);
  ram1.userData = { actionType: 'selectExplorerPart', partId: 'ram' };
  clickableTargets.push(ram1);

  const ram2 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.09, 0.44, 0.86)), ramMatB);
  ram2.position.set(0.64, 0.27, -0.1);
  ram2.userData = { actionType: 'selectExplorerPart', partId: 'ram' };
  clickableTargets.push(ram2);

  const ssdBody = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.1, 0.16, 0.32)), storageMat);
  ssdBody.position.set(-0.04, 0.15, 0.42);
  ssdBody.userData = { actionType: 'selectExplorerPart', partId: 'storage' };
  clickableTargets.push(ssdBody);

  const ssdStrip = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.94, 0.03, 0.09)), brushedMetalMat);
  ssdStrip.position.set(-0.04, 0.245, 0.42);
  ssdStrip.userData = { actionType: 'selectExplorerPart', partId: 'storage' };
  clickableTargets.push(ssdStrip);

  pcGroup.add(pcb, ioBlock, cpuSocket, cpuIhs, cpuCoreDie, ram1, ram2, ssdBody, ssdStrip);

  // 2) Mobile Device + Floating AR Projection
  const mobileGroup = new THREE.Group();
  mobileGroup.position.y = 0.88;
  mobileGroup.visible = false;

  const displayMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x0f2142,
      roughness: 0.2,
      metalness: 0.3,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.18,
    }),
  );
  const sensorsMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      roughness: 0.28,
      metalness: 0.5,
      emissive: 0x2563eb,
      emissiveIntensity: 0.2,
    }),
  );
  const socMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x7c3aed,
      roughness: 0.22,
      metalness: 0.4,
      emissive: 0x7c3aed,
      emissiveIntensity: 0.28,
    }),
  );

  const phoneBody = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.76, 1.48, 0.09)), brushedMetalMat);
  const phoneScreen = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.68, 1.36, 0.04)), displayMat);
  phoneScreen.position.z = 0.045;
  phoneScreen.userData = { actionType: 'selectExplorerPart', partId: 'display' };
  clickableTargets.push(phoneScreen);

  const camModule = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.28, 0.3, 0.07)), sensorsMat);
  camModule.position.set(-0.16, 0.48, -0.065);
  camModule.userData = { actionType: 'selectExplorerPart', partId: 'sensors' };
  clickableTargets.push(camModule);

  const arHoloCore = new THREE.Mesh(trackGeo(new THREE.OctahedronGeometry(0.26, 0)), socMat);
  arHoloCore.position.set(0, 0.08, 0.48);
  arHoloCore.userData = { actionType: 'selectExplorerPart', partId: 'soc' };
  clickableTargets.push(arHoloCore);

  const arWireCube = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.44, 0.44, 0.44)),
    trackMat(new THREE.MeshBasicMaterial({ color: 0x22d3ee, wireframe: true })),
  );
  arWireCube.position.set(0, 0.08, 0.48);
  arWireCube.rotation.set(0.4, 0.5, 0);
  arWireCube.userData = { actionType: 'selectExplorerPart', partId: 'soc' };
  clickableTargets.push(arWireCube);
  mobileGroup.add(phoneBody, phoneScreen, camModule, arHoloCore, arWireCube);

  // 3) Network Router + Antennas + LAN Ports
  const networkGroup = new THREE.Group();
  networkGroup.position.y = 0.68;
  networkGroup.visible = false;

  const routerMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x10254a,
      roughness: 0.45,
      metalness: 0.35,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.16,
    }),
  );
  const antennaMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      roughness: 0.32,
      metalness: 0.5,
      emissive: 0x3b82f6,
      emissiveIntensity: 0.2,
    }),
  );
  const portsMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x7c3aed,
      roughness: 0.26,
      metalness: 0.65,
      emissive: 0x7c3aed,
      emissiveIntensity: 0.2,
    }),
  );

  const routerBody = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.62, 0.25, 1.0)), routerMat);
  routerBody.userData = { actionType: 'selectExplorerPart', partId: 'router' };
  clickableTargets.push(routerBody);
  const routerStrip = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.36, 0.04, 0.12)), turquoiseMat);
  routerStrip.position.set(0, 0.135, 0.34);

  for (let i = 0; i < 4; i++) {
    const ant = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.028, 0.04, 0.88, 12)), antennaMat);
    ant.position.set(-0.6 + i * 0.4, 0.48, -0.44);
    ant.rotation.x = -0.18;
    ant.userData = { actionType: 'selectExplorerPart', partId: 'antennas' };
    clickableTargets.push(ant);
    networkGroup.add(ant);

    const port = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.15, 0.1, 0.08)), portsMat);
    port.position.set(-0.42 + i * 0.28, 0, 0.52);
    port.userData = { actionType: 'selectExplorerPart', partId: 'ports' };
    clickableTargets.push(port);
    networkGroup.add(port);
  }
  networkGroup.add(routerBody, routerStrip);

  explorerGroup.add(pcGroup, mobileGroup, networkGroup);
  stageGroup.add(explorerGroup);

  // --- 3F. Learning Progress 3D Bar Hologram ---
  const progressGroup = new THREE.Group();
  progressGroup.visible = false;
  const progressBars: THREE.Mesh[] = [];
  const barColors = [electricMat, violetMat, turquoiseMat, electricMat];
  for (let i = 0; i < 4; i++) {
    const bar = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.24, 1.0, 0.24)), barColors[i]);
    bar.position.set(-0.57 + i * 0.38, 0.5, 0);
    progressBars.push(bar);
    progressGroup.add(bar);
  }
  stageGroup.add(progressGroup);

  // --- 3G. Tools Holographic Emblem ---
  const toolsGroup = new THREE.Group();
  toolsGroup.visible = false;
  const toolTorus = new THREE.Mesh(trackGeo(new THREE.TorusKnotGeometry(0.36, 0.09, 64, 12)), turquoiseMat);
  toolTorus.position.y = 0.85;
  const toolRing = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.68, 0.022, 10, 44)), violetMat);
  toolRing.position.y = 0.85;
  toolRing.rotation.x = Math.PI / 2.6;
  toolsGroup.add(toolTorus, toolRing);
  stageGroup.add(toolsGroup);

  return {
    deskGroup,
    deskCategoryCards,
    stageGroup,
    idleEmblemGroup,
    webGroup,
    webLayerGroups,
    webLayerMaterials,
    aiGroup,
    neuralCore,
    cyberGroup,
    cyberShield,
    cyberPackets,
    explorerGroup,
    explorerModels: {
      pc: pcGroup,
      mobile: mobileGroup,
      network: networkGroup,
    },
    pcComponentMaterials: {
      cpu: [cpuMat],
      ram: [ramMatA, ramMatB],
      storage: [storageMat],
      motherboard: [motherboardMat],
    },
    mobilePartMaterials: {
      display: displayMat,
      sensors: sensorsMat,
      soc: socMat,
    },
    networkPartMaterials: {
      router: routerMat,
      antennas: antennaMat,
      ports: portsMat,
    },
    progressGroup,
    progressBars,
    toolsGroup,
    ambientParticles,
    clickableTargets,
    disposables: { geometries, materials, textures },
  };
}
