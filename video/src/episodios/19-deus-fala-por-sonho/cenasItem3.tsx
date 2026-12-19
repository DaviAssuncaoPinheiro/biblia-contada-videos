// Ep. 19 — MÓDULO ITEM 3 (I3a–I3e): "Três: de Deus." José foge pro Egito (Mt 2:13-16) · a mulher de Pilatos (Mt 27:19) · "Pilatos não ouviu."
// Faixa: T.I3a − 0,12 → T.M1 − 0,12 (≈ 70,1 → 99,13 s). ids SVG com prefixo "i3". Tudo ancorado na fala (w/T).
// Cor: noite antiga dourada (adobe, lamparina, OURO_ANTIGO) em Belém/fuga; palácio de Herodes roxo-escuro com tocha;
// Pilatos em pedra fria azul-acinzentada; o bilhete da mulher em papel claro. Jesus sempre à DIREITA.
//   p1  "Três: de Deus."              lamparina + livro antigo no atril; a nuvem DEUS do HUD acende sozinha; em "Deus" o livro abre e sobe luz + nuvem dourada
//   p2  "E esses mudaram a história." close do livro: 3 páginas viram (esses / mudaram / a); em "história" para na gravura de Belém com a estrela
//   p3  "José, o marido de Maria,"    casa em Belém à noite: José dorme na esteira (Zzz); em "Maria" a câmera corre pra Maria cochilando com o menino
//   p4  "sonhou: levanta,"            nuvem de sonho dourada com o ANJO; carimbo MT 2:13; em "levanta" o anjo ergue o braço e José acorda num pulo
//   p5  "pega o menino e foge pro Egito." Maria acorda e passa o menino; em "foge" José vira pra porta, que abre pra noite; letreiro EGITO
//   p6  "Ele levantou na mesma noite." fuga sob as estrelas: José puxa o burrinho com Maria e o menino; Maria olha pra trás; em "noite" a estrela brilha
//   p7  "Dias depois, Herodes mandou matar" palácio escuro: a tocha acende, Herodes tamborila; em "mandou" ele aponta a ordem (GOLPE 1: tremor curto)
//   p8  "os meninos de Belém."         Belém à noite: sombras de soldados entram, as janelas apagam uma a uma; a câmera corre pra família longe, a salvo
//   p9  "E no julgamento de Jesus,"    pretório de pedra fria: Pilatos no trono; em "Jesus" a câmera corre pra Jesus amarrado, sereno, à direita
//   p10 "a mulher de Pilatos mandou um recado:" um servo entra correndo e entrega o bilhete
//   p11 "não te mete com esse justo."  close de Pilatos lendo; carimbo MT 27:19; em "justo" ele olha pra Jesus e sua
//   p12 "Hoje eu sofri muito num sonho" quarto da mulher: ela se debate no sonho (Jesus amarrado na nuvem); acorda assustada
//   p13 "por causa dele."              close: ela escreve o bilhete às pressas na luz da lamparina
//   p14 "Pilatos não ouviu."           corte seco: Pilatos amassa o bilhete (GOLPE 2: tremor curto) e joga no chão; vira a cara; Jesus sereno. Segura.
import { React, Easing, T, w, ir, pk, L, OURO_ANTIGO, DOURADO, JESUS2, ANJO2 } from "./comum";
import type { Plano } from "./comum";
import { tremor, arco } from "../../estilo/dinamica";
import { pisca } from "../04-como-vai-ser-o-ceu/kit";
import { Pessoa2, MARIA2 } from "../../estilo/v2/pessoa2";
import { Ceu2, Estrelas2 } from "../../estilo/v2/cenario2";
import { Carimbo } from "../../estilo/tintaPapel";
import { Letreiro9 } from "../../curtos/09-portas/elenco_portas";
import { Glow } from "../../curtos/06-anjo-na-casa/elenco_casa_anjo";
import { Hud19, NuvemSonho19 } from "./elenco19";
import {
  JOSE2, HERODES2, PILATOS2, ESPOSA2, SERVO2, Louros, Corda, Bebe, Zzz19, Sentado, DESCE_SENTADO, Deitado, Burro, SoldadoSombra,
  CasaNoite, Trono, Bilhete19, LivroAntigo, SalaAntiga, Pretorio, Lamp19, Tocha19,
} from "./elenco_item3";
import type { Pessoa2Props } from "../../estilo/v2/pessoa2";

type Pre = Omit<Pessoa2Props, "id">;
type Pt = [number, number];
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const f1 = (n: number) => n.toFixed(1);
const mixN = (x: number, y: number, t: number) => x + (y - x) * t;
const sai = Easing.out(Easing.cubic);
const volta = Easing.out(Easing.back(1.6));
const lin = (x: number) => x;
const fr = (t: number) => Math.round(t * 30);
/** pulso 0→1→0 em volta de t */
const bump = (a: number, t: number, up = 0.06, dn = 0.3) => (a < t - up || a > t + dn ? 0 : a < t ? sai((a - (t - up)) / up) : 1 - sai((a - t) / dn));

// ------------------------------------------------------------------ marcas na fala
const M = {
  tres: w("I3a", "Três"), deus: w("I3a", "Deus"), e: w("I3a", "E"), esses: w("I3a", "esses"), mudaram: w("I3a", "mudaram"), a: w("I3a", "a"), historia: w("I3a", "história"),
  jose: w("I3b", "José"), maria: w("I3b", "Maria"), sonhou: w("I3b", "sonhou"), levanta: w("I3b", "levanta"), pega: w("I3b", "pega"), menino: w("I3b", "menino"),
  foge: w("I3b", "foge"), egito: w("I3b", "Egito"),
  levantou: w("I3c", "levantou"), noite: w("I3c", "noite"), dias: w("I3c", "Dias"), depois: w("I3c", "depois"), herodes: w("I3c", "Herodes"), mandou: w("I3c", "mandou"),
  matar: w("I3c", "matar"), meninos: w("I3c", "meninos"), belem: w("I3c", "Belém"),
  julgamento: w("I3d", "julgamento"), jesus: w("I3d", "Jesus"), mulher: w("I3d", "mulher"), pilatos: w("I3d", "Pilatos"), recado: w("I3d", "recado"),
  nao: w("I3d", "não"), mete: w("I3d", "mete"), justo: w("I3d", "justo"), hoje: w("I3d", "Hoje"), sofri: w("I3d", "sofri"), muito: w("I3d", "muito"),
  num: w("I3d", "num"), sonho: w("I3d", "sonho"), causa: w("I3d", "causa"), dele: w("I3d", "dele"),
  pilatosE: w("I3e", "Pilatos"), naoE: w("I3e", "não"), ouviu: w("I3e", "ouviu"),
};
// inícios dos planos
const P1 = T.I3a - 0.12, P2 = M.e - 0.08, P3 = T.I3b - 0.24, P4 = M.sonhou - 0.16, P5 = M.pega - 0.08, P6 = T.I3c - 0.12, P7 = M.dias - 0.12,
  P8 = M.meninos - 0.45, P9 = T.I3d - 0.12, P10 = M.pilatos - 0.1, P11 = M.nao - 0.1, P12 = M.hoje - 0.08, P13 = M.causa - 0.1, P14 = T.I3e - 0.06;
const FIM = T.M1 - 0.12;
/** golpes principais */
const ORDEM = M.mandou, AMASSA = M.naoE;
const XF = 0.24;

