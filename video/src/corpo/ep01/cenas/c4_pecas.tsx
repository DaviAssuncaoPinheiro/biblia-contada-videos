// CENA 4 — peças auxiliares (só desta cena): boia do Glóbi, recorte "abaixo d'água", queda, hit-stop sem atraso,
// rastro de velocidade, luz verde do ácido, partículas emissivas e a montagem do estômago com tremor por camada.
import React from "react";
import { C, Cam, Camera, Pt, c01, lerp, mola, tremor, useUid } from "../../base";
import { TextoGrosso, largTexto } from "../../fx";
import { Globi, GlobiProps } from "../../personagens/globi";
import { EST, EstomagoFrente, EstomagoFundo, EstomagoMeio, LagoAcido, Plataforma, Splash, ondaEm } from "../../cenarios/estomago";
import { camCamada } from "../../cenarios/comum";

export const FPS4 = 30;

/** hit-stop SEM atraso: segura o tempo `n` quadros no impacto e depois pula de volta (as âncoras nas palavras não escorregam) */
export const segura = (a: number, hits: number[], n = 4) => {
  for (const h of hits) if (a >= h && a < h + n / FPS4) return h;
  return a;
};

/** queda de projétil saindo na horizontal: x linear, y acelera (p²). Devolve [x, y, ângulo da tangente] */
export const queda = (a: number, t0: number, t1: number, p0: Pt, p1: Pt, sobe = 0): [number, number, number] => {
  const p = c01((a - t0) / (t1 - t0));
  // `sobe` (px) = pequeno salto inicial antes de cair
  const y = p0[1] + (p1[1] - p0[1]) * p * p - sobe * 4 * p * (1 - p) * (1 - p);
  const x = lerp(p0[0], p1[0], p);
  const dx = p1[0] - p0[0], dy = 2 * (p1[1] - p0[1]) * p - sobe * 4 * (1 - p) * (1 - 3 * p);
  return [x, y, (Math.atan2(dy, dx) * 180) / Math.PI];
};

/** superfície do lago desta cena */
export const sup = (x: number, a: number, ag: number, sp: Splash[]) => ondaEm(x, a, EST.lago, ag, sp);
/** inclinação (graus) da superfície em x — para boiar inclinando com a onda */
export const incSup = (x: number, a: number, ag: number, sp: Splash[]) => (Math.atan2(sup(x + 40, a, ag, sp) - sup(x - 40, a, ag, sp), 80) * 180) / Math.PI;

/** recorta o que fica abaixo da linha d'água `y` (coordenadas locais) */
export const AcimaDagua: React.FC<{ y: number; larg?: number; children: React.ReactNode }> = ({ y, larg = 600, children }) => {
  const id = useUid("c4ag");
  return (
    <g>
      <clipPath id={id}><rect x={-larg} y={-2000} width={larg * 2} height={2000 + y} /></clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
    </g>
  );
};

/** anéis de água em volta de quem boia (na linha d'água y=0 local) */
export const AneisAgua: React.FC<{ a: number; rx?: number; seed?: number }> = ({ a, rx = 120, seed = 0 }) => (
  <g>
    {[0, 0.5].map((k) => {
      const q = (a * 0.9 + k + seed * 0.37) % 1;
      return <ellipse key={k} cx={0} cy={2} rx={rx * (0.85 + 0.6 * q)} ry={rx * 0.12 * (0.85 + 0.6 * q)} fill="none" stroke={C.acidoB} strokeWidth={5 * (1 - q)} opacity={0.9 * (1 - q)} />;
    })}
    <ellipse cx={0} cy={2} rx={rx * 0.8} ry={rx * 0.09} fill="none" stroke="#f4ffd2" strokeWidth={4} opacity={0.8} />
  </g>
);

