// Curto 08 — MÓDULO ITEM 1 (Pedro no mar, Mt 14:30-31): A1 ("Um: Senhor, salva-me. Pedro tava afundando. Não dava tempo de frase
// bonita.") · A2 ("E logo Jesus estendeu a mão. Logo."). Faixa: T.A1 − 0,17 até T.C1 − 0,17. ids SVG com prefixo "i8".
// Tudo ancorado na fala (w/T). RITMO CALMO: 1–2 coisas animando por vez, letreiro um por vez; tremor SÓ no "Logo." (HIT).
//   i1  "Um: Senhor, salva-me."  volta o close do QUADRO 0 (mesmo enquadramento, sem o raio forte). Carimbo "1" cai em "Um:" e voa
//       pro slot 1 (acende vermelho com aro dourado); logo depois o rastreador some e a PLACA desce no topo e enche
//       SENHOR · SALVA · ME; Pedro grita com ondas de som douradas saindo da boca; cronômetro "1 s" ao lado.
//   i2  "Pedro tava afundando."  a placa sobe e some; plano aberto: Pedro de pé sobre a água perto do barco, vira a cabeça pra ONDA
//       gigante à esquerda e afunda (pés → joelhos → cintura). Etiqueta MT 14:30. Letreiro PEDRO TAVA / AFUNDANDO.
//   i3  "Não dava tempo de frase bonita."  close com a água no queixo; ele pensa num rolo comprido e floreado (balão de pensamento);
//       em "bonita" uma onda passa por trás dele e leva o balão embora, encharcado. Letreiro SEM TEMPO PRA / FRASE BONITA.
//   i4  "E logo Jesus estendeu a mão."  Jesus caminha sobre a água até o Pedro e estende a mão (MT 14:31); corte pro close das mãos
//       (MaosClose variante B) e o agarrão em "mão".
//   i5  "Logo."  HIT (único tremor): letreiro LOGO. grande; Jesus puxa o Pedro pra fora d'água e o segura; o mar começa a acalmar e a
//       câmera abre (saída pro CTA).
import { React, Easing, T, w, ir, pk, q, Etiqueta, FONTE, COR, VERM, TINTA, DOURADO, INICIO, tremor, amassa, L } from "./comum";
import type { Plano, Pt, Cam } from "./comum";
import { congela } from "../../estilo/dinamica";
import { Cintila } from "../05-celular-na-cama/elenco_terceiro";
import {
  MAR_QUADRO0, MAR_COR, MarTempestade, PedroNaAgua, PedroAndandoAgua, JesusNaAgua, MaosClose, BarcoDiscipulos, Cronometro, OndaSom,
  Respingo, GotaMar, PEDRO_AGUA, maoJesusAgua,
} from "./elenco_mar";
import { CAM_QUADRO0, PlacaQuadro0 } from "./quadro0";