const at = (x: number, y: number, s: number, el: React.ReactNode, rot = 0) => <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${s})`}>{el}</g>;
/** Pessoa2 de pé posicionada (pés em x,y) */
const Ps = (x: number, y: number, s: number, id: string, p: Pre, extra?: React.ReactNode, rot = 0) => at(x, y, s, <><Pessoa2 {...p} id={id} />{extra}</>, rot);
/** Pessoa2 sentada no trono (pés em x,y). `extra` nas coordenadas da Pessoa2 (mãos/rosto) */
const Sent = (x: number, y: number, s: number, id: string, p: Pre, o: { trono?: "pedra" | "rei"; louros?: boolean; extra?: React.ReactNode } = {}) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) scale(${s})`}>
    {o.trono && <Trono parte="fundo" rei={o.trono === "rei"} />}
    <Sentado id={id} p={p} />
    {o.trono && <Trono parte="frente" rei={o.trono === "rei"} />}
    <g transform={`translate(0 ${f1(DESCE_SENTADO)})`}>{o.louros && <Louros incl={p.incl} />}{o.extra}</g>
  </g>
);
/** riscos de susto em volta da cabeça (coords da Pessoa2) */
const Susto: React.FC<{ k: number }> = ({ k }) => (k <= 0.01 ? null : (
  <g stroke={L} strokeWidth={5} strokeLinecap="round" opacity={k}>
    <path d="M-86 -330 l-24 -14 M-92 -298 l-28 0 M86 -330 l24 -14 M92 -298 l28 0" />
  </g>
));
/** brilhinhos dourados subindo */
const Faiscas: React.FC<{ a: number; x: number; y: number; k: number; larg?: number; n?: number }> = ({ a, x, y, k, larg = 300, n = 10 }) => (k <= 0.01 ? null : (
  <g opacity={k}>
    {Array.from({ length: n }, (_, i) => {
      const t = (a * 0.45 + i * 0.137) % 1, px = x + (((i * 97) % 100) / 100 - 0.5) * larg, py = y - 260 * t, r = 5 + (i % 3) * 3;
      return <path key={i} transform={`translate(${f1(px)} ${f1(py)}) scale(${f1(r / 10)})`} d="M0 -10 Q2 -2 10 0 Q2 2 0 10 Q-2 2 -10 0 Q-2 -2 0 -10 Z" fill="#fff1b8" opacity={f1(Math.sin(t * Math.PI))} />;
    })}
  </g>
));
/** estrela grande de 4 pontas (a estrela de Belém) */
const Estrelao: React.FC<{ x: number; y: number; r: number; k?: number; id: string }> = ({ x, y, r, k = 1, id }) => (
  <g transform={`translate(${x} ${y})`}>
    <Glow id={`${id}g`} rx={r * 3.2} cor="#ffe9a8" op={0.5 * k} miolo={0.15} />
    <path transform={`scale(${f1(r / 10)})`} d="M0 -10 Q1.6 -1.6 10 0 Q1.6 1.6 0 10 Q-1.6 1.6 -10 0 Q-1.6 -1.6 0 -10 Z" fill="#fff3c4" stroke={L} strokeWidth={10 / r * 2.6} strokeLinejoin="round" />
  </g>
);
const hudBase = (a: number) => <Hud19 a={a} />;

// ================================================================== p1–p2 — o livro antigo (noite dourada)
const LIVRO = { x: 470, y: 880 };
const FLIPS = [M.esses - 0.06, M.mudaram - 0.06, M.a - 0.12];
const vira = (a: number) => FLIPS.reduce((s, t) => s + Easing.inOut(Easing.quad)(c01((a - t) / 0.3)), 0);
const abreLivro = (a: number) => ir(a, M.deus - 0.16, M.deus + 0.36, 0, 1);
/** gravura da página da direita: Belém à noite com a estrela */
const Gravura: React.FC<{ a: number }> = ({ a }) => {
  const tw = 1 + 0.25 * bump(a, M.historia + 0.05, 0.08, 0.6);
  return (
    <g>
      <rect x={24} y={-176} width={252} height={268} rx={8} fill="#2c3966" stroke={L} strokeWidth={4} />
      <g transform="translate(24 -176) scale(0.25)"><Estrelas2 n={40} seed={11} y1={700} /></g>
      <g transform={`translate(196 -120) scale(${f1(tw)})`}>
        <path transform="scale(2.2)" d="M0 -10 Q1.6 -1.6 10 0 Q1.6 1.6 0 10 Q-1.6 1.6 -10 0 Q-1.6 -1.6 0 -10 Z" fill="#ffe38a" stroke={L} strokeWidth={1.4} />
      </g>
      <path d="M24 40 C80 10 150 30 276 8 L276 92 L24 92 Z" fill="#1d2448" />
      {[[50, 64, 40, 34], [92, 70, 48, 48], [146, 66, 36, 30], [186, 72, 50, 40]].map(([x, y, ww, hh], i) => (
        <g key={i}>
          <rect x={x} y={y - hh} width={ww} height={hh} fill="#d9c49a" stroke={L} strokeWidth={2.6} />
          <rect x={x + ww * 0.55} y={y - hh * 0.7} width={8} height={9} fill="#ffd47a" />
        </g>
      ))}
      <g stroke="#8a6c4d" strokeWidth={3.4} strokeLinecap="round" opacity={0.5}>
        <path d="M40 124 H260 M40 150 H260 M40 176 H200" />
      </g>
    </g>
  );
};
const PaginaEsq: React.FC = () => (
  <g>
    <rect x={-262} y={-170} width={74} height={74} rx={6} fill="#b8432e" stroke={L} strokeWidth={3.4} />
    <text x={-225} y={-112} textAnchor="middle" fontFamily="Londrina Solid, sans-serif" fontSize={60} fill="#fdf3d8">J</text>
    <g stroke="#8a6c4d" strokeWidth={3.4} strokeLinecap="round" opacity={0.5}>
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${i < 3 ? -176 : -270} ${-156 + i * 32} H-30`} />)}
    </g>
  </g>
);
const cenaLivro = (a: number) => {
  const ab = abreLivro(a);
  const luz = c01((ab - 0.2) / 0.5);
  const kNv = pk(a, M.deus + 0.3, 0.45) * (1 - ir(a, M.esses - 0.2, M.esses + 0.15, 0, 1, lin));
  return (
    <g>
      <SalaAntiga a={a} id="i3s1" chao={1330} janela={[800, 560]} luz={[220, 1000]} />
      {/* tom dourado da noite antiga */}
      <rect x={-300} y={-300} width={1680} height={2520} fill={OURO_ANTIGO} opacity={0.07} />
      {/* mesa */}
      <rect x={-40} y={1150} width={1160} height={44} rx={10} fill="#8a5a3a" stroke={L} strokeWidth={5} />
      <rect x={-40} y={1194} width={1160} height={300} fill="#6e4630" stroke={L} strokeWidth={5} />
      {/* atril */}
      <path d={`M${LIVRO.x - 60} 1150 L${LIVRO.x - 20} 1090 L${LIVRO.x + 20} 1090 L${LIVRO.x + 60} 1150 Z`} fill="#7a4e33" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M${LIVRO.x - 330} 1092 L${LIVRO.x + 330} 1092`} stroke={L} strokeWidth={14} strokeLinecap="round" />
      <path d={`M${LIVRO.x - 330} 1092 L${LIVRO.x + 330} 1092`} stroke="#8a5a3a" strokeWidth={8} strokeLinecap="round" />
      {/* luz que sai do livro */}
      {luz > 0.01 && <Glow id="i3lvg" cx={LIVRO.x} cy={LIVRO.y - 120} rx={560} ry={520} cor="#ffd77a" op={0.55 * luz} miolo={0.25} />}
      {luz > 0.01 && (
        <g opacity={0.35 * luz} transform={`translate(${LIVRO.x} ${LIVRO.y - 60})`}>
          {Array.from({ length: 7 }, (_, i) => <path key={i} transform={`rotate(${-60 + i * 20 + 3 * Math.sin(a * 1.4 + i)})`} d="M-16 0 L16 0 L50 -620 L-50 -620 Z" fill="#fff1b8" />)}
        </g>
      )}
      <g transform={`translate(${LIVRO.x} ${LIVRO.y})`} filter="url(#t2)">
        <LivroAntigo id="i3lv" abre={ab} vira={vira(a)} esq={<PaginaEsq />} dir={<Gravura a={a} />} />
      </g>
      <Faiscas a={a} x={LIVRO.x} y={LIVRO.y - 120} k={luz * (1 - ir(a, M.historia - 0.3, M.historia, 0, 0.7))} larg={420} />
      {/* lamparina */}
      <g transform="translate(200 1150)" filter="url(#t2)"><Lamp19 a={a} s={2.1} id="i3lp1" /></g>
      {/* nuvem dourada sobe do livro (a nuvem "DEUS") */}
      <NuvemSonho19 x={LIVRO.x} y={540 - 30 * c01((a - M.deus) / 1.2)} rx={210} ry={124} k={kNv} cauda={[LIVRO.x, LIVRO.y - 200]} cor="#fff3cf" tom={DOURADO} id="i3nv1">
        <rect x={-260} y={-160} width={520} height={320} fill="#fff1c4" />
        <g transform={`rotate(${f1(a * 18)})`}>{Array.from({ length: 10 }, (_, i) => <path key={i} transform={`rotate(${i * 36})`} d="M0 -46 L0 -78" stroke={DOURADO} strokeWidth={12} strokeLinecap="round" />)}</g>
        <circle r={38} fill="#ffe38a" stroke={L} strokeWidth={5} />
      </NuvemSonho19>
    </g>
  );
};
const camLivro1: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.0, 1.06, lin), 480, 900];
const camLivro2: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.55, 1.78, lin), ir(a, M.historia - 0.05, ate, LIVRO.x, 610), ir(a, M.historia - 0.05, ate, 880, 840)];

