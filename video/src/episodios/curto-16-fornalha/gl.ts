// Curto 16 — fogo desenhado por shader (faixas de cor, sem contorno) e acabamento de cinema (brilho, calor, grão, térmica, rebobinar).
import { C, H, W } from "./motor";
const VS = `#version 300 es
in vec2 p; out vec2 uv; void main(){ uv = p*.5+.5; gl_Position = vec4(p,0.,1.); }`;
const RUIDO = `
float h1(vec2 p){ uvec2 q = uvec2(ivec2(floor(p*8.)))*uvec2(1597334673u,3812015801u); uint n=(q.x^q.y)*1597334673u; n^=n>>15; n*=2246822519u; n^=n>>13; return float(n)*(1./4294967295.); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*vn(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return s; }`;
const FOGO = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform float t, alt, forca, modo, esc, sem, raio, abre, borda, pe; uniform vec2 res; uniform vec3 c0,c1,c2,c3,c4;
${RUIDO}
void main(){
  vec2 px = uv*res; float f, base;
  if(modo < .5){ // línguas subindo a partir de baixo
    vec2 q = px/esc; q.x += sem*17.;
    float y = uv.y*res.y/alt;
    vec2 w = vec2(fb(q*vec2(1.1,.55)+vec2(0.,-t*1.5)), fb(q*vec2(1.3,.6)+vec2(5.2,-t*1.9)));
    q.x += (w.x-.5)*(.35+1.1*y);
    float n = fb(vec2(q.x*2.9, q.y*.62 - t*2.1) + w*vec2(1.5,.7));
    float col = .5+1.*vn(vec2(q.x*1.25+sem, t*.6)); // colunas mais altas e mais baixas
    f = n*1.15 + .56 - y/col*1.12 + .16*smoothstep(.25,.0,y); f -= borda*(smoothstep(.22,.0,uv.x)+smoothstep(.78,1.,uv.x))*(.5+1.4*y); f -= pe*smoothstep(.34,.0,uv.y); base = y;
  } else { // boca vista de dentro/de cima: línguas nascem na borda e apontam para o centro
    vec2 d = (uv-.5)*res; float r = length(d)/raio, an = atan(d.y,d.x);
    vec2 cs = vec2(cos(an),sin(an))*2.6;
    float e = max(0., r-abre);
    vec2 q = vec2(cs.x+cs.y*1.7, r*2.2 + t*1.9);
    float w = fb(vec2(cs.x*1.4+3., cs.y*1.4 + r*1.5 + t*1.2));
    float n = fb(vec2(cs.x*1.9 + w*.9, cs.y*1.9 + sem) + vec2(r*1.7+t*1.6, -r*1.2 - t*.9));
    f = n*1.05 + (r-abre)*1.35 - .18; base = 1.-r;
  }
  f = (f-.5)*forca + .5;
  float s = max(.004, fwidth(f)*.75);
  vec4 c = vec4(0.);
  float a0 = smoothstep(.50-s,.50+s,f), a1 = smoothstep(.62-s,.62+s,f), a2 = smoothstep(.76-s,.76+s,f), a3 = smoothstep(.95-s,.95+s,f), a4 = smoothstep(1.24-s,1.24+s,f);
  vec3 k = mix(mix(mix(mix(c0,c1,a1),c2,a2),c3,a3),c4,a4);
  k += .10*(f-.6)*c2;
  o = vec4(k*a0, a0);
}`;
const POS = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D cena, bl; uniform vec2 res; uniform float t, bloom, vinh, grao, aber, calor, calorY, exp0, flash, termica, rebob, sat, onda0, ondaR; uniform vec2 ondaC; uniform vec3 corFlash, sombraC, luzC;
${RUIDO}
vec3 paleta(float x){ x=clamp(x,0.,1.); vec3 a=vec3(.02,.02,.16), b=vec3(.10,.16,.85), c=vec3(.55,.08,.72), d=vec3(.98,.20,.22), e=vec3(1.,.72,.12), g=vec3(1.,1.,.86);
  if(x<.18) return mix(a,b,x/.18); if(x<.38) return mix(b,c,(x-.18)/.2); if(x<.56) return mix(c,d,(x-.38)/.18); if(x<.8) return mix(d,e,(x-.56)/.24); return mix(e,g,(x-.8)/.2); }
void main(){
  vec2 u = uv; 
  if(calor>0.){ float k = calor*(1.-smoothstep(calorY-.25,calorY+.35,uv.y)); vec2 q=uv*vec2(9.,16.); u.x += (fb(q*vec2(1.6,.9)+vec2(0.,-t*2.4))-.47)*.022*k; u.y += (fb(q*vec2(1.3,.8)+vec2(7.,-t*2.))-.47)*.012*k; }
  if(onda0>0.){ vec2 d=(uv-ondaC)*vec2(1.,res.y/res.x); float r=length(d); float w=exp(-pow((r-ondaR)*13.,2.)); u -= normalize(d+1e-5)*w*.045*onda0; }
  if(rebob>0.){ float l=floor(uv.y*70.); float j=h1(vec2(l,floor(t*30.))); u.x += (j-.5)*.05*rebob*step(.55,j); float b=fract(uv.y*1.3+t*2.2); u.x += .10*rebob*smoothstep(.06,0.,abs(b-.5))*sin(uv.y*400.); u.y = u.y; }
  vec2 dd=(uv-.5); float ab = aber*dot(dd,dd)*.007 + rebob*.006;
  vec3 c = vec3(texture(cena,u+dd*ab).r, texture(cena,u).g, texture(cena,u-dd*ab).b);
  vec3 b = texture(bl,u).rgb;
  if(termica>.5){ float l = dot(c,vec3(.30,.40,.30)); l = pow(l,.9); l += (h1(floor(uv*res/6.)+floor(t*15.))-.5)*.045; c = paleta(l); c *= .93+.07*sin(uv.y*res.y*1.05); }
  else {
    c = 1.-(1.-c)*(1.-b*bloom);
    float L = dot(c,vec3(.299,.587,.114));
    c = mix(vec3(L),c,sat); c += sombraC*(1.-L)*(1.-L)*.5; c = mix(c, c*luzC, L*.6);
    c *= exp0;
  }
  if(rebob>0.){ c = mix(c, vec3(dot(c,vec3(.33)))*vec3(.85,.95,1.15), .45*rebob); c += rebob*.10*step(.985,h1(vec2(floor(uv.y*260.),floor(t*24.)))); c *= 1.-.12*rebob*step(.5,fract(uv.y*res.y/6.)); }
  float v = vinh*smoothstep(.38,1.05,length(dd*vec2(1.1,1.)*1.35)); v *= 1.-.75*smoothstep(.45,.95,dot(c,vec3(.33))); c *= mix(vec3(1.),vec3(.30,.16,.42),v);
  c += (h1(floor(uv*res)+floor(t*30.)*vec2(37.,71.))-.5)*grao;
  c = mix(c, corFlash, flash);
  o = vec4(c,1.);
}`;
const CLARO = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D cena; uniform vec2 px; uniform float lim;
void main(){ vec3 s=vec3(0.); for(int i=-1;i<=2;i++) for(int j=-1;j<=2;j++) s+=texture(cena,uv+(vec2(i,j)-.5)*px).rgb; s/=16.; float l=max(s.r,max(s.g*.95,s.b*.8)); s*=smoothstep(lim,lim+.28,l); o=vec4(s,1.); }`;
const BORRA = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D cena; uniform vec2 px; void main(){ vec3 s=vec3(0.); float w=0.; for(int i=-9;i<=9;i++){ float g=exp(-float(i*i)/34.); s+=texture(cena,uv+px*float(i)*1.35).rgb*g; w+=g; } o=vec4(s/w,1.); }`;
const SOMA = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D a, b; void main(){ o = vec4(texture(a,uv).rgb*.62 + texture(b,uv).rgb*.75, 1.); }`;
type Prog = { p: WebGLProgram; u: (n: string) => WebGLUniformLocation | null };
const cria = (w: number, h: number) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("webgl2", { preserveDrawingBuffer: true, premultipliedAlpha: true, alpha: true, antialias: false }); if (!g) throw new Error("sem webgl2"); const b = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, b); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); return { c, g }; };
const prog = (g: WebGL2RenderingContext, fs: string): Prog => { const sh = (t: number, s: string) => { const x = g.createShader(t)!; g.shaderSource(x, s); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(x) ?? "shader"); return x; }; const p = g.createProgram()!; g.attachShader(p, sh(g.VERTEX_SHADER, VS)); g.attachShader(p, sh(g.FRAGMENT_SHADER, fs)); g.bindAttribLocation(p, 0, "p"); g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(p) ?? "link"); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0); const m = new Map<string, WebGLUniformLocation | null>(); return { p, u: (n) => { if (!m.has(n)) m.set(n, g.getUniformLocation(p, n)); return m.get(n)!; } }; };
// ---------- fogo ----------
export type PalF = [string, string, string, string, string];
export const QUENTE: PalF = ["#7a1420", "#d8301c", "#ff7a1e", "#ffc23c", "#fff3c4"], BRANCO: PalF = ["#c43a18", "#ff7a1e", "#ffc23c", "#fff0b0", "#ffffff"], FUNDOF: PalF = ["#4a0f2a", "#8c1a26", "#c83a1e", "#f0751e", "#ffb43c"], AZULF: PalF = ["#0d1a5a", "#1d3fae", "#2f7be8", "#7cc8ff", "#e8fbff"];
const hx = (s: string) => { const n = parseInt(s.slice(1), 16); return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255] as const; };
let F: { c: HTMLCanvasElement; g: WebGL2RenderingContext; p: Prog } | null = null;
export type FogoO = { alt?: number; forca?: number; esc?: number; sem?: number; pal?: PalF; modo?: 0 | 1; raio?: number; abre?: number; a?: number; fl?: boolean; borda?: number; pe?: number; comp?: GlobalCompositeOperation };
/** desenha fogo no retângulo (x,y,w,h) do sistema atual. modo 0: sobe do pé do retângulo; modo 1: boca em anel, `abre` = raio livre (0..1) */
export const fogo = (c: C, t: number, x: number, y: number, w: number, h: number, o: FogoO = {}) => {
  if (!F) { const k = cria(810, 1440); F = { ...k, p: prog(k.g, FOGO) }; }
  const { g, p } = F, e = Math.min(1, 810 / w, 1440 / h), rw = Math.max(8, Math.round(w * e)), rh = Math.max(8, Math.round(h * e));
  g.useProgram(p.p); g.viewport(0, 0, rw, rh); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT);
  g.uniform2f(p.u("res"), w, h); g.uniform1f(p.u("t"), t + 20); g.uniform1f(p.u("alt"), o.alt ?? h * 0.8); g.uniform1f(p.u("forca"), o.forca ?? 1); g.uniform1f(p.u("esc"), o.esc ?? 260); g.uniform1f(p.u("borda"), o.borda ?? 0); g.uniform1f(p.u("pe"), o.pe ?? 0); g.uniform1f(p.u("sem"), o.sem ?? 0); g.uniform1f(p.u("modo"), o.modo ?? 0); g.uniform1f(p.u("raio"), o.raio ?? w / 2); g.uniform1f(p.u("abre"), o.abre ?? 0.5);
  (o.pal ?? QUENTE).forEach((s, i) => g.uniform3f(p.u("c" + i), ...hx(s)));
  g.drawArrays(g.TRIANGLES, 0, 3);
  c.save(); c.globalAlpha *= o.a ?? 1; if (o.comp) c.globalCompositeOperation = o.comp; c.imageSmoothingQuality = "high"; if (o.fl) { c.translate(2 * x + w, 0); c.scale(-1, 1); } c.drawImage(F.c, 0, 1440 - rh, rw, rh, x, y, w, h); c.restore();
};
// ---------- acabamento ----------
export type Pos = { bloom: number; lim: number; vinh: number; grao: number; aber: number; calor: number; calorY: number; exp: number; flash: number; corFlash: string; termica: number; rebob: number; sat: number; somb: string; luz: string; onda: number; ondaR: number; ondaC: [number, number] };
export const POS0: Pos = { bloom: 0.75, lim: 0.62, vinh: 0.5, grao: 0.045, aber: 1, calor: 0, calorY: 0.6, exp: 1.04, flash: 0, corFlash: "#fff6dc", termica: 0, rebob: 0, sat: 1.12, somb: "#0a0a2c", luz: "#fff4e2", onda: 0, ondaR: 0, ondaC: [0.5, 0.5] };
type Alvo = { t: WebGLTexture; f: WebGLFramebuffer; w: number; h: number };
let A: { c: HTMLCanvasElement; g: WebGL2RenderingContext; pos: Prog; cl: Prog; bo: Prog; so: Prog; cena: WebGLTexture; a: Alvo; b: Alvo; d: Alvo; e: Alvo; s: Alvo } | null = null;
export const acaba = (cena: HTMLCanvasElement, t: number, o: Pos): HTMLCanvasElement => {
  if (!A) { const { c, g } = cria(W, H); const tx = () => { const x = g.createTexture()!; g.bindTexture(g.TEXTURE_2D, x); for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.MIRRORED_REPEAT], [g.TEXTURE_WRAP_T, g.MIRRORED_REPEAT]] as const) g.texParameteri(g.TEXTURE_2D, k, v); return x; }; const alvo = (w: number, h: number): Alvo => { const x = tx(); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, w, h, 0, g.RGBA, g.UNSIGNED_BYTE, null); const f = g.createFramebuffer()!; g.bindFramebuffer(g.FRAMEBUFFER, f); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, x, 0); return { t: x, f, w, h }; }; A = { c, g, pos: prog(g, POS), cl: prog(g, CLARO), bo: prog(g, BORRA), so: prog(g, SOMA), cena: tx(), a: alvo(270, 480), b: alvo(270, 480), d: alvo(90, 160), e: alvo(90, 160), s: alvo(270, 480) }; }
  const { g } = A; g.bindTexture(g.TEXTURE_2D, A.cena); g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, true); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, cena);
  const passa = (p: Prog, de: WebGLTexture, para: Alvo | null, f: () => void) => { g.useProgram(p.p); g.bindFramebuffer(g.FRAMEBUFFER, para?.f ?? null); g.viewport(0, 0, para?.w ?? W, para?.h ?? H); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, de); g.uniform1i(p.u("cena"), 0); f(); g.drawArrays(g.TRIANGLES, 0, 3); };
  const { cl, bo, so, pos } = A;
  passa(cl, A.cena, A.a, () => { g.uniform2f(cl.u("px"), 1.6 / W, 1.6 / H); g.uniform1f(cl.u("lim"), o.lim); });
  passa(bo, A.a.t, A.b, () => g.uniform2f(bo.u("px"), 1 / 270, 0)); passa(bo, A.b.t, A.a, () => g.uniform2f(bo.u("px"), 0, 1 / 480));
  passa(bo, A.a.t, A.d, () => g.uniform2f(bo.u("px"), 1 / 90, 0)); passa(bo, A.d.t, A.e, () => g.uniform2f(bo.u("px"), 0, 1 / 160));
  passa(so, A.a.t, A.s, () => { g.uniform1i(so.u("a"), 0); g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, A!.e.t); g.uniform1i(so.u("b"), 1); });
  passa(pos, A.cena, null, () => { const u = pos.u; g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, A!.s.t); g.uniform1i(u("bl"), 1); g.uniform2f(u("res"), W, H); g.uniform1f(u("t"), t); g.uniform1f(u("bloom"), o.bloom); g.uniform1f(u("vinh"), o.vinh); g.uniform1f(u("grao"), o.grao); g.uniform1f(u("aber"), o.aber); g.uniform1f(u("calor"), o.calor); g.uniform1f(u("calorY"), o.calorY); g.uniform1f(u("exp0"), o.exp); g.uniform1f(u("flash"), Math.max(0, Math.min(1, o.flash))); g.uniform1f(u("termica"), o.termica); g.uniform1f(u("rebob"), o.rebob); g.uniform1f(u("sat"), o.sat); g.uniform1f(u("onda0"), o.onda); g.uniform1f(u("ondaR"), o.ondaR); g.uniform2f(u("ondaC"), ...o.ondaC); g.uniform3f(u("corFlash"), ...hx(o.corFlash)); g.uniform3f(u("sombraC"), ...hx(o.somb)); g.uniform3f(u("luzC"), ...hx(o.luz)); });
  g.activeTexture(g.TEXTURE0); return A.c;
};