// ------------------------------------------------------------------ utilidades
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const f1 = (n: number) => n.toFixed(1);
const io = Easing.inOut(Easing.cubic);
const sai = Easing.out(Easing.cubic);
const entra = Easing.in(Easing.quad);
const lin = (x: number) => x;
const hs = (i: number, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return v - Math.floor(v); };
/** pulso 0→1→0 em volta de t */
const bump = (a: number, t: number, up = 0.08, dn = 0.3) => (a < t - up || a > t + dn ? 0 : a < t ? sai((a - (t - up)) / up) : 1 - io((a - t) / dn));
/** envelope de uma palavra: sobe rápido em t, segura `dur`, some em .25 s */
const env = (a: number, t: number, dur: number) => c01((a - t + 0.03) / 0.08) * (1 - c01((a - t - dur) / 0.25));
/** Etiqueta usa quadros absolutos do vídeo (o vídeo começa em a = −INICIO) */
const fr = (t: number) => q(t + INICIO);
const at = (x: number, y: number, s: number, el: React.ReactNode, rot = 0) => <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${s})`}>{el}</g>;
/** câmera com tremor */
const camT = (z: number, x: number, y: number, a: number, hits: number[], amp = 16): Cam => {
  const [dx, dy] = tremor(a, hits, amp, 0.4);
  return [z, x - dx / z, y - dy / z];
};

// ------------------------------------------------------------------ marcas na fala
const M = {
  um: w("A1", "Um:"), senhor: w("A1", "Senhor,"), salva: w("A1", "salva-me."), pedro: w("A1", "Pedro"), tava: w("A1", "tava"),
  afund: w("A1", "afundando."), nao: w("A1", "Não"), dava: w("A1", "dava"), tempo: w("A1", "tempo"), frase: w("A1", "frase"),
  bonita: w("A1", "bonita."),
  e: w("A2", "E"), logo: w("A2", "logo", 1), jesus: w("A2", "Jesus"), estendeu: w("A2", "estendeu"), mao: w("A2", "mão."),
  logo2: w("A2", "Logo.", 2),
};
// inícios dos planos
const S1 = T.A1 - 0.17, S2 = M.pedro - 0.08, S3 = M.nao - 0.08, S4 = T.A2 - 0.08, S4B = M.estendeu + 0.2, S5 = M.logo2 - 0.06;
const FIM = T.C1 - 0.17;
/** o único golpe do módulo */
const HIT = M.logo2;

// ------------------------------------------------------------------ rastreador "1 · 2 · 3" (igual ao do Templo; aqui o slot 1 acende)
const SLOT_X = [118, 195, 272], SLOT_Y = 330;
const BATE1 = M.um - 0.06; // o carimbo "1" assenta
const VOO = 0.2, CHEGA = 0.42; // fica VOO s e chega ao rastreador em CHEGA s
const ACENDE1 = BATE1 + CHEGA;
/** depois que o slot acende, o rastreador some e a placa desce */
const R_SOME = ACENDE1 + 0.15;
const E_PL = ACENDE1 + 0.2;
const SLOTS_PL: [string, string, string] = ["SENHOR", "SALVA", "ME"];
const ENTRA_PL = [M.senhor, M.salva, M.salva + 0.36];
const E_CRONO = M.salva + 0.22;
const CRONO: Pt = [190, 705];

/** ícone do slot (centro na origem, cabe em r≈22): 0 = mãozinha saindo da água, 1 = cabeça baixa, 2 = cruz */
const IconeSlot: React.FC<{ i: number; cor: string; linha: string }> = ({ i, cor, linha }) => {
  const st = { fill: cor, stroke: linha, strokeWidth: 2.6, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  if (i === 0) {
    const ded: [number, number, number, number][] = [[-7, -2, -9, -15], [-2.4, -3, -3, -19], [2.4, -3, 3, -19], [7, -2, 9, -15]];
    return (
      <g transform="translate(0 -2)">
        {ded.map(([x0, y0, x1, y1], j) => <path key={j} d={`M${x0} ${y0} L${x1} ${y1}`} stroke={linha} strokeWidth={7.4} strokeLinecap="round" />)}
        <path d="M-9 4 L-17 -4" stroke={linha} strokeWidth={7.4} strokeLinecap="round" />
        {ded.map(([x0, y0, x1, y1], j) => <path key={`b${j}`} d={`M${x0} ${y0} L${x1} ${y1}`} stroke={cor} strokeWidth={3.6} strokeLinecap="round" />)}
        <path d="M-9 4 L-17 -4" stroke={cor} strokeWidth={3.6} strokeLinecap="round" />
        <rect x={-10.5} y={-6} width={21} height={20} rx={7} {...st} />
        <path d="M-23 12 q5.75 -6 11.5 0 q5.75 6 11.5 0 q5.75 -6 11.5 0 q5.75 6 11.5 0 L23 24 L-23 24 Z" fill="#bfe3f5" stroke={linha} strokeWidth={2.6} strokeLinejoin="round" />
      </g>
    );
  }
  if (i === 1)
    return (
      <g>
        <path d="M-19 17 C-18 4 -8 -2 2 1 C11 4 17 10 19 17 Z" {...st} />
        <g transform="rotate(36 2 2)">
          <circle cx={2} cy={-9} r={10.5} {...st} />
          <path d="M11 -7 l4 3 l-4 1.5" {...st} strokeWidth={2.2} />
          <path d="M3 -8 q3 2 6 0" stroke={linha} strokeWidth={2.2} fill="none" strokeLinecap="round" />
        </g>
      </g>
    );
  return (
    <g>
      <rect x={-4.5} y={-19} width={9} height={37} rx={2} {...st} />
      <rect x={-13} y={-10} width={26} height={9} rx={2} {...st} />
    </g>
  );
};

/** op = opacidade (some enquanto a placa está na tela) */
const Rastreador: React.FC<{ a: number; op?: number }> = ({ a, op = 1 }) => {
  if (op <= 0.01) return null;
  return (
    <g opacity={op}>
      <g transform="translate(195 330) rotate(-2) translate(-195 -330)" filter="url(#tintaFixa)">
        <path d="M58 286 L332 280 L336 376 L62 382 Z" fill={TINTA} opacity={0.22} transform="translate(6 9)" />
        <path d="M58 286 L332 280 L336 376 L62 382 Z" fill={COR.papelClaro} stroke={TINTA} strokeWidth={5} strokeLinejoin="round" />
        {[156.5, 233.5].map((x) => <circle key={x} cx={x} cy={SLOT_Y} r={5.5} fill={TINTA} />)}
        {SLOT_X.map((x, i) => {
          const ativo = i === 0 && a >= ACENDE1;
          // o "1" balança esperando até o carimbo chegar
          const espera = i === 0 && !ativo ? Math.sin(a * 7) * 7 : 0;
          const pop = ativo ? 0.6 + 0.4 * pk(a, ACENDE1, 0.4) : 1;
          const pul = ativo ? 1.12 + 0.05 * Math.sin(a * 6) : 1;
          const fundo = ativo ? VERM : "#e6d7b8";
          const corI = ativo ? "#fffaf0" : "#cdbd9c";
          const linI = ativo ? TINTA : "#a8977a";
          return (
            <g key={i} transform={`translate(${x} ${SLOT_Y}) rotate(${f1(espera)}) scale(${f1(pop * pul)})`}>
              {ativo && <circle r={40 + 4 * Math.sin(a * 6)} fill="none" stroke={DOURADO} strokeWidth={6} opacity={0.75} />}
              <circle r={30} fill={fundo} stroke={TINTA} strokeWidth={4.5} />
              <IconeSlot i={i} cor={corI} linha={linI} />
            </g>
          );
        })}
      </g>
    </g>
  );
};

/** carimbo grande "1": cai, amassa e assenta em BATE1; em +VOO voa pro slot 1 */
const Carimbo1: React.FC<{ a: number; x: number; y: number; r?: number; rot?: number }> = ({ a, x, y, r = 120, rot = -10 }) => {
  const t = BATE1;
  if (a < t - 0.14 || a > t + CHEGA) return null;
  const kk = c01((a - (t - 0.14)) / 0.5);
  const s0 = kk < 0.28 ? mix(2.2, 0.9, (kk / 0.28) ** 2) : kk < 0.6 ? mix(0.9, 1.05, (kk - 0.28) / 0.32) : mix(1.05, 1, (kk - 0.6) / 0.4);
  const sq = 0.12 * Math.sin(Math.PI * c01((kk - 0.26) / 0.3));
  const v = io(c01((a - t - VOO) / (CHEGA - VOO)));
  const tx = mix(x, SLOT_X[0], v), ty = mix(y, SLOT_Y, v) - Math.sin(v * Math.PI) * 90;
  const s = s0 * mix(1, 30 / r, v);
  const op = c01(kk * 4) * (v > 0.92 ? 1 - (v - 0.92) / 0.08 : 1);
  return (
    <g transform={`translate(${f1(tx)} ${f1(ty)}) rotate(${f1(rot * (1 - v))}) scale(${f1(s * (1 + sq))} ${f1(s * (1 - sq))})`} opacity={op} filter="url(#tintaFixa)">
      <circle r={r} fill="#fffaf0" opacity={0.92} />
      <circle r={r} fill="none" stroke={VERM} strokeWidth={14} />
      <circle r={r - 22} fill="none" stroke={VERM} strokeWidth={5} />
      <text y={r * 0.46} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={r * 1.3} fill={VERM}>1</text>
      {[0, 1, 2, 3, 4].map((i) => {
        const g = -Math.PI / 2 + (i - 2) * 0.42;
        return <g key={i} transform={`translate(${f1(Math.cos(g) * (r - 11))} ${f1(Math.sin(g) * (r - 11))})`}><Cintila r={9} cor={VERM} /></g>;
      })}
    </g>
  );
};

// ------------------------------------------------------------------ letreiro de papel (cada parte pode entrar depois: `on`)
type Parte = { t: string; cor?: string; on?: boolean };
const Letreiro: React.FC<{ x?: number; y: number; linhas: Parte[][]; tam: number; ks: number[]; rot?: number; sq?: [number, number] }> = ({ x = 540, y, linhas, tam, ks, rot = -2, sq = [1, 1] }) => {
  const k0 = ks[0] ?? 0;
  if (k0 <= 0.001) return null;
  const largs = linhas.map((l, i) => l.reduce((s, p) => s + p.t.length, 0) * tam * 0.5 * (i === 0 ? 1 : c01((ks[i] ?? 0) * 1.5)));
  const nVis = 1 + linhas.slice(1).reduce((s, _, i) => s + c01((ks[i + 1] ?? 0) * 1.5), 0);
  const wd = Math.max(...largs) + tam * 0.9, lh = tam * 1.08, h = lh * nVis + tam * 0.5;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${f1(k0 * sq[0])} ${f1(k0 * sq[1])})`} filter="url(#tintaFixa)">
      <path d={`M${-wd / 2 - 6} ${-h / 2 + 5} L${wd / 2 + 2} ${-h / 2 - 5} L${wd / 2 + 8} ${h / 2 + 2} L${-wd / 2 - 2} ${h / 2 + 8} Z`} fill={TINTA} opacity={0.22} transform="translate(8 12)" />
      <path d={`M${-wd / 2 - 6} ${-h / 2 + 5} L${wd / 2 + 2} ${-h / 2 - 5} L${wd / 2 + 8} ${h / 2 + 2} L${-wd / 2 - 2} ${h / 2 + 8} Z`} fill={COR.papelClaro} stroke={TINTA} strokeWidth={7} strokeLinejoin="round" />
      {linhas.map((l, i) => {
        const k = ks[i] ?? 0;
        if (k <= 0.001) return null;
        const yb = -h / 2 + tam * 0.25 + lh * i + lh * 0.5;
        return (
          <g key={i} transform={`translate(0 ${f1(yb)}) scale(${f1(k)})`}>
            <text y={tam * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} letterSpacing={1.5}>
              {l.map((p, j) => <tspan key={j} fill={p.cor ?? TINTA} opacity={p.on === false ? 0 : 1}>{p.t}</tspan>)}
            </text>
          </g>
        );
      })}
    </g>
  );
};

