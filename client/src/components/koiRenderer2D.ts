export interface Vec2 {
  x: number;
  y: number;
}

export interface KoiPatch {
  t: number;
  offset: number;
  rx: number;
  ry: number;
  color: string;
}

export interface KoiVariety {
  base: string;
  bellyShade: string;
  finColor: string;
  patches: KoiPatch[];
}

export interface KoiFish {
  spine: Vec2[];
  segmentLen: number;
  length: number;
  maxWidth: number;
  angle: number;
  targetAngle: number;
  speed: number;
  baseSpeed: number;
  swimPhase: number;
  depthAlpha: number;
  variety: KoiVariety;
  wanderTimer: number;
  wakeTimer: number;
  hasEntered: boolean;
}

export interface Minnow {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  phase: number;
}

export interface PondSimulationState {
  width: number;
  height: number;
  kois: KoiFish[];
  minnows: Minnow[];
  schoolCenter: { x: number; y: number; angle: number };
  totalTime: number;
}

const SPINE_COUNT = 14;

// Clean stylized 2D koi varieties matching the reference aesthetic
const KOI_VARIETIES: KoiVariety[] = [
  // Left foreground Kohaku (pearl white + warm burnt-orange markings)
  {
    base: "#f2f1ee",
    bellyShade: "rgba(180, 175, 168, 0.25)",
    finColor: "rgba(232, 232, 230, 0.56)",
    patches: [
      { t: 0.14, offset: 0.05, rx: 0.15, ry: 0.72, color: "#d6682c" },
      { t: 0.34, offset: -0.18, rx: 0.17, ry: 0.75, color: "#cf5e23" },
      { t: 0.54, offset: 0.22, rx: 0.13, ry: 0.68, color: "#d6682c" },
      { t: 0.74, offset: -0.05, rx: 0.09, ry: 0.52, color: "#c8551f" },
    ],
  },
  // Right Tancho (silver-pearl body + crimson crown spot)
  {
    base: "#dedfe2",
    bellyShade: "rgba(130, 134, 142, 0.28)",
    finColor: "rgba(210, 214, 220, 0.5)",
    patches: [
      { t: 0.11, offset: 0, rx: 0.085, ry: 0.62, color: "#c9382b" },
      { t: 0.48, offset: 0.25, rx: 0.08, ry: 0.38, color: "rgba(55, 58, 64, 0.28)" },
    ],
  },
  // Deeper mid-pond Kohaku
  {
    base: "#eceae6",
    bellyShade: "rgba(160, 155, 148, 0.24)",
    finColor: "rgba(220, 218, 214, 0.46)",
    patches: [
      { t: 0.22, offset: -0.12, rx: 0.16, ry: 0.7, color: "#c95826" },
      { t: 0.46, offset: 0.16, rx: 0.14, ry: 0.65, color: "#bd4d1f" },
      { t: 0.66, offset: -0.15, rx: 0.1, ry: 0.52, color: "#c95826" },
    ],
  },
  // Warm cream & muted charcoal accent koi
  {
    base: "#e6e2da",
    bellyShade: "rgba(145, 140, 132, 0.24)",
    finColor: "rgba(214, 210, 204, 0.46)",
    patches: [
      { t: 0.2, offset: 0.15, rx: 0.14, ry: 0.65, color: "#c9622b" },
      { t: 0.42, offset: -0.22, rx: 0.1, ry: 0.55, color: "#32302e" },
      { t: 0.62, offset: 0.1, rx: 0.12, ry: 0.6, color: "#c9622b" },
    ],
  },
];

