// Curto 08 — MÓDULO FINAL: O1 ("Oração longa é errada? Não. Jesus passou noites orando. Mas tamanho nunca foi a senha.")
// · F1 ("Às vezes a oração mais forte que você vai fazer cabe numa frase: Deus, me ajuda.")
// · F2 ("Se alguém perto de você diz que não sabe orar, mostra isso. Três palavras bastam.")
// Faixa: T.O1 − 0,17 até DURACAO (fim do vídeo). Tudo ancorado na fala (w/T). ids SVG com prefixo "f8". Sem rastreador.
// RITMO CALMO: 1–2 coisas animando por vez, letreiro um por vez; tremor só no "Não." e no "ajuda".
//   f1  "Oração longa é errada?"  sala: o Carneiro coça a cabeça diante de uma BALANÇA: rolo comprido num prato (pesa),
//       bilhetinho curto no outro; a balança balança. Letreiro ORAÇÃO LONGA / É ERRADA?
//   f2  "Não."  HIT: a balança se acerta no meio e brilha; letreiro NÃO. vermelho (amassa + tremor).
//   f3  "Jesus passou noites orando."  Jesus ajoelhado no alto do monte, de noite; estrelas girando em rastro e a lua
//       atravessando o céu (time-lapse). Etiqueta LC 6:12.
//   f4  "Mas tamanho nunca foi a senha."  porta com cadeado + painel SENHA (fenda em coração): o rolo comprido tenta entrar
//       e trava (X vermelho, cai); um coraçãozinho encaixa, ✓, o cadeado cai e a porta abre com luz. TAMANHO NUNCA / FOI A SENHA.
//   f5  "Às vezes a oração mais forte"  hoje à noite: o carro parado na chuva em frente ao hospital, semáforo vermelho,
//       limpador indo e voltando; o Carneiro sozinho ao volante.
//   f6  "que você vai fazer cabe numa frase:"  mais perto, pelo para-brisa: gotas, limpador, cara de cansado. CABE NUMA / FRASE.
//   f7  "Deus, me ajuda."  a PLACA desce no topo (A ORAÇÃO MAIS FORTE / DE HOJE) e enche DEUS · ME · AJUDA; no "ajuda"
//       (tremor leve) entra a luz dourada, a chuva fica dourada e ele fecha os olhos, aliviado.
//   f8  "Se alguém perto de você diz que não sabe orar,"  café de dia: a amiga (Ovelhinha) com o balão EU NÃO SEI ORAR…
//   f9  "mostra isso."  ele levanta o celular com a placa das 3 palavras; ela sorri.
//   f10 "Três palavras bastam."  close do celular: as 3 caixinhas piscam; a câmera entra na tela.
//   f11 loop: corte seco para o QUADRO 0 (CenaQuadro0 + PlacaQuadro0 com 3 "?", câmera chegando em 1,08); o tempo da
//       cena é a − (QUADROS/30), então o último quadro emenda no quadro 0; relâmpago subindo até 0,85 no último quadro.
import { React, Easing, T, w, ir, pk, q, Etiqueta, FONTE, COR, VERM, TINTA, INICIO, DURACAO, FPS, QUADROS_CURTO8, tremor, amassa, L } from "./comum";
import type { Plano, Pt } from "./comum";
import { Morro2, Cipreste2, Nuvem2 } from "../../estilo/v2/cenario2";
import { pisca } from "../../episodios/04-como-vai-ser-o-ceu/kit";
import { Sala, NaLuz, Carneiro, Ovelhinha, Cintila, Glow, Coracao, PlacaTresPalavras } from "./elenco";
import type { ExprCasal } from "./elenco";
import { CenaQuadro0, PlacaQuadro0 } from "./quadro0";
import {
  Balanca, RoloLongo, Bilhete, pratoBalanca, JesusAjoelhado, CeuNoiteLapso, PortaCadeado, PainelSenha, PAINEL, PORTA,
  CarroChuva, Chuva, RuaHospital, CafeFundo, MesaCafe, CAFE, CelularGrande, BalaoFala8, OURO, hs,
} from "./elenco_final";

// ------------------------------------------------------------------ utilidades
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const mixP = (p: Pt, r: Pt, t: number): Pt => [mix(p[0], r[0], t), mix(p[1], r[1], t)];
const f1 = (n: number) => n.toFixed(1);
const io = Easing.inOut(Easing.cubic);
const sai = Easing.out(Easing.cubic);
const entra = Easing.in(Easing.quad);
const lin = (x: number) => x;
/** pulso 0→1→0 em volta de t */
const bump = (a: number, t: number, up = 0.08, dn = 0.3) => (a < t - up || a > t + dn ? 0 : a < t ? sai((a - (t - up)) / up) : 1 - io((a - t) / dn));
/** sai de cena (encolhe) entre t e t+d */
const some = (a: number, t: number, d = 0.18) => 1 - io(c01((a - t) / d));
/** Etiqueta usa quadros absolutos do vídeo */
const fr = (t: number) => q(t + INICIO);
const at = (p: Pt, el: React.ReactNode, s = 1, rot = 0) => <g transform={`translate(${f1(p[0])} ${f1(p[1])}) rotate(${f1(rot)}) scale(${f1(s)})`}>{el}</g>;

