// Ep. 21 — MÓDULO ITEM 3 (I3a–I3e) + OBJEÇÃO (O1–O2): "Três: o anjo que parecia sonho." Pedro solto pelo anjo (At 12) e "anjo não é amuleto".
// Faixa: T.I3a − 0,12 → T.I4a − 0,12 (≈ 75,25 → 113,77 s). ids SVG com prefixo "i3". Tudo ancorado na fala (w/T). NADA DE NOITE.
// Cor: céu de sonho creme-azul → palácio ocre (Herodes) → cela de pedra CLARA com sol pela grade, que vira ouro quando o anjo entra
//      → portão de ferro visto da rua (de dia) → rua de Jerusalém quente → porta azul / sala de dia → rua de hoje (ovelha) → papel → glória dourada.
//   p1  "Três: o anjo que parecia sonho."   Pedro dormindo numa nuvem; letreiro com nuvenzinhas; em "sonho" o balão de sonho mostra o anjo
//   p2  "Herodes já tinha matado Tiago."    Herodes (coroa, sorriso torto) no trono; risca TIAGO na lista com a pena (sem violência)
//   p3  "Pedro era o próximo,"              close: a pena encosta em PEDRO e circula de vermelho
//   p4  "acorrentado entre dois soldados."   cela clara: close no Pedro roncando; em "entre dois soldados" a câmera abre e mostra os dois guardas cochilando
//   p5  "Uma luz encheu a cela."            GOLPE: clarão dourado, a cela vira ouro, o anjo aparece e toca o lado de Pedro (At 12:7); ele acorda num pulo
//   p6  "As correntes caíram."              close nos pulsos: as algemas abrem e as correntes caem no chão (tlim)
//   p7  "O portão de ferro abriu sozinho."   visto da rua: o anjo vem pelo corredor, o portão abre sozinho, o anjo sai na frente e Pedro atrás sonâmbulo
//   p8  "Pedro achou que era sonho."        close: nuvens de sonho em volta; em "sonho" ele se belisca
//   p9  "Só caiu a ficha na rua:"           rua de Jerusalém: o anjo some; uma FICHA de orelhão cai "plim" na cabeça de Pedro
//   p10 "agora eu sei que o Senhor mandou o anjo dele."  braços pro alto; sol forte; AT 12:11; uma pena dourada desce na mão dele
//   p11 "Bateu na casa da igreja,"          porta azul; toc toc; Rode espia pelo postigo, reconhece e sai correndo SEM abrir
//   p12 "e disseram: é o anjo dele."        dentro, de dia: o pessoal orando; Rode chega pulando; balão "É O ANJO DELE!"; AT 12:15;
//                                           TOC TOC TOC na porta + quadrinho do Pedro impaciente lá fora
//   p14 "Então com quem tem anjo nada de ruim acontece?"  a ovelha "você" com ferradura, trevo e figa, cara de dúvida, "?"
//   p15 "Não."                              GOLPE: carimbo NÃO; os amuletos caem das mãos
//   p16 "No mesmo capítulo, Tiago morreu."  página ATOS 12: v.7 PEDRO marcado de ouro, v.2 TIAGO marcado com um lírio; AT 12:2
//   p17 "Anjo não é amuleto."               ferradura, trevo e figa no papel, cada um ganha um X vermelho à mão; AMULETO riscado
//   p18 "Quem manda é Deus."                o anjo curvado diante do trono de luz à DIREITA; a ordem (rolinho de luz) desce até ele
import { React, Easing, T, w, ir, pk, L, Etiqueta, ANJO2, PELE, VERM, FONTE } from "./comum";
import type { Plano, Cam } from "./comum";
import { tremor, arco, amassa, balanco } from "../../estilo/dinamica";
import { pisca } from "../04-como-vai-ser-o-ceu/kit";
import { Pessoa2, PEDRO2 } from "../../estilo/v2/pessoa2";
import type { Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Nuvem2 } from "../../estilo/v2/cenario2";
import { Letreiro9, CarimboRef } from "../../curtos/09-portas/elenco_portas";
import { Glow } from "../../curtos/06-anjo-na-casa/elenco_casa_anjo";
import { Soldado } from "../../curtos/06-anjo-na-casa/elenco_eliseu";
import { Trono, Sentado, DESCE_SENTADO, Deitado, Zzz19 } from "../19-deus-fala-por-sonho/elenco_item3";
import { SalaTrono, Estrelinha } from "../20-maldicao-de-familia/elenco_item3";
import { OvelhaFam, Corrente20, curva } from "../20-maldicao-de-familia/elenco20";
import { Trevo20, XVermelho20, Risco20, BalaoFala20 } from "../20-maldicao-de-familia/elenco_final";
import { Hud21 } from "./elenco21";
import {
  HERODES21, RODE2, MARIA_MARCOS2, IRMAO2, JOVEM2, SorrisoTorto, MaoP, Pena, ListaHerodes, LIS, Cela, CELA, Algema, FERRO21, PortaoFerro, PORT, CorredorDentro,
  RuaJerusalem, Ficha, PenaOuro, FachadaPortaAzul, POSTIGO, SalaOracao, NuvemSonho, Ferradura, Figa, PaginaAtos, TronoLuz, RuaHoje, hs21,
} from "./elenco_item3";

type Pre = Omit<Pessoa2Props, "id">;
type Pt = [number, number];
type CamF = (a: number, de: number, ate: number) => Cam;
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const f1 = (n: number) => n.toFixed(1);
const mixN = (x: number, y: number, t: number) => x + (y - x) * t;
const sai = Easing.out(Easing.cubic);
const volta = Easing.out(Easing.back(1.7));
const cai = Easing.in(Easing.quad);
const suave = Easing.inOut(Easing.cubic);
const lin = (x: number) => x;
const fr = (t: number) => Math.round(t * 30);
/** pulso 0→1→0 em volta de t */
const bump = (a: number, t: number, up = 0.06, dn = 0.3) => (a < t - up || a > t + dn ? 0 : a < t ? sai((a - (t - up)) / up) : 1 - sai((a - t) / dn));
/** respiração (escala vertical) */
const resp = (a: number, k = 0) => 1 + 0.008 * Math.sin(a * 2.4 + k);
/** passo de caminhada: sobe-desce */
const bob = (a: number, f = 1.8) => -7 * Math.abs(Math.sin(a * Math.PI * f));

// ------------------------------------------------------------------ marcas na fala
const M = {
  tres: w("I3a", "Três"), anjoA: w("I3a", "anjo"), parecia: w("I3a", "parecia"), sonhoA: w("I3a", "sonho"),
  herodes: w("I3b", "Herodes"), matado: w("I3b", "matado"), tiago: w("I3b", "Tiago"), pedroB: w("I3b", "Pedro"), proximo: w("I3b", "próximo"),
  acorrentado: w("I3b", "acorrentado"), entre: w("I3b", "entre"), dois: w("I3b", "dois"), soldados: w("I3b", "soldados"),
  uma: w("I3c", "Uma"), luz: w("I3c", "luz"), encheu: w("I3c", "encheu"), cela: w("I3c", "cela"), correntes: w("I3c", "correntes"), cairam: w("I3c", "caíram"),
  portao: w("I3c", "portão"), ferro: w("I3c", "ferro"), abriu: w("I3c", "abriu"), sozinho: w("I3c", "sozinho"),
  pedroD: w("I3d", "Pedro"), achou: w("I3d", "achou"), sonhoD: w("I3d", "sonho"), so: w("I3d", "Só"), caiu: w("I3d", "caiu"), ficha: w("I3d", "ficha"), rua: w("I3d", "rua"),
  agora: w("I3d", "agora"), sei: w("I3d", "sei"), senhor: w("I3d", "Senhor"), mandou: w("I3d", "mandou"), anjoD: w("I3d", "anjo"), deleD: w("I3d", "dele"),
  bateu: w("I3e", "Bateu"), casa: w("I3e", "casa"), igreja: w("I3e", "igreja"), disseram: w("I3e", "disseram"), eE: w("I3e", "é", 2), anjoE: w("I3e", "anjo"), deleE: w("I3e", "dele"),
  entao: w("O1", "Então"), anjoO: w("O1", "anjo"), nada: w("O1", "nada"), ruim: w("O1", "ruim"), acontece: w("O1", "acontece"), nao: w("O1", "Não"),
  mesmo: w("O1", "mesmo"), capitulo: w("O1", "capítulo"), tiagoO: w("O1", "Tiago"), morreu: w("O1", "morreu"),
  anjoO2: w("O2", "Anjo"), naoO2: w("O2", "não"), eO2: w("O2", "é"), amuleto: w("O2", "amuleto"), quem: w("O2", "Quem"), manda: w("O2", "manda"), deus: w("O2", "Deus"),
};
// inícios dos planos
const P1 = T.I3a - 0.12, P2 = M.herodes - 0.12, P3 = M.pedroB - 0.1, P4 = M.acorrentado - 0.1, P5 = T.I3c - 0.06, P6 = T.I3c + (M.correntes - T.I3c) - 0.23,
  P7 = M.portao - 0.28, P8 = T.I3d - 0.1, P9 = M.so - 0.1, P10 = M.agora - 0.1, P11 = T.I3e - 0.1, P12 = M.disseram - 0.19,
  P14 = T.O1 - 0.12, P15 = M.nao - 0.04, P16 = M.mesmo - 0.27, P17 = T.O2 - 0.1, P18 = M.quem - 0.1;
const FIM = T.I4a - 0.12;
/** golpes e batidas */
const RISCA = M.tiago + 0.02, LUZ_T = M.uma + 0.02, TOQUE = M.cela + 0.02, SOLTA = M.cairam + 0.04, ABRE = M.abriu - 0.04, BELISCA = M.sonhoD + 0.02,
  SOME = M.so + 0.02, HIT = M.ficha + 0.22, PULO = M.agora - 0.02, ABRE_PG = M.casa - 0.02, RECON = M.igreja - 0.04, CORRE = M.igreja + 0.34,
  TOC2 = M.deleE + 0.4, NAO = M.nao + 0.02;