/* ------------------------------------------------------------------ BOIA */
/** boia listrada (vermelho/branco) vista um pouco de cima; centro na origem. metade "tras" (y<0) ou "frente" (y≥0). */
export const Boia: React.FC<{ metade: "tras" | "frente"; rx?: number; ry?: number; esp?: number }> = ({ metade, rx = 122, ry = 40, esp = 38 }) => {
  const id = useUid("c4bo");
  const d = `M${-rx} 0 A${rx} ${ry} 0 1 1 ${rx} 0 A${rx} ${ry} 0 1 1 ${-rx} 0`;
  const per = Math.PI * (3 * (rx + ry) - Math.sqrt((3 * rx + ry) * (rx + 3 * ry)));
  const seg = per / 8;
  return (
    <g>
      <clipPath id={id}>{metade === "tras" ? <rect x={-rx - 60} y={-ry - 60} width={(rx + 60) * 2} height={ry + 60} /> : <rect x={-rx - 60} y={0} width={(rx + 60) * 2} height={ry + 80} />}</clipPath>
      <g clipPath={`url(#${id})`}>
        <path d={d} fill="none" stroke={C.linha} strokeWidth={esp + 10} />
        <path d={d} fill="none" stroke={C.branco} strokeWidth={esp} />
        <path d={d} fill="none" stroke={C.verm} strokeWidth={esp} strokeDasharray={`${seg} ${seg}`} strokeDashoffset={seg * 0.5} />
        {/* sombra embaixo/direita e brilho em cima/esquerda (vinil) */}
        <path d={d} fill="none" stroke="#7a1020" strokeWidth={esp * 0.3} opacity={0.35} transform={`translate(3 ${esp * 0.34})`} />
        <path d={`M${-rx * 0.85} ${-ry * 0.35} A${rx} ${ry} 0 0 1 ${-rx * 0.2} ${-ry * 0.98}`} fill="none" stroke="#fff" strokeWidth={esp * 0.22} strokeLinecap="round" opacity={0.75} transform={`translate(0 ${-esp * 0.18})`} />
        <path d={`M${rx * 0.25} ${ry * 0.95} A${rx} ${ry} 0 0 0 ${rx * 0.8} ${ry * 0.55}`} fill="none" stroke="#fff" strokeWidth={esp * 0.18} strokeLinecap="round" opacity={0.6} transform={`translate(0 ${-esp * 0.22})`} />
      </g>
    </g>
  );
};

/** GLÓBI sentado na boia. Origem = centro da boia; a linha d'água fica em y=+48 (posicione a boia 48·s acima da superfície). `agua` = recorta abaixo d'água. */
export const GlobiBoia: React.FC<GlobiProps & { agua?: boolean; a: number; inclina?: number }> = ({ agua = true, a, inclina = 0, ...g }) => {
  const corpo = (
    <g transform={`rotate(${inclina})`}>
      <Boia metade="tras" />
      <g transform="translate(0 96)"><Globi {...g} sombra={false} /></g>
      <Boia metade="frente" />
    </g>
  );
  return (
    <g>
      {agua ? <AcimaDagua y={48} larg={400}>{corpo}</AcimaDagua> : corpo}
      {agua && <g transform="translate(0 46)"><AneisAgua a={a} rx={150} /></g>}
    </g>
  );
};

/* ------------------------------------------------------------------ FX simples */
/** riscos de velocidade atrás de um objeto (mundo): saem do ponto para trás na direção `ang` (graus do movimento) */
export const Rastro4: React.FC<{ x: number; y: number; ang: number; a: number; larg?: number; comp?: number; n?: number; cor?: string; seed?: number }> = ({ x, y, ang, a, larg = 120, comp = 260, n = 4, cor = "#fff3f5", seed = 0 }) => {
  const g = (ang * Math.PI) / 180, tx = -Math.cos(g), ty = -Math.sin(g), nx = -ty, ny = tx;
  const q = Math.floor(a * 15);
  return (
    <g strokeLinecap="round">
      {Array.from({ length: n }, (_, i) => {
        const o = (i / Math.max(1, n - 1) - 0.5) * larg, L = comp * (0.55 + 0.45 * Math.abs(Math.sin(i * 7.1 + q * 1.3 + seed))), s0 = 30 + ((i * 37 + q * 11) % 40);
        const x0 = x + nx * o + tx * s0, y0 = y + ny * o + ty * s0;
        return <line key={i} x1={x0} y1={y0} x2={x0 + tx * L} y2={y0 + ty * L} stroke={cor} strokeWidth={7 - (i % 2) * 3} opacity={0.75} />;
      })}
    </g>
  );
};

