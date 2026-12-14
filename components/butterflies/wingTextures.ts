import * as THREE from 'three';

type Vec2Tuple = [number, number];

function createPRNG(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function traceForewing(ctx: CanvasRenderingContext2D, S: number) {
  ctx.beginPath();
  ctx.moveTo(0.01 * S, 0.48 * S);
  ctx.bezierCurveTo(0.18 * S, 0.24 * S, 0.56 * S, 0.04 * S, 0.91 * S, 0.09 * S);
  ctx.bezierCurveTo(0.98 * S, 0.11 * S, 0.99 * S, 0.20 * S, 0.94 * S, 0.29 * S);
  ctx.bezierCurveTo(0.89 * S, 0.37 * S, 0.85 * S, 0.44 * S, 0.78 * S, 0.50 * S);
  ctx.bezierCurveTo(0.71 * S, 0.55 * S, 0.56 * S, 0.59 * S, 0.36 * S, 0.57 * S);
  ctx.bezierCurveTo(0.19 * S, 0.56 * S, 0.08 * S, 0.54 * S, 0.01 * S, 0.52 * S);
  ctx.closePath();
}

function traceHindwing(ctx: CanvasRenderingContext2D, S: number) {
  ctx.beginPath();
  ctx.moveTo(0.01 * S, 0.50 * S);
  ctx.bezierCurveTo(0.22 * S, 0.48 * S, 0.56 * S, 0.51 * S, 0.67 * S, 0.61 * S);
  ctx.bezierCurveTo(0.72 * S, 0.68 * S, 0.67 * S, 0.77 * S, 0.56 * S, 0.82 * S);
  ctx.bezierCurveTo(0.51 * S, 0.85 * S, 0.54 * S, 0.94 * S, 0.48 * S, 0.97 * S);
  ctx.bezierCurveTo(0.43 * S, 0.97 * S, 0.43 * S, 0.87 * S, 0.37 * S, 0.86 * S);
  ctx.bezierCurveTo(0.24 * S, 0.89 * S, 0.10 * S, 0.80 * S, 0.05 * S, 0.68 * S);
  ctx.bezierCurveTo(0.02 * S, 0.60 * S, 0.01 * S, 0.55 * S, 0.01 * S, 0.50 * S);
  ctx.closePath();
}

function evalCubic(pts: [Vec2Tuple, Vec2Tuple, Vec2Tuple, Vec2Tuple], t: number): Vec2Tuple {
  const [p0, p1, p2, p3] = pts;
  const u = 1 - t;
  return [
    u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
    u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
  ];
}

export function createBiologicalWingTexture(size = 1024): THREE.CanvasTexture {
  const S = size;
  const rand = createPRNG(92741);

  const alphaCanvas = document.createElement('canvas');
  alphaCanvas.width = S;
  alphaCanvas.height = S;
  const aCtx = alphaCanvas.getContext('2d')!;
  aCtx.fillStyle = '#000000';
  aCtx.fillRect(0, 0, S, S);
  aCtx.fillStyle = '#ffffff';
  traceHindwing(aCtx, S);
  aCtx.fill();
  traceForewing(aCtx, S);
  aCtx.fill();

  const glowCanvas = document.createElement('canvas');
  glowCanvas.width = S;
  glowCanvas.height = S;
  const gCtx = glowCanvas.getContext('2d')!;
  gCtx.fillStyle = '#000000';
  gCtx.fillRect(0, 0, S, S);

  function paintLuminousInterior(
    traceFn: (ctx: CanvasRenderingContext2D, s: number) => void,
    cx: number,
    cy: number,
    rOuter: number,
  ) {
    gCtx.save();
    traceFn(gCtx, S);
    gCtx.clip();

    const grad = gCtx.createRadialGradient(cx * S, cy * S, 0.03 * S, cx * S, cy * S, rOuter * S);
    grad.addColorStop(0.0, 'rgba(70,70,70,1)');
    grad.addColorStop(0.18, 'rgba(185,185,185,1)');
    grad.addColorStop(0.56, 'rgba(248,248,248,1)');
    grad.addColorStop(0.76, 'rgba(165,165,165,1)');
    grad.addColorStop(0.89, 'rgba(28,28,28,1)');
    grad.addColorStop(1.0, 'rgba(16,16,16,1)');
    gCtx.fillStyle = grad;
    gCtx.fillRect(0, 0, S, S);

    for (let b = 0; b < 5; b++) {
      const rr = (0.24 + b * 0.13) * S;
      gCtx.strokeStyle = b % 2 === 0 ? 'rgba(255,255,255,0.18)' : 'rgba(40,40,40,0.16)';
      gCtx.lineWidth = (0.045 - b * 0.004) * S;
      gCtx.beginPath();
      gCtx.arc(cx * S, cy * S, rr, -Math.PI, Math.PI);
      gCtx.stroke();
    }

    for (let i = 0; i < 3600; i++) {
      const px = rand() * S;
      const py = rand() * S;
      const bright = rand() > 0.35 ? 255 : 40;
      const al = 0.04 + rand() * 0.14;
      gCtx.fillStyle = `rgba(${bright},${bright},${bright},${al})`;
      gCtx.fillRect(px, py, 2.2, 2.2);
    }

    gCtx.restore();
  }

  paintLuminousInterior(traceHindwing, 0.12, 0.56, 0.62);
  paintLuminousInterior(traceForewing, 0.16, 0.45, 0.86);

  const marginalSpots: [number, number, number][] = [
    [0.86, 0.15, 0.022], [0.89, 0.22, 0.021], [0.84, 0.29, 0.020],
    [0.79, 0.36, 0.019], [0.73, 0.42, 0.018], [0.66, 0.47, 0.016],
    [0.74, 0.18, 0.028], [0.70, 0.26, 0.025], [0.64, 0.34, 0.022],
    [0.59, 0.62, 0.019], [0.60, 0.70, 0.021], [0.53, 0.77, 0.022],
    [0.41, 0.80, 0.020], [0.27, 0.80, 0.018], [0.16, 0.73, 0.016],
    [0.47, 0.90, 0.013],
  ];

  for (const [sx, sy, sr] of marginalSpots) {
    const sg = gCtx.createRadialGradient(sx * S, sy * S, 0, sx * S, sy * S, sr * S * 1.45);
    sg.addColorStop(0.0, 'rgba(255,255,255,0.98)');
    sg.addColorStop(0.45, 'rgba(230,230,230,0.72)');
    sg.addColorStop(1.0, 'rgba(255,255,255,0.0)');
    gCtx.fillStyle = sg;
    gCtx.beginPath();
    gCtx.arc(sx * S, sy * S, sr * S * 1.45, 0, Math.PI * 2);
    gCtx.fill();
  }

  const veinCanvas = document.createElement('canvas');
  veinCanvas.width = S;
  veinCanvas.height = S;
  const vCtx = veinCanvas.getContext('2d')!;
  vCtx.fillStyle = '#000000';
  vCtx.fillRect(0, 0, S, S);

  function drawCurvedVein(
    pts: [Vec2Tuple, Vec2Tuple, Vec2Tuple, Vec2Tuple],
    widthStart: number,
    widthEnd: number,
  ) {
    vCtx.strokeStyle = 'rgba(255,255,255,0.92)';
    vCtx.lineCap = 'round';
    const steps = 24;
    for (let i = 0; i < steps; i++) {
      const t0 = i / steps;
      const t1 = (i + 1) / steps;
      const p0 = evalCubic(pts, t0);
      const p1 = evalCubic(pts, t1);
      vCtx.lineWidth = (widthStart * (1 - t0) + widthEnd * t0) * S;
      vCtx.beginPath();
      vCtx.moveTo(p0[0] * S, p0[1] * S);
      vCtx.lineTo(p1[0] * S, p1[1] * S);
      vCtx.stroke();
    }
  }

  const foreVeins: [Vec2Tuple, Vec2Tuple, Vec2Tuple, Vec2Tuple][] = [
    [[0.02, 0.48], [0.22, 0.28], [0.54, 0.09], [0.92, 0.11]],
    [[0.02, 0.48], [0.18, 0.36], [0.38, 0.25], [0.56, 0.24]],
    [[0.02, 0.50], [0.20, 0.45], [0.38, 0.39], [0.54, 0.35]],
    [[0.56, 0.24], [0.57, 0.29], [0.56, 0.32], [0.54, 0.35]],
    [[0.50, 0.24], [0.66, 0.16], [0.80, 0.13], [0.95, 0.16]],
    [[0.56, 0.24], [0.71, 0.21], [0.83, 0.21], [0.94, 0.25]],
    [[0.56, 0.28], [0.71, 0.28], [0.81, 0.30], [0.90, 0.34]],
    [[0.55, 0.32], [0.68, 0.35], [0.78, 0.38], [0.85, 0.43]],
    [[0.54, 0.35], [0.65, 0.41], [0.73, 0.46], [0.79, 0.50]],
    [[0.36, 0.42], [0.50, 0.48], [0.61, 0.52], [0.70, 0.54]],
    [[0.04, 0.51], [0.22, 0.54], [0.40, 0.56], [0.58, 0.57]],
  ];

  const hindVeins: [Vec2Tuple, Vec2Tuple, Vec2Tuple, Vec2Tuple][] = [
    [[0.02, 0.51], [0.22, 0.53], [0.46, 0.55], [0.67, 0.62]],
    [[0.02, 0.52], [0.20, 0.58], [0.35, 0.62], [0.43, 0.67]],
    [[0.43, 0.67], [0.53, 0.66], [0.61, 0.68], [0.68, 0.72]],
    [[0.43, 0.67], [0.51, 0.73], [0.56, 0.77], [0.60, 0.81]],
    [[0.38, 0.66], [0.43, 0.76], [0.46, 0.86], [0.48, 0.96]],
    [[0.26, 0.62], [0.30, 0.72], [0.33, 0.79], [0.36, 0.86]],
    [[0.14, 0.58], [0.17, 0.69], [0.20, 0.77], [0.24, 0.85]],
    [[0.06, 0.55], [0.07, 0.64], [0.09, 0.72], [0.12, 0.78]],
  ];

  for (const pts of foreVeins) drawCurvedVein(pts, 0.0085, 0.0032);
  for (const pts of hindVeins) drawCurvedVein(pts, 0.0075, 0.0028);

  vCtx.save();
  vCtx.strokeStyle = 'rgba(255,255,255,0.72)';
  vCtx.lineWidth = 0.026 * S;
  traceHindwing(vCtx, S);
  vCtx.stroke();
  traceForewing(vCtx, S);
  vCtx.stroke();
  vCtx.restore();

  const packedCanvas = document.createElement('canvas');
  packedCanvas.width = S;
  packedCanvas.height = S;
  const pCtx = packedCanvas.getContext('2d')!;

  const aData = aCtx.getImageData(0, 0, S, S).data;
  const gData = gCtx.getImageData(0, 0, S, S).data;
  const vData = vCtx.getImageData(0, 0, S, S).data;
  const outImg = pCtx.createImageData(S, S);
  const out = outImg.data;

  for (let i = 0; i < S * S; i++) {
    const idx = i * 4;
    out[idx] = aData[idx];
    out[idx + 1] = gData[idx];
    out[idx + 2] = vData[idx];
    out[idx + 3] = 255;
  }
  pCtx.putImageData(outImg, 0, 0);

  const texture = new THREE.CanvasTexture(packedCanvas);
  texture.anisotropy = 8;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;

  return texture;
}
