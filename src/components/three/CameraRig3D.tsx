"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { Pause, Play } from "lucide-react";

export type CameraRigPresetId =
  | "macro-push"
  | "rim-orbit"
  | "sunlit-ugc"
  | "liquid-slomo";

interface CameraRig3DProps {
  presetId: CameraRigPresetId;
  lensLabel: string;
  shutterLabel: string;
  lightingNote: string;
}

const PRESET_TARGET: Record<
  CameraRigPresetId,
  { fov: number; camPos: [number, number, number]; rimColor: number; rimPos: [number, number, number]; speed: number }
> = {
  "macro-push": {
    fov: 30,
    camPos: [0.1, 0.25, 3.6],
    rimColor: 0xfe1f20,
    rimPos: [-2.0, 1.4, 2.2],
    speed: 0.25,
  },
  "rim-orbit": {
    fov: 38,
    camPos: [0.0, 0.4, 4.7],
    rimColor: 0xfe1f20,
    rimPos: [2.4, 1.0, -1.6],
    speed: 0.65,
  },
  "sunlit-ugc": {
    fov: 48,
    camPos: [-0.8, 0.55, 4.4],
    rimColor: 0xffdcd1,
    rimPos: [-2.8, 2.8, 2.6],
    speed: 0.35,
  },
  "liquid-slomo": {
    fov: 28,
    camPos: [0.2, -0.1, 3.85],
    rimColor: 0xff5c5d,
    rimPos: [0.0, 2.4, -2.0],
    speed: 0.14,
  },
};