const XF = 0.24;

const at = (x: number, y: number, s: number, el: React.ReactNode, rot = 0, sy = 1) =>
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${(s).toFixed(3)} ${(s * sy).toFixed(3)})`}>{el}</g>;
/** Pessoa2 de pé (pés em x,y); `extra` nas coordenadas da Pessoa2 */
const Ps = (x: number, y: number, s: number, id: string, p: Pre, extra?: React.ReactNode, rot = 0, sy = 1, atras?: React.ReactNode) =>
  at(x, y, s, <>{atras}<Pessoa2 {...p} id={id} />{extra}</>, rot, sy);
/** Pessoa2 sentada (pés em x,y), opcionalmente no trono do rei; `extra` nas coordenadas da Pessoa2 */
const Sent = (x: number, y: number, s: number, id: string, p: Pre, o: { trono?: boolean; extra?: React.ReactNode; sy?: number } = {}) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) scale(${s.toFixed(3)} ${(s * (o.sy ?? 1)).toFixed(3)})`}>
    {o.trono && <Trono parte="fundo" rei />}
    <Sentado id={id} p={p} />
    {o.trono && <Trono parte="frente" rei />}
    <g transform={`translate(0 ${f1(DESCE_SENTADO)})`}>{o.extra}</g>
  </g>
);
const hud = (a: number) => <Hud21 a={a} />;
/** texto de onomatopeia (branco com contorno) */
const Ono: React.FC<{ a: number; t: number; x: number; y: number; txt: string; tam?: number; rot?: number; cor?: string; ate?: number }> = ({ a, t, x, y, txt, tam = 66, rot = -8, cor = "#ffffff", ate }) => {
  const k = pk(a, t, 0.3) * (ate === undefined ? 1 : ir(a, ate - 0.15, ate, 1, 0));
  if (k <= 0.001) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${f1(k)})`}>
      <text x={0} y={0} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={cor} stroke={L} strokeWidth={10} paintOrder="stroke" strokeLinejoin="round" letterSpacing={2}>{txt}</text>
    </g>
  );
};
/** sinal (? ou !) em cima da cabeça */
const Sinal: React.FC<{ a: number; t: number; x: number; y: number; txt: "?" | "!"; s?: number; ate?: number }> = ({ a, t, x, y, txt, s = 1, ate }) => {
  const k = pk(a, t, 0.32) * (ate === undefined ? 1 : ir(a, ate - 0.12, ate, 1, 0));
  if (k <= 0.001) return null;
  return (
    <g transform={`translate(${x} ${f1(y + 4 * Math.sin(a * 5))}) rotate(${f1(6 * Math.sin(a * 3))}) scale(${f1(s * k)})`}>
      <text x={0} y={0} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={120} fill={txt === "!" ? "#f2c14e" : "#fffaf0"} stroke={L} strokeWidth={12} paintOrder="stroke" strokeLinejoin="round">{txt}</text>
    </g>
  );
};
/** estrelinhas que pipocam em volta de um ponto */
const Brilhos: React.FC<{ a: number; t: number; x: number; y: number; n?: number; r?: number; dur?: number; seed?: number }> = ({ a, t, x, y, n = 7, r = 150, dur = 0.8, seed = 1 }) => {
  const u = (a - t) / dur;
  if (u <= 0 || u >= 1) return null;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const g = ((i / n) * 360 + 40 * hs21(i, seed)) * (Math.PI / 180);
        const d = r * (0.4 + 0.6 * sai(u)) * (0.7 + 0.5 * hs21(i, seed + 1));
        return <g key={i} transform={`translate(${f1(x + Math.cos(g) * d)} ${f1(y + Math.sin(g) * d)}) rotate(${f1(u * 180 + i * 30)}) scale(${f1(Math.sin(Math.PI * u))})`}><Estrelinha r={14 + 10 * hs21(i, seed + 2)} /></g>;
      })}
    </g>
  );
};

// ================================================================== p1 — Pedro dormindo numa nuvem; letreiro "O ANJO QUE / PARECIA SONHO"
const SN = { hip: [600, 1092] as Pt, s: 1.45, bolha: [660, 890] as Pt, rB: 150 };
const cenaSonhoAbre = (a: number) => {
  const r = Math.sin(a * 2.4);
  const bK = pk(a, M.sonhoA - 0.06, 0.45);
  const anjoK = pk(a, M.sonhoA + 0.12, 0.4);
  const bolinhas: Pt[] = [[410, 985], [462, 950], [522, 922]];
  return (
    <g>
      <defs><linearGradient id="i3ceu1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe1f2" /><stop offset="0.6" stopColor="#e8f5f7" /><stop offset="1" stopColor="#fff3d6" /></linearGradient></defs>
      <rect x={-300} y={-300} width={1680} height={2520} fill="url(#i3ceu1)" />
      <Glow id="i3g1" cx={760} cy={520} rx={520} ry={420} cor="#fff1c4" op={0.7} miolo={0.2} />
      <g filter="url(#t2)">
        <Nuvem2 x={150 + 10 * Math.sin(a * 0.5)} y={820} s={0.9} />
        <Nuvem2 x={900 - 8 * Math.sin(a * 0.4)} y={1000} s={1.1} espelha />
        <Nuvem2 x={560} y={1235} s={3.3} />
      </g>
      {/* Pedro deitado na nuvem, roncando */}
      <g filter="url(#t2)">
        <Deitado x={SN.hip[0]} y={SN.hip[1] + 2 * r} s={SN.s} rot={-90}>
          <Pessoa2 id="i3pd1" {...PEDRO2} expr="olhos-fechados" incl={-6} maoE={[-30, -150]} maoD={[24, -138]} />
        </Deitado>
        <Nuvem2 x={640} y={1262} s={1.9} />
        <Nuvem2 x={330} y={1258} s={1.3} espelha />
      </g>
      <g transform="translate(372 1010) scale(1.2)"><Zzz19 a={a} cor="#fffaf0" /></g>
      {/* balão de sonho: bolinhas + nuvem grande com o anjo dentro */}
      {bolinhas.map((p, i) => {
        const k = pk(a, M.sonhoA - 0.3 + i * 0.08, 0.3);
        return k > 0.001 ? <circle key={i} cx={p[0]} cy={p[1]} r={f1((10 + 8 * i) * k)} fill="#fffaf0" stroke={L} strokeWidth={4} /> : null;
      })}
      {bK > 0.001 && (
        <g transform={`translate(${SN.bolha[0]} ${f1(SN.bolha[1] + 6 * Math.sin(a * 1.6))}) scale(${f1(bK)})`}>
          <path d="M-150 40 C-190 30 -184 -40 -140 -50 C-150 -110 -80 -150 -30 -120 C0 -170 90 -160 110 -110 C170 -120 196 -40 150 -10 C190 30 160 100 110 96 C90 140 10 150 -20 116 C-70 150 -150 120 -150 40 Z" fill="#fffaf0" stroke={L} strokeWidth={5} strokeLinejoin="round" />
          <Glow id="i3g1b" cx={0} cy={0} rx={150} ry={130} cor="#ffe7a0" op={0.9 * anjoK} miolo={0.35} />
          {anjoK > 0.001 && (
            <g filter="url(#t2)" opacity={c01(anjoK * 1.4)}>
              {Ps(0, 104, 0.56 * (0.8 + 0.2 * anjoK), "i3an1", { ...ANJO2, expr: "sorri", maoE: [-96, -200], maoD: [96, -200] }, undefined, 0, resp(a))}
            </g>
          )}
        </g>
      )}
    </g>
  );
};
const camSonho: CamF = (a, de, ate) => [ir(a, de, ate, 1.0, 1.07, lin), 560, 980];

// ================================================================== p2–p3 — Herodes risca TIAGO e marca PEDRO
const HR = { x: 590, chao: 1250, s: 1.3 };
/** ponta da pena (coordenadas da Pessoa2) ao longo do tempo */
const PENA_REPOUSO: Pt = [72, -116];
const tw = LIS.tam * 3.0;
const pontaPena = (a: number): Pt => {
  const iniR: Pt = [LIS.cx + tw * 0.62, LIS.yTiago - 2], fimR: Pt = [LIS.cx - tw * 0.5, LIS.yTiago + 3];
  if (a < RISCA) { const k = ir(a, M.matado - 0.1, RISCA - 0.02, 0, 1, suave); return [mixN(PENA_REPOUSO[0], iniR[0], k), mixN(PENA_REPOUSO[1], iniR[1], k) - 18 * Math.sin(Math.PI * k)]; }
  if (a < RISCA + 0.32) { const k = ir(a, RISCA, RISCA + 0.3, 0, 1, sai); return [mixN(iniR[0], fimR[0], k), mixN(iniR[1], fimR[1], k)]; }
  const CIRC = M.proximo - 0.04;
  const alvo: Pt = [LIS.cx + tw * 0.66, LIS.yPedro];
  if (a < M.pedroB - 0.1) { const k = ir(a, RISCA + 0.4, RISCA + 0.8, 0, 1, suave); return [mixN(fimR[0], PENA_REPOUSO[0], k), mixN(fimR[1], PENA_REPOUSO[1], k)]; }
  if (a < CIRC) { const k = ir(a, M.pedroB - 0.1, M.pedroB + 0.22, 0, 1, suave); const tap = bump(a, M.pedroB + 0.3, 0.06, 0.12) + bump(a, M.pedroB + 0.5, 0.06, 0.12); return [mixN(PENA_REPOUSO[0], alvo[0], k), mixN(PENA_REPOUSO[1], alvo[1], k) + 10 * tap]; }
  const k = ir(a, CIRC, CIRC + 0.5, 0, 1, lin);
  if (k < 1) { const g = 2 * Math.PI * k; return [LIS.cx + tw * 0.66 * Math.cos(g), LIS.yPedro + LIS.tam * 0.78 * Math.sin(g)]; }
  const k2 = ir(a, CIRC + 0.55, CIRC + 0.9, 0, 1, suave);
  return [mixN(alvo[0], PENA_REPOUSO[0] + 10, k2), mixN(alvo[1], PENA_REPOUSO[1] - 10, k2)];
};
const MAO_PENA: Pt = [44, -26];
const MAO_LISTA: Pt = [LIS.cx - LIS.w / 2 + 10, LIS.top];
const cenaHerodes = (a: number) => {
  const risca = ir(a, RISCA, RISCA + 0.3, 0, 1, sai);
  const circula = ir(a, M.proximo - 0.04, M.proximo + 0.46, 0, 1, lin);
  const tip = pontaPena(a);
  const maoD: Pt = [tip[0] + MAO_PENA[0], tip[1] + MAO_PENA[1]];
  const olhaLista = ir(a, M.matado - 0.3, M.matado, 0, 1, sai) * (1 - ir(a, RISCA + 0.5, RISCA + 0.8, 0, 1, sai)) + ir(a, M.pedroB - 0.15, M.pedroB + 0.1, 0, 1, sai) * (1 - ir(a, M.proximo + 0.55, M.proximo + 0.8, 0, 1, sai));
  const vira = mixN(0.12, -0.32, olhaLista);
  const incl = mixN(2 * Math.sin(a * 1.3), -7, olhaLista) + 3 * bump(a, RISCA + 0.32, 0.05, 0.4);
  const ri = bump(a, RISCA + 0.35, 0.08, 0.6) + bump(a, M.proximo + 0.55, 0.08, 0.6);
  const p: Pre = { ...HERODES21, expr: "firme", vira, incl, piscar: pisca(a, 3), maoE: MAO_LISTA, maoD };
  const barba = HERODES21.cabelo ?? "#2a1a14";
  return (
    <g>
      <SalaTrono a={a} id="i3st" chao={HR.chao} cx={HR.x} />
      <g filter="url(#t2)">
        {Sent(HR.x, HR.chao, HR.s, "i3hd", p, {
          trono: true, sy: resp(a, 1),
          extra: (
            <g>
              <SorrisoTorto incl={incl} vira={vira} barba={barba} k={0.7 + 0.5 * ri} />
              <ListaHerodes risca={risca} circula={circula} brilho={bump(a, M.proximo + 0.5, 0.1, 0.6)} />
              <g transform={`translate(${MAO_LISTA[0]} ${MAO_LISTA[1]})`}><MaoP pele={HERODES21.pele ?? PELE.media} /></g>
              <g transform={`translate(${f1(tip[0])} ${f1(tip[1])})`}><Pena /></g>
              <g transform={`translate(${f1(maoD[0])} ${f1(maoD[1])})`}><MaoP pele={HERODES21.pele ?? PELE.media} /></g>
            </g>
          ),
        })}
      </g>
    </g>
  );
};
const camHerodes: CamF = (a, de, ate) => [ir(a, de, ate, 1.22, 1.3, lin), 510, 1000];
const camLista: CamF = (a, de, ate) => [ir(a, de, ate, 1.72, 1.84, lin), 530, ir(a, de, ate, 1075, 1090, lin)];

// ================================================================== p4–p6 — a cela clara: Pedro entre dois soldados; a luz; as correntes caem
const PX = 500, PS = 1.25, CH = CELA.chao;
const SL: Pt = [212, CH], SR: Pt = [850, CH], SS = 1.45;
const ANC_E: Pt = [290, 1150], ANC_D: Pt = [772, 1150];
const AX = 655, AY = CH - 34, AS = 1.58;
/** posição na tela de um ponto da Pedro sentado (coords da Pessoa2) */
const telaP = (m: Pt): Pt => [PX + m[0] * PS, CH + (m[1] + DESCE_SENTADO) * PS];
const maosPedro = (a: number): { maoE: Pt; maoD: Pt } => {
  const sobe = ir(a, SOLTA + 0.05, SOLTA + 0.4, 0, 1, volta);
  const puxa = bump(a, M.acorrentado + 0.1, 0.08, 0.3);
  return {
    maoE: [mixN(-86 - 6 * puxa, -84, sobe), mixN(-152, -226, sobe)],
    maoD: [mixN(86 + 6 * puxa, 84, sobe), mixN(-152, -226, sobe)],
  };
};
const cenaCela = (a: number) => {
  const luz = ir(a, LUZ_T, LUZ_T + 0.7, 0, 1, sai);
  const flashO = bump(a, LUZ_T, 0.03, 0.7);
  const anjoK = a < M.luz - 0.06 ? 0 : Math.min(1.04, volta(c01((a - (M.luz - 0.06)) / 0.45)));
  const acorda = a >= TOQUE + 0.03;
  const [ssx, ssy] = amassa(a, [TOQUE + 0.25], 0.12, 0.3);
  const pulo = bump(a, TOQUE + 0.1, 0.08, 0.2) * 22;
  const { maoE, maoD } = maosPedro(a);
  const sono = !acorda;
  const exprP: Pre["expr"] = sono ? "olhos-fechados" : a < SOLTA + 0.35 ? "espanto" : "sorri";
  const inclP = sono ? 12 + 3 * Math.sin(a * 1.2) : a < SOLTA ? -4 : 3 * Math.sin(a * 2);
  const viraP = sono ? 0 : a < M.correntes - 0.1 ? 0.35 : mixN(0.35, 0, ir(a, M.correntes - 0.1, M.correntes + 0.2, 0, 1));
  // correntes: do soldado ao pulso; depois de SOLTA a ponta cai no chão
  const corrente = (anc: Pt, mao: Pt, lado: number) => {
    const w0 = telaP([mao[0] + 4 * lado, mao[1] + 6]);
    let fim: Pt = w0, ang = 0, ab = 0;
    if (a >= SOLTA) {
      const pSolta = telaP([86 * lado, -152 + 6]);
      const chao: Pt = [pSolta[0] - 60 * lado, CH - 8];
      const [x, y, g] = arco(a, SOLTA, SOLTA + 0.42, pSolta, chao, 40, cai);
      fim = [x, y - Math.abs(balanco(a, [SOLTA + 0.42], 10, 2.4, 5))];
      ang = a < SOLTA + 0.42 ? g * 2 : 80 * lado; ab = ir(a, SOLTA, SOLTA + 0.15, 0, 1, sai);
    }
    const no = a >= SOLTA ? ir(a, SOLTA, SOLTA + 0.42, 0, 1, cai) : 0;
    const meio: Pt = [(anc[0] + fim[0]) / 2, mixN(Math.max(anc[1], fim[1]) + 46 + 3 * Math.sin(a * 2 + lado), CH - 10, no)];
    return { pts: curva([anc, meio, fim], 8), fim, ang, ab };
  };
  const cE = corrente(ANC_E, maoE, -1), cD = corrente(ANC_D, maoD, 1);
  const tocou = ir(a, TOQUE - 0.4, TOQUE, 0, 1, suave) * (1 - ir(a, SOLTA + 0.2, SOLTA + 0.6, 0, 1, suave));
  const lado: Pt = [(PX + 64 * PS - AX) / AS, (CH + (-176 + DESCE_SENTADO) * PS - AY) / AS];
  const anjoMaoE: Pt = [mixN(-66, lado[0], tocou), mixN(-128, lado[1], tocou)];
  const chama = ir(a, SOLTA + 0.3, SOLTA + 0.6, 0, 1, sai);
  const anjoMaoD: Pt = [mixN(66, 96, chama), mixN(-128, -236 + 14 * Math.sin(a * 6) * chama, chama)];
  const balS = (k: number) => 2.2 * Math.sin(a * 1.1 + k);
  return (
    <g>
      <Cela a={a} luz={luz} id="i3cl" />
      {/* raios do anjo */}
      {anjoK > 0.01 && (
        <g transform={`translate(${AX} ${AY - 250 * AS}) rotate(${f1(a * 8)})`} opacity={f1(0.4 * luz)}>
          {Array.from({ length: 14 }, (_, i) => <path key={i} transform={`rotate(${i * 25.7})`} d="M-22 0 L22 0 L80 -900 L-80 -900 Z" fill="#fff3c0" />)}
        </g>
      )}
      {anjoK > 0.01 && <Glow id="i3gan" cx={AX} cy={AY - 230 * AS} rx={300 * anjoK} ry={360 * anjoK} cor="#fff1c4" op={0.9} miolo={0.35} />}
      <g filter="url(#t2)">
        {anjoK > 0.01 && (
          <g opacity={f1(c01(anjoK * 1.6))}>
            {Ps(AX, AY, AS * (0.85 + 0.15 * anjoK), "i3an4", { ...ANJO2, expr: a < TOQUE - 0.1 ? "calmo" : "sorri", vira: -0.35, incl: -6 * tocou, piscar: pisca(a, 6), maoE: anjoMaoE, maoD: anjoMaoD }, undefined, -3 * tocou, resp(a, 2))}
          </g>
        )}
        {/* soldados cochilando em pé (balançam) */}
        <g transform={`translate(${SL[0]} ${SL[1]}) rotate(${f1(balS(0))}) scale(${-SS} ${SS})`}><Soldado pisca lw={4 / SS * 1.3} /></g>
        <g transform={`translate(${SR[0]} ${SR[1]}) rotate(${f1(balS(2))}) scale(${SS} ${SS})`}><Soldado pisca lw={4 / SS * 1.3} /></g>
        <Corrente20 pts={cE.pts} elo={30} cor={FERRO21.cor} corS={FERRO21.corS} a={a} seed={2} />
        <Corrente20 pts={cD.pts} elo={30} cor={FERRO21.cor} corS={FERRO21.corS} a={a} seed={4} />
        {/* Pedro no banco */}
        <g transform={`translate(${PX} ${f1(CH - pulo)}) scale(${f1(ssx)} ${f1(ssy)}) translate(${-PX} ${-CH})`}>
          {Sent(PX, CH, PS, "i3pc", { ...PEDRO2, expr: exprP, incl: inclP, vira: viraP, piscar: !sono && exprP !== "sorri" && pisca(a, 4), maoE, maoD }, { sy: resp(a, 1) })}
        </g>
        {/* algemas (presas no pulso; depois de SOLTA, na ponta da corrente) */}
        {[cE, cD].map((c, i) => (
          <g key={i} transform={`translate(${f1(c.fim[0])} ${f1(c.fim[1])}) rotate(${f1(c.ang)})`}><Algema abre={c.ab} s={0.78} /></g>
        ))}
        {tocou > 0.6 && <g transform={`translate(${f1(AX + anjoMaoE[0] * AS)} ${f1(AY + anjoMaoE[1] * AS)}) scale(${AS})`}><MaoP pele={PELE.clara} /></g>}
      </g>
      {/* roncos */}
      {sono && <g transform={`translate(${PX + 40} ${CH - 330})`}><Zzz19 a={a} cor="#fffaf0" /></g>}
      <g transform={`translate(${SL[0] + 20} ${SL[1] - 430}) scale(0.7)`}><Zzz19 a={a + 0.7} cor="#fffaf0" op={0.85} /></g>
      {/* o toque: brilho no lado de Pedro */}
      <Brilhos a={a} t={TOQUE} x={PX + 64 * PS} y={CH - 120 * PS} n={6} r={110} dur={0.7} seed={3} />
      {/* o tlim das algemas abrindo */}
      <Brilhos a={a} t={SOLTA} x={telaP([-86, -146])[0]} y={telaP([-86, -146])[1]} n={5} r={80} dur={0.6} seed={5} />
      <Brilhos a={a} t={SOLTA + 0.03} x={telaP([86, -146])[0]} y={telaP([86, -146])[1]} n={5} r={80} dur={0.6} seed={7} />
      <Brilhos a={a} t={M.luz} x={AX} y={AY - 250 * AS} n={9} r={260} dur={0.9} seed={9} />
      {/* clarão dourado */}
      {flashO > 0.01 && <rect x={-400} y={-400} width={1880} height={2720} fill="#fff2b8" opacity={f1(0.88 * flashO)} />}
    </g>
  );
};
const camCelaPerto: CamF = (a, de) => {
  const k = ir(a, M.entre - 0.18, M.dois + 0.32, 0, 1, suave);
  const z0 = ir(a, de, M.entre - 0.18, 1.52, 1.6, lin);
  return [mixN(z0, 1.17, k) + ir(a, M.dois + 0.32, M.dois + 1.6, 0, 0.03, lin), mixN(PX, 530, k), mixN(1005, 1035, k)];
};
const camLuz: CamF = (a, de, ate) => {
  const [tx, ty] = tremor(a, [LUZ_T], 14, 0.45);
  return [ir(a, de, ate, 1.2, 1.28, lin) + 0.05 * bump(a, LUZ_T, 0.03, 0.5), 560 + tx, 1000 + ty];
};
const camPulsos: CamF = (a, de, ate) => [ir(a, de, ate, 1.58, 1.68, lin), 520, ir(a, de, ate, 1060, 1072, lin)];

// ================================================================== p7 — o portão de ferro abre sozinho (visto da rua, de dia)
const GX = 540, GY = 1236;
const caminho = (a: number, atraso: number, x0: number, x1: number, y0: number, yP: number, y1: number, s0: number, sP: number, s1: number) => {
  const t0 = P7 + atraso, tP = ABRE - 0.05 + atraso * 0.5, t1 = ABRE + 0.35 + atraso, t2 = FIM_P7 - 0.05;
  if (a < tP) { const k = ir(a, t0, tP, 0, 1, lin); return { x: mixN(x0, (x0 + x1) / 2, k), y: mixN(y0, yP, k), s: mixN(s0, sP, k), anda: a > t0 && a < tP }; }
  if (a < t1) return { x: (x0 + x1) / 2, y: yP, s: sP, anda: false };
  const k = ir(a, t1, t2, 0, 1, Easing.out(Easing.quad));
  return { x: mixN((x0 + x1) / 2, x1, k), y: mixN(yP, y1, k), s: mixN(sP, s1, k), anda: a < t2 - 0.1 };
};
const FIM_P7 = P8;
const cenaPortao = (a: number) => {
  const abre = a < ABRE ? 0 : Math.min(1.06, volta(c01((a - ABRE) / 0.5)));
  const luzG = ir(a, ABRE, ABRE + 0.5, 0, 1, sai);
  const an = caminho(a, 0, 585, 645, 1150, 1206, 1300, 0.74, 0.92, 1.3);
  const pe = caminho(a, 0.35, 470, 330, 1132, 1192, 1280, 0.62, 0.82, 1.12);
  const hw = PORT.w / 2;
  const abertura = `M${GX - hw} ${GY} V${GY - PORT.h + hw} A${hw} ${hw} 0 0 1 ${GX + hw} ${GY - PORT.h + hw} V${GY} Z`;
  const anjo = (id: string) => Ps(an.x, an.y + (an.anda ? bob(a) : 0), an.s, id, { ...ANJO2, expr: "sorri", vira: 0.1, piscar: pisca(a, 2), maoE: [-70, -140], maoD: [80, -150] }, undefined, an.anda ? 2 * Math.sin(a * Math.PI * 1.8) : 0, resp(a, 3));
  const sonambulo: Pre = { ...PEDRO2, expr: "olhos-fechados", incl: 10 + 4 * Math.sin(a * 1.4), vira: -0.1, maoE: [-40, -196], maoD: [40, -202] };
  const pedro = (id: string) => (
    <g>
      {Ps(pe.x, pe.y + (pe.anda ? bob(a + 0.3, 1.6) : 0), pe.s, id, sonambulo, undefined, pe.anda ? 2.5 * Math.sin(a * Math.PI * 1.6) : 0, resp(a, 4))}
      <g transform={`translate(${f1(pe.x + 40 * pe.s)} ${f1(pe.y - 420 * pe.s)})`}><NuvemSonho k={pk(a, P7 + 0.3, 0.4)} s={0.5 * pe.s} a={a} seed={2} /></g>
    </g>
  );
  const anjoFora = an.y >= GY + 4, pedroFora = pe.y >= GY + 4;
  return (
    <g>
      {/* céu (só aparece em cima) + chão da rua */}
      <rect x={-300} y={-300} width={1680} height={GY + 300} fill="#cfe9f3" />
      <rect x={-300} y={GY} width={1680} height={900} fill="#dcc49a" />
      <g fill="none" stroke={L} strokeWidth={3} opacity={0.2}>
        {Array.from({ length: 4 }, (_, r) => Array.from({ length: 8 }, (_, c) => <rect key={`${r}-${c}`} x={-200 + c * 190 + (r % 2) * 95} y={GY + 16 + r * 66} width={176} height={56} rx={16} />))}
      </g>
      {/* corredor de dentro + quem ainda está dentro (recortado no vão do arco) */}
      <clipPath id="i3vao"><path d={abertura} /></clipPath>
      <g clipPath="url(#i3vao)">
        <g transform={`translate(${GX} ${GY})`}><CorredorDentro luz={1} id="i3cd" /></g>
        <g filter="url(#t2)">
          <Glow id="i3gan7" cx={an.x} cy={an.y - 230 * an.s} rx={260} ry={320} cor="#fff1c4" op={0.8} miolo={0.35} />
          {!pedroFora && pedro("i3pp7a")}
          {!anjoFora && anjo("i3an7a")}
        </g>
      </g>
      <g filter="url(#t2)"><g transform={`translate(${GX} ${GY})`}><PortaoFerro abre={abre} parte="muro" id="i3pt" /></g></g>
      {/* luz vazando pelo portão aberto */}
      {luzG > 0.01 && <Glow id="i3gpt" cx={GX} cy={GY - 220} rx={420 * luzG + 80} ry={460} cor="#ffe7a0" op={0.55 * luzG} miolo={0.25} />}
      <g filter="url(#t2)">
        <g transform={`translate(${GX} ${GY})`}><PortaoFerro abre={abre} parte="folhas" id="i3pt" /></g>
        {pedroFora && pedro("i3pp7b")}
        {anjoFora && anjo("i3an7b")}
      </g>
      <Brilhos a={a} t={ABRE + 0.05} x={GX - hw + 10} y={GY - 300} n={5} r={90} dur={0.7} seed={11} />
      <Brilhos a={a} t={ABRE + 0.1} x={GX + hw - 10} y={GY - 300} n={5} r={90} dur={0.7} seed={13} />
    </g>
  );
};
const camPortao: CamF = (a, de, ate) => [ir(a, de, ate, 1.2, 1.28, lin), 520, ir(a, de, ate, 1000, 1020, lin)];

// ================================================================== p8 — "achou que era sonho": nuvens de sonho; ele se belisca
const B8 = { x: 520, y: 1440, s: 2.3 };
const NUVENS8: { p: Pt; s: number; t: number }[] = [
  { p: [190, 700], s: 0.95, t: 0 }, { p: [830, 640], s: 0.8, t: 0.08 }, { p: [150, 1060], s: 0.85, t: 0.16 },
  { p: [870, 1010], s: 0.9, t: 0.12 }, { p: [330, 520], s: 0.7, t: 0.22 }, { p: [720, 500], s: 0.75, t: 0.04 },
];
const cenaBelisca = (a: number) => {
  const vaiMao = ir(a, BELISCA - 0.28, BELISCA - 0.04, 0, 1, suave);
  const ai = a >= BELISCA;
  const [sx, sy] = amassa(a, [BELISCA + 0.02], 0.08, 0.3);
  const olha = ir(a, M.achou - 0.1, M.achou + 0.25, 0, 1, sai);
  const expr: Pre["expr"] = ai ? "espanto" : olha > 0.3 ? "calmo" : "sorri";
  const vira = ai ? -0.12 : olha * 0.35 * Math.sin((a - M.achou) * 3.2);
  const maoD: Pt = [mixN(66, 40, vaiMao), mixN(-128, -276, vaiMao)];
  const tremeMao = ai && a < BELISCA + 0.35 ? 3 * Math.sin(a * 70) : 0;
  return (
    <g>
      <RuaJerusalem a={a} id="i3r8" chao={1240} />
      <rect x={-400} y={-400} width={1880} height={2720} fill="#fff8ea" opacity={0.55} />
      <Glow id="i3g8" cx={B8.x} cy={820} rx={560} ry={620} cor="#fff6dc" op={0.8} miolo={0.3} />
      {NUVENS8.map((n, i) => (
        <g key={i} transform={`translate(${f1(n.p[0] + 10 * Math.sin(a * 1.2 + i))} ${n.p[1]})`}>
          <NuvemSonho k={pk(a, M.achou - 0.05 + n.t, 0.4) * (1 - 0.15 * bump(a, BELISCA + 0.05, 0.04, 0.4))} s={n.s * 1.4} a={a} seed={i} />
        </g>
      ))}
      <g filter="url(#t2)">
        <g transform={`translate(${B8.x} ${B8.y}) scale(${f1(sx)} ${f1(sy)}) translate(${-B8.x} ${-B8.y})`}>
          {Ps(B8.x, B8.y, B8.s, "i3pd8", {
            ...PEDRO2, expr, vira, incl: ai ? -8 : 5 * Math.sin(a * 1.1), piscar: expr === "calmo" && pisca(a, 5), maoD: [maoD[0] + tremeMao, maoD[1]], maoE: [-66, -128],
          }, ai ? (
            <g transform="translate(40 -276)" opacity={f1(1 - c01((a - BELISCA - 0.5) / 0.2))}>
              <path d="M18 -14 l14 -10 M22 2 l18 0 M18 16 l14 10" stroke={L} strokeWidth={5} strokeLinecap="round" />
            </g>
          ) : null, 0, resp(a))}
        </g>
      </g>
      <Ono a={a} t={BELISCA + 0.04} x={B8.x + 210} y={B8.y - 2.3 * 330} txt="AI!" tam={74} rot={10} ate={BELISCA + 0.65} />
    </g>
  );
};
const camBelisca: CamF = (a, de, ate) => [ir(a, de, ate, 1.0, 1.06, lin) + 0.03 * bump(a, BELISCA, 0.04, 0.35), 520, 820];

// ================================================================== p9–p10 — rua de Jerusalém: o anjo some, a ficha cai; "agora eu sei"
const R9 = { x: 470, y: 1300, s: 1.6, anjo: [700, 1290] as Pt, sA: 1.5 };
const FICHA0 = HIT - 0.42;
const CABECA_P: Pt = [R9.x + 6, R9.y - 372 * R9.s - 6];
const posFicha = (a: number): { x: number; y: number; r: number } | null => {
  if (a < FICHA0) return null;
  if (a < HIT) { const k = c01((a - FICHA0) / (HIT - FICHA0)); return { x: CABECA_P[0] + 4, y: mixN(-120, CABECA_P[1] - 26, cai(k)), r: k * 540 }; }
  if (a < HIT + 0.5) { const [x, y] = arco(a, HIT, HIT + 0.5, [CABECA_P[0] + 4, CABECA_P[1] - 26], [CABECA_P[0] + 190, R9.y - 4], 130, lin); return { x, y, r: 540 + (a - HIT) * 900 }; }
  const k = ir(a, HIT + 0.5, HIT + 1.1, 0, 1, sai);
  return { x: CABECA_P[0] + 190 + 70 * k, y: R9.y - 4 - Math.abs(balanco(a, [HIT + 0.5], 14, 3, 6)), r: 990 + 400 * k };
};
const PENA_ALVO: Pt = [R9.x + 112 * R9.s, R9.y - 300 * R9.s - 20];
const cenaRua = (a: number) => {
  // anjo some
  const vai = ir(a, SOME, SOME + 0.32, 0, 1, sai);
  const anjoVis = 1 - vai;
  // Pedro
  const caiuF = a >= HIT;
  const [hx, hy] = amassa(a, [HIT, PULO + 0.42], 0.16, 0.32);
  const agacha = bump(a, PULO, 0.16, 0.05);
  const salto = a > PULO && a < PULO + 0.42 ? Math.sin(Math.PI * (a - PULO) / 0.42) * 70 : 0;
  const bracos = ir(a, PULO - 0.05, PULO + 0.15, 0, 1, volta);
  const ex: Pre["expr"] = a >= PULO - 0.05 ? (a > M.senhor + 0.2 && a < M.mandou + 0.5 ? "clama" : "sorri") : caiuF ? "espanto" : a > SOME + 0.1 ? "calmo" : "sorri";
  const vira = a < SOME + 0.1 ? 0.2 : a < HIT ? 0.45 : a < PULO ? 0.05 : 0;
  const maoE: Pt = [mixN(-66, -112, bracos), mixN(-128, -300, bracos)], maoD: Pt = [mixN(66, 112, bracos), mixN(-128, -300, bracos)];
  const sol = ir(a, M.senhor - 0.1, M.senhor + 0.6, 0, 1, sai);
  const f = posFicha(a);
  // pena dourada
  const pena0 = M.anjoD - 0.25, penaF = pena0 + 1.25;
  const pk2 = ir(a, pena0, penaF, 0, 1, Easing.inOut(Easing.sin));
  const penaP: Pt = [mixN(560, PENA_ALVO[0], pk2) + 50 * Math.sin(pk2 * Math.PI * 2.2) * (1 - pk2), mixN(380, PENA_ALVO[1], pk2)];
  return (
    <g>
      <RuaJerusalem a={a} id="i3r9" chao={1180} sol={sol} />
      {anjoVis > 0.01 && <Glow id="i3ga9" cx={R9.anjo[0]} cy={R9.anjo[1] - 240 * R9.sA} rx={250} ry={300} cor="#fff1c4" op={0.8 * anjoVis} miolo={0.3} />}
      <g filter="url(#t2)">
        {anjoVis > 0.01 && (
          <g opacity={f1(anjoVis)}>
            {Ps(R9.anjo[0], R9.anjo[1], R9.sA * (1 + 0.12 * vai), "i3an9", { ...ANJO2, expr: "sorri", vira: -0.3, maoE: [-80, -170], maoD: [66, -128] }, undefined, 0, resp(a, 2))}
          </g>
        )}
        <g transform={`translate(${R9.x} ${f1(R9.y - salto)}) scale(${f1(hx)} ${f1(hy * (1 - 0.12 * agacha))}) translate(${-R9.x} ${-R9.y})`}>
          {Ps(R9.x, R9.y, R9.s, "i3pd9", { ...PEDRO2, expr: ex, vira, incl: caiuF && a < PULO ? -6 : 3 * Math.sin(a * 1.5), piscar: ex === "calmo" && pisca(a, 2), maoE, maoD }, undefined, 0, resp(a))}
        </g>
        {f && <g transform={`translate(${f1(f.x)} ${f1(f.y)})`}><Ficha r={46} rot={f.r} brilho={bump(a, HIT, 0.04, 0.5)} /></g>}
        {a >= pena0 && <g transform={`translate(${f1(penaP[0])} ${f1(penaP[1] - salto * 0)}) rotate(${f1(30 * Math.sin(a * 3) * (1 - pk2) + 20 * pk2)})`}><PenaOuro /></g>}
      </g>
      <Brilhos a={a} t={SOME} x={R9.anjo[0]} y={R9.anjo[1] - 260 * R9.sA} n={10} r={230} dur={0.8} seed={21} />
      {a >= penaF && <Brilhos a={a} t={penaF} x={PENA_ALVO[0]} y={PENA_ALVO[1]} n={6} r={90} dur={0.6} seed={23} />}
      {/* "?" quando o anjo some · "!" + PLIM quando a ficha cai */}
      <Sinal a={a} t={SOME + 0.3} x={R9.x + 30} y={R9.y - 372 * R9.s - 70} txt="?" s={0.8} ate={HIT} />
      <Sinal a={a} t={HIT + 0.02} x={R9.x - 120} y={R9.y - 372 * R9.s - 40} txt="!" s={1.0} ate={PULO - 0.1} />
      <Ono a={a} t={HIT} x={R9.x + 210} y={R9.y - 372 * R9.s - 60} txt="PLIM!" tam={76} rot={9} ate={PULO - 0.1} />
    </g>
  );
};
const camFicha: CamF = (a, de, ate) => [ir(a, de, ate, 1.1, 1.17, lin) + 0.03 * bump(a, HIT, 0.03, 0.3), 520, 960];
const camAgora: CamF = (a, de, ate) => [ir(a, de, ate, 1.08, 1.15, lin), 520, 1000];

// ================================================================== p11 — porta azul: toc toc; Rode espia e sai correndo SEM abrir
const D11 = { x: 650, y: 1272 };
const P11P = { x: 318, y: 1292, s: 1.42 };
const K1 = M.bateu + 0.02, K2 = M.bateu + 0.24;
const cenaPortaAzul = (a: number) => {
  const toc = bump(a, K1, 0.06, 0.12) + bump(a, K2, 0.06, 0.12);
  const postigo = ir(a, ABRE_PG, ABRE_PG + 0.2, 0, 1, sai);
  const sumiu = ir(a, CORRE, CORRE + 0.14, 0, 1, Easing.in(Easing.quad));
  const exR: Pre["expr"] = a < RECON ? "calmo" : "espanto";
  const [px, py] = POSTIGO;
  const rosto = (
    <g transform={`translate(${f1(px + 150 * sumiu)} ${py + 298 * 1.0 + 6})`}>
      <Pessoa2 id="i3rd11" {...RODE2} expr={exR} vira={a < RECON ? -0.3 : 0} incl={a < RECON ? -6 : 0} piscar={exR === "calmo" && pisca(a, 3)} />
    </g>
  );
  const espera = a > CORRE + 0.15;
  const exP: Pre["expr"] = espera ? "espanto" : a > ABRE_PG + 0.1 ? "sorri" : "calmo";
  const maoBate: Pt = [mixN(118, 132, toc), -206 - 6 * toc];
  const maoD: Pt = espera ? [mixN(118, 66, ir(a, CORRE + 0.15, CORRE + 0.4, 0, 1, suave)), mixN(-206, -128, ir(a, CORRE + 0.15, CORRE + 0.4, 0, 1, suave))] : maoBate;
  return (
    <g>
      <g filter="url(#t2)">
        <g transform={`translate(${D11.x} ${D11.y})`}><FachadaPortaAzul postigo={postigo} treme={2 * toc} rosto={rosto} id="i3fa" /></g>
        {/* vasinho de flor */}
        <g transform={`translate(${D11.x + 250} ${D11.y})`}>
          <path d="M-46 0 L-56 -80 L56 -80 L46 0 Z" fill="#c8573f" stroke={L} strokeWidth={5} strokeLinejoin="round" />
          {[-30, 0, 30].map((x, i) => <circle key={i} cx={x} cy={-104 - (i % 2) * 18} r={20} fill={["#f2c14e", "#f08a7a", "#fffaf0"][i]} stroke={L} strokeWidth={4} />)}
        </g>
        {Ps(P11P.x, P11P.y, P11P.s, "i3pd11", { ...PEDRO2, expr: exP, vira: 0.5, incl: espera ? -6 : 2 * Math.sin(a * 1.6), piscar: exP === "calmo" && pisca(a, 1), maoD, maoE: [-60, -128] }, undefined, 0, resp(a))}
      </g>
      {/* risquinhos da corrida da Rode */}
      {a > CORRE && a < CORRE + 0.45 && (
        <g transform={`translate(${D11.x + px + 70} ${D11.y + py})`} stroke={L} strokeWidth={6} strokeLinecap="round" opacity={f1(1 - (a - CORRE) / 0.45)}>
          {[-26, 0, 26].map((dy, i) => <path key={i} d={`M${f1(10 + 30 * (a - CORRE))} ${dy} l60 0`} />)}
        </g>
      )}
      <Sinal a={a} t={RECON + 0.02} x={D11.x + 70} y={D11.y + py - 80} txt="!" s={0.7} ate={CORRE} />
      <Sinal a={a} t={CORRE + 0.12} x={P11P.x + 10} y={P11P.y - 372 * P11P.s - 60} txt="?" s={0.75} />
      <Ono a={a} t={K1} x={D11.x - 245} y={D11.y - 560} txt="TOC TOC" tam={70} rot={-8} ate={ABRE_PG + 0.02} />
    </g>
  );
};
const camPortaAzul: CamF = (a, de, ate) => {
  const k = ir(a, ABRE_PG - 0.05, ABRE_PG + 0.35, 0, 1, suave) * (1 - ir(a, CORRE + 0.05, CORRE + 0.3, 0, 1, suave));
  return [mixN(ir(a, de, ate, 1.12, 1.18, lin), 1.55, k), mixN(510, D11.x - 60, k), mixN(1000, D11.y + POSTIGO[1] + 40, k)];
};

// ================================================================== p12 — dentro, de dia: "é o anjo dele"; TOC TOC TOC; Pedro impaciente
const G12 = [
  { x: 505, s: 1.05, p: JOVEM2, id: "i3g1" },
  { x: 650, s: 1.08, p: MARIA_MARCOS2, id: "i3g2" },
  { x: 795, s: 1.05, p: IRMAO2, id: "i3g3" },
];
const RODE_X0 = 130, RODE_X1 = 318, RODE_Y = 1262, RODE_S = 1.05;
const cenaSala = (a: number) => {
  const chega = ir(a, P12 + 0.02, P12 + 0.42, 0, 1, lin);
  const rx = mixN(RODE_X0, RODE_X1, Easing.out(Easing.quad)(chega));
  const hop = (a < P12 + 0.42 ? Math.sin(Math.PI * chega) * 90 : 0) + bump(a, P12 + 0.62, 0.12, 0.14) * 40 + bump(a, P12 + 0.95, 0.12, 0.14) * 34;
  const fala = a >= M.eE - 0.04 && a < M.deleE + 0.5;
  const ouviu = a > M.deleE + 0.15;
  const olhaPorta = ir(a, TOC2, TOC2 + 0.18, 0, 1, sai);
  const treme = a > TOC2 && a < TOC2 + 0.55 ? 6 * Math.sin((a - TOC2) * 60) : 0;
  const rodeExpr: Pre["expr"] = olhaPorta > 0.5 ? "espanto" : ouviu ? "triste" : "fala";
  const bate = ouviu && a < TOC2 ? bump(a, M.deleE + 0.3, 0.1, 0.2) : 0;
  const balaoK = pk(a, M.eE - 0.02, 0.32);
  return (
    <g>
      <SalaOracao a={a} id="i3so" treme={treme} />
      <g filter="url(#t2)">
        {G12.map((g, i) => {
          const acordou = a > P12 + 0.3 + i * 0.06;
          const viraG = olhaPorta > 0 ? mixN(-0.3, -0.7, olhaPorta) : acordou ? -0.35 : 0;
          const ex: Pre["expr"] = olhaPorta > 0.5 ? "espanto" : i === 1 && fala ? "fala" : acordou ? "calmo" : "olhos-fechados";
          const ora: Pt[] = [[-12, -196], [12, -196]];
          const maoE: Pt = i === 1 && fala ? [-96, -190] : ora[0];
          const maoD: Pt = i === 1 && fala ? [96, -190] : ora[1];
          return <g key={i}>{Sent(g.x, 1250, g.s, g.id, { ...g.p, expr: ex, vira: viraG, incl: i === 1 && fala ? 6 * Math.sin(a * 4) : 0, boca: i === 1 && fala ? Math.abs(Math.sin(a * 13)) : undefined, piscar: ex === "calmo" && pisca(a, i + 2), maoE, maoD }, { sy: resp(a, i) })}</g>;
        })}
        {/* Rode: chega pulando, braços pro alto; depois aponta a porta */}
        {Ps(rx, RODE_Y - hop - 20 * bate, RODE_S, "i3rd12", {
          ...RODE2, expr: rodeExpr, boca: rodeExpr === "fala" ? Math.abs(Math.sin(a * 12)) : undefined, vira: olhaPorta > 0.5 ? -0.6 : 0.3,
          maoE: ouviu ? [-108, -214] : [-100, -292], maoD: ouviu ? [70, -140] : [100, -292], dedoD: false,
        }, undefined, ouviu && a < TOC2 ? -4 : 3 * Math.sin(a * 6), resp(a))}
      </g>
      {balaoK > 0.001 && (
        <g transform={`translate(600 765)`}>
          <BalaoFala20 w={470} h={200} cauda={[40, 140]} linhas={["É O ANJO", "DELE!"]} tam={76} k={balaoK} destaque="DELE!" />
        </g>
      )}
    </g>
  );
};
/** quadrinho redondo: Pedro lá fora, impaciente, batendo de novo */
const InsetPedro: React.FC<{ a: number }> = ({ a }) => {
  const k = pk(a, TOC2 - 0.04, 0.3);
  if (k <= 0.001) return null;
  const toc = bump(a, TOC2 + 0.05, 0.05, 0.1) + bump(a, TOC2 + 0.22, 0.05, 0.1) + bump(a, TOC2 + 0.39, 0.05, 0.1);
  return (
    <g transform={`translate(218 572) scale(${f1(k)})`}>
      <clipPath id="i3ins"><circle r={118} /></clipPath>
      <circle r={124} fill="#fffaf0" stroke={L} strokeWidth={7} />
      <g clipPath="url(#i3ins)">
        <rect x={-130} y={-130} width={260} height={260} fill="#efd6a6" />
        <rect x={60} y={-130} width={80} height={260} fill="#4f86b8" stroke={L} strokeWidth={5} />
        <g transform="translate(-20 300) scale(0.9)" filter="url(#t2)">
          <Pessoa2 id="i3pd12" {...PEDRO2} expr="firme" vira={0.45} incl={-4} maoD={[mixN(96, 112, toc), -232]} maoE={[-70, -150]} />
        </g>
        {/* veiazinha de bravo */}
        <path d="M-58 -50 l12 8 l-2 -14 l12 8" stroke={VERM} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <circle r={124} fill="none" stroke={L} strokeWidth={7} />
    </g>
  );
};
const camSala: CamF = (a, de, ate) => {
  const pan = ir(a, TOC2 - 0.1, TOC2 + 0.4, 0, 1, suave);
  return [ir(a, de, ate, 1.26, 1.32, lin), mixN(545, 470, pan), 1040];
};

// ================================================================== p14–p15 — a ovelha "você" com amuletos; "Não."
const O14 = { x: 500, y: 1300, s: 2.45 };
const FER = M.entao + 0.02, TRE = M.nada - 0.02, INT = M.acontece + 0.04;
const cenaOvelha = (a: number) => {
  const kF = pk(a, FER, 0.35), kT = pk(a, TRE, 0.35);
  const caiu = a >= NAO;
  const susto = ir(a, NAO, NAO + 0.12, 0, 1, sai);
  const maoE: Pt = caiu ? [mixN(-98, -84, susto), mixN(-150, -70, susto)] : [-98, mixN(-74, -150, kF)];
  const maoD: Pt = caiu ? [mixN(98, 84, susto), mixN(-160, -70, susto)] : [mixN(70, 98, kT), mixN(-74, -160, kT)];
  const expr = caiu ? "medo" : a > M.ruim - 0.1 ? "surpresa" : a > M.anjoO - 0.1 ? "doce" : "feliz";
  const incl = caiu ? -4 : a > INT - 0.1 ? 10 + 2 * Math.sin(a * 2) : 3 * Math.sin(a * 1.4);
  const objE = !caiu && kF > 0.001 ? <g transform={`translate(-2 -46) rotate(${f1(-12 + 6 * Math.sin(a * 2))}) scale(${f1(0.62 * kF)})`}><Ferradura /></g> : undefined;
  const objD = !caiu && kT > 0.001 ? <g transform={`translate(6 -70) rotate(${f1(8 + 5 * Math.sin(a * 2.3))}) scale(${f1(0.42 * kT)})`}><Trevo20 /></g> : undefined;
  // amuletos caindo depois do "Não."
  const queda = (x0: number, y0: number, dx: number, giro: number, el: React.ReactNode) => {
    if (!caiu) return null;
    const u = a - NAO;
    if (u > 0.9) return null;
    return <g transform={`translate(${f1(x0 + dx * u)} ${f1(y0 - 120 * u + 1400 * u * u)}) rotate(${f1(giro * u)})`}>{el}</g>;
  };
  const sE: Pt = [O14.x - 98 * O14.s, O14.y - 196 * O14.s], sD: Pt = [O14.x + 98 * O14.s, O14.y - 230 * O14.s];
  return (
    <g>
      <RuaHoje a={a} id="i3rh" chao={1220} />
      <g filter="url(#t2)">
        <g transform={`translate(${O14.x} ${O14.y}) scale(${O14.s})`}>
          <OvelhaFam id="i3ov" papel="voce" expr={expr} incl={incl} vira={caiu ? 0 : 0.12} olhar={a > M.ruim - 0.1 && !caiu ? [3, -3] : a > M.anjoO - 0.1 && !caiu ? [2, -3] : [0, 0]}
            piscar={!caiu && expr !== "doce" && pisca(a, 2)} reacao={caiu && a < NAO + 0.6} orelha={caiu ? 0.5 : 0}
            maoE={maoE} maoD={maoD} objE={objE} objD={objD}
            objPeito={<g transform="translate(-26 -86) scale(0.3)"><path d="M0 -120 L0 -78" stroke={L} strokeWidth={5} /><Figa /></g>} />
        </g>
        {queda(sE[0], sE[1], -260, -400, <g transform="scale(1.5)"><Ferradura /></g>)}
        {queda(sD[0], sD[1], 240, 380, <g transform="scale(1.03)"><Trevo20 /></g>)}
      </g>
      <Sinal a={a} t={INT} x={O14.x + 150} y={O14.y - 300 * O14.s - 10} txt="?" s={1.25} ate={NAO} />
    </g>
  );
};
const camOvelha: CamF = (a, de, ate) => [ir(a, de, ate, 1.03, 1.1, lin), 520, 960];
const camNao: CamF = (a, de, ate) => {
  const [tx, ty] = tremor(a, [NAO], 18, 0.45);
  return [ir(a, de, ate, 1.28, 1.34, lin) + 0.05 * bump(a, NAO, 0.03, 0.4), 510 + tx, 900 + ty];
};

// ================================================================== p16 — página ATOS 12: v.7 PEDRO (ouro) e v.2 TIAGO (lírio); AT 12:2
const PG = { x: 470, y: 890 };
const FundoMesa: React.FC<{ a: number; id: string }> = ({ a, id }) => (
  <g>
    <rect x={-300} y={-300} width={1680} height={2520} fill="#ead9b8" />
    <g stroke={L} strokeWidth={3} opacity={0.1}>{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M-300 ${f1(-100 + i * 160 + 20 * Math.sin(i))} C200 ${f1(-60 + i * 160)} 700 ${f1(-140 + i * 160)} 1380 ${f1(-100 + i * 160)}`} fill="none" />)}</g>
    <Glow id={`${id}gm`} cx={480} cy={860} rx={620} ry={700} cor="#fff6dc" op={0.75 + 0.05 * Math.sin(a * 1.5)} miolo={0.3} />
  </g>
);
const cenaPagina = (a: number) => {
  const entra = ir(a, P16, P16 + 0.4, 0, 1, sai);
  const marcaP = ir(a, M.capitulo - 0.02, M.capitulo + 0.32, 0, 1, sai);
  const marcaT = ir(a, M.tiagoO - 0.06, M.tiagoO + 0.26, 0, 1, sai);
  const lirio = a < M.tiagoO + 0.22 ? 0 : Math.min(1.05, volta(c01((a - M.tiagoO - 0.22) / 0.45)));
  return (
    <g>
      <FundoMesa a={a} id="i3m16" />
      <g filter="url(#t2)">
        <g transform={`translate(${PG.x} ${f1(PG.y + 80 * (1 - entra))}) rotate(${f1(-2 - 5 * (1 - entra))})`} opacity={f1(c01(entra * 2))}>
          <PaginaAtos marcaP={marcaP} marcaT={marcaT} lirio={lirio} />
        </g>
      </g>
    </g>
  );
};
const camPagina: CamF = (a, de, ate) => {
  const k = ir(a, M.tiagoO - 0.3, M.tiagoO + 0.4, 0, 1, suave);
  return [ir(a, de, ate, 1.04, 1.12, lin), mixN(480, 470, k), mixN(900, 830, k)];
};

