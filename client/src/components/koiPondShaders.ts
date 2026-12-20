export const QUAD_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

/**
 * Real-Time 2D Wave-Equation Ping-Pong Simulation (jquery.ripples-inspired parameters).
 * Tuned for brisk, natural real-world ripple propagation & clean decay (no slow-motion).
 */
export const SIMULATION_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform sampler2D uTextureA;
  uniform vec2 uSimResolution;
  uniform float uDelta;
  uniform int uFrame;
  uniform vec2 uMouse;
  uniform vec2 uPrevMouse;
  uniform float uMouseActive;
  uniform float uAspect;
  uniform vec4 uImpulses[6];

  varying vec2 vUv;

  float distToSegment(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a;
    vec2 ba = b - a;
    float denom = dot(ba, ba);
    float h = denom > 0.000001 ? clamp(dot(pa, ba) / denom, 0.0, 1.0) : 0.0;
    vec2 diff = pa - ba * h;
    diff.x *= uAspect;
    return length(diff);
  }

  float sampleP(vec2 uv) {
    return texture2D(uTextureA, clamp(uv, 0.002, 0.998)).x;
  }

  void main() {
    if (uFrame <= 1) {
      gl_FragColor = vec4(0.0);
      return;
    }

    vec2 t = 1.0 / uSimResolution;
    vec4 current = texture2D(uTextureA, vUv);
    float pVal = current.x;
    float pVel = current.y;

    // 9-point isotropic stencil for clean circular rings
    float pR  = sampleP(vUv + vec2( t.x,  0.0));
    float pL  = sampleP(vUv + vec2(-t.x,  0.0));
    float pU  = sampleP(vUv + vec2( 0.0,  t.y));
    float pD  = sampleP(vUv + vec2( 0.0, -t.y));
    float pRU = sampleP(vUv + vec2( t.x,  t.y));
    float pLU = sampleP(vUv + vec2(-t.x,  t.y));
    float pRD = sampleP(vUv + vec2( t.x, -t.y));
    float pLD = sampleP(vUv + vec2(-t.x, -t.y));

    float avgNeighbor =
      0.20 * (pR + pL + pU + pD) +
      0.05 * (pRU + pLU + pRD + pLD);

    // Wave propagation step (run in 2 sub-steps per frame for real-world ripple velocity)
    float dt = clamp(uDelta, 0.25, 0.85);
    pVel += dt * (avgNeighbor - pVal);
    pVal += dt * pVel;

    // Real-world water damping so ripples dissipate cleanly in ~1.5-2s instead of lingering
    pVal = mix(pVal, avgNeighbor, 0.015);
    pVel -= 0.006 * dt * pVal;
    pVel *= 1.0 - 0.026 * dt;
    pVal *= 1.0 - 0.015 * dt;

    // Instant, responsive cursor drop along mouse move segment (dropRadius ~ 20px)
    if (uMouseActive > 0.5) {
      float d = distToSegment(vUv, uPrevMouse, uMouse);
      float dropRadius = 0.024;
      if (d < dropRadius) {
        float falloff = 1.0 - d / dropRadius;
        float smoothDrop = falloff * falloff * (3.0 - 2.0 * falloff);
        pVal += smoothDrop * 0.13;
      }
    }

    // Click splashes & subtle koi swim wakes
    for (int i = 0; i < 6; i++) {
      vec4 imp = uImpulses[i];
      if (abs(imp.w) > 0.0001 && imp.z > 0.0001) {
        vec2 diff = vUv - imp.xy;
        diff.x *= uAspect;
        float dist = length(diff);
        if (dist < imp.z) {
          float f = 1.0 - dist / imp.z;
          float smoothImp = f * f * (3.0 - 2.0 * f);
          pVal += smoothImp * imp.w;
        }
      }
    }

    pVal = clamp(pVal, -0.8, 0.8);
    pVel = clamp(pVel, -0.8, 0.8);

    float gradX = ((pR - pL) * 0.65 + (pRU - pLU + pRD - pLD) * 0.175);
    float gradY = ((pU - pD) * 0.65 + (pRU - pRD + pLU - pLD) * 0.175);

    gl_FragColor = vec4(pVal, pVel, gradX, gradY);
  }
`;

/**
 * Water Surface Refraction & Specular Render Shader (perturbance-driven).
 */
export const RENDER_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform sampler2D uSimulation;
  uniform sampler2D uUnderwater;
  uniform float uPerturbance;
  uniform float uIsDark;

  varying vec2 vUv;

  void main() {
    vec4 sim = texture2D(uSimulation, vUv);
    vec2 grad = sim.zw;

    // Refract underwater koi & pond bed cleanly via perturbance
    vec2 distortedUv = clamp(vUv + grad * uPerturbance, 0.001, 0.999);
    vec3 refractedColor = texture2D(uUnderwater, distortedUv).rgb;

    // Subtle crisp water surface specular along wave crests
    vec3 normal = normalize(vec3(-grad.x * 2.6, -grad.y * 2.6, 0.34));
    vec3 lightDir = normalize(vec3(-0.30, 0.48, 0.82));
    float spec = pow(max(dot(normal, lightDir), 0.0), 26.0);

    vec3 specColor = uIsDark > 0.5
      ? vec3(0.80, 0.86, 0.92)
      : vec3(1.0, 0.99, 0.95);

    float specIntensity = uIsDark > 0.5 ? 0.19 : 0.18;
    // Subtle sunlit wave-trough shadow over warm light-mode sand
    float lightTrough = uIsDark > 0.5
      ? 0.0
      : clamp((grad.x - grad.y) * 0.14, -0.045, 0.035);
    vec3 finalColor = refractedColor + specColor * spec * specIntensity - lightTrough;

    gl_FragColor = vec4(finalColor, 1.0);
  }
`;
