import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Line, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Floating 3D ESP32 Microcontroller Board with PCB substrate, RF shield,
 * GPIO pins, USB connector, status LEDs, and PCB antenna trace.
 */
function ESP32Module({ position = [-1.8, 0.3, 0] }) {
  const groupRef = useRef();

  const pinOffsets = useMemo(() => {
    const arr = [];
    for (let i = -5; i <= 5; i += 1) {
      arr.push(i * 0.14);
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = Math.sin(t * 0.35) * 0.25 + 0.35;
    groupRef.current.rotation.x = Math.cos(t * 0.28) * 0.12 + 0.28;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.45}>
      <group ref={groupRef} position={position} scale={0.95}>
        {/* Main Dark PCB Substrate */}
        <mesh>
          <boxGeometry args={[1.95, 0.08, 1.05]} />
          <meshStandardMaterial
            color="#071a33"
            metalness={0.45}
            roughness={0.4}
            emissive="#04152b"
            emissiveIntensity={0.6}
          />
        </mesh>

        {/* PCB Glowing Cyan Rim */}
        <mesh position={[0, 0.045, 0]}>
          <boxGeometry args={[1.96, 0.01, 1.06]} />
          <meshBasicMaterial color="#00E5FF" transparent opacity={0.18} wireframe />
        </mesh>

        {/* Metallic ESP-WROOM-32 RF Shield */}
        <mesh position={[0.25, 0.11, 0]}>
          <boxGeometry args={[0.78, 0.14, 0.72]} />
          <meshStandardMaterial
            color="#94A3B8"
            metalness={0.85}
            roughness={0.22}
          />
        </mesh>

        {/* PCB Antenna Meander Area */}
        <mesh position={[0.8, 0.05, 0]}>
          <boxGeometry args={[0.28, 0.02, 0.72]} />
          <meshStandardMaterial
            color="#0f294a"
            emissive="#00E5FF"
            emissiveIntensity={0.4}
          />
        </mesh>

        {/* USB Micro / Type-C Port */}
        <mesh position={[-0.94, 0.09, 0]}>
          <boxGeometry args={[0.2, 0.1, 0.32]} />
          <meshStandardMaterial color="#CBD5E1" metalness={0.9} roughness={0.2} />
        </mesh>

        {/* Voltage Regulator & Supporting IC */}
        <mesh position={[-0.45, 0.08, 0.16]}>
          <boxGeometry args={[0.24, 0.07, 0.2]} />
          <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.4} />
        </mesh>

        {/* Cyan & Blue Status LEDs */}
        <mesh position={[-0.65, 0.07, -0.25]}>
          <sphereGeometry args={[0.035, 12, 12]} />
          <meshBasicMaterial color="#00E5FF" />
        </mesh>
        <mesh position={[-0.52, 0.07, -0.25]}>
          <sphereGeometry args={[0.035, 12, 12]} />
          <meshBasicMaterial color="#2563EB" />
        </mesh>

        {/* Gold GPIO Header Pins (Top & Bottom Rows) */}
        {pinOffsets.map((x, idx) => (
          <React.Fragment key={idx}>
            <mesh position={[x, -0.08, 0.44]}>
              <cylinderGeometry args={[0.018, 0.018, 0.18, 8]} />
              <meshStandardMaterial color="#FBBF24" metalness={0.85} roughness={0.25} />
            </mesh>
            <mesh position={[x, -0.08, -0.44]}>
              <cylinderGeometry args={[0.018, 0.018, 0.18, 8]} />
              <meshStandardMaterial color="#FBBF24" metalness={0.85} roughness={0.25} />
            </mesh>
          </React.Fragment>
        ))}
      </group>
    </Float>
  );
}

/**
 * Connected IoT Sensor Nodes (Temperature/DHT11, IR, GPS)
 */
function SensorCluster({ position = [-4.5, -0.35, -0.5] }) {
  const nodes = [
    [0, 0.65, 0.3],
    [-0.35, -0.1, -0.25],
    [0.25, -0.6, 0.25],
  ];

  return (
    <group position={position}>
      {nodes.map((pos, idx) => (
        <Float key={idx} speed={1.8 + idx * 0.2} floatIntensity={0.35}>
          <group position={pos}>
            <mesh>
              <octahedronGeometry args={[0.24, 0]} />
              <meshStandardMaterial
                color="#0c2d48"
                emissive={idx === 1 ? '#2563EB' : '#00E5FF'}
                emissiveIntensity={0.65}
                metalness={0.4}
                roughness={0.25}
              />
            </mesh>
            <mesh>
              <octahedronGeometry args={[0.31, 0]} />
              <meshBasicMaterial
                color={idx === 1 ? '#60A5FA' : '#00E5FF'}
                wireframe
                transparent
                opacity={0.35}
              />
            </mesh>
          </group>
        </Float>
      ))}
    </group>
  );
}