// ================================================================== p17 — "Anjo não é amuleto": X vermelho em cada amuleto
const AM = [
  { p: [290, 850] as Pt, t: M.anjoO2 - 0.04, x: M.amuleto - 0.08, el: <g transform="scale(1.45)"><Ferradura /></g>, r: 112 },
  { p: [690, 850] as Pt, t: M.naoO2 - 0.06, x: M.amuleto + 0.16, el: <g transform="translate(-10 -20) scale(0.92)"><Trevo20 /></g>, r: 118 },
  { p: [490, 1135] as Pt, t: M.eO2 - 0.06, x: M.amuleto + 0.4, el: <g transform="scale(1.35)"><Figa /></g>, r: 108 },
];
const RISCA_AM = M.amuleto + 0.66;
const cenaAmuletos = (a: number) => (
  <g>
    <FundoMesa a={a} id="i3m17" />
    <g filter="url(#t2)">
      <path d="M150 560 L830 548 L846 1300 L134 1312 Z" fill="#fbf4e2" stroke={L} strokeWidth={6} strokeLinejoin="round" />
      {AM.map((m, i) => {
        const k = pk(a, m.t, 0.35);
        if (k <= 0.001) return null;
        return <g key={i} transform={`translate(${m.p[0]} ${f1(m.p[1] + 4 * Math.sin(a * 2 + i))}) rotate(${f1(4 * Math.sin(a * 1.3 + i * 2))}) scale(${f1(k)})`}>{m.el}</g>;
      })}
    </g>
    {AM.map((m, i) => (
      <g key={i} transform={`translate(${m.p[0]} ${m.p[1]}) rotate(${[-4, 3, -2][i]})`}><XVermelho20 k={ir(a, m.x, m.x + 0.24, 0, 1, sai)} r={m.r} sw={22} /></g>
    ))}
    {/* palavra AMULETO, riscada no fim */}
    {a >= M.amuleto - 0.04 && (
      <g transform={`translate(490 ${f1(690 - 10 * (1 - pk(a, M.amuleto - 0.04, 0.3)))}) rotate(-3)`} opacity={f1(c01((a - M.amuleto + 0.04) / 0.15))}>
        <text x={0} y={0} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={92} fill={L} letterSpacing={3}>AMULETO</text>
        <Risco20 x0={-230} y0={-26} x1={230} y1={-40} k={ir(a, RISCA_AM, RISCA_AM + 0.22, 0, 1, sai)} sw={16} />
      </g>
    )}
  </g>
);
const camAmuletos: CamF = (a, de, ate) => [ir(a, de, ate, 1.03, 1.09, lin), 490, 930];