function normalizeAngle(a: number): number {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function bodyWidthProfile(t: number): number {
  if (t < 0.22) {
    const k = t / 0.22;
    return Math.sin(k * (Math.PI / 2)) * 0.92 + 0.08;
  }
  const k = (t - 0.22) / 0.78;
  return Math.max(0.14, Math.pow(1 - k, 1.35) * 0.96 + 0.04);
}

function createKoi(
  x: number,
  y: number,
  angle: number,
  length: number,
  variety: KoiVariety,
  depthAlpha: number
): KoiFish {
  const segmentLen = length / (SPINE_COUNT - 1);
  const spine: Vec2[] = [];
  for (let i = 0; i < SPINE_COUNT; i++) {
    spine.push({
      x: x - Math.cos(angle) * segmentLen * i,
      y: y - Math.sin(angle) * segmentLen * i,
    });
  }
  const baseSpeed = 34 + Math.random() * 14;
  return {
    spine,
    segmentLen,
    length,
    maxWidth: length * 0.165,
    angle,
    targetAngle: angle,
    speed: baseSpeed,
    baseSpeed,
    swimPhase: Math.random() * Math.PI * 2,
    depthAlpha,
    variety,
    wanderTimer: Math.random() * 3,
    wakeTimer: Math.random() * 0.8,
    hasEntered: false,
  };
}

export function createPondState(width: number, height: number): PondSimulationState {
  const len0 = clamp(width * 0.135, 135, 185);
  const len1 = clamp(width * 0.11, 115, 155);
  const len2 = clamp(width * 0.105, 110, 150);
  const len3 = clamp(width * 0.098, 105, 140);

  // Start each koi's nose just outside the viewport edge (tail trails behind off-screen)
  // so they begin gliding onto the screen immediately after the signature finishes.
  const kois: KoiFish[] = [
    {
      ...createKoi(-28, height * 0.42, -0.14, len0, KOI_VARIETIES[0], 0.92),
      speed: 82,
    },
    {
      ...createKoi(width + 28, height * 0.58, Math.PI + 0.14, len1, KOI_VARIETIES[1], 0.88),
      speed: 78,
    },
    {
      ...createKoi(width * 0.42, height + 28, -Math.PI * 0.46, len2, KOI_VARIETIES[2], 0.52),
      speed: 72,
    },
    {
      ...createKoi(width * 0.72, -28, Math.PI * 0.56, len3, KOI_VARIETIES[3], 0.65),
      speed: 72,
    },
  ];

  // Start tiny minnow school just outside the top-right edge so they glide in cleanly
  const schoolCenter = { x: width + 24, y: height * 0.2, angle: 0.4 };
  const minnows: Minnow[] = Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2;
    const r = 12 + Math.random() * 28;
    return {
      x: schoolCenter.x + Math.cos(a) * r,
      y: schoolCenter.y + Math.sin(a) * r,
      vx: -68 + (Math.random() - 0.5) * 16,
      vy: 18 + (Math.random() - 0.5) * 16,
      length: 9 + Math.random() * 5,
      phase: Math.random() * Math.PI * 2,
    };
  });

  return { width, height, kois, minnows, schoolCenter, totalTime: 0 };
}

export function disturbPondCreatures(
  state: PondSimulationState,
  px: number,
  py: number
) {
  for (const koi of state.kois) {
    const head = koi.spine[0];
    const dx = head.x - px;
    const dy = head.y - py;
    const dist = Math.hypot(dx, dy);
    if (dist < 240 && dist > 1) {
      koi.targetAngle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.45;
      koi.speed = Math.min(135, koi.baseSpeed * 2.5);
    }
  }

  for (const m of state.minnows) {
    const dx = m.x - px;
    const dy = m.y - py;
    const dist = Math.hypot(dx, dy);
    if (dist < 220 && dist > 1) {
      const boost = (1 - dist / 220) * 140;
      m.vx += (dx / dist) * boost;
      m.vy += (dy / dist) * boost;
    }
  }
}

