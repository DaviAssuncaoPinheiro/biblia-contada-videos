// Curto 07 — MÓDULO ITEM 1 (a conta): A1 ("Um: Deus não tá te cobrando. Três da manhã, a conta na mesa, e você fazendo a lista
// do que errou.") · A2 ("A Bíblia diz: ele não nos trata segundo os nossos pecados."). Faixa: T.A1 − 0,17 até T.C1 − 0,17. ids "i7".
// Tudo ancorado na fala (w/T). RITMO CALMO: 5 planos, 1–2 coisas animando por vez, letreiro um por vez; tremor SÓ no "não" do Sl 103 (leve).
// A cozinha é a do gancho (CozinhaMadrugada dentro de translate(0, DY_COZ)), madrugada (luz baixa) até o "não", depois esquenta.
//   i1  "Um: Deus não tá te cobrando."  carimbo "1" cai e voa pro slot 1; o envelope enorme "COBRANÇA / DE: DEUS" sai da cabeça do
//       Carneiro e paira em cima dele (é o que ele imagina); "não" = X vermelho; "cobrando" = o envelope murcha e cai.
//       Letreiro DEUS NÃO TÁ / TE COBRANDO.
//   i2  "Três da manhã, a conta na mesa,"  close no relógio 3:00 (ponteiro dos segundos andando); a câmera desce pela janela até a mesa
//       (exame, caneca fria) e corre pra esquerda até a CONTA, que leva o carimbo VENCIDA em "mesa".
//   i3  "e você fazendo a lista do que errou."  ele pega o lápis e escreve; a LISTA desenrola da mesa até o chão; em "errou" a
//       nuvenzinha de castigo volta pequenininha em cima da cabeça. Letreiro A LISTA DO / QUE ERROU.
//   i4  "A Bíblia diz: ele não nos trata segundo os nossos"  close na lista: a Bíblia dourada abre em cima dela (etiqueta SL 103:10);
//       "não" = HIT suave: luz dourada, câmera recua com tremor leve, os itens viram cintilas que sobem, a lista se enrola de volta,
//       a nuvenzinha se desfaz e a cozinha esquenta; a Bíblia sobe e vira luz. Letreiro ELE NÃO NOS TRATA / SEGUNDO OS PECADOS.
//   i5  "pecados."  mais perto dele: os ombros caem de alívio, ele sorri e olha pra cima seguindo as cintilas; a câmera abre devagar
//       (saída pro CTA, céu noturno).
import { React, Easing, T, w, ir, pk, q, Etiqueta, FONTE, COR, VERM, TINTA, DOURADO, INICIO, tremor, DY_COZ } from "./comum";
import type { Plano, Pt, Cam } from "./comum";
import {
  CozinhaMadrugada, CarneiroNaMesa, COZ, carneiroTela, NuvemCastigo, ContaPapel, ExameEnvelope, CanecaCozinha, ListaErros,
  EnvelopeCobranca, BibliaDourada, LuzDeus, Cintila, Glow,
} from "./elenco";
import type { ExprCasal } from "./elenco";

// ------------------------------------------------------------------ utilidades
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const f1 = (n: number) => n.toFixed(1);
const io = Easing.inOut(Easing.cubic);
const sai = Easing.out(Easing.cubic);
const volta = Easing.out(Easing.back(1.6));
/** pulso 0→1→0 em volta de t */
const bump = (a: number, t: number, up = 0.08, dn = 0.3) => (a < t - up || a > t + dn ? 0 : a < t ? sai((a - (t - up)) / up) : 1 - io((a - t) / dn));
/** Etiqueta usa quadros absolutos do vídeo (o vídeo começa em a = −INICIO) */
const qa = (t: number) => q(t + INICIO);
const at = (p: Pt, el: React.ReactNode, s = 1, rot = 0) => <g transform={`translate(${f1(p[0])} ${f1(p[1])}) rotate(${f1(rot)}) scale(${f1(s)})`}>{el}</g>;
/** câmera com tremor */
const camT = (z: number, x: number, y: number, a: number, hits: number[], amp = 8): Cam => {
  const [dx, dy] = tremor(a, hits, amp, 0.4);
  return [z, x - dx / z, y - dy / z];
};
/** ponto da cozinha (coordenadas COZ) → cena (a cozinha fica em translate(0, DY_COZ)) */
const cz = (p: Pt): Pt => [p[0], p[1] + DY_COZ];

// ------------------------------------------------------------------ marcas na fala
const A = {
  um: w("A1", "Um"), deus: w("A1", "Deus"), nao1: w("A1", "não"), cobrando: w("A1", "cobrando"),
  tres: w("A1", "Três"), manha: w("A1", "manhã"), conta: w("A1", "conta"), mesa: w("A1", "mesa"),
  e: w("A1", "e"), voce: w("A1", "você"), fazendo: w("A1", "fazendo"), lista: w("A1", "lista"), errou: w("A1", "errou"),
  biblia: w("A2", "Bíblia"), diz: w("A2", "diz"), ele: w("A2", "ele"), nao2: w("A2", "não"), trata: w("A2", "trata"),
  segundo: w("A2", "segundo"), nossos: w("A2", "nossos"), pecados: w("A2", "pecados"),
};
// inícios dos planos
const S1 = T.A1 - 0.17, S2 = A.tres - 0.08, S3 = A.e - 0.06, S4 = T.A2 - 0.06, S5 = A.pecados - 0.1;
const FIM = T.C1 - 0.17;
/** o único golpe do módulo (suave) */
const HIT = A.nao2;

// ------------------------------------------------------------------ rastreador "1 · 2 · 3" (igual ao curto 06; slot 3 = balão de Jesus, apagado)
const SLOT_X = [118, 195, 272], SLOT_Y = 330;
const VOO = 0.5, CHEGA = 0.78; // o carimbo "1" fica VOO s e chega ao rastreador em CHEGA s
const ACENDE1 = A.um + CHEGA;

/** balãozinho de fala com auréola (a carta 3 do gancho), apagado: ainda não chegou a vez dele */
const BalaoApagado: React.FC<{ a: number }> = ({ a }) => (
  <g transform={`scale(0.82) rotate(${f1(2 * Math.sin(a * 2))})`} opacity={0.85}>
    <ellipse cx={0} cy={-31} rx={17} ry={6} fill="none" stroke="#a8977a" strokeWidth={6} />
    <ellipse cx={0} cy={-31} rx={17} ry={6} fill="none" stroke="#e3cf98" strokeWidth={3} />
    <path d="M-20 -10 C-20 -24 20 -24 20 -10 L20 3 C20 13 12 15 2 15 L-6 15 L-15 25 L-12 14 C-18 12 -20 8 -20 3 Z" fill="#f3ead6" stroke="#a8977a" strokeWidth={3.4} strokeLinejoin="round" />
    {[-9, 0, 9].map((x) => <circle key={x} cx={x} cy={-3} r={3.2} fill="#b9a988" />)}
  </g>
);

const Rastreador: React.FC<{ a: number }> = ({ a }) => (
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
      const corN = ativo ? "#fffaf0" : "#a8977a";
      return (
        <g key={i} transform={`translate(${x} ${SLOT_Y}) rotate(${f1(espera)}) scale(${f1(pop * pul)})`}>
          {ativo && <circle r={40 + 4 * Math.sin(a * 6)} fill="none" stroke={DOURADO} strokeWidth={6} opacity={0.75} />}
          <circle r={30} fill={fundo} stroke={TINTA} strokeWidth={4.5} />
          {i < 2 ? <text y={17} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={48} fill={corN}>{i + 1}</text> : <BalaoApagado a={a} />}
        </g>
      );
    })}
    {/* faísca quando o 1 acende */}
    {a > ACENDE1 && a < ACENDE1 + 0.5 && [0, 1, 2, 3, 4].map((i) => {
      const t = c01((a - ACENDE1) / 0.5), g = -Math.PI / 2 + (i - 2) * 0.62;
      return <g key={i} transform={`translate(${f1(SLOT_X[0] + Math.cos(g) * (40 + 38 * t))} ${f1(SLOT_Y + Math.sin(g) * (40 + 38 * t))})`} opacity={1 - t}><Cintila r={9} cor={DOURADO} /></g>;
    })}
  </g>
);

/** carimbo grande "1": cai, amassa e assenta em A.um; em +VOO voa pro rastreador */
const Carimbo1: React.FC<{ a: number; x: number; y: number; r?: number; rot?: number }> = ({ a, x, y, r = 140, rot = -10 }) => {
  const t = A.um;
  if (a < t - 0.14 || a > t + CHEGA) return null;
  const kk = c01((a - (t - 0.14)) / 0.5);
  const s0 = kk < 0.28 ? mix(2.2, 0.9, (kk / 0.28) ** 2) : kk < 0.6 ? mix(0.9, 1.05, (kk - 0.28) / 0.32) : mix(1.05, 1, (kk - 0.6) / 0.4);
  const sq = 0.12 * Math.sin(Math.PI * c01((kk - 0.26) / 0.3));
  const v = io(c01((a - t - VOO) / (CHEGA - VOO)));
  const tx = mix(x, SLOT_X[0], v), ty = mix(y, SLOT_Y, v) - Math.sin(v * Math.PI) * 110;
  const s = s0 * mix(1, 30 / r, v);
  const op = c01(kk * 4) * (v > 0.92 ? 1 - (v - 0.92) / 0.08 : 1);
  return (
    <g transform={`translate(${f1(tx)} ${f1(ty)}) rotate(${f1(rot * (1 - v))}) scale(${f1(s * (1 + sq))} ${f1(s * (1 - sq))})`} opacity={op} filter="url(#tintaFixa)">
      <circle r={r} fill="#fffaf0" opacity={0.9} />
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
/** altura (centro) dos letreiros do módulo */
const LY = 450, LX = 600;

// ------------------------------------------------------------------ a cozinha (mesmo enquadramento base do gancho)
const M = COZ.naMesa;
const ITENS = ["gritei", "não orei", "faltei no culto", "fui orgulhoso", "menti", "desisti", "reclamei", "duvidei"];
/** luz da cozinha: madrugada até o "não" do Sl 103, depois esquenta (meia-luz) */
const luzDe = (a: number) => ir(a, HIT, HIT + 0.9, 0.12, 0.55, io);

/** conta (VENCIDA), envelope do exame e a caneca fria, no lugar de sempre na mesa */
const NaMesa: React.FC<{ a: number; kVenc?: number }> = ({ a, kVenc = 1 }) => (
  <g>
    {at([M.conta[0], M.conta[1] - 30], <ContaPapel carimbo="VENCIDA" k={kVenc} a={a} rot={-8} id="i7conta" />, 0.62)}
    {at([M.exame[0], M.exame[1] - 20], <ExameEnvelope rot={6} />, 0.6)}
    {at([M.caneca[0], M.caneca[1]], <CanecaCozinha a={a} quente={0} />, 0.8)}
  </g>
);

type CarP = Omit<React.ComponentProps<typeof CarneiroNaMesa>, "id" | "a" | "luz">;
/** cozinha completa: fundo → Carneiro + mesa → luz; `frente` por cima de tudo (coordenadas COZ, já dentro do DY_COZ) */
const Cozinha: React.FC<{ a: number; luz: number; car: CarP; min?: number; frente?: React.ReactNode; kVenc?: number; sobreMesa?: React.ReactNode; dy?: number }> = ({ a, luz, car, min = 0, frente, kVenc, sobreMesa, dy = 0 }) => (
  <g transform={`translate(0 ${DY_COZ + dy})`}>
    <CozinhaMadrugada a={a} luz={luz} parte="fundo" min={min} id="i7cz" />
    <CarneiroNaMesa id="i7car" a={a} luz={luz} naMesa={<NaMesa a={a} kVenc={kVenc} />} sobreMesa={sobreMesa} {...car} />
    <CozinhaMadrugada a={a} luz={luz} parte="luz" min={min} id="i7cz" />
    {frente}
  </g>
);

/** relógio: 3:00 e um pouquinho (o minuto anda devagar no módulo inteiro) */
const minDe = (a: number) => ir(a, S1, FIM, 0, 6, (x) => x);

// ================================================================== i1 — "Um: Deus não tá te cobrando."
const ENV_SAI = A.deus - 0.1; // o envelope sai da cabeça dele
const ENV_X = [A.nao1 - 0.02, A.nao1 + 0.32] as const; // os dois riscos do X
const ENV_MURCHA = [A.cobrando + 0.05, A.cobrando + 0.75] as const;
const ENV_P: Pt = [540, 512]; // centro do envelope (COZ), acima da cabeça dele (topo 692)
/** no plano 1 a cozinha desce um pouco mais (o envelope enorme cabe entre o letreiro e a cabeça dele) */
const DY1 = 100;

const Envelope: React.FC<{ a: number }> = ({ a }) => {
  if (a < ENV_SAI) return null;
  const k = ir(a, ENV_SAI, ENV_SAI + 0.4, 0, 1, volta);
  const sobe = ir(a, ENV_SAI, ENV_SAI + 0.4, 0, 1, sai);
  const x = ir(a, ENV_X[0], ENV_X[1], 0, 1, (v) => v);
  const m = ir(a, ENV_MURCHA[0], ENV_MURCHA[1], 0, 1, (v) => v);
  const op = 1 - c01((a - ENV_MURCHA[1] + 0.15) / 0.3);
  if (op <= 0) return null;
  const y = mix(COZ.carneiro.topo + 40, ENV_P[1], sobe);
  // treme de leve quando leva o X
  const tr = bump(a, A.nao1 + 0.05, 0.04, 0.3) * Math.sin(a * 70) * 5;
  // aura escura de "imaginação" atrás do envelope
  return (
    <g opacity={f1(op)}>
      <Glow id="i7envG" cx={ENV_P[0]} cy={y} rx={380 * k} ry={260 * k} cor="#3a2f55" op={0.32 * (1 - m)} />
      {at([ENV_P[0] + tr, y], <EnvelopeCobranca de="DEUS" x={x} murcha={m} a={a} id="i7env" />, 0.86 * k, -3)}
    </g>
  );
};

const cenaCobranca = (a: number) => {
  const sobe = ir(a, ENV_SAI, ENV_SAI + 0.45, 0, 1, io);
  let expr: ExprCasal = "triste";
  if (a >= ENV_SAI + 0.1) expr = "medo";
  if (a >= A.nao1 + 0.05) expr = "surpresa";
  if (a >= ENV_MURCHA[1] - 0.1) expr = "doce";
  const reacao = a > A.nao1 && a < A.nao1 + 0.3;
  return (
    <Cozinha a={a} luz={luzDe(a)} min={minDe(a)} dy={DY1}
      car={{ expr, cabecaNasMaos: 1 - 0.85 * sobe, olhaCima: 0.75 * sobe * (1 - ir(a, ENV_MURCHA[0], ENV_MURCHA[1], 0, 0.6)), reacao }}
      frente={<Envelope a={a} />} />
  );
};
const hudCobranca = (a: number) => (
  <g>
    <Letreiro x={LX} y={LY} tam={96} linhas={[[{ t: "DEUS " }, { t: "NÃO", cor: VERM }, { t: " TÁ" }], [{ t: "TE COBRANDO" }]]}
      ks={[pk(a, A.deus - 0.06, 0.32), pk(a, A.cobrando - 0.08, 0.32)]} />
    <Rastreador a={a} />
    <Carimbo1 a={a} x={540} y={760} r={140} rot={-10} />
  </g>
);
const camCobranca: Plano["cam"] = (a) => [ir(a, S1, S2, 1.0, 1.05), 540, 960];

// ================================================================== i2 — "Três da manhã, a conta na mesa,"
const REL = cz(COZ.relogio.c);
const DESCE = [A.manha + 0.12, A.conta - 0.02] as const; // a câmera desce do relógio pra mesa (exame, caneca)
const CORRE = [A.conta + 0.02, A.mesa + 0.12] as const; // corre pra esquerda até a conta
const VENCIDA = A.mesa - 0.12; // o carimbo VENCIDA bate (impacto ≈ +0,55·0,45)

/** ponteiro dos segundos (vermelho), andando aos saltinhos */
const Segundos: React.FC<{ a: number }> = ({ a }) => {
  const passo = 0.25, n = Math.floor((a - S1) / passo), u = c01(((a - S1) % passo) / 0.06);
  const ang = (n + sai(u)) * 12 - 30 + (u < 1 ? 0 : 0);
  const r = COZ.relogio.r * 0.78;
  return (
    <g transform={`translate(${REL[0]} ${REL[1]}) rotate(${f1(ang)})`}>
      <path d={`M0 ${f1(r * 0.22)} L0 ${f1(-r)}`} stroke={TINTA} strokeWidth={6} strokeLinecap="round" />
      <path d={`M0 ${f1(r * 0.22)} L0 ${f1(-r)}`} stroke="#d8402f" strokeWidth={3} strokeLinecap="round" />
      <circle r={5} fill="#d8402f" stroke={TINTA} strokeWidth={2.4} />
    </g>
  );
};
const cenaConta = (a: number) => (
  <Cozinha a={a} luz={luzDe(a)} min={minDe(a)} kVenc={ir(a, VENCIDA, VENCIDA + 0.45, 0, 1, (v) => v)}
    car={{ expr: "triste", cabecaNasMaos: 1 }}
    frente={<g transform={`translate(0 ${-DY_COZ})`}><Segundos a={a} /></g>} />
);
const hudConta = (a: number) => <Rastreador a={a} />;
const camConta: Plano["cam"] = (a) => {
  const d = ir(a, DESCE[0], DESCE[1], 0, 1, io), c = ir(a, CORRE[0], CORRE[1], 0, 1, io);
  // relógio (perto) → mesa inteira com ele (plano médio, lado do exame) → corre pra esquerda até a conta
  const z = mix(ir(a, S2, DESCE[0], 2.35, 2.5), 1.38, d) + ir(a, CORRE[1], S3, 0, 0.07);
  const x = mix(mix(REL[0], 694, d), 391, c);
  const y = mix(REL[1] + 20, 1224, d);
  return [z, x, y];
};

// ================================================================== i3 — "e você fazendo a lista do que errou."
const PEGA = [S3 + 0.02, A.voce + 0.1] as const; // tira a cabeça das mãos e pega o lápis
const ROLA = [A.voce + 0.05, A.errou + 0.35] as const; // a lista desenrola até o chão
const NUVEM = A.errou - 0.04; // a nuvenzinha volta
/** nuvenzinha em cima da cabeça (COZ) */
const NUV: Pt = (() => { const c = carneiroTela([0, -262]); return [c[0], c[1] - 50]; })();

const cenaLista = (a: number) => {
  const pega = ir(a, PEGA[0], PEGA[1], 0, 1, io);
  const rola = ir(a, ROLA[0], ROLA[1], 0, 1, Easing.inOut(Easing.quad));
  const triste = ir(a, A.lista, A.errou + 0.3, 0, 1, io);
  const kN = ir(a, NUVEM, NUVEM + 0.4, 0, 1, volta);
  return (
    <Cozinha a={a} luz={luzDe(a)} min={minDe(a)}
      car={{ expr: "triste", cabecaNasMaos: 1 - pega, escreve: pega, orelha: 0.6 + 0.4 * triste, incl: -3 * triste }}
      sobreMesa={at(M.lista, <ListaErros rola={rola} itens={ITENS} a={a} id="i7lista" />, 0.9)}
      frente={kN > 0.01 ? at(NUV, <NuvemCastigo a={a} s={0.45} chuva={0.8} queda={150} rosto="triste" id="i7nuv" />, kN) : null} />
  );
};
const hudLista = (a: number) => (
  <g>
    <Letreiro x={LX} y={LY} tam={100} linhas={[[{ t: "A LISTA DO" }], [{ t: "QUE " }, { t: "ERROU", cor: VERM }]]}
      ks={[pk(a, A.lista - 0.08, 0.32), pk(a, A.errou - 0.08, 0.32)]} />
    <Rastreador a={a} />
  </g>
);
const camLista: Plano["cam"] = (a) => [ir(a, S3, S4, 1.12, 1.2), ir(a, S3, S4, 570, 590), 1040];

// ================================================================== i4 — "A Bíblia diz: ele não nos trata segundo os nossos" (HIT suave)
const BIB: Pt = [640, 1140]; // a Bíblia flutua em cima da lista (COZ)
const BIB_ABRE = A.biblia - 0.08;
const PARA = [S4 + 0.05, A.biblia + 0.1] as const; // ele para de escrever e olha pra Bíblia
const APAGA = [HIT + 0.08, HIT + 0.85] as const; // itens viram cintilas
const ENROLA = [HIT + 0.45, HIT + 1.25] as const; // a lista se enrola de volta
const DESFAZ = [HIT + 0.12, HIT + 0.75] as const; // a nuvenzinha se desfaz
const BIB_SOBE = [HIT + 1.2, S5 + 0.05] as const; // a Bíblia sobe e vira luz
const RECUA = [HIT, HIT + 0.55] as const; // a câmera recua no HIT

const cenaBiblia = (a: number) => {
  const para = ir(a, PARA[0], PARA[1], 0, 1, io);
  const kB = pk(a, BIB_ABRE, 0.4);
  const sobe = ir(a, BIB_SOBE[0], BIB_SOBE[1], 0, 1, Easing.in(Easing.quad));
  const luzB = ir(a, BIB_ABRE, A.diz, 0.25, 0.6) + 0.4 * ir(a, HIT - 0.04, HIT + 0.1, 0, 1);
  const kLuz = 0.25 * ir(a, BIB_ABRE, A.diz, 0, 1) + 0.75 * bump(a, HIT + 0.04, 0.06, 0.7) + 0.35 * ir(a, HIT, HIT + 0.3, 0, 1) * (1 - sobe);
  const flash = bump(a, HIT + 0.02, 0.05, 0.45);
  const rola = 1 - ir(a, ENROLA[0], ENROLA[1], 0, 1, io);
  const apaga = ir(a, APAGA[0], APAGA[1], 0, 1, (v) => v);
  const desfaz = ir(a, DESFAZ[0], DESFAZ[1], 0, 1, (v) => v);
  let expr: ExprCasal = "triste";
  if (a >= PARA[1] - 0.1) expr = "surpresa";
  if (a >= ENROLA[1] - 0.2) expr = "doce";
  const bx = BIB[0], by = BIB[1] - 420 * sobe;
  const bible = kB > 0.01 && sobe < 1 ? (
    <g>
      <g transform={`translate(${bx} ${f1(by - 30)})`}><LuzDeus a={a} k={kLuz} r={150} /></g>
      <g transform={`translate(${bx} ${f1(by + 6 * Math.sin(a * 2))}) rotate(${f1(-4 + 2 * Math.sin(a * 1.4))}) scale(${f1(0.8 * kB * (1 - 0.7 * sobe))})`} opacity={f1(1 - c01((sobe - 0.6) / 0.4))} filter="url(#t2)">
        <BibliaDourada luz={luzB} a={a} />
      </g>
      {sobe > 0 && <g transform={`translate(${bx} ${f1(by)}) rotate(${f1(a * 120)})`} opacity={f1(c01(sobe * 2) * (1 - c01((sobe - 0.8) / 0.2)))}><Cintila r={30 + 40 * sobe} /></g>}
    </g>
  ) : null;
  return (
    <g>
      <Cozinha a={a} luz={luzDe(a)} min={minDe(a)}
        car={{ expr, escreve: 1 - para, olhar: a < HIT ? [2, 5] : undefined, orelha: a < HIT ? 0.9 : undefined, reacao: a > HIT && a < HIT + 0.3 }}
        sobreMesa={at(M.lista, <ListaErros rola={rola} itens={ITENS} apaga={apaga} a={a} id="i7lista" />, 0.9)}
        frente={
          <g>
            {desfaz < 1 && at(NUV, <NuvemCastigo a={a} s={0.45} chuva={0.8} queda={150} rosto="triste" espreme={desfaz * 0.45 + c01((desfaz - 0.35) / 0.65) * 0.55} id="i7nuv" />)}
            {bible}
            {a >= BIB_ABRE && sobe < 0.6 && <Etiqueta texto="SL 103:10" de={qa(A.biblia + 0.1)} x={bx + 170} y={by - 150} tam={46} rot={-4} />}
          </g>
        } />
      {/* onda de luz dourada no HIT */}
      {flash > 0.01 && <rect x={-200} y={-200} width={1480} height={2320} fill="#ffe9a8" opacity={f1(0.38 * flash)} style={{ mixBlendMode: "screen" }} />}
    </g>
  );
};
const hudPecados = (a: number) => (
  <g>
    <Letreiro x={LX} y={LY} tam={76} linhas={[[{ t: "ELE " }, { t: "NÃO", cor: VERM }, { t: " NOS TRATA" }], [{ t: "SEGUNDO OS PECADOS" }]]}
      ks={[pk(a, HIT - 0.06, 0.32), pk(a, A.segundo - 0.08, 0.32)]} />
    <Rastreador a={a} />
  </g>
);
const camBiblia: Plano["cam"] = (a) => {
  const u = ir(a, RECUA[0], RECUA[1], 0, 1, sai);
  const z = mix(ir(a, S4, HIT, 1.5, 1.6), 1.16, u) - ir(a, RECUA[1], S5, 0, 0.04);
  return camT(z, mix(600, 560, u), mix(1200, 1000, u), a, [HIT], 9);
};

// ================================================================== i5 — "pecados."  alívio, olha pra cima; a câmera abre (saída pro CTA)
const ALIVIO = [S5 + 0.02, S5 + 0.45] as const;
const OLHA = [A.pecados + 0.25, A.pecados + 0.75] as const;
const cenaAlivio = (a: number) => {
  const al = ir(a, ALIVIO[0], ALIVIO[1], 0, 1, io);
  const oc = ir(a, OLHA[0], OLHA[1], 0, 1, io);
  const expr: ExprCasal = a < OLHA[0] ? "doce" : "feliz";
  // as últimas cintilas da lista subindo (ele acompanha com o olhar)
  const cint = [0, 1, 2, 3, 4, 5, 6].map((i) => {
    const t0 = S5 - 0.5 + i * 0.2, u = c01((a - t0) / 1.4);
    if (u <= 0 || u >= 1) return null;
    const x = 420 + ((i * 53) % 230) + Math.sin(a * 2.4 + i * 1.7) * 26, y = 1120 - u * 760;
    return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(a * 90 + i * 30)})`} opacity={f1(Math.sin(u * Math.PI))}><Cintila r={18 + (i % 2) * 10} cor="#ffe9a8" /></g>;
  });
  return (
    <Cozinha a={a} luz={luzDe(a)} min={minDe(a)}
      car={{ expr, alivio: al, olhaCima: oc, olhar: oc > 0.05 ? [2 * oc, -9 * oc] : undefined }}
      sobreMesa={at(M.lista, <ListaErros rola={0} itens={ITENS} apaga={1} a={a} id="i7lista" />, 0.9)}
      frente={<g>{cint}</g>} />
  );
};
const camAlivio: Plano["cam"] = (a) => {
  const u = ir(a, S5, FIM, 0, 1, Easing.inOut(Easing.quad));
  return [mix(1.5, 1.2, u), 540, mix(960, 900, u)];
};

// ================================================================== planos
export const PLANOS_ITEM1: Plano[] = [
  { de: S1, cena: cenaCobranca, hud: hudCobranca, cam: camCobranca },
  { de: S2, flash: false, cena: cenaConta, hud: hudConta, cam: camConta },
  { de: S3, flash: false, cena: cenaLista, hud: hudLista, cam: camLista },
  { de: S4, flash: false, cena: cenaBiblia, hud: hudPecados, cam: camBiblia },
  { de: S5, flash: false, cena: cenaAlivio, hud: hudPecados, cam: camAlivio },
];