// ------------------------------------------------------------------ marcas da fala
const O = {
  oracao: w("O1", "Oração"), longa: w("O1", "longa"), e: w("O1", "é"), errada: w("O1", "errada?"), nao: w("O1", "Não."),
  jesus: w("O1", "Jesus"), passou: w("O1", "passou"), noites: w("O1", "noites"), orando: w("O1", "orando."),
  mas: w("O1", "Mas"), tamanho: w("O1", "tamanho"), nunca: w("O1", "nunca"), foi: w("O1", "foi"), senha: w("O1", "senha."),
};
const F = {
  oracao: w("F1", "oração"), forte: w("F1", "forte"), que: w("F1", "que"), voce: w("F1", "você"), fazer: w("F1", "fazer"),
  cabe: w("F1", "cabe"), numa: w("F1", "numa"), frase: w("F1", "frase:"), deus: w("F1", "Deus,"), me: w("F1", "me"), ajuda: w("F1", "ajuda."),
};
const G = {
  alguem: w("F2", "alguém"), perto: w("F2", "perto"), diz: w("F2", "diz"), nao: w("F2", "não"), sabe: w("F2", "sabe"), orar: w("F2", "orar,"),
  mostra: w("F2", "mostra"), isso: w("F2", "isso."), tres: w("F2", "Três"), palavras: w("F2", "palavras"), bastam: w("F2", "bastam."),
};
// inícios dos planos
const D1 = T.O1 - 0.17, D2 = O.nao - 0.06, D3 = O.jesus - 0.06, D4 = O.mas - 0.06;
const D5 = T.F1 + 0.12, D6 = F.que - 0.06, D7 = F.deus - 0.1;
const D8 = T.F2 - 0.12, D9 = G.mostra - 0.1, D10 = G.tres - 0.08, D11 = G.bastam + 0.18;
const FIM = DURACAO;
/** tempo (s) do quadro seguinte ao último = quadro 0 do vídeo no loop */
const QF = QUADROS_CURTO8 / FPS;

// ------------------------------------------------------------------ letreiro de papel (mesmo visual dos curtos 06/07)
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
const LY = 420;

// ================================================================== f1 / f2 — a balança na sala · NÃO.
const BAL = { p: [765, 1450] as Pt, s: 0.9 };
const CAR1 = { p: [262, 1650] as Pt, s: 2.3 };
/** inclinação da balança: o rolo (esquerda) pesa e ela balança; no "Não." se acerta no meio */
const inclBal = (a: number) => {
  if (a < O.nao) return -11 + 4.5 * Math.sin((a - D1) * 2.8) * ir(a, D1, D1 + 0.5, 0.4, 1);
  const s = a - O.nao;
  return -11 * Math.exp(-5 * s) * Math.cos(s * 13);
};
const cenaBalanca = (a: number, hit = false) => {
  const incl = inclBal(a);
  const [, py] = pratoBalanca(-1, incl);
  const cauda = Math.max(40, -py / 1 - 70);
  const brilho = hit ? bump(a, O.nao + 0.08, 0.06, 0.6) : 0;
  // Carneiro: coça a cabeça e olha de um prato pro outro
  const coca = hit ? 1 - ir(a, O.nao, O.nao + 0.15, 0, 1) : ir(a, D1 + 0.1, D1 + 0.35, 0, 1);
  const olhaX = hit ? 0 : 4 * Math.sin((a - D1) * 2.6);
  const expr: ExprCasal = hit ? (a < O.nao + 0.25 ? "surpresa" : "feliz") : "desconfia";
  const maoD = mixP([70, -64], [60, -232 + 7 * Math.sin(a * 22)], coca);
  return (
    <g>
      <Sala id="f8sa" a={a} luz="dia" porta={0} led={0} />
      {/* tapetinho de luz embaixo da balança */}
      {at(BAL.p, (
        <Balanca incl={incl} brilho={brilho}
          esq={<g transform="translate(0 -44) rotate(-4)"><RoloLongo a={a} cauda={cauda} larg={120} /></g>}
          dir={<g transform="translate(0 -26)"><Bilhete rot={-8} s={0.9} /></g>} />
      ), BAL.s)}
      {at(CAR1.p, (
        <g filter="url(#t2)">
          <Carneiro id="f8c1" expr={expr} vira={hit ? 0.1 : 0.28} olhar={[olhaX + 2, -1]} incl={hit ? 0 : -6 + 3 * Math.sin(a * 2)} reacao={hit && a < O.nao + 0.3}
            maoD={maoD} maoE={hit ? [-80, -150] : [-70, -64]} piscar={pisca(a, 2)} orelha={hit ? -0.2 : 0.2} />
        </g>
      ), CAR1.s)}
      {/* "?" em cima da cabeça */}
      {!hit && [O.longa + 0.05, O.errada + 0.05].map((t, i) => {
        const k = pk(a, t, 0.35);
        if (k <= 0.01) return null;
        const x = CAR1.p[0] + (i ? 200 : -40), y = CAR1.p[1] - 700 - (i ? 40 : 0) + 6 * Math.sin(a * 4 + i);
        return <g key={i} transform={`translate(${x} ${f1(y)}) rotate(${i ? 14 : -10}) scale(${f1(k)})`}><text textAnchor="middle" fontFamily={FONTE.titulo} fontSize={i ? 96 : 76} fill={OURO.c} stroke={TINTA} strokeWidth={6} style={{ paintOrder: "stroke" }}>?</text></g>;
      })}
    </g>
  );
};
const camBalanca: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.0, 1.05, lin), 560, 1100];
const hudBalanca = (a: number) => (
  <Letreiro y={LY} tam={92} linhas={[[{ t: "ORAÇÃO LONGA" }], [{ t: "É " }, { t: "ERRADA?", cor: VERM }]]}
    ks={[pk(a, O.oracao - 0.06, 0.32), pk(a, O.e - 0.06, 0.32)]} />
);
const camNao: Plano["cam"] = (a, de, ate) => {
  const [tx, ty] = tremor(a, [O.nao], 14, 0.4);
  const z = ir(a, de, ate, 1.07, 1.1, lin);
  return [z, 560 - tx / z, 1100 - ty / z];
};
const hudNao = (a: number) => {
  const [sx, sy] = amassa(a, [O.nao + 0.02], 0.18, 0.36);
  return (
    <g>
      <Letreiro y={LY} tam={92} linhas={[[{ t: "ORAÇÃO LONGA" }], [{ t: "É " }, { t: "ERRADA?", cor: VERM }]]} ks={[some(a, D2, 0.1), some(a, D2, 0.1)]} />
      <Letreiro y={LY} tam={150} rot={2} sq={[sx, sy]} linhas={[[{ t: "NÃO.", cor: VERM }]]} ks={[pk(a, O.nao - 0.03, 0.28)]} />
    </g>
  );
};

