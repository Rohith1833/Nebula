'use client';

import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

export default function CosmicNebula() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#050507');

    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 100;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    // LAYER 1: STAR FIELD
    const starCount = window.innerWidth < 768 ? 4000 : 12000;
    const starGeometry = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    const starSizes = new Float32Array(starCount);

    const cWhite = new THREE.Color('#FFFFFF');
    const cBone = new THREE.Color('#E8E0D0');
    const cAmber = new THREE.Color('#B8860B');

    for (let i = 0; i < starCount; i++) {
      const i3 = i * 3;
      // Spherical distribution
      const r = 50 + Math.random() * 200;
      const theta = 2 * Math.PI * Math.random();
      const phi = Math.acos(2 * Math.random() - 1);
      
      starPositions[i3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i3+1] = r * Math.sin(phi) * Math.sin(theta);
      starPositions[i3+2] = r * Math.cos(phi) - 50;

      // Colors
      const rand = Math.random();
      let color = cWhite;
      if (rand > 0.8) color = cAmber;
      else if (rand > 0.4) color = cBone;

      starColors[i3] = color.r;
      starColors[i3+1] = color.g;
      starColors[i3+2] = color.b;
      
      starSizes[i] = Math.random() * 2.0;
    }

    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
    starGeometry.setAttribute('size', new THREE.BufferAttribute(starSizes, 1));

    const starMaterial = new THREE.PointsMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true,
      size: 0.5,
    });

    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);

    // LAYER 2: NEBULA GAS CLOUDS (Simulated with basic particle sprites for simplicity to avoid heavy GLSL compilation issues, styled perfectly to spec)
    // Actually, prompt asks for ShaderMaterial. We will use a simplified ShaderMaterial that looks like noise/gas.
    
    const vertexShader = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `;

    // Simple pseudo-noise fragment shader representing red/amber gas
    const fragmentShader = `
      varying vec2 vUv;
      uniform float time;
      
      // Simple 2D noise
      float random(vec2 st) { return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123); }
      float noise(vec2 st) {
          vec2 i = floor(st);
          vec2 f = fract(st);
          float a = random(i);
          float b = random(i + vec2(1.0, 0.0));
          float c = random(i + vec2(0.0, 1.0));
          float d = random(i + vec2(1.0, 1.0));
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(a, b, u.x) + (c - a)* u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
      }
      
      void main() {
        vec2 st = vUv * 3.0;
        float n = noise(st + time * 0.05);
        n += 0.5 * noise(st * 2.0 - time * 0.08);
        
        // Circular mask
        float dist = distance(vUv, vec2(0.5));
        float mask = smoothstep(0.5, 0.1, dist);
        
        // Colors mapping: Red-orange #8B2800 (139, 40, 0)
        vec3 color1 = vec3(0.54, 0.15, 0.0);
        // Burgundy #2D0A0A
        vec3 color2 = vec3(0.17, 0.04, 0.04);
        // Gold edges #6B4500
        vec3 color3 = vec3(0.42, 0.27, 0.0);
        
        vec3 finalColor = mix(color2, color1, n);
        finalColor = mix(finalColor, color3, smoothstep(0.6, 1.0, n));
        
        gl_FragColor = vec4(finalColor, n * mask * 0.5);
      }
    `;

    const cloudCount = 5;
    const cloudsGroup = new THREE.Group();
    for(let i=0; i<cloudCount; i++) {
      const geo = new THREE.PlaneGeometry(150, 150);
      const mat = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: { time: { value: i * 100 } },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set((Math.random()-0.5)*40, (Math.random()-0.5)*40, -20 - (i*10));
      mesh.rotation.z = Math.random() * Math.PI * 2;
      cloudsGroup.add(mesh);
    }
    scene.add(cloudsGroup);

    // LAYER 3: BRIGHT NEBULA CORE
    const coreGeo = new THREE.PlaneGeometry(60, 60);
    const coreFrag = `
      varying vec2 vUv;
      void main() {
        float d = distance(vUv, vec2(0.5));
        float alpha = smoothstep(0.5, 0.0, d);
        // #D4A017 -> 212, 160, 23
        vec3 color = vec3(0.83, 0.62, 0.09);
        gl_FragColor = vec4(color, alpha * 0.8);
      }
    `;
    const coreMat = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader: coreFrag,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.position.set(20, 10, -5);
    scene.add(coreMesh);


    // MOUSE PARALLAX
    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // RENDER LOOP
    const clock = new THREE.Clock();
    let animId: number;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      // Parallax
      camera.position.x += (mouseX * 5 - camera.position.x) * 0.05;
      camera.position.y += (mouseY * 5 - camera.position.y) * 0.05;
      camera.lookAt(scene.position);

      // Cloud breathing
      cloudsGroup.children.forEach((c: any) => {
        c.material.uniforms.time.value += 0.005;
        c.rotation.z += 0.0003;
      });

      // Core pulsing
      const s = 0.98 + Math.sin(time * 1.5) * 0.04;
      coreMesh.scale.set(s, s, 1);

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // FADE IN OVER 2 SECONDS
    renderer.domElement.style.opacity = '0';
    renderer.domElement.style.transition = 'opacity 2s ease';
    setTimeout(() => {
      renderer.domElement.style.opacity = '1';
    }, 100);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
      renderer.dispose();
      starGeometry.dispose();
      starMaterial.dispose();
      if (containerRef.current?.contains(renderer.domElement)) {
        containerRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="absolute inset-0 z-0 bg-void" />;
}