// ================================================================== p18 — "Quem manda é Deus": o anjo curvado diante do trono de luz à DIREITA
const TR18 = { x: 735, y: 1170, s: 0.86 };
const A18 = { x: 330, y: 1262, s: 1.62 };
const ORDEM0 = M.manda - 0.08, ORDEM1 = M.manda + 0.55;
const cenaTrono = (a: number) => {
  const pulso = bump(a, M.deus + 0.02, 0.1, 0.8);
  const curva2 = ir(a, P18, P18 + 0.5, 0.4, 1, sai) + 0.6 * ir(a, M.deus - 0.05, M.deus + 0.3, 0, 1, sai);
  const voa = ir(a, ORDEM0, ORDEM1, 0, 1, suave);
  const pegou = a >= ORDEM1;
  const maos: Pt = [-6, -196];
  const alvo: Pt = [A18.x + 30 * A18.s, A18.y - 210 * A18.s];
  const [ox, oy] = arco(a, ORDEM0, ORDEM1, [TR18.x - 40, TR18.y - 360 * TR18.s], alvo, 120, suave);
  return (
    <g>
      <defs><linearGradient id="i3ceu18" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6d68a" /><stop offset="0.55" stopColor="#fbe9b8" /><stop offset="1" stopColor="#fff6dc" /></linearGradient></defs>
      <rect x={-300} y={-300} width={1680} height={2520} fill="url(#i3ceu18)" />
      <g transform={`translate(${TR18.x} ${TR18.y}) scale(${TR18.s})`}><TronoLuz a={a} pulso={pulso} id="i3tl" /></g>
      <g filter="url(#t2)">
        <Nuvem2 x={170} y={1290} s={2.4} />
        <Nuvem2 x={760} y={1300} s={2.6} espelha />
        <Nuvem2 x={470} y={1330} s={2.0} />
      </g>
      {/* rastro de luz da ordem */}
      {voa > 0.01 && voa < 1 && <Glow id="i3gor" cx={ox} cy={oy} rx={110} ry={110} cor="#fff1c4" op={0.9} miolo={0.4} />}
      <g filter="url(#t2)">
        {Ps(A18.x, A18.y, A18.s, "i3an18", {
          ...ANJO2, expr: a > M.deus - 0.05 ? "olhos-fechados" : "calmo", vira: 0.55, incl: 8 + 10 * curva2, piscar: a < M.deus - 0.05 && pisca(a, 4), maoE: maos, maoD: [26, -200],
        }, undefined, 4 + 7 * curva2, resp(a, 2))}
        {voa > 0.01 && (
          <g transform={`translate(${f1(pegou ? alvo[0] : ox)} ${f1(pegou ? alvo[1] : oy)}) rotate(${f1(pegou ? 20 : a * 200)}) scale(0.9)`}>
            <rect x={-40} y={-14} width={80} height={28} rx={14} fill="#fff6d8" stroke="#c99538" strokeWidth={5} />
            <circle cx={-40} cy={0} r={10} fill="#f2c14e" stroke={L} strokeWidth={3} /><circle cx={40} cy={0} r={10} fill="#f2c14e" stroke={L} strokeWidth={3} />
          </g>
        )}
      </g>
      <Brilhos a={a} t={ORDEM1} x={alvo[0]} y={alvo[1]} n={7} r={120} dur={0.7} seed={31} />
    </g>
  );
};
const camTrono: CamF = (a, de, ate) => [ir(a, de, ate, 1.02, 1.08, lin) + 0.02 * bump(a, M.deus, 0.1, 0.6), 530, 960];