// ================================================================== p3–p5 — casa em Belém
const CASA = { chao: 1250, jose: { x: 600, y: 1215, s: 0.92 }, maria: { x: 175, y: 1252, s: 0.88 }, porta: 720 };
/** posição do menino no colo da Maria (tela) */
const BEBE_MARIA: Pt = [CASA.maria.x, CASA.maria.y + CASA.maria.s * (DESCE_SENTADO - 168)];
/** pulo do José (de deitado a em pé) */
const PULO = M.levanta + 0.04;
const estadoJose = (a: number) => {
  const u = c01((a - PULO) / 0.34);
  const J = CASA.jose;
  const rot = -90 + 90 * volta(u);
  const hx = mixN(J.x, 560, sai(u));
  const hy = mixN(J.y, CASA.chao - J.s * 120, sai(u)) - 70 * Math.sin(Math.PI * u);
  return { u, rot, hx, hy };
};
const cenaCasa = (a: number, modo: "dorme" | "sonha" | "foge") => {
  const J = CASA.jose, Ma = CASA.maria;
  const jo = estadoJose(modo === "dorme" ? -99 : a);
  const acordou = modo === "foge" || a >= PULO - 0.07;
  // menino: no colo da Maria → no colo do José ("menino")
  const tB = M.menino - 0.12;
  const passa = modo === "foge" ? c01((a - tB) / 0.4) : 0;
  const posJ: Pt = [mixN(560, 612, c01((a - M.foge) / 0.4)), CASA.chao - J.s * 182];
  const [bx, by] = passa <= 0 ? BEBE_MARIA : passa >= 1 ? posJ : arco(a, tB, tB + 0.4, BEBE_MARIA, posJ, 90, Easing.inOut(Easing.quad));
  // José em pé (modo foge): estende os braços pra Maria, recebe o menino, vira pra porta
  const viraJ = modo === "foge" ? ir(a, M.foge - 0.1, M.foge + 0.3, -0.5, 0.6) : 0;
  const jxF = modo === "foge" ? posJ[0] : jo.hx;
  const mariaAcorda = modo === "foge" && a >= M.pega - 0.1;
  const respira = 1 + 0.035 * Math.sin(a * 2.6);
  const cobertor = modo === "dorme" || jo.u <= 0 ? 0 : c01(jo.u * 1.4);
  const maoJ: [Pt, Pt] = modo !== "foge" ? (acordou ? [[-104, -200], [104, -206]] : [[-50, -110], [50, -110]])
    : a < tB + 0.3 ? [[-110, -196], [-60, -180]] : [[-26, -190], [26, -184]];
  return (
    <g>
      <SalaAntiga a={a} id={`i3c${modo[0]}`} chao={CASA.chao} janela={[300, 600]} luz={[560, 960]} porta={modo === "foge" ? ir(a, M.foge - 0.05, M.foge + 0.45, 0, 1, sai) : 0} portaX={CASA.porta} />
      <rect x={-300} y={-300} width={1680} height={2520} fill={OURO_ANTIGO} opacity={0.06} />
      {/* nicho com a lamparina */}
      <path d="M490 970 V900 C490 860 630 860 630 900 V970 Z" fill="#3b281e" stroke={L} strokeWidth={5} />
      <g transform="translate(560 968)"><Lamp19 a={a} s={1.4} id={`i3lc${modo[0]}`} /></g>
      {/* almofada da Maria + esteira */}
      <ellipse cx={Ma.x} cy={Ma.y - 6} rx={118} ry={30} fill="#9a6a8a" stroke={L} strokeWidth={5} />
      <path d="M330 1228 L820 1222 L850 1296 L300 1302 Z" fill="#c9ad74" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <g stroke={L} strokeWidth={2.4} opacity={0.35}>{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${350 + i * 42} 1228 L${330 + i * 44} 1300`} />)}</g>
      {/* Maria cochilando com o menino */}
      <g filter="url(#t2)">
        {Sent(Ma.x, Ma.y, Ma.s, `i3ma${modo[0]}`, {
          ...MARIA2, expr: mariaAcorda ? (a < M.foge ? "espanto" : "fala") : "olhos-fechados", incl: mariaAcorda ? -4 : 9 + 3 * Math.sin(a * 1.3) + (modo === "dorme" ? 4 * bump(a, M.maria, 0.1, 0.6) : 0),
          vira: mariaAcorda ? 0.4 : 0,
          maoE: passa > 0.2 ? [-40, -176] : [-30, -172], maoD: passa > 0.2 ? [70, -200] : [30, -166],
        })}
      </g>
      {/* travesseiro do José */}
      <ellipse cx={440} cy={1232} rx={62} ry={24} fill="#e8d6b0" stroke={L} strokeWidth={5} />
      {/* José */}
      <g filter="url(#t2)">
        {modo !== "foge"
          ? <Deitado x={jo.hx} y={jo.hy} s={J.s} rot={jo.rot}>
            <Pessoa2 {...JOSE2} id={`i3jo${modo[0]}`} expr={acordou ? "espanto" : "olhos-fechados"} maoE={maoJ[0]} maoD={maoJ[1]} />
            <Susto k={acordou ? c01((a - PULO - 0.2) / 0.15) * (1 - c01((a - PULO - 0.9) / 0.3)) : 0} />
          </Deitado>
          : Ps(jxF, CASA.chao, J.s, "i3jof", { ...JOSE2, expr: a < M.foge ? "espanto" : "firme", vira: viraJ, piscar: pisca(a, 3), maoE: maoJ[0], maoD: maoJ[1] })}
      </g>
      {/* cobertor do José (escorrega quando ele pula) */}
      <g transform={`translate(${f1(40 * cobertor)} ${f1(40 * cobertor)}) translate(600 1290) scale(1 ${f1((1 - 0.55 * cobertor) * (modo === "dorme" || jo.u <= 0 ? respira : 1))}) translate(-600 -1290)`}>
        <path d="M468 1290 C470 1186 520 1150 600 1146 C680 1144 740 1180 750 1290 Z" fill="#a0745a" stroke={L} strokeWidth={5} strokeLinejoin="round" />
        <path d="M520 1180 C540 1230 540 1270 530 1290 M650 1160 C672 1210 676 1260 670 1290" stroke="#eadcbc" strokeWidth={8} fill="none" opacity={0.7} />
      </g>
      {/* menino (no colo da Maria → no do José) */}
      <g transform={`translate(${f1(bx)} ${f1(by)}) scale(${f1(mixN(Ma.s, J.s, passa))})`}><Bebe acordado={passa > 0.5} mexe={modo === "dorme" ? bump(a, M.maria + 0.1, 0.1, 0.5) : 0} /></g>
      {/* Zzz */}
      {modo !== "foge" && <g transform="translate(470 1150)"><Zzz19 a={a} op={modo === "dorme" ? 1 : 1 - c01((a - M.sonhou) / 0.2)} /></g>}
      {/* nuvem do sonho com o anjo */}
      {modo === "sonha" && (() => {
        const kN = pk(a, M.sonhou, 0.45) * (1 - c01((a - PULO - 0.08) / 0.2));
        const lev = ir(a, M.levanta - 0.14, M.levanta + 0.06, 0, 1, sai);
        return (
          <NuvemSonho19 x={560} y={760} rx={300} ry={215} k={kN} cauda={[470, 1170]} cor="#fff3cf" tom={DOURADO} id="i3nvj">
            <rect x={-340} y={-260} width={680} height={520} fill="#fbe7ae" />
            <Glow id="i3nvjg" cx={0} cy={-20} rx={260} cor="#ffffff" op={0.7} miolo={0.3} />
            <g transform="translate(-300 -230) scale(0.3)" opacity={0.6}><Estrelas2 n={30} seed={21} y1={1400} cor="#e0a93a" /></g>
            {Ps(0, 200 + 6 * Math.sin(a * 2.2), 0.8, "i3anj", {
              ...ANJO2, expr: lev > 0.5 ? "firme" : "fala", piscar: pisca(a, 5), dedoD: lev > 0.5,
              maoE: [-90, -170], maoD: [mixN(96, 112, lev), mixN(-196, -300, lev)],
            })}
          </NuvemSonho19>
        );
      })()}
    </g>
  );
};
const camCasaDorme: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.25, 1.3, lin), ir(a, M.maria - 0.25, M.maria + 0.5, 560, 430), 1050];
const camCasaSonha: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.06, 1.12, lin), 520, 1040];
const camCasaFoge: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.12, 1.18, lin), ir(a, M.foge, ate, 470, 520), 1010];

// ================================================================== p6 — a fuga sob as estrelas
const FUGA = { chao: 1262, burro: { x: 330, s: 1.05 }, jose: { x: 700, s: 0.95 } };
const cenaFuga = (a: number) => {
  const t = a - P6;
  const ph = a * Math.PI * 2 * 1.5;
  const passo = Math.abs(Math.sin(ph));
  const olhaTras = bump(a, M.levantou + 0.1, 0.25, 1.1);
  const kEst = 1 + 0.5 * bump(a, M.noite + 0.02, 0.12, 0.9);
  const B = FUGA.burro, J = FUGA.jose;
  const scroll = (x0: number, vel: number, per: number) => ((((x0 - t * vel) % per) + per) % per) - 120;
  return (
    <g>
      <Ceu2 tipo="noite" id="i3cf" />
      <rect x={-300} y={1200} width={1680} height={900} fill="#515d8c" />
      <g transform="translate(0 0)"><Estrelas2 n={110} seed={8} y1={1050} /></g>
      <Glow id="i3hz" cx={540} cy={1060} rx={900} ry={260} cor={OURO_ANTIGO} op={0.35} miolo={0.3} />
      <Estrelao x={650} y={700} r={34 * kEst} k={kEst - 0.2} id="i3es6" />
      {/* luz da estrela sobre a família */}
      <path d="M650 720 L460 1262 L840 1262 Z" fill="#ffe9a8" opacity={0.06 + 0.08 * (kEst - 1)} />
      {/* morros longe + Belém pequenininha ficando pra trás */}
      <g transform={`translate(${f1(-12 * t)} 0)`}>
        <path d="M-300 1080 C-100 990 120 1020 300 1000 C520 975 700 1030 1000 990 C1200 970 1300 1010 1500 1000 L1500 1300 L-300 1300 Z" fill="#3d4670" stroke="#8a6c58" strokeWidth={2.6} />
        {[[30, 1030, 40, 34], [74, 1036, 34, 44], [112, 1030, 44, 30], [150, 1034, 30, 38]].map(([x, y, ww, hh], i) => (
          <g key={i}><rect x={x} y={y - hh} width={ww} height={hh} fill="#7b6f80" stroke="#8a6c58" strokeWidth={2} /><rect x={x + ww * 0.5} y={y - hh * 0.7} width={6} height={7} fill="#ffd47a" /></g>
        ))}
      </g>
      {/* morro do meio */}
      <path d="M-300 1190 C-60 1140 200 1170 420 1150 C700 1124 900 1170 1380 1140 L1380 1300 L-300 1300 Z" fill="#46507c" stroke={L} strokeWidth={4} />
      {/* chão + caminho */}
      <path d="M-300 1240 C100 1226 600 1236 1380 1226 L1380 2200 L-300 2200 Z" fill="#6a6790" stroke={L} strokeWidth={5} />
      <path d="M-300 1262 C200 1250 700 1258 1380 1250 L1380 1330 C700 1336 200 1330 -300 1340 Z" fill="#8c86a6" opacity={0.6} />
      {[0, 1, 2, 3, 4].map((i) => {
        const x = scroll(i * 280 + 60, 150, 1400);
        return <g key={i} transform={`translate(${f1(x)} ${1300 + (i % 2) * 36})`}>
          <path d="M-22 0 C-24 -18 -6 -26 10 -22 C24 -18 28 -4 24 0 Z" fill="#9a93b0" stroke={L} strokeWidth={3.4} />
          <path d="M40 -2 l-6 -18 M48 -2 l2 -20 M56 -2 l8 -16" stroke={L} strokeWidth={3} strokeLinecap="round" />
        </g>;
      })}
      {/* corda do burrinho até a mão do José */}
      <path d={`M${B.x + 212 * B.s} ${FUGA.chao - 236 * B.s - 5 * passo} Q${(B.x + 212 * B.s + J.x - 98 * J.s) / 2} ${FUGA.chao - 140} ${f1(J.x - 98 * J.s)} ${f1(FUGA.chao - 172 * J.s - 6 * passo)}`} stroke={L} strokeWidth={5} fill="none" />
      {/* burrinho com Maria e o menino */}
      <g transform={`translate(${B.x} ${FUGA.chao}) scale(${B.s})`} filter="url(#t2)">
        <Burro a={a}>
          <g transform="translate(-6 -112) scale(0.78)">
            <Pessoa2 {...MARIA2} id="i3maf" expr={olhaTras > 0.3 ? "triste" : "calmo"} vira={-0.7 * olhaTras + 0.15} incl={-5 * olhaTras} piscar={pisca(a, 4)} maoE={[-30, -176]} maoD={[30, -170]} />
            <g transform="translate(0 -170) scale(0.95)"><Bebe /></g>
          </g>
        </Burro>
      </g>
      {/* José puxando */}
      <g filter="url(#t2)">
        {Ps(J.x, FUGA.chao - 6 * passo, J.s, "i3jo6", { ...JOSE2, expr: "firme", vira: 0.55, piscar: pisca(a, 2), maoE: [-104, -180], maoD: [66, -126] }, undefined, 2 * Math.sin(ph))}
      </g>
      {/* noite: chão mais frio */}
      <rect x={-300} y={1240} width={1680} height={900} fill="#7f8cc4" opacity={0.22} style={{ mixBlendMode: "multiply" }} />
    </g>
  );
};
const camFuga: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.22, 1.28, lin), ir(a, de, ate, 520, 545, lin), ir(a, M.noite - 0.1, M.noite + 0.6, 1090, 1060)];

// ================================================================== p7 — Herodes dá a ordem
const HER = { x: 390, chao: 1262, s: 1.1 };
const cenaHerodes = (a: number) => {
  const acende = ir(a, P7, M.dias + 0.35, 0, 1, sai);
  const ordem = ir(a, ORDEM - 0.16, ORDEM + 0.04, 0, 1, Easing.inOut(Easing.cubic));
  const inclina = ir(a, M.herodes - 0.08, M.herodes + 0.3, 0, 1, sai);
  const tam = a < M.herodes ? Math.abs(Math.sin(a * 14)) : 0; // tamborila
  const ponta = bump(a, ORDEM, 0.05, 0.6);
  return (
    <g>
      <rect x={-300} y={-300} width={1680} height={2520} fill="#2c1f34" />
      <g fill="none" stroke="#120c18" strokeWidth={3} opacity={0.4}>
        {Array.from({ length: 10 }, (_, r) => Array.from({ length: 5 }, (_, c) => <rect key={`${r}${c}`} x={-80 + c * 280 + (r % 2) * 140} y={150 + r * 110} width={270} height={104} rx={6} />))}
      </g>
      {/* cortina vermelha à esquerda */}
      <path d="M-100 200 L190 200 C150 500 230 900 170 1262 L-100 1262 Z" fill="#6b1c28" stroke={L} strokeWidth={5} />
      <path d="M40 240 C20 600 70 900 40 1262 M110 240 C90 600 140 900 110 1262" stroke="#4a121c" strokeWidth={6} fill="none" />
      {/* tocha */}
      <g transform="translate(780 860)"><Tocha19 a={a} forca={0.5 + 0.5 * acende + 0.25 * ponta} id="i3tch" /></g>
      <rect x={-300} y={HER.chao} width={1680} height={900} fill="#1f1626" />
      <path d={`M-300 ${HER.chao} H1380`} stroke={L} strokeWidth={5} />
      {/* Herodes no trono */}
      <g filter="url(#t2)">
        {Sent(HER.x, HER.chao, HER.s, "i3her", {
          ...HERODES2, expr: ordem > 0.3 ? "clama" : "firme", incl: 6 * inclina - 4 * ordem, vira: 0.35 * inclina, piscar: ordem < 0.3 && pisca(a, 6),
          dedoD: ordem > 0.5,
          maoE: [-120, -208], maoD: [mixN(124, 128, ordem), mixN(-210 - 10 * tam, -262, ordem)],
        }, { trono: "rei" })}
      </g>
      {/* escuro do começo ("Dias depois": a tocha acende) */}
      <rect x={-300} y={-300} width={1680} height={2520} fill="#0d0a14" opacity={0.75 * (1 - acende)} />
      {/* pulso vermelho na ordem */}
      <rect x={-300} y={-300} width={1680} height={2520} fill="#8a2430" opacity={0.22 * ponta} style={{ mixBlendMode: "multiply" }} />
    </g>
  );
};
const camHerodes: Plano["cam"] = (a, de, ate) => {
  const [tx, ty] = tremor(a, [ORDEM], 12, 0.35);
  return [ir(a, de, ate, 1.12, 1.2, lin) + 0.04 * bump(a, ORDEM, 0.04, 0.4), 470 + tx, 1020 + ty];
};

// ================================================================== p8 — Belém apaga as luzes; a família longe, a salvo
const CASAS: { x: number; y: number; w: number; h: number; t: number; cor: string }[] = [
  { x: 60, y: 1100, w: 120, h: 110, t: M.belem + 0.18, cor: "#76646a" },
  { x: 380, y: 1096, w: 130, h: 120, t: M.belem + 0.38, cor: "#76646a" },
  { x: -20, y: 1200, w: 170, h: 150, t: M.meninos + 0.02, cor: "#8a7462" },
  { x: 160, y: 1200, w: 140, h: 190, t: M.meninos + 0.22, cor: "#93806c" },
  { x: 318, y: 1200, w: 180, h: 140, t: M.meninos + 0.42, cor: "#8a7462" },
  { x: 515, y: 1200, w: 150, h: 172, t: M.belem + 0.02, cor: "#93806c" },
];
const cenaBelem = (a: number) => {
  const t = a - P8;
  const salvo = ir(a, M.belem, M.belem + 0.6, 0, 1, sai);
  return (
    <g>
      <Ceu2 tipo="noite" id="i3cb" />
      <rect x={-300} y={1200} width={1680} height={900} fill="#515d8c" />
      <Estrelas2 n={110} seed={14} y1={1000} />
      <Estrelao x={780} y={500} r={30 + 6 * salvo} k={0.8 + 0.4 * salvo} id="i3es8" />
      {/* morro longe à direita com a família pequenininha, a salvo */}
      <path d="M560 1000 C700 900 860 880 1000 900 C1120 916 1300 960 1380 980 L1380 1300 L560 1300 Z" fill="#3d4670" stroke="#8a6c58" strokeWidth={2.6} />
      <Glow id="i3fam" cx={800} cy={880} rx={180 + 40 * salvo} ry={130} cor="#ffe9a8" op={0.35 + 0.35 * salvo} miolo={0.25} />
      <g transform="translate(770 905) scale(0.3)" filter="url(#t2)">
        <Burro a={a}>
          <g transform="translate(-6 -112) scale(0.78)"><Pessoa2 {...MARIA2} id="i3mab" maoE={[-30, -176]} maoD={[30, -170]} /><g transform="translate(0 -170)"><Bebe /></g></g>
        </Burro>
        {Ps(330, 0, 0.95, "i3jo8", { ...JOSE2, vira: 0.55, maoE: [-104, -180] })}
      </g>
      {/* Belém */}
      <path d="M-300 1120 C0 1080 300 1100 640 1080 L640 1300 L-300 1300 Z" fill="#33395e" stroke={L} strokeWidth={4} />
      {CASAS.map((c, i) => <CasaNoite key={i} x={c.x} y={c.y} w={c.w} h={c.h} cor={c.cor} luz={1 - c01((a - c.t) / 0.16)} id={`i3cs${i}`} porta={c.y > 1150} />)}
      {/* rua */}
      <rect x={-300} y={1200} width={1680} height={900} fill="#3a3348" />
      <path d="M-300 1200 H1380" stroke={L} strokeWidth={5} />
      {/* sombras dos soldados marchando (sem rosto, sem violência) */}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${f1(160 + 200 * t - i * 160)} ${1300 + i * 6}) scale(0.9)`}>
          <SoldadoSombra a={a} fase={i * 1.3} op={0.88} />
        </g>
      ))}
      <rect x={-300} y={1080} width={1680} height={900} fill="#7f8cc4" opacity={0.25} style={{ mixBlendMode: "multiply" }} />
    </g>
  );
};
const camBelem: Plano["cam"] = (a, de, ate) => [ir(a, M.belem - 0.05, ate, 1.15, 1.22), ir(a, M.belem - 0.05, ate, 470, 640), ir(a, M.belem - 0.05, ate, 1010, 960)];

