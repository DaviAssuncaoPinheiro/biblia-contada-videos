// Curto 07 — MÓDULO FINAL: O1 ("Então pecado não tem consequência? Tem. Mas nem toda dor é recibo de pecado.")
// · F1 ("O castigo que traz a paz caiu sobre Jesus. Deus não cobra duas vezes a mesma conta.")
// · F2 ("Se alguém perto de você tá carregando essa culpa calado, deixa esse vídeo chegar nele.")
// Faixa: T.O1 − 0,17 até DURACAO (fim do vídeo). Tudo ancorado na fala (w/T). ids SVG com prefixo "f7".
// RITMO CALMO: 8 planos, 1–2 coisas animando por vez, letreiro um por vez; tremor/hit-stop SÓ no "duas" (PAGO na cruz).
// Flash só quando muda de lugar (rua → cozinha, cozinha → colina, colina → cozinha).
//   f1  "Então pecado não tem consequência?"  cozinha à meia-luz: o Carneiro come escondido um bolo inteiro de madrugada
//       (garfadas, olhadas pros lados, o bolo vai sumindo). Letreiro PECADO NÃO TEM / CONSEQUÊNCIA?
//   f2  "Tem."  mais perto: ele trava, a bochecha fica verde, mão na barriga, gotinha de suor, ronco na barriga. Letreiro TEM.
//   f3  "Mas nem toda dor é recibo de pecado."  a mesa: as contas e o exame (as dores) pulsam; a maquininha cospe um RECIBO
//       comprido "PECADO" por cima delas; em "pecado" o X vermelho risca e o recibo rasga. Letreiro NEM TODA DOR / É RECIBO.
//   f4  "O castigo que traz a paz caiu sobre Jesus."  colina ao entardecer, a cruz com Jesus em silhueta suave e dourada (sem sangue);
//       a CONTA do Carneiro chega voando e é pregada na cruz (martelinho, duas batidas leves). Etiqueta IS 53:5. CAIU SOBRE / JESUS.
//   f5  "Deus não cobra duas"  close na conta pregada: "duas" = o GOLPE do módulo — carimbo dourado PAGO, hit-stop, tremor, luz.
//   f6  "vezes a mesma conta."  flash de volta à mesa: as contas dali também levam PAGO; a cozinha esquenta; ele solta o ar e sorri.
//       Letreiro NÃO COBRA / DUAS VEZES (entra no f5 e segue).
//   f7  "Se alguém perto de você tá carregando essa culpa calado,"  ele olha pela janela: do outro lado da rua uma janela acende;
//       a câmera entra nela: a Ovelhinha sozinha à mesa com a própria nuvenzinha (carimbo CULPA em "culpa"), cabeça nas mãos.
//   f8  "deixa esse vídeo chegar nele."  o Carneiro pega o celular; em "chegar" um aviãozinho sai do celular, a janela abre, ele
//       atravessa a rua e pousa na janela dela; ela levanta o olhar e a nuvem dela clareia e some. Letreiro DEIXA ESSE VÍDEO / CHEGAR NELE.
//       A câmera volta pro enquadramento do QUADRO 0 (cozinha em translate(0, DY_COZ), câmera [1, 540, 960], letreiro em y ≈ 360),
//       agora iluminada (luz 0,7), sem nuvem e com as contas PAGO, e segura até DURACAO (o vídeo emenda em loop).
import { React, Easing, T, w, ir, pk, q, Etiqueta, FONTE, COR, VERM, TINTA, DOURADO, INICIO, DURACAO, DY_COZ, tremor, amassa, L, JESUS2 } from "./comum";
import type { Plano, Pt, Cam } from "./comum";
import { congela } from "../../estilo/dinamica";
import { Pessoa2 } from "../../estilo/v2/pessoa2";
import { Nuvem2, Morro2, Tufos, Passaros2 } from "../../estilo/v2/cenario2";
import { pisca } from "../../episodios/04-como-vai-ser-o-ceu/kit";
import {
  CozinhaMadrugada, CarneiroNaMesa, COZ, carneiroTela, ContaPapel, ExameEnvelope, CanecaCozinha, NuvemCastigo, Recibo,
  Ovelhinha, AviaoPapel, CelularMao, Cintila, Glow, NaCozinha, matrizCozinha,
} from "./elenco";
import type { CarneiroNaMesaProps, ExprCasal } from "./elenco";

// ------------------------------------------------------------------ utilidades
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const mixP = (p: Pt, r: Pt, t: number): Pt => [mix(p[0], r[0], t), mix(p[1], r[1], t)];
const f1 = (n: number) => n.toFixed(1);
const hs = (i: number, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return v - Math.floor(v); };
const suave = Easing.inOut(Easing.cubic);
const sai = Easing.out(Easing.cubic);
const entra = Easing.in(Easing.cubic);
const lin = (x: number) => x;
/** pulso 0→1→0 em volta de t */
const bump = (a: number, t: number, up = 0.08, dn = 0.3) => (a < t - up || a > t + dn ? 0 : a < t ? sai((a - (t - up)) / up) : 1 - suave((a - t) / dn));
/** sai de cena (encolhe) entre t e t+d */
const some = (a: number, t: number, d = 0.18) => 1 - suave(c01((a - t) / d));
/** Etiqueta conta em quadros absolutos do vídeo (o vídeo começa em a = −INICIO) */
const fr = (t: number) => q(t + INICIO);
const at = (p: Pt, el: React.ReactNode, s = 1, rot = 0) => <g transform={`translate(${f1(p[0])} ${f1(p[1])}) rotate(${f1(rot)}) scale(${f1(s)})`}>{el}</g>;
/** ponto na curva quadrática */
const quad = (p0: Pt, c: Pt, p1: Pt, t: number): Pt => {
  const u = 1 - t;
  return [u * u * p0[0] + 2 * u * t * c[0] + t * t * p1[0], u * u * p0[1] + 2 * u * t * c[1] + t * t * p1[1]];
};
const DY = DY_COZ;

// ------------------------------------------------------------------ marcas da fala
const O = {
  pecado: w("O1", "pecado"), consequencia: w("O1", "consequência"), tem: w("O1", "tem", 2),
  mas: w("O1", "Mas"), nem: w("O1", "nem"), toda: w("O1", "toda"), dor: w("O1", "dor"), e: w("O1", "é"), recibo: w("O1", "recibo"), pecado2: w("O1", "pecado", 2),
};
const F = {
  castigo: w("F1", "castigo"), paz: w("F1", "paz"), caiu: w("F1", "caiu"), sobre: w("F1", "sobre"), jesus: w("F1", "Jesus"),
  deus: w("F1", "Deus"), cobra: w("F1", "cobra"), duas: w("F1", "duas"), vezes: w("F1", "vezes"), mesma: w("F1", "mesma"), conta: w("F1", "conta"),
};
const G = {
  alguem: w("F2", "alguém"), carregando: w("F2", "carregando"), culpa: w("F2", "culpa"), calado: w("F2", "calado"),
  deixa: w("F2", "deixa"), video: w("F2", "vídeo"), chegar: w("F2", "chegar"), nele: w("F2", "nele"),
};
// inícios dos planos
const D1 = T.O1 - 0.17, D2 = O.tem - 0.06, D3 = O.mas - 0.06, D4 = T.F1 - 0.12, D5 = F.deus - 0.08, D6 = F.mesma - 0.2, D7 = T.F2 - 0.12, D8 = G.calado - 0.02;
const FIM = DURACAO;
/** a câmera chega no enquadramento do quadro 0 aqui e segura até o fim (loop) */
const LOOP = FIM - 1.2;
/** o ÚNICO golpe do módulo (hit-stop + tremor + PAGO na cruz) */
const HIT = F.duas;
const HS = 3; // quadros de hit-stop