// ================================================================== PLANOS
export const PLANOS_ITEM3: Plano[] = [
  // p1 "Três: o anjo que parecia sonho." — Pedro dorme na nuvem; letreiro + nuvenzinhas; o sonho mostra o anjo
  {
    de: P1, xfade: 0.25, flash: false, cam: camSonho, cena: cenaSonhoAbre,
    hud: (a) => (
      <>
        <Hud21 a={a} />
        {[[150, 470, 0.75, 0], [845, 470, 0.62, 0.1], [125, 650, 0.55, 0.18], [860, 650, 0.6, 0.06]].map(([x, y, s, t], i) => (
          <g key={i} transform={`translate(${x} ${y})`}><NuvemSonho k={pk(a, M.sonhoA - 0.1 + t, 0.4)} s={s} a={a} seed={i + 4} /></g>
        ))}
        <Letreiro9 a={a} de={M.tres + 0.12} linhas={["O ANJO QUE", "PARECIA SONHO"]} destaque="SONHO" x={500} y={562} tam={86} />
      </>
    ),
  },
  // p2 "Herodes já tinha matado Tiago." — Herodes no trono; risca TIAGO
  {
    de: P2, xfade: XF, flash: false, cam: camHerodes, cena: cenaHerodes,
    hud: (a) => <><Hud21 a={a} /><Etiqueta x={300} y={560} texto="HERODES" de={fr(M.herodes + 0.02)} tam={66} rot={-4} /></>,
  },
  // p3 "Pedro era o próximo," — close na lista: PEDRO circulado
  { de: P3, flash: false, cam: camLista, cena: cenaHerodes, hud },
  // p4 "acorrentado entre dois soldados." — close no Pedro roncando; abre e mostra os dois guardas
  { de: P4, xfade: XF, flash: false, cam: camCelaPerto, cena: cenaCela, hud },
  // p5 "Uma luz encheu a cela." — GOLPE: clarão dourado; o anjo toca o lado de Pedro
  { de: P5, cam: camLuz, cena: cenaCela, hud },
  // p6 "As correntes caíram." — close nos pulsos: as algemas abrem e caem
  { de: P6, flash: false, cam: camPulsos, cena: cenaCela, hud },
  // p7 "O portão de ferro abriu sozinho." — visto da rua: o portão abre; o anjo na frente, Pedro atrás sonâmbulo
  { de: P7, xfade: 0.22, flash: false, cam: camPortao, cena: cenaPortao, hud },
  // p8 "Pedro achou que era sonho." — nuvens de sonho; ele se belisca
  { de: P8, xfade: 0.22, flash: false, cam: camBelisca, cena: cenaBelisca, hud },
  // p9 "Só caiu a ficha na rua:" — o anjo some; a ficha cai na cabeça (plim)
  { de: P9, xfade: 0.22, flash: false, cam: camFicha, cena: cenaRua, hud },
  // p10 "agora eu sei que o Senhor mandou o anjo dele." — braços pro alto; AT 12:11; a pena dourada
  {
    de: P10, flash: false, cam: camAgora, cena: cenaRua,
    hud: (a) => <><Hud21 a={a} /><CarimboRef a={a} de={M.mandou} txt="AT 12:11" x={290} y={600} rot={-8} id="i3cr1" /></>,
  },
  // p11 "Bateu na casa da igreja," — porta azul; Rode espia e sai correndo sem abrir
  { de: P11, xfade: XF, flash: false, cam: camPortaAzul, cena: cenaPortaAzul, hud },
  // p12 "e disseram: é o anjo dele." — sala de dia; balão; AT 12:15; TOC TOC TOC + Pedro impaciente
  {
    de: P12, xfade: 0.2, flash: false, cam: camSala, cena: cenaSala,
    hud: (a) => (
      <>
        <Hud21 a={a} />
        <CarimboRef a={a} de={M.deleE} txt="AT 12:15" x={690} y={1175} rot={-6} id="i3cr2" />
        <InsetPedro a={a} />
        <Ono a={a} t={TOC2 + 0.04} x={240} y={752} txt="TOC TOC TOC!" tam={54} rot={-6} />
      </>
    ),
  },
  // p14 "Então com quem tem anjo nada de ruim acontece?" — a ovelha "você" com ferradura, trevo e figa
  { de: P14, xfade: 0.25, flash: false, cam: camOvelha, cena: cenaOvelha, hud },
  // p15 "Não." — GOLPE: carimbo NÃO; os amuletos caem
  {
    de: P15, cam: camNao, cena: cenaOvelha,
    hud: (a) => <><Hud21 a={a} /><CarimboRef a={a} de={NAO} txt="NÃO" x={540} y={600} rot={-9} s={2.2} id="i3cr3" /></>,
  },
  // p16 "No mesmo capítulo, Tiago morreu." — página ATOS 12; AT 12:2
  {
    de: P16, xfade: XF, flash: false, cam: camPagina, cena: cenaPagina,
    hud: (a) => <><Hud21 a={a} /><CarimboRef a={a} de={M.morreu} txt="AT 12:2" x={600} y={990} rot={-7} id="i3cr4" /></>,
  },
  // p17 "Anjo não é amuleto." — X vermelho em cada amuleto
  { de: P17, xfade: 0.22, flash: false, cam: camAmuletos, cena: cenaAmuletos, hud },
  // p18 "Quem manda é Deus." — o anjo curvado diante do trono de luz (direita)
  {
    de: P18, xfade: 0.25, flash: false, cam: camTrono, cena: cenaTrono,
    hud: (a) => <><Hud21 a={a} /><Etiqueta x={430} y={560} texto="QUEM MANDA É DEUS" de={fr(M.quem + 0.04)} tam={60} rot={-3} /></>,
  },
];
void FIM;

