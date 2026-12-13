// Riscos de luz (rastros, faíscas, estrelas de impacto, linhas de velocidade): cada risco é um segmento A→B no mundo
// desenhado como fita voltada para a câmera, larga em A (cabeça) e fina em B (cauda), cor HDR aditiva (acende o bloom).
// Função pura do que for adicionado no quadro (begin/add/end como Particulas). Camada NOINK.
import * as THREE from "three";
import { NOINK } from "./ink";

const vert = /* glsl */ `
attribute vec3 iA; attribute vec3 iB; attribute vec2 iW; attribute vec4 iCol;
varying vec2 vUv; varying vec4 vCol;
void main(){
  vUv = uv; vCol = iCol;
  vec4 a = modelViewMatrix * vec4(iA, 1.0), b = modelViewMatrix * vec4(iB, 1.0);
  float u = position.y + 0.5;                       // 0 = cabeça (A), 1 = cauda (B)
  vec4 p = mix(a, b, u);
  vec2 d = b.xy / max(-b.z, 0.05) - a.xy / max(-a.z, 0.05); // direção na tela
  d = length(d) > 1e-5 ? normalize(d) : vec2(0.0, 1.0);
  vec2 side = vec2(-d.y, d.x);
  float w = mix(iW.x, iW.y, u);
  p.xy += side * position.x * w;
  vCol.a *= smoothstep(0.4, 1.6, -p.z);
  gl_Position = projectionMatrix * p;
}`;
const frag = /* glsl */ `
varying vec2 vUv; varying vec4 vCol;
void main(){
  float x = abs(vUv.x * 2.0 - 1.0);
  float a = (1.0 - smoothstep(0.35, 1.0, x)) * smoothstep(0.0, 0.08, vUv.y) * smoothstep(1.0, 0.85, vUv.y);
  float core = 1.0 - smoothstep(0.0, 0.45, x);
  vec3 c = vCol.rgb * (0.75 + 0.6 * core);
  if (a * vCol.a < 0.003) discard;
  gl_FragColor = vec4(c, a * vCol.a);
}`;

export class Riscos {
  mesh: THREE.Mesh; geo: THREE.InstancedBufferGeometry; max: number; n = 0;
  A: Float32Array; B: Float32Array; W: Float32Array; C: Float32Array;
  constructor(max: number) {
    this.max = max;
    const g = new THREE.InstancedBufferGeometry(), q = new THREE.PlaneGeometry(1, 1);
    g.index = q.index; g.setAttribute("position", q.getAttribute("position")); g.setAttribute("uv", q.getAttribute("uv"));
    this.A = new Float32Array(max * 3); this.B = new Float32Array(max * 3); this.W = new Float32Array(max * 2); this.C = new Float32Array(max * 4);
    g.setAttribute("iA", new THREE.InstancedBufferAttribute(this.A, 3)); g.setAttribute("iB", new THREE.InstancedBufferAttribute(this.B, 3));
    g.setAttribute("iW", new THREE.InstancedBufferAttribute(this.W, 2)); g.setAttribute("iCol", new THREE.InstancedBufferAttribute(this.C, 4));
    g.instanceCount = 0; this.geo = g;
    const mat = new THREE.ShaderMaterial({ vertexShader: vert, fragmentShader: frag, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
    this.mesh = new THREE.Mesh(g, mat); this.mesh.frustumCulled = false; this.mesh.layers.set(NOINK); this.mesh.renderOrder = 5.5;
  }
  begin() { this.n = 0; }
  /** risco de a (cabeça, largura wa) até b (cauda, largura wb), cor HDR r,g,b e opacidade al */
  add(a: THREE.Vector3, b: THREE.Vector3, wa: number, wb: number, r: number, g: number, bl: number, al = 1) {
    if (this.n >= this.max) return;
    const i = this.n++;
    this.A.set([a.x, a.y, a.z], i * 3); this.B.set([b.x, b.y, b.z], i * 3); this.W.set([wa, wb], i * 2); this.C.set([r, g, bl, al], i * 4);
  }
  end() {
    this.geo.instanceCount = this.n;
    for (const k of ["iA", "iB", "iW", "iCol"]) (this.geo.getAttribute(k) as THREE.InstancedBufferAttribute).needsUpdate = true;
  }
}