// ------------------------------------------------------------------ letreiro de papel (mesmo visual dos outros módulos do curto 07)
type Parte = { t: string; cor?: string };
const Letreiro: React.FC<{ x?: number; y: number; linhas: Parte[][]; tam: number; ks: number[]; ps?: number[]; rot?: number; sq?: [number, number]; op?: number }> = ({ x = 540, y, linhas, tam, ks, ps = [], rot = -2, sq = [1, 1], op = 1 }) => {
  const k0 = ks[0] ?? 0;
  if (k0 <= 0.001 || op <= 0.001) return null;
  const largs = linhas.map((l, i) => l.reduce((s, p) => s + p.t.length, 0) * tam * 0.5 * (i === 0 ? 1 : c01((ks[i] ?? 0) * 1.5)));
  const nVis = 1 + linhas.slice(1).reduce((s, _, i) => s + c01((ks[i + 1] ?? 0) * 1.5), 0);
  const wd = Math.max(...largs) + tam * 0.9, lh = tam * 1.08, h = lh * nVis + tam * 0.5;
  return (
    <g opacity={op} transform={`translate(${x} ${y}) rotate(${rot}) scale(${f1(k0 * sq[0])} ${f1(k0 * sq[1])})`} filter="url(#tintaFixa)">
      <path d={`M${-wd / 2 - 6} ${-h / 2 + 5} L${wd / 2 + 2} ${-h / 2 - 5} L${wd / 2 + 8} ${h / 2 + 2} L${-wd / 2 - 2} ${h / 2 + 8} Z`} fill={TINTA} opacity={0.22} transform="translate(8 12)" />
      <path d={`M${-wd / 2 - 6} ${-h / 2 + 5} L${wd / 2 + 2} ${-h / 2 - 5} L${wd / 2 + 8} ${h / 2 + 2} L${-wd / 2 - 2} ${h / 2 + 8} Z`} fill={COR.papelClaro} stroke={TINTA} strokeWidth={7} strokeLinejoin="round" />
      {linhas.map((l, i) => {
        const k = (ks[i] ?? 0) * (1 + (ps[i] ?? 0));
        if (k <= 0.001) return null;
        const yb = -h / 2 + tam * 0.25 + lh * i + lh * 0.5;
        return (
          <g key={i} transform={`translate(0 ${f1(yb)}) scale(${k.toFixed(3)})`}>
            <text y={tam * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} letterSpacing={1.5}>
              {l.map((p, j) => <tspan key={j} fill={p.cor ?? TINTA}>{p.t}</tspan>)}
            </text>
          </g>
        );
      })}
    </g>
  );
};
/** centro dos letreiros nas cenas (o do fim fica no lugar do letreiro do quadro 0: y 360) */
const LY = 405, LY0 = 372;
const OURO_TXT = "#c47f12";

// ================================================================== PEÇAS DA COZINHA
/** onde as coisas ficam na mesa (coordenadas COZ, antes do DY) */
const BOLO_P: Pt = [690, 1198];
const BOLO_S = 0.95;
const CEL_P: Pt = [432, 1201];
const C1 = { p: [215, 1138] as Pt, rot: -8, s: 0.62 }, C2 = { p: [112, 1168] as Pt, rot: 9, s: 0.56 };
const EXAME_P: Pt = [878, 1146], CANECA_P: Pt = [1016, 1180]; // mesmos lugares do quadro 0 (gancho)
const MAQ_P: Pt = [392, 1206]; // maquininha do recibo (na frente, à esquerda)
/** ponto local do Carneiro (CASAL_REF) que fica em cima de um ponto da tela (coords COZ) */
const local = (p: Pt): Pt => [(p[0] - COZ.carneiro.pes[0]) / COZ.carneiro.escala, (p[1] - COZ.carneiro.pes[1]) / COZ.carneiro.escala];

/** mordidas do bolo (coords do bolo, s 1): comidas da direita (a mão dele) pro meio */
const MORDIDAS: [number, number, number][] = [[112, -98, 46], [110, -34, 46], [66, -120, 48], [62, -50, 52], [14, -104, 52], [8, -36, 50], [-42, -116, 50], [-48, -44, 50]];
/** bolo de chocolate com cobertura rosa e morango, num prato; `n` mordidas (0..8); `vazio` = só o prato com farelos. Origem = centro do prato. */
const Bolo: React.FC<{ id: string; n: number; vazio?: boolean }> = ({ id, n, vazio }) => {
  const nn = Math.min(MORDIDAS.length, Math.max(0, Math.floor(n)));
  const silh = "M-110 -112 L-110 -6 A110 20 0 0 0 110 -6 L110 -112 A110 24 0 0 0 -110 -112 Z";
  const yTopo = (x: number) => -112 + 24 * Math.sqrt(Math.max(0, 1 - (x / 110) ** 2));
  const yBase = (x: number) => -6 + 20 * Math.sqrt(Math.max(0, 1 - (x / 110) ** 2));
  const pingos = Array.from({ length: 45 }, (_, i) => {
    const x = -110 + i * 5;
    const d = 8 + 22 * Math.pow(Math.max(0, Math.sin(x * 0.075 + 0.8)), 4) + 12 * Math.pow(Math.max(0, Math.sin(x * 0.13 + 2.1)), 6);
    return `${f1(x)} ${f1(yTopo(x) + d)}`;
  });
  const cobertura = `M-110 -112 L${pingos.join(" L")} L110 -112 A110 24 0 0 0 -110 -112 Z`;
  const recheio = Array.from({ length: 23 }, (_, i) => { const x = -110 + i * 10; return `${f1(x)} ${f1(yBase(x) - 50)}`; });
  const farelos = vazio ? 9 : nn * 2;
  return (
    <g filter="url(#t2)">
      {/* prato */}
      <ellipse cx={4} cy={6} rx={156} ry={26} fill={L} opacity={0.16} />
      <ellipse cx={0} cy={0} rx={150} ry={26} fill="#f4f1ea" stroke={L} strokeWidth={4} />
      <ellipse cx={0} cy={-3} rx={112} ry={17} fill="none" stroke={L} strokeWidth={2.4} opacity={0.35} />
      {Array.from({ length: farelos }, (_, i) => (
        <circle key={i} cx={f1(-120 + hs(i, 1) * 240)} cy={f1(-10 + hs(i, 2) * 22)} r={f1(3 + hs(i, 3) * 4)} fill="#7b4a35" stroke={L} strokeWidth={1.6} />
      ))}
      {!vazio && (
        <g>
          <defs>
            <mask id={`${id}mk`} maskUnits="userSpaceOnUse" x={-220} y={-260} width={440} height={340}>
              <rect x={-220} y={-260} width={440} height={340} fill="#fff" />
              {MORDIDAS.slice(0, nn).map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#000" />)}
            </mask>
            <clipPath id={`${id}cs`}><path d={silh} /></clipPath>
          </defs>
          <g mask={`url(#${id}mk)`}>
            {/* massa de chocolate */}
            <path d={silh} fill="#7b4a35" />
            <g clipPath={`url(#${id}cs)`}>
              <path d={`M${recheio.join(" L")}`} stroke="#f6e3c4" strokeWidth={13} fill="none" />
              <path d={`M${recheio.join(" L")}`} stroke={L} strokeWidth={2} fill="none" opacity={0.35} transform="translate(0 7)" />
              <path d="M60 -130 L110 -130 L110 20 L60 20 Z" fill="#3a2016" opacity={0.18} />
              {/* as bordas das mordidas: miolo de bolo + traço */}
              {MORDIDAS.slice(0, nn).map(([x, y, r], i) => (
                <g key={i}>
                  <circle cx={x} cy={y} r={r} fill="none" stroke="#b5764a" strokeWidth={28} />
                  <circle cx={x} cy={y} r={r + 9} fill="none" stroke="#f6e3c4" strokeWidth={5} opacity={0.7} strokeDasharray="10 14" />
                  <circle cx={x} cy={y} r={r} fill="none" stroke={L} strokeWidth={8} />
                </g>
              ))}
            </g>
            {/* cobertura com pingos */}
            <path d={cobertura} fill="#f8c3cd" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
            <path d="M-70 -122 q30 -10 64 -6" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} />
            {[[-60, -116], [-20, -126], [30, -112], [70, -122], [-84, -108]].map(([x, y], i) => (
              <rect key={i} x={x} y={y} width={9} height={4} rx={2} fill={["#7fb3e0", "#f6d25a", "#8fd08a", "#fff", "#e8574d"][i]} transform={`rotate(${i * 37} ${x} ${y})`} />
            ))}
            <path d={silh} fill="none" stroke={L} strokeWidth={4} strokeLinejoin="round" />
            {/* morango */}
            {nn < 5 && (
              <g transform="translate(6 -128)">
                <path d="M0 4 C-20 -6 -18 -30 0 -28 C18 -30 20 -6 0 4 Z" fill="#e2504a" stroke={L} strokeWidth={3} />
                <path d="M-10 -26 L0 -36 L10 -26 L0 -30 Z" fill="#6f9a5c" stroke={L} strokeWidth={2.4} strokeLinejoin="round" />
                {[[-7, -16], [5, -18], [-2, -8], [8, -8]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={1.6} fill="#fbe7a0" />)}
              </g>
            )}
          </g>
        </g>
      )}
    </g>
  );
};
/** garfo com (ou sem) um pedaço de bolo — coordenadas LOCAIS do Carneiro (vai em objD) */
const Garfo: React.FC<{ pedaco: number; rot?: number }> = ({ pedaco, rot = -32 }) => (
  <g transform={`rotate(${f1(rot)}) scale(0.82)`}>
    <path d="M0 8 L0 -30" stroke={L} strokeWidth={6} strokeLinecap="round" />
    <path d="M0 8 L0 -30" stroke="#dfe3ea" strokeWidth={2.6} strokeLinecap="round" />
    <path d="M-5 -30 L5 -30 M-4.5 -30 L-4.5 -44 M0 -30 L0 -45 M4.5 -30 L4.5 -44" stroke={L} strokeWidth={2.6} strokeLinecap="round" />
    {pedaco > 0.01 && (
      <g transform={`translate(0 -44) scale(${f1(pedaco)})`}>
        <path d="M-9 0 L9 0 L8 -14 L-8 -14 Z" fill="#7b4a35" stroke={L} strokeWidth={2} strokeLinejoin="round" />
        <path d="M-9 -12 Q0 -18 9 -12 L8 -9 Q0 -13 -8 -9 Z" fill="#f8c3cd" stroke={L} strokeWidth={1.6} />
      </g>
    )}
  </g>
);
/** celular deitado na mesa (coords COZ) */
const CelularMesa: React.FC<{ id: string }> = ({ id }) => at(CEL_P, <g transform="rotate(-14) scale(1 0.46)"><CelularMao id={id} w={64} /></g>);