/** placa do quadro 0 já com as 3 palavras (entram em ENTRA_PL) */
const Placa: React.FC<{ a: number; dy?: number; op?: number; s?: number }> = ({ a, dy = 0, op = 1, s = 1 }) => (
  <g transform={`translate(540 ${f1(420 + dy)}) scale(${s.toFixed(3)}) translate(-540 -420)`} opacity={op}>
    <PlacaQuadro0 a={a} slots={SLOTS_PL} entra={ENTRA_PL} id="i8Pl" />
  </g>
);
const Crono1s: React.FC<{ a: number; k: number }> = ({ a, k }) =>
  k > 0.001 ? (
    <g transform={`translate(${CRONO[0]} ${f1(CRONO[1] + 4 * Math.sin(a * 3))}) rotate(${f1(-8 + 3 * Math.sin(a * 2.2))}) scale(${(0.95 * k).toFixed(3)})`}>
      <Cronometro a={a} texto="1 s" id="i8Cr" />
    </g>
  ) : null;

// ================================================================== i1 — "Um: Senhor, salva-me." (close do quadro 0 + placa enchendo)
const Q = MAR_QUADRO0;
const BOCA: Pt = [Q.pedro.x + PEDRO_AGUA.boca[0] * Q.pedro.s, Q.pedro.y + PEDRO_AGUA.boca[1] * Q.pedro.s];
const GRITA0 = M.senhor - 0.07, GRITA1 = M.salva + 0.95;
const cenaGrito = (a: number) => {
  const grita = a >= GRITA0 && a < GRITA1;
  const agua = ir(a, S1, S2, Q.pedro.agua, 0.45, lin);
  const raio = 0.32 * bump(a, M.senhor, 0.03, 0.3);
  const som = Math.max(env(a, M.senhor, 0.62), env(a, M.salva, 0.92));
  const braco = grita ? 1 - 0.1 * (0.5 + 0.5 * Math.sin(a * 11)) : 1;
  const onda = 0.3 * bump(a, M.salva + 0.75, 0.35, 0.5);
  return (
    <g>
      <MarTempestade a={a} raio={raio} parte="fundo" horizonte={Q.horizonte} raioX={Q.raioX} raioY={Q.raioY} id="i8m1" />
      <g transform={`translate(${Q.pedro.x} ${Q.pedro.y}) scale(${Q.pedro.s})`}>
        <PedroNaAgua a={a} agua={agua} braco={braco} expr={grita ? "grita" : "pavor"} olhar={[-1, -2]} id="i8Pd1" />
      </g>
      {/* o grito: ondas de som douradas saindo dos dois lados da boca */}
      {som > 0.01 && [-1, 1].map((l) => (
        <g key={l} transform={`translate(${f1(BOCA[0] + l * 50 * Q.pedro.s)} ${f1(BOCA[1] + 10)}) scale(1.45)`}>
          <OndaSom a={a + (l > 0 ? 0.27 : 0)} k={som} dir={l < 0 ? -166 : -14} abre={32} alcance={190} lw={4.4} />
        </g>
      ))}
      <MarTempestade a={a} parte="frente" frente={Q.frente} onda={onda} id="i8m1" />
    </g>
  );
};
const hudGrito = (a: number) => {
  const opR = 1 - ir(a, R_SOME, R_SOME + 0.14, 0, 1, lin);
  const kP = pk(a, E_PL, 0.32);
  return (
    <g>
      {kP > 0.001 && <Placa a={a} s={kP} dy={-30 * (1 - c01(kP))} />}
      <Crono1s a={a} k={pk(a, E_CRONO, 0.35)} />
      <Rastreador a={a} op={opR} />
      <Carimbo1 a={a} x={290} y={720} r={120} />
    </g>
  );
};