// ================================================================== SOM (≈ 1 evento a cada 1,5 s; golpes com força 1)
export const SFX_ITEM3: { t: number; sfx: string; forca?: number }[] = [
  { t: M.tres + 0.02, sfx: "brilho", forca: 0.45 },
  { t: M.sonhoA - 0.04, sfx: "brilho", forca: 0.35 },
  { t: RISCA, sfx: "papel", forca: 0.6 },
  { t: M.proximo - 0.02, sfx: "papel", forca: 0.4 },
  { t: M.acorrentado + 0.08, sfx: "corrente", forca: 0.5 },
  { t: LUZ_T, sfx: "impacto_luz", forca: 1 },
  { t: M.luz + 0.1, sfx: "coral", forca: 0.5 },
  { t: TOQUE, sfx: "brilho", forca: 0.45 },
  { t: SOLTA, sfx: "corrente", forca: 0.9 },
  { t: SOLTA + 0.05, sfx: "plim", forca: 0.5 },
  { t: ABRE, sfx: "porta_abre", forca: 0.85 },
  { t: BELISCA, sfx: "pop", forca: 0.45 },
  { t: SOME, sfx: "brilho", forca: 0.45 },
  { t: HIT, sfx: "plim", forca: 0.95 },
  { t: PULO, sfx: "whoosh", forca: 0.4 },
  { t: M.mandou, sfx: "carimbo", forca: 0.6 },
  { t: K1, sfx: "porta_bate", forca: 0.4 },
  { t: CORRE, sfx: "whoosh", forca: 0.45 },
  { t: M.eE, sfx: "pop", forca: 0.45 },
  { t: M.deleE, sfx: "carimbo", forca: 0.55 },
  { t: TOC2 + 0.05, sfx: "porta_bate", forca: 0.6 },
  { t: FER, sfx: "pop", forca: 0.35 },
  { t: NAO, sfx: "carimbo", forca: 1 },
  { t: P16 + 0.08, sfx: "papel", forca: 0.4 },
  { t: M.morreu, sfx: "carimbo", forca: 0.55 },
  { t: M.amuleto - 0.08, sfx: "papel", forca: 0.55 },
  { t: M.quem, sfx: "coral", forca: 0.55 },
  { t: M.deus + 0.02, sfx: "brilho", forca: 0.55 },
];