// ================================================================== p9–p11, p14 — pretório (pedra fria)
const PRE = { chao: 1250, pil: { x: 390, s: 1.1 }, jes: { x: 700, s: 1.1 } };
/** posição do bilhete na mão do Pilatos (coords da Pessoa2 sentada, já descontado o DESCE) */
const BIL_PIL: Pt = [64, -166];
const pilatos = (a: number, id: string, o: { expr?: Pessoa2Props["expr"]; vira?: number; incl?: number; maoE?: Pt; maoD?: Pt; extra?: React.ReactNode; suor?: number }) => (
  <g filter="url(#t2)">
    {Sent(PRE.pil.x, PRE.chao, PRE.pil.s, id, {
      ...PILATOS2, expr: o.expr ?? "firme", vira: o.vira ?? 0, incl: o.incl ?? 0, piscar: pisca(a, 7),
      maoE: o.maoE ?? [-120, -208], maoD: o.maoD ?? [120, -208],
    }, {
      trono: "pedra", louros: true,
      extra: <>{o.extra}{(o.suor ?? 0) > 0.01 && <path transform={`translate(${44 + 10 * (o.vira ?? 0)} ${-318 + 12 * (o.suor ?? 0)})`} d="M0 -12 q10 14 0 20 q-10 -6 0 -20 z" fill="#cfe8f5" stroke={L} strokeWidth={2.6} opacity={o.suor} />}</>,
    })}
  </g>
);
const jesus = (a: number, id: string, o: { vira?: number; incl?: number } = {}) => (
  <g filter="url(#t2)">
    {Ps(PRE.jes.x, PRE.chao, PRE.jes.s, id, { ...JESUS2, expr: "calmo", vira: o.vira ?? -0.3, incl: (o.incl ?? 0) + 1.5 * Math.sin(a * 1.1), piscar: pisca(a, 1), maoE: [-14, -150], maoD: [14, -150] }, <Corda x={0} y={-150} />)}
  </g>
);
const fundoPretorio = (id: string) => <Pretorio id={id} chao={PRE.chao} />;