// ================================================================== i2 — "Pedro tava afundando." (plano aberto, onda gigante)
/** onda gigante (base na origem, crista em −alt, frente do lábio em x ≈ +150..+210, corpo pra esquerda até −900) */
const OndaGigante: React.FC<{ a: number; alt: number; curva: number }> = ({ a, alt: h, curva: c }) => {
  const lx = 150 + 60 * c, sw = 6 * Math.sin(a * 2.4);
  const topo = `M-1000 160 L-1000 ${f1(-h * 0.32)} C-640 ${f1(-h * 0.5)} -300 ${f1(-h * 0.92 + sw)} -40 ${f1(-h + sw)} C80 ${f1(-h * 1.02 + sw)} ${f1(lx)} ${f1(-h * 0.92)} ${f1(lx)} ${f1(-h * 0.78)}`;
  const labio = `C${f1(lx)} ${f1(-h * 0.66)} ${f1(90 + 40 * c)} ${f1(-h * 0.6)} ${f1(60 + 30 * c)} ${f1(-h * 0.7)}`;
  const face = `C30 ${f1(-h * 0.5)} 70 ${f1(-h * 0.22)} 190 160 Z`;
  const crista = `M-640 ${f1(-h * 0.5)} C-420 ${f1(-h * 0.7)} -260 ${f1(-h * 0.93 + sw)} -40 ${f1(-h + sw)} C80 ${f1(-h * 1.02 + sw)} ${f1(lx)} ${f1(-h * 0.92)} ${f1(lx)} ${f1(-h * 0.78)}`;
  return (
    <g filter="url(#t2)" strokeLinejoin="round" strokeLinecap="round">
      <path d={topo + labio + face} fill="#243b60" stroke={L} strokeWidth={6} />
      {/* face côncava mais clara embaixo do lábio */}
      <path d={`M${f1(60 + 30 * c)} ${f1(-h * 0.7)} C30 ${f1(-h * 0.5)} 70 ${f1(-h * 0.22)} 190 160 L60 160 C-40 ${f1(-h * 0.2)} -40 ${f1(-h * 0.5)} ${f1(10 + 20 * c)} ${f1(-h * 0.66)} Z`} fill="#3a557f" opacity={0.9} />
      {/* listras do corpo */}
      {[0.3, 0.5, 0.7].map((k, i) => (
        <path key={i} d={`M${f1(-900 + i * 60)} ${f1(-h * k * 0.6 + 40)} C${f1(-560 + i * 40)} ${f1(-h * k * 0.85)} ${f1(-260 + i * 50)} ${f1(-h * (k + 0.15))} ${f1(-60 + i * 30)} ${f1(-h * (k + 0.2))}`}
          fill="none" stroke="#7fa0c8" strokeWidth={5} opacity={0.35} />
      ))}
      {/* espuma da crista + lábio */}
      <path d={crista} fill="none" stroke={MAR_COR.espuma} strokeWidth={18} opacity={0.95} />
      <path d={crista} fill="none" stroke={L} strokeWidth={4} opacity={0.35} transform="translate(0 12)" />
      {Array.from({ length: 7 }, (_, i) => {
        const u = i / 6;
        const x = mix(-60, lx, u) + 10 * Math.sin(a * 6 + i), y = mix(-h, -h * 0.78, u * u) + 8 * Math.cos(a * 5 + i * 2);
        return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(12 + 8 * hs(i, 2))} fill={MAR_COR.espuma} stroke={L} strokeWidth={3.4} />;
      })}
      {/* borrifo saindo do lábio */}
      {Array.from({ length: 9 }, (_, i) => {
        const t = (a * 1.3 + hs(i, 5)) % 1;
        const x = lx - 30 + t * (120 + 160 * hs(i, 1)), y = -h * 0.86 - 80 * Math.sin(Math.PI * t) * hs(i, 3) + t * 90;
        return <circle key={`b${i}`} cx={f1(x)} cy={f1(y)} r={f1(5 + 5 * hs(i, 4))} fill={MAR_COR.gota} opacity={1 - t} />;
      })}
    </g>
  );
};
const PA = { x: 610, y: 1340, s: 1.45 };
const cenaAfunda = (a: number) => {
  const olha = ir(a, S2 + 0.04, M.tava + 0.1, 0, 1, io);
  const afunda = 0.12 * ir(a, S2, M.afund, 0, 1, lin) + 0.88 * ir(a, M.afund - 0.04, M.afund + 0.62, 0, 1, io);
  const u = ir(a, S2, S3, 0, 1, lin);
  return (
    <g>
      <MarTempestade a={a} parte="fundo" horizonte={800} raioX={880} raio={0.22 * bump(a, S2 + 0.55, 0.03, 0.3)} id="i8m2" />
      {at(890, 905, 0.56, <BarcoDiscipulos a={a} id="i8bc2" />)}
      {at(300 + 40 * u, 1530, 1, <OndaGigante a={a} alt={mix(660, 830, u)} curva={u} />)}
      {at(PA.x, PA.y, PA.s, <PedroAndandoAgua a={a} afunda={afunda} olhaOnda={olha} id="i8Pa" />)}
      <MarTempestade a={a} parte="frente" frente={1790} id="i8m2" />
    </g>
  );
};
const camAfunda: Plano["cam"] = (a) => [ir(a, S2, S3, 1.0, 1.07, lin), ir(a, S2, S3, 540, 570, lin), ir(a, S2, S3, 1060, 1110, lin)];
const L2 = Math.max(M.tava - 0.1, S2 + 0.2);
const hudAfunda = (a: number) => {
  const kS = ir(a, S2, S2 + 0.2, 0, 1, entra);
  return (
    <g>
      {kS < 1 && <Placa a={a} dy={-520 * kS} op={1 - kS} />}
      <Crono1s a={a} k={1 - kS} />
      <Etiqueta texto="MT 14:30" de={fr(S2 + 0.3)} x={880} y={1250} tam={56} rot={-3} />
      <Letreiro x={640} y={430} tam={92} linhas={[[{ t: "PEDRO TAVA" }], [{ t: "AFUNDANDO", cor: VERM }]]}
        ks={[pk(a, L2, 0.32), pk(a, M.afund - 0.08, 0.3)]} />
      <Rastreador a={a} op={ir(a, S2 + 0.16, S2 + 0.34, 0, 1, lin)} />
    </g>
  );
};