// ================================================================== f3 — Jesus no monte, à noite (time-lapse)
const JZ = { p: [540, 1322] as Pt, s: 1.62 };
const cenaMonte = (a: number) => {
  const t = 0.9 + (a - D3) * 1.4;
  const k = ir(a, D3, D4, 0.12, 0.88, lin);
  const lua: Pt = [mix(-30, 1110, k), 820 - Math.sin(Math.PI * k) * 520];
  const nuv = (a - D3) * 260;
  return (
    <g>
      <CeuNoiteLapso a={a} t={t} id="f8cn" polo={[540, 200]} lua={lua} />
      <g opacity={0.5}>
        <Nuvem2 x={-200 + nuv} y={980} s={1.3} cor="#4a5480" linha="#2a2f4a" sw={3} />
        <Nuvem2 x={1300 - nuv * 0.8} y={760} s={1.0} cor="#4a5480" linha="#2a2f4a" sw={3} espelha />
      </g>
      {/* morros */}
      <Morro2 longe d="M-300 1200 C0 1110 200 1130 380 1180 C600 1240 820 1120 1380 1170 L1380 2300 L-300 2300 Z" cor="#2f3858" />
      <g filter="url(#t2)">
        <Cipreste2 x={170} y={1250} s={1.1} cor="#26304a" longe />
        <Cipreste2 x={930} y={1300} s={0.9} cor="#26304a" longe />
      </g>
      <Morro2 d="M-300 1700 C-60 1560 260 1380 470 1330 C560 1310 640 1316 720 1346 C900 1420 1150 1560 1380 1640 L1380 2300 L-300 2300 Z" cor="#3a4468" />
      {/* pedra onde ele ajoelha */}
      <g filter="url(#t2)">
        <path d="M400 1336 C420 1300 480 1292 540 1294 C620 1294 680 1306 690 1340 C640 1352 460 1354 400 1336 Z" fill="#59618a" stroke={L} strokeWidth={4} strokeLinejoin="round" />
      </g>
      {at(JZ.p, <NaLuz id="f8jz" luz="noite" forca={0.5}><JesusAjoelhado id="f8ja" incl={4 + Math.sin(a * 1.3)} /></NaLuz>, JZ.s)}
      {/* vaga-lumes / brilhinhos da oração */}
      {[0, 1, 2, 3, 4].map((i) => {
        const u = ((a * 0.4 + hs(i, 5)) % 1);
        const x = JZ.p[0] + (hs(i, 6) - 0.5) * 300, y = JZ.p[1] - 140 - u * 320;
        return <g key={i} transform={`translate(${f1(x)} ${f1(y)})`} opacity={f1(Math.sin(Math.PI * u))}><Cintila r={10 + 6 * hs(i, 7)} cor="#fff3c4" /></g>;
      })}
    </g>
  );
};
const camMonte: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.0, 1.08, lin), 540, ir(a, de, ate, 1040, 1080, lin)];
const hudMonte = () => <Etiqueta texto="LC 6:12" de={fr(O.passou - 0.02)} x={830} y={1010} tam={58} rot={3} />;