const cenaJulgamento = (a: number) => (
  <g>
    {fundoPretorio("i3pr9")}
    {pilatos(a, "i3pl9", { incl: -3 * ir(a, M.julgamento - 0.1, M.julgamento + 0.3, 0, 1), vira: ir(a, M.jesus, M.jesus + 0.4, 0, 0.35) })}
    {jesus(a, "i3js9")}
  </g>
);
const camJulgamento: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.2, 1.25, lin), ir(a, M.jesus - 0.25, M.jesus + 0.45, 430, 600), 990];

const cenaRecado = (a: number) => {
  const chega = ir(a, P10, M.recado - 0.1, 0, 1, sai);
  const sx = mixN(-170, 140, chega);
  const corre = chega < 0.98 ? Math.abs(Math.sin(a * 13)) : 0;
  const entrega = c01((a - (M.recado - 0.08)) / 0.3);
  const lendo = ir(a, M.recado + 0.3, M.recado + 0.7, 0, 1, sai);
  // bilhete: mão do servo → mão do Pilatos → na frente dele
  const S = PRE.pil.s;
  const maoServo: Pt = [sx + 104, PRE.chao - 200];
  const maoPil: Pt = [PRE.pil.x - 130 * S, PRE.chao + S * (DESCE_SENTADO - 222)];
  const naFrente: Pt = [PRE.pil.x + BIL_PIL[0] * S, PRE.chao + S * (DESCE_SENTADO + BIL_PIL[1])];
  const pb: Pt = entrega <= 0 ? maoServo : lendo > 0 ? [mixN(maoPil[0], naFrente[0], lendo), mixN(maoPil[1], naFrente[1], lendo)] : [mixN(maoServo[0], maoPil[0], sai(entrega)), mixN(maoServo[1], maoPil[1], sai(entrega))];
  const sBil = mixN(0.4, 0.7, lendo);
  return (
    <g>
      {fundoPretorio("i3pr10")}
      {pilatos(a, "i3pl10", {
        vira: mixN(-0.5 * ir(a, P10 + 0.2, P10 + 0.5, 0, 1), 0, lendo), expr: lendo > 0.5 ? "firme" : "calmo",
        maoE: lendo > 0 ? [mixN(-130, 28, lendo), mixN(-222, -164, lendo)] : entrega > 0.4 ? [-130, -222] : [-120, -208],
        maoD: lendo > 0 ? [mixN(120, 96, lendo), mixN(-208, -172, lendo)] : [120, -208],
      })}
      {jesus(a, "i3js10", { vira: -0.3 })}
      {/* servo correndo com o bilhete */}
      <g filter="url(#t2)">
        {Ps(sx, PRE.chao - 10 * corre, 1.0, "i3sv", {
          ...SERVO2, expr: entrega > 0.5 ? "calmo" : "espanto", vira: 0.5, incl: 6 + 6 * entrega, piscar: pisca(a, 8),
          maoE: [-60, -140 - 30 * corre], maoD: entrega > 0.5 ? [70, -150] : [104, -200],
        }, undefined, 4 * corre)}
      </g>
      <g transform={`translate(${f1(pb[0])} ${f1(pb[1])}) scale(${f1(sBil)}) rotate(${f1(-8 + 8 * lendo)})`}><Bilhete19 /></g>
    </g>
  );
};
const camRecado: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.05, 1.1, lin), 500, 980];