/** as contas da mesa: VENCIDA (tingidas, em naMesa) e as PAGO (brilham, em sobreMesa) */
const contaEm = (c: typeof C1, el: React.ReactNode, b = 0) => at(c.p, el, c.s * (1 + 0.1 * b));
const contasVencidas = (id: string, b1 = 0, b2 = 0) => (
  <g>
    {contaEm(C2, <ContaPapel id={`${id}v2`} carimbo="VENCIDA" k={1} rot={C2.rot} />, b2)}
    {contaEm(C1, <ContaPapel id={`${id}v1`} carimbo="VENCIDA" k={1} rot={C1.rot} />, b1)}
  </g>
);
/** k1/k2 = entrada do carimbo PAGO (impacto em .55); o papel idêntico cobre a VENCIDA com um fade curto */
const contasPagas = (id: string, a: number, k1: number, k2: number) => (
  <g>
    {k2 > 0 && <g opacity={f1(c01(k2 / 0.3))}>{contaEm(C2, <ContaPapel id={`${id}p2`} carimbo="PAGO" k={k2} a={a + 0.7} rot={C2.rot} />)}</g>}
    {k1 > 0 && <g opacity={f1(c01(k1 / 0.3))}>{contaEm(C1, <ContaPapel id={`${id}p1`} carimbo="PAGO" k={k1} a={a} rot={C1.rot} />)}</g>}
  </g>
);
const dores = (a: number, bExame = 0, quente = 0) => (
  <g>
    {at(EXAME_P, <ExameEnvelope rot={6} />, 0.6 * (1 + 0.1 * bExame))}
    {at(CANECA_P, <CanecaCozinha a={a} quente={quente} />, 0.8)}
  </g>
);

type CzP = {
  id: string; a: number; luz: number; car: Partial<CarneiroNaMesaProps>;
  naMesa?: React.ReactNode; sobreMesa?: React.ReactNode; meio?: React.ReactNode; frente?: React.ReactNode;
  vizinhaLuz?: number; vizinha?: React.ReactNode; naRua?: React.ReactNode; janelaAberta?: number; min?: number;
};
/** cozinha completa (mesmo enquadramento do gancho): fundo → Carneiro + mesa → `meio` → luz → `frente`. Coordenadas COZ dentro. */
const Cozinha: React.FC<CzP> = (p) => {
  const cz = { a: p.a, luz: p.luz, vizinhaLuz: p.vizinhaLuz ?? 0, vizinha: p.vizinha, naRua: p.naRua, janelaAberta: p.janelaAberta ?? 0, hora: 3, min: p.min ?? 20, id: p.id };
  return (
    <g>
      <rect x={-300} y={-300} width={1680} height={300 + DY + 20} fill={tinge("#e6dccb", p.luz)} />
      <g transform={`translate(0 ${DY})`}>
      <CozinhaMadrugada {...cz} parte="fundo" />
      <CarneiroNaMesa id={`${p.id}c`} a={p.a} luz={p.luz} {...p.car} naMesa={p.naMesa} sobreMesa={p.sobreMesa} />
      {p.meio}
      <CozinhaMadrugada {...cz} parte="luz" />
      {p.frente}
      </g>
    </g>
  );
};
/** cor de parede tingida pela luz da cozinha (mesma conta do gancho) */
const tinge = (hex: string, luz: number) => {
  const m = matrizCozinha(luz);
  return "#" + [0, 1, 2].map((i) => Math.round(Math.min(255, parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16) * m[i])).toString(16).padStart(2, "0")).join("");
};
/** relógio da parede andando devagar (madrugada) */
const minDe = (a: number) => 18 + (a - D1) * 0.25;

// ================================================================== f1 / f2 — o bolo escondido · TEM.
const LUZ_MEIA = 0.3;
/** garfadas: cada uma dura 0,58 s (desce até o bolo → leva à boca → mastiga) */
const GARF = [D1 + 0.12, D1 + 0.7, D1 + 1.28, D1 + 1.86];
const GD = 0.58;
const MAO_BOCA: Pt = [18, -138];
const MAO_REPOUSO: Pt = [40, -70];
const alvoBolo = (i: number): Pt => mixP(local([BOLO_P[0] + 46 - i * 14, BOLO_P[1] - 92 * BOLO_S]), [0, 0], 0);
const garfada = (a: number) => {
  let mao: Pt = MAO_REPOUSO, pedaco = 0, mastiga = 0, n = 0, olha = 0;
  GARF.forEach((t0, i) => {
    const u = (a - t0) / GD;
    if (u >= 0.3) n = i + 1;
    if (u < 0 || u >= 1) return;
    const prev = i === 0 ? MAO_REPOUSO : mixP(MAO_BOCA, [24, -118], 1);
    if (u < 0.3) { mao = mixP(prev, alvoBolo(i), suave(u / 0.3)); olha = Math.sin(Math.PI * u / 0.3); }
    else if (u < 0.55) { mao = mixP(alvoBolo(i), MAO_BOCA, suave((u - 0.3) / 0.25)); pedaco = 1; }
    else { mao = mixP(MAO_BOCA, [24, -118], suave((u - 0.55) / 0.45)); mastiga = Math.sin(Math.PI * Math.min(1, (u - 0.55) / 0.45)); }
  });
  if (a >= GARF[GARF.length - 1] + GD) mao = [24, -118];
  return { mao, pedaco, mastiga, n, olha };
};
/** farelos na cara (coords COZ) */
const Farelos: React.FC<{ k: number }> = ({ k }) => (
  <g opacity={f1(k)}>
    {[[-16, -158, 3.6], [12, -152, 3], [24, -160, 2.6], [-4, -150, 2.4]].map(([x, y, r], i) => {
      const [sx, sy] = carneiroTela([x, y]);
      return <circle key={i} cx={f1(sx)} cy={f1(sy)} r={r * 2} fill="#7b4a35" stroke={L} strokeWidth={1.8} />;
    })}
  </g>
);
const cenaBolo = (a: number) => {
  const g = garfada(a);
  // olhadas pros lados (escondido): esquerda, direita
  const olhaE = bump(a, D1 + 0.55, 0.12, 0.3), olhaD = bump(a, D1 + 1.7, 0.12, 0.3);
  const olhar: Pt = [-4.5 * olhaE + 4.5 * olhaD, 0.5];
  const expr: ExprCasal = g.mastiga > 0.2 ? "ri" : "desconfia";
  const boca = g.mastiga > 0 ? 0.12 + 0.3 * Math.abs(Math.sin(a * 15)) : undefined;
  return (
    <Cozinha id="f7k1" a={a} luz={LUZ_MEIA} min={minDe(a)}
      car={{ expr, olhar, boca, vira: -0.25 * olhaE + 0.25 * olhaD, incl: 3 * g.mastiga - 2, maoD: g.mao, objD: <Garfo pedaco={g.pedaco} />, orelha: 0.1 }}
      naMesa={<g>{contasVencidas("f7k1")}{dores(a)}<CelularMesa id="f7k1cel" />{at(BOLO_P, <Bolo id="f7b1" n={g.n} />, BOLO_S)}</g>}
      meio={<Farelos k={c01(g.n)} />} />
  );
};
const camBolo: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.42, 1.5, lin), ir(a, de, ate, 590, 600, lin), ir(a, de, ate, 1160, 1150, lin)];
const hudBolo = (a: number) => (
  <Letreiro y={LY} tam={84} linhas={[[{ t: "PECADO", cor: VERM }, { t: " NÃO TEM" }], [{ t: "CONSEQUÊNCIA?" }]]}
    ks={[pk(a, O.pecado - 0.06, 0.32), pk(a, O.consequencia - 0.06, 0.32)]} />
);