// ================================================================== f4 — a porta da SENHA
const FENDA: Pt = [PAINEL.fenda[0], PAINEL.fenda[1]];
const ROLO_T0 = D4, ROLO_BATE = O.tamanho + 0.14, ROLO_X = O.nunca + 0.02, ROLO_CAI = O.foi - 0.05;
const COR_T0 = O.foi - 0.04, COR_ENC = O.senha - 0.14, COR_OK = O.senha - 0.02;
const CAD = [COR_OK + 0.04, COR_OK + 0.3] as const;
const ABRE = [COR_OK + 0.14, COR_OK + 0.6] as const;
const posRolo = (a: number): { p: Pt; rot: number; amassa: number } => {
  const alvo: Pt = [FENDA[0] - 100, FENDA[1] - 4];
  if (a < ROLO_BATE) {
    const u = io(c01((a - ROLO_T0) / (ROLO_BATE - ROLO_T0)));
    return { p: [mix(-260, alvo[0], u), mix(1300, alvo[1], u) - Math.sin(Math.PI * u) * 160], rot: mix(-30, -8, u), amassa: 0 };
  }
  if (a < ROLO_CAI) {
    // empurra, trava, treme
    const s = a - ROLO_BATE;
    const emp = 10 * Math.abs(Math.sin(s * 11)) * (a < ROLO_X ? 1 : 0.3);
    return { p: [alvo[0] - emp + (a > ROLO_X ? Math.sin(a * 70) * 4 : 0), alvo[1]], rot: -8 + 2 * Math.sin(s * 9), amassa: 0.6 * bump(a, ROLO_BATE + 0.02, 0.02, 0.3) + 0.3 * Math.abs(Math.sin(s * 11)) };
  }
  const u = c01((a - ROLO_CAI) / 0.55);
  return { p: [alvo[0] - 160 * u, alvo[1] + 900 * entra(u)], rot: -8 - 70 * u, amassa: 0 };
};
const posCoracao = (a: number): { p: Pt; s: number } => {
  const u = io(c01((a - COR_T0) / (COR_ENC - COR_T0)));
  const p0: Pt = [260, 1330], c: Pt = [520, 760];
  const v = 1 - u;
  const p: Pt = [v * v * p0[0] + 2 * v * u * c[0] + u * u * FENDA[0], v * v * p0[1] + 2 * v * u * c[1] + u * u * FENDA[1]];
  return { p, s: mix(0.7, 0.5, u) * pk(a, COR_T0, 0.3) };
};
const cenaPorta = (a: number) => {
  const r = posRolo(a);
  const estado = a >= COR_OK ? 1 : a >= ROLO_X && a < COR_T0 + 0.1 ? -1 : 0;
  const enc = ir(a, COR_ENC, COR_OK, 0, 1, sai);
  const cad = ir(a, CAD[0], CAD[1], 0, 1, entra);
  const abre = ir(a, ABRE[0], ABRE[1], 0, 0.82, sai);
  const luz = ir(a, ABRE[0] - 0.05, ABRE[1], 0, 1, sai);
  const kX = pk(a, ROLO_X, 0.3) * (a < ROLO_CAI + 0.3 ? 1 : 0);
  const cor = posCoracao(a);
  return (
    <g>
      <rect x={-400} y={-400} width={1880} height={2720} fill="#ecdcbc" />
      <Glow id="f8pw" cx={PORTA.x} cy={1000} rx={700} ry={800} cor="#fff6dc" op={0.6} miolo={0.3} />
      <rect x={-400} y={1430} width={1880} height={900} fill="#cfb48a" />
      <path d="M-400 1430 L1480 1430" stroke={L} strokeWidth={4} />
      {/* luz que sai da porta no chão */}
      {luz > 0.01 && <path d={`M${PORTA.x - 190} 1430 L${PORTA.x + 190} 1430 L${PORTA.x + 420} 1900 L${PORTA.x - 360} 1900 Z`} fill="#fff1bf" opacity={0.7 * luz} />}
      <PortaCadeado a={a} abre={abre} luz={luz} cadeado={cad} treme={bump(a, ROLO_BATE, 0.02, 0.4)} id="f8pt" />
      <PainelSenha a={a} estado={estado} encaixe={enc} id="f8ps" />
      {/* raios de luz quando abre */}
      {luz > 0.01 && Array.from({ length: 9 }, (_, i) => {
        const g = -Math.PI / 2 + (i - 4) * 0.2 + 0.03 * Math.sin(a * 2 + i);
        const r0 = 120, r1 = 520 + 120 * luz;
        return <path key={i} d={`M${f1(PORTA.x + Math.cos(g - 0.04) * r0)} ${f1(1100 + Math.sin(g - 0.04) * r0)} L${f1(PORTA.x + Math.cos(g - 0.08) * r1)} ${f1(1100 + Math.sin(g - 0.08) * r1)} L${f1(PORTA.x + Math.cos(g + 0.08) * r1)} ${f1(1100 + Math.sin(g + 0.08) * r1)} Z`} fill="#fff6cf" opacity={0.35 * luz} />;
      })}
      {/* o rolo comprido */}
      {a >= ROLO_T0 && a < ROLO_CAI + 0.6 && at(r.p, (
        <g filter="url(#t2)">
          <g transform="rotate(90)"><RoloLongo a={a} cauda={520} larg={150} amassa={r.amassa} texto={false} /></g>
        </g>
      ), 1.05, r.rot)}
      {kX > 0.01 && at([FENDA[0] - 70, FENDA[1] - 10], (
        <g filter="url(#tintaFixa)">
          <path d="M-80 -80 L80 80 M80 -80 L-80 80" stroke={TINTA} strokeWidth={46} strokeLinecap="round" />
          <path d="M-80 -80 L80 80 M80 -80 L-80 80" stroke={VERM} strokeWidth={30} strokeLinecap="round" />
        </g>
      ), kX)}
      {/* o coraçãozinho */}
      {a >= COR_T0 && a < COR_OK && cor.s > 0.01 && (
        <g>
          {[0.1, 0.2].map((d, i) => {
            const q2 = posCoracao(a - d * 0.6);
            return <g key={i} transform={`translate(${f1(q2.p[0])} ${f1(q2.p[1])}) rotate(${f1(a * 200 + i * 40)})`} opacity={0.6 - i * 0.2}><Cintila r={14 - i * 4} cor="#fff3c4" /></g>;
          })}
          {at(cor.p, <g filter="url(#t2)"><Coracao s={1} /></g>, cor.s, 6 * Math.sin(a * 6))}
        </g>
      )}
      {a >= COR_OK && a < COR_OK + 0.6 && [0, 1, 2, 3, 4, 5].map((i) => {
        const u = c01((a - COR_OK) / 0.6), g = (i / 6) * Math.PI * 2;
        return <g key={i} transform={`translate(${f1(FENDA[0] + Math.cos(g) * (50 + 90 * u))} ${f1(FENDA[1] + 40 + Math.sin(g) * (50 + 90 * u))})`} opacity={f1(1 - u)}><Cintila r={14} cor="#fff3c4" /></g>;
      })}
    </g>
  );
};
const camPorta: Plano["cam"] = (a, de, ate) => {
  const [tx, ty] = tremor(a, [ROLO_BATE], 6, 0.3);
  const z = ir(a, de, ate, 1.0, 1.06, lin);
  return [z, 600 - tx / z, 1080 - ty / z];
};
const hudPorta = (a: number) => (
  <Letreiro y={LY} tam={88} linhas={[[{ t: "TAMANHO NUNCA" }], [{ t: "FOI A " }, { t: "SENHA", cor: VERM }]]}
    ks={[pk(a, O.tamanho - 0.06, 0.32), pk(a, O.foi - 0.06, 0.32)]} />
);

