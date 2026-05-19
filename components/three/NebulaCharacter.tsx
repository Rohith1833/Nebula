'use client';

import React, { useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import * as THREE from 'three';
import gsap from 'gsap';

export default function NebulaCharacter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const sceneRef = useRef<{ scene: THREE.Scene, camera: THREE.PerspectiveCamera, renderer: THREE.WebGLRenderer } | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // SCENE SETUP
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#050507');
    
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);
    sceneRef.current = { scene, camera, renderer };

    // PARTICLES SETUP
    const particleCount = window.innerWidth < 768 ? 3000 : 7000;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const targetPositions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const colorPalette = [
      new THREE.Color('#8B1A1A'), // Crimson
      new THREE.Color('#5A5A62'), // Dark silver
      new THREE.Color('#1A1A20'), // Near-black
      new THREE.Color('#E8E0D0'), // Bone white
    ];

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      
      // Start randomly scattered
      positions[i3] = (Math.random() - 0.5) * 16;
      positions[i3 + 1] = (Math.random() - 0.5) * 16;
      positions[i3 + 2] = (Math.random() - 0.5) * 16;

      // Generate a rough humanoid silhouette target
      const y = (Math.random() - 0.5) * 6; // Height from -3 to 3
      let radius = 0.5;
      if (y > 2.0) radius = 0.3; // Head
      else if (y > 1.0) radius = 1.0; // Shoulders
      else if (y > -1.0) radius = 0.7; // Torso
      else radius = 0.6; // Legs

      const angle = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random()) * radius;

      targetPositions[i3] = Math.cos(angle) * r;
      targetPositions[i3 + 1] = y;
      targetPositions[i3 + 2] = Math.sin(angle) * r * 0.5; // Flatter depth

      // Random color
      const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.03,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // CONVERGENCE ANIMATION
    const posAttr = geometry.attributes.position;
    const targets = { value: 0 };
    
    // We animate a value from 0 to 1, and in the render loop we lerp positions
    // Actually, GSAP can directly animate an array or we can just update in render
    gsap.to(targets, {
      value: 1,
      duration: 2.8,
      ease: "power3.out",
      onUpdate: () => {
        const p = posAttr.array as Float32Array;
        for(let i=0; i<particleCount; i++) {
          const i3 = i*3;
          // Lerp from current random to target
          p[i3] += (targetPositions[i3] - p[i3]) * 0.05;
          p[i3+1] += (targetPositions[i3+1] - p[i3+1]) * 0.05;
          p[i3+2] += (targetPositions[i3+2] - p[i3+2]) * 0.05;
        }
        posAttr.needsUpdate = true;
      }
    });

    // RENDER LOOP
    const clock = new THREE.Clock();
    let animationId: number;

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();
      
      // Breathing oscillation
      if (targets.value > 0.8) {
        const p = posAttr.array as Float32Array;
        for(let i=0; i<particleCount; i++) {
          const i3 = i*3;
          p[i3] += Math.sin(time * 2 + i) * 0.0005;
          p[i3+1] += Math.cos(time * 2 + i) * 0.0005;
        }
        posAttr.needsUpdate = true;
      }

      particles.rotation.y = Math.sin(time * 0.2) * 0.2;
      renderer.render(scene, camera);
    };
    animate();

    // RESIZE HANDLER
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      if (containerRef.current?.contains(renderer.domElement)) {
        containerRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handleClick = () => {
    // Explosion + Transition
    if (!sceneRef.current) return;
    
    // Play transition sound here if added
    
    const obj = { v: 0 };
    gsap.to(obj, {
      v: 1,
      duration: 0.6,
      onUpdate: () => {
        if (!sceneRef.current) return;
        const pts = sceneRef.current.scene.children[0] as THREE.Points;
        const p = pts.geometry.attributes.position.array as Float32Array;
        for(let i=0; i<p.length; i+=3) {
          p[i] *= 1.1;
          p[i+1] *= 1.1;
          p[i+2] *= 1.1;
        }
        pts.geometry.attributes.position.needsUpdate = true;
      },
      onComplete: () => {
        router.push('/cosmos');
      }
    });
  };

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 cursor-pointer z-0" 
      onClick={handleClick}
    />
  );
}