/** luz verde do ácido iluminando a tela (overlay em espaço de tela). `de` = de onde vem a luz. */
export const LuzAcido: React.FC<{ int?: number; cx?: number; cy?: number; r?: number; cor?: string }> = ({ int = 1, cx = 960, cy = 1150, r = 1100, cor = C.acidoBrilho }) => {
  const id = useUid("c4luz");
  return (
    <g pointerEvents="none" style={{ mixBlendMode: "screen" }}>
      <defs>
        <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={cor} stopOpacity={0.32 * int} />
          <stop offset="0.6" stopColor={cor} stopOpacity={0.1 * int} />
          <stop offset="1" stopColor={cor} stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1920} height={1080} fill={`url(#${id})`} />
    </g>
  );
};

/** alarme vermelho pulsando nas bordas da tela */
export const AlarmeVermelho: React.FC<{ a: number; int?: number }> = ({ a, int = 1 }) => {
  const id = useUid("c4al");
  if (int <= 0) return null;
  const p = 0.55 + 0.45 * Math.max(0, Math.sin(a * 12));
  return (
    <g pointerEvents="none">
      <defs>
        <radialGradient id={id} cx="50%" cy="50%" r="72%">
          <stop offset="45%" stopColor="#ff2a2a" stopOpacity={0} />
          <stop offset="100%" stopColor="#ff2a2a" stopOpacity={0.55 * p * int} />
        </radialGradient>
      </defs>
      <rect width={1920} height={1080} fill={`url(#${id})`} />
    </g>
  );
};

/** partículas emissivas de ácido subindo (espaço de tela) */
export const Faisquinhas: React.FC<{ a: number; n?: number; seed?: number; cor?: string; op?: number; vy?: number; vx?: number }> = ({ a, n = 22, seed = 1, cor = C.acidoB, op = 0.8, vy = 90, vx = 0 }) => {
  const pts = Array.from({ length: n }, (_, i) => {
    const h = (k: number) => { const v = Math.sin(i * 127.1 + seed * 311.7 + k * 74.7) * 43758.5453; return v - Math.floor(v); };
    const x = ((h(1) * 2100 + a * vx * (0.5 + h(5))) % 2100 + 2100) % 2100 - 90 + 30 * Math.sin(a * (0.8 + h(2)) + i);
    const y = 1140 - ((h(3) * 1250 + a * vy * (0.6 + h(4))) % 1250);
    const r = 3 + h(6) * 6;
    const tw = 0.5 + 0.5 * Math.sin(a * (3 + h(7) * 4) + i);
    return { x, y, r, tw };
  });
  return (
    <g pointerEvents="none">
      <g filter="url(#glowP)" opacity={op * 0.8}>{pts.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={p.r * 2.2} fill={C.acidoBrilho} opacity={p.tw} />)}</g>
      {pts.map((p, i) => <circle key={"n" + i} cx={p.x} cy={p.y} r={p.r} fill={cor} opacity={op * (0.5 + 0.5 * p.tw)} />)}
    </g>
  );
};

/* ------------------------------------------------------------------ ESTÔMAGO MONTADO (com tremor e camadas livres) */
/** estômago com paralaxe: fundo 0,55 · meio/lago/plataforma 1 · frente 1,35. `lago` = quem boia (entre lago e plataforma);
 *  `plat` = Bucho; `frente` = quem fica na frente da plataforma (perto da câmera); `fx` = efeitos no mundo por cima. */