// ================================================================== f5 / f6 / f7 — o carro na chuva em frente ao hospital
const CARRO_P: Pt = [540, 1560];
/** luz dourada no "ajuda" */
const ouroDe = (a: number) => ir(a, F.ajuda + 0.02, F.ajuda + 0.55, 0, 1, sai);
/** boca falando baixinho: "Deus," · "me ajuda." */
const bocaReza = (a: number) => {
  const fala = (t0: number, t1: number) => (a >= t0 && a < t1 ? 0.12 + 0.28 * Math.abs(Math.sin((a - t0) * 16)) : 0);
  return Math.max(fala(F.deus, F.deus + 0.4), fala(F.me, F.ajuda + 0.42));
};
const cenaCarro = (a: number, modo: "longe" | "perto" | "reza") => {
  const ouro = modo === "reza" ? ouroDe(a) : 0;
  // cansaço: cabeça pesa, olha pra baixo; em "fazer" levanta os olhos; reza de olhos fechados; alívio
  const levanta = modo === "longe" ? 0 : ir(a, F.fazer, F.cabe + 0.3, 0, 1, io);
  const fecha = modo === "reza" && a >= F.deus - 0.15;
  const alivio = ouro > 0.25;
  const expr: ExprCasal = alivio ? (a > F.ajuda + 0.9 ? "doce" : "reza") : fecha ? "reza" : "triste";
  const respira = Math.sin(a * 1.6);
  const car = {
    expr, olhar: [0, mix(3, -3, levanta)] as Pt, incl: (alivio ? 3 : -5) + 1.5 * respira, orelha: alivio ? 0.05 : 0.85,
    piscar: !fecha && pisca(a, 4), boca: modo === "reza" && !alivio ? bocaReza(a) || undefined : undefined,
    vira: modo === "longe" ? 0.05 : -0.08,
    maoE: [-46, -122 + 2 * respira] as Pt, maoD: [46, -122 + 2 * respira] as Pt,
  };
  return (
    <g>
      <RuaHospital a={a} id={`f8r${modo[0]}`} ouro={ouro} chao={1500} />
      <Chuva a={a} n={70} seed={3} op={0.45} ouro={ouro} comp={60} />
      {/* facho de luz dourada caindo no carro */}
      {ouro > 0.01 && <path d={`M420 -300 L700 -300 L${CARRO_P[0] + 480} ${CARRO_P[1]} L${CARRO_P[0] - 480} ${CARRO_P[1]} Z`} fill="#fff1bf" opacity={0.35 * ouro} />}
      {at(CARRO_P, <CarroChuva a={a} id={`f8k${modo[0]}`} ouro={ouro} verm={0.8} car={car} />)}
      <Chuva a={a + 0.37} n={60} seed={7} op={0.7} ouro={ouro} comp={90} vel={1900} />
      {ouro > 0.01 && [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const u = ((a * 0.5 + hs(i, 31)) % 1);
        const x = 220 + hs(i, 32) * 640, y = 700 + u * 600;
        return <g key={i} transform={`translate(${f1(x)} ${f1(y)})`} opacity={f1(ouro * Math.sin(Math.PI * u))}><Cintila r={10 + 8 * hs(i, 33)} cor="#fff3c4" /></g>;
      })}
    </g>
  );
};
const camCarroLonge: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.0, 1.06, lin), 540, ir(a, de, ate, 1100, 1140, lin)];
const camCarroPerto: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.55, 1.62, lin), ir(a, de, ate, 640, 660, lin), 1090];
const camCarroReza: Plano["cam"] = (a, de, ate) => {
  const [tx, ty] = tremor(a, [F.ajuda], 10, 0.45);
  const z = ir(a, de, ate, 1.5, 1.6, lin) + 0.03 * bump(a, F.ajuda, 0.04, 0.4);
  return [z, 650 - tx / z, 1050 - ty / z];
};
const hudCarroPerto = (a: number) => (
  <Letreiro y={LY} tam={92} linhas={[[{ t: "CABE NUMA" }], [{ t: "FRASE", cor: VERM }]]}
    ks={[pk(a, F.cabe - 0.06, 0.32), pk(a, F.frase - 0.06, 0.32)]} />
);
const TIT_FORTE: [string, string] = ["A ORAÇÃO MAIS FORTE", "DE HOJE"];
const hudCarroReza = (a: number) => {
  const desce = ir(a, D7, D7 + 0.32, 0, 1, sai);
  const y = mix(-220, LY, desce) + 14 * Math.sin(Math.PI * c01((a - D7 - 0.32) / 0.25)) * (a > D7 + 0.32 ? 1 : 0);
  const sobe = ir(a, D8 - 0.22, D8, 0, 1, entra);
  return (
    <g>
      <Letreiro y={LY} tam={92} linhas={[[{ t: "CABE NUMA" }], [{ t: "FRASE", cor: VERM }]]} ks={[some(a, D7 - 0.02, 0.14), some(a, D7 - 0.02, 0.14)]} />
      <g transform={`translate(540 ${f1(y - 600 * sobe)})`}>
        <PlacaTresPalavras a={a} titulo={TIT_FORTE} slots={["DEUS", "ME", "AJUDA"]} entra={[F.deus, F.me, F.ajuda]} id="f8pl6" />
      </g>
      {bump(a, F.ajuda + 0.03, 0.03, 0.35) > 0.01 && <rect width={1080} height={1920} fill="#fff4d6" opacity={f1(0.28 * bump(a, F.ajuda + 0.03, 0.03, 0.35))} />}
    </g>
  );
};