// ================================================================== i3 — "Não dava tempo de frase bonita." (close, balão com o rolo)
const P3 = { x: 440, y: 2150, s: 3.2 };
const BAL = { x: 770, y: 700, rx: 255, ry: 132 };
/** onda que passa por trás do Pedro e leva o balão: x da frente */
const T_ONDA = M.bonita + 0.05;
const DUR_ONDA = 1.0;
const frenteOnda = (a: number) => mix(-320, 2700, c01((a - T_ONDA) / DUR_ONDA));
const PEGA_X = BAL.x - BAL.rx + 40;
/** balão de pensamento (nuvem de lóbulos) centrado na origem */
const BalaoPensa: React.FC<{ rx: number; ry: number; cor: string; bolhas: Pt[] }> = ({ rx, ry, cor, bolhas }) => {
  const n = 11;
  const lob = Array.from({ length: n }, (_, i) => {
    const g = (i / n) * Math.PI * 2;
    return { x: Math.cos(g) * rx * 0.86, y: Math.sin(g) * ry * 0.8, r: (i % 2 ? 0.34 : 0.4) * ry + 18 };
  });
  return (
    <g filter="url(#t2)">
      <ellipse cx={10} cy={16} rx={rx * 1.02} ry={ry * 1.02} fill={TINTA} opacity={0.18} />
      {bolhas.map(([x, y], i) => <circle key={`s${i}`} cx={x} cy={y} r={[22, 15, 10][i] ?? 10} fill={cor} stroke={L} strokeWidth={5} />)}
      {lob.map((l, i) => <circle key={`c${i}`} cx={f1(l.x)} cy={f1(l.y)} r={f1(l.r)} fill={cor} stroke={L} strokeWidth={10} />)}
      <ellipse rx={rx * 0.86} ry={ry * 0.8} fill={cor} stroke={L} strokeWidth={10} />
      {lob.map((l, i) => <circle key={`f${i}`} cx={f1(l.x)} cy={f1(l.y)} r={f1(l.r - 4)} fill={cor} />)}
      <ellipse rx={rx * 0.86} ry={ry * 0.8} fill={cor} />
    </g>
  );
};
const VERSOS = ["Ó Altíssimo,", "Sublime,", "Excelso,", "Onipotente,", "Magnífico", "Rei dos reis,", "de glória", "em glória…", "Eterno,", "Santíssimo…"];
/** rolo comprido e floreado: origem no meio do rolo de cima; desenrola pra baixo até `comp` (k 0..1). molhado 0..1 */
const RoloFloreado: React.FC<{ a: number; k: number; comp: number; molhado: number }> = ({ a, k, comp, molhado }) => {
  const W = 236, len = Math.max(30, comp * k);
  const papel = molhado > 0 ? `rgb(${f1(mix(250, 196, molhado))},${f1(mix(240, 212, molhado))},${f1(mix(214, 222, molhado))})` : "#faf0d6";
  const ondaB = (x: number) => 6 * Math.sin(x / 26 + a * 3);
  const xs = Array.from({ length: 13 }, (_, i) => -W / 2 + (i * W) / 12);
  const base = xs.map((x) => `L${f1(x)} ${f1(len + ondaB(x))}`).reverse().join(" ");
  const folha = `M${-W / 2} 0 L${W / 2} 0 L${W / 2} ${f1(len + ondaB(W / 2))} ${base} Z`;
  return (
    <g filter="url(#t2)" strokeLinejoin="round" strokeLinecap="round">
      <defs><clipPath id="i8roloC"><path d={folha} /></clipPath></defs>
      <path d={folha} fill={papel} stroke={L} strokeWidth={5} />
      <g clipPath="url(#i8roloC)">
        {/* moldura floreada */}
        <path d={`M${-W / 2 + 14} 22 L${-W / 2 + 14} ${comp}`} stroke="#c9963a" strokeWidth={3} opacity={0.8} />
        <path d={`M${W / 2 - 14} 22 L${W / 2 - 14} ${comp}`} stroke="#c9963a" strokeWidth={3} opacity={0.8} />
        {VERSOS.map((v, i) => {
          const y = 66 + i * 64;
          const cap = i === 0;
          return (
            <g key={i} opacity={1 - 0.55 * molhado}>
              <text x={0} y={y} textAnchor="middle" fontFamily={FONTE.mao} fontSize={cap ? 40 : 36} fill={i % 3 === 0 ? "#8f3427" : TINTA}
                transform={molhado > 0 ? `translate(0 ${f1(molhado * (4 + 6 * hs(i, 7)))}) skewX(${f1(molhado * 6)})` : undefined}>{v}</text>
              {/* floreio embaixo do verso */}
              <path d={`M-62 ${y + 16} q16 -12 31 0 t31 0 t31 0 t31 0`} fill="none" stroke="#c9963a" strokeWidth={2.6} opacity={0.75} />
              {molhado > 0.05 && <path d={`M${f1(-40 + 80 * hs(i, 3))} ${y + 4} l0 ${f1(20 + 40 * molhado * hs(i, 6))}`} stroke="#5d6f8f" strokeWidth={4} opacity={0.5 * molhado} />}
            </g>
          );
        })}
        {molhado > 0 && <rect x={-W / 2} y={0} width={W} height={len + 20} fill="#5d80a6" opacity={0.22 * molhado} />}
      </g>
      {/* rolo de baixo (ainda enrolado) */}
      <g transform={`translate(0 ${f1(len)})`}>
        <rect x={-W / 2 - 12} y={-14} width={W + 24} height={30} rx={14} fill={papel} stroke={L} strokeWidth={5} />
        <circle cx={-W / 2 - 16} cy={1} r={11} fill="#b8862a" stroke={L} strokeWidth={4} />
        <circle cx={W / 2 + 16} cy={1} r={11} fill="#b8862a" stroke={L} strokeWidth={4} />
      </g>
      {/* rolo de cima */}
      <rect x={-W / 2 - 14} y={-16} width={W + 28} height={32} rx={15} fill="#e9d29a" stroke={L} strokeWidth={5} />
      <circle cx={-W / 2 - 20} cy={0} r={13} fill="#b8862a" stroke={L} strokeWidth={4} />
      <circle cx={W / 2 + 20} cy={0} r={13} fill="#b8862a" stroke={L} strokeWidth={4} />
      {/* pingos de encharcado */}
      {molhado > 0.1 && [0, 1, 2, 3].map((i) => {
        const t = (a * 1.6 + i / 4) % 1;
        return <g key={i} transform={`translate(${f1(-W / 2 + 30 + i * 58)} ${f1(len + 20 + t * 120)})`}><GotaMar s={1.3} op={molhado * (1 - t)} /></g>;
      })}
    </g>
  );
};
/** onda horizontal (frente em x = 0, corpo pra esquerda, base em y = 0) */
const OndaVarre: React.FC<{ a: number }> = ({ a }) => {
  const sw = 8 * Math.sin(a * 7);
  const d = `M-1500 80 L-1500 -20 C-1100 -30 -860 -40 -700 -80 C-520 -130 -380 -300 -260 -400 C-110 -470 70 ${f1(-450 + sw)} 120 -360 C160 -290 120 -228 62 -232 C24 -236 6 -266 24 -304 C-34 -200 -6 -60 70 80 Z`;
  return (
    <g filter="url(#t2)" strokeLinejoin="round" strokeLinecap="round">
      <path d={d} fill="#2d466e" stroke={L} strokeWidth={6} />
      <path d="M24 -304 C-34 -200 -6 -60 70 80 L-60 80 C-110 -40 -90 -200 -20 -330 Z" fill="#4a6590" opacity={0.85} />
      {[0, 1, 2].map((i) => <path key={i} d={`M${-640 + i * 90} ${-60 - i * 30} C${-520 + i * 70} ${-110 - i * 40} ${-420 + i * 60} ${-220 - i * 40} ${-300 + i * 60} ${-320 - i * 20}`} fill="none" stroke="#7fa0c8" strokeWidth={5} opacity={0.35} />)}
      <path d={`M-560 -150 C-460 -230 -380 -320 -260 -400 C-110 -470 70 ${f1(-450 + sw)} 120 -360`} fill="none" stroke={MAR_COR.espuma} strokeWidth={20} />
      {Array.from({ length: 8 }, (_, i) => {
        const u = i / 7;
        return <circle key={i} cx={f1(mix(-220, 130, u) + 8 * Math.sin(a * 9 + i))} cy={f1(mix(-420, -330, u * u) + 8 * Math.cos(a * 8 + i))} r={f1(14 + 9 * hs(i, 1))} fill={MAR_COR.espuma} stroke={L} strokeWidth={3.4} />;
      })}
      {Array.from({ length: 12 }, (_, i) => {
        const t = (a * 2.2 + hs(i, 5)) % 1;
        return <circle key={`g${i}`} cx={f1(60 + t * (160 + 200 * hs(i, 2)))} cy={f1(-380 - 160 * Math.sin(Math.PI * t) * hs(i, 3) + 200 * t * t)} r={f1(6 + 6 * hs(i, 4))} fill={MAR_COR.gota} opacity={1 - t} />;
      })}
    </g>
  );
};
const zoom3 = (a: number) => ir(a, S3, S4, 1.08, 1.14, lin);
const cenaPensa = (a: number) => {
  const z = zoom3(a);
  const zt = `translate(540 1100) scale(${z.toFixed(4)}) translate(-540 -1100)`;
  const kB = pk(a, M.nao - 0.02, 0.36);
  const desenrola = ir(a, M.nao + 0.1, M.bonita + 0.05, 0, 1, sai);
  const fo = frenteOnda(a);
  const leva = Math.max(0, fo - PEGA_X);
  const molhado = c01(leva / 260);
  const dx = leva * 0.92, dy = -leva * 0.22, rot = Math.min(55, leva * 0.05);
  const toca = T_ONDA + ((PEGA_X + 320) / 3020) * DUR_ONDA;
  const agua = ir(a, S3, S4, 0.9, 1, lin);
  const olhar: Pt = a < toca ? [3.5, -4] : [4, -1];
  return (
    <g>
      <g transform={zt}>
        <MarTempestade a={a} parte="fundo" horizonte={Q.horizonte} id="i8m3" />
      </g>
      {/* balão + rolo (atrás do Pedro) */}
      {kB > 0.001 && leva < 1500 && (
        <g transform={`translate(${f1(BAL.x + dx)} ${f1(BAL.y + dy)}) rotate(${f1(rot)}) scale(${f1(kB)})`}>
          <BalaoPensa rx={BAL.rx} ry={BAL.ry} cor={molhado > 0 ? "#e3e8ee" : "#fffaf0"} bolhas={[[-205, 115], [-238, 140], [-262, 160]]} />
          <g transform="translate(40 -84)"><RoloFloreado a={a} k={desenrola} comp={720} molhado={molhado} /></g>
        </g>
      )}
      {a >= T_ONDA && fo < 3200 && at(fo, 1470, 1.6, <OndaVarre a={a} />)}
      {/* respingo no balão quando a onda pega */}
      {at(PEGA_X + 60, BAL.y + 40, 1.6, <Respingo k={ir(a, toca, toca + 0.55, 0, 1, lin)} r={150} n={14} seed={6} anel={false} />)}
      <g transform={zt}>
        {at(P3.x, P3.y, P3.s, <PedroNaAgua a={a} agua={agua} braco={0.12} expr="pavor" olhar={olhar} id="i8Pd3" />)}
        <MarTempestade a={a} parte="frente" frente={1640} id="i8m3" />
      </g>
    </g>
  );
};
const hudPensa = (a: number) => (
  <g>
    <Letreiro x={660} y={420} tam={86} linhas={[[{ t: "SEM TEMPO PRA" }], [{ t: "FRASE BONITA", cor: VERM }]]}
      ks={[pk(a, M.dava - 0.1, 0.32), pk(a, M.frase - 0.08, 0.3)]} />
    <Rastreador a={a} />
  </g>
);

