// B) HQ: a história é uma página de quadrinho e a câmera viaja por ela; cada ideia "bate" como um quadro novo.
import React from "react";
import { useCurrentFrame } from "remotion";
import { acao, amassa, tremor } from "../../estilo/dinamica";
import { mola, pisca } from "../../episodios/04-como-vai-ser-o-ceu/kit";
import { Base, c01, camera, Carteira, falando, IRMAO, k01, L, lerp, MAE, O, P, Prato, Rede, TT, Zzz } from "./comum";

const K = "#1d1310", R = "#c8321c";
const Ret: React.FC<{ id: string; cor: string; tam: number; r: number }> = ({ id, cor, tam, r }) => (
  <pattern id={id} width={tam} height={tam} patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><circle cx={tam / 2} cy={tam / 2} r={r} fill={cor} /></pattern>
);
const Raios: React.FC<{ cx: number; cy: number; cor: string; n?: number; g?: number }> = ({ cx, cy, cor, n = 26, g = 0 }) => (
  <g fill={cor} transform={`rotate(${g} ${cx} ${cy})`}>{Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, b = a + (Math.PI / n) * (i % 3 ? 0.9 : 1.3); return <path key={i} d={`M${cx} ${cy} L${cx + Math.cos(a) * 2200} ${cy + Math.sin(a) * 2200} L${cx + Math.cos(b) * 2200} ${cy + Math.sin(b) * 2200} Z`} />; })}</g>
);
type Pt = [number, number];
const poly = (p: Pt[]) => "M" + p.map((q) => q.join(" ")).join(" L") + " Z";
/** quadro com moldura; `k` = entrada (0 fora → 1 no lugar), batendo de cima com leve giro */
const Quadro: React.FC<{ id: string; p: Pt[]; k?: number; dx?: number; dy?: number; children: React.ReactNode }> = ({ id, p, k = 1, dx = 0, dy = -900, children }) => {
  if (k <= 0) return null;
  const cx = p.reduce((s, q) => s + q[0], 0) / p.length, cy = p.reduce((s, q) => s + q[1], 0) / p.length, d = poly(p);
  return (
    <g transform={`translate(${dx * (1 - k)} ${dy * (1 - k)}) rotate(${(1 - k) * 9} ${cx} ${cy})`}>
      <path d={d} fill={K} transform="translate(10 12)" />
      <clipPath id={id}><path d={d} /></clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <path d={d} fill="none" stroke={K} strokeWidth={10} strokeLinejoin="round" />
    </g>
  );
};
const Balao: React.FC<{ x: number; y: number; w: number; h: number; txt: string[]; tam: number; ponta: Pt; grito?: boolean; cor?: string; s?: number; rot?: number }> = ({ x, y, w, h, txt, tam, ponta, grito, cor = K, s = 1, rot = 0 }) => {
  if (s <= 0) return null;
  const n = 34;
  const d = grito
    ? "M" + Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, k = i % 2 ? 0.86 : 1.14 + ((i * 7) % 5) * 0.025; return `${x + Math.cos(a) * w * 0.5 * k} ${y + Math.sin(a) * h * 0.5 * k}`; }).join(" L") + "Z"
    : `M${x - w / 2} ${y} a${w / 2} ${h / 2} 0 1 1 ${w} 0 a${w / 2} ${h / 2} 0 1 1 ${-w} 0Z`;
  const a = Math.atan2(ponta[1] - y, ponta[0] - x), bx = x + Math.cos(a) * w * 0.3, by = y + Math.sin(a) * h * 0.3, px = -Math.sin(a) * 28, py = Math.cos(a) * 28;
  const c = `M${bx + px} ${by + py} L${ponta[0]} ${ponta[1]} L${bx - px} ${by - py} Z`;
  return (
    <g strokeLinejoin="round" transform={`translate(${ponta[0]} ${ponta[1]}) rotate(${rot}) scale(${s}) translate(${-ponta[0]} ${-ponta[1]})`}>
      <path d={c} fill="#fff" stroke={K} strokeWidth={14} /><path d={d} fill="#fff" stroke={K} strokeWidth={14} /><path d={d} fill="#fffdf6" /><path d={c} fill="#fffdf6" />
      {txt.map((t, i) => <text key={i} x={x} y={y + (i - (txt.length - 1) / 2) * tam * 0.98 + tam * 0.34} fontFamily="Lon" fontSize={tam} fill={cor} textAnchor="middle">{t}</text>)}
    </g>
  );
};
/** caixa do narrador */
const Narra: React.FC<{ a: number; t: number; x: number; y: number; w: number; txt: React.ReactNode; tam?: number; rot?: number; fundo?: string; cor?: string }> = ({ a, t, x, y, w, txt, tam = 64, rot = -1.5, fundo = "#ffe27a", cor = K }) => {
  const k = mola(a, t, { damping: 13, stiffness: 240 }); if (k <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${lerp(0.7, 1, k)} ${k})`}>
      <rect x={8} y={10} width={w} height={tam * 1.42} fill={K} /><rect width={w} height={tam * 1.42} fill={fundo} stroke={K} strokeWidth={7} />
      <text x={w / 2} y={tam * 1.05} fontFamily="Lon" fontSize={tam} fill={cor} textAnchor="middle">{txt}</text>
    </g>
  );
};
/** palavra de impacto (onomatopeia) */
const Pam: React.FC<{ x: number; y: number; txt: string; tam: number; s: number; rot?: number; cor?: string; fundo?: string; r?: number }> = ({ x, y, txt, tam, s, rot = -7, cor = "#fffdf6", fundo = R, r = 1 }) => {
  if (s <= 0) return null; const n = 40, rx = txt.length * tam * 0.36 * r, ry = tam * 0.98 * r;
  const d = "M" + Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, k = i % 2 ? 0.8 : 1.1 + ((i * 11) % 7) * 0.045; return `${Math.cos(a) * rx * k} ${Math.sin(a) * ry * k}`; }).join(" L") + "Z";
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} strokeLinejoin="round">
      <path d={d} fill={K} transform="translate(12 16)" /><path d={d} fill={fundo} stroke={K} strokeWidth={12} /><path d={d} fill="none" stroke="#ffd34f" strokeWidth={9} transform="scale(0.88)" />
      <text x={7} y={tam * 0.36 + 9} fontFamily="Lon" fontSize={tam} textAnchor="middle" fill={K} stroke={K} strokeWidth={16}>{txt}</text><text x={0} y={tam * 0.36} fontFamily="Lon" fontSize={tam} textAnchor="middle" fill={cor}>{txt}</text>
    </g>
  );
};
const Defs: React.FC = () => (
  <defs>
    <Ret id="rA" cor="#e39a2c" tam={22} r={6.5} /><Ret id="rB" cor="#3d8f95" tam={20} r={5.5} /><Ret id="rC" cor="#a93320" tam={22} r={6} /><Ret id="rD" cor="#d9b98a" tam={24} r={5} /><Ret id="rV" cor="#6f9a52" tam={22} r={6} />
    <linearGradient id="gS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={0} /><stop offset="1" stopColor="#fff" stopOpacity={1} /></linearGradient>
    <mask id="mS"><rect width={1920} height={1080} fill="url(#gS)" /></mask>
    <filter id="sil" colorInterpolationFilters="sRGB"><feColorMatrix values="0 0 0 0 0.114  0 0 0 0 0.075  0 0 0 0 0.063  0 0 0 1 0" /></filter>
  </defs>
);
const Fundo: React.FC = () => <g><rect x={-900} y={-900} width={3800} height={2900} fill="#fbf3df" /><rect x={-900} y={-900} width={3800} height={2900} fill="url(#rD)" opacity={0.35} /></g>;

const Pagina1: React.FC<{ a: number }> = ({ a }) => {
  const kI = acao(a, TT.I + 0.25, 0, 1, { prep: 0.25, dur: 0.12, sobra: 0.14 }), kM = acao(a, TT.M + 0.15, 0, 1, { prep: 0.2, dur: 0.1, sobra: 0.16 });
  const bI = 1 + 0.16 * Math.max(0, Math.sin(k01(a, TT.I + 0.3, TT.I + 0.62) * Math.PI)), bM = 1 + 0.2 * Math.max(0, Math.sin(k01(a, TT.M + 0.18, TT.M + 0.5) * Math.PI));
  const susto = a > TT.M + 0.95;
  return (
    <g>
      <Quadro id="q1" p={[[34, 272], [640, 238], [560, 1040], [34, 1040]]}>
        <rect width={1920} height={1080} fill="#7cc7c4" /><rect width={700} height={1080} fill="url(#rB)" mask="url(#mS)" />
        <P x={lerp(262, 292, kI)} y={1310} s={2.35} rot={kI * 2.5} id="irB" {...IRMAO} expr={a > TT.I && a < TT.I + 1.3 ? "clama" : "triste"} boca={falando(a, TT.I + 0.25, TT.I + 1.2)} maoD={[lerp(96, 128, kI), lerp(-168, -206, kI)]} maoE={[-46, -176]} vira={0.5} incl={-6 + 3 * Math.sin(a * 2)} piscar={pisca(a, 1)} />
        <Balao x={330} y={366} w={500} h={190} txt={["ME EMPRESTA", "DE NOVO?"]} tam={72} ponta={[296, 560]} s={bI} rot={Math.sin(a * 2.2) * 1.2} />
      </Quadro>
      <Quadro id="q2" p={[[684, 236], [1336, 200], [1276, 1040], [602, 1040]]}>
        <rect width={1920} height={1080} fill="#ffd34f" /><Raios cx={966} cy={640} cor="#ffbf2e" g={a * 7} /><rect width={1920} height={1080} fill="url(#rA)" mask="url(#mS)" opacity={0.8} />
        <O x={958 + (susto ? Math.sin(a * 60) * 3 : 0)} y={1215} s={3.05} id="ovB" expr={susto ? "medo" : "surpresa"} maoD={[56, -92]} maoE={[-56, -92]} incl={3 * Math.sin(a * 2.4)} vira={a < TT.I ? 0 : a < TT.M ? -0.7 : a < TT.M + 0.95 ? 0.7 : 0} olhar={[a < TT.I ? 0 : a < TT.M ? -3 : a < TT.M + 0.95 ? 3 : 0, 0]} reacao piscar={pisca(a, 1.4)} objPeito={<Carteira k={0.75 + 0.25 * Math.sin(a * 3)} />} />
        <g fill="#bfe2ee" stroke={L} strokeWidth={6} strokeLinejoin="round">{[[742, 520, -18], [1190, 470, 16], [1216, 600, 24]].map(([x, y, r], i) => { const t = (a * 0.8 + i * 0.37) % 1; return <path key={i} opacity={1 - k01(t, 0.75, 1)} transform={`translate(${x + (i ? 1 : -1) * t * 26} ${y + t * 90}) rotate(${r}) scale(${1.1 + 0.5 * Math.min(1, t * 4)})`} d="M0 -26 Q20 6 0 18 Q-20 6 0 -26 Z" />; })}</g>
      </Quadro>
      <Quadro id="q3" p={[[1380, 198], [1886, 170], [1886, 1040], [1320, 1040]]}>
        <rect width={1920} height={1080} fill="#ec6f4e" /><Raios cx={1640} cy={760} cor="#dd5638" n={22} g={-a * 6} /><rect width={1920} height={1080} fill="url(#rC)" mask="url(#mS)" />
        <P x={1650} y={1346 - kM * 18} s={2.3} esp id="maeB" {...MAE} expr={a > TT.M && a < TT.M + 1.3 ? "clama" : "fala"} boca={falando(a, TT.M + 0.1, TT.M + 1.2)} maoD={[lerp(88, 108, kM), lerp(-226, -276, kM) + 6 * Math.sin(a * 9) * c01(kM)]} maoE={[-60, -140]} dedoD vira={0.5} incl={4 - kM * 7} piscar={pisca(a, 2)} />
        <Balao x={1622} y={366} w={440} h={256} txt={["CRENTE TEM", "QUE AJUDAR!"]} tam={68} ponta={[1640, 610]} grito cor={R} s={bM} />
      </Quadro>
      <g transform="rotate(-2.6 960 120)">
        <path d="M52 44 L1868 30 L1880 206 L40 214 Z" fill={K} transform="translate(8 10)" /><path d="M52 44 L1868 30 L1880 206 L40 214 Z" fill="#fffdf6" stroke={K} strokeWidth={9} strokeLinejoin="round" />
        <text x={960} y={172} textAnchor="middle" fontFamily="Lon" fontSize={138} fill={K} textLength={1730} lengthAdjust="spacingAndGlyphs">VOCÊ TEM QUE AJUDAR <tspan fill={R}>TODO MUNDO?</tspan></text>
      </g>
    </g>
  );
};
const Pagina2: React.FC<{ a: number }> = ({ a }) => {
  const cores: [string, string][] = [["#9ecb7d", "rV"], ["#ec6f4e", "rC"], ["#7cc7c4", "rB"], ["#ffd34f", "rA"]];
  const xs = [40, 500, 960, 1420], q4 = acao(a, TT.C, 0, 1, { prep: 0.2, dur: 0.1, sobra: 0.12 });
  return (
    <g>
      {cores.map(([c, ret], i) => {
        const k = mola(a, TT.N - 0.22 + i * 0.13, { damping: 15, stiffness: 210 }), x = xs[i], w = 430;
        return (
          <Quadro key={i} id={`p2${i}`} p={[[x + 34, 300], [x + w + 26, 288], [x + w - 8, 1036], [x, 1036]]} k={k} dx={i % 2 ? 200 : -200} dy={i % 2 ? 1000 : -1000}>
            <rect width={1920} height={1080} fill={c} />{i === 3 && <Raios cx={x + 215} cy={720} cor="#ffbf2e" g={a * 10} n={20} />}<rect width={1920} height={1080} fill={`url(#${ret})`} mask="url(#mS)" />
            <g filter="url(#sil)"><P x={x + 215} y={1150 - (i === 3 ? q4 * 34 : 0)} s={1.75} id={`sil${i}`} tunica="#000000" cabeloTipo={(["cacheado", "curto", "longo", "curto"] as const)[i]} mulher={i === 2} maoD={i === 1 ? [92, -280] : i === 2 ? [70, -200] : undefined} maoE={i === 1 ? [-92, -280] : undefined} /></g>
            <text x={x + 215} y={790} fontFamily="Lon" fontSize={220} fill="#fffdf6" textAnchor="middle" transform={`rotate(${Math.sin(a * 3 + i) * 5} ${x + 215} 720)`}>?</text>
            <g transform={`translate(${x + 92} 372)`}><circle r={46} fill="#fffdf6" stroke={K} strokeWidth={8} /><text y={24} fontFamily="Lon" fontSize={68} fill={K} textAnchor="middle">{i + 1}</text></g>
          </Quadro>
        );
      })}
      <Narra a={a} t={TT.N - 0.05} x={70} y={56} w={1780} tam={118} rot={-1.2} fundo="#fffdf6" txt={<><tspan fill={R}>4 PESSOAS</tspan> PRA PARAR DE SOCORRER</>} />
      <Pam x={1640} y={930} txt="NA TUA CASA" tam={72} s={Math.max(0, q4)} rot={-6} />
    </g>
  );
};
const Pagina3: React.FC<{ a: number }> = ({ a }) => {
  const kA = mola(a, TT.P1, { damping: 15, stiffness: 200 }), kB = mola(a, TT.P1 + 0.55, { damping: 15, stiffness: 200 }), kV = acao(a, TT.V, 0, 1, { prep: 0.18, dur: 0.1, sobra: 0.1 });
  const puxa = acao(a, TT.V + 0.9, 0, 1, { prep: 0.22, dur: 0.14, sobra: 0.12 }), ac = k01(a, TT.V + 1, TT.V + 1.1);
  return (
    <g>
      <Quadro id="p3a" p={[[34, 40], [1290, 40], [1190, 1040], [34, 1040]]} k={kA} dx={-600} dy={0}>
        <rect width={1920} height={1080} fill="#bfe3df" /><circle cx={620} cy={300} r={210} fill="#ffe27a" /><rect width={1300} height={1080} fill="url(#rB)" mask="url(#mS)" opacity={0.5} /><path d="M0 860 Q600 800 1300 860 V1080 H0 Z" fill="#9ecb7d" stroke={K} strokeWidth={7} />
        <g transform="translate(610 905) scale(1.2)"><Rede a={a} id="pr3" acorda={ac} /></g>
        {ac < 1 ? <Zzz a={a} x={330} y={440} cor={K} s={1.2} /> : <Pam x={250} y={350} txt="EI!" tam={130} s={mola(a, TT.V + 1.05)} rot={-12} />}
      </Quadro>
      <Quadro id="p3b" p={[[1332, 40], [1886, 40], [1886, 1040], [1232, 1040]]} k={kB} dx={700} dy={0}>
        <rect width={1920} height={1080} fill="#ffd34f" /><Raios cx={1590} cy={600} cor="#ffbf2e" g={a * 8} /><rect width={1920} height={1080} fill="url(#rA)" mask="url(#mS)" opacity={0.8} />
        <O x={1590 + puxa * 24} y={985} s={2.05} rot={puxa * 5} id="ov3" expr={a > TT.V + 0.9 ? "ri" : a > TT.V ? "surpresa" : "doce"} vira={a > TT.V + 0.9 ? 0.4 : -0.5} incl={2 * Math.sin(a * 3)} piscar={pisca(a, 0)}
          maoE={[lerp(-122, -20, puxa), lerp(-150, -96, puxa)]} maoD={[lerp(-40, 40, puxa), lerp(-128, -92, puxa)]} objE={puxa < 0.5 ? <g transform="translate(-22 -14)"><Prato a={a} /></g> : undefined} objFrente={puxa >= 0.5 ? <g transform="translate(0 -84)"><Prato a={a} seco /></g> : undefined} />
      </Quadro>
      <Narra a={a} t={TT.P1 + 0.25} x={78} y={78} w={1090} tam={90} txt={<><tspan fill={R}>1ª</tspan> NÃO QUER TRABALHAR</>} rot={-2} />
      {kV > 0 && (
        <g transform={`translate(960 ${930}) rotate(-1.4) scale(${lerp(1.9, 1, c01(kV)) * (1 + 0.04 * (kV - 1))})`} opacity={c01(kV * 3)}>
          <rect x={-810} y={-104} width={1620} height={214} fill={K} transform="translate(12 14)" /><rect x={-810} y={-104} width={1620} height={214} fill="#fffdf6" stroke={K} strokeWidth={10} />
          <text y={-12} fontFamily="Lon" fontSize={84} fill={K} textAnchor="middle">“SE ALGUÉM NÃO QUISER TRABALHAR,</text><text x={-150} y={82} fontFamily="Lon" fontSize={84} fill={R} textAnchor="middle">TAMBÉM NÃO COMA.”</text>
          <rect x={350} y={18} width={400} height={74} rx={10} fill={R} /><text x={550} y={74} fontFamily="Lon" fontSize={54} fill="#fffdf6" textAnchor="middle">2 TS 3:10</text>
        </g>
      )}
    </g>
  );
};
export const Hq: React.FC = () => {
  const a = useCurrentFrame() / 30;
  const cam1 = camera(a, [[0, 1, 960, 540], [1.75, 1.045, 960, 540], [2.08, 1.56, 540, 596], [3.35, 1.64, 520, 590], [3.62, 1.56, 1400, 556], [4.45, 1.64, 1430, 548], [4.68, 1.42, 960, 690], [5.2, 1.6, 960, 700]]);
  const cam2 = camera(a, [[TT.N, 1.0, 960, 540], [TT.C - 0.1, 1.03, 960, 540], [TT.C + 0.18, 1.32, 1200, 640], [TT.P1 - 0.3, 1.38, 1260, 660], [TT.P1, 2.6, 300, 700]]);
  const cam3 = camera(a, [[TT.P1, 1, 960, 540], [TT.V, 1.05, 960, 540], [TT.V + 0.1, 1, 960, 540], [TT.FIM, 1.05, 960, 540]]);
  const [tx, ty] = tremor(a, [TT.M + 0.2, TT.E, TT.C, TT.V + 0.08], 20, 0.35);
  const e = a >= TT.E ? lerp(3.2, 1, c01((a - TT.E) / 0.1)) * (1 + 0.05 * Math.sin((a - TT.E) * 12) * Math.exp(-(a - TT.E) * 4)) : 0;
  const rasga = k01(a, TT.N - 0.28, TT.N + 0.05), ras = rasga * rasga;
  const splash = (lado: number) => (
    <g clipPath={`url(#ras${lado})`} transform={`translate(${lado * ras * 1300} ${lado * ras * 260}) rotate(${lado * ras * 14} 960 540)`}>
      <rect width={1920} height={1080} fill="#ffd34f" /><Raios cx={960} cy={540} cor={R} n={18} g={a * 24} /><rect width={1920} height={1080} fill="url(#rA)" opacity={0.6} />
      <g transform={`translate(960 540) scale(${amassa(a, [TT.E + 0.1], 0.18).join(" ")}) translate(-960 -540)`}><Pam x={960} y={540} txt="ESQUECE." tam={330} s={e} rot={-6} r={0.92} fundo="#1d1310" /></g>
    </g>
  );
  return (
    <Base fundo="#fbf3df">
      <Defs />
      <defs><clipPath id="ras-1"><path d="M-900 -900 H1000 L930 120 L1010 300 L900 480 L1000 700 L910 900 L980 2000 H-900 Z" /></clipPath><clipPath id="ras1"><path d="M2900 -900 H1000 L930 120 L1010 300 L900 480 L1000 700 L910 900 L980 2000 H2900 Z" /></clipPath></defs>
      <g transform={`translate(${tx} ${ty})`}>
        <Fundo />
        {a < TT.E + 0.1 && <g transform={cam1}><Fundo /><Pagina1 a={a} /></g>}
        {a >= TT.N - 0.3 && a < TT.P1 && <g transform={cam2}><Fundo /><Pagina2 a={a} /></g>}
        {a >= TT.P1 && <g transform={cam3}><Fundo /><Pagina3 a={a} /></g>}
        {a >= TT.E && a < TT.N + 0.05 && <>{splash(-1)}{splash(1)}</>}
      </g>
    </Base>
  );
};