// ================================================================== f8 / f9 — o café: "eu não sei orar…" · mostra isso
const TELA_W = 76, TELA_H = 140;
const placaNaTela = (a: number, s: number, id: string, pisca3?: number[]) => (
  <g transform={`scale(${s})`}>
    {pisca3 && pisca3.map((t, i) => {
      const b = bump(a, t, 0.04, 0.45);
      return b > 0.01 ? <g key={i} transform="rotate(-2)"><Glow id={`${id}g${i}`} cx={-272 + i * 272} cy={77} rx={240} ry={150} cor={OURO.c} op={b} miolo={0.35} /></g> : null;
    })}
    <PlacaTresPalavras a={a} titulo={TIT_FORTE} slots={["DEUS", "ME", "AJUDA"]} id={id} />
    {pisca3 && pisca3.map((t, i) => {
      const b = bump(a, t, 0.04, 0.45);
      if (b <= 0.01) return null;
      return (
        <g key={i} transform={`rotate(-2) translate(${-272 + i * 272} 77) scale(${f1(1 + 0.12 * b)})`}>
          <rect x={-126} y={-46} width={252} height={92} rx={20} fill="#fff3c4" opacity={f1(0.45 * b)} />
          <rect x={-134} y={-54} width={268} height={108} rx={26} fill="none" stroke={OURO.c} strokeWidth={10} opacity={f1(b)} />
          {[0, 1, 2, 3].map((j) => {
            const g = (j * Math.PI) / 2 + Math.PI / 4, d = 130 + 40 * (1 - b);
            return <g key={j} transform={`translate(${f1(Math.cos(g) * d)} ${f1(Math.sin(g) * d * 0.6)})`} opacity={f1(b)}><Cintila r={20} cor="#fff3c4" /></g>;
          })}
        </g>
      );
    })}
  </g>
);
/** celular na mão do Carneiro (coords locais do Carneiro): a tela virada pra amiga e pra câmera */
const CelNaMao: React.FC<{ a: number; brilho: number }> = ({ a, brilho }) => (
  <g transform="translate(-4 -62) rotate(-6)">
    <CelularGrande w={TELA_W} h={TELA_H} id="f8cm" brilho={brilho}>
      <rect x={-40} y={-80} width={80} height={160} fill="#fdf3dc" />
      <g transform="translate(0 -6)">{placaNaTela(a, 0.072, "f8cmP")}</g>
      <g transform="translate(0 40) scale(0.18)"><Coracao /></g>
    </CelularGrande>
  </g>
);
const cenaCafe = (a: number, mostra: boolean) => {
  const fala = a >= G.diz - 0.05 && a < G.orar + 0.35;
  const bocaEla = fala ? 0.12 + 0.32 * Math.abs(Math.sin((a - G.diz) * 15)) : undefined;
  const ombro = ir(a, G.sabe - 0.1, G.sabe + 0.2, 0, 1, io) * (1 - ir(a, D9, D9 + 0.3, 0, 1, io));
  const levanta = mostra ? ir(a, D9 + 0.05, G.mostra + 0.32, 0, 1, sai) : 0;
  const sorri = mostra && a >= G.isso - 0.05;
  const olhaCel = mostra ? ir(a, G.mostra + 0.1, G.mostra + 0.35, 0, 1, io) : 0;
  const exprEla: ExprCasal = sorri ? (a < G.isso + 0.25 ? "surpresa" : "feliz") : fala ? "fala" : "triste";
  const exprEle: ExprCasal = mostra ? "feliz" : a < G.orar + 0.3 ? "triste" : "doce";
  const maoCel = mixP([-60, -58], [-118, -150], levanta);
  return (
    <g>
      <CafeFundo a={a} id="f8cf" />
      {at(CAFE.ela, (
        <g filter="url(#t2)">
          <Ovelhinha id="f8ov" pose="sentado" expr={exprEla} boca={bocaEla} vira={0.25} olhar={mixP([3, 1], [5, -2], olhaCel)}
            incl={sorri ? 4 : -4 + 3 * ombro} orelha={sorri ? -0.1 : 0.75} piscar={pisca(a, 1)} reacao={sorri && a < G.isso + 0.3}
            maoE={mixP([-50, -62], [-86, -118], ombro)} maoD={mixP([56, -58], [86, -118], ombro)} />
        </g>
      ), CAFE.s)}
      {at(CAFE.ele, (
        <g filter="url(#t2)">
          <Carneiro id="f8ce" pose="sentado" expr={exprEle} vira={-0.3 + 0.2 * levanta} olhar={[-4, 0.5]} incl={3} piscar={pisca(a, 3)} orelha={0.1}
            maoE={maoCel} maoD={[50, -58]} objE={mostra && levanta > 0.02 ? <g transform={`scale(${f1(0.6 + 0.4 * levanta)})`}><CelNaMao a={a} brilho={bump(a, G.mostra + 0.3, 0.06, 0.5)} /></g> : undefined} />
        </g>
      ), CAFE.s)}
      <MesaCafe a={a} />
      {/* coraçõezinhos quando ela sorri */}
      {sorri && [0, 1, 2].map((i) => {
        const u = c01((a - G.isso - i * 0.12) / 0.9);
        if (u <= 0 || u >= 1) return null;
        return <g key={i} transform={`translate(${f1(CAFE.ela[0] + 130 + i * 40)} ${f1(CAFE.ela[1] - 560 - 160 * u)}) scale(${f1(0.3 * Math.sin(Math.PI * u) + 0.1)})`} filter="url(#t2)"><Coracao /></g>;
      })}
    </g>
  );
};
const camCafe: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.0, 1.05, lin), 540, 1080];
const camMostra: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.3, 1.42, lin), ir(a, de, ate, 560, 590, lin), ir(a, de, ate, 1020, 990, lin)];
const hudCafe = (a: number) => {
  const k = pk(a, G.diz - 0.04, 0.32) * some(a, D9 + 0.1, 0.16);
  if (k <= 0.001) return null;
  return (
    <g transform={`translate(360 660) rotate(-2) scale(${f1(k)})`}>
      <BalaoFala8 w={560} h={200} cauda={[-60, 230]}>
        <text y={-14} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={70} fill={TINTA} letterSpacing={1}>EU NÃO SEI</text>
        <text y={62} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={70} fill={VERM} letterSpacing={1}>ORAR…</text>
      </BalaoFala8>
    </g>
  );
};