/** Pilatos lendo (close) */
const cenaLeitura = (a: number) => {
  const olha = bump(a, M.justo + 0.05, 0.16, 0.7);
  const ergue = bump(a, M.mete, 0.1, 0.5);
  return (
    <g>
      {fundoPretorio("i3pr11")}
      {jesus(a, "i3js11", { vira: -0.4 })}
      {pilatos(a, "i3pl11", {
        expr: olha > 0.2 ? "espanto" : ergue > 0.3 ? "espanto" : "firme", vira: 0.65 * olha, incl: 3 - 4 * olha, suor: c01((a - M.justo) / 0.3),
        maoE: [28, -164], maoD: [96, -172],
        extra: <g transform={`translate(${BIL_PIL[0]} ${BIL_PIL[1]}) scale(0.7) rotate(${f1(1.5 * Math.sin(a * 3))})`}><Bilhete19 /></g>,
      })}
    </g>
  );
};
const camLeitura: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.75, 1.86, lin), 400, 1000];

/** "Pilatos não ouviu." — amassa e joga fora */
const cenaNaoOuviu = (a: number) => {
  const am = ir(a, AMASSA - 0.04, AMASSA + 0.2, 0, 1, Easing.inOut(Easing.quad));
  const tJ = M.ouviu + 0.02;
  const S = PRE.pil.s;
  const mao: Pt = [PRE.pil.x + 20 * S, PRE.chao + S * (DESCE_SENTADO - 170)];
  const chao: Pt = [300, PRE.chao + 14];
  let bola: Pt | null = null, rot = 0;
  if (a >= tJ) {
    if (a < tJ + 0.36) { const r = arco(a, tJ, tJ + 0.36, [mao[0] - 70, mao[1] - 30], chao, 120, Easing.in(Easing.quad)); bola = [r[0], r[1]]; rot = (a - tJ) * 900; }
    else { const u = c01((a - tJ - 0.36) / 0.6); bola = [chao[0] - 60 * sai(u), chao[1] - 30 * Math.sin(Math.PI * c01(u * 2.2)) * (1 - u)]; rot = 324 + 200 * sai(u); }
  }
  const joga = bump(a, tJ, 0.12, 0.5);
  const virou = ir(a, tJ + 0.1, tJ + 0.5, 0, 1, sai);
  return (
    <g>
      {fundoPretorio("i3pr14")}
      {jesus(a, "i3js14", { vira: -0.35 })}
      {pilatos(a, "i3pl14", {
        expr: "firme", vira: -0.7 * virou, incl: -3 * virou,
        maoE: a < tJ ? [mixN(28, 6, am), mixN(-164, -172, am)] : [mixN(6, -140, joga), mixN(-172, -236, joga)],
        maoD: a < tJ ? [mixN(96, 34, am), mixN(-172, -172, am)] : [120, -208],
        extra: a < tJ ? <g transform={`translate(${f1(mixN(BIL_PIL[0], 20, am))} ${f1(mixN(BIL_PIL[1], -170, am))}) scale(0.7)`}><Bilhete19 amassa={am} /></g> : null,
      })}
      {bola && <g transform={`translate(${f1(bola[0])} ${f1(bola[1])}) rotate(${f1(rot)}) scale(0.9)`} filter="url(#t2)"><Bilhete19 amassa={1} /></g>}
    </g>
  );
};
const camNaoOuviu: Plano["cam"] = (a, de, ate) => {
  const [tx, ty] = tremor(a, [AMASSA], 10, 0.3);
  return [ir(a, de, ate, 1.3, 1.36, lin), 520 + tx, 1010 + ty];
};