export const Mundo4: React.FC<{
  a: number; cam: Cam; tr?: Pt; agitacao?: number; splash?: Splash[]; abre?: number; jorro?: number | number[]; alavanca?: number; ph?: number;
  lago?: React.ReactNode; plat?: React.ReactNode; frente?: React.ReactNode; fx?: React.ReactNode; semFrente?: boolean; brilho?: number;
}> = ({ a, cam, tr = [0, 0], agitacao = 0.35, splash = [], abre = 0, jorro = 0, alavanca = 0, ph = 7, lago, plat, frente, fx, semFrente, brilho = 1 }) => (
  <g>
    <Camera cam={camCamada(cam, 0.55)} tremor={[tr[0] * 0.5, tr[1] * 0.5]}><EstomagoFundo a={a} luzLago={brilho} /></Camera>
    <Camera cam={cam} tremor={tr}>
      <EstomagoMeio a={a} abre={abre} jorro={jorro} />
      <LagoAcido a={a} agitacao={agitacao} splash={splash} brilho={brilho} />
      {lago}
      <Plataforma a={a} alavanca={alavanca} ph={ph} />
      {plat}
      {frente}
      {fx}
    </Camera>
    {!semFrente && <Camera cam={camCamada(cam, 1.35)} tremor={[tr[0] * 1.4, tr[1] * 1.4]}><EstomagoFrente a={a} /></Camera>}
  </g>
);

/* ------------------------------------------------------------------ TÍTULO "HCl!" */
/** "HCl!" com o L minúsculo desenhado à mão (com perninha), para não ler "HCI". Entra com mola + squash + tremor. */
export const TituloHCl: React.FC<{ a: number; t: number; x: number; y: number; tam?: number; rot?: number; sai?: number; cor?: string }> = ({ a, t, x, y, tam = 200, rot = -4, sai, cor = C.acido }) => {
  if (a < t) return null;
  let fora = 1;
  if (sai !== undefined && a > sai - 0.1) { const p = (a - (sai - 0.1)) / 0.28; if (p >= 1) return null; fora = p < 0.35 ? 1 + 0.12 * Math.sin((p / 0.35) * Math.PI * 0.5) : 1.12 * (1 - Math.pow((p - 0.35) / 0.65, 3)); }
  const s = a - t, m = mola(a, t, 14, 7), sq = Math.exp(-6 * s) * Math.sin(s * 24) * 0.22;
  const [tx, ty] = tremor(a, [t + 0.08], tam * 0.12, 0.45);
  const wHC = largTexto("HC", "lon") * tam * 0.93, wl = tam * 0.34, wE = tam * 0.3, x0 = -(wHC + wl + wE) / 2;
  const lx = x0 + wHC + wl * 0.3, w = tam * 0.2, c = tam * 0.2;
  const dl = (o: number) => `M${lx + o * 0.55} ${-tam * 0.78 + o} L${lx + o * 0.55} ${-tam * 0.16 + o} Q${lx + o * 0.55} ${-tam * 0.02 + o} ${lx + tam * 0.13 + o * 0.55} ${-tam * 0.05 + o}`;
  return (
    <g transform={`translate(${x + tx} ${y + ty}) rotate(${rot}) scale(${fora * m * (1 + sq)} ${fora * m * (1 - sq)})`}>
      <path d={dl(tam * 0.1)} stroke={C.linha} strokeWidth={w + c} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <TextoGrosso x={x0} tam={tam} cor={cor} anchor="start" contorno={0.2} sombra={0.1}>HC</TextoGrosso>
      <path d={dl(0)} stroke={C.linha} strokeWidth={w + c} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={dl(0)} stroke={cor} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <TextoGrosso x={x0 + wHC + wl} tam={tam} cor={cor} anchor="start" contorno={0.2} sombra={0.1}>!</TextoGrosso>
    </g>
  );
};

/** placa de papel por trás do carimbo (contraste do vermelho sobre a carne): bate junto com o carimbo */
export const PapelCarimbo: React.FC<{ a: number; t: number; x: number; y: number; w: number; h: number; rot?: number }> = ({ a, t, x, y, w, h, rot = -7 }) => {
  if (a < t - 0.04) return null;
  const k = mola(a, t - 0.04, 16, 8);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`} opacity={0.92}>
      <rect x={-w / 2 + 10} y={-h / 2 + 12} width={w} height={h} rx={22} fill={C.linha} opacity={0.35} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={22} fill="#fff6ea" stroke={C.linha} strokeWidth={6} />
    </g>
  );
};
