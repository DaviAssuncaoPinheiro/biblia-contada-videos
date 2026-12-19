// Ep. 19 — peças só do GANCHO (ids SVG com prefixo "g19").
//   QuartoQ0G     cópia parametrizável do QUADRO 0 (mesma imagem com os valores padrão): deixa animar a ovelha e estourar o balão.
//   EstouroBolha  o balão do pesadelo estourando como bolha de sabão (película, gotinhas, poeira de estrela, "puf" da cobra).
//   QuartoJesus   o mesmo quarto em outro enquadramento: cama à ESQUERDA, Jesus à DIREITA na frente da janela que doura.
//   RoloJo        rolo que abre (abre 0..1) nas mãos de Jesus.
//   NuvemTipo     nuvenzinha de sonho (cinza/gaveta, roxa/máscara, dourada/luz — iguais aos ícones do Hud19) com apaga/brilha.
//   SeloLacre     selo "?" lacrado (cera vermelha) que vira o selo do HUD ("hud" 0..1).
import React from "react";
import { Easing } from "remotion";
import { L, DOURADO, ROXO_MENTIRA, FONTE } from "./comum";
import { OvelhaPijama, Quarto19, Cama19, NuvemSonho19, Cobra19, CriadoMudo19, mix } from "./elenco19";
import type { OvelhaPijamaProps } from "./elenco19";
import { Q0 } from "./quadro0";
import { Pessoa2, JESUS2 } from "../../estilo/v2/pessoa2";
import type { Pessoa2Props } from "../../estilo/v2/pessoa2";

const c01 = (x: number) => Math.min(1, Math.max(0, x));
const f1 = (n: number) => n.toFixed(1);
const eo = (x: number) => Easing.out(Easing.cubic)(c01(x));

// ================================================================== QUADRO 0 parametrizável
/**
 * Mesmo desenho do CenaQuadro0 (susto = 1). Com os padrões é a MESMA imagem; `ov` troca a atuação da ovelha,
 * `nuvem` 0..1 (0 = estourou), `incha` = escala do balão antes de estourar, `estouro` 0..1 = progresso do estouro (−1 = nada).
 */
export const QuartoQ0G: React.FC<{ a: number; bote?: number; pulo?: number; nuvem?: number; incha?: number; estouro?: number; ov?: Partial<OvelhaPijamaProps>; dy?: number; id?: string }> = ({
  a, bote = 0.55, pulo = 0, nuvem = 1, incha = 1, estouro = -1, ov = {}, dy = 0, id = "g19q",
}) => {
  const O = Q0.ovelha;
  const tremeN = nuvem > 0.5 ? 4 * Math.sin(a * 37) * c01(bote) : 0;
  const { x: nx, y: ny } = Q0.nuvem;
  return (
    <g>
      <Quarto19 a={a} chao={1420} janela={[860, 560]} id={`${id}qt`} />
      <CriadoMudo19 x={140} y={1420} s={0.95} tela={0} />
      <Cama19 x={Q0.cama.x} y={Q0.cama.y} w={Q0.cama.w} cobertor={0.55}>
        <g transform={`translate(${O.x} ${f1(O.y - 50 * pulo + dy)}) scale(${O.s}) rotate(${f1(-3 + 4 * Math.sin(a * 30) * pulo)})`}>
          <OvelhaPijama
            id={`${id}ov`} sentada expr="medo" suor={1} gorro={-18 + 30 * pulo}
            maoE={[-120, -150 - 30 * pulo]} maoD={[118, -160 - 30 * pulo]} olhar={[-4, -6]} incl={-4} reacao
            {...ov}
          />
        </g>
      </Cama19>
      {nuvem > 0.001 && (
        <g transform={`translate(${f1(tremeN)} 0) translate(${nx} ${ny}) scale(${incha.toFixed(3)}) translate(${-nx} ${-ny})`}>
          <NuvemSonho19 x={nx} y={ny} rx={Q0.nuvem.rx} ry={Q0.nuvem.ry} k={nuvem} cauda={Q0.cabeca} cor="#3d2f62" tom="#9a7fd6" id={`${id}nv`}>
            <rect x={-400} y={-300} width={800} height={600} fill="#3d2f62" />
            <circle cx={-170} cy={-90} r={58} fill="#f4e7b5" opacity={0.18} />
            <path d="M-360 150 C-250 110 -150 140 -60 118 C40 96 160 130 360 104 L360 300 L-360 300 Z" fill="#2a2147" />
            {[-300, -230, -120, 40, 170, 280].map((x, i) => <path key={i} d={`M${x} ${130 - (i % 2) * 8} l-14 -46 M${x + 10} ${128} l4 -54 M${x + 20} ${130} l16 -40`} stroke="#5b8a4a" strokeWidth={7} strokeLinecap="round" />)}
            <g transform="translate(-170 150) rotate(14) scale(0.86)"><Cobra19 a={a} bote={bote} s={1} /></g>
          </NuvemSonho19>
        </g>
      )}
      {estouro >= 0 && <EstouroBolha k={estouro} x={nx} y={ny} rx={Q0.nuvem.rx} ry={Q0.nuvem.ry} cauda={Q0.cabeca} />}
    </g>
  );
};

