import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Camera, ChevronDown, ChevronUp, Film, Play, RotateCw } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';

type CameraPreset = 'rig' | 'lens' | 'reel';

interface CinemaStage3DProps {
  onPlayShowreel: () => void;
}

const CAMERA_PRESETS: Record<
  CameraPreset,
  { pos: [number, number, number]; target: [number, number, number]; label: string }
> = {
  rig: { pos: [4.1, 2.0, 4.6], target: [0, 0.45, 0], label: 'Rig' },
  lens: { pos: [1.5, 0.75, 4.1], target: [0.3, 0.25, 0.9], label: 'Lens' },
  reel: { pos: [-3.4, 2.6, 2.9], target: [0, 1.35, -0.25], label: 'Reels' },
};

// Reusable scratch vectors for zero-GC animation loop
const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();

function createFilmStripTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0D0B0A';
  ctx.fillRect(0, 0, 512, 128);

  // Top & bottom film rails
  ctx.fillStyle = '#181412';
  ctx.fillRect(0, 0, 512, 22);
  ctx.fillRect(0, 106, 512, 22);

  // Sprocket holes
  ctx.fillStyle = '#FF6A00';
  for (let x = 10; x < 512; x += 28) {
    ctx.fillRect(x, 6, 12, 10);
    ctx.fillRect(x, 112, 12, 10);
  }

  // Cinema frames with warm amber gradients
  for (let f = 0; f < 4; f++) {
    const fx = f * 128 + 8;
    const grad = ctx.createLinearGradient(fx, 28, fx + 112, 100);
    grad.addColorStop(0, f % 2 === 0 ? '#2C1407' : '#161C24');
    grad.addColorStop(0.55, f % 2 === 0 ? '#FF6A00' : '#D95A00');
    grad.addColorStop(1, '#120D0A');
    ctx.fillStyle = grad;
    ctx.fillRect(fx, 28, 112, 72);

    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(fx, 28, 112, 72);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.repeat.set(3, 1);
  return tex;
}

function createLensMarkingsTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#141414';
  ctx.fillRect(0, 0, 1024, 256);

  // Fine knurled ridges
  ctx.fillStyle = '#1F1F1F';
  for (let x = 0; x < 1024; x += 8) {
    ctx.fillRect(x, 18, 3, 44);
    ctx.fillRect(x, 194, 3, 44);
  }

  // Focus distance ticks & markings
  ctx.strokeStyle = '#E5E5E5';
  ctx.lineWidth = 2;
  for (let x = 40; x < 984; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 96);
    ctx.lineTo(x, 114);
    ctx.stroke();
  }

  ctx.fillStyle = '#FF6A00';
  ctx.font = 'bold 26px monospace';
  ctx.fillText('35mm  T1.5  ANAMORPHIC', 48, 152);

  ctx.fillStyle = '#F5F5F5';
  ctx.font = '20px monospace';
  const marks = ['1.2m', '2m', '3m', '5m', '10m', '∞'];
  marks.forEach((m, i) => {
    ctx.fillText(m, 440 + i * 92, 150);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

function createMonitorScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 512, 320);
  grad.addColorStop(0, '#0E0E0E');
  grad.addColorStop(0.5, '#2A1305');
  grad.addColorStop(1, '#090909');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 320);

  // Rule of thirds cinema guide
  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 1;
  ctx.strokeRect(24, 36, 464, 248);
  ctx.beginPath();
  ctx.moveTo(178, 36);
  ctx.lineTo(178, 284);
  ctx.moveTo(334, 36);
  ctx.lineTo(334, 284);
  ctx.stroke();

  // Waveform / LUT preview bars
  ctx.fillStyle = '#FF6A00';
  for (let i = 0; i < 24; i++) {
    const h = 18 + Math.abs(Math.sin(i * 0.65)) * 42;
    ctx.fillRect(42 + i * 18, 248 - h, 8, h);
  }

  ctx.fillStyle = '#FF6A00';
  ctx.font = 'bold 18px monospace';
  ctx.fillText('RAW 4K · 24FPS', 28, 26);

  ctx.fillStyle = '#F5F5F5';
  ctx.font = '16px monospace';
  ctx.fillText('00:01:24:12', 368, 26);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 126);
  grad.addColorStop(0, 'rgba(0,0,0,0.85)');
  grad.addColorStop(0.55, 'rgba(0,0,0,0.35)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildCinemaReel(
  metalMat: THREE.Material,
  darkFilmMat: THREE.Material,
  accentMat: THREE.Material
): THREE.Group {
  const reelGroup = new THREE.Group();

  // Outer flange shape with circular lightening holes
  const shape = new THREE.Shape();
  shape.absarc(0, 0, 0.72, 0, Math.PI * 2, false);

  const centerHole = new THREE.Path();
  centerHole.absarc(0, 0, 0.14, 0, Math.PI * 2, true);
  shape.holes.push(centerHole);

  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    const hx = Math.cos(angle) * 0.43;
    const hy = Math.sin(angle) * 0.43;
    const hole = new THREE.Path();
    hole.absarc(hx, hy, 0.13, 0, Math.PI * 2, true);
    shape.holes.push(hole);
  }

  const flangeGeo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.03,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 2,
    curveSegments: 36,
  });
  flangeGeo.center();

  const flangeLeft = new THREE.Mesh(flangeGeo, metalMat);
  flangeLeft.position.z = 0.14;
  flangeLeft.castShadow = true;

  const flangeRight = new THREE.Mesh(flangeGeo, metalMat);
  flangeRight.position.z = -0.14;
  flangeRight.castShadow = true;

  const filmRoll = new THREE.Mesh(
    new THREE.CylinderGeometry(0.58, 0.58, 0.24, 36),
    darkFilmMat
  );
  filmRoll.rotation.x = Math.PI / 2;

  const hubCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.18, 0.32, 24),
    accentMat
  );
  hubCap.rotation.x = Math.PI / 2;

  reelGroup.add(flangeLeft, flangeRight, filmRoll, hubCap);
  return reelGroup;
}