// ================================================================== f10 — close do celular: as 3 caixinhas piscam
const PISCA3 = [G.tres + 0.02, G.palavras + 0.02, G.bastam + 0.02];
const cenaTela = (a: number) => (
  <g>
    <g filter="url(#f8blur)">
      <CafeFundo a={a} id="f8cb" />
    </g>
    <defs><filter id="f8blur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation={14} /></filter></defs>
    <rect x={-400} y={-400} width={1880} height={2720} fill="#5a3a20" opacity={0.18} />
    <g transform={`translate(540 ${f1(1010 + 6 * Math.sin(a * 2.2))}) rotate(${f1(-3 + 0.8 * Math.sin(a * 1.7))})`}>
      <CelularGrande w={660} h={1200} id="f8tc" brilho={0.5 + 0.5 * Math.max(...PISCA3.map((t) => bump(a, t, 0.04, 0.45)))}>
        <rect x={-330} y={-600} width={660} height={1200} fill="#fdf3dc" />
        {/* cabeçalho do app de notas */}
        <rect x={-330} y={-600} width={660} height={130} fill="#f3e2bc" />
        <text x={-250} y={-490} fontFamily={FONTE.mao} fontSize={54} fill="#8a6c58">‹  notas</text>
        <g transform="translate(0 -110)">{placaNaTela(a, 0.68, "f8tcP", PISCA3)}</g>
        <g transform="translate(0 180) scale(0.9)" filter="url(#t2)"><Coracao /></g>
        {[270, 310, 350].map((y, i) => <path key={i} d={`M-200 ${y} L${120 - i * 60} ${y}`} stroke="#d9c9a6" strokeWidth={14} strokeLinecap="round" />)}
      </CelularGrande>
      {/* mangas + cascos segurando o celular pelos lados */}
      {[-1, 1].map((l) => (
        <g key={l} filter="url(#t2)" transform={`translate(${l * 318} 330)`}>
          <path d={`M${l * -10} 30 C${l * 40} 160 ${l * 120} 420 ${l * 170} 700 L${l * 420} 700 C${l * 330} 420 ${l * 150} 150 ${l * 80} 10 Z`} fill="#2f6b78" stroke={L} strokeWidth={6} strokeLinejoin="round" />
          {[0.3, 0.55, 0.8].map((k) => <path key={k} d={`M${l * (40 + 110 * k)} ${60 + 520 * k} L${l * (100 + 160 * k)} ${40 + 500 * k}`} stroke="#8cc4c8" strokeWidth={6} opacity={0.6} />)}
          <path d={`M${l * -14} 16 C${l * 0} -20 ${l * 70} -26 ${l * 92} 0 L${l * 88} 30 C${l * 60} 44 ${l * 10} 46 ${l * -14} 16 Z`} fill="#e4f1ec" stroke={L} strokeWidth={6} strokeLinejoin="round" />
          <path d={`M${l * -34} -6 C${l * -44} -90 ${l * 40} -120 ${l * 66} -60 C${l * 76} -30 ${l * 60} 0 ${l * 30} 6 C${l * 0} 10 ${l * -30} 12 ${l * -34} -6 Z`} fill="#8a5631" stroke={L} strokeWidth={6} strokeLinejoin="round" />
          <path d={`M${l * -20} -70 C${l * -8} -90 ${l * 20} -96 ${l * 36} -84`} stroke="#b98557" strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
      ))}
    </g>
  </g>
);
const camTela: Plano["cam"] = (a, de, ate) => {
  const zoom = ir(a, ate - 0.24, ate, 0, 1, entra);
  return [ir(a, de, ate - 0.24, 1.0, 1.05, lin) + 1.1 * zoom, 540, mix(1000, 980, zoom)];
};