/** estrelinha de 4 pontas */
const Estrela4: React.FC<{ s: number; cor: string }> = ({ s, cor }) => (
  <path d={`M0 ${-s} Q0 0 ${s} 0 Q0 0 0 ${s} Q0 0 ${-s} 0 Q0 0 0 ${-s} Z`} fill={cor} stroke={L} strokeWidth={2.4} strokeLinejoin="round" />
);

// ================================================================== ESTOURO DE BOLHA
/** `k` 0..1 = progresso (≈ 0,7 s). Película que racha e se abre, gotinhas que voam, poeira de estrela, "puf" onde estava a cobra, bolinhas da cauda estourando. */
export const EstouroBolha: React.FC<{ k: number; x: number; y: number; rx: number; ry: number; cauda?: [number, number] }> = ({ k, x, y, rx, ry, cauda }) => {
  if (k >= 1) return null;
  const e = eo(k);
  const some = 1 - c01((k - 0.3) / 0.6);
  const puf = 1 - c01((k - 0.12) / 0.45);
  return (
    <g>
      {/* película se abrindo em pedaços (arcos tracejados) */}
      <g transform={`translate(${x} ${y})`} opacity={1 - c01(k / 0.55)}>
        <ellipse rx={rx * (1.02 + 0.22 * e)} ry={ry * (1.02 + 0.26 * e)} fill="none" stroke="#e9e3ff" strokeWidth={14 * (1 - e) + 3} strokeDasharray="90 60" strokeLinecap="round" />
        <ellipse rx={rx * (0.9 + 0.3 * e)} ry={ry * (0.86 + 0.34 * e)} fill="none" stroke="#b9a7f0" strokeWidth={8 * (1 - e) + 2} strokeDasharray="50 80" strokeDashoffset={40} strokeLinecap="round" />
      </g>
      {/* "puf" de fumaça lilás onde estava a cobra */}
      {puf > 0.01 && <g opacity={0.75 * puf}>
        {[[-170, 60, 46], [-110, 30, 36], [-220, 20, 34], [-150, 100, 30]].map(([dx, dy, r], i) => (
          <circle key={i} cx={x + dx + i * 6 * e} cy={y + dy - 50 * e} r={r * (0.6 + 0.7 * e)} fill="#e4dcfa" stroke="#8e78b8" strokeWidth={3} />
        ))}
      </g>}
      {/* gotinhas */}
      {Array.from({ length: 16 }, (_, i) => {
        const t = (i / 16) * Math.PI * 2 + 0.2;
        const d = 1 + 0.55 * e;
        return <circle key={i} cx={x + Math.cos(t) * rx * d} cy={y + Math.sin(t) * ry * d} r={(9 + (i % 3) * 3) * (1 - e * 0.8)} fill="#f1ecff" stroke={L} strokeWidth={2.6} opacity={some} />;
      })}
      {/* poeira de estrela */}
      {Array.from({ length: 9 }, (_, i) => {
        const t = (i / 9) * Math.PI * 2 + 0.6;
        const d = 0.4 + 0.9 * e;
        return (
          <g key={i} transform={`translate(${f1(x + Math.cos(t) * rx * d)} ${f1(y + Math.sin(t) * ry * d)}) rotate(${f1(120 * e + i * 20)}) scale(${f1(1.2 - 0.5 * e)})`} opacity={some}>
            <Estrela4 s={16 + (i % 3) * 6} cor={i % 2 ? "#fff3c4" : "#ffffff"} />
          </g>
        );
      })}
      {/* bolinhas da cauda estourando uma a uma */}
      {cauda && [0.28, 0.52, 0.74].map((t, i) => {
        const px = cauda[0] + (x - cauda[0]) * t * 0.82, py = cauda[1] + (y - cauda[1]) * t * 0.82;
        const kk = c01((k - 0.06 * (2 - i)) / 0.25);
        if (kk >= 1) return null;
        return <circle key={i} cx={px} cy={py} r={(14 + i * 10) * (1 + 0.6 * kk)} fill="none" stroke="#e9e3ff" strokeWidth={6 * (1 - kk)} strokeDasharray="12 10" opacity={1 - kk} />;
      })}
    </g>
  );
};