// ================================================================== p12–p13 — a mulher de Pilatos
const QUARTO = { chao: 1250, ela: { x: 560, y: 1138, s: 0.9 } };
const ACORDA = M.num + 0.02;
const cenaMulher = (a: number) => {
  const E = QUARTO.ela;
  const u = c01((a - ACORDA) / 0.32);
  const rot = -90 + 76 * volta(u);
  const hx = mixN(E.x, 520, sai(u)), hy = mixN(E.y, 1168, sai(u)) - 30 * Math.sin(Math.PI * u);
  const agita = (bump(a, M.sofri, 0.08, 0.4) + bump(a, M.muito, 0.08, 0.4)) * (1 - u);
  const raio = bump(a, M.sofri + 0.02, 0.03, 0.25) + bump(a, M.muito + 0.02, 0.03, 0.25);
  const kN = 1 - c01((a - ACORDA - 0.06) / 0.22);
  const acordou = a >= ACORDA - 0.07;
  return (
    <g>
      <SalaAntiga a={a} id="i3qm" chao={QUARTO.chao} janela={[780, 560]} luz={[190, 1060]} parede="#4a4466" corChao="#2e2a40" />
      <rect x={-300} y={-300} width={1680} height={2520} fill={OURO_ANTIGO} opacity={0.05} />
      {/* colunas romanas da parede */}
      {[60].map((x) => <g key={x}><rect x={x - 40} y={300} width={80} height={950} fill="#8d88a8" stroke={L} strokeWidth={5} /><rect x={x - 56} y={280} width={112} height={30} rx={6} fill="#a29dbc" stroke={L} strokeWidth={5} /></g>)}
      {/* mesinha + lamparina */}
      <rect x={130} y={1090} width={130} height={20} rx={6} fill="#8a5a3a" stroke={L} strokeWidth={4} />
      <path d="M150 1110 L140 1250 M240 1110 L250 1250" stroke={L} strokeWidth={8} />
      <g transform="translate(195 1090)"><Lamp19 a={a} s={1.4} id="i3lpm" /></g>
      {/* cama romana */}
      <path d="M300 1040 C280 1000 300 970 330 980 L340 1150 L300 1150 Z" fill="#8a5a3a" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <rect x={300} y={1130} width={520} height={60} rx={16} fill="#efe6f2" stroke={L} strokeWidth={5} />
      <ellipse cx={400} cy={1128} rx={64} ry={24} fill="#f8f2e6" stroke={L} strokeWidth={5} />
      <g filter="url(#t2)">
        <Deitado x={hx} y={hy} s={E.s} rot={rot + 4 * agita * Math.sin(a * 40)}>
          <Pessoa2 {...ESPOSA2} id="i3esp" expr={acordou ? "espanto" : agita > 0.2 ? "chora" : a > M.hoje + 0.2 ? "triste" : "olhos-fechados"} piscar={false}
            maoE={acordou ? [-70, -230] : [-50, -110]} maoD={acordou ? [70, -236] : [50, -110]} />
          <Susto k={acordou ? c01((a - ACORDA - 0.15) / 0.15) : 0} />
        </Deitado>
      </g>
      {/* coberta (fica no colo quando ela senta) */}
      <path d={`M${f1(mixN(460, 470, u))} 1190 C${f1(mixN(470, 480, u))} ${f1(mixN(1080, 1110, u))} ${f1(mixN(560, 560, u))} ${f1(mixN(1060, 1100, u))} 640 ${f1(mixN(1066, 1104, u))} C720 ${f1(mixN(1070, 1108, u))} 780 1110 790 1190 Z`} fill="#9d82b5" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <path d="M300 1186 L820 1186 L812 1250 L308 1250 Z" fill="#8a5a3a" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      {/* o sonho: Jesus amarrado no meio da tempestade */}
      <g transform={`translate(${f1(3 * Math.sin(a * 31) * raio)} 0)`}>
        <NuvemSonho19 x={540} y={680} rx={300} ry={210} k={kN} cauda={[400, 1100]} cor="#3b3352" tom={DOURADO} id="i3nvm">
          <rect x={-340} y={-260} width={680} height={520} fill="#3b3352" />
          <path d="M-340 -80 C-200 -140 -60 -60 80 -120 C200 -170 280 -100 340 -140 L340 -260 L-340 -260 Z" fill="#2a2440" />
          {raio > 0.05 && <path d="M-170 -200 L-200 -110 L-160 -110 L-196 -10" stroke="#fff1b8" strokeWidth={8} fill="none" strokeLinejoin="round" opacity={raio} />}
          {raio > 0.05 && <rect x={-340} y={-260} width={680} height={520} fill="#ffffff" opacity={0.18 * raio} />}
          <Glow id="i3nvmg" cx={40} cy={20} rx={170} cor="#ffd77a" op={0.55} miolo={0.3} />
          {Ps(40, 190, 0.6, "i3jsn", { ...JESUS2, expr: "calmo", maoE: [-14, -150], maoD: [14, -150], piscar: pisca(a, 2) }, <Corda x={0} y={-150} />)}
        </NuvemSonho19>
      </g>
    </g>
  );
};
const camMulher: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.08, 1.15, lin), 520, ir(a, ACORDA - 0.1, ate, 940, 980)];