// f2 — TEM.: dor de barriga
const TEM = O.tem;
const enjoo = (a: number) => ir(a, TEM + 0.04, TEM + 0.32, 0, 1, sai) * (1 - ir(a, O.dor, O.e + 0.2, 0, 1, suave));
/** bochecha verde + gotinha de suor + roncos (coords COZ) */
const DorBarriga: React.FC<{ a: number; k: number; ronco?: boolean }> = ({ a, k, ronco = true }) => {
  if (k < 0.01) return null;
  const [lx, ly] = carneiroTela([-42, -172]), [rx, ry] = carneiroTela([42, -172]);
  const [mx, my] = carneiroTela([0, -170]);
  const gota = c01((a - TEM - 0.1) / 0.9);
  const [gx, gy] = carneiroTela([58, -232 + 30 * gota]);
  const [bx, by] = carneiroTela([-58, -92]);
  return (
    <g>
      <ellipse cx={mx} cy={my} rx={118} ry={64} fill="#8fd07a" opacity={f1(0.32 * k)} filter="url(#bri2)" />
      <ellipse cx={lx} cy={ly} rx={34} ry={22} fill="#7cc36a" opacity={f1(0.75 * k)} />
      <ellipse cx={rx} cy={ry} rx={34} ry={22} fill="#7cc36a" opacity={f1(0.75 * k)} />
      <g transform={`translate(${f1(gx)} ${f1(gy)}) scale(${f1(1.6 * k)})`} opacity={f1(1 - c01((gota - 0.8) / 0.2))}>
        <path d="M0 -14 C8 -2 10 6 0 10 C-10 6 -8 -2 0 -14 Z" fill="#bfe3f6" stroke={L} strokeWidth={2.6} strokeLinejoin="round" />
        <path d="M-3 0 q0 4 3 5" stroke="#fff" strokeWidth={2} fill="none" strokeLinecap="round" />
      </g>
      {ronco && [0, 1, 2].map((i) => {
        const ph = c01((a - TEM - 0.12 - i * 0.16) / 0.5);
        if (ph <= 0 || ph >= 1) return null;
        return <path key={i} d={`M${f1(bx - 40 - 24 * ph)} ${f1(by - 18 + i * 22)} q-10 -8 -20 0 q-10 8 -20 0`} stroke={L} strokeWidth={4} fill="none" strokeLinecap="round" opacity={f1(k * Math.sin(Math.PI * ph))} />;
      })}
    </g>
  );
};
const MAO_BARRIGA: Pt = [-30, -104];
const cenaTem = (a: number) => {
  const k = enjoo(a);
  const trava = a < TEM + 0.12;
  const pega = ir(a, TEM + 0.02, TEM + 0.26, 0, 1, sai);
  const wob = Math.sin((a - TEM) * 18) * 2.5 * bump(a, TEM + 0.2, 0.1, 0.5);
  return (
    <Cozinha id="f7k2" a={a} luz={LUZ_MEIA} min={minDe(a)}
      car={{
        expr: trava ? "surpresa" : "medo", reacao: a > TEM && a < TEM + 0.3, olhar: [0, 1.5], incl: wob, orelha: 0.7 * k, boca: trava ? 0.2 : undefined,
        maoE: mixP([-34, -62], MAO_BARRIGA, pega), maoD: mixP([24, -118], [38, -72], pega), objD: <Garfo pedaco={0} rot={mix(-32, 60, pega)} />,
      }}
      naMesa={<g>{contasVencidas("f7k2")}{dores(a)}<CelularMesa id="f7k2cel" />{at(BOLO_P, <Bolo id="f7b2" n={4} />, BOLO_S)}</g>}
      meio={<g><Farelos k={1} /><DorBarriga a={a} k={k} /></g>} />
  );
};
const camTem: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.58, 1.64, lin) + 0.02 * bump(a, TEM, 0.04, 0.3), 520, 1095];
const hudTem = (a: number) => {
  const [sx, sy] = amassa(a, [TEM + 0.02], 0.16, 0.34);
  return (
    <g>
      <Letreiro y={LY} tam={84} linhas={[[{ t: "PECADO", cor: VERM }, { t: " NÃO TEM" }], [{ t: "CONSEQUÊNCIA?" }]]} ks={[some(a, D2, 0.12), some(a, D2, 0.12)]} />
      <Letreiro y={LY} tam={132} rot={2} sq={[sx, sy]} linhas={[[{ t: "TEM.", cor: VERM }]]} ks={[pk(a, TEM - 0.03, 0.28)]} />
    </g>
  );
};

// ================================================================== f3 — o RECIBO de pecado (e o X)
const SAI0 = O.e - 0.02, SAI1 = O.pecado2 - 0.04;
const X0 = O.pecado2 + 0.04, X1 = X0 + 0.36, RASGA1 = O.pecado2 + 0.85;
const cenaRecibo = (a: number) => {
  const k = enjoo(a);
  const kMaq = pk(a, O.mas - 0.02, 0.34);
  const sai_ = ir(a, SAI0, SAI1, 0, 1, Easing.inOut(Easing.quad));
  const rasga = a < X0 ? 0 : a < X1 ? ir(a, X0, X1, 0, 0.5, lin) : ir(a, X1 + 0.12, RASGA1, 0.55, 1, sai);
  const vibra = sai_ > 0 && sai_ < 1 ? Math.sin(a * 70) * 2.2 : 0;
  const bConta = bump(a, O.nem + 0.06, 0.08, 0.35) + bump(a, O.toda + 0.04, 0.08, 0.3) * 0.6;
  const bExame = bump(a, O.dor + 0.04, 0.08, 0.35);
  const olhaRecibo = ir(a, SAI0 + 0.1, SAI1, 0, 1, suave);
  const susto = a > X1 + 0.1 && a < RASGA1 + 0.3;
  return (
    <Cozinha id="f7k3" a={a} luz={LUZ_MEIA + 0.04} min={minDe(a)}
      car={{
        expr: susto ? "surpresa" : k > 0.3 ? "medo" : "triste", olhar: [-3 * olhaRecibo, 1.5 - 5 * olhaRecibo], vira: -0.2 * olhaRecibo, orelha: 0.6,
        maoE: mixP(MAO_BARRIGA, [-34, -62], ir(a, O.e, O.recibo, 0, 1, suave)), maoD: [38, -72], objD: <Garfo pedaco={0} rot={60} />, reacao: a > X1 + 0.12 && a < X1 + 0.4,
      }}
      naMesa={<g>{contasVencidas("f7k3", bConta, bConta)}{dores(a, bExame)}<CelularMesa id="f7k3cel" />{at(BOLO_P, <Bolo id="f7b3" n={4} />, BOLO_S)}</g>}
      sobreMesa={kMaq > 0.001 && at([MAQ_P[0] + vibra, MAQ_P[1]], <Recibo id="f7r3" sai={sai_} rasga={rasga} a={a} comprimento={440} />, 0.8 * kMaq)}
      meio={<g><Farelos k={1} /><DorBarriga a={a} k={k} ronco={false} /></g>} />
  );
};
const camRecibo: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.2, 1.25, lin), ir(a, de, ate, 500, 510, lin), 1120];
const hudRecibo = (a: number) => (
  <g>
    <Letreiro y={LY} tam={132} rot={2} linhas={[[{ t: "TEM.", cor: VERM }]]} ks={[some(a, O.dor - 0.2, 0.16)]} />
    <Letreiro y={LY - 10} tam={92} linhas={[[{ t: "NEM TODA DOR" }], [{ t: "É " }, { t: "RECIBO", cor: VERM }]]}
      ks={[pk(a, O.dor - 0.08, 0.32), pk(a, O.recibo - 0.06, 0.32)]} />
  </g>
);

