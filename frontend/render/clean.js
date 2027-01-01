// Takes the grain off one light's picture, guided by what the surfaces are (their color and the way they face), keeping
// textures sharp. It runs in a worker, so it can't use anything from outside: everything it needs comes in `job`.
export function clean({ crest, src, albedo, normal, rect, full }) {
  const [FW, FH] = full, [RX, RY, W, H] = rect, N = W * H, E = 0.03;
  const part = (f) => { const out = new Float32Array(N * 4); for (let y = 0; y < H; y += 1) out.set(f.subarray(((y + RY) * FW + RX) * 4, ((y + RY) * FW + RX + W) * 4), y * W * 4); return out; };
  const al = part(albedo), no = part(normal);
  let c = new Float32Array(N * 3), o = new Float32Array(N * 3); const A = new Float32Array(N * 3), M = new Float32Array(N * 3);
  for (let i = 0; i < N; i += 1) for (let k = 0; k < 3; k += 1) { A[i * 3 + k] = Math.max(0, al[i * 4 + k]) + E; M[i * 3 + k] = no[i * 4 + k]; const v = src[i * 4 + k]; c[i * 3 + k] = Number.isFinite(v) ? Math.max(0, v) / A[i * 3 + k] : 0; }
  // Lone sparks: a pixel far brighter than all around it comes down to the third brightest neighbour.
  { const L = new Float32Array(N), v = new Float32Array(8); for (let i = 0; i < N; i += 1) L[i] = c[i * 3] + c[i * 3 + 1] + c[i * 3 + 2];
    for (let y = 1; y < H - 1; y += 1) for (let x = 1; x < W - 1; x += 1) { const i = y * W + x; v[0] = L[i - 1]; v[1] = L[i + 1]; v[2] = L[i - W]; v[3] = L[i + W]; v[4] = L[i - W - 1]; v[5] = L[i - W + 1]; v[6] = L[i + W - 1]; v[7] = L[i + W + 1]; v.sort(); if (L[i] > v[5] * 1.6 + 1e-5) { const s = (v[5] + 1e-6) / L[i]; for (let k = 0; k < 3; k += 1) c[i * 3 + k] *= s; } } }
  const ker = [1 / 16, 1 / 4, 3 / 8, 1 / 4, 1 / 16], l = new Float32Array(N);
  const box = (f) => { const t = new Float32Array(N), u = new Float32Array(N), r = 3; for (let y = 0; y < H; y += 1) { let s = 0, n = 0; for (let x = -r; x < W; x += 1) { if (x + r < W) { s += f[y * W + x + r]; n += 1; } if (x - r - 1 >= 0) { s -= f[y * W + x - r - 1]; n -= 1; } if (x >= 0) t[y * W + x] = s / n; } } for (let x = 0; x < W; x += 1) { let s = 0, n = 0; for (let y = -r; y < H; y += 1) { if (y + r < H) { s += t[(y + r) * W + x]; n += 1; } if (y - r - 1 >= 0) { s -= t[(y - r - 1) * W + x]; n -= 1; } if (y >= 0) u[y * W + x] = s / n; } } return u; };
  for (let pass = 0; pass < 5; pass += 1) {
    const st = 1 << pass; for (let i = 0; i < N; i += 1) l[i] = Math.cbrt((c[i * 3] + c[i * 3 + 1] + c[i * 3 + 2]) / 3);
    // How grainy it is here: the difference from pixel to pixel, not the slow changes of a shadow.
    const g = new Float32Array(N); for (let i = 1; i < N - 1; i += 1) g[i] = Math.abs(l[i] * 2 - l[i - 1] - l[i + 1]) * 0.41; const vr = box(g);
    // At first a point is told by the mean of what is right around it on the same surface: by itself, one that no light
    // happened to reach would look like a detail worth keeping, and stay as a black dot.
    const q = pass > 1 ? l : new Float32Array(N); if (q !== l) for (let y = 0; y < H; y += 1) for (let x = 0; x < W; x += 1) { const i = y * W + x, i3 = i * 3; let s = 0, ws = 0; for (let dy = -1; dy <= 1; dy += 1) for (let dx = -1; dx <= 1; dx += 1) { const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue; const j = yy * W + xx, j3 = j * 3, n0 = M[i3] - M[j3], n1 = M[i3 + 1] - M[j3 + 1], n2 = M[i3 + 2] - M[j3 + 2], a0 = A[i3] - A[j3], a1 = A[i3 + 1] - A[j3 + 1], a2 = A[i3 + 2] - A[j3 + 2], w = Math.exp(-(n0 * n0 + n1 * n1 + n2 * n2) * 45 - (a0 * a0 + a1 * a1 + a2 * a2) * 14); s += (c[j3] + c[j3 + 1] + c[j3 + 2]) * w; ws += w; } q[i] = Math.cbrt(s / ws / 3); }
    for (let y = 0; y < H; y += 1) for (let x = 0; x < W; x += 1) {
      const i = y * W + x, i3 = i * 3; let r = 0, gg = 0, b = 0, ws = 0; const sl = 1 / (2.2 * vr[i] + 0.004);
      for (let dy = -2; dy <= 2; dy += 1) { const yy = y + dy * st; if (yy < 0 || yy >= H) continue; for (let dx = -2; dx <= 2; dx += 1) { const xx = x + dx * st; if (xx < 0 || xx >= W) continue; const j = yy * W + xx, j3 = j * 3;
        const n0 = M[i3] - M[j3], n1 = M[i3 + 1] - M[j3 + 1], n2 = M[i3 + 2] - M[j3 + 2], a0 = A[i3] - A[j3], a1 = A[i3 + 1] - A[j3 + 1], a2 = A[i3 + 2] - A[j3 + 2], dl = (q[i] - q[j]) * sl;
        const w = ker[dx + 2] * ker[dy + 2] * Math.exp(-(n0 * n0 + n1 * n1 + n2 * n2) * 45 - (a0 * a0 + a1 * a1 + a2 * a2) * 14 - dl * dl); r += c[j3] * w; gg += c[j3 + 1] * w; b += c[j3 + 2] * w; ws += w; } }
      o[i3] = r / ws; o[i3 + 1] = gg / ws; o[i3 + 2] = b / ws;
    }
    [c, o] = [o, c];
  }
  // Where the lamp's part of the picture ends inside it, the light fades out.
  for (let y = 0; y < H; y += 1) for (let x = 0; x < W; x += 1) { let e = 1; if (RX > 0) e = Math.min(e, x / 60); if (RX + W < FW) e = Math.min(e, (W - 1 - x) / 60); if (RY > 0) e = Math.min(e, y / 60); if (RY + H < FH) e = Math.min(e, (H - 1 - y) / 60); e = e * e * (3 - 2 * e); const i = (y * W + x) * 3; for (let k = 0; k < 3; k += 1) c[i + k] *= A[i + k] * e; }
  // The light of the open ground, far from the house: what a shadow is measured against.
  let ground = 0; if (W === FW && H === FH) for (const [x0, y0] of [[8, 8], [W - 40, 8], [8, H - 40], [W - 40, H - 40]]) { let s = 0; for (let y = 0; y < 32; y += 1) for (let x = 0; x < 32; x += 1) { const i = ((y0 + y) * W + x0 + x) * 3; s += c[i] * 0.2126 + c[i + 1] * 0.7152 + c[i + 2] * 0.0722; } ground = Math.max(ground, s / 1024); }
  const sample = []; for (let i = 0; i < N; i += 41) sample.push(Math.max(c[i * 3], c[i * 3 + 1], c[i * 3 + 2])); sample.sort((a, b) => a - b);
  let most = 1e-4; if (crest) for (let i = 0; i < c.length; i += 1) most = Math.max(most, c[i]);
  // `crest`: what is this bright stays so however small it is, such as the windows of a street at night.
  const wide = Math.max(sample[Math.floor(sample.length * 0.9985)] * 2.2, 1e-4), top = crest ? Math.min(most, Math.max(wide, crest)) : Math.min(sample[sample.length - 1] || 1e-4, wide);
  const out = new Uint8ClampedArray(N * 4); for (let i = 0; i < N; i += 1) { for (let k = 0; k < 3; k += 1) out[i * 4 + k] = 255 * Math.pow(Math.min(1, c[i * 3 + k] / top), 1 / 2.6) + (Math.random() - 0.5); out[i * 4 + 3] = 255; }
  return { out, top, ground };
}
