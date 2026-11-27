import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { Terminal, ShieldAlert, Cpu, Sparkles, ExternalLink, Zap } from 'lucide-react';
import {
  playVaultDoorOpening,
  playVaultFanfare,
  playCorporateClick,
  playTeleportWarp,
} from './easterEggAudio.js';
import { speakVaultAccessGranted } from './tacticalAIEngine.js';

// Pre-allocated shared geometries for 60 FPS zero-allocation performance
const _boxGeo = new THREE.BoxGeometry(1, 1, 1);
const _cylinderGeo = new THREE.CylinderGeometry(1, 1, 1, 16);

export default function ClassifiedVaultSanctum3D({
  isOpen = true,
  isLaptopZoomed = false,
  onToggleLaptopZoom,
  betrayalPhase = 'NONE',
  onPhaseChange,
  onInteractTerminal,
  onReturnToPortfolio,
  onRestartEasterEgg,
}) {
  const serverLedsRef = useRef([]);
  const waveformRef = useRef(null);
  const beaconLightRef = useRef(null);

  // Initialize tactical AI voice when vault opens
  React.useEffect(() => {
    if (isOpen) {
      playVaultDoorOpening();
      setTimeout(() => {
        playVaultFanfare();
        speakVaultAccessGranted();
      }, 600);
    }
  }, [isOpen]);

  // Subtle 60fps animations for blinking server LEDs, waveform sweeps, and beacon rotation
  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // Pulse beacon light
    if (beaconLightRef.current) {
      beaconLightRef.current.intensity = 1.2 + Math.sin(time * 3.5) * 0.8;
    }

    // Oscilloscope waveform phase animation
    if (waveformRef.current) {
      waveformRef.current.rotation.z = time * 1.5;
    }
  });

  const handleOpenTerminal = () => {
    playCorporateClick();
    onInteractTerminal?.();
  };

  return (
    <group name="ClassifiedVaultSanctum3D" position={[0, 0, 0]}>
      {/* Volumetric moody underground bunker lighting */}
      <ambientLight intensity={0.4} color="#0f172a" />
      <directionalLight position={[0, 4, 2]} intensity={0.8} color="#38bdf8" />
      <pointLight
        ref={beaconLightRef}
        position={[0, 2.6, -1]}
        color="#f59e0b"
        intensity={1.5}
        distance={6}
      />
      <pointLight position={[0, 1.2, 0.2]} color="#00f0ff" intensity={2.2} distance={3.5} />

      {/* 1. Heavy Brutalist Concrete Bunker Room */}
      {/* Floor */}
      <mesh position={[0, 0, 0]} receiveShadow>
        <boxGeometry args={[7, 0.2, 7]} />
        <meshStandardMaterial color="#0a0f18" roughness={0.7} metalness={0.4} />
      </mesh>

      {/* Back Wall */}
      <mesh position={[0, 1.8, -3.4]} receiveShadow>
        <boxGeometry args={[7, 3.6, 0.2]} />
        <meshStandardMaterial color="#070c14" roughness={0.8} metalness={0.3} />
      </mesh>

      {/* Left Wall */}
      <mesh position={[-3.4, 1.8, 0]} receiveShadow>
        <boxGeometry args={[0.2, 3.6, 7]} />
        <meshStandardMaterial color="#060910" roughness={0.8} metalness={0.3} />
      </mesh>

      {/* Right Wall */}
      <mesh position={[3.4, 1.8, 0]} receiveShadow>
        <boxGeometry args={[0.2, 3.6, 7]} />
        <meshStandardMaterial color="#060910" roughness={0.8} metalness={0.3} />
      </mesh>

      {/* Ceiling */}
      <mesh position={[0, 3.6, 0]}>
        <boxGeometry args={[7, 0.2, 7]} />
        <meshStandardMaterial color="#05080e" roughness={0.9} metalness={0.2} />
      </mesh>

      {/* 2. Reinforced Industrial Air-Gap Blast Door (Back Wall Center) */}
      <group position={[0, 1.6, -3.28]}>
        {/* Heavy Steel Frame */}
        <mesh>
          <boxGeometry args={[2.4, 2.8, 0.15]} />
          <meshStandardMaterial color="#111827" metalness={0.8} roughness={0.4} />
        </mesh>
        {/* Door Panels (Partially Decompressed) */}
        <mesh position={[-0.7, 0, 0.05]}>
          <boxGeometry args={[0.9, 2.5, 0.12]} />
          <meshStandardMaterial color="#1e293b" metalness={0.85} roughness={0.3} />
        </mesh>
        <mesh position={[0.7, 0, 0.05]}>
          <boxGeometry args={[0.9, 2.5, 0.12]} />
          <meshStandardMaterial color="#1e293b" metalness={0.85} roughness={0.3} />
        </mesh>
        {/* Hazard Warning Stripes */}
        <mesh position={[0, 1.25, 0.12]}>
          <boxGeometry args={[2.1, 0.15, 0.02]} />
          <meshStandardMaterial color="#f59e0b" emissive="#d97706" emissiveIntensity={0.6} />
        </mesh>
      </group>

      {/* 3. 42U Server Rack (Left Corner) */}
      <group position={[-2.4, 1.4, -2.4]}>
        {/* Rack Frame */}
        <mesh>
          <boxGeometry args={[0.9, 2.6, 0.9]} />
          <meshStandardMaterial color="#0b111c" metalness={0.7} roughness={0.4} />
        </mesh>
        {/* Front Glass Door with Glowing Servers */}
        <mesh position={[0, 0, 0.46]}>
          <boxGeometry args={[0.82, 2.45, 0.02]} />
          <meshPhysicalMaterial
            color="#0ea5e9"
            transmission={0.65}
            opacity={0.85}
            transparent
            roughness={0.2}
          />
        </mesh>
        {/* Pulsing Rack Status Lights */}
        {[-0.8, -0.4, 0.0, 0.4, 0.8].map((y, idx) => (
          <mesh key={idx} position={[0.25, y, 0.44]}>
            <sphereGeometry args={[0.02, 8, 8]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#10b981' : '#00f0ff'}
              emissive={idx % 2 === 0 ? '#10b981' : '#00f0ff'}
              emissiveIntensity={2}
            />
          </mesh>
        ))}
      </group>

      {/* 4. Heavy Steel Workstation Desk */}
      <group position={[0, 0.75, -0.4]}>
        {/* Table Top */}
        <mesh receiveShadow>
          <boxGeometry args={[2.2, 0.08, 1.1]} />
          <meshStandardMaterial color="#182234" metalness={0.7} roughness={0.3} />
        </mesh>
        {/* Table Steel Legs */}
        <mesh position={[-0.95, -0.36, -0.42]}>
          <boxGeometry args={[0.08, 0.72, 0.08]} />
          <meshStandardMaterial color="#0f172a" metalness={0.8} />
        </mesh>
        <mesh position={[0.95, -0.36, -0.42]}>
          <boxGeometry args={[0.08, 0.72, 0.08]} />
          <meshStandardMaterial color="#0f172a" metalness={0.8} />
        </mesh>
        <mesh position={[-0.95, -0.36, 0.42]}>
          <boxGeometry args={[0.08, 0.72, 0.08]} />
          <meshStandardMaterial color="#0f172a" metalness={0.8} />
        </mesh>
        <mesh position={[0.95, -0.36, 0.42]}>
          <boxGeometry args={[0.08, 0.72, 0.08]} />
          <meshStandardMaterial color="#0f172a" metalness={0.8} />
        </mesh>

        {/* 5. Military-Grade Pelican Cyberdeck (Main Operative Terminal) */}
        <group position={[0, 0.08, 0.05]} onClick={handleOpenTerminal}>
          {/* Rugged Chassis Base */}
          <mesh castShadow>
            <boxGeometry args={[0.68, 0.06, 0.48]} />
            <meshStandardMaterial color="#0c121e" roughness={0.4} metalness={0.8} />
          </mesh>
          {/* Mechanical Keyboard Bed */}
          <mesh position={[0, 0.035, 0.1]}>
            <boxGeometry args={[0.54, 0.015, 0.22]} />
            <meshStandardMaterial
              color="#0284c7"
              emissive="#00f0ff"
              emissiveIntensity={0.3}
              roughness={0.5}
            />
          </mesh>
          {/* Opened Cyberdeck Lid / Primary High-Res Display */}
          <group position={[0, 0.03, -0.22]} rotation={[0.42, 0, 0]}>
            {/* Display Shell */}
            <mesh castShadow>
              <boxGeometry args={[0.66, 0.42, 0.03]} />
              <meshStandardMaterial color="#080e18" roughness={0.5} metalness={0.7} />
            </mesh>
            {/* Active Cyberdeck Screen */}
            <mesh position={[0, 0, 0.018]}>
              <planeGeometry args={[0.62, 0.38]} />
              <meshStandardMaterial
                color="#030712"
                emissive="#0284c7"
                emissiveIntensity={0.85}
                roughness={0.2}
              />
            </mesh>

            {/* Clickable 3D Hover Pill on Cyberdeck Screen */}
            <Html center distanceFactor={1.2} position={[0, 0, 0.03]}>
              <button
                type="button"
                className="cyberdeck-trigger-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  handleOpenTerminal();
                }}
                title="Open Classified Cyberdeck Terminal [E]"
              >
                <Terminal size={14} className="animate-pulse" />
                <span>ACCESS ZERO-DAY VAULT [E]</span>
              </button>
            </Html>
          </group>

          {/* Secondary Hardware Analysis Oscilloscope Screen (Right side of desk) */}
          <group position={[0.72, 0.12, -0.1]}>
            <mesh>
              <boxGeometry args={[0.34, 0.24, 0.22]} />
              <meshStandardMaterial color="#0f172a" metalness={0.6} roughness={0.4} />
            </mesh>
            <mesh position={[0, 0, 0.115]}>
              <planeGeometry args={[0.28, 0.18]} />
              <meshStandardMaterial
                color="#04150d"
                emissive="#10b981"
                emissiveIntensity={0.9}
                roughness={0.2}
              />
            </mesh>
          </group>

          {/* Software Defined Radio HackRF One with Antenna (Left side of desk) */}
          <group position={[-0.72, 0.06, 0.05]}>
            <mesh>
              <boxGeometry args={[0.22, 0.04, 0.32]} />
              <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.3} />
            </mesh>
            {/* Telescopic Antenna */}
            <mesh position={[0.08, 0.22, -0.12]}>
              <cylinderGeometry args={[0.006, 0.008, 0.42, 8]} />
              <meshStandardMaterial color="#94a3b8" metalness={0.95} roughness={0.1} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
}