// ================================================================== f4 / f5 — a colina ao entardecer: a conta pregada na cruz · PAGO
const SOL: Pt = [540, 1150];
const CRUZ = { x: 540, topo: 618, base: 1530, larg: 50, travY: 1068, trav0: 262, trav1: 818, travA: 44 };
const JZ = { x: 540, y: 1422, s: 1.5 };
const PINO: Pt = [540, 742]; // centro da conta pregada
const CONTA_S = 0.52;
const PREGO: Pt = [540, PINO[1] - 160 * CONTA_S + 16];
/** cabeça de Jesus inclinada (incl 9°) → centro da auréola na tela */
const HALO: Pt = [JZ.x + 8.4 * JZ.s, JZ.y - 299.3 * JZ.s];
const TAP = [F.caiu + 0.02, F.jesus + 0.02];

const CeuTarde: React.FC<{ a: number; luz: number }> = ({ a, luz }) => (
  <g>
    <defs>
      <linearGradient id="f7ceu" x1={0} y1={-200} x2={0} y2={1500} gradientUnits="userSpaceOnUse">
        <stop offset={0} stopColor="#c9806e" />
        <stop offset={0.32} stopColor="#eaa066" />
        <stop offset={0.62} stopColor="#f7c37a" />
        <stop offset={1} stopColor="#fde6ae" />
      </linearGradient>
    </defs>
    <rect x={-300} y={-300} width={1680} height={2520} fill="url(#f7ceu)" />
    {/* raios de luz do sol girando devagar */}
    <g opacity={f1(0.14 + 0.1 * luz)}>
      {Array.from({ length: 16 }, (_, i) => {
        const g = ((i / 16) * 360 + a * 2.2) * (Math.PI / 180), d = 0.055;
        const p1: Pt = [SOL[0] + Math.cos(g - d) * 1700, SOL[1] + Math.sin(g - d) * 1700], p2: Pt = [SOL[0] + Math.cos(g + d) * 1700, SOL[1] + Math.sin(g + d) * 1700];
        return <path key={i} d={`M${SOL[0]} ${SOL[1]} L${f1(p1[0])} ${f1(p1[1])} L${f1(p2[0])} ${f1(p2[1])} Z`} fill="#fff4cf" />;
      })}
    </g>
    <Glow id="f7solG" cx={SOL[0]} cy={SOL[1]} rx={620} ry={620} cor="#fff0bd" op={0.85} miolo={0.25} />
    <circle cx={SOL[0]} cy={SOL[1]} r={150} fill="#fff2c6" stroke="#f3c77a" strokeWidth={5} />
    {/* nuvens finas douradas */}
    <Nuvem2 x={170 + (a - D4) * 14} y={540} s={1.25} cor="#fbd6a8" linha="#b9735a" sw={3} op={0.85} />
    <Nuvem2 x={930 - (a - D4) * 10} y={420} s={1.0} cor="#fcdcb0" linha="#b9735a" sw={3} op={0.8} espelha />
    <Nuvem2 x={840 - (a - D4) * 8} y={860} s={0.7} cor="#fde2b8" linha="#c08060" sw={3} op={0.7} />
    <g transform={`translate(${f1((a - D4) * 22)} 0)`}><Passaros2 pts={[[160, 660, 1.1], [214, 636, 0.8], [250, 676, 0.7]]} cor="#6b4434" /></g>
    {/* morros longe */}
    <Morro2 longe d="M-260 1300 C40 1200 260 1180 460 1240 C660 1290 860 1190 1340 1250 L1340 1700 L-260 1700 Z" cor="#e5a77e" />
    <Morro2 longe d="M-260 1400 C100 1330 300 1360 560 1400 C760 1430 980 1350 1340 1390 L1340 1800 L-260 1800 Z" cor="#cf8f6c" />
  </g>
);
/** o morro da cruz (na frente, contraluz) */
const Golgota: React.FC = () => (
  <g>
    <Morro2 d="M-300 1640 C0 1560 300 1470 540 1468 C780 1470 1080 1560 1380 1640 L1380 2300 L-300 2300 Z" cor="#9a6446" />
    <Tufos pts={[[150, 1600, 1.2], [300, 1540, 1], [780, 1540, 1], [930, 1590, 1.3], [470, 1478, 0.8], [620, 1480, 0.8]]} cor="#5a3626" sw={3.4} />
    <path d="M-300 1700 C200 1620 860 1620 1380 1700" stroke="#c98a62" strokeWidth={6} fill="none" opacity={0.6} strokeLinecap="round" />
  </g>
);
/** cruz + Jesus em silhueta suave (filtro f7sil: cor quente escura + contorno dourado) */
const CruzJesus: React.FC<{ id: string; a: number }> = ({ id, a }) => {
  const C = CRUZ;
  const resp = 1 + 0.004 * Math.sin(a * 1.6);
  return (
    <g>
      <defs>
        <filter id={`${id}sil`} x="-15%" y="-10%" width="130%" height="120%" colorInterpolationFilters="sRGB">
          <feColorMatrix in="SourceGraphic" type="matrix" values="0.07 0 0 0 0.42  0 0.07 0 0 0.25  0 0 0.06 0 0.15  0 0 0 1 0" result="sil" />
          <feMorphology in="SourceAlpha" operator="dilate" radius={4} result="d" />
          <feGaussianBlur in="d" stdDeviation={9} result="b" />
          <feFlood floodColor="#ffe7a0" floodOpacity={0.9} />
          <feComposite in2="b" operator="in" result="brilho" />
          <feMorphology in="SourceAlpha" operator="erode" radius={5} result="er" />
          <feComposite in="SourceAlpha" in2="er" operator="out" result="borda" />
          <feGaussianBlur in="borda" stdDeviation={2.2} result="bordaB" />
          <feFlood floodColor="#ffd56a" floodOpacity={1} />
          <feComposite in2="bordaB" operator="in" result="aro0" />
          <feComposite in="aro0" in2="SourceAlpha" operator="in" result="aro" />
          <feMerge><feMergeNode in="brilho" /><feMergeNode in="sil" /><feMergeNode in="aro" /></feMerge>
        </filter>
      </defs>
      <g filter={`url(#${id}sil)`}>
        <g filter="url(#t2)">
          {/* madeiro */}
          <rect x={C.x - C.larg / 2} y={C.topo} width={C.larg} height={C.base - C.topo} fill="#8f5c38" stroke={L} strokeWidth={5} />
          <rect x={C.trav0} y={C.travY - C.travA / 2} width={C.trav1 - C.trav0} height={C.travA} fill="#8f5c38" stroke={L} strokeWidth={5} />
          <path d={`M${C.x - 8} ${C.topo + 30} L${C.x - 6} ${C.base - 40} M${C.trav0 + 30} ${C.travY - 6} L${C.trav1 - 40} ${C.travY - 4}`} stroke={L} strokeWidth={2.4} opacity={0.4} />
          <rect x={C.x - 40} y={JZ.y + 2} width={80} height={22} fill="#8f5c38" stroke={L} strokeWidth={4} />
        </g>
        <g transform={`translate(${JZ.x} ${JZ.y}) scale(${JZ.s} ${f1(JZ.s * resp)})`} filter="url(#t2)">
          <Pessoa2 id={`${id}J`} {...JESUS2} aureola={false} expr="olhos-fechados" incl={9} maoE={[-170, -236]} maoD={[170, -236]} />
        </g>
      </g>
    </g>
  );
};
/** martelinho (cabo na diagonal); origem = face que bate; gira em volta da ponta do cabo */
const Martelo: React.FC<{ ang: number }> = ({ ang }) => (
  <g transform={`rotate(${f1(ang)} 78 -118)`} filter="url(#t2)">
    <path d="M24 -10 L84 -116" stroke={L} strokeWidth={22} strokeLinecap="round" />
    <path d="M24 -10 L84 -116" stroke="#c99363" strokeWidth={13} strokeLinecap="round" />
    <rect x={0} y={-18} width={58} height={36} rx={6} fill="#7d8796" stroke={L} strokeWidth={4.4} />
    <rect x={-4} y={-14} width={10} height={28} rx={3} fill="#5f6876" stroke={L} strokeWidth={3.4} />
    <path d="M14 -10 L48 -10" stroke="#fff" strokeWidth={4} opacity={0.35} strokeLinecap="round" />
  </g>
);
/** a conta voando da cozinha até a cruz (e depois pregada) */
const contaNaCruz = (a: number, id: string, pago: number) => {
  const t0 = F.castigo - 0.02, t1 = TAP[0] - 0.08;
  if (a < t0) return null;
  const u = ir(a, t0, t1, 0, 1, Easing.inOut(Easing.quad));
  const [x, y] = quad([-170, 1340], [140, 420], PINO, u);
  const rot = mix(320, -5, sai(u)) + (u >= 1 ? 0 : 0);
  const bat = Math.max(bump(a, TAP[0], 0.02, 0.18), bump(a, TAP[1], 0.02, 0.18));
  const pousa = bump(a, t1, 0.05, 0.3);
  const s = CONTA_S * (1 - 0.05 * bat) * (1 + 0.06 * pousa);
  const rastro = u > 0.02 && u < 0.98;
  return (
    <g>
      {rastro && [0.08, 0.16, 0.24].map((d, i) => {
        const [rx, ry] = quad([-170, 1340], [140, 420], PINO, Math.max(0, u - d));
        return <g key={i} transform={`translate(${f1(rx)} ${f1(ry)}) rotate(${f1(a * 200 + i * 40)})`} opacity={0.7 - i * 0.2}><Cintila r={16 - i * 4} cor="#fff3c4" /></g>;
      })}
      <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${f1(s)} ${f1(s * (1 + 0.06 * bat))})`}>
        <ContaPapel id={`${id}v`} carimbo="VENCIDA" k={1} />
        {pago > 0 && <g opacity={f1(c01(pago / 0.3))}><ContaPapel id={`${id}p`} carimbo="PAGO" k={pago} a={a} /></g>}
      </g>
      {/* prego */}
      {a >= TAP[0] && (
        <g transform={`translate(${PREGO[0]} ${f1(PREGO[1])})`}>
          <circle r={9} fill="#8a919c" stroke={L} strokeWidth={3.4} />
          <circle cx={-2.5} cy={-2.5} r={2.6} fill="#fff" opacity={0.6} />
        </g>
      )}
    </g>
  );
};
const marteloNaCruz = (a: number) => {
  const e0 = TAP[0] - 0.42, e1 = TAP[1] + 0.5;
  if (a < e0 || a > e1) return null;
  const entraX = (1 - ir(a, e0, TAP[0] - 0.16, 0, 1, sai)) * 320 + ir(a, TAP[1] + 0.18, e1, 0, 1, entra) * 340;
  let ang = -42;
  TAP.forEach((t) => {
    if (a > t - 0.12 && a <= t) ang = mix(-42, 0, entra((a - (t - 0.12)) / 0.12));
    else if (a > t && a < t + 0.24) ang = mix(0, -42, sai((a - t) / 0.24));
  });
  return <g transform={`translate(${f1(PREGO[0] + 12 + entraX)} ${f1(PREGO[1])})`}><Martelo ang={ang} /></g>;
};
/** estrelinhas da batida do prego */
const Tinido: React.FC<{ a: number }> = ({ a }) => (
  <g>
    {TAP.map((t, j) => {
      const u = c01((a - t) / 0.35);
      if (a < t || u >= 1) return null;
      return [-1, 0, 1].map((i) => {
        const g = -Math.PI / 2 + i * 0.7 + Math.PI * (j ? 0 : 0.05);
        return <g key={`${j}${i}`} transform={`translate(${f1(PREGO[0] + Math.cos(g) * (26 + 40 * u))} ${f1(PREGO[1] + Math.sin(g) * (26 + 40 * u))})`} opacity={f1(1 - u)}><Cintila r={10} cor="#fff3c4" /></g>;
      });
    })}
  </g>
);
const Halo: React.FC<{ a: number; k: number; id: string }> = ({ a, k, id }) => (
  <g>
    <Glow id={`${id}hg`} cx={HALO[0]} cy={HALO[1]} rx={230 + 90 * k} ry={230 + 90 * k} cor="#fff4c0" op={0.8 + 0.2 * k} miolo={0.35} />
    <circle cx={HALO[0]} cy={HALO[1]} r={f1(122 + 3 * Math.sin(a * 2))} fill="#fff1bf" opacity={0.55 + 0.3 * k} />
    <circle cx={HALO[0]} cy={HALO[1]} r={f1(122 + 3 * Math.sin(a * 2))} fill="none" stroke={L} strokeWidth={15} opacity={0.75} />
    <circle cx={HALO[0]} cy={HALO[1]} r={f1(122 + 3 * Math.sin(a * 2))} fill="none" stroke="#f3bd45" strokeWidth={9} />
  </g>
);
const cenaCruz = (a: number, id: string, pago = 0, burst = 0) => {
  const halo = Math.max(bump(a, TAP[1] + 0.05, 0.08, 0.7) * 0.6, burst);
  return (
    <g>
      <CeuTarde a={a} luz={burst} />
      <Halo a={a} k={halo} id={id} />
      <CruzJesus id={id} a={a} />
      <Golgota />
      {contaNaCruz(a, `${id}c`, pago)}
      {marteloNaCruz(a)}
      <Tinido a={a} />
    </g>
  );
};
const camCruz: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.0, 1.1, lin), 540, ir(a, de, ate, 960, 930, lin)];
const hudCruz = (a: number) => (
  <g>
    <Etiqueta texto="IS 53:5" de={fr(F.paz - 0.02)} x={812} y={628} tam={54} rot={4} />
    <Letreiro y={LY - 15} tam={100} linhas={[[{ t: "CAIU SOBRE" }], [{ t: "JESUS", cor: OURO_TXT }]]}
      ks={[pk(a, F.caiu - 0.06, 0.32), pk(a, F.jesus - 0.06, 0.32)]} />
  </g>
);

// f5 — PAGO na conta pregada (o golpe)
const kPagoCruz = (aa: number) => ir(aa, HIT - 0.2, HIT + 0.165, 0, 1, lin);
const cenaPago = (a: number) => {
  const aa = congela(a, [HIT], HS);
  const burst = bump(aa, HIT + 0.02, 0.04, 0.9);
  return (
    <g>
      {cenaCruz(aa, "f7x5", kPagoCruz(aa), burst)}
      {/* explosão de luz dourada a partir da conta */}
      {burst > 0.01 && (
        <g>
          <Glow id="f7x5bg" cx={PINO[0]} cy={PINO[1]} rx={260 + 260 * burst} ry={260 + 260 * burst} cor="#fff0b0" op={0.7 * burst} miolo={0.3} />
          {Array.from({ length: 12 }, (_, i) => {
            const g = Math.PI * 0.72 + (i / 11) * Math.PI * 1.56, u = c01((aa - HIT) / 0.6), r0 = 110 + 160 * sai(u), r1 = r0 + 70 * (1 - u);
            return <path key={i} d={`M${f1(PINO[0] + Math.cos(g) * r0)} ${f1(PINO[1] + Math.sin(g) * r0)} L${f1(PINO[0] + Math.cos(g) * r1)} ${f1(PINO[1] + Math.sin(g) * r1)}`} stroke="#fff3c4" strokeWidth={9} strokeLinecap="round" opacity={f1(burst)} />;
          })}
          {Array.from({ length: 8 }, (_, i) => {
            const g = Math.PI * 0.8 + (i / 7) * Math.PI * 1.4, u = c01((aa - HIT) / 0.9), r = 120 + 230 * sai(u);
            return <g key={i} transform={`translate(${f1(PINO[0] + Math.cos(g) * r)} ${f1(PINO[1] + Math.sin(g) * r * 0.9)}) rotate(${f1(aa * 160 + i * 30)})`} opacity={f1(1 - u)}><Cintila r={i % 2 ? 14 : 22} cor={i % 3 ? "#fff3c4" : DOURADO} /></g>;
          })}
        </g>
      )}
    </g>
  );
};
const camPago: Plano["cam"] = (a, de, ate) => {
  const [tx, ty] = tremor(a, [HIT], 16, 0.42);
  const z = ir(a, de, ate, 1.62, 1.74, lin) + 0.06 * bump(a, HIT, 0.04, 0.4);
  return [z, 540 - tx / z, 880 - ty / z];
};
const letCobra = (a: number, op = 1) => {
  const aa = congela(a, [HIT], HS);
  const [sx, sy] = amassa(aa, [HIT], 0.2, 0.4);
  return (
    <Letreiro y={LY} tam={96} sq={[sx, sy]} op={op} linhas={[[{ t: "NÃO COBRA" }], [{ t: "DUAS VEZES", cor: VERM }]]}
      ks={[pk(aa, F.cobra - 0.08, 0.32), pk(aa, HIT - 0.04, 0.28)]} />
  );
};
const hudPago = (a: number) => (
  <g>
    <Letreiro y={LY - 15} tam={100} linhas={[[{ t: "CAIU SOBRE" }], [{ t: "JESUS", cor: OURO_TXT }]]} ks={[some(a, F.cobra - 0.24, 0.14), some(a, F.cobra - 0.24, 0.14)]} />
    {letCobra(a)}
    {bump(a, HIT, 0.02, 0.28) > 0.01 && <rect x={0} y={0} width={1080} height={1920} fill="#fff4d6" opacity={f1(0.3 * bump(a, HIT, 0.02, 0.28))} />}
  </g>
);

// ================================================================== f6 — a mesa: as contas dali também PAGO; ele solta o ar
const SELO1 = F.conta - 0.02, SELO2 = SELO1 + 0.16;
const kSelo = (a: number, t: number) => ir(a, t - 0.2, t + 0.165, 0, 1, lin);
const SOLTA = SELO2 + 0.22;
const luzF6 = (a: number) => ir(a, SELO1, SELO1 + 0.75, LUZ_MEIA + 0.05, 0.7, suave);
/** sopro de alívio saindo da boca (coords COZ) */
const Sopro: React.FC<{ a: number; t: number }> = ({ a, t }) => {
  const u = c01((a - t) / 0.9);
  if (a < t || u >= 1) return null;
  const [bx, by] = carneiroTela([6, -160]);
  return (
    <g opacity={f1(1 - u)}>
      {[0, 1, 2].map((i) => {
        const v = c01(u * 1.3 - i * 0.15);
        return <circle key={i} cx={f1(bx + 50 + 170 * v + i * 26)} cy={f1(by + 10 - 80 * v - i * 18)} r={f1(22 + 26 * v - i * 4)} fill="#fffaf0" stroke={L} strokeWidth={4} opacity={0.92} />;
      })}
    </g>
  );
};
const cenaMesaPaga = (a: number) => {
  const luz = luzF6(a);
  const al = ir(a, SOLTA, SOLTA + 0.5, 0, 1, sai);
  const olhaConta = ir(a, D6 + 0.05, SELO1 - 0.1, 0, 1, suave) * (1 - al);
  const expr: ExprCasal = a < SELO1 ? "triste" : a < SOLTA ? "surpresa" : "doce";
  return (
    <Cozinha id="f7k6" a={a} luz={luz} min={minDe(a)}
      car={{ expr, alivio: al, olhaCima: 0.25 * al, olhar: [-4 * olhaConta, 3 * olhaConta], vira: -0.18 * olhaConta, orelha: 0.5 * (1 - al), forca: 0.5, reacao: a > SELO1 && a < SELO1 + 0.28 }}
      naMesa={<g>{contasVencidas("f7k6")}{dores(a, 0, al)}<CelularMesa id="f7k6cel" />{at(BOLO_P, <Bolo id="f7b6" n={8} vazio />, BOLO_S)}</g>}
      sobreMesa={contasPagas("f7k6", a, kSelo(a, SELO1), kSelo(a, SELO2))}
      meio={<Sopro a={a} t={SOLTA + 0.02} />} />
  );
};
const camMesaPaga: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.3, 1.24, lin), ir(a, de, ate, 470, 500, lin), ir(a, de, ate, 1150, 1130, lin)];
const hudMesaPaga = (a: number) => letCobra(a);

// ================================================================== f7 / f8 — a janela da vizinha · o aviãozinho
const LUZ_FIM = 0.7;
const ACENDE = G.alguem + 0.04;
const vizLuz = (a: number) => (a < ACENDE ? 0 : a < ACENDE + 0.05 ? 1 : a < ACENDE + 0.1 ? 0.35 : 1);
const MAOS_CABECA = G.carregando + 0.02;
const CULPA = G.culpa + 0.02;
const AV0 = G.chegar - 0.02, AVJ = AV0 + 0.32, AV1 = AVJ + 0.36; // sai do celular → janela → janela dela
const ABRE = [AV0 + 0.05, AVJ - 0.02] as const;
const CHEGOU = AV1;
const V = COZ.vizinha;
/** a Ovelhinha sozinha na mesa dela (slot da janela da vizinha; coords COZ) */
const Vizinha = (a: number, id: string) => {
  const vl = vizLuz(a);
  const maos = ir(a, MAOS_CABECA, MAOS_CABECA + 0.3, 0, 1, suave) * (1 - ir(a, CHEGOU + 0.02, CHEGOU + 0.3, 0, 1, suave));
  const olhaCima = ir(a, CHEGOU + 0.02, CHEGOU + 0.25, 0, 1, sai);
  const expr: ExprCasal = olhaCima > 0.1 ? (a < CHEGOU + 0.4 ? "surpresa" : "doce") : "triste";
  const kCulpa = ir(a, CULPA - 0.1, CULPA + 0.265, 0, 1, lin);
  const espreme = ir(a, CHEGOU + 0.1, CHEGOU + 0.6, 0, 0.5, suave) + ir(a, CHEGOU + 0.6, FIM - 0.15, 0, 0.5, suave);
  const desce = 8 * maos;
  return (
    <g opacity={f1(0.25 + 0.75 * vl)}>
      <NaCozinha id={`${id}vz`} luz={vl} forca={1}>
        <g transform={`translate(${V.pes[0]} ${f1(V.pes[1] + desce * V.escala)}) scale(${V.escala})`} filter="url(#t2)">
          <Ovelhinha id={`${id}ov`} pose="sentado" expr={expr} orelha={0.9 * (1 - olhaCima)} incl={-4 * (1 - olhaCima) + 3 * olhaCima}
            olhar={mixP([0, 4], [3, -5], olhaCima)} piscar={pisca(a, 3)}
            maoE={mixP([-40, -96], [-56, -150], maos)} maoD={mixP([40, -96], [56, -150], maos)} />
        </g>
      </NaCozinha>
      {espreme < 0.999 && at([V.centro[0], V.y + 14], <NuvemCastigo id={`${id}nv`} a={a} s={0.16} queda={300} rosto="triste" carimbo={kCulpa} texto="CULPA" espreme={espreme} />)}
      {/* brilho quentinho quando o aviãozinho chega */}
      {a > CHEGOU && <Glow id={`${id}vzc`} cx={V.centro[0]} cy={V.centro[1]} rx={90} ry={70} cor="#fff0b0" op={0.6 * bump(a, CHEGOU + 0.1, 0.08, 0.9) + 0.18} />}
    </g>
  );
};
/** aviãozinho: fase dentro da cozinha (na frente de tudo) */
const posCel = (a: number): Pt => carneiroTela([maoCel(a)[0] + 4, maoCel(a)[1] - 26]);
const AV_JAN: Pt = [846, 700];
const aviaoDentro = (a: number) => {
  if (a < AV0 || a >= AVJ) return null;
  const u = c01((a - AV0) / (AVJ - AV0));
  const p0 = posCel(AV0);
  const c: Pt = [600, 640];
  const v = Easing.in(Easing.quad)(u);
  const [x, y] = quad(p0, c, AV_JAN, v), [x2, y2] = quad(p0, c, AV_JAN, Math.min(1, v + 0.03));
  const ang = (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI + 12;
  return <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(ang)}) scale(${f1(mix(0.95, 0.6, u) * pk(a, AV0, 0.18))})`} filter="url(#t2)"><AviaoPapel rastro={u > 0.15} a={a} /></g>;
};
/** aviãozinho: fase lá fora (desenhado na rua, atrás da moldura da nossa janela) e pousado na janela dela */
const aviaoFora = (a: number) => {
  if (a < AVJ) return null;
  const u = c01((a - AVJ) / (AV1 - AVJ));
  const p1: Pt = [V.centro[0] + 2, V.y + 40];
  const c: Pt = [770, 560];
  const v = Easing.inOut(Easing.quad)(u);
  const [x, y] = quad(AV_JAN, c, p1, v), [x2, y2] = quad(AV_JAN, c, p1, Math.min(1, v + 0.03));
  const ang = u < 1 ? (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI + 10 : -8 + 3 * Math.sin(a * 3);
  const s = mix(0.6, 0.2, u);
  const bob = u >= 1 ? 2 * Math.sin(a * 2.4) : 0;
  return (
    <g>
      <g transform={`translate(${f1(x)} ${f1(y + bob)}) rotate(${f1(ang)}) scale(${f1(s)})`} filter="url(#t2)"><AviaoPapel a={a} /></g>
      {a > CHEGOU && a < CHEGOU + 0.6 && [0, 1, 2, 3, 4].map((i) => {
        const t = c01((a - CHEGOU) / 0.6), g = (i / 5) * Math.PI * 2 + 0.3;
        return <g key={i} transform={`translate(${f1(p1[0] + Math.cos(g) * (14 + 30 * t))} ${f1(p1[1] + Math.sin(g) * (12 + 24 * t))})`} opacity={f1(1 - t)}><Cintila r={6} cor="#fff3c4" /></g>;
      })}
    </g>
  );
};

// f7 — a janela acende; a câmera entra nela
const cenaJanela = (a: number) => {
  const vira = ir(a, ACENDE + 0.06, ACENDE + 0.4, 0, 1, suave);
  return (
    <Cozinha id="f7k7" a={a} luz={LUZ_FIM} vizinhaLuz={vizLuz(a)} vizinha={Vizinha(a, "f7k7")} min={minDe(a)}
      car={{ expr: vira > 0.5 ? "triste" : "doce", alivio: 1 - 0.6 * vira, olhaCima: 0.2 * vira, vira: 0.45 * vira, olhar: [4.5 * vira, -1.5 * vira], orelha: 0.3 * vira }}
      naMesa={<g>{contasVencidas("f7k7")}{dores(a, 0, 1)}<CelularMesa id="f7k7cel" />{at(BOLO_P, <Bolo id="f7b7" n={8} vazio />, BOLO_S)}</g>}
      sobreMesa={contasPagas("f7k7", a, 1, 1)} />
  );
};
const camJanela: Plano["cam"] = (a, de, ate) => {
  const p = ir(a, ACENDE + 0.25, G.carregando + 0.25, 0, 1, suave);
  const z = mix(ir(a, de, ACENDE + 0.25, 1.46, 1.52, lin), 4.2, p) + ir(a, G.carregando + 0.25, ate, 0, 0.12, lin);
  return [z, mix(700, V.centro[0], p), mix(1000, V.centro[1] + DY - 14, p)];
};
const hudJanela = (a: number) => letCobra(a, some(a, D7 + 0.05, 0.2));

// f8 — pega o celular · o aviãozinho · volta pro quadro 0
const PEGA = [D8 + 0.14, D8 + 0.42] as const, LEVANTA = [D8 + 0.42, G.deixa - 0.02] as const;
const CEL_L = local([CEL_P[0], CEL_P[1] - 6]);
const MAO_CEL: Pt = [-18, -126];
const BAIXA = [CHEGOU + 0.15, CHEGOU + 0.55] as const;
const MAO_FIM: Pt = [-30, -78];
function maoCel(a: number): Pt {
  if (a < PEGA[0]) return [-34, -62];
  if (a < PEGA[1]) return mixP([-34, -62], CEL_L, suave((a - PEGA[0]) / (PEGA[1] - PEGA[0])));
  if (a < LEVANTA[1]) return mixP(CEL_L, MAO_CEL, suave(c01((a - LEVANTA[0]) / (LEVANTA[1] - LEVANTA[0]))));
  return mixP(MAO_CEL, MAO_FIM, suave(c01((a - BAIXA[0]) / (BAIXA[1] - BAIXA[0]))));
}
const cenaAviao = (a: number) => {
  const segura = a >= PEGA[1] - 0.02;
  const olhaCel = ir(a, G.deixa - 0.1, G.deixa + 0.15, 0, 1, suave) * (1 - ir(a, AV0 + 0.05, AV0 + 0.3, 0, 1, suave));
  const segue = ir(a, AV0 + 0.05, AVJ + 0.1, 0, 1, suave);
  const sorri = a > CHEGOU + 0.1;
  const brilho = bump(a, G.video + 0.05, 0.08, 0.5) * 0.9 + bump(a, AV0, 0.05, 0.3);
  const vira = 0.45 * (1 - olhaCel) * (a < G.deixa ? 1 : segue) ;
  const expr: ExprCasal = sorri ? "feliz" : a > G.deixa - 0.1 ? "doce" : "triste";
  const al = ir(a, CHEGOU + 0.1, CHEGOU + 0.6, 0.4, 0.8, suave);
  const cel = <g transform="rotate(-8)"><CelularMao id="f7k8cm" w={30} brilho={brilho} rola={(a - D8) * 30} /></g>;
  return (
    <Cozinha id="f7k8" a={a} luz={LUZ_FIM} vizinhaLuz={vizLuz(a)} vizinha={Vizinha(a, "f7k8")} naRua={aviaoFora(a)}
      janelaAberta={ir(a, ABRE[0], ABRE[1], 0, 1, sai)} min={minDe(a)}
      car={{
        expr, alivio: al, vira, olhar: olhaCel > 0.5 ? [-2, 4] : [4 * (1 - olhaCel), -2 * segue], olhaCima: 0.25 * segue, orelha: sorri ? 0 : 0.3,
        maoE: maoCel(a), objE: segura ? cel : undefined,
      }}
      naMesa={<g>{contasVencidas("f7k8")}{dores(a, 0, 1)}{!segura && <CelularMesa id="f7k8cel" />}{at(BOLO_P, <Bolo id="f7b8" n={8} vazio />, BOLO_S)}</g>}
      sobreMesa={contasPagas("f7k8", a, 1, 1)}
      frente={aviaoDentro(a)} />
  );
};
const camAviao: Plano["cam"] = (a, de) => {
  const p = ir(a, G.video, LOOP, 0, 1, Easing.inOut(Easing.quad));
  const z0 = ir(a, de, G.video, 1.34, 1.4, lin);
  return [mix(z0, 1.0, p), mix(690, 540, p), mix(1010, 960, p)];
};
const hudAviao = (a: number) => (
  <Letreiro y={LY0} tam={82} rot={-1.5 + 0.5 * Math.sin(a * 2)} linhas={[[{ t: "DEIXA ESSE VÍDEO" }], [{ t: "CHEGAR ", cor: OURO_TXT }, { t: "NELE", cor: VERM }]]}
    ks={[pk(a, G.deixa - 0.06, 0.32), pk(a, G.chegar - 0.06, 0.32)]} ps={[0, 0.08 * bump(a, CHEGOU + 0.06, 0.05, 0.35)]} />
);

// ================================================================== planos
void T; void (null as unknown as Cam);
export const PLANOS_FINAL: Plano[] = [
  // 1 · "Então pecado não tem consequência?" — cozinha à meia-luz: o Carneiro come o bolo escondido
  { de: D1, fundo: "nenhum", cam: camBolo, cena: cenaBolo, hud: hudBolo },
  // 2 · "Tem." — dor de barriga (bochecha verde, mão na barriga)
  { de: D2, flash: false, fundo: "nenhum", cam: camTem, cena: cenaTem, hud: hudTem },
  // 3 · "Mas nem toda dor é recibo de pecado." — a maquininha cospe o RECIBO "PECADO"; X vermelho; rasga
  { de: D3, flash: false, fundo: "nenhum", cam: camRecibo, cena: cenaRecibo, hud: hudRecibo },
  // 4 · "O castigo que traz a paz caiu sobre Jesus." — colina ao entardecer; a conta voa e é pregada na cruz; IS 53:5
  { de: D4, fundo: "nenhum", cam: camCruz, cena: (a) => cenaCruz(a, "f7x4"), hud: hudCruz },
  // 5 · "Deus não cobra duas" — o GOLPE: PAGO dourado na conta pregada (hit-stop + tremor)
  { de: D5, flash: false, fundo: "nenhum", cam: camPago, cena: cenaPago, hud: hudPago },
  // 6 · "vezes a mesma conta." — de volta à mesa: as contas dali levam PAGO; a cozinha esquenta; ele solta o ar e sorri
  { de: D6, fundo: "nenhum", cam: camMesaPaga, cena: cenaMesaPaga, hud: hudMesaPaga },
  // 7 · "Se alguém perto de você tá carregando essa culpa calado," — a janela da vizinha acende; a câmera entra nela
  { de: D7, flash: false, fundo: "nenhum", cam: camJanela, cena: cenaJanela, hud: hudJanela },
  // 8 · "deixa esse vídeo chegar nele." — o celular, o aviãozinho atravessa a rua; volta pro quadro 0 (loop)
  { de: D8, flash: false, fundo: "nenhum", cam: camAviao, cena: cenaAviao, hud: hudAviao },
];
