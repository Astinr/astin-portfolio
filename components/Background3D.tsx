"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { Canvas, useFrame } from "@react-three/fiber";

import {
  Float,
  Stars,
  MeshDistortMaterial,
} from "@react-three/drei";

import { useReducedMotion } from "framer-motion";

import * as THREE from "three";

/* ========================================
   AI CORE SPHERE
======================================== */

function AICore() {
  const groupRef = useRef<THREE.Group>(null);
  const sphereRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.15;

      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        state.pointer.y * 0.3,
        0.04
      );
    }

    if (sphereRef.current) {
      sphereRef.current.rotation.y -= delta * 0.1;
      sphereRef.current.rotation.z += delta * 0.05;
    }
  });

  return (
    <Float
      speed={1.8}
      rotationIntensity={0.3}
      floatIntensity={0.6}
    >
      <group ref={groupRef}>

        {/* Inner Glowing Sphere */}

        <mesh ref={sphereRef}>
          <icosahedronGeometry args={[1.15, 4]} />

          <MeshDistortMaterial
            color="#7c3aed"
            emissive="#4c1d95"
            emissiveIntensity={0.8}
            roughness={0.25}
            metalness={0.65}
            distort={0.25}
            speed={1.5}
            transparent
            opacity={0.85}
          />
        </mesh>

        {/* Outer Wireframe Sphere */}

        <mesh>
          <icosahedronGeometry args={[1.45, 2]} />

          <meshBasicMaterial
            color="#a78bfa"
            wireframe
            transparent
            opacity={0.25}
          />
        </mesh>

        {/* Cyan Wireframe Layer */}

        <mesh rotation={[0.5, 0.3, 0.8]}>
          <icosahedronGeometry args={[1.65, 1]} />

          <meshBasicMaterial
            color="#22d3ee"
            wireframe
            transparent
            opacity={0.18}
          />
        </mesh>

      </group>
    </Float>
  );
}

/* ========================================
   ANIMATED ORBITAL RINGS
======================================== */

function OrbitalRings() {
  const ringOne = useRef<THREE.Mesh>(null);
  const ringTwo = useRef<THREE.Mesh>(null);
  const ringThree = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (ringOne.current) {
      ringOne.current.rotation.z += delta * 0.2;
      ringOne.current.rotation.x += delta * 0.08;
    }

    if (ringTwo.current) {
      ringTwo.current.rotation.y -= delta * 0.15;
      ringTwo.current.rotation.z += delta * 0.06;
    }

    if (ringThree.current) {
      ringThree.current.rotation.x -= delta * 0.1;
    }
  });

  return (
    <group>

      {/* Purple Ring */}

      <mesh
        ref={ringOne}
        rotation={[Math.PI / 3, 0, 0]}
      >
        <torusGeometry args={[1.95, 0.012, 8, 128]} />

        <meshBasicMaterial
          color="#a855f7"
          transparent
          opacity={0.7}
        />
      </mesh>

      {/* Cyan Ring */}

      <mesh
        ref={ringTwo}
        rotation={[0, Math.PI / 3, 0]}
      >
        <torusGeometry args={[2.15, 0.01, 8, 128]} />

        <meshBasicMaterial
          color="#22d3ee"
          transparent
          opacity={0.6}
        />
      </mesh>

      {/* Blue Ring */}

      <mesh
        ref={ringThree}
        rotation={[Math.PI / 2, Math.PI / 4, 0]}
      >
        <torusGeometry args={[2.35, 0.008, 8, 128]} />

        <meshBasicMaterial
          color="#60a5fa"
          transparent
          opacity={0.4}
        />
      </mesh>

    </group>
  );
}

/* ========================================
   FLOATING PARTICLES
======================================== */