// ================================================================== i4 — "E logo Jesus estendeu a mão." (Jesus sobre a água + close das mãos)
const SJ = 1.9, SUP4 = 1380, PX4 = 810;
const EST0 = M.estendeu - 0.06;
const cenaJesus = (a: number) => {
  const est = ir(a, EST0, EST0 + 0.32, 0, 1, sai);
  const anda = c01((a - S4) / (EST0 - S4));
  const jx = mix(170, 330, io(anda));
  const passo = (1 - est) * Math.sin((a - S4) * 7);
  const aguaP = ir(a, S4, S4B, 0.62, 0.8, lin);
  const py = SUP4 + 30 - PEDRO_AGUA.linhaAgua(aguaP) * SJ;
  return (
    <g>
      <MarTempestade a={a} parte="fundo" horizonte={820} calma={0.04} id="i8m4" />
      {at(905, 930, 0.52, <BarcoDiscipulos a={a} id="i8bc4" />)}
      <g transform={`translate(${PX4} ${f1(py)}) scale(${SJ})`}>
        <g transform="scale(-1 1)"><PedroNaAgua a={a} agua={aguaP} braco={1} expr={est > 0.5 ? "grita" : "pavor"} olhar={[4, -3]} lw={4} id="i8Pd4" /></g>
      </g>
      <g transform={`translate(${f1(jx)} ${f1(SUP4 - 7 * Math.abs(passo))}) rotate(${f1(2.2 * passo)} 0 -150) scale(${SJ})`}>
        <JesusNaAgua a={a} estende={est} expr={est > 0.3 ? "sorri" : "calmo"} id="i8Js4" />
      </g>
      <MarTempestade a={a} parte="frente" frente={1800} id="i8m4" />
    </g>
  );
};
const camJesus: Plano["cam"] = (a) => {
  const u = ir(a, S4, S4B, 0, 1, lin), v = ir(a, EST0 - 0.1, S4B, 0, 1, io);
  return [1.0 + 0.05 * u + 0.08 * v, mix(540, 600, v), mix(1080, 1120, v)];
};
const hudEtiq31 = (a: number) => (
  <g>
    <Etiqueta texto="MT 14:31" de={fr(S4 + 0.2)} x={800} y={600} tam={58} rot={-3} />
    <Rastreador a={a} />
  </g>
);
const hudMaos = (a: number) => (
  <g>
    <Etiqueta texto="MT 14:31" de={fr(S4 + 0.2)} x={270} y={560} tam={58} rot={-3} />
    <Rastreador a={a} />
  </g>
);