// ================================================================== QUARTO COM JESUS
/** posições do enquadramento com Jesus (cena 1080 × 1920) */
export const QJ = {
  cama: { x: 330, y: 1250, w: 500 },
  ovelha: { x: 340, y: 1290, s: 1.45 },
  /** topo da cabeça da ovelha (de onde saem as nuvenzinhas) */
  cabeca: [345, 900] as [number, number],
  jesus: { x: 700, y: 1440, s: 1.7 },
  janela: [780, 560] as [number, number],
  /** as 3 nuvenzinhas: cinza (cabeça), roxa (mentira), dourada (Deus) — Deus do lado direito */
  nuvens: [[185, 650], [362, 552], [540, 650]] as [number, number][],
  /** centro do rolo (cena) */
  rolo: [700, 1440 - 150 * 1.7] as [number, number],
} as const;

/** a luz de Deus (dourado contido): janela que doura + feixe até a cama + parede esquentando. Desenhada atrás dos personagens. */
export const LuzJanela: React.FC<{ a: number; k: number }> = ({ a, k }) => {
  if (k <= 0.001) return null;
  const [jx, jy] = QJ.janela;
  return (
    <g>
      {/* parede esquentando (tira o roxo) */}
      <rect x={-400} y={-400} width={1880} height={2720} fill="#f2b45a" opacity={0.13 * k} />
      {/* feixe da janela até a cama */}
      <path d={`M${jx - 140} ${jy + 120} L${jx + 140} ${jy + 160} L${jx - 60} 1500 L${jx - 560} 1460 Z`} fill="#ffe2a0" opacity={0.2 * k} filter="url(#bri2)" />
      {/* brilho da janela */}
      <ellipse cx={jx} cy={jy} rx={260} ry={290} fill="#ffd77a" opacity={(0.45 + 0.05 * Math.sin(a * 2.2)) * k} filter="url(#bri2)" />
      <rect x={jx - 150} y={jy - 170} width={300} height={340} rx={14} fill="#ffe7a6" opacity={0.85 * k} />
      <path d={`M${jx} ${jy - 170} V${jy + 170} M${jx - 150} ${jy} H${jx + 150}`} stroke="#e9dcc0" strokeWidth={9} opacity={k} />
      <rect x={jx - 150} y={jy - 170} width={300} height={340} rx={14} fill="none" stroke={L} strokeWidth={6} opacity={k} />
    </g>
  );
};

