import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Html } from "@react-three/drei";
import * as THREE from "three";

// Define hotspot data and their exact 3D positions relative to turbine
const parts = [
  {
    id: "Hydraulic circuit",
    name: "Hydraulic circuit",
    pos: [-0.8, 2, 1],
    description: "superposition/overlay gearboxes that split power between mechanical and hydrodynamic/hydraulic paths"
  },
  {
    id: "Magnetic Gear",
    name: "Magnetic Gear",
    pos: [-0.4, 2, 1],
    description: "magnetic gear stages and pseudo-direct-drive gear train architectures that couple rotor torque to a generator with magnetic coupling instead of conventional mechanical gear can provide torque isolation, contactless torque transmission, reduced maintenance and built-in overload resilience"

  },
  {
    id: "Torque limiting gearbox",
    name: "Torque limiting gearbox",
    pos: [0, 2, 1],
    description: "asymmetric torque-limiting clutch arrangements and retrofit torque-limiting couplings for turbines offers practical clutch/retrofit options to protect the drivetrain during extreme events"

  },
  {
    id: "Synchronous generator",
    name: "Synchronous Generator",
    pos: [0.4, 2, 1],
    description: "supports system strength by providing huge “short-circuit currents” (5-10 times rated) to rectify voltage faults and restore synchronism after a fault.3) It also enables FFR using the wind turbine rotor’s flywheel energy (and any reserve power that the turbine’s gearbox can support for short durations) as well as the direct generator inertia. It also provides the full range of attributes that synchronous generators provide to the grid"
  }
];

function TurbineModel({ onSelect, selectedId }) {
  const rotorGroup = useRef();

  // Spin the blades
  useFrame((_, delta) => {
    if (rotorGroup.current) {
      rotorGroup.current.rotation.x += delta * 2.2;
    }
  });

  return (
    <group>
      {/* Tower */}
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.3, 0.5, 3, 24]} />
        <meshStandardMaterial color={"#e6eef2"} />
      </mesh>

      {/* Nacelle */}
      {/* Nacelle (cutaway) */}
<group position={[0, 2, 0]}>
  {/* Outer shell, semi-transparent so you can peek inside */}
  <mesh>
    <boxGeometry args={[1.2, 0.5, 0.6]} />
    <meshStandardMaterial
      color={"#dfe9ee"}
      transparent
      opacity={0.3}   // see-through
      side={THREE.DoubleSide}
    />
  </mesh>

  {/* Internal components */}
  {/* Generator */}
  <mesh position={[0.3, 0, 0]}>
    <cylinderGeometry args={[0.25, 0.25, 0.6, 32]} />
    <meshStandardMaterial color={"#ffcc66"} />
  </mesh>

  {/* Gearbox */}
  <mesh position={[-0.2, 0, 0]}>
    <boxGeometry args={[0.4, 0.3, 0.3]} />
    <meshStandardMaterial color={"#66ccff"} />
  </mesh>

  {/* Shaft connecting hub to gearbox */}
  <mesh position={[-0.6, 0, 0]}>
    <cylinderGeometry args={[0.08, 0.08, 0.6, 32]} />
    <meshStandardMaterial color={"#999"} />
  </mesh>
</group>


      {/* Hub + Blades */}
      <group ref={rotorGroup} position={[-0.8, 2, 0]}>
        {/* Hub as a sphere */}
        <mesh>
          <sphereGeometry args={[0.25, 32, 32]} />
          <meshStandardMaterial color={"#c8d7dd"} />
        </mesh>

        {/* 3 blades */}
        {[0, 2].map(i => (
          <group key={i} rotation={[0, 0, (i * 2 * Math.PI) / 4]}>
            <mesh position={[0, 1.3, 0]}>
              <boxGeometry args={[0.15, 2.6, 0.3]} />
              <meshStandardMaterial color={"#f8fbfd"} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Hotspots */}
      {parts.map(p => (
        <group key={p.id} position={p.pos}>
          {/* Blue circle */}
          <mesh
            onClick={e => {
              e.stopPropagation();
              onSelect(p);
            }}
          >
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshStandardMaterial color={"#1b6ad6"} />
          </mesh>

          {/* White inner dot */}
          <mesh>
            <sphereGeometry args={[0.035, 8, 8]} />
            <meshStandardMaterial color={"#fff"} />
          </mesh>

          {/* Popup next to hotspot if selected */}
          {selectedId === p.id && (
            <Html distanceFactor={8} style={{ pointerEvents: "auto" }}>
              <div onClick={e => e.stopPropagation()}
                style={{
                  background: "white",
                  padding: "6px 10px",
                  borderRadius: 6,
                  boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
                  maxWidth: 180
                }}
              >

                <strong>{p.name}</strong>
                <p style={{ margin: "4px 0" ,fontSize:'0.6em'}}>{p.description}</p>
              </div>
            </Html>
          )}
        </group>
      ))}
    </group>
  );
}

export default function Turbine3D_R3F() {
  const [selected, setSelected] = useState(null);

  return (
    <div style={{ width: "100%", height: "800px", position: "relative" }}>
      <Canvas shadows onPointerMissed={() => setSelected(null)}>
        <PerspectiveCamera makeDefault position={[5, 3, 5]} fov={45} />
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 6, 4]} intensity={0.8} />
        <TurbineModel onSelect={p => setSelected(p ? p.id : null)} selectedId={selected} />
        <OrbitControls enablePan enableZoom enableRotate />
      </Canvas>
    </div>
  );
}