// ================================================================== f11 — LOOP: volta ao QUADRO 0
/** tempo da cena do loop: o último quadro do vídeo vira o quadro −1 do gancho (emenda no quadro 0) */
const aLoop = (a: number) => a - QF;
const raioLoop = (a: number) => ir(a, QF - 0.14, QF - 1 / FPS, 0, 0.85, Easing.in(Easing.quad));
const cenaLoop = (a: number) => {
  const al = aLoop(a);
  return <CenaQuadro0 a={al} raio={raioLoop(a)} agua={ir(a, D11, QF, 0.24, 0.3, lin)} braco={1} id="f8q0" />;
};
const camLoop: Plano["cam"] = (a, de) => [ir(a, de, QF, 1.03, 1.08, lin), 540, 1100];
const hudLoop = (a: number) => <PlacaQuadro0 a={aLoop(a)} />;

// ================================================================== planos
void FIM; void Morro2;
export const PLANOS_FINAL: Plano[] = [
  // 1 · "Oração longa é errada?" — sala: a balança (rolo comprido × bilhetinho); o Carneiro coça a cabeça
  { de: D1, fundo: "nenhum", cam: camBalanca, cena: (a) => cenaBalanca(a), hud: hudBalanca },
  // 2 · "Não." — HIT: a balança se acerta; NÃO. vermelho
  { de: D2, flash: false, fundo: "nenhum", cam: camNao, cena: (a) => cenaBalanca(a, true), hud: hudNao },
  // 3 · "Jesus passou noites orando." — o monte à noite em time-lapse; LC 6:12
  { de: D3, fundo: "nenhum", cam: camMonte, cena: cenaMonte, hud: hudMonte },
  // 4 · "Mas tamanho nunca foi a senha." — a porta da senha: o rolo trava, o coração abre
  { de: D4, fundo: "nenhum", cam: camPorta, cena: cenaPorta, hud: hudPorta },
  // 5 · "Às vezes a oração mais forte" — o carro na chuva em frente ao hospital
  { de: D5, fundo: "nenhum", cam: camCarroLonge, cena: (a) => cenaCarro(a, "longe") },
  // 6 · "que você vai fazer cabe numa frase:" — pelo para-brisa
  { de: D6, flash: false, fundo: "nenhum", cam: camCarroPerto, cena: (a) => cenaCarro(a, "perto"), hud: hudCarroPerto },
  // 7 · "Deus, me ajuda." — a placa enche; no "ajuda" a luz dourada
  { de: D7, flash: false, fundo: "nenhum", cam: camCarroReza, cena: (a) => cenaCarro(a, "reza"), hud: hudCarroReza },
  // 8 · "Se alguém perto de você diz que não sabe orar," — café: EU NÃO SEI ORAR…
  { de: D8, fundo: "nenhum", cam: camCafe, cena: (a) => cenaCafe(a, false), hud: hudCafe },
  // 9 · "mostra isso." — o celular com a placa; ela sorri
  { de: D9, flash: false, fundo: "nenhum", cam: camMostra, cena: (a) => cenaCafe(a, true), hud: hudCafe },
  // 10 · "Três palavras bastam." — close do celular: as caixinhas piscam; a câmera entra na tela
  { de: D10, flash: false, fundo: "nenhum", cam: camTela, cena: cenaTela },
  // 11 · loop — corte seco de volta ao QUADRO 0
  { de: D11, fundo: "nenhum", cam: camLoop, cena: cenaLoop, hud: hudLoop },
];
