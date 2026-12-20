import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import * as THREE from "three";
import {
  QUAD_VERTEX_SHADER,
  RENDER_FRAGMENT_SHADER,
  SIMULATION_FRAGMENT_SHADER,
} from "./koiPondShaders";
import {
  createPondState,
  disturbPondCreatures,
  renderUnderwaterScene,
  stepPondSimulation,
} from "./koiRenderer2D";

interface KoiPondBackgroundProps {
  isDark: boolean;
  enabled?: boolean;
  fishActive?: boolean;
}

interface QueuedImpulse {
  uvX: number;
  uvY: number;
  radius: number;
  strength: number;
}

export function KoiPondBackground({
  isDark,
  enabled = true,
  fishActive = true,
}: KoiPondBackgroundProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const isDarkRef = useRef(isDark);
  isDarkRef.current = isDark;
  const fishActiveRef = useRef(fishActive);
  fishActiveRef.current = fishActive;
  const triggerRedrawRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    triggerRedrawRef.current?.();
  }, [isDark, fishActive]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let displayDpr = Math.min(window.devicePixelRatio || 1, 1.25);
    const underwaterScale = 0.5;

    const calcSimSize = (w: number, h: number) => {
      const targetW = Math.min(220, Math.max(160, Math.round(w * 0.17)));
      const targetH = Math.max(100, Math.round(targetW * (h / Math.max(1, w))));
      return { simW: targetW, simH: targetH };
    };

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(displayDpr);
    renderer.setSize(width, height);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    // Half-resolution offscreen 2D canvas cuts texImage2D pixel upload by 75%
    const underwaterCanvas = document.createElement("canvas");
    underwaterCanvas.width = Math.max(1, Math.floor(width * underwaterScale));
    underwaterCanvas.height = Math.max(1, Math.floor(height * underwaterScale));
    const underwaterCtx = underwaterCanvas.getContext("2d");

    const underwaterTexture = new THREE.CanvasTexture(underwaterCanvas);
    underwaterTexture.minFilter = THREE.LinearFilter;
    underwaterTexture.magFilter = THREE.LinearFilter;
    underwaterTexture.format = THREE.RGBAFormat;
    underwaterTexture.generateMipmaps = false;

    const pondState = createPondState(width, height);
    if (underwaterCtx) {
      underwaterCtx.setTransform(underwaterScale, 0, 0, underwaterScale, 0, 0);
      renderUnderwaterScene(
        underwaterCtx,
        pondState,
        isDarkRef.current,
        fishActiveRef.current
      );
      underwaterTexture.needsUpdate = true;
    }

    const { simW, simH } = calcSimSize(width, height);
    const gl = renderer.getContext();
    const hasColorFloat = Boolean(gl.getExtension("EXT_color_buffer_float"));
    const hasColorHalfFloat = Boolean(gl.getExtension("EXT_color_buffer_half_float"));
    const hasLegacyHalfFloat = Boolean(
      gl.getExtension("OES_texture_half_float") &&
        gl.getExtension("OES_texture_half_float_linear")
    );
    const supportsHalfFloat = renderer.capabilities.isWebGL2
      ? hasColorFloat || hasColorHalfFloat
      : hasLegacyHalfFloat;

    const rtOptions: THREE.RenderTargetOptions = {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: supportsHalfFloat ? THREE.HalfFloatType : THREE.UnsignedByteType,
      depthBuffer: false,
      stencilBuffer: false,
    };

    let rtA = new THREE.WebGLRenderTarget(simW, simH, rtOptions);
    let rtB = new THREE.WebGLRenderTarget(simW, simH, rtOptions);

    const simScene = new THREE.Scene();
    const mainScene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const planeGeometry = new THREE.PlaneGeometry(2, 2);

    const impulseSlots = Array.from(
      { length: 6 },
      () => new THREE.Vector4(0, 0, 0, 0)
    );

    const simUniforms = {
      uTextureA: { value: rtA.texture },
      uSimResolution: { value: new THREE.Vector2(simW, simH) },
      uDelta: { value: 1.0 },
      uFrame: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uPrevMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uMouseActive: { value: 0.0 },
      uAspect: { value: width / Math.max(1, height) },
      uImpulses: { value: impulseSlots },
    };

    const simMaterial = new THREE.ShaderMaterial({
      uniforms: simUniforms,
      vertexShader: QUAD_VERTEX_SHADER,
      fragmentShader: SIMULATION_FRAGMENT_SHADER,
      depthTest: false,
      depthWrite: false,
    });

    const renderUniforms = {
      uSimulation: { value: rtA.texture },
      uUnderwater: { value: underwaterTexture },
      uPerturbance: { value: 0.105 },
      uIsDark: { value: isDarkRef.current ? 1.0 : 0.0 },
    };

    const renderMaterial = new THREE.ShaderMaterial({
      uniforms: renderUniforms,
      vertexShader: QUAD_VERTEX_SHADER,
      fragmentShader: RENDER_FRAGMENT_SHADER,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    });

    const simMesh = new THREE.Mesh(planeGeometry, simMaterial);
    const mainMesh = new THREE.Mesh(planeGeometry, renderMaterial);
    simScene.add(simMesh);
    mainScene.add(mainMesh);

    const pendingImpulses: QueuedImpulse[] = [
      { uvX: 0.22, uvY: 0.28, radius: 0.045, strength: 0.16 },
      { uvX: 0.78, uvY: 0.72, radius: 0.04, strength: 0.14 },
    ];

    const queueImpulse = (
      clientX: number,
      clientY: number,
      radius: number,
      strength: number
    ) => {
      pendingImpulses.push({
        uvX: clientX / Math.max(1, width),
        uvY: 1.0 - clientY / Math.max(1, height),
        radius,
        strength,
      });
      if (pendingImpulses.length > 18) {
        pendingImpulses.splice(0, pendingImpulses.length - 18);
      }
    };

    let mouseMovedThisFrame = false;
    let hasPrevMouse = false;
    let prevUvX = 0.5;
    let prevUvY = 0.5;
    let currUvX = 0.5;
    let currUvY = 0.5;

    const handlePointerMove = (e: PointerEvent) => {
      if (!enabled || prefersReduced || e.pointerType === "touch") return;
      const nx = e.clientX / Math.max(1, width);
      const ny = 1.0 - e.clientY / Math.max(1, height);
      if (!hasPrevMouse) {
        prevUvX = nx;
        prevUvY = ny;
        hasPrevMouse = true;
      }
      currUvX = nx;
      currUvY = ny;
      mouseMovedThisFrame = true;
    };

    const handlePointerLeave = () => {
      hasPrevMouse = false;
      mouseMovedThisFrame = false;
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (!enabled) return;
      queueImpulse(e.clientX, e.clientY, 0.038, 0.34);
      if (fishActiveRef.current) {
        disturbPondCreatures(pondState, e.clientX, e.clientY);
      }
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      displayDpr = Math.min(window.devicePixelRatio || 1, 1.25);

      renderer.setPixelRatio(displayDpr);
      renderer.setSize(width, height);

      underwaterCanvas.width = Math.max(1, Math.floor(width * underwaterScale));
      underwaterCanvas.height = Math.max(1, Math.floor(height * underwaterScale));
      pondState.width = width;
      pondState.height = height;

      const { simW: nextW, simH: nextH } = calcSimSize(width, height);
      rtA.setSize(nextW, nextH);
      rtB.setSize(nextW, nextH);
      simUniforms.uSimResolution.value.set(nextW, nextH);
      simUniforms.uAspect.value = width / Math.max(1, height);
      simUniforms.uFrame.value = 0;

      if (underwaterCtx) {
        underwaterCtx.setTransform(underwaterScale, 0, 0, underwaterScale, 0, 0);
        renderUnderwaterScene(
          underwaterCtx,
          pondState,
          isDarkRef.current,
          fishActiveRef.current
        );
        underwaterTexture.needsUpdate = true;
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);
    window.addEventListener("resize", handleResize);

    const renderCurrent = () => {
      if (underwaterCtx) {
        underwaterCtx.setTransform(underwaterScale, 0, 0, underwaterScale, 0, 0);
        renderUnderwaterScene(
          underwaterCtx,
          pondState,
          isDarkRef.current,
          fishActiveRef.current
        );
        underwaterTexture.needsUpdate = true;
      }
      renderUniforms.uIsDark.value = isDarkRef.current ? 1.0 : 0.0;
      renderer.setRenderTarget(null);
      renderer.render(mainScene, camera);
    };

    triggerRedrawRef.current = renderCurrent;

    let ambientTimer = 0;
    let lastTime = performance.now();
    let lastFrameTime = 0;
    let rafId = 0;

    const animate = (now: number) => {
      if (document.hidden) {
        lastTime = now;
        rafId = requestAnimationFrame(animate);
        return;
      }

      // Cap pond simulation to ~30fps to cut main-thread CPU & TBT in half
      if (now - lastFrameTime < 31) {
        rafId = requestAnimationFrame(animate);
        return;
      }
      lastFrameTime = now;

      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (enabled && !prefersReduced) {
        ambientTimer += dt;
        if (ambientTimer > 3.2) {
          ambientTimer = 0;
          queueImpulse(
            width * (0.15 + Math.random() * 0.7),
            height * (0.15 + Math.random() * 0.7),
            0.042,
            0.12
          );
        }

        if (fishActiveRef.current) {
          stepPondSimulation(pondState, dt, (kx, ky, strength) => {
            queueImpulse(kx, ky, 0.03, strength * 0.55);
          });

          // Only re-draw & upload underwater CanvasTexture once creatures are active
          if (underwaterCtx) {
            underwaterCtx.setTransform(underwaterScale, 0, 0, underwaterScale, 0, 0);
            renderUnderwaterScene(underwaterCtx, pondState, isDarkRef.current, true);
            underwaterTexture.needsUpdate = true;
          }
        }
      }

      // Feed up to 6 queued splash/wake impulses into shader uniforms
      for (let i = 0; i < 6; i++) {
        const imp = pendingImpulses.shift();
        if (imp) {
          impulseSlots[i].set(imp.uvX, imp.uvY, imp.radius, imp.strength);
        } else {
          impulseSlots[i].set(0, 0, 0, 0);
        }
      }

      if (mouseMovedThisFrame) {
        simUniforms.uPrevMouse.value.set(prevUvX, prevUvY);
        simUniforms.uMouse.value.set(currUvX, currUvY);
        simUniforms.uMouseActive.value = 1.0;
        prevUvX = currUvX;
        prevUvY = currUvY;
        mouseMovedThisFrame = false;
      } else {
        simUniforms.uMouseActive.value = 0.0;
      }

      simUniforms.uDelta.value = clampDelta(dt * 48);

      // Run 2 wave simulation sub-steps per frame so ripples propagate at natural real-world speed
      for (let step = 0; step < 2; step++) {
        if (step === 1) {
          // Only inject discrete impulses & cursor stroke on the first sub-step
          for (let i = 0; i < 6; i++) {
            impulseSlots[i].set(0, 0, 0, 0);
          }
          simUniforms.uMouseActive.value = 0.0;
        }
        simUniforms.uFrame.value += 1;
        simUniforms.uTextureA.value = rtA.texture;
        renderer.setRenderTarget(rtB);
        renderer.render(simScene, camera);

        const temp = rtA;
        rtA = rtB;
        rtB = temp;
      }

      // Pass 2: Final output refracting underwater koi + wave specular
      renderUniforms.uSimulation.value = rtA.texture;
      renderUniforms.uIsDark.value = isDarkRef.current ? 1.0 : 0.0;
      renderer.setRenderTarget(null);
      renderer.render(mainScene, camera);

      if (enabled && !prefersReduced) {
        rafId = requestAnimationFrame(animate);
      }
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      triggerRedrawRef.current = null;
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("mouseleave", handlePointerLeave);
      window.removeEventListener("resize", handleResize);

      pondState.sandBedCanvas = null;
      planeGeometry.dispose();
      simMaterial.dispose();
      renderMaterial.dispose();
      underwaterTexture.dispose();
      rtA.dispose();
      rtB.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [enabled, prefersReduced]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}

function clampDelta(v: number): number {
  return Math.max(0.25, Math.min(0.85, v));
}