/** rolo nas mãos (centro 0,0). `abre` 0..1; `hw` = meia largura aberta. */
export const RoloJo: React.FC<{ abre: number; hw?: number; id?: string }> = ({ abre, hw: HW = 105, id = "g19rl" }) => {
  const hw = HW * Math.max(0.1, c01(abre)), h = 112;
  return (
    <g strokeLinejoin="round">
      <clipPath id={id}><rect x={-hw} y={-h} width={hw * 2} height={h * 2} /></clipPath>
      <path d={`M${-hw} ${-h / 2} L${hw} ${-h / 2 - 4} L${hw} ${h / 2} L${-hw} ${h / 2 + 4} Z`} fill="#f4e6c4" stroke={L} strokeWidth={4} />
      <g clipPath={`url(#${id})`} stroke={L} strokeWidth={3} opacity={0.35} strokeLinecap="round">
        {[-30, -12, 6, 24].map((y, i) => <path key={i} d={`M${-HW + 22} ${y} L${HW - 22 - (i % 2) * 30} ${y + 1}`} />)}
      </g>
      {[-1, 1].map((l) => (
        <g key={l} transform={`translate(${l * hw} 0)`}>
          <rect x={-12} y={-h / 2 - 14} width={24} height={h + 28} rx={10} fill="#d9c49a" stroke={L} strokeWidth={4} />
          <rect x={-7} y={-h / 2 - 28} width={14} height={16} rx={4} fill="#8a5631" stroke={L} strokeWidth={3} />
          <rect x={-7} y={h / 2 + 12} width={14} height={16} rx={4} fill="#8a5631" stroke={L} strokeWidth={3} />
        </g>
      ))}
    </g>
  );
};

/** Jesus de pé segurando o rolo na frente do peito (pés na origem, escala 1 = Pessoa2). `rolo` 0..1 abre. */
export const JesusRolo: React.FC<{ a: number; rolo: number; id: string } & Partial<Pessoa2Props>> = ({ a, rolo, id, ...p }) => {
  const hw = 105 * Math.max(0.1, c01(rolo));
  const pisca = (a % 3.3) > 3.18;
  return (
    <g>
      <Pessoa2 id={id} {...JESUS2} expr="calmo" piscar={pisca} maoE={[-hw - 6, -146]} maoD={[hw + 6, -146]} {...p} />
      <g transform="translate(0 -150)"><RoloJo abre={rolo} id={`${id}rl`} /></g>
      {[-1, 1].map((l) => <circle key={l} cx={l * (hw + 4)} cy={-144} r={13} fill="#ecbd96" stroke={L} strokeWidth={4} />)}
    </g>
  );
};

/** o quarto com a cama à esquerda e Jesus à direita. `luz` = luz de Deus; `jesus` 0..1 = aparece; `ov` = atuação da ovelha. `extra` por cima de tudo. */
export const QuartoJesus: React.FC<{
  a: number; luz: number; jesus: number; rolo: number; ov?: Partial<OvelhaPijamaProps>; jp?: Partial<Pessoa2Props>; ovDy?: number; extra?: React.ReactNode; antesJesus?: React.ReactNode; id?: string;
}> = ({ a, luz, jesus, rolo, ov = {}, jp = {}, ovDy = 0, extra, antesJesus, id = "g19j" }) => {
  const O = QJ.ovelha, J = QJ.jesus;
  const resp = 1 + 0.012 * Math.sin(a * 2.6);
  const ej = eo(jesus);
  return (
    <g>
      <Quarto19 a={a} chao={1420} janela={QJ.janela} id={`${id}qt`} />
      <LuzJanela a={a} k={luz} />
      <CriadoMudo19 x={40} y={1420} s={0.95} tela={0} />
      <Cama19 x={QJ.cama.x} y={QJ.cama.y} w={QJ.cama.w} cobertor={0.55}>
        <g transform={`translate(${O.x} ${f1(O.y + ovDy)}) scale(${O.s} ${f1(O.s * resp)})`}>
          <OvelhaPijama id={`${id}ov`} sentada expr="surpresa" suor={0} {...ov} />
        </g>
      </Cama19>
      {antesJesus}
      {jesus > 0.001 && (
        <g>
          {/* brilho atrás de Jesus (contido) */}
          <ellipse cx={J.x} cy={J.y - 330} rx={250} ry={360} fill="#ffe09a" opacity={0.5 * ej} filter="url(#bri2)" />
          <g transform={`translate(${J.x} ${f1(J.y + 40 * (1 - ej))}) scale(${J.s})`} opacity={c01(jesus * 1.6)} filter="url(#t2)">
            <JesusRolo a={a} rolo={rolo} id={`${id}je`} vira={-0.25} {...jp} />
          </g>
          {/* brilhinhos na entrada */}
          {jesus < 1 && Array.from({ length: 6 }, (_, i) => {
            const t = c01(jesus * 1.2 - i * 0.05);
            return <g key={i} transform={`translate(${J.x - 150 + i * 60} ${f1(J.y - 200 - 420 * t - (i % 2) * 80)}) scale(${f1(1 - t * 0.6)})`} opacity={Math.sin(t * Math.PI)}><Estrela4 s={14} cor="#fff3c4" /></g>;
          })}
        </g>
      )}
      {extra}
    </g>
  );
};

