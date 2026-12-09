// Texturas pintadas em Canvas2D (textures.md): manchas largas e planas, juntas/rachaduras como tinta escura suave,
// nada de ruído fino. Todas determinísticas.
import * as THREE from "three";

const R = (s: number) => { let x = s * 9301 + 49297; return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; }; };
export const ctex = (w: number, h: number, paint: (g: CanvasRenderingContext2D) => void, repeat = 1) => {
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
  paint(cv.getContext("2d")!);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat);
  return t;
};
const patches = (g: CanvasRenderingContext2D, w: number, h: number, cols: string[], n: number, rmin: number, rmax: number, seed: number, alpha = 0.5) => {
  const r = R(seed);
  for (let i = 0; i < n; i++) {
    const x = r() * w, y = r() * h, rr = rmin + r() * (rmax - rmin);
    g.globalAlpha = alpha * (0.4 + 0.6 * r()); g.fillStyle = cols[Math.floor(r() * cols.length)];
    for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) { g.beginPath(); g.ellipse(x + dx, y + dy, rr, rr * (0.5 + r() * 0.5), r() * 3, 0, Math.PI * 2); g.fill(); }
  }
  g.globalAlpha = 1;
};

/** terra seca do platô; rachaduras = 0..1 (seca severa no C2) */
export const terra = (rach = 0.5, seed = 1) => ctex(1024, 1024, (g) => {
  g.fillStyle = "#d6b27e"; g.fillRect(0, 0, 1024, 1024);
  patches(g, 1024, 1024, ["#e2c290", "#c9a06a", "#dcb983", "#c4975f"], 70, 60, 200, seed, 0.55);
  patches(g, 1024, 1024, ["#b98c58", "#e8cc9c"], 140, 6, 22, seed + 3, 0.5);
  if (rach > 0) {
    const r = R(seed + 7);
    g.strokeStyle = "#7a5634"; g.lineCap = "round";
    for (let i = 0; i < 70 * rach; i++) {
      let x = r() * 1024, y = r() * 1024, a = r() * Math.PI * 2;
      g.lineWidth = 2 + r() * 3; g.globalAlpha = 0.55; g.beginPath(); g.moveTo(x, y);
      for (let j = 0; j < 6; j++) { a += (r() - 0.5) * 1.4; x += Math.cos(a) * 30; y += Math.sin(a) * 30; g.lineTo(x, y); }
      g.stroke();
    }
    g.globalAlpha = 1;
  }
}, 1);

export const calcario = (seed = 2) => ctex(512, 512, (g) => {
  g.fillStyle = "#d9c9a6"; g.fillRect(0, 0, 512, 512);
  patches(g, 512, 512, ["#e8dcc0", "#c8b48e", "#d2c09c", "#bfa882"], 40, 30, 110, seed, 0.6);
  patches(g, 512, 512, ["#a8916c", "#efe6d2"], 60, 4, 14, seed + 1, 0.5);
}, 1);

export const pedraAltar = (seed = 3) => ctex(512, 512, (g) => {
  g.fillStyle = "#c8b896"; g.fillRect(0, 0, 512, 512);
  patches(g, 512, 512, ["#d8caa8", "#b4a27e", "#c2b08a"], 30, 40, 120, seed, 0.6);
  g.strokeStyle = "#8a7656"; g.lineWidth = 4; g.globalAlpha = 0.5;
  for (let y = 0; y < 512; y += 128) { g.beginPath(); g.moveTo(0, y + 64); g.lineTo(512, y + 60); g.stroke(); }
  g.globalAlpha = 1;
}, 1);

export const madeira = (seed = 4) => ctex(256, 512, (g) => {
  g.fillStyle = "#9a6a3e"; g.fillRect(0, 0, 256, 512);
  const r = R(seed);
  for (let i = 0; i < 18; i++) { g.strokeStyle = r() > 0.5 ? "#7a5030" : "#b58456"; g.lineWidth = 3 + r() * 5; g.globalAlpha = 0.6; g.beginPath(); const x = r() * 256; g.moveTo(x, 0); g.bezierCurveTo(x + 10, 170, x - 10, 340, x + 4, 512); g.stroke(); }
  g.globalAlpha = 1;
}, 1);

export const montanha = (seed = 5) => ctex(512, 512, (g) => {
  g.fillStyle = "#b99a74"; g.fillRect(0, 0, 512, 512);
  patches(g, 512, 512, ["#8f8a5a", "#a8a070", "#c4a67c", "#9c7e5e"], 60, 20, 80, seed, 0.55);
}, 2);

export const mar = () => ctex(512, 512, (g) => {
  g.fillStyle = "#2f7fbf"; g.fillRect(0, 0, 512, 512);
  const r = R(9);
  g.strokeStyle = "#8fd0ee"; g.globalAlpha = 0.5;
  for (let i = 0; i < 60; i++) { const x = r() * 512, y = r() * 512; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 20 + r() * 30, y); g.stroke(); }
  g.globalAlpha = 1;
}, 6);