export function CinemaStage3D({ onPlayShowreel }: CinemaStage3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [preset, setPreset] = useState<CameraPreset>('rig');
  const [speedMultiplier, setSpeedMultiplier] = useState<1 | 2>(1);
  const [dockOpen, setDockOpen] = useState(true);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const presetRef = useRef<CameraPreset>('rig');
  const speedRef = useRef<1 | 2>(1);
  const transitionActiveRef = useRef(false);

  const selectPreset = (next: CameraPreset) => {
    setPreset(next);
    presetRef.current = next;
    transitionActiveRef.current = true;
  };

  const toggleSpeed = () => {
    setSpeedMultiplier((prev) => {
      const next = prev === 1 ? 2 : 1;
      speedRef.current = next;
      return next;
    });
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = (() => {
      try {
        const gl = document.createElement('canvas').getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: true,
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 440;
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x080808, 0.055);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 60);
    camera.position.set(...CAMERA_PRESETS.rig.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...CAMERA_PRESETS.rig.target);
    controls.enablePan = false;
    controls.minDistance = 2.6;
    controls.maxDistance = 7.5;
    controls.minPolarAngle = Math.PI * 0.18;
    controls.maxPolarAngle = Math.PI * 0.56;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.update();

    const handleControlStart = () => {
      transitionActiveRef.current = false;
    };
    controls.addEventListener('start', handleControlStart);

    // 3-Point Studio Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0x9ab8dc, 0x1a0e07, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffe6cc, 2.4);
    keyLight.position.set(4.5, 6.0, 4.5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 18;
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.SpotLight(0xff6a00, 14, 16, Math.PI / 4, 0.6, 1.4);
    rimLight.position.set(-4.2, 3.2, -3.5);
    rimLight.target.position.set(0, 0.4, 0);
    scene.add(rimLight, rimLight.target);

    const fillAccent = new THREE.PointLight(0xff6a00, 2.8, 8, 2);
    fillAccent.position.set(2.4, -0.4, 2.5);
    scene.add(fillAccent);

    // Procedural Textures
    const filmStripTex = createFilmStripTexture();
    const lensMarkingsTex = createLensMarkingsTexture();
    const monitorTex = createMonitorScreenTexture();
    const shadowTex = createContactShadowTexture();

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    filmStripTex.anisotropy = maxAniso;
    lensMarkingsTex.anisotropy = maxAniso;
    monitorTex.anisotropy = maxAniso;

    // Materials
    const matteBodyMat = new THREE.MeshStandardMaterial({
      color: 0x161616,
      roughness: 0.48,
      metalness: 0.65,
    });
    const brushedMetalMat = new THREE.MeshPhysicalMaterial({
      color: 0x3a3a3d,
      roughness: 0.22,
      metalness: 0.92,
      anisotropy: 0.7,
    });
    const orangeAccentMat = new THREE.MeshStandardMaterial({
      color: 0xff6a00,
      roughness: 0.28,
      metalness: 0.75,
      emissive: 0x3a1400,
      emissiveIntensity: 0.4,
    });
    const darkFilmMat = new THREE.MeshStandardMaterial({
      color: 0x0b0b0c,
      roughness: 0.18,
      metalness: 0.35,
    });
    const lensBarrelMat = new THREE.MeshStandardMaterial({
      map: lensMarkingsTex,
      roughness: 0.38,
      metalness: 0.68,
    });
    const opticalGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffe4cc,
      metalness: 0.05,
      roughness: 0.04,
      transmission: isSoftwareGl ? 0 : 0.78,
      transparent: true,
      opacity: isSoftwareGl ? 0.42 : 1,
      ior: 1.62,
      thickness: 0.8,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      attenuationColor: new THREE.Color(0xff8c42),
      attenuationDistance: 2.0,
    });
    const monitorScreenMat = new THREE.MeshBasicMaterial({
      map: monitorTex,
    });
    const filmStripMat = new THREE.MeshStandardMaterial({
      map: filmStripTex,
      roughness: 0.25,
      metalness: 0.2,
      emissive: 0xff6a00,
      emissiveMap: filmStripTex,
      emissiveIntensity: 0.38,
      side: THREE.DoubleSide,
    });

    // Root Cinema Rig Group
    const cinemaRig = new THREE.Group();
    scene.add(cinemaRig);

    // 1. Studio Ground Pedestal & Soft Contact Shadow
    const contactShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(5.6, 5.6),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.75,
      })
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = -0.98;
    scene.add(contactShadow);

    const pedestalRing = new THREE.Mesh(
      new THREE.CylinderGeometry(1.85, 1.95, 0.08, 48),
      new THREE.MeshStandardMaterial({ color: 0x101010, roughness: 0.6, metalness: 0.5 })
    );
    pedestalRing.position.y = -0.94;
    pedestalRing.receiveShadow = true;
    scene.add(pedestalRing);

    // 2. Main Camera Body (Extruded chamfered cinema cube)
    const bodyShape = new THREE.Shape();
    const bw = 0.65;
    const bh = 0.55;
    const r = 0.08;
    bodyShape.moveTo(-bw + r, -bh);
    bodyShape.lineTo(bw - r, -bh);
    bodyShape.quadraticCurveTo(bw, -bh, bw, -bh + r);
    bodyShape.lineTo(bw, bh - r);
    bodyShape.quadraticCurveTo(bw, bh, bw - r, bh);
    bodyShape.lineTo(-bw + r, bh);
    bodyShape.quadraticCurveTo(-bw, bh, -bw, bh - r);
    bodyShape.lineTo(-bw, -bh + r);
    bodyShape.quadraticCurveTo(-bw, -bh, -bw + r, -bh);

    const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
      depth: 1.55,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.04,
      bevelSegments: 3,
    });
    bodyGeo.center();
    const cameraBody = new THREE.Mesh(bodyGeo, matteBodyMat);
    cameraBody.position.set(0, 0.25, -0.1);
    cameraBody.castShadow = true;
    cameraBody.receiveShadow = true;
    cinemaRig.add(cameraBody);

    // 3. Baseplate + Dual 15mm Cinema Rails + Tripod Mount
    const baseplate = new THREE.Mesh(
      new THREE.BoxGeometry(1.42, 0.14, 1.9),
      brushedMetalMat
    );
    baseplate.position.set(0, -0.4, 0.08);
    baseplate.castShadow = true;
    cinemaRig.add(baseplate);

    const tripodNeck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.42, 0.45, 24),
      matteBodyMat
    );
    tripodNeck.position.set(0, -0.7, 0);
    cinemaRig.add(tripodNeck);

    [-0.36, 0.36].forEach((rx) => {
      const rod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.036, 0.036, 2.75, 16),
        brushedMetalMat
      );
      rod.rotation.x = Math.PI / 2;
      rod.position.set(rx, -0.48, 0.38);
      rod.castShadow = true;
      cinemaRig.add(rod);
    });

    // 4. Top Cheese Plate & Carry Handle
    const handleCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.84, -0.58),
      new THREE.Vector3(0, 1.06, -0.45),
      new THREE.Vector3(0, 1.08, 0.35),
      new THREE.Vector3(0, 0.84, 0.48),
    ]);
    const handleMesh = new THREE.Mesh(
      new THREE.TubeGeometry(handleCurve, 24, 0.045, 12, false),
      brushedMetalMat
    );
    handleMesh.castShadow = true;
    cinemaRig.add(handleMesh);

    // 5. Articulated Side Director Monitor
    const monitorGroup = new THREE.Group();
    monitorGroup.position.set(-0.88, 0.28, -0.25);
    monitorGroup.rotation.y = -Math.PI * 0.18;

    const monitorHousing = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.56, 0.88),
      matteBodyMat
    );
    const monitorScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.8, 0.48),
      monitorScreenMat
    );
    monitorScreen.rotation.y = -Math.PI / 2;
    monitorScreen.position.x = -0.043;
    monitorGroup.add(monitorHousing, monitorScreen);
    cinemaRig.add(monitorGroup);

    // 6. Anamorphic Cinema Lens Assembly + Matte Box
    const lensGroup = new THREE.Group();
    lensGroup.position.set(0, 0.25, 0.72);
    cinemaRig.add(lensGroup);

    const lensMount = new THREE.Mesh(
      new THREE.CylinderGeometry(0.46, 0.48, 0.16, 36),
      brushedMetalMat
    );
    lensMount.rotation.x = Math.PI / 2;
    lensMount.position.z = 0.08;
    lensGroup.add(lensMount);

    const lensBarrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.44, 0.76, 40, 1, true),
      lensBarrelMat
    );
    lensBarrel.rotation.x = Math.PI / 2;
    lensBarrel.position.z = 0.52;
    lensBarrel.castShadow = true;
    lensGroup.add(lensBarrel);

    // Anodized Orange Focus Gear Ring
    const focusRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.435, 0.032, 12, 48),
      orangeAccentMat
    );
    focusRing.position.z = 0.54;
    lensGroup.add(focusRing);

    const frontRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.43, 0.024, 12, 48),
      brushedMetalMat
    );
    frontRing.position.z = 0.88;
    lensGroup.add(frontRing);

    // Optical Curved Front Glass
    const glassElement = new THREE.Mesh(
      new THREE.SphereGeometry(0.39, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.42),
      opticalGlassMat
    );
    glassElement.rotation.x = Math.PI / 2;
    glassElement.scale.set(1, 0.35, 1);
    glassElement.position.z = 0.78;
    lensGroup.add(glassElement);

    // Inner aperture ring glow
    const apertureRing = new THREE.Mesh(
      new THREE.RingGeometry(0.18, 0.26, 8),
      new THREE.MeshBasicMaterial({ color: 0xff6a00, side: THREE.DoubleSide })
    );
    apertureRing.position.z = 0.56;
    lensGroup.add(apertureRing);

    // Matte Box Hood
    const hoodShape = new THREE.Shape();
    hoodShape.moveTo(-0.56, -0.36);
    hoodShape.lineTo(0.56, -0.36);
    hoodShape.lineTo(0.56, 0.36);
    hoodShape.lineTo(-0.56, 0.36);
    hoodShape.closePath();
    const hoodHole = new THREE.Path();
    hoodHole.moveTo(-0.48, -0.28);
    hoodHole.lineTo(0.48, -0.28);
    hoodHole.lineTo(0.48, 0.28);
    hoodHole.lineTo(-0.48, 0.28);
    hoodHole.closePath();
    hoodShape.holes.push(hoodHole);

    const matteBox = new THREE.Mesh(
      new THREE.ExtrudeGeometry(hoodShape, {
        depth: 0.26,
        bevelEnabled: true,
        bevelThickness: 0.015,
        bevelSize: 0.015,
        bevelSegments: 2,
      }),
      matteBodyMat
    );
    matteBox.position.z = 0.88;
    matteBox.castShadow = true;
    lensGroup.add(matteBox);

    // 7. Dual Spinning 35mm Film Reels (Top Magazine)
    const reelFront = buildCinemaReel(brushedMetalMat, darkFilmMat, orangeAccentMat);
    reelFront.rotation.y = Math.PI / 2;
    reelFront.position.set(0.28, 1.56, 0.36);
    cinemaRig.add(reelFront);

    const reelBack = buildCinemaReel(brushedMetalMat, darkFilmMat, orangeAccentMat);
    reelBack.rotation.y = Math.PI / 2;
    reelBack.position.set(0.28, 1.56, -0.96);
    cinemaRig.add(reelBack);

    // 8. Animated 35mm Film Strip Ribbon running between the reels & gate
    const filmPath = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.28, 2.12, -0.96),
      new THREE.Vector3(0.28, 2.24, -0.3),
      new THREE.Vector3(0.28, 2.12, 0.36),
      new THREE.Vector3(0.28, 1.02, 0.45),
      new THREE.Vector3(0.28, 0.88, -0.3),
      new THREE.Vector3(0.28, 1.02, -1.02),
    ]);
    const filmStripGeo = new THREE.TubeGeometry(filmPath, 80, 0.045, 4, true);
    const filmStripMesh = new THREE.Mesh(filmStripGeo, filmStripMat);
    cinemaRig.add(filmStripMesh);

    // 9. Floating Cinema Dust Motes (Instanced / Points)
    const particleCount = 72;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 7.5;
      particlePositions[i * 3 + 1] = Math.random() * 4.0 - 0.8;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 7.5;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xff9e54,
      size: 0.032,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    });
    const dustPoints = new THREE.Points(particleGeo, particleMat);
    scene.add(dustPoints);

    // Pre-compile GPU shaders on hardware devices
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Resize observer for crisp responsiveness
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // WebGL context loss guard
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    // Animation loop with Software WebGL pacing
    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || !gl.fenceSync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();
      const speed = prefersReducedMotion ? 0 : speedRef.current;

      // Spin 35mm film reels & scroll film strip frames
      reelFront.rotation.z -= delta * 1.45 * speed;
      reelBack.rotation.z -= delta * 1.45 * speed;
      filmStripTex.offset.x -= delta * 0.45 * speed;

      // Subtle floating camera rig breathing motion
      if (!prefersReducedMotion) {
        cinemaRig.position.y = Math.sin(elapsed * 0.9) * 0.04;
        cinemaRig.rotation.y = Math.sin(elapsed * 0.35) * 0.16;
        dustPoints.rotation.y = elapsed * 0.03;
      }

      // Smooth damped camera preset transitions
      if (transitionActiveRef.current) {
        const targetPreset = CAMERA_PRESETS[presetRef.current];
        _targetPos.set(...targetPreset.pos);
        _targetLook.set(...targetPreset.target);

        const lambda = 5.5;
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetPos.x, lambda, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetPos.y, lambda, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetPos.z, lambda, delta);

        controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetLook.x, lambda, delta);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetLook.y, lambda, delta);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetLook.z, lambda, delta);

        if (camera.position.distanceTo(_targetPos) < 0.03) {
          transitionActiveRef.current = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', handleControlStart);
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);

      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh || (obj as THREE.Points).isPoints) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry?.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material?.dispose();
          }
        }
      });

      filmStripTex.dispose();
      lensMarkingsTex.dispose();
      monitorTex.dispose();
      shadowTex.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative h-full min-h-[380px] w-full overflow-hidden rounded-2xl border border-[#262626] bg-gradient-to-b from-[#111111] via-[#0B0B0B] to-[#080808] sm:min-h-[450px]">
      {/* Viewfinder corner crop marks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 left-3 z-10 h-3 w-3 border-t border-l border-[#FF6A00]/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-3 z-10 h-3 w-3 border-t border-r border-[#FF6A00]/60"
      />

      {/* Subtle top-left studio label */}
      <div className="pointer-events-none absolute top-4 left-5 z-10 flex items-center gap-2 text-xs text-neutral-400">
        <Camera className="h-3.5 w-3.5 text-[#FF6A00]" />
        <span>3D Cinema Rig</span>
        <span aria-hidden="true">·</span>
        <span>Drag to Orbit</span>
      </div>

      {/* Isolated WebGL canvas mount */}
      {!webglUnavailable ? (
        <div
          ref={mountRef}
          className="h-full min-h-[380px] w-full cursor-grab active:cursor-grabbing sm:min-h-[450px]"
          aria-label="Interactive 3D cinema camera and spinning film reels"
        />
      ) : (
        <div className="relative flex h-full min-h-[380px] w-full items-center justify-center sm:min-h-[450px]">
          <img
            src={SITE_CONFIG.showreel.thumbnailUrl}
            alt={SITE_CONFIG.showreel.title}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent" />
        </div>
      )}

      {/* Collapsible compact bottom control dock (solid rgba surface, no backdrop-filter over WebGL) */}
      <div className="absolute bottom-3.5 left-1/2 z-20 flex w-[calc(100%-24px)] max-w-[540px] -translate-x-1/2 flex-col items-center">
        <button
          type="button"
          onClick={() => setDockOpen((v) => !v)}
          className="mb-1.5 inline-flex items-center gap-1 rounded-t-lg border border-b-0 border-[#262626] bg-[#101010]/95 px-3 py-1 text-[11px] font-medium text-neutral-400 transition-colors hover:text-[#F5F5F5] cursor-pointer"
        >
          {dockOpen ? (
            <>
              <span>Hide Controls</span>
              <ChevronDown className="h-3 w-3" />
            </>
          ) : (
            <>
              <span>Show Controls</span>
              <ChevronUp className="h-3 w-3" />
            </>
          )}
        </button>

        {dockOpen && (
          <div className="flex w-full flex-wrap items-center justify-between gap-2 rounded-xl border border-[#262626] bg-[#0E0E0E]/95 px-3 py-2 shadow-2xl">
            {/* Camera View Presets */}
            <div className="flex items-center gap-1">
              {(Object.keys(CAMERA_PRESETS) as CameraPreset[]).map((key) => {
                const active = preset === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => selectPreset(key)}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#FF6A00] text-[#080808]'
                        : 'text-neutral-400 hover:bg-[#1A1A1A] hover:text-[#F5F5F5]'
                    }`}
                  >
                    {CAMERA_PRESETS[key].label}
                  </button>
                );
              })}
            </div>

            {/* Reel Speed & Watch Showreel Action */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={toggleSpeed}
                aria-label={`Reel spin speed ${speedMultiplier}x`}
                className="inline-flex items-center gap-1 rounded-lg border border-[#262626] bg-[#171717] px-2.5 py-1.5 font-mono text-xs text-neutral-300 transition-colors hover:border-[#FF6A00] hover:text-[#FF6A00] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCw className="h-3 w-3 text-[#FF6A00]" />
                <span>{speedMultiplier}x</span>
              </button>

              <button
                type="button"
                onClick={onPlayShowreel}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#F5F5F5] px-3 py-1.5 text-xs font-semibold text-[#080808] transition-colors hover:bg-[#FF6A00] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="h-3 w-3 fill-current" />
                <span>Showreel</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Camera HUD REC tally & frame rate */}
      <div className="pointer-events-none absolute top-4 right-5 z-10 flex items-center gap-2.5 font-mono text-[11px] tabular-nums text-neutral-300">
        <span className="inline-flex items-center gap-1.5 text-[#FF6A00]">
          <span className="inline-block h-2 w-2 rounded-full bg-[#FF6A00] opacity-90" />
          <span>REC</span>
        </span>
        <span aria-hidden="true" className="text-neutral-600">
          |
        </span>
        <span className="hidden items-center gap-1.5 text-neutral-400 sm:inline-flex">
          <Film className="h-3.5 w-3.5 text-[#FF6A00]" />
          <span>35MM · {speedMultiplier === 2 ? '48FPS' : '24FPS'}</span>
        </span>
      </div>
    </div>
  );
}