const cenaMaos = (a: number) => {
  const toque = a < M.mao ? ir(a, S4B, M.mao, 0.56, 0.8, lin) : ir(a, M.mao, M.mao + 0.22, 0.8, 1, sai);
  const est = ir(a, M.mao, M.mao + 0.5, 0, 1, lin);
  return <MaosClose a={a} toque={toque} variante="B" estouro={est} id="i8mc" />;
};
const camMaos: Plano["cam"] = (a) => [ir(a, S4B, S5, 1.0, 1.07, lin) + 0.03 * bump(a, M.mao, 0.03, 0.3), 540, ir(a, S4B, S5, 980, 1010, lin)];

// ================================================================== i5 — "Logo." (HIT: Jesus puxa e segura o Pedro; o mar começa a acalmar)
const SUP5 = 1370, JX5 = 350, PX5 = 700;
const cenaLogo = (a: number) => {
  const aa = congela(a, [HIT], 3);
  const puxa = ir(aa, HIT - 0.04, HIT + 0.42, 0.1, 0.75, sai);
  const sobe = ir(aa, HIT - 0.02, HIT + 0.45, 0, 1, sai);
  const aguaP = mix(0.72, 0, sobe);
  const mj = maoJesusAgua(1, puxa);
  const mjT: Pt = [JX5 + mj[0] * SJ, SUP5 + mj[1] * SJ];
  const py = SUP5 + 30 - PEDRO_AGUA.linhaAgua(aguaP) * SJ;
  const alvo: Pt = [-(mjT[0] - PX5) / SJ - 6, (mjT[1] - py) / SJ + 4];
  const calma = ir(a, HIT, FIM + 0.2, 0, 0.5, lin);
  const exprP = aa < HIT + 0.1 ? "pavor" : aa < HIT + 0.5 ? "alivio" : "sorri";
  return (
    <g>
      <MarTempestade a={a} parte="fundo" horizonte={820} calma={calma} id="i8m5" />
      {at(880, 935, 0.58, <BarcoDiscipulos a={a} balanco={1 - calma} id="i8bc5" />)}
      <g transform={`translate(${PX5} ${f1(py)}) scale(${SJ})`}>
        <g transform="scale(-1 1)"><PedroNaAgua a={a} agua={aguaP} alvo={alvo} expr={exprP} lw={4} id="i8Pd5" balanca={0.4} /></g>
      </g>
      {at(JX5, SUP5, SJ, <JesusNaAgua a={a} estende={1} puxa={puxa} expr="sorri" vento={1 - calma} id="i8Js5" />)}
      {/* a água estoura quando ele sai */}
      {at(PX5 - 20, SUP5 + 30, 1.6, <Respingo k={ir(aa, HIT, HIT + 0.6, 0, 1, lin)} r={170} n={16} seed={3} />)}
      <MarTempestade a={a} parte="frente" frente={1800} calma={calma} id="i8m5" />
    </g>
  );
};
const camLogo: Plano["cam"] = (a) => {
  const u = ir(a, HIT + 0.1, FIM, 0, 1, io);
  const z = mix(1.16, 1.0, u) + 0.04 * bump(a, HIT, 0.03, 0.35);
  return camT(z, mix(570, 540, u), mix(1150, 1060, u), a, [HIT], 18);
};
const hudLogo = (a: number) => {
  const aa = congela(a, [HIT], 3);
  const [sx, sy] = amassa(aa, [HIT + 0.05], 0.16, 0.34);
  const clarao = 0.42 * bump(a, HIT, 0.02, 0.28);
  return (
    <g>
      <Letreiro x={640} y={440} tam={170} linhas={[[{ t: "LOGO.", cor: VERM }]]} ks={[pk(a, HIT - 0.05, 0.3)]} sq={[sx, sy]} rot={-3} />
      <Rastreador a={a} />
      {clarao > 0.01 && <rect x={0} y={0} width={1080} height={1920} fill="#fff4d6" opacity={clarao} />}
    </g>
  );
};

