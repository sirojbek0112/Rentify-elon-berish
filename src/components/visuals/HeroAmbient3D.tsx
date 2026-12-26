import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export default function HeroAmbient3D({ className = '' }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = (() => {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b1220, 0.08);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    camera.position.set(0, 0.4, 7.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // Procedural RoomEnvironment for crisp brushed-gold and cobalt reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    const hemi = new THREE.HemisphereLight(0x88a8ff, 0x0b1220, 1.1);
    scene.add(hemi);
    const keyLight = new THREE.DirectionalLight(0xffe1b0, 2.2);
    keyLight.position.set(5, 6, 4);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x477bff, 1.8);
    rimLight.position.set(-5, -2, -3);
    scene.add(rimLight);

    // Composite architectural orbital sculpture representing Rentify's 12 verticals
    const root = new THREE.Group();
    scene.add(root);

    const goldMat = new THREE.MeshPhysicalMaterial({
      color: 0xd6b36a,
      metalness: 0.94,
      roughness: 0.22,
      clearcoat: 0.4,
    });
    const cobaltMat = new THREE.MeshPhysicalMaterial({
      color: 0x477bff,
      metalness: 0.72,
      roughness: 0.34,
      emissive: 0x162b66,
      emissiveIntensity: 0.35,
    });
    const slateMat = new THREE.MeshStandardMaterial({
      color: 0x192438,
      metalness: 0.65,
      roughness: 0.52,
    });

    const outerRingGeo = new THREE.TorusGeometry(2.35, 0.032, 20, 128);
    const outerRing = new THREE.Mesh(outerRingGeo, goldMat);
    outerRing.rotation.x = Math.PI * 0.38;
    root.add(outerRing);

    const midRingGeo = new THREE.TorusGeometry(1.75, 0.04, 18, 96);
    const midRing = new THREE.Mesh(midRingGeo, cobaltMat);
    midRing.rotation.y = Math.PI * 0.28;
    midRing.rotation.x = -Math.PI * 0.18;
    root.add(midRing);

    const coreGeo = new THREE.OctahedronGeometry(0.95, 0);
    const core = new THREE.Mesh(coreGeo, slateMat);
    root.add(core);

    const coreEdgeGeo = new THREE.EdgesGeometry(coreGeo);
    const coreEdgeMat = new THREE.LineBasicMaterial({ color: 0xd6b36a, transparent: true, opacity: 0.85 });
    const coreEdges = new THREE.LineSegments(coreEdgeGeo, coreEdgeMat);
    core.add(coreEdges);

    // 12 vertical nodes arranged via InstancedMesh around outer ring
    const nodeGeo = new THREE.BoxGeometry(0.14, 0.14, 0.14);
    const nodes = new THREE.InstancedMesh(nodeGeo, goldMat, 12);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      dummy.position.set(Math.cos(angle) * 2.35, Math.sin(angle) * 2.35, 0);
      dummy.rotation.set(angle, angle * 0.5, 0);
      const s = 0.85 + (i % 3) * 0.2;
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      nodes.setMatrixAt(i, dummy.matrix);
    }
    nodes.computeBoundingSphere();
    outerRing.add(nodes);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 0.6;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 0.4;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let frameId = 0;
    let last = performance.now();
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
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

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (!prefersReduced) {
        outerRing.rotation.z += dt * 0.16;
        midRing.rotation.x += dt * 0.22;
        midRing.rotation.y += dt * 0.11;
        core.rotation.y -= dt * 0.28;
        core.rotation.x += dt * 0.12;
      }

      root.rotation.y = THREE.MathUtils.damp(root.rotation.y, pointerX, 3.2, dt);
      root.rotation.x = THREE.MathUtils.damp(root.rotation.x, pointerY, 3.2, dt);

      renderer.render(scene, camera);

      if (prefersReduced) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      outerRingGeo.dispose();
      midRingGeo.dispose();
      coreGeo.dispose();
      coreEdgeGeo.dispose();
      nodeGeo.dispose();
      goldMat.dispose();
      cobaltMat.dispose();
      slateMat.dispose();
      coreEdgeMat.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className={`w-full h-full ${className}`} aria-hidden="true" />;
}
