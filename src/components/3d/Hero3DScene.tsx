import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Hero3DSceneProps {
  className?: string;
}

export const Hero3DScene: React.FC<Hero3DSceneProps> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || window.innerWidth < 768) return;

    const GOOGLE_BLUE = 0x4285f4;
    const GOOGLE_RED = 0xea4335;
    const GOOGLE_YELLOW = 0xfbbc05;
    const GOOGLE_GREEN = 0x34a853;

    const geometriesToDispose: THREE.BufferGeometry[] = [];
    const materialsToDispose: THREE.Material[] = [];

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x121417, 0.032);

    let cachedWidth = container.clientWidth || window.innerWidth;
    let cachedHeight = container.clientHeight || 700;

    const camera = new THREE.PerspectiveCamera(45, cachedWidth / cachedHeight, 0.1, 100);
    camera.position.set(0, 0, 9);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(cachedWidth, cachedHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;

    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const updateGroupPosition = (w: number) => {
      if (w >= 1024) {
        rootGroup.position.set(2.4, 0.1, 0);
        rootGroup.scale.set(1, 1, 1);
      } else {
        rootGroup.position.set(0, -0.2, 0);
        rootGroup.scale.set(0.9, 0.9, 0.9);
      }
    };
    updateGroupPosition(cachedWidth);

    // 1. Central Core Sphere
    const coreGeometry = new THREE.IcosahedronGeometry(1.65, 2);
    const coreMaterial = new THREE.MeshStandardMaterial({
      color: 0x16191f,
      roughness: 0.3,
      metalness: 0.85,
      wireframe: false,
    });
    geometriesToDispose.push(coreGeometry);
    materialsToDispose.push(coreMaterial);
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
    rootGroup.add(coreMesh);

    // 2. Wireframe Lattice Overlay
    const wireGeometry = new THREE.IcosahedronGeometry(1.68, 2);
    const wireMaterial = new THREE.MeshBasicMaterial({
      color: GOOGLE_BLUE,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });
    geometriesToDispose.push(wireGeometry);
    materialsToDispose.push(wireMaterial);
    const wireMesh = new THREE.Mesh(wireGeometry, wireMaterial);
    rootGroup.add(wireMesh);

    // 3. Inner Pulsing Search Energy Core
    const innerGeometry = new THREE.SphereGeometry(1.05, 24, 24);
    const innerMaterial = new THREE.MeshBasicMaterial({
      color: GOOGLE_YELLOW,
      transparent: true,
      opacity: 0.28,
      wireframe: true,
    });
    geometriesToDispose.push(innerGeometry);
    materialsToDispose.push(innerMaterial);
    const innerCore = new THREE.Mesh(innerGeometry, innerMaterial);
    rootGroup.add(innerCore);

    // 4. Orbit Rings
    const createOrbitRing = (
      radius: number,
      tube: number,
      rotX: number,
      rotY: number,
      color: number,
      opacity: number
    ) => {
      const ringGeom = new THREE.TorusGeometry(radius, tube, 16, 100);
      const ringMat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity,
        wireframe: true,
      });
      geometriesToDispose.push(ringGeom);
      materialsToDispose.push(ringMat);
      const ringMesh = new THREE.Mesh(ringGeom, ringMat);
      ringMesh.rotation.x = rotX;
      ringMesh.rotation.y = rotY;
      return ringMesh;
    };

    const orbitBlue = createOrbitRing(2.7, 0.013, Math.PI / 3, Math.PI / 6, GOOGLE_BLUE, 0.7);
    const orbitRed = createOrbitRing(3.2, 0.011, -Math.PI / 4, Math.PI / 4, GOOGLE_RED, 0.55);
    const orbitYellow = createOrbitRing(3.7, 0.010, Math.PI / 2.2, -Math.PI / 5, GOOGLE_YELLOW, 0.5);
    const orbitGreen = createOrbitRing(4.3, 0.009, -Math.PI / 3.2, Math.PI / 5.5, GOOGLE_GREEN, 0.5);

    rootGroup.add(orbitBlue, orbitRed, orbitYellow, orbitGreen);

    // 5. Stylized 3D Search Scanner
    const searchScannerGroup = new THREE.Group();

    const lensFrameGeom = new THREE.TorusGeometry(0.72, 0.045, 16, 56);
    const lensFrameMat = new THREE.MeshStandardMaterial({
      color: GOOGLE_BLUE,
      emissive: GOOGLE_BLUE,
      emissiveIntensity: 0.6,
      metalness: 0.9,
      roughness: 0.15,
    });
    geometriesToDispose.push(lensFrameGeom);
    materialsToDispose.push(lensFrameMat);
    searchScannerGroup.add(new THREE.Mesh(lensFrameGeom, lensFrameMat));

    const lensGlassGeom = new THREE.CircleGeometry(0.7, 32);
    const lensGlassMat = new THREE.MeshBasicMaterial({
      color: 0x8ab4f8,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    geometriesToDispose.push(lensGlassGeom);
    materialsToDispose.push(lensGlassMat);
    searchScannerGroup.add(new THREE.Mesh(lensGlassGeom, lensGlassMat));

    const reticleGeom = new THREE.RingGeometry(0.35, 0.37, 32);
    const reticleMat = new THREE.MeshBasicMaterial({
      color: GOOGLE_YELLOW,
      transparent: true,
      opacity: 0.6,
      side: THREE.DoubleSide,
    });
    geometriesToDispose.push(reticleGeom);
    materialsToDispose.push(reticleMat);
    searchScannerGroup.add(new THREE.Mesh(reticleGeom, reticleMat));

    const handleGeom = new THREE.CylinderGeometry(0.045, 0.055, 0.7, 16);
    const handleMat = new THREE.MeshStandardMaterial({
      color: 0x2d3139,
      metalness: 0.8,
      roughness: 0.3,
    });
    geometriesToDispose.push(handleGeom);
    materialsToDispose.push(handleMat);
    const handle = new THREE.Mesh(handleGeom, handleMat);
    handle.position.set(0.68, -0.68, 0);
    handle.rotation.z = Math.PI / 4;
    searchScannerGroup.add(handle);

    const radarSweepGeom = new THREE.ConeGeometry(0.68, 0.02, 24, 1, true, 0, Math.PI / 2.5);
    const radarSweepMat = new THREE.MeshBasicMaterial({
      color: GOOGLE_BLUE,
      transparent: true,
      opacity: 0.45,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    geometriesToDispose.push(radarSweepGeom);
    materialsToDispose.push(radarSweepMat);
    const radarSweep = new THREE.Mesh(radarSweepGeom, radarSweepMat);
    radarSweep.rotation.x = Math.PI / 2;
    searchScannerGroup.add(radarSweep);

    rootGroup.add(searchScannerGroup);

    // 6. 4 Official Google Satellites
    const satelliteNodes: { mesh: THREE.Mesh; orbitRadius: number; speed: number; angle: number; yOffset: number }[] = [];

    const createSatellite = (size: number, color: number, orbitRadius: number, speed: number, yOffset: number) => {
      const geom = new THREE.SphereGeometry(size, 18, 18);
      const mat = new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.95,
        roughness: 0.15,
        metalness: 0.7,
      });
      geometriesToDispose.push(geom);
      materialsToDispose.push(mat);
      const mesh = new THREE.Mesh(geom, mat);

      const auraGeom = new THREE.SphereGeometry(size * 1.5, 14, 14);
      const auraMat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.25,
        wireframe: true,
      });
      geometriesToDispose.push(auraGeom);
      materialsToDispose.push(auraMat);
      mesh.add(new THREE.Mesh(auraGeom, auraMat));

      rootGroup.add(mesh);
      return { mesh, orbitRadius, speed, angle: Math.random() * Math.PI * 2, yOffset };
    };

    satelliteNodes.push(createSatellite(0.2, GOOGLE_BLUE, 2.7, 0.7, 0.35));
    satelliteNodes.push(createSatellite(0.18, GOOGLE_RED, 3.2, -0.55, -0.25));
    satelliteNodes.push(createSatellite(0.16, GOOGLE_YELLOW, 3.7, 0.45, 0.4));
    satelliteNodes.push(createSatellite(0.17, GOOGLE_GREEN, 4.3, -0.38, -0.45));

    // 7. Particle Cloud
    const particleCount = 380;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const cBlue = new THREE.Color(GOOGLE_BLUE);
    const cRed = new THREE.Color(GOOGLE_RED);
    const cYellow = new THREE.Color(GOOGLE_YELLOW);
    const cGreen = new THREE.Color(GOOGLE_GREEN);
    const cNeutral = new THREE.Color(0x707d93);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 22.0;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12.0;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8.5;

      const rand = Math.random();
      let chosenColor = cNeutral;
      if (rand < 0.3) chosenColor = cBlue;
      else if (rand < 0.52) chosenColor = cRed;
      else if (rand < 0.74) chosenColor = cYellow;
      else if (rand < 0.92) chosenColor = cGreen;

      colors[i * 3] = chosenColor.r;
      colors[i * 3 + 1] = chosenColor.g;
      colors[i * 3 + 2] = chosenColor.b;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const particleMaterial = new THREE.PointsMaterial({
      size: 0.065,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });
    geometriesToDispose.push(particleGeometry);
    materialsToDispose.push(particleMaterial);
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // 8. Network Lines
    const lineCount = 18;
    const linePositions = new Float32Array(lineCount * 2 * 3);
    const lineColors = new Float32Array(lineCount * 2 * 3);
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    lineGeometry.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));
    const lineMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
    });
    geometriesToDispose.push(lineGeometry);
    materialsToDispose.push(lineMaterial);
    const searchIndexLines = new THREE.LineSegments(lineGeometry, lineMaterial);
    rootGroup.add(searchIndexLines);

    // 9. Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    const lightBlue = new THREE.PointLight(GOOGLE_BLUE, 3.2, 18);
    lightBlue.position.set(5, 4, 5);
    const lightRed = new THREE.PointLight(GOOGLE_RED, 2.6, 16);
    lightRed.position.set(-5, 3, 4);
    const lightYellow = new THREE.PointLight(GOOGLE_YELLOW, 2.2, 14);
    lightYellow.position.set(4, -3, 4);
    const lightGreen = new THREE.PointLight(GOOGLE_GREEN, 2.2, 14);
    lightGreen.position.set(-4, -3, 3);
    scene.add(ambientLight, lightBlue, lightRed, lightYellow, lightGreen);

    // Zero-reflow mouse parallax using cached ResizeObserver dimensions
    let targetRotationX = 0;
    let targetRotationY = 0;

    const handlePointerMove = (e: MouseEvent) => {
      if (cachedWidth === 0 || cachedHeight === 0) return;
      const x = e.clientX / cachedWidth - 0.5;
      const y = e.clientY / cachedHeight - 0.5;
      targetRotationY = x * 0.75;
      targetRotationX = y * 0.6;
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });

    // ResizeObserver instead of forced reflow on window.resize
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width: newWidth, height: newHeight } = entry.contentRect;
        if (newWidth > 0 && newHeight > 0) {
          cachedWidth = newWidth;
          cachedHeight = newHeight;
          camera.aspect = newWidth / newHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(newWidth, newHeight);
          updateGroupPosition(newWidth);
        }
      }
    });
    resizeObserver.observe(container);

    // IntersectionObserver & Page Visibility to pause rAF outside viewport or hidden tab
    let animationFrameId: number | null = null;
    let isInViewport = true;
    let isPageVisible = !document.hidden;
    const clock = new THREE.Clock();
    let scannerAngle = 0;

    const startLoop = () => {
      if (animationFrameId !== null || !isInViewport || !isPageVisible) return;
      clock.getDelta(); // reset delta spike on resume
      animationFrameId = requestAnimationFrame(animate);
    };

    const stopLoop = () => {
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };

    const animate = () => {
      if (!isInViewport || !isPageVisible) {
        animationFrameId = null;
        return;
      }
      animationFrameId = requestAnimationFrame(animate);

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsedTime = clock.getElapsedTime();

      rootGroup.rotation.y += (targetRotationY - rootGroup.rotation.y) * 0.06;
      rootGroup.rotation.x += (targetRotationX - rootGroup.rotation.x) * 0.06;

      coreMesh.rotation.y += 0.22 * delta;
      coreMesh.rotation.x += 0.1 * delta;
      wireMesh.rotation.y -= 0.32 * delta;
      wireMesh.rotation.z += 0.16 * delta;

      innerCore.rotation.y += 0.4 * delta;
      const pulse = 1 + Math.sin(elapsedTime * 2.6) * 0.08;
      innerCore.scale.set(pulse, pulse, pulse);

      orbitBlue.rotation.z += 0.22 * delta;
      orbitRed.rotation.z -= 0.18 * delta;
      orbitYellow.rotation.z += 0.15 * delta;
      orbitGreen.rotation.z -= 0.12 * delta;

      particles.rotation.y += 0.035 * delta;

      scannerAngle += 0.38 * delta;
      const scannerOrbitRadius = 3.3;
      searchScannerGroup.position.x = Math.cos(scannerAngle) * scannerOrbitRadius;
      searchScannerGroup.position.y = Math.sin(scannerAngle * 1.6) * 1.1 + 0.3;
      searchScannerGroup.position.z = Math.sin(scannerAngle) * scannerOrbitRadius * 0.75 + 0.5;

      searchScannerGroup.rotation.y = -scannerAngle + Math.PI / 2;
      searchScannerGroup.rotation.x = Math.sin(scannerAngle * 2) * 0.2;
      searchScannerGroup.rotation.z = Math.cos(scannerAngle) * 0.2;
      radarSweep.rotation.z += 2.4 * delta;

      satelliteNodes.forEach((node) => {
        node.angle += node.speed * delta;
        node.mesh.position.x = Math.cos(node.angle) * node.orbitRadius;
        node.mesh.position.z = Math.sin(node.angle) * node.orbitRadius;
        node.mesh.position.y = Math.sin(node.angle * 2.2) * 0.45 + node.yOffset;
      });

      const posArray = lineGeometry.attributes.position.array as Float32Array;
      const colArray = lineGeometry.attributes.color.array as Float32Array;

      for (let j = 0; j < satelliteNodes.length && j < 4; j++) {
        const sNode = satelliteNodes[j];
        const idx = j * 6;
        posArray[idx] = searchScannerGroup.position.x;
        posArray[idx + 1] = searchScannerGroup.position.y;
        posArray[idx + 2] = searchScannerGroup.position.z;
        posArray[idx + 3] = sNode.mesh.position.x;
        posArray[idx + 4] = sNode.mesh.position.y;
        posArray[idx + 5] = sNode.mesh.position.z;

        const satColor = j === 0 ? cBlue : j === 1 ? cRed : j === 2 ? cYellow : cGreen;
        colArray[idx] = cBlue.r;
        colArray[idx + 1] = cBlue.g;
        colArray[idx + 2] = cBlue.b;
        colArray[idx + 3] = satColor.r;
        colArray[idx + 4] = satColor.g;
        colArray[idx + 5] = satColor.b;
      }
      lineGeometry.attributes.position.needsUpdate = true;
      lineGeometry.attributes.color.needsUpdate = true;

      renderer.render(scene, camera);
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isInViewport = entry.isIntersecting;
          if (isInViewport && isPageVisible) startLoop();
          else stopLoop();
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const handleVisibilityChange = () => {
      isPageVisible = !document.hidden;
      if (isPageVisible && isInViewport) startLoop();
      else stopLoop();
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    startLoop();

    return () => {
      stopLoop();
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('mousemove', handlePointerMove);

      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      geometriesToDispose.forEach((geom) => geom.dispose());
      materialsToDispose.forEach((mat) => mat.dispose());
      scene.clear();
      renderer.dispose();
      rendererRef.current = null;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full min-h-[420px] lg:min-h-[520px] pointer-events-none ${className}`}
      aria-hidden="true"
    />
  );
};