export default function CameraRig3D({
  presetId,
  lensLabel,
  shutterLabel,
  lightingNote,
}: CameraRig3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const presetRef = useRef<CameraRigPresetId>(presetId);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);
  const [status, setStatus] = useState<"loading" | "ready" | "fallback">(
    "loading"
  );

  useEffect(() => {
    presetRef.current = presetId;
  }, [presetId]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let camera: THREE.PerspectiveCamera | null = null;
    let pmremGen: THREE.PMREMGenerator | null = null;
    let envRT: THREE.WebGLRenderTarget | null = null;
    let rafId = 0;
    let isVisible = true;
    const disposables: { dispose: () => void }[] = [];

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;
      renderer.domElement.className = "w-full h-full block";
      renderer.domElement.setAttribute("aria-hidden", "true");
      container.appendChild(renderer.domElement);

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(
        36,
        Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
        0.1,
        40
      );
      camera.position.set(0.1, 0.25, 3.8);

      pmremGen = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      envRT = pmremGen.fromScene(roomEnv, 0.04);
      scene.environment = envRT.texture;
      roomEnv.dispose();

      scene.add(new THREE.AmbientLight(0x373e51, 0.85));

      const keyLight = new THREE.DirectionalLight(0xf5f6f8, 2.2);
      keyLight.position.set(2.5, 4.0, 3.2);
      scene.add(keyLight);

      const rimLight = new THREE.PointLight(0xfe1f20, 7.5, 12);
      rimLight.position.set(-2.0, 1.4, 2.2);
      scene.add(rimLight);

      const subject = new THREE.Group();
      scene.add(subject);

      // Slate-navy pedestal
      const pedGeo = new THREE.CylinderGeometry(1.15, 1.28, 0.26, 48);
      disposables.push(pedGeo);
      const pedMat = new THREE.MeshStandardMaterial({
        color: 0x181d28,
        metalness: 0.65,
        roughness: 0.35,
      });
      disposables.push(pedMat);
      const pedMesh = new THREE.Mesh(pedGeo, pedMat);
      pedMesh.position.y = -0.95;
      subject.add(pedMesh);

      // Luxury packaging canister
      const bodyGeo = new THREE.CylinderGeometry(0.56, 0.56, 1.45, 48);
      disposables.push(bodyGeo);
      const bodyMat = new THREE.MeshPhysicalMaterial({
        color: 0x373e51,
        metalness: 0.35,
        roughness: 0.18,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
      });
      disposables.push(bodyMat);
      const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
      bodyMesh.position.y = -0.08;
      subject.add(bodyMesh);

      // Crimson precision band
      const bandGeo = new THREE.CylinderGeometry(0.575, 0.575, 0.14, 48);
      disposables.push(bandGeo);
      const bandMat = new THREE.MeshStandardMaterial({
        color: 0xfe1f20,
        emissive: 0x550607,
        metalness: 0.6,
        roughness: 0.24,
      });
      disposables.push(bandMat);
      const bandMesh = new THREE.Mesh(bandGeo, bandMat);
      bandMesh.position.y = 0.52;
      subject.add(bandMesh);

      // Brushed lid
      const lidGeo = new THREE.CylinderGeometry(0.56, 0.56, 0.3, 48);
      disposables.push(lidGeo);
      const lidMat = new THREE.MeshStandardMaterial({
        color: 0x10131b,
        metalness: 0.85,
        roughness: 0.2,
      });
      disposables.push(lidMat);
      const lidMesh = new THREE.Mesh(lidGeo, lidMat);
      lidMesh.position.y = 0.78;
      subject.add(lidMesh);

      // Orbiting reflector ring
      const rigRingGeo = new THREE.TorusGeometry(1.38, 0.016, 12, 84);
      disposables.push(rigRingGeo);
      const rigRingMat = new THREE.MeshStandardMaterial({
        color: 0xf5f6f8,
        metalness: 0.9,
        roughness: 0.15,
      });
      disposables.push(rigRingMat);
      const rigRing = new THREE.Mesh(rigRingGeo, rigRingMat);
      rigRing.rotation.x = Math.PI * 0.45;
      rigRing.position.y = 0.1;
      subject.add(rigRing);

      // Slow-mo droplet satellites
      const satGeo = new THREE.SphereGeometry(0.055, 16, 16);
      disposables.push(satGeo);
      const satMat = new THREE.MeshPhysicalMaterial({
        color: 0xf5f6f8,
        roughness: 0.06,
        transmission: 0.85,
        ior: 1.45,
      });
      disposables.push(satMat);
      const sats: THREE.Mesh[] = [];
      for (let i = 0; i < 6; i += 1) {
        const m = new THREE.Mesh(satGeo, satMat);
        subject.add(m);
        sats.push(m);
      }

      const handleResize = () => {
        if (!renderer || !camera || !container) return;
        const w = Math.max(1, container.clientWidth);
        const h = Math.max(1, container.clientHeight);
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      handleResize();
      window.addEventListener("resize", handleResize);

      const observer = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.05 }
      );
      observer.observe(container);

      const currentCam = new THREE.Vector3(0.1, 0.25, 3.8);
      const currentRimPos = new THREE.Vector3(-2.0, 1.4, 2.2);
      const targetColor = new THREE.Color();
      const startTime = performance.now();
      let readyDone = false;

      const tick = (now: number) => {
        if (!renderer || !scene || !camera) return;
        const t = (now - startTime) / 1000;
        const cfg = PRESET_TARGET[presetRef.current];

        currentCam.lerp(
          new THREE.Vector3(cfg.camPos[0], cfg.camPos[1], cfg.camPos[2]),
          0.07
        );
        camera.fov += (cfg.fov - camera.fov) * 0.08;
        camera.updateProjectionMatrix();

        const jitter =
          presetRef.current === "sunlit-ugc" &&
          !reducedMotion &&
          !pausedRef.current
            ? Math.sin(t * 2.1) * 0.04
            : 0;
        camera.position.set(
          currentCam.x + jitter,
          currentCam.y + jitter * 0.6,
          currentCam.z
        );
        camera.lookAt(0, 0.05, 0);

        currentRimPos.lerp(
          new THREE.Vector3(cfg.rimPos[0], cfg.rimPos[1], cfg.rimPos[2]),
          0.08
        );
        rimLight.position.copy(currentRimPos);
        targetColor.setHex(cfg.rimColor);
        rimLight.color.lerp(targetColor, 0.08);

        if (!reducedMotion && !pausedRef.current) {
          subject.rotation.y += 0.008 * cfg.speed * 2.2;
          rigRing.rotation.z = t * 0.35;
        }

        sats.forEach((m, idx) => {
          const a = (idx / sats.length) * Math.PI * 2 + (pausedRef.current ? 0 : t * cfg.speed);
          m.position.set(
            Math.cos(a) * 0.96,
            Math.sin(a * 1.5 + idx) * 0.55,
            Math.sin(a) * 0.96
          );
        });

        if (isVisible) {
          renderer.render(scene, camera);
        }

        if (!readyDone) {
          readyDone = true;
          setStatus("ready");
        }

        if (!reducedMotion) {
          rafId = window.requestAnimationFrame(tick);
        }
      };

      rafId = window.requestAnimationFrame(tick);

      return () => {
        window.cancelAnimationFrame(rafId);
        observer.disconnect();
        window.removeEventListener("resize", handleResize);
        disposables.forEach((d) => d.dispose());
        envRT?.dispose();
        pmremGen?.dispose();
        renderer?.dispose();
        if (renderer?.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch {
      window.requestAnimationFrame(() => setStatus("fallback"));
    }
  }, []);

  const togglePause = () => {
    const next = !paused;
    pausedRef.current = next;
    setPaused(next);
  };

  return (
    <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden border border-[var(--border-hairline)] bg-[#080A10]">
      <div ref={mountRef} className="w-full h-full" />

      {status === "loading" && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
            Loading 3D Camera Rig...
          </span>
        </div>
      )}

      {status === "fallback" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 bg-[#0B0D14]">
          <span className="font-mono text-xs uppercase text-[var(--brand-red-text)]">
            {lensLabel}
          </span>
          <span className="font-serif text-2xl text-[var(--ink-primary)] mt-1">
            3D Studio Rig Preview
          </span>
        </div>
      )}

      {/* Top Viewfinder HUD */}
      <div className="absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.14em] uppercase pointer-events-none">
        <span className="px-2.5 py-1 rounded bg-[#07080C]/90 text-[var(--brand-red-text)] border border-[var(--brand-red)]/50">
          REC / {shutterLabel}
        </span>
        <span className="px-2.5 py-1 rounded bg-[#07080C]/90 text-[var(--ink-primary)] border border-[var(--border-hairline)]">
          {lensLabel}
        </span>
      </div>

      {/* Bottom Rig Note + Pause Control */}
      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 bg-[#07080C]/90 px-3 py-1.5 rounded border border-[var(--border-hairline)]">
        <span className="font-mono text-[10px] text-[var(--ink-muted)] truncate">
          {lightingNote}
        </span>
        <button
          type="button"
          onClick={togglePause}
          aria-label={paused ? "Resume 3D camera rig" : "Pause 3D camera rig"}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-[var(--border-strong)] font-mono text-[10px] uppercase text-[var(--ink-primary)] hover:border-[var(--brand-red-text)] shrink-0"
        >
          {paused ? <Play size={11} aria-hidden="true" /> : <Pause size={11} aria-hidden="true" />}
          <span>{paused ? "Play" : "Pause"}</span>
        </button>
      </div>
    </div>
  );
}