/** close: ela escreve o bilhete */
const cenaEscreve = (a: number) => {
  const esc = ir(a, P13 + 0.05, M.dele + 0.55, 0, 1, lin);
  const ritmo = (a * 2.2) % 1;
  const sublinha = ir(a, M.dele - 0.05, M.dele + 0.25, 0, 1, sai);
  return (
    <g>
      <SalaAntiga a={a} id="i3qe" chao={1300} janela={[800, 600]} luz={[760, 1080]} parede="#4a4466" corChao="#2e2a40" />
      <rect x={-300} y={-300} width={1680} height={2520} fill={OURO_ANTIGO} opacity={0.06} />
      <g filter="url(#t2)">
        {Ps(440, 1310, 1.15, "i3esc", {
          ...ESPOSA2, expr: "triste", incl: 9, piscar: pisca(a, 3),
          maoE: [-50, -150], maoD: [60, -150],
        })}
      </g>
      {/* mesa */}
      <path d="M140 1146 L860 1140 L880 1180 L120 1186 Z" fill="#8a5a3a" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <rect x={130} y={1180} width={740} height={300} fill="#6e4630" stroke={L} strokeWidth={5} />
      <g transform="translate(470 1190) rotate(-4) scale(1.05)" filter="url(#t2)"><Bilhete19 escrito={esc} /></g>
      {sublinha > 0 && <path d="M400 1236 L520 1228" stroke="#b8392b" strokeWidth={6} strokeLinecap="round" strokeDasharray="130" strokeDashoffset={f1(130 * (1 - sublinha))} />}
      {/* a mão que escreve (por cima do papel) */}
      {(() => {
        const hx = esc < 1 ? 400 + 120 * ritmo : mixN(400, 520, sublinha), hy = esc < 1 ? 1150 + 60 * Math.min(1, esc * 1.1) + 4 * Math.sin(a * 40) : 1222;
        return (
          <g transform={`translate(${f1(hx)} ${f1(hy)})`} filter="url(#t2)">
            <path d="M-6 -2 L30 -78" stroke={L} strokeWidth={11} strokeLinecap="round" />
            <path d="M-6 -2 L30 -78" stroke="#c9a26a" strokeWidth={5} strokeLinecap="round" />
            <path d="M10 -8 C40 -20 80 -40 110 -50 L118 -24 C90 -14 50 6 18 14 Z" fill="#c99ab4" stroke={L} strokeWidth={4} strokeLinejoin="round" />
            <circle cx={8} cy={-6} r={15} fill="#f8d3b4" stroke={L} strokeWidth={4} />
          </g>
        );
      })()}
      <g transform="translate(760 1146)"><Lamp19 a={a} s={1.6} id="i3lpe" /></g>
    </g>
  );
};
const camEscreve: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.55, 1.68, lin), 490, 1060];

// ================================================================== PLANOS
export const PLANOS_ITEM3: Plano[] = [
  // p1 "Três: de Deus." — livro na noite dourada; a nuvem DEUS do HUD acende; o livro abre e sobe luz
  { de: P1, xfade: 0.22, flash: false, cam: camLivro1, cena: cenaLivro, hud: hudBase },
  // p2 "E esses mudaram a história." — close: páginas viram e param na gravura de Belém
  { de: P2, xfade: 0.2, flash: false, cam: camLivro2, cena: cenaLivro, hud: hudBase },
  // p3 "José, o marido de Maria," — José dorme; a câmera corre pra Maria com o menino
  { de: P3, xfade: XF, flash: false, cam: camCasaDorme, cena: (a) => cenaCasa(a, "dorme"), hud: hudBase },
  // p4 "sonhou: levanta," — nuvem dourada com o anjo; José pula acordado
  {
    de: P4, flash: false, cam: camCasaSonha, cena: (a) => cenaCasa(a, "sonha"),
    hud: (a) => <><Hud19 a={a} /><Carimbo texto="MT 2:13" de={fr(M.sonhou + 0.5)} x={720} y={440} /></>,
  },
  // p5 "pega o menino e foge pro Egito." — o menino passa pro colo do José; a porta abre; EGITO
  {
    de: P5, flash: false, cam: camCasaFoge, cena: (a) => cenaCasa(a, "foge"),
    hud: (a) => (
      <>
        <Hud19 a={a} />
        <Letreiro9 a={a} de={M.egito - 0.06} linhas={["EGITO"]} destaque="EGITO" x={450} y={560} tam={104} />
        {a >= M.egito + 0.05 && <g transform={`translate(${f1(690 + 14 * Math.sin(a * 8))} 566)`} opacity={c01((a - M.egito - 0.05) / 0.15)}>
          <path d="M0 0 H90 M60 -30 L96 0 L60 30" stroke={L} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M0 0 H90 M60 -30 L96 0 L60 30" stroke="#fffaf0" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>}
      </>
    ),
  },
  // p6 "Ele levantou na mesma noite." — fuga com o burrinho sob as estrelas
  { de: P6, xfade: XF, flash: false, cam: camFuga, cena: cenaFuga, hud: hudBase },
  // p7 "Dias depois, Herodes mandou matar" — a ordem (GOLPE)
  { de: P7, xfade: 0.22, flash: false, cam: camHerodes, cena: cenaHerodes, hud: hudBase },
  // p8 "os meninos de Belém." — luzes apagando; a família longe, a salvo
  { de: P8, xfade: 0.2, flash: false, cam: camBelem, cena: cenaBelem, hud: hudBase },
  // p9 "E no julgamento de Jesus," — pretório; corre pra Jesus amarrado
  { de: P9, xfade: XF, flash: false, cam: camJulgamento, cena: cenaJulgamento, hud: hudBase },
  // p10 "a mulher de Pilatos mandou um recado:" — o servo entrega o bilhete
  { de: P10, flash: false, cam: camRecado, cena: cenaRecado, hud: hudBase },
  // p11 "não te mete com esse justo." — close lendo; MT 27:19; olha pra Jesus
  {
    de: P11, flash: false, cam: camLeitura, cena: cenaLeitura,
    hud: (a) => <><Hud19 a={a} /><Carimbo texto="MT 27:19" de={fr(M.nao + 0.12)} x={540} y={490} /></>,
  },
  // p12 "Hoje eu sofri muito num sonho" — a mulher no sonho; acorda assustada
  { de: P12, xfade: XF, flash: false, cam: camMulher, cena: cenaMulher, hud: hudBase },
  // p13 "por causa dele." — escreve o bilhete
  { de: P13, flash: false, cam: camEscreve, cena: cenaEscreve, hud: hudBase },
  // p14 "Pilatos não ouviu." — corte seco (flash) + amassa (GOLPE) + joga fora; segura
  { de: P14, cam: camNaoOuviu, cena: cenaNaoOuviu, hud: hudBase, escuro: (a) => ir(a, AMASSA + 0.1, AMASSA + 0.8, 0, 0.16) },
];
void FIM;

// ================================================================== SOM
export const SFX_ITEM3: { t: number; sfx: string; forca?: number }[] = [
  { t: M.tres, sfx: "brilho", forca: 0.5 },
  { t: M.deus - 0.1, sfx: "coral", forca: 0.35 },
  { t: M.esses - 0.04, sfx: "papel", forca: 0.4 },
  { t: M.historia - 0.02, sfx: "papel", forca: 0.35 },
  { t: M.sonhou, sfx: "brilho", forca: 0.55 },
  { t: M.sonhou + 0.5, sfx: "carimbo", forca: 0.55 },
  { t: PULO, sfx: "whoosh", forca: 0.65 },
  { t: M.foge - 0.03, sfx: "porta_abre", forca: 0.45 },
  { t: P6 + 0.1, sfx: "vento", forca: 0.3 },
  { t: M.noite, sfx: "brilho", forca: 0.35 },
  { t: M.dias, sfx: "tum", forca: 0.4 },
  { t: ORDEM, sfx: "baque", forca: 1 },
  { t: P8 + 0.1, sfx: "tum", forca: 0.35 },
  { t: M.belem + 0.4, sfx: "brilho", forca: 0.35 },
  { t: P10 + 0.1, sfx: "whoosh", forca: 0.35 },
  { t: M.recado, sfx: "papel", forca: 0.5 },
  { t: M.nao + 0.12, sfx: "carimbo", forca: 0.55 },
  { t: M.sofri, sfx: "tum", forca: 0.3 },
  { t: ACORDA, sfx: "whoosh", forca: 0.55 },
  { t: P13 + 0.1, sfx: "papel", forca: 0.3 },
  { t: AMASSA, sfx: "papel", forca: 1 },
  { t: M.ouviu + 0.4, sfx: "tum", forca: 0.2 },
];
