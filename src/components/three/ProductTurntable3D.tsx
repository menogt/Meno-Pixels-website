"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { Pause, Play } from "lucide-react";

interface ProductTurntable3DProps {
  brandName: string;
  productName: string;
  playing?: boolean;
  onTogglePlay?: () => void;
  showInternalControls?: boolean;
  className?: string;
}

function buildPackagingTexture(
  brandName: string,
  productName: string
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#F5F6F8";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "#373E51";
    ctx.lineWidth = 10;
    ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);

    ctx.fillStyle = "#FE1F20";
    ctx.fillRect(48, 62, 64, 8);

    ctx.fillStyle = "#373E51";
    ctx.font = "700 22px monospace";
    ctx.textAlign = "left";
    ctx.fillText(brandName.toUpperCase().slice(0, 18), 126, 74);

    ctx.fillStyle = "#07080C";
    ctx.textAlign = "center";
    ctx.font = "600 54px Georgia, serif";
    ctx.fillText("NO. 04", canvas.width / 2, 224);

    ctx.fillStyle = "#373E51";
    ctx.font = "600 20px sans-serif";
    ctx.fillText(productName.slice(0, 28), canvas.width / 2, 280);

    ctx.fillStyle = "#FE1F20";
    ctx.font = "700 18px monospace";
    ctx.fillText("100% LABEL LOCK", canvas.width / 2, 360);

    ctx.fillStyle = "#373E51";
    ctx.font = "500 16px monospace";
    ctx.fillText("30 ML / 1.0 FL OZ", canvas.width / 2, 424);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export default function ProductTurntable3D({
  brandName,
  productName,
  playing = true,
  onTogglePlay,
  showInternalControls = true,
  className = "",
}: ProductTurntable3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [localPlaying, setLocalPlaying] = useState(playing);
  const isCurrentlyPlaying = onTogglePlay ? playing : localPlaying;
  const playingRef = useRef(isCurrentlyPlaying);
  const [status, setStatus] = useState<"loading" | "ready" | "fallback">(
    "loading"
  );
  const dragAngleRef = useRef(0);
  const isDraggingRef = useRef(false);
  const lastXRef = useRef(0);

  useEffect(() => {
    playingRef.current = isCurrentlyPlaying;
  }, [isCurrentlyPlaying]);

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
      renderer.toneMappingExposure = 1.12;
      renderer.domElement.className = "w-full h-full block";
      renderer.domElement.setAttribute("aria-hidden", "true");
      container.appendChild(renderer.domElement);

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(
        34,
        Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
        0.1,
        40
      );
      camera.position.set(0, 0.4, 4.65);
      camera.lookAt(0, -0.05, 0);

      pmremGen = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      envRT = pmremGen.fromScene(roomEnv, 0.04);
      scene.environment = envRT.texture;
      roomEnv.dispose();

      scene.add(new THREE.AmbientLight(0x373e51, 0.75));
      const key = new THREE.DirectionalLight(0xf5f6f8, 2.3);
      key.position.set(2.8, 4.2, 3.6);
      scene.add(key);

      const rim = new THREE.PointLight(0xfe1f20, 6.0, 12);
      rim.position.set(-2.2, 1.5, -1.5);
      scene.add(rim);

      const turntable = new THREE.Group();
      scene.add(turntable);

      // Slate plinth
      const plinthGeo = new THREE.CylinderGeometry(1.05, 1.15, 0.22, 48);
      disposables.push(plinthGeo);
      const plinthMat = new THREE.MeshStandardMaterial({
        color: 0x373e51,
        metalness: 0.7,
        roughness: 0.28,
      });
      disposables.push(plinthMat);
      const plinth = new THREE.Mesh(plinthGeo, plinthMat);
      plinth.position.y = -1.1;
      turntable.add(plinth);

      // Square-shouldered frosted glass bottle
      const bottleGeo = new THREE.BoxGeometry(1.06, 1.58, 0.68, 2, 2, 2);
      disposables.push(bottleGeo);
      const bottleMat = new THREE.MeshPhysicalMaterial({
        color: 0x1e2433,
        metalness: 0.06,
        roughness: 0.1,
        transmission: 0.65,
        thickness: 0.7,
        ior: 1.5,
        clearcoat: 1.0,
      });
      disposables.push(bottleMat);
      const bottle = new THREE.Mesh(bottleGeo, bottleMat);
      bottle.position.y = -0.18;
      turntable.add(bottle);

      // Crimson collar
      const neckGeo = new THREE.CylinderGeometry(0.24, 0.26, 0.2, 32);
      disposables.push(neckGeo);
      const neckMat = new THREE.MeshStandardMaterial({
        color: 0xfe1f20,
        metalness: 0.68,
        roughness: 0.22,
      });
      disposables.push(neckMat);
      const neck = new THREE.Mesh(neckGeo, neckMat);
      neck.position.y = 0.71;
      turntable.add(neck);

      // Anodized cap
      const capGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.44, 36);
      disposables.push(capGeo);
      const capMat = new THREE.MeshStandardMaterial({
        color: 0x10131b,
        metalness: 0.85,
        roughness: 0.18,
      });
      disposables.push(capMat);
      const cap = new THREE.Mesh(capGeo, capMat);
      cap.position.y = 1.02;
      turntable.add(cap);

      // Crisp Front Label Plane (zero-warp CanvasTexture)
      labelTex = buildPackagingTexture(brandName, productName);
      const labelGeo = new THREE.PlaneGeometry(0.84, 1.08);
      disposables.push(labelGeo);
      const labelMat = new THREE.MeshStandardMaterial({
        map: labelTex,
        roughness: 0.38,
        metalness: 0.08,
      });
      disposables.push(labelMat);
      const labelFront = new THREE.Mesh(labelGeo, labelMat);
      labelFront.position.set(0, -0.18, 0.348);
      turntable.add(labelFront);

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

      let readySet = false;
      const tick = () => {
        if (!renderer || !scene || !camera) return;

        if (playingRef.current && !reducedMotion && !isDraggingRef.current) {
          dragAngleRef.current += 0.008;
        }
        turntable.rotation.y = dragAngleRef.current;

        if (isVisible) {
          renderer.render(scene, camera);
        }

        if (!readySet) {
          readySet = true;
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
  }, [brandName, productName]);

  const handleToggle = () => {
    if (onTogglePlay) {
      onTogglePlay();
      return;
    }
    const next = !localPlaying;
    playingRef.current = next;
    setLocalPlaying(next);
  };

  return (
    <div
      data-cursor="DRAG"
      onPointerDown={(e) => {
        isDraggingRef.current = true;
        lastXRef.current = e.clientX;
      }}
      onPointerMove={(e) => {
        if (!isDraggingRef.current) return;
        const dx = e.clientX - lastXRef.current;
        lastXRef.current = e.clientX;
        dragAngleRef.current += dx * 0.012;
      }}
      onPointerUp={() => {
        isDraggingRef.current = false;
      }}
      onPointerLeave={() => {
        isDraggingRef.current = false;
      }}
      className={`relative w-full h-full bg-[radial-gradient(circle_at_50%_40%,rgba(55,62,81,0.34),#07080C_76%)] select-none touch-pan-y cursor-grab active:cursor-grabbing ${className}`}
    >
      <div ref={mountRef} className="w-full h-full" />

      {status === "loading" && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
            Loading 3D Turntable...
          </span>
        </div>
      )}

      {status === "fallback" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
          <div className="w-28 h-40 rounded-lg border border-[var(--brand-slate)] bg-[#F5F6F8] text-[#07080C] flex flex-col items-center justify-center p-3">
            <span className="font-mono text-[9px] uppercase text-[var(--brand-red-cta)]">
              {brandName}
            </span>
            <span className="font-serif text-xl mt-1">No. 04</span>
          </div>
        </div>
      )}

      {showInternalControls && (
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="px-2.5 py-1 rounded bg-[#07080C]/90 border border-[var(--border-hairline)] font-mono text-[10px] tracking-[0.12em] uppercase text-[var(--ink-muted)]">
            Drag to inspect 3D
          </span>
          <button
            type="button"
            onClick={handleToggle}
            aria-label={isCurrentlyPlaying ? "Pause 3D rotation" : "Resume 3D rotation"}
            className="min-h-[36px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#07080C]/90 border border-[var(--border-strong)] font-mono text-[10px] uppercase text-[var(--ink-primary)] hover:border-[var(--brand-red-text)]"
          >
            {isCurrentlyPlaying ? <Pause size={11} aria-hidden="true" /> : <Play size={11} aria-hidden="true" />}
            <span>{isCurrentlyPlaying ? "Pause" : "Rotate"}</span>
          </button>
        </div>
      )}
    </div>
  );
}