// ================================================================== NUVENZINHAS (ícones iguais aos do Hud19)
const IconeGaveta: React.FC = () => (
  <g>
    <rect x={-26} y={-18} width={52} height={38} rx={5} fill="#c99a6b" stroke={L} strokeWidth={3.4} />
    <rect x={-20} y={-12} width={40} height={14} rx={3} fill="#e0b98c" stroke={L} strokeWidth={2.4} />
    <circle cx={0} cy={-5} r={2.6} fill={L} />
    <path d="M-18 -18 l-8 -10 M6 -18 l4 -12 M16 -18 l10 -8" stroke={L} strokeWidth={3} strokeLinecap="round" />
  </g>
);
const IconeMascara: React.FC = () => (
  <g>
    <path d="M-28 -16 C-10 -24 10 -24 28 -16 C30 4 18 22 0 24 C-18 22 -30 4 -28 -16 Z" fill="#f3e6ff" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
    <ellipse cx={-11} cy={-4} rx={7} ry={5} fill={ROXO_MENTIRA} />
    <ellipse cx={11} cy={-4} rx={7} ry={5} fill={ROXO_MENTIRA} />
    <path d="M-10 12 q10 -6 20 0" stroke={L} strokeWidth={3} fill="none" strokeLinecap="round" />
  </g>
);
const IconeLuz: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <g transform={`rotate(${f1(a * 20)})`}>{Array.from({ length: 8 }, (_, i) => <path key={i} transform={`rotate(${i * 45})`} d="M0 -18 L0 -30" stroke={DOURADO} strokeWidth={5} strokeLinecap="round" />)}</g>
    <circle r={15} fill="#ffe38a" stroke={L} strokeWidth={3.4} />
  </g>
);
/** balanço vertical de cada nuvenzinha (px) — o selo em cima da dourada usa o mesmo */
export const bobNuvem = (a: number, tipo: number) => 6 * Math.sin(a * 1.7 + tipo * 1.3);
const TIPOS = [
  { cor: "#d6d6de", tom: undefined as string | undefined, icone: 0 },
  { cor: "#c3afe6", tom: "#8e78b8", icone: 1 },
  { cor: "#ffe9a8", tom: DOURADO, icone: 2 },
];
/**
 * Nuvenzinha de sonho. `tipo` 0 cinza (gaveta) · 1 roxa (máscara) · 2 dourada (luz). `k` 0..1 = sai da cabeça (pop, cauda até `cauda`).
 * `apaga` 0..1 = escurece e encolhe. `brilha` 0..1 = halo dourado + raios. `vazio` 0..1 = círculo tracejado "sem selo". `bal` = graus de balanço.
 */