// ================================================================== planos
export const PLANOS_ITEM1: Plano[] = [
  // 1 · "Um: Senhor, salva-me." — close do quadro 0; carimbo 1 → slot 1; placa desce e enche SENHOR · SALVA · ME; grito; cronômetro 1 s
  { de: S1, cam: CAM_QUADRO0, cena: cenaGrito, hud: hudGrito },
  // 2 · "Pedro tava afundando." — plano aberto: onda gigante à esquerda, ele afunda; MT 14:30
  { de: S2, cam: camAfunda, cena: cenaAfunda, hud: hudAfunda },
  // 3 · "Não dava tempo de frase bonita." — close, água no queixo; balão com o rolo floreado que a onda leva
  { de: S3, cena: cenaPensa, hud: hudPensa },
  // 4 · "E logo Jesus estendeu a mão." — Jesus vem andando sobre a água e estende a mão; MT 14:31
  { de: S4, cam: camJesus, cena: cenaJesus, hud: hudEtiq31 },
  // 4b · "a mão." — close das mãos (outro ângulo) e o agarrão
  { de: S4B, cam: camMaos, cena: cenaMaos, hud: hudMaos },
  // 5 · "Logo." — HIT: LOGO.; Jesus puxa e segura o Pedro; o mar começa a acalmar; câmera abre (saída pro CTA)
  { de: S5, cam: camLogo, cena: cenaLogo, hud: hudLogo },
];
