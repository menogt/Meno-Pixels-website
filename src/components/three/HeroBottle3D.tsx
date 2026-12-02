"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

interface HeroBottle3DProps {
  progressRef: React.MutableRefObject<number>;
  className?: string;
}

function createBottleLabelTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 384;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#0B0D14";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "#373E51";
    ctx.lineWidth = 6;
    ctx.strokeRect(14, 14, canvas.width - 28, canvas.height - 28);

    ctx.fillStyle = "#FE1F20";
    ctx.fillRect(36, 44, 56, 6);

    ctx.fillStyle = "#B0B7C6";
    ctx.font = "600 18px monospace";
    ctx.textAlign = "left";
    ctx.fillText("MENOPIXELS LAB", 108, 53);

    ctx.fillStyle = "#F5F6F8";
    ctx.textAlign = "center";
    ctx.font = "600 72px Georgia, serif";
    ctx.fillText("NO. 04", canvas.width / 2, 168);

    ctx.fillStyle = "#FF5C5D";
    ctx.font = "600 20px monospace";
    ctx.fillText("LORA IDENTITY LOCKED", canvas.width / 2, 224);

    ctx.strokeStyle = "rgba(176,183,198,0.28)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(64, 260);
    ctx.lineTo(canvas.width - 64, 260);
    ctx.stroke();

    ctx.fillStyle = "#B0B7C6";
    ctx.font = "500 18px monospace";
    ctx.fillText("30 ML / 1.0 FL OZ / 1080P", canvas.width / 2, 308);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export default function HeroBottle3D({
  progressRef,
  className = "",
}: HeroBottle3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);
  const [status, setStatus] = useState<"loading" | "ready" | "fallback">(
    "loading"
  );
  const [hudStage, setHudStage] = useState("STATIC_ASSET.JPG / CAD MESH");

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let camera: THREE.PerspectiveCamera | null = null;
    let pmremGen: THREE.PMREMGenerator | null = null;
    let envRT: THREE.WebGLRenderTarget | null = null;
    let labelTex: THREE.CanvasTexture | null = null;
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
      renderer.toneMappingExposure = 1.15;
      renderer.domElement.className = "w-full h-full block";
      renderer.domElement.setAttribute("aria-hidden", "true");
      container.appendChild(renderer.domElement);

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(
        38,
        Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
        0.1,
        50
      );

      pmremGen = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      envRT = pmremGen.fromScene(roomEnv, 0.04);
      scene.environment = envRT.texture;
      roomEnv.dispose();

      // Studio lighting in MenoPixels slate + signal crimson
      const ambient = new THREE.AmbientLight(0x373e51, 0.7);
      scene.add(ambient);

      const keyLight = new THREE.DirectionalLight(0xf5f6f8, 2.4);
      keyLight.position.set(3.5, 5, 4);
      scene.add(keyLight);

      const rimLight = new THREE.PointLight(0xfe1f20, 6.5, 14);
      rimLight.position.set(-2.4, 1.4, 2.4);
      scene.add(rimLight);

      const fillLight = new THREE.PointLight(0x373e51, 4.0, 12);
      fillLight.position.set(2.8, -1.0, 2.2);
      scene.add(fillLight);

      // Bottle group positioned right on desktop, centered on narrow viewports
      const stageGroup = new THREE.Group();
      scene.add(stageGroup);

      // Outer glass body (LatheGeometry)
      const profile = [
        new THREE.Vector2(0.0, -1.55),
        new THREE.Vector2(0.76, -1.55),
        new THREE.Vector2(0.84, -1.44),
        new THREE.Vector2(0.84, 0.56),
        new THREE.Vector2(0.68, 0.86),
        new THREE.Vector2(0.32, 1.02),
        new THREE.Vector2(0.32, 1.32),
        new THREE.Vector2(0.0, 1.32),
      ];
      const bottleGeo = new THREE.LatheGeometry(profile, 48);
      disposables.push(bottleGeo);

      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0x1a2030,
        metalness: 0.05,
        roughness: 0.08,
        transmission: 0.72,
        thickness: 0.9,
        ior: 1.52,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        transparent: true,
        opacity: 0.94,
      });
      disposables.push(glassMat);

      const bottleMesh = new THREE.Mesh(bottleGeo, glassMat);
      stageGroup.add(bottleMesh);

      // Wireframe technical CAD overlay (prominent at scroll 0.00 -> 0.35)
      const wireMat = new THREE.MeshBasicMaterial({
        color: 0x8d97b0,
        wireframe: true,
        transparent: true,
        opacity: 0.48,
      });
      disposables.push(wireMat);
      const wireMesh = new THREE.Mesh(bottleGeo, wireMat);
      wireMesh.scale.setScalar(1.006);
      stageGroup.add(wireMesh);

      // Glowing inner serum core
      const coreGeo = new THREE.CylinderGeometry(0.58, 0.62, 1.75, 32);
      disposables.push(coreGeo);
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0x373e51,
        emissive: 0xfe1f20,
        emissiveIntensity: 0.35,
        roughness: 0.25,
        metalness: 0.2,
      });
      disposables.push(coreMat);
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      coreMesh.position.y = -0.42;
      stageGroup.add(coreMesh);

      // Brushed slate-navy anodized cap
      const capGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.56, 36);
      disposables.push(capGeo);
      const capMat = new THREE.MeshStandardMaterial({
        color: 0x373e51,
        metalness: 0.85,
        roughness: 0.22,
      });
      disposables.push(capMat);
      const capMesh = new THREE.Mesh(capGeo, capMat);
      capMesh.position.y = 1.56;
      stageGroup.add(capMesh);

      // Crimson anodized collar ring
      const collarGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.1, 36);
      disposables.push(collarGeo);
      const collarMat = new THREE.MeshStandardMaterial({
        color: 0xfe1f20,
        metalness: 0.72,
        roughness: 0.25,
        emissive: 0x6b0809,
        emissiveIntensity: 0.4,
      });
      disposables.push(collarMat);
      const collarMesh = new THREE.Mesh(collarGeo, collarMat);
      collarMesh.position.y = 1.24;
      stageGroup.add(collarMesh);

      // Curved crisp front label plate
      labelTex = createBottleLabelTexture();
      const labelGeo = new THREE.CylinderGeometry(
        0.855,
        0.855,
        1.15,
        32,
        1,
        true,
        -Math.PI * 0.32,
        Math.PI * 0.64
      );
      disposables.push(labelGeo);
      const labelMat = new THREE.MeshStandardMaterial({
        map: labelTex,
        roughness: 0.42,
        metalness: 0.15,
      });
      disposables.push(labelMat);
      const labelMesh = new THREE.Mesh(labelGeo, labelMat);
      labelMesh.position.y = -0.34;
      stageGroup.add(labelMesh);

      // Orbiting studio reflector ring
      const ringGeo = new THREE.TorusGeometry(1.55, 0.014, 12, 96);
      disposables.push(ringGeo);
      const ringMat = new THREE.MeshStandardMaterial({
        color: 0xfe1f20,
        emissive: 0xfe1f20,
        emissiveIntensity: 0.6,
        metalness: 0.8,
        roughness: 0.2,
        transparent: true,
        opacity: 0.65,
      });
      disposables.push(ringMat);
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = Math.PI * 0.42;
      ringMesh.rotation.y = -0.24;
      stageGroup.add(ringMesh);

      // Floating 3D studio droplets
      const dropletGeo = new THREE.SphereGeometry(0.045, 16, 16);
      disposables.push(dropletGeo);
      const dropletMat = new THREE.MeshPhysicalMaterial({
        color: 0xf5f6f8,
        roughness: 0.05,
        metalness: 0.1,
        transmission: 0.85,
        ior: 1.4,
      });
      disposables.push(dropletMat);
      const droplets: { mesh: THREE.Mesh; baseAngle: number; yOff: number; rad: number }[] = [];
      for (let i = 0; i < 14; i += 1) {
        const dm = new THREE.Mesh(dropletGeo, dropletMat);
        const s = 0.55 + (i % 4) * 0.32;
        dm.scale.setScalar(s);
        stageGroup.add(dm);
        droplets.push({
          mesh: dm,
          baseAngle: (i / 14) * Math.PI * 2,
          yOff: -1.3 + (i % 7) * 0.42,
          rad: 1.12 + (i % 3) * 0.22,
        });
      }

      const handleResize = () => {
        if (!renderer || !camera || !container) return;
        const w = Math.max(1, container.clientWidth);
        const h = Math.max(1, container.clientHeight);
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        const isWide = w >= 768;
        stageGroup.position.x = isWide ? 1.35 : 0;
        stageGroup.position.y = isWide ? -0.05 : -0.35;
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

      const startTime = performance.now();
      let lastStage = "";
      let readyNotified = false;

      const renderFrame = (now: number) => {
        if (!renderer || !scene || !camera) return;
        const t = (now - startTime) / 1000;
        const p = Math.min(1, Math.max(0, progressRef.current));

        const rimFactor = Math.min(1, Math.max(0, (p - 0.18) / 0.45));
        const flareFactor = Math.min(1, Math.max(0, (p - 0.58) / 0.42));
        const wireAlpha = Math.max(0.04, 0.52 * (1 - Math.min(1, p * 2.1)));

        wireMat.opacity = wireAlpha;
        glassMat.opacity = 0.28 + 0.68 * rimFactor;
        coreMat.emissiveIntensity = 0.15 + 1.15 * rimFactor;
        rimLight.intensity = 2.0 + 11.0 * rimFactor;
        rimLight.position.x = -2.6 + p * 4.8;
        ringMat.opacity = 0.15 + 0.7 * flareFactor;

        // Camera dolly push-in across scroll
        camera.position.set(0, 0.15 - p * 0.18, 6.2 - p * 1.45);
        camera.lookAt(stageGroup.position.x * 0.6, 0.0, 0);

        const idleSpin =
          reducedMotion || pausedRef.current ? 0 : t * 0.28;
        stageGroup.rotation.y = -0.35 + p * 0.72 + idleSpin;
        ringMesh.rotation.z = t * 0.2;

        droplets.forEach((d, idx) => {
          const drift =
            reducedMotion || pausedRef.current ? 0 : t * (0.22 + (idx % 3) * 0.08);
          const a = d.baseAngle + drift + p * 1.6;
          d.mesh.position.set(
            Math.cos(a) * d.rad,
            ((d.yOff + p * 0.9 + drift * 0.35 + 1.5) % 2.9) - 1.45,
            Math.sin(a) * d.rad
          );
          d.mesh.visible = rimFactor > 0.08;
        });

        const nextStage =
          p < 0.35
            ? "STATIC_ASSET.JPG / WIREFRAME MESH"
            : p < 0.7
              ? "RIM SWEEP / PBR GLASS PASS"
              : "1080P / 24FPS / LORA LOCKED";
        if (nextStage !== lastStage) {
          lastStage = nextStage;
          setHudStage(nextStage);
        }

        if (isVisible) {
          renderer.render(scene, camera);
        }

        if (!readyNotified) {
          readyNotified = true;
          setStatus("ready");
        }

        if (!reducedMotion) {
          rafId = window.requestAnimationFrame(renderFrame);
        }
      };

      rafId = window.requestAnimationFrame(renderFrame);

      return () => {
        window.cancelAnimationFrame(rafId);
        observer.disconnect();
        window.removeEventListener("resize", handleResize);
        disposables.forEach((d) => d.dispose());
        labelTex?.dispose();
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
  }, [progressRef]);

  const togglePause = () => {
    const next = !paused;
    pausedRef.current = next;
    setPaused(next);
  };

  return (
    <div
      ref={containerRef}
      data-cursor="SCRUB"
      className={`relative w-full h-full bg-[#07080C] ${className}`}
    >
      {status === "loading" && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--ink-muted)]">
            Initializing 3D Cinema Stage...
          </span>
        </div>
      )}

      {status === "fallback" && (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_68%_48%,rgba(254,31,32,0.16),rgba(55,62,81,0.2)_38%,#07080C_72%)]"
        >
          <div className="w-36 h-56 rounded-xl border border-[var(--brand-slate)] bg-[#10131B] flex flex-col items-center justify-center p-4 text-center">
            <span className="font-mono text-[10px] tracking-[0.16em] text-[var(--brand-red-text)]">
              NO. 04
            </span>
            <span className="font-serif text-2xl text-[var(--ink-primary)] mt-1">
              LoRA Locked
            </span>
          </div>
        </div>
      )}

      {/* 3D Stage Telemetry + Pause Control (Antislop R-39) */}
      <div className="hidden md:flex absolute bottom-16 right-10 z-20 items-center gap-3">
        <span className="px-3 py-1.5 rounded-md bg-[#10131B]/90 border border-[var(--border-hairline)] font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
          {hudStage}
        </span>
        <button
          type="button"
          onClick={togglePause}
          aria-label={paused ? "Resume 3D hero rotation" : "Pause 3D hero rotation"}
          className="min-h-[44px] px-3.5 rounded-md bg-[#10131B]/90 border border-[var(--border-strong)] font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--ink-primary)] hover:border-[var(--brand-red-text)] transition-colors"
        >
          {paused ? "Resume 3D" : "Pause 3D"}
        </button>
      </div>
    </div>
  );
}