export function stepPondSimulation(
  state: PondSimulationState,
  dt: number,
  onWake?: (x: number, y: number, strength: number) => void
) {
  state.totalTime += dt;
  const { width, height, kois, minnows, schoolCenter } = state;

  for (const koi of kois) {
    const head = koi.spine[0];

    if (koi.hasEntered) {
      koi.wanderTimer -= dt;
      if (koi.wanderTimer <= 0) {
        koi.targetAngle += (Math.random() - 0.5) * 0.9;
        koi.wanderTimer = 1.6 + Math.random() * 2.4;
      }

      const margin = 110;
      let avoidX = 0;
      let avoidY = 0;
      if (head.x < margin) avoidX += (margin - head.x) / margin;
      if (head.x > width - margin) avoidX -= (head.x - (width - margin)) / margin;
      if (head.y < margin) avoidY += (margin - head.y) / margin;
      if (head.y > height - margin) avoidY -= (head.y - (height - margin)) / margin;

      if (avoidX !== 0 || avoidY !== 0) {
        const desired = Math.atan2(avoidY, avoidX);
        const diff = normalizeAngle(desired - koi.targetAngle);
        koi.targetAngle += diff * 0.08;
      }

      koi.speed += (koi.baseSpeed - koi.speed) * Math.min(1, dt * 1.5);
    } else if (
      head.x > 110 &&
      head.x < width - 110 &&
      head.y > 110 &&
      head.y < height - 110
    ) {
      koi.hasEntered = true;
    }

    const angleDiff = normalizeAngle(koi.targetAngle - koi.angle);
    koi.angle = normalizeAngle(koi.angle + angleDiff * Math.min(1, dt * 2.2));

    koi.swimPhase += dt * (2.6 + koi.speed * 0.065);

    head.x += Math.cos(koi.angle) * koi.speed * dt;
    head.y += Math.sin(koi.angle) * koi.speed * dt;

    for (let i = 1; i < SPINE_COUNT; i++) {
      const prev = koi.spine[i - 1];
      const curr = koi.spine[i];
      const dx = curr.x - prev.x;
      const dy = curr.y - prev.y;
      const segAngle = Math.atan2(dy, dx);

      const waveAmp = 0.045 * Math.pow(i / SPINE_COUNT, 1.25);
      const wave = Math.sin(koi.swimPhase - i * 0.52) * waveAmp;
      const finalAngle = segAngle + wave;

      curr.x = prev.x + Math.cos(finalAngle) * koi.segmentLen;
      curr.y = prev.y + Math.sin(finalAngle) * koi.segmentLen;
    }

    if (koi.depthAlpha > 0.75 && onWake) {
      koi.wakeTimer -= dt * (0.8 + (koi.speed / koi.baseSpeed) * 0.6);
      if (koi.wakeTimer <= 0) {
        koi.wakeTimer = 0.75 + Math.random() * 0.65;
        onWake(head.x, head.y, 0.075);
      }
    }
  }

  schoolCenter.angle += dt * 0.24;
  const targetCx =
    width * 0.68 + Math.cos(schoolCenter.angle) * Math.min(180, width * 0.14);
  const targetCy =
    height * 0.26 + Math.sin(schoolCenter.angle * 1.3) * Math.min(120, height * 0.12);
  schoolCenter.x += (targetCx - schoolCenter.x) * dt * 0.7;
  schoolCenter.y += (targetCy - schoolCenter.y) * dt * 0.7;

  for (let i = 0; i < minnows.length; i++) {
    const m = minnows[i];
    let sepX = 0;
    let sepY = 0;

    for (let j = 0; j < minnows.length; j++) {
      if (i === j) continue;
      const other = minnows[j];
      const dx = m.x - other.x;
      const dy = m.y - other.y;
      const d = Math.hypot(dx, dy);
      if (d < 22 && d > 0.1) {
        sepX += (dx / d) * (22 - d) * 1.8;
        sepY += (dy / d) * (22 - d) * 1.8;
      }
    }

    const toCx = schoolCenter.x - m.x;
    const toCy = schoolCenter.y - m.y;
    const swirlX = -toCy * 0.65;
    const swirlY = toCx * 0.65;

    m.vx += (toCx * 0.9 + swirlX + sepX * 3.2) * dt;
    m.vy += (toCy * 0.9 + swirlY + sepY * 3.2) * dt;

    const spd = Math.hypot(m.vx, m.vy);
    if (spd > 125) {
      m.vx = (m.vx / spd) * 125;
      m.vy = (m.vy / spd) * 125;
    } else if (spd < 34 && spd > 0.01) {
      m.vx = (m.vx / spd) * 34;
      m.vy = (m.vy / spd) * 34;
    }

    m.x += m.vx * dt;
    m.y += m.vy * dt;
    m.phase += dt * (6 + spd * 0.08);
  }
}