function Particles({ count = 300 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const array = new Float32Array(count * 3);

    // Seeded random values keep the particle layout consistent.

    let seed = 42;

    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < count; i++) {
      const radius = 2.5 + random() * 2.5;
      const theta = random() * Math.PI * 2;
      const phi = Math.acos(2 * random() - 1);

      array[i * 3] =
        radius * Math.sin(phi) * Math.cos(theta);

      array[i * 3 + 1] =
        radius * Math.sin(phi) * Math.sin(theta);

      array[i * 3 + 2] =
        radius * Math.cos(phi);
    }

    return array;
  }, [count]);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.04;
      pointsRef.current.rotation.x += delta * 0.015;
    }
  });

  return (
    <points ref={pointsRef}>

      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>

      <pointsMaterial
        color="#a78bfa"
        size={0.035}
        sizeAttenuation
        transparent
        opacity={0.65}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />

    </points>
  );
}

/* ========================================
   FLOATING TECHNOLOGY OBJECTS
======================================== */

function FloatingObjects() {
  return (
    <group>

      <Float
        speed={2}
        rotationIntensity={1.5}
        floatIntensity={1}
      >
        <mesh position={[-2.3, 1.6, 0]}>
          <octahedronGeometry args={[0.18, 0]} />

          <meshBasicMaterial
            color="#22d3ee"
            wireframe
          />
        </mesh>
      </Float>

      <Float
        speed={1.5}
        rotationIntensity={1}
        floatIntensity={1.2}
      >
        <mesh position={[2.4, -1.3, 0.5]}>
          <boxGeometry args={[0.3, 0.3, 0.3]} />

          <meshBasicMaterial
            color="#a855f7"
            wireframe
          />
        </mesh>
      </Float>

      <Float
        speed={2.5}
        rotationIntensity={1.5}
        floatIntensity={0.8}
      >
        <mesh position={[1.9, 2, -0.5]}>
          <tetrahedronGeometry args={[0.22, 0]} />

          <meshBasicMaterial
            color="#60a5fa"
            wireframe
          />
        </mesh>
      </Float>

      <Float
        speed={1.8}
        rotationIntensity={1.2}
        floatIntensity={1}
      >
        <mesh position={[-1.8, -2, 0.5]}>
          <icosahedronGeometry args={[0.2, 0]} />

          <meshBasicMaterial
            color="#c084fc"
            wireframe
          />
        </mesh>
      </Float>

    </group>
  );
}

/* ========================================
   COMPLETE 3D SCENE
======================================== */

function Scene({ mobile }: { mobile: boolean }) {
  return (
    <>
      <ambientLight intensity={1.1} />

      <directionalLight
        position={[4, 4, 5]}
        intensity={2}
        color="#a78bfa"
      />

      <pointLight
        position={[-4, -2, 3]}
        intensity={8}
        color="#22d3ee"
      />

      <pointLight
        position={[3, 2, -3]}
        intensity={6}
        color="#a855f7"
      />

      <AICore />

      <OrbitalRings />

      <Particles count={mobile ? 120 : 300} />

      <FloatingObjects />

      <Stars
        radius={50}
        depth={30}
        count={mobile ? 200 : 700}
        factor={2}
        saturation={0}
        fade
        speed={0.4}
      />
    </>
  );
}

/* ========================================
   MAIN COMPONENT
======================================== */

export default function Background3D() {
  const [mounted, setMounted] = useState(false);
  const [mobile, setMobile] = useState(false);

  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(max-width: 768px)"
    );

    const updateScreen = () => {
      setMobile(mediaQuery.matches);
    };

    updateScreen();
    setMounted(true);

    mediaQuery.addEventListener("change", updateScreen);

    return () => {
      mediaQuery.removeEventListener(
        "change",
        updateScreen
      );
    };
  }, []);

  if (!mounted || reducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="w-full h-full flex items-center justify-center"
      >
        <div
          className="w-64 h-64 rounded-full
          border border-purple-500/30
          bg-linear-to-br from-purple-500/20
          to-cyan-500/10
          shadow-[0_0_100px_#7c3aed33]"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="w-full h-full relative"
    >
      <Canvas
        camera={{
          position: [0, 0, mobile ? 9 : 8],
          fov: 45,
        }}
        dpr={mobile ? 1 : [1, 1.5]}
        gl={{
          alpha: true,
          antialias: !mobile,
          powerPreference: "high-performance",
        }}
        fallback={
          <div className="w-full h-full bg-purple-500/5 rounded-full" />
        }
      >
        <Scene mobile={mobile} />
      </Canvas>
    </div>
  );
}