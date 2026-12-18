// Curto 06 — MÓDULO ITEM 2 / QUARTO: D1 ("Dois: ele não cochila. Você põe a mão na testa do teu filho de madrugada, fica um minuto,
// e o sono vence.") · D2 ("Deus não. Aquele que te guarda não cochila."). Faixa: T.D1 − 0,17 até T.E1 − 0,17. Prefixo de ids: "qt".
// Tudo ancorado na fala (w/T). RITMO CALMO (decupagem, seção RITMO): 5 planos, câmera leve contínua, 1–2 coisas animando por vez,
// letreiro um por vez; tremor/hit-stop/amassa SÓ no "DEUS NÃO.".
//   qt1  "Dois: ele não cochila."  carimbo "2" → rastreador; quarto escuro, a porta abre, a fresta de luz cresce, a mãe entra na ponta
//        dos pés fazendo "shh" e acende o abajur de lua. Letreiro ELE NÃO / COCHILA.
//   qt2  "Você põe a mão na testa do teu filho de madrugada,"  CENA-ÂNCORA: close, o casco pousa na testa ("mão" → "testa"), ele
//        sorri dormindo abraçado no leãozinho, coraçãozinho sobe, câmera desce lenta; "madrugada" = a câmera desliza pro relógio 3:12.
//   qt3  "fica um minuto, e o sono vence."  a mãe na cadeira de balanço olhando o filho; relógio "1 MIN" enche; "sono" = a cabeça pende,
//        sobe (susto), pende de novo e ela apaga ("vence"); Zzz.
//   qt4  "Deus não."  CORTE pra fora: casinha apagada, o anjo de vigia na porta, olhos ARREGALADOS; "não" = HIT: ergue a lanterna
//        (hit-stop + tremor + amassa no letreiro DEUS / NÃO.).
//   qt5  "Aquele que te guarda não cochila."  (mesma cena) a câmera abre: a lua de touca cochila (zzz); o anjo quase boceja, se sacode,
//        pega a caneca, toma um gole e fica firme. Etiqueta SL 121:4, letreiro NÃO COCHILA.
import { React, Easing, T, w, ir, pk, q, Etiqueta, FONTE, COR, VERM, TINTA, VERDE, DOURADO, INICIO, tremor, amassa } from "./comum";
import type { Plano, Pt, Cam } from "./comum";
import {
  QuartoFilho, QFILHO, MaeNaCama, CADEIRA, CasinhaNoite, CASA, LuaRosto, Anjo, ANJO_REF, Lanterna, Caneca, BarracaAnjo, Glow,
  Ovelhinha, NaLuz, Zzz, Coracao, Relogio10, RelogioDigital, Cintila,
} from "./elenco";
import type { ExprAnjo, ExprCasal } from "./elenco";
import { congela } from "../../estilo/dinamica";

// ------------------------------------------------------------------ utilidades
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const f1 = (n: number) => n.toFixed(1);
const io = Easing.inOut(Easing.cubic);
const sai = Easing.out(Easing.cubic);
/** pulso 0→1→0 em volta de t */
const bump = (a: number, t: number, up = 0.1, dn = 0.3) => (a < t - up || a > t + dn ? 0 : a < t ? sai((a - (t - up)) / up) : 1 - io((a - t) / dn));
/** piscada (4 quadros a cada ~3,6 s, defasada por k) */
const pisca = (a: number, k = 0) => (Math.floor((a + 40) * 30) + k * 41) % 109 < 4;
/** sai de cena (encolhe) entre t e t+d */
const some = (a: number, t: number, d = 0.18) => 1 - io(c01((a - t) / d));
/** câmera com tremor */
const camT = (z: number, x: number, y: number, a: number, hits: number[], amp = 14): Cam => {
  const [dx, dy] = tremor(a, hits, amp, 0.4);
  return [z, x - dx / z, y - dy / z];
};
/** Etiqueta usa quadros absolutos do vídeo (o vídeo começa em a = −INICIO) */
const qa = (t: number) => q(t + INICIO);

// ------------------------------------------------------------------ marcas na fala
const D = {
  dois: w("D1", "Dois"), ele: w("D1", "ele"), nao1: w("D1", "não"), cochila1: w("D1", "cochila"),
  voce: w("D1", "Você"), mao: w("D1", "mão"), testa: w("D1", "testa"), filho: w("D1", "filho"), madrugada: w("D1", "madrugada"),
  fica: w("D1", "fica"), um: w("D1", "um"), minuto: w("D1", "minuto"), e: w("D1", "e"), sono: w("D1", "sono"), vence: w("D1", "vence"),
  deus: w("D2", "Deus"), nao2: w("D2", "não"), aquele: w("D2", "Aquele"), guarda: w("D2", "guarda"), nao3: w("D2", "não", 2), cochila2: w("D2", "cochila"),
};
// inícios dos planos
const S1 = T.D1 - 0.17, S2 = D.voce - 0.08, S3 = D.fica - 0.06, S4 = D.deus - 0.07, S5 = D.aquele - 0.06;
const FIM = T.E1 - 0.17;
/** o único golpe do módulo */
const HIT = D.nao2;

// ------------------------------------------------------------------ rastreador "1 · 2 · 3" (hud, canto superior esquerdo, abaixo de y 260)
const SLOT_X = [118, 195, 272], SLOT_Y = 330;
const VOO = 0.5, CHEGA = 0.78; // o carimbo "2" fica VOO s e chega ao rastreador em CHEGA s
const ACENDE2 = D.dois + CHEGA;

const Visto: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M-12 0 L-3 9 L13 -9" stroke={TINTA} strokeWidth={9} />
    <path d="M-12 0 L-3 9 L13 -9" stroke="#fffaf0" strokeWidth={4.4} />
  </g>
);

const Rastreador: React.FC<{ a: number }> = ({ a }) => (
  <g transform="translate(195 330) rotate(-2) translate(-195 -330)" filter="url(#tintaFixa)">
    <path d="M58 286 L332 280 L336 376 L62 382 Z" fill={TINTA} opacity={0.22} transform="translate(6 9)" />
    <path d="M58 286 L332 280 L336 376 L62 382 Z" fill={COR.papelClaro} stroke={TINTA} strokeWidth={5} strokeLinejoin="round" />
    {[156.5, 233.5].map((x) => <circle key={x} cx={x} cy={SLOT_Y} r={5.5} fill={TINTA} />)}
    {SLOT_X.map((x, i) => {
      const feito = i === 0;
      const ativo = i === 1 && a >= ACENDE2;
      // a carta "2" balança esperando até o carimbo chegar
      const espera = i === 1 && !ativo ? Math.sin(a * 7) * 7 : 0;
      const pop = ativo ? 0.6 + 0.4 * pk(a, ACENDE2, 0.4) : 1;
      const pul = ativo ? 1.12 + 0.05 * Math.sin(a * 6) : 1;
      const fundo = feito ? VERDE : ativo ? VERM : "#e6d7b8";
      const corN = feito || ativo ? "#fffaf0" : "#a8977a";
      return (
        <g key={i} transform={`translate(${x} ${SLOT_Y}) rotate(${f1(espera)}) scale(${f1(pop * pul)})`}>
          {ativo && <circle r={40 + 4 * Math.sin(a * 6)} fill="none" stroke={DOURADO} strokeWidth={6} opacity={0.75} />}
          <circle r={30} fill={fundo} stroke={TINTA} strokeWidth={4.5} />
          <text y={17} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={48} fill={corN}>{i + 1}</text>
          {feito && <g transform="translate(22 -22)"><circle r={13} fill={VERDE} stroke={TINTA} strokeWidth={3} /><Visto s={0.75} /></g>}
        </g>
      );
    })}
  </g>
);

/** carimbo grande "2": cai, amassa e assenta em D.dois; em +VOO voa pro rastreador */
const Carimbo2: React.FC<{ a: number; x: number; y: number; r?: number; rot?: number }> = ({ a, x, y, r = 140, rot = -10 }) => {
  const t = D.dois;
  if (a < t - 0.14 || a > t + CHEGA) return null;
  const kk = c01((a - (t - 0.14)) / 0.5);
  const s0 = kk < 0.28 ? mix(2.2, 0.9, (kk / 0.28) ** 2) : kk < 0.6 ? mix(0.9, 1.05, (kk - 0.28) / 0.32) : mix(1.05, 1, (kk - 0.6) / 0.4);
  const sq = 0.12 * Math.sin(Math.PI * c01((kk - 0.26) / 0.3));
  const v = io(c01((a - t - VOO) / (CHEGA - VOO)));
  const tx = mix(x, SLOT_X[1], v), ty = mix(y, SLOT_Y, v) - Math.sin(v * Math.PI) * 110;
  const s = s0 * mix(1, 30 / r, v);
  const op = c01(kk * 4) * (v > 0.92 ? 1 - (v - 0.92) / 0.08 : 1);
  return (
    <g transform={`translate(${f1(tx)} ${f1(ty)}) rotate(${f1(rot * (1 - v))}) scale(${f1(s * (1 + sq))} ${f1(s * (1 - sq))})`} opacity={op} filter="url(#tintaFixa)">
      <circle r={r} fill="#fffaf0" opacity={0.9} />
      <circle r={r} fill="none" stroke={VERM} strokeWidth={14} />
      <circle r={r - 22} fill="none" stroke={VERM} strokeWidth={5} />
      <text y={r * 0.46} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={r * 1.3} fill={VERM}>2</text>
      {[0, 1, 2, 3, 4].map((i) => {
        const g = -Math.PI / 2 + (i - 2) * 0.42;
        return <g key={i} transform={`translate(${f1(Math.cos(g) * (r - 11))} ${f1(Math.sin(g) * (r - 11))})`}><Cintila r={9} cor={VERM} /></g>;
      })}
    </g>
  );
};

// ------------------------------------------------------------------ letreiro de papel (linhas de partes coloridas; ks = entrada de cada linha)
type Parte = { t: string; cor?: string };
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
              {l.map((p, j) => <tspan key={j} fill={p.cor ?? TINTA}>{p.t}</tspan>)}
            </text>
          </g>
        );
      })}
    </g>
  );
};

// ================================================================== qt1 — "Dois: ele não cochila."
const PORTA_ABRE = [S1 + 0.05, D.dois + 0.4] as const; // a porta abre (fresta → aberta)
const ESPIA = D.dois + 0.18; // a mãe aparece no vão da porta
const ANDA = [D.ele - 0.25, D.cochila1 + 0.1] as const; // ponta dos pés até o criado-mudo
const ALCANCA = D.cochila1 + 0.12; // estica o casco até o pé do abajur
const LIGA = D.cochila1 + 0.4; // o abajur de lua acende
// pés em y 1300: ela passa ATRÁS da cadeira de balanço (que esconde as pernas) e sai na frente do criado-mudo
const M1 = { x0: 150, x1: 440, y: 1300, s: 1.5 }; // para entre o criado-mudo e a cama (a cabeceira esconde as pernas)
const ABAJUR_LUA: Pt = [QFILHO.abajur[0] - 14, QFILHO.abajur[1] - 122];
/** onde o casco aperta (haste do abajur) */
const ABAJUR_BOTAO: Pt = [QFILHO.abajur[0] + 4, QFILHO.abajur[1] - 40];

/** luz do quarto no plano 1: escuro → abajur quando ela acende */
const luzQ1 = (a: number) => ir(a, LIGA, LIGA + 0.25, 0, 1, io);

const MaeEntrando: React.FC<{ a: number }> = ({ a }) => {
  if (a < ESPIA - 0.05) return null;
  const kE = ir(a, ESPIA - 0.05, ESPIA + 0.3, 0, 1, sai); // desliza pra dentro do vão
  const kA = ir(a, ANDA[0], ANDA[1], 0, 1, (x) => x);
  const passos = kA * 3; // três passinhos
  const x = mix(M1.x0 - 70, M1.x0, kE) + (M1.x1 - M1.x0) * io(kA);
  const andando = kA > 0 && kA < 1;
  const bob = andando ? -16 * Math.abs(Math.sin(passos * Math.PI)) : 0;
  const balanca = andando ? 3.5 * Math.sin(passos * Math.PI) : 0;
  const tAlc = ir(a, ALCANCA, LIGA, 0, 1, io);
  const alvo: Pt = [(ABAJUR_BOTAO[0] - M1.x1) / M1.s, (ABAJUR_BOTAO[1] - M1.y) / M1.s];
  const maoD: Pt = [16, -160]; // "shh"
  const solta: Pt = [-76, -104];
  const maoE: Pt = [mix(solta[0], alvo[0], tAlc), mix(solta[1], alvo[1], tAlc)];
  const incl = a < ANDA[0] ? mix(-12, -4, kE) : -4 + balanca;
  const expr: ExprCasal = a > LIGA + 0.05 ? "feliz" : "doce";
  return (
    <NaLuz id="qtM1" luz="escuro" para="abajur" k={luzQ1(a)} forca={0.6}>
      <g transform={`translate(${f1(x)} ${f1(M1.y + bob)}) rotate(${f1(balanca * 0.6)}) scale(${M1.s})`} filter="url(#t2)">
        <Ovelhinha id="qtM1o" expr={expr} incl={incl} vira={0.35} olhar={[4, 1]} maoD={maoD} maoE={maoE} piscar={pisca(a, 2)} />
      </g>
    </NaLuz>
  );
};

const cenaPorta = (a: number) => {
  const porta = mix(0.12, 0.85, ir(a, PORTA_ABRE[0], PORTA_ABRE[1], 0, 1, io));
  const k = luzQ1(a);
  return (
    <g>
      <QuartoFilho id="qtQ1" a={a} luz="escuro" para="abajur" k={k} aceso={k} porta={porta} filho={{ expr: "dorme" }}
        atrasDaCama={<MaeEntrando a={a} />}
        naFrente={
          <g>
            {/* estalinho de luz quando o abajur acende */}
            {a > LIGA - 0.02 && a < LIGA + 0.6 && (
              <g transform={`translate(${ABAJUR_LUA[0] + 30} ${ABAJUR_LUA[1] - 40}) rotate(${f1(a * 80)})`} opacity={1 - c01((a - LIGA) / 0.6)}>
                <Cintila r={34 + 30 * c01((a - LIGA) / 0.3)} cor="#fff3c4" />
              </g>
            )}
          </g>
        } />
    </g>
  );
};
const hudPorta = (a: number) => (
  <g>
    <Rastreador a={a} />
    <Carimbo2 a={a} x={540} y={720} r={140} rot={-10} />
    <Letreiro y={560} tam={108} linhas={[[{ t: "ELE NÃO" }], [{ t: "COCHILA", cor: VERM }]]} ks={[pk(a, D.ele - 0.06, 0.32), pk(a, D.cochila1 - 0.08, 0.32)]} />
  </g>
);
const camPorta: Plano["cam"] = (a) => [ir(a, S1, S2, 1.06, 1.13), ir(a, S1, S2, 470, 430), ir(a, S1, S2, 1060, 1080)];

// ================================================================== qt2 — "Você põe a mão na testa do teu filho de madrugada,"
const POE = [D.mao - 0.06, D.testa + 0.02] as const; // o casco vai da beira da cama até a testa
const SONHA = D.testa + 0.14; // ele sorri dormindo
const CORACAO = D.testa + 0.12;
const RELOGIO: Pt = [404, QFILHO.criado[1] - 200]; // em cima do criado-mudo, na frente do pé do abajur

const CoracaoSobe: React.FC<{ a: number }> = ({ a }) => {
  const u = c01((a - CORACAO) / 1.25);
  if (a < CORACAO || u >= 1) return null;
  const x = QFILHO.testa[0] + 40 + Math.sin(u * 7) * 14, y = QFILHO.testa[1] - 40 - u * 230;
  const s = 0.55 * pk(a, CORACAO, 0.3) * (1 + 0.06 * Math.sin(a * 12));
  return (
    <g opacity={u > 0.75 ? 1 - (u - 0.75) / 0.25 : 1}>
      <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(Math.sin(u * 5) * 8)}) scale(${f1(s)})`}><Coracao /></g>
      <g transform={`translate(${f1(x - 54)} ${f1(y + 40 + u * 40)}) scale(${f1(0.28 * c01((a - CORACAO - 0.25) * 3))})`} opacity={0.85}><Coracao /></g>
    </g>
  );
};

const cenaTesta = (a: number) => {
  const mao = ir(a, POE[0], POE[1], 0, 1, io);
  const relK = pk(a, D.madrugada - 0.05, 0.32);
  return (
    <QuartoFilho id="qtQ2" a={a} luz="abajur" porta={0.85} filho={{ expr: a < SONHA ? "dorme" : "sonho" }}
      atrasDaCama={<MaeNaCama id="qtM2" camada="corpo" luz="abajur" mao={mao} expr="doce" />}
      sobreFilho={<MaeNaCama id="qtM2" camada="bracos" luz="abajur" mao={mao} expr="doce" />}
      naFrente={
        <g>
          <CoracaoSobe a={a} />
          {/* relógio de madrugada no criado-mudo */}
          {relK > 0.001 && (
            <g>
              <Glow id="qtRelG" cx={RELOGIO[0]} cy={RELOGIO[1] - 30} rx={110} ry={70} cor="#ff8a5a" op={0.35 * c01(relK)} />
              <g transform={`translate(${RELOGIO[0]} ${RELOGIO[1]}) scale(${f1(relK)})`} filter="url(#t2)">
                <RelogioDigital txt="3:12" w={112} cor="#ff7a4f" />
              </g>
            </g>
          )}
        </g>
      } />
  );
};
const hudTesta = (a: number) => <Rastreador a={a} />;
const camTesta: Plano["cam"] = (a) => {
  const z = ir(a, S2, S3, 2.3, 2.45);
  const pan = ir(a, D.madrugada - 0.1, D.madrugada + 0.45, 0, 1, io);
  return [z, mix(ir(a, S2, D.madrugada, 650, 636), 520, pan), mix(ir(a, S2, D.madrugada, 1130, 1185), 1150, pan)];
};

// ================================================================== qt3 — "fica um minuto, e o sono vence."
const PENDE1 = D.e + 0.02, SOBE = D.sono + 0.12, PENDE2 = D.vence + 0.02, APAGA = D.vence + 0.2;
const inclMae = (a: number) => {
  if (a < PENDE1) return 3 + 1.5 * Math.sin(a * 1.6);
  if (a < SOBE) return mix(3, 20, io(c01((a - PENDE1) / (SOBE - PENDE1))));
  if (a < PENDE2) return mix(20, 2, sai(c01((a - SOBE) / 0.1)));
  return mix(2, 22, io(c01((a - PENDE2) / 0.35)));
};
const cenaCadeira = (a: number) => {
  const expr: ExprCasal = a < PENDE1 ? "feliz" : a < SOBE ? "sono" : a < PENDE2 ? "surpresa" : a < APAGA ? "sono" : "dorme";
  const embala = 0.32 * Math.sin((a - S3) * 2.4) * (a < APAGA ? 1 : mix(1, 0.4, c01((a - APAGA) / 0.6)));
  const susto = a > SOBE && a < SOBE + 0.22;
  // a mãe vai POR CIMA da cadeira (mesmo balanço), com tinta própria mais leve: dentro da cadeira a luz do abajur
  // pesa demais e a lã fica marrom
  const mae = (
    <NaLuz id="qtM3" luz="abajur" forca={0.62}>
      <g transform={`translate(${QFILHO.cadeira[0]} ${QFILHO.cadeira[1]}) rotate(${f1(embala * 7)}) translate(${CADEIRA.sentado[0]} ${CADEIRA.sentado[1]}) scale(1.35)`} filter="url(#t2)">
        <Ovelhinha id="qtM3o" pose="sentado" expr={expr} incl={inclMae(a)} vira={0.32} olhar={a < PENDE1 ? [5, 2] : [0, 0]}
          maoE={[-30, -60]} maoD={[30, -56]} orelha={a > PENDE1 && !susto ? 0.4 : 0} reacao={susto} piscar={a < PENDE1 && pisca(a, 3)} />
      </g>
    </NaLuz>
  );
  const zK = c01((a - APAGA - 0.05) / 0.3);
  return (
    <QuartoFilho id="qtQ3" a={a} luz="abajur" porta={0.85} filho={{ expr: "sonho" }} balanca={embala}
      naFrente={<>{mae}{zK > 0 && <g transform={`translate(${QFILHO.cadeira[0] + 90} ${QFILHO.cadeira[1] - 420})`} opacity={zK}><Zzz a={a} s={1.8} cor="#ffffff" /></g>}</>} />
  );
};
const hudCadeira = (a: number) => {
  const k = pk(a, D.um - 0.06, 0.34) * some(a, D.sono - 0.05, 0.22);
  const enche = ir(a, D.um, D.minuto + 0.55, 0, 1, (x) => x);
  return (
    <g>
      <Rastreador a={a} />
      {k > 0.001 && (
        <g transform={`translate(800 560) rotate(${f1(6 + 3 * Math.sin(a * 3))}) scale(${f1(1.08 * k)})`} filter="url(#t2)">
          <Relogio10 txt="1" sub="MIN" k={enche} a={a} />
        </g>
      )}
    </g>
  );
};
const camCadeira: Plano["cam"] = (a) => {
  const z = ir(a, S3, S4, 1.64, 1.78) + 0.03 * bump(a, PENDE2, 0.05, 0.4);
  return [z, ir(a, S3, S4, 330, 300), 1340];
};

// ================================================================== qt4/qt5 — "Deus não. Aquele que te guarda não cochila." (fora)
const LUA: Pt = [790, 800]; // a lua de touca, logo acima do telhado (entre a chaminé e a árvore)
/** anjo um pouco maior que na folha (0,6) pra ler a expressão no celular */
const ESC_ANJO = 0.72;
const ABAIXA = S5 + 0.05; // abaixa a lanterna
const BOCEJA = [D.guarda - 0.32, D.guarda + 0.22] as const;
const SACODE = [D.guarda + 0.22, D.nao3 + 0.02] as const;
const PEGA = [D.nao3, D.nao3 + 0.16] as const; // a mão desce até a caneca no chão
const GOLE = [D.nao3 + 0.16, D.cochila2 + 0.6] as const;
const FIRME = D.cochila2 + 0.62;
const CANECA_CHAO: Pt = [-104, -6];

const AnjoVigia: React.FC<{ a: number }> = ({ a }) => {
  const sd = ANJO_REF.sentadoDesce;
  const M = ANJO_REF.maos;
  const sent = (p: Pt): Pt => [p[0], p[1] + sd];
  // lanterna: segura do lado → no "não" ergue (alto) → abaixa no plano 5
  const ergue = a < HIT ? ir(a, HIT - 0.12, HIT, 0, 0.25) : a < ABAIXA ? 1 : 1 - ir(a, ABAIXA, ABAIXA + 0.35, 0, 1, io);
  const ergueA = a >= HIT && a < HIT + 0.2 ? mix(0.25, 1, sai(c01((a - HIT) / 0.12))) : ergue;
  const maoD: Pt = [M.lanterna[1][0], mix(M.lanterna[1][1], M.lanternaAlto[1][1], ergueA) + sd];
  // mão esquerda: parado → boceja → (sacode) → pega a caneca → gole → segura no peito
  const parado = sent(M.parado[0]), boc = sent(M.boceja[0]), gole = sent(M.gole[0]), peito = sent(M.caneca[0]);
  let maoE: Pt = parado;
  if (a >= BOCEJA[0] && a < SACODE[0]) maoE = boc.map((v, i) => mix(parado[i], v, io(c01((a - BOCEJA[0]) / 0.16)))) as Pt;
  else if (a >= SACODE[0] && a < PEGA[0]) maoE = boc.map((v, i) => mix(v, parado[i], io(c01((a - SACODE[0]) / 0.14)))) as Pt;
  else if (a >= PEGA[0] && a < PEGA[1]) maoE = parado.map((v, i) => mix(v, CANECA_CHAO[i] + (i ? -14 : 8), io(c01((a - PEGA[0]) / (PEGA[1] - PEGA[0]))))) as Pt;
  else if (a >= GOLE[0] && a < GOLE[1]) {
    const u = io(c01((a - GOLE[0]) / 0.2));
    maoE = [mix(CANECA_CHAO[0] + 8, gole[0], u), mix(CANECA_CHAO[1] - 14, gole[1], u)];
  } else if (a >= GOLE[1]) maoE = gole.map((v, i) => mix(v, peito[i], io(c01((a - GOLE[1]) / 0.2)))) as Pt;
  const comCaneca = a >= PEGA[1];
  // expressão
  let expr: ExprAnjo = a < HIT ? "atento" : "arregalado";
  if (a >= ABAIXA + 0.2) expr = "atento";
  if (a >= BOCEJA[0] + 0.05 && a < SACODE[0]) expr = "boceja";
  if (a >= SACODE[0] && a < GOLE[0]) expr = "arregalado";
  if (a >= GOLE[0] + 0.15 && a < GOLE[1]) expr = "pisca";
  if (a >= GOLE[1]) expr = "firme";
  const sac = a >= SACODE[0] && a < SACODE[0] + 0.45 ? Math.sin((a - SACODE[0]) * 46) * 0.45 * (1 - (a - SACODE[0]) / 0.45) : 0;
  const inclB = a >= BOCEJA[0] && a < SACODE[0] ? 8 * io(c01((a - BOCEJA[0]) / 0.25)) : 0;
  const acena = a >= FIRME ? 3 * Math.sin(Math.PI * c01((a - FIRME) / 0.35)) : 0;
  const [sx, sy] = amassa(a, [HIT, SACODE[0]], 0.08, 0.34);
  const reacao = (a > HIT && a < HIT + 0.45) || (a > SACODE[0] && a < SACODE[0] + 0.45);
  const brilho = 0.35 + 0.5 * bump(a, HIT, 0.04, 0.6);
  return (
    <g transform={`translate(${CASA.anjoPorta[0]} ${CASA.anjoPorta[1]}) scale(${ESC_ANJO})`} filter="url(#t2)">
      {!comCaneca && <g transform={`translate(${CANECA_CHAO[0]} ${CANECA_CHAO[1]})`}><Caneca a={a} espelha /></g>}
      <g transform={`scale(${f1(sx)} ${f1(sy)})`}>
        <Anjo id="qtAnjo" pose="sentado" a={a} expr={expr} vira={sac} incl={inclB + acena} reacao={reacao} brilho={brilho}
          maoD={maoD} objD={<Lanterna a={a} brilho={220 + 120 * bump(a, HIT, 0.04, 0.8)} id="qtLan" />}
          maoE={maoE} objE={comCaneca ? <Caneca a={a} espelha rot={a >= GOLE[0] && a < GOLE[1] ? -30 * io(c01((a - GOLE[0]) / 0.2)) : 0} /> : undefined} />
      </g>
    </g>
  );
};

const cenaFora = (a: number) => {
  const aa = congela(a, [HIT], 3);
  const lua = (
    <g transform={`translate(${LUA[0]} ${f1(LUA[1] + 4 * Math.sin(a * 1.3))}) rotate(${f1(4 * Math.sin(a * 0.9))})`}>
      <Glow id="qtLuaG" cx={0} cy={0} rx={190} cor="#dfe6ff" op={0.35} />
      <g filter="url(#t2)"><LuaRosto r={84} rosto="dorme" touca a={a} /></g>
    </g>
  );
  return (
    <CasinhaNoite id="qtCN" a={a} janelas={[0, 0, 0]} porta={0} luaK={1.3} luaRosto="nenhum" noCeu={lua}
      noQuintal={
        <g>
          <AnjoVigia a={aa} />
          <g transform={`translate(${CASA.quintal[0]} ${CASA.quintal[1]}) scale(${CASA.escalaBarraca})`} filter="url(#t2)">
            <BarracaAnjo monta={1} luz={1} lanterna={1} a={a} id="qtBq" />
          </g>
        </g>
      }
      naFrente={a > S5 + 0.1 ? <g transform={`translate(${LUA[0] - 26} ${LUA[1] - 70})`} opacity={c01((a - S5 - 0.1) / 0.3)}><Zzz a={a} s={1.05} cor="#e6eeff" /></g> : null} />
  );
};
const hudFora = (a: number) => {
  const [sx, sy] = amassa(a, [HIT], 0.2, 0.34);
  const kDeus = pk(a, D.deus - 0.06, 0.32) * some(a, D.aquele + 0.42, 0.2);
  return (
    <g>
      <Rastreador a={a} />
      <Letreiro x={600} y={450} tam={118} linhas={[[{ t: "DEUS" }], [{ t: "NÃO.", cor: VERM }]]} ks={[kDeus, pk(a, HIT - 0.06, 0.3) * some(a, D.aquele + 0.42, 0.2)]} sq={[sx, sy]} />
      {a >= S5 && <Etiqueta texto="SL 121:4" de={qa(D.guarda - 0.06)} x={880} y={1060} tam={60} rot={-3} />}
      <Letreiro x={450} y={800} tam={98} linhas={[[{ t: "NÃO " }, { t: "COCHILA", cor: VERM }]]} ks={[pk(a, D.nao3 - 0.08, 0.32)]} />
    </g>
  );
};
// qt4: perto do anjo (a casa e a lua por cima, fora do quadro); qt5: abre pra mostrar a lua cochilando
const camFora4: Plano["cam"] = (a) => camT(ir(a, S4, S5, 2.06, 2.14) + 0.07 * bump(a, HIT, 0.04, 0.45), 630, 1200, a, [HIT], 18);
const camFora5: Plano["cam"] = (a) => {
  const u = ir(a, S5, S5 + 0.85, 0, 1, io);
  return [mix(2.14, 1.68, u) + ir(a, S5 + 0.85, FIM, 0, 0.04), mix(630, 680, u), mix(1200, 1040, u)];
};

// ================================================================== planos
export const PLANOS_QUARTO: Plano[] = [
  { de: S1, cena: cenaPorta, hud: hudPorta, cam: camPorta },
  { de: S2, flash: false, cena: cenaTesta, hud: hudTesta, cam: camTesta },
  { de: S3, flash: false, cena: cenaCadeira, hud: hudCadeira, cam: camCadeira },
  { de: S4, cena: cenaFora, hud: hudFora, cam: camFora4 },
  { de: S5, flash: false, cena: cenaFora, hud: hudFora, cam: camFora5 },
];