function drawFin(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  angle: number,
  length: number,
  widthFin: number,
  fill: string
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(length * 0.45, -widthFin, length, -widthFin * 0.25);
  ctx.quadraticCurveTo(length * 0.85, widthFin * 0.55, 0, widthFin * 0.25);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.restore();
}

function drawKoi(ctx: CanvasRenderingContext2D, koi: KoiFish, dark: boolean) {
  const { spine, maxWidth, variety, depthAlpha, swimPhase } = koi;
  const leftPts: Vec2[] = [];
  const rightPts: Vec2[] = [];

  for (let i = 0; i < SPINE_COUNT; i++) {
    const curr = spine[i];
    const prev = spine[Math.max(0, i - 1)];
    const next = spine[Math.min(SPINE_COUNT - 1, i + 1)];
    const tx = next.x - prev.x;
    const ty = next.y - prev.y;
    const len = Math.hypot(tx, ty) || 1;
    const nx = -ty / len;
    const ny = tx / len;

    const t = i / (SPINE_COUNT - 1);
    const w = maxWidth * bodyWidthProfile(t);
    leftPts.push({ x: curr.x + nx * w, y: curr.y + ny * w });
    rightPts.push({ x: curr.x - nx * w, y: curr.y - ny * w });
  }

  const traceBodyPath = (offsetX = 0, offsetY = 0) => {
    ctx.beginPath();
    const head = spine[0];
    ctx.moveTo(leftPts[0].x + offsetX, leftPts[0].y + offsetY);
    for (let i = 1; i < SPINE_COUNT; i++) {
      const prev = leftPts[i - 1];
      const curr = leftPts[i];
      ctx.quadraticCurveTo(
        prev.x + offsetX,
        prev.y + offsetY,
        (prev.x + curr.x) / 2 + offsetX,
        (prev.y + curr.y) / 2 + offsetY
      );
    }
    ctx.lineTo(
      leftPts[SPINE_COUNT - 1].x + offsetX,
      leftPts[SPINE_COUNT - 1].y + offsetY
    );
    ctx.lineTo(
      rightPts[SPINE_COUNT - 1].x + offsetX,
      rightPts[SPINE_COUNT - 1].y + offsetY
    );
    for (let i = SPINE_COUNT - 2; i >= 0; i--) {
      const next = rightPts[i + 1];
      const curr = rightPts[i];
      ctx.quadraticCurveTo(
        next.x + offsetX,
        next.y + offsetY,
        (next.x + curr.x) / 2 + offsetX,
        (next.y + curr.y) / 2 + offsetY
      );
    }
    ctx.quadraticCurveTo(
      head.x + Math.cos(koi.angle) * maxWidth * 0.72 + offsetX,
      head.y + Math.sin(koi.angle) * maxWidth * 0.72 + offsetY,
      leftPts[0].x + offsetX,
      leftPts[0].y + offsetY
    );
    ctx.closePath();
  };

  ctx.save();
  ctx.globalAlpha = dark ? depthAlpha : depthAlpha * 0.85;

  // 1. Soft underwater drop shadow (clean 2D shade)
  traceBodyPath(8, 12);
  ctx.fillStyle = dark ? "rgba(0, 0, 0, 0.38)" : "rgba(30, 27, 24, 0.12)";
  ctx.fill();

  // 2. Smooth translucent pectoral & pelvic fins (no wire ray lines)
  const pecIdx = 3;
  const pecPrev = spine[pecIdx - 1];
  const pecNext = spine[pecIdx + 1];
  const pecDir = Math.atan2(pecNext.y - pecPrev.y, pecNext.x - pecPrev.x);
  const finFlutter = Math.sin(swimPhase) * 0.14;

  drawFin(
    ctx,
    leftPts[pecIdx].x,
    leftPts[pecIdx].y,
    pecDir + Math.PI * 0.36 + finFlutter,
    koi.length * 0.19,
    koi.length * 0.085,
    variety.finColor
  );
  drawFin(
    ctx,
    rightPts[pecIdx].x,
    rightPts[pecIdx].y,
    pecDir - Math.PI * 0.36 - finFlutter,
    koi.length * 0.19,
    -koi.length * 0.085,
    variety.finColor
  );

  const pelIdx = 7;
  const pelDir = Math.atan2(
    spine[pelIdx + 1].y - spine[pelIdx - 1].y,
    spine[pelIdx + 1].x - spine[pelIdx - 1].x
  );
  drawFin(
    ctx,
    leftPts[pelIdx].x,
    leftPts[pelIdx].y,
    pelDir + Math.PI * 0.3 - finFlutter * 0.6,
    koi.length * 0.11,
    koi.length * 0.048,
    variety.finColor
  );
  drawFin(
    ctx,
    rightPts[pelIdx].x,
    rightPts[pelIdx].y,
    pelDir - Math.PI * 0.3 + finFlutter * 0.6,
    koi.length * 0.11,
    -koi.length * 0.048,
    variety.finColor
  );

  // 3. Flowing caudal (tail) fin
  const tailBase = spine[SPINE_COUNT - 1];
  const tailPrev = spine[SPINE_COUNT - 2];
  const tailAngle = Math.atan2(tailBase.y - tailPrev.y, tailBase.x - tailPrev.x);
  const tailWave = Math.sin(swimPhase - SPINE_COUNT * 0.52 - 0.5) * 0.25;
  const tailLen = koi.length * 0.24;
  const tailSpread = koi.length * 0.14;

  ctx.save();
  ctx.translate(tailBase.x, tailBase.y);
  ctx.rotate(tailAngle + tailWave);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(tailLen * 0.5, -tailSpread * 0.9, tailLen, -tailSpread);
  ctx.quadraticCurveTo(tailLen * 0.68, 0, tailLen, tailSpread);
  ctx.quadraticCurveTo(tailLen * 0.5, tailSpread * 0.9, 0, 0);
  ctx.closePath();
  ctx.fillStyle = variety.finColor;
  ctx.fill();
  ctx.restore();

  // 4. Clean 2D Koi body + clipped color patches + soft dorsal shade
  traceBodyPath();
  ctx.fillStyle = variety.base;
  ctx.fill();

  ctx.save();
  traceBodyPath();
  ctx.clip();

  for (const patch of variety.patches) {
    const idxFloat = patch.t * (SPINE_COUNT - 1);
    const i0 = Math.min(SPINE_COUNT - 2, Math.floor(idxFloat));
    const frac = idxFloat - i0;
    const p0 = spine[i0];
    const p1 = spine[i0 + 1];
    const px = p0.x + (p1.x - p0.x) * frac;
    const py = p0.y + (p1.y - p0.y) * frac;
    const segAngle = Math.atan2(p1.y - p0.y, p1.x - p0.x);
    const nx = -Math.sin(segAngle);
    const ny = Math.cos(segAngle);
    const localW = maxWidth * bodyWidthProfile(patch.t);

    ctx.save();
    ctx.translate(
      px + nx * localW * patch.offset,
      py + ny * localW * patch.offset
    );
    ctx.rotate(segAngle);
    ctx.beginPath();
    ctx.ellipse(
      0,
      0,
      koi.length * patch.rx,
      localW * patch.ry,
      0,
      0,
      Math.PI * 2
    );
    ctx.fillStyle = patch.color;
    ctx.fill();
    ctx.restore();
  }

  // Soft longitudinal shade for subtle volume
  ctx.beginPath();
  ctx.moveTo(spine[1].x, spine[1].y);
  for (let i = 2; i < SPINE_COUNT - 1; i++) {
    ctx.lineTo(spine[i].x, spine[i].y);
  }
  ctx.strokeStyle = variety.bellyShade;
  ctx.lineWidth = maxWidth * 0.45;
  ctx.lineCap = "round";
  ctx.stroke();

  ctx.restore();

  // 5. Delicate dorsal highlight
  ctx.beginPath();
  ctx.moveTo(spine[4].x, spine[4].y);
  for (let i = 5; i <= 9; i++) {
    ctx.lineTo(spine[i].x, spine[i].y);
  }
  ctx.strokeStyle = "rgba(255, 255, 255, 0.35)";
  ctx.lineWidth = Math.max(1.5, maxWidth * 0.14);
  ctx.lineCap = "round";
  ctx.stroke();

  // 6. Small dark eyes near snout
  const eyeBase = spine[1];
  const eyeDir = Math.atan2(spine[2].y - spine[0].y, spine[2].x - spine[0].x);
  const enx = -Math.sin(eyeDir);
  const eny = Math.cos(eyeDir);
  const eyeOffset = maxWidth * bodyWidthProfile(0.08) * 0.72;
  const eyeR = Math.max(1.6, maxWidth * 0.085);

  ctx.fillStyle = "#191817";
  ctx.beginPath();
  ctx.arc(eyeBase.x + enx * eyeOffset, eyeBase.y + eny * eyeOffset, eyeR, 0, Math.PI * 2);
  ctx.arc(eyeBase.x - enx * eyeOffset, eyeBase.y - eny * eyeOffset, eyeR, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function renderUnderwaterScene(
  ctx: CanvasRenderingContext2D,
  state: PondSimulationState,
  dark: boolean,
  showCreatures = true
) {
  const { width, height, kois, minnows } = state;

  const bgGrad = ctx.createRadialGradient(
    width * 0.5,
    height * 0.45,
    Math.min(width, height) * 0.1,
    width * 0.5,
    height * 0.5,
    Math.max(width, height) * 0.75
  );
  if (dark) {
    bgGrad.addColorStop(0, "#17181b");
    bgGrad.addColorStop(0.6, "#121316");
    bgGrad.addColorStop(1, "#0d0e10");
  } else {
    bgGrad.addColorStop(0, "#faf7f2");
    bgGrad.addColorStop(0.65, "#f5f0e6");
    bgGrad.addColorStop(1, "#ede5d7");
  }
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  if (!showCreatures) {
    return;
  }

  // Tiny schooling minnows
  for (const m of minnows) {
    const angle = Math.atan2(m.vy, m.vx);
    const tailWiggle = Math.sin(m.phase) * 2.2;
    ctx.save();
    ctx.translate(m.x, m.y);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(m.length * 0.5, 0);
    ctx.quadraticCurveTo(0, -m.length * 0.2, -m.length * 0.5, tailWiggle);
    ctx.quadraticCurveTo(0, m.length * 0.2, m.length * 0.5, 0);
    ctx.fillStyle = dark
      ? "rgba(210, 214, 220, 0.36)"
      : "rgba(55, 50, 44, 0.24)";
    ctx.fill();
    ctx.restore();
  }

  // Depth-sorted stylized 2D Koi
  const sortedKoi = [...kois].sort((a, b) => a.depthAlpha - b.depthAlpha);
  for (const koi of sortedKoi) {
    drawKoi(ctx, koi, dark);
  }
}