export const NuvemTipo: React.FC<{ a: number; tipo: 0 | 1 | 2; x: number; y: number; k: number; cauda?: [number, number]; apaga?: number; brilha?: number; vazio?: number; bal?: number; dx?: number; id: string; s?: number }> = ({
  a, tipo, x, y, k, cauda, apaga = 0, brilha = 0, vazio = 0, bal = 0, dx = 0, id, s = 1,
}) => {
  if (k <= 0.001) return null;
  const T = TIPOS[tipo];
  const cor = mix(T.cor, "#5a5870", 0.62 * apaga);
  const esc = s * (1 - 0.12 * apaga + 0.1 * brilha + 0.02 * Math.sin(a * 2 + tipo));
  const by = bobNuvem(a, tipo);
  /** ponto da cena → coordenadas locais da nuvem (desfaz translate/rotate/scale), pra cauda continuar chegando na cabeça */
  const local = ([px, py]: [number, number]): [number, number] => {
    const ux = px - (x + dx), uy = py - (y + by), r = (-bal * Math.PI) / 180;
    return [x + (ux * Math.cos(r) - uy * Math.sin(r)) / esc, y + (ux * Math.sin(r) + uy * Math.cos(r)) / esc];
  };
  return (
    <g opacity={1 - 0.35 * apaga * (1 - 0.6 * c01(vazio))}>
      {brilha > 0.01 && (
        <g transform={`translate(${x + dx} ${y + by})`} opacity={brilha}>
          <ellipse rx={190} ry={150} fill="#ffd77a" opacity={0.6} filter="url(#bri2)" />
          <g transform={`rotate(${f1(a * 12)})`} opacity={0.55}>
            {Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -130 L-12 -190 L12 -190 Z" fill="#fff1b8" />)}
          </g>
        </g>
      )}
      <g transform={`translate(${f1(x + dx)} ${f1(y + by)}) rotate(${f1(bal)}) scale(${f1(esc)}) translate(${-x} ${-y})`}>
        <NuvemSonho19 x={x} y={y} rx={100} ry={72} k={k} cauda={cauda ? local(cauda) : undefined} cor={cor} tom={apaga > 0.5 ? undefined : T.tom} id={id}>
          <g transform="scale(1.65)" opacity={1 - 0.6 * apaga}>{T.icone === 0 ? <IconeGaveta /> : T.icone === 1 ? <IconeMascara /> : <IconeLuz a={a} />}</g>
        </NuvemSonho19>
        {vazio > 0.01 && (
          <g transform={`translate(${x + 56} ${y + 22}) scale(${f1(vazio)})`}>
            <circle r={46} fill="#fffaf0" opacity={0.8} />
            <circle r={46} fill="none" stroke="#c8392b" strokeWidth={7} strokeDasharray="12 9" />
          </g>
        )}
      </g>
    </g>
  );
};

// ================================================================== SELO LACRADO "?"
/**
 * Selo lacrado com "?" (centro 0,0, raio ≈ 62 com s = 1). `hud` 0..1 = troca a cera vermelha pelo visual do selo do HUD (creme + anel tracejado).
 */
export const SeloLacre: React.FC<{ hud?: number; fitas?: number }> = ({ hud = 0, fitas = 1 }) => {
  const h = c01(hud);
  const bordas = Array.from({ length: 14 }, (_, i) => {
    const t = (i / 14) * Math.PI * 2, r = 70 + (i % 2 ? 6 : -2);
    return `${i ? "L" : "M"}${f1(Math.cos(t) * r)} ${f1(Math.sin(t) * r)}`;
  }).join(" ") + " Z";
  return (
    <g>
      {fitas > 0.01 && (
        <g opacity={fitas * (1 - h)}>
          <path d="M-30 40 L-56 120 L-36 110 L-24 128 L-4 52 Z" fill="#c8392b" stroke={L} strokeWidth={4} strokeLinejoin="round" />
          <path d="M30 40 L56 120 L36 110 L24 128 L4 52 Z" fill="#a82e22" stroke={L} strokeWidth={4} strokeLinejoin="round" />
        </g>
      )}
      <g opacity={1 - h}>
        <path d={bordas} fill="#b8322a" stroke={L} strokeWidth={5} strokeLinejoin="round" />
        <circle r={50} fill="#cf4a3a" stroke="#8e2219" strokeWidth={4} />
        <path d="M-30 -30 q14 -14 34 -12" stroke="#f08a78" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} />
        <text x={0} y={26} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={78} fill="#fff1d6" stroke={L} strokeWidth={4} paintOrder="stroke">?</text>
      </g>
      {h > 0.01 && (
        <g opacity={h}>
          <circle r={62} fill="#fffaf0" stroke={L} strokeWidth={6} />
          <circle r={50} fill="none" stroke="#c8392b" strokeWidth={4} strokeDasharray="7 6" />
          <text x={0} y={-6} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={30} fill="#c8392b">1 MARCA</text>
          <text x={0} y={32} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={40} fill={L}>?</text>
        </g>
      )}
    </g>
  );
};

/** "?" grande de dúvida (pensamento da ovelha) */
export const Duvida: React.FC<{ s?: number; cor?: string }> = ({ s = 1, cor = "#ffffff" }) => (
  <text x={0} y={0} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={120 * s} fill={cor} stroke={L} strokeWidth={10} paintOrder="stroke" strokeLinejoin="round">?</text>
);