/**
 * Animated Wi-Fi Signal Waves radiating from ESP32 toward Cloud
 */
function WifiWaves({ position = [-0.2, 0.55, -0.2] }) {
  const ring1 = useRef();
  const ring2 = useRef();
  const ring3 = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    [ring1, ring2, ring3].forEach((ref, i) => {
      if (!ref.current) return;
      const phase = (t * 0.7 + i * 0.33) % 1;
      const scale = 0.5 + phase * 1.4;
      ref.current.scale.set(scale, scale, 1);
      ref.current.material.opacity = (1 - phase) * 0.55;
    });
  });

  return (
    <group position={position} rotation={[0, -0.45, 0]}>
      {[ring1, ring2, ring3].map((ref, idx) => (
        <mesh key={idx} ref={ref}>
          <torusGeometry args={[0.35, 0.015, 10, 32, Math.PI]} />
          <meshBasicMaterial color="#00E5FF" transparent opacity={0.45} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Cloud Server Infrastructure & Database Cylinder Visualization
 */
function CloudAndDatabase({ cloudPos = [1.5, 0.9, -0.8], dbPos = [2.6, -0.65, -0.4] }) {
  return (
    <group>
      {/* Cloud Server Cluster */}
      <Float speed={1.2} floatIntensity={0.35}>
        <group position={cloudPos}>
          {[-0.25, 0, 0.25].map((y, idx) => (
            <mesh key={idx} position={[0, y, 0]}>
              <boxGeometry args={[1.15, 0.16, 0.75]} />
              <meshStandardMaterial
                color="#0a2142"
                emissive="#2563EB"
                emissiveIntensity={0.35 + idx * 0.1}
                metalness={0.6}
                roughness={0.3}
                transparent
                opacity={0.85}
              />
            </mesh>
          ))}
          {/* Wireframe Cloud Envelope */}
          <mesh>
            <icosahedronGeometry args={[0.92, 1]} />
            <meshBasicMaterial color="#00E5FF" wireframe transparent opacity={0.14} />
          </mesh>
        </group>
      </Float>

      {/* Database Stacked Cylinders */}
      <Float speed={1.4} floatIntensity={0.3}>
        <group position={dbPos}>
          {[-0.24, 0, 0.24].map((y, idx) => (
            <mesh key={idx} position={[0, y, 0]}>
              <cylinderGeometry args={[0.42, 0.42, 0.14, 24]} />
              <meshStandardMaterial
                color="#091f3d"
                emissive={idx === 2 ? '#00E5FF' : '#8B5CF6'}
                emissiveIntensity={0.45}
                metalness={0.65}
                roughness={0.25}
              />
            </mesh>
          ))}
        </group>
      </Float>
    </group>
  );
}

/**
 * Full Stack Web Dashboard Holographic Wireframe Panel
 */
function WebDashboardNode({ position = [4.6, 0.35, -0.2] }) {
  const dashRef = useRef();

  useFrame((state) => {
    if (!dashRef.current) return;
    dashRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.3) * 0.14 - 0.35;
  });

  return (
    <Float speed={1.3} floatIntensity={0.35}>
      <group ref={dashRef} position={position}>
        <mesh>
          <boxGeometry args={[1.55, 1.05, 0.05]} />
          <meshStandardMaterial
            color="#071a33"
            emissive="#2563EB"
            emissiveIntensity={0.3}
            transparent
            opacity={0.72}
          />
        </mesh>
        <mesh position={[0, 0, 0.03]}>
          <boxGeometry args={[1.58, 1.08, 0.01]} />
          <meshBasicMaterial color="#00E5FF" wireframe transparent opacity={0.35} />
        </mesh>
        {/* Chart Bars */}
        {[-0.4, -0.15, 0.1, 0.35].map((x, idx) => (
          <mesh key={idx} position={[x, -0.15 + idx * 0.05, 0.05]}>
            <boxGeometry args={[0.14, 0.22 + idx * 0.1, 0.02]} />
            <meshBasicMaterial color={idx % 2 === 0 ? '#00E5FF' : '#60A5FA'} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

/**
 * Glowing PCB Grid & Animated Data Packets flowing along the full pipeline:
 * Sensors -> ESP32 -> Wi-Fi -> Cloud -> Backend/DB -> Web Dashboard
 */
function DataPipeline({ lowPower }) {
  const points = useMemo(
    () => [
      new THREE.Vector3(-4.5, -0.35, -0.5),
      new THREE.Vector3(-1.8, 0.3, 0),
      new THREE.Vector3(-0.2, 0.55, -0.2),
      new THREE.Vector3(1.5, 0.9, -0.8),
      new THREE.Vector3(2.6, -0.65, -0.4),
      new THREE.Vector3(4.6, 0.35, -0.2),
    ],
    []
  );

  const curve = useMemo(() => new THREE.CatmullRomCurve3(points), [points]);
  const curvePoints = useMemo(() => curve.getPoints(72), [curve]);

  const packetCount = lowPower ? 6 : 12;
  const packetRefs = useRef([]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    for (let i = 0; i < packetCount; i += 1) {
      const mesh = packetRefs.current[i];
      if (!mesh) continue;
      const progress = (t * 0.16 + i / packetCount) % 1;
      const pos = curve.getPointAt(progress);
      mesh.position.copy(pos);
    }
  });

  return (
    <group>
      <Line
        points={curvePoints}
        color="#00E5FF"
        lineWidth={1.4}
        transparent
        opacity={0.35}
      />
      {Array.from({ length: packetCount }).map((_, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            packetRefs.current[idx] = el;
          }}
        >
          <sphereGeometry args={[0.055, 10, 10]} />
          <meshBasicMaterial color={idx % 2 === 0 ? '#00E5FF' : '#8B5CF6'} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Glowing Electronic Circuit Board Floor Plane
 */
function GlowingPCBFloor() {
  const gridPoints = useMemo(() => {
    const lines = [];
    for (let x = -7; x <= 7; x += 1.4) {
      lines.push([
        [x, -2.2, -4],
        [x, -2.2, 3],
      ]);
    }
    for (let z = -4; z <= 3; z += 1.4) {
      lines.push([
        [-7, -2.2, z],
        [7, -2.2, z],
      ]);
    }
    return lines;
  }, []);

  return (
    <group>
      {gridPoints.map((pts, idx) => (
        <Line
          key={idx}
          points={pts}
          color={idx % 3 === 0 ? '#00E5FF' : '#2563EB'}
          lineWidth={0.75}
          transparent
          opacity={0.14}
        />
      ))}
    </group>
  );
}

function SceneContent({ lowPower }) {
  const rootRef = useRef();

  useFrame((state) => {
    if (!rootRef.current || lowPower) return;
    const t = state.clock.getElapsedTime();
    rootRef.current.position.y = Math.sin(t * 0.25) * 0.08;
  });

  return (
    <>
      <fog attach="fog" args={['#050B18', 6, 17]} />
      <ambientLight intensity={0.45} color="#94A3B8" />
      <pointLight position={[-3, 3, 4]} intensity={2.2} color="#00E5FF" />
      <pointLight position={[4, 2, 3]} intensity={2.0} color="#2563EB" />
      <pointLight position={[0, -2, 2]} intensity={1.2} color="#8B5CF6" />

      <group ref={rootRef}>
        <SensorCluster />
        <ESP32Module />
        <WifiWaves />
        <CloudAndDatabase />
        <WebDashboardNode />
        <DataPipeline lowPower={lowPower} />
        <GlowingPCBFloor />
      </group>

      <Sparkles
        count={lowPower ? 35 : 85}
        scale={[14, 7, 8]}
        size={1.6}
        speed={0.35}
        opacity={0.45}
        color="#00E5FF"
      />
    </>
  );
}

export default function TechBackground3D({ lowPower = false }) {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-20 pointer-events-none opacity-65 sm:opacity-75"
    >
      <Canvas
        dpr={lowPower ? [1, 1] : [1, 1.5]}
        camera={{ position: [0, 0.6, 7.6], fov: 48 }}
        gl={{ antialias: !lowPower, alpha: true, powerPreference: 'high-performance' }}
      >
        <SceneContent lowPower={lowPower} />
      </Canvas>
      {/* Readability gradient overlay so foreground content never competes with 3D geometry */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050B18]/45 via-[#050B18]/35 to-[#050B18]/80" />
    </div>
  );
}
