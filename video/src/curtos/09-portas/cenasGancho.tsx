// Curto 09 — MÓDULO GANCHO (0 → T.A1 − 0,15). ids SVG com prefixo "g9".
// Fala: H1 "O diabo não pode entrar na tua casa." · H2 "A não ser que você abra uma porta." · H3 "Efésios quatro: não deem lugar
// ao diabo." · H4 "E você abre quatro."
// A parte mais importante do vídeo: voz + movimento no quadro 0, imagem nova a cada 1,0–1,6 s, HIT em "não" · "porta" · "lugar" · "quatro".
//   g1  QUADRO 0 (= capa em a 0,12): casa + cúpula, a Sombra já batendo a garra (faíscas no quadro 0), placa "O DIABO NÃO / PODE ENTRAR".
//       "não" (0,63): puxa o braço e dá o 2º golpe, faíscas maiores (HIT). "entrar": a câmera arranca pra perto da Sombra.
//       "casa" (1,63): a mão queima, ela recua rosnando.
//   g2  "A não ser que você abra": dissolve pro close da porta por dentro (madeira quente); o casco do Carneiro entra e,
//       em "abra" (3,04), gira a maçaneta (a câmera arranca pra maçaneta). Letreiro A NÃO SER QUE / VOCÊ ABRA.
//   g3  "uma porta." HIT (3,47): a porta abre, entra frio azul + fumaça roxa, a Sombra espia lá fora com olhos de brasa; a mão recua.
//   g4  "Efésios quatro: não deem lugar ao diabo." dissolve pro exterior: a cúpula ganha um buraco em forma de porta na frente da
//       porta da casa; a Sombra espia; carimbo EF 4:27 em "Efésios". Em "não" a câmera arranca pro vão e ela estica o "pé" de
//       fumaça, que entra no vão em "lugar" (HIT). Letreiro NÃO DEEM LUGAR / AO DIABO.
//   g5  "E você abre quatro." plano aberto da casa: 4 aberturas estalam uma por vez (porta da frente, janela do quarto,
//       janela da sala, porão) com cadeado abrindo e número; a cúpula enfraquece; rastreador pipoca em "quatro" (HIT).
//       Letreiro VOCÊ ABRE 4 (mais baixo, pra não bater no rastreador).
import { Easing, T, w, ir, tremor } from "./comum";
import type { Plano, Cam } from "./comum";
import { CASA9, ExteriorCasa9, PortaClose, Sombra, SombraRasteja, Letreiro9, CarimboRef } from "./elenco";
import { CenaQuadro0, PlacaQuadro0, CAM_QUADRO0 } from "./quadro0";
import { Rastreador9 } from "./rastreador";
import { MarcaAbertura, JanelaPorao, FlashHit } from "./elenco_gancho";

// ------------------------------------------------------------------ utilidades
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const sai = Easing.out(Easing.cubic);
const lin = (x: number) => x;
/** arranque de câmera: 0 → 1 em 9 quadros com ease-out (regra da cartoon-3d-short) */
const arr = (a: number, t: number, dur = 0.3) => sai(c01((a - t) / dur));
/** pulso 0→1→0 em volta de t */
const bump = (a: number, t: number, up = 0.06, dn = 0.35) => (a < t - up || a > t + dn ? 0 : a < t ? c01((a - (t - up)) / up) : 1 - c01((a - t) / dn));
/** câmera com tremor nos HITs */
const camT = (z: number, x: number, y: number, a: number, hits: number[], amp = 16): Cam => {
  const [dx, dy] = tremor(a, hits, amp, 0.4);
  return [z, x - dx / z, y - dy / z];
};

// ------------------------------------------------------------------ marcas na fala
const M = {
  entrar: w("H1", "entrar"), nao1: w("H1", "não"), casa: w("H1", "casa"),
  abra: w("H2", "abra"), porta: w("H2", "porta"),
  efesios: w("H3", "Efésios"), nao3: w("H3", "não"), lugar: w("H3", "lugar"),
  voce: w("H4", "você"), abre: w("H4", "abre"), quatro: w("H4", "quatro"),
};
// inícios dos planos
const S1 = 0, S2 = T.H2, S3 = M.porta, S4 = T.H3, S5 = T.H4;
export const FIM_GANCHO = T.A1 - 0.15;
// HITs (tremor + clarão): M.nao1 · M.porta (flash da troca) · M.lugar · M.quatro

// ================================================================== g1 · QUADRO 0 → golpe, 2º golpe, mão queimada
/** progresso do golpe (faíscas no ponto de impacto): 1º golpe já em curso no quadro 0 (≈ .24 na capa), 2º em "não" */
const golpeH1 = (a: number) => (a < M.nao1 ? 0.16 + 0.7 * a : a < M.nao1 + 0.6 ? ir(a, M.nao1, M.nao1 + 0.6, 0.03, 0.98, lin) : 0);
/** puxa o braço pra trás antes do 2º golpe e volta de uma vez */
const recuaH1 = (a: number) => {
  if (a < M.nao1) return 0.45 * sai(c01((a - (M.nao1 - 0.24)) / 0.2));
  if (a < M.casa) return 0.45 * (1 - sai(c01((a - M.nao1) / 0.07)));
  return 0;
};
/** a Sombra recuando com a mão queimada (depois de "casa") — desenhada por conta própria pra ficar inteira no quadro */
const RECUA_X = 330;
const camH1 = (a: number, de: number, ate: number): Cam => {
  const [z0, x0, y0] = CAM_QUADRO0!(a, de, ate);
  const k = arr(a, M.entrar + 0.02);
  const z = mix(z0, 1.36 + 0.04 * c01((a - M.entrar) / 1.1), k);
  return camT(z, mix(x0, 360, k), mix(y0, 900, k), a, [M.nao1], 18);
};

const cenaH1 = (a: number) => {
  if (a < M.casa - 0.03) {
    // queimando aos poucos enquanto encosta na cúpula (2º golpe)
    const quei = ir(a, M.nao1 + 0.2, M.casa, 0, 0.5);
    return <CenaQuadro0 a={a} golpe={golpeH1(a)} recua={recuaH1(a)} sombra={{ queimada: quei }} id="g9q" />;
  }
  // "casa": solta a cúpula, mão queimada soltando fumaça, recua rosnando (tremidinha)
  const k = sai(c01((a - M.casa) / 0.25));
  const treme = Math.sin(a * 70) * 4 * (1 - c01((a - M.casa - 0.3) / 0.4));
  return (
    <ExteriorCasa9 a={a} id="g9q" impacto={{ x: CASA9.impacto[0], y: CASA9.impacto[1], k: ir(a, M.casa - 0.03, M.casa + 0.5, 0.5, 0.98, lin) }}
      naFrente={
        <g transform={`translate(${(RECUA_X - 30 * k + treme).toFixed(1)} ${CASA9.sombra.y})`}>
          <Sombra a={a} pose="recua" s={CASA9.sombra.s} queimada={1} garra={0.6} brilho={0.8} olhos={1} sorriso={0.9} id="g9qSb" />
        </g>
      } />
  );
};

// ================================================================== g2/g3 · PORTA por dentro
const camH2 = (a: number): Cam => {
  const k = arr(a, M.abra - 0.02);
  const z = mix(1.26 + 0.06 * c01((a - S2) / 0.9), 1.55, k);
  return [z, mix(700, 740, k), mix(900, 860, k)];
};
const maoH2 = (a: number) => ir(a, S2 + 0.12, S2 + 0.62, 0, 1, sai);
const macanetaH2 = (a: number) => ir(a, M.abra, M.abra + 0.22, 0, 1, sai);
const cenaH2 = (a: number) => (
  <PortaClose a={a} abre={ir(a, M.abra + 0.24, M.porta, 0, 0.05)} macaneta={macanetaH2(a)} mao={maoH2(a)} fumacaFresta={ir(a, M.abra + 0.24, M.porta, 0, 0.25)} id="g9pc" />
);
const abreH3 = (a: number) => ir(a, M.porta, M.porta + 0.32, 0.05, 0.82, sai);
const camH3 = (a: number): Cam => camT(ir(a, M.porta, S4, 1.0, 1.08, lin), 560, ir(a, M.porta, S4, 920, 880, lin), a, [M.porta], 20);
const cenaH3 = (a: number) => (
  <PortaClose a={a} abre={abreH3(a)} macaneta={1 - ir(a, M.porta + 0.3, M.porta + 0.6, 0, 1)} mao={1 - ir(a, M.porta + 0.1, M.porta + 0.4, 0, 1, sai)}
    luzDentro={ir(a, M.porta, M.porta + 0.5, 1, 0.7)} fumacaFresta={ir(a, M.porta, M.porta + 0.6, 0.3, 1)} olhosFora={ir(a, M.porta + 0.1, M.porta + 0.5, 0, 1)} id="g9pd" />
);

// ================================================================== g4 · EXTERIOR: buraco-porta e o pé no vão
const SB4 = { x: 150, s: 1.0 };
const RAST4 = { x: 300, y: CASA9.frente - 30, comp: 420 };
const camH4 = (a: number): Cam => {
  const k = arr(a, M.nao3 - 0.04);
  const z = mix(1.14 + 0.04 * c01((a - S4) / 1.3), 1.45 + 0.05 * c01((a - M.nao3) / 1.6), k);
  return camT(z, mix(540, 600, k), mix(1030, 1060, k), a, [M.lugar], 18);
};
const cenaH4 = (a: number) => {
  const buraco = ir(a, S4 + 0.1, S4 + 0.9, 0, 1);
  const pe = ir(a, M.nao3 + 0.02, M.lugar, 0, 1, lin);
  const estica = a >= M.nao3 - 0.04;
  const choque = bump(a, M.lugar, 0.04, 0.5);
  return (
    <ExteriorCasa9 a={a} id="g9ex" buraco={buraco} cupula={1 - 0.3 * choque} janelas={[1, 1 - 0.3 * c01((a - M.lugar) / 0.4), 1]}
      naFrente={
        <g>
          {estica && (
            <g transform={`translate(${RAST4.x} ${RAST4.y})`}>
              <SombraRasteja a={a} k={pe} comprimento={RAST4.comp} id="g9sr" />
            </g>
          )}
          <g transform={`translate(${SB4.x} ${CASA9.frente})`}>
            <Sombra a={a} pose="espia" s={SB4.s} garra={estica ? 0.6 : 0.2} brilho={0.7} olhos={1} sorriso={estica ? 1 : 0.8} id="g9sb" />
          </g>
        </g>
      } />
  );
};

// ================================================================== g5 · as 4 aberturas
const V = CASA9.vaoPorta;
const JQ = CASA9.janelas[2], JS = CASA9.janelas[0];
const PORAO: [number, number] = [CASA9.janelas[0][0], CASA9.chao - 22];
/** estalos das 4 aberturas: porta da frente, janela do quarto, janela da sala, porão */
const ESTALOS = [M.voce + 0.01, M.abre, M.quatro, M.quatro + 0.18];
const ABERTURAS: { rect: [number, number, number, number]; arco?: boolean; etq?: [number, number] }[] = [
  { rect: [V.x0, V.y0, V.x1, V.y1], arco: true },
  { rect: [JQ[0] - 48, JQ[1] - 47, JQ[0] + 48, JQ[1] + 47] },
  { rect: [JS[0] - 48, JS[1] - 47, JS[0] + 48, JS[1] + 47] },
  { rect: [PORAO[0] - 38, PORAO[1] - 18, PORAO[0] + 38, PORAO[1] + 18], etq: [PORAO[0] - 80, PORAO[1] - 20] },
];
const camH5 = (a: number): Cam => camT(1.15 + 0.05 * c01((a - S5) / 1.4), 600, 1030, a, [M.quatro], 18);
const cenaH5 = (a: number) => {
  const ks = ESTALOS.map((t) => a - t);
  const abertas = ks.filter((k) => k >= 0).length;
  const fraca = 1 - 0.1 * abertas - 0.15 * ESTALOS.reduce((s, t) => s + bump(a, t, 0.02, 0.2), 0);
  return (
    <ExteriorCasa9 a={a} id="g9ab" porta={ir(a, ESTALOS[0], ESTALOS[0] + 0.3, 0, 0.8, sai)} cupula={fraca}
      janelas={[ks[2] >= 0 ? 0.3 : 1, 1, ks[1] >= 0 ? 0.3 : 1]}
      atras={
        <g>
          <g transform={`translate(${PORAO[0]} ${PORAO[1]})`}><JanelaPorao abre={ir(a, ESTALOS[3], ESTALOS[3] + 0.25, 0, 1)} /></g>
          {ABERTURAS.map((o, i) => <MarcaAbertura key={i} a={a} k={ks[i]} rect={o.rect} arco={o.arco} etq={o.etq} num={i + 1} id={`g9m${i}`} />)}
        </g>
      }
      naFrente={
        <g transform={`translate(262 ${CASA9.frente})`}>
          <Sombra a={a} pose={a < M.quatro ? "pe" : "ri"} s={0.75} brilho={0.6} olhos={1} sorriso={1} id="g9s5" />
        </g>
      } />
  );
};

// ================================================================== planos
export const PLANOS_GANCHO: Plano[] = [
  {
    de: S1, flash: false, cam: camH1, cena: cenaH1,
    hud: (a) => (
      <g>
        <PlacaQuadro0 a={a} />
        <FlashHit a={a} t={M.nao1} op={0.28} />
      </g>
    ),
  },
  {
    de: S2, xfade: 0.23, flash: false, cam: (a) => camH2(a), cena: cenaH2,
    hud: (a) => <Letreiro9 a={a} de={S2} ate={M.porta + 0.02} linhas={["A NÃO SER QUE", "VOCÊ ABRA"]} destaque="ABRA" y={420} id="g9l2" />,
  },
  { de: S3, cam: (a) => camH3(a), cena: cenaH3 },
  {
    de: S4, xfade: 0.23, flash: false, cam: (a) => camH4(a), cena: cenaH4,
    hud: (a) => (
      <g>
        <CarimboRef a={a} de={M.efesios} ate={M.nao3 - 0.05} txt="EF 4:27" x={560} y={430} rot={-7} id="g9cr" />
        <Letreiro9 a={a} de={M.nao3 - 0.04} linhas={["NÃO DEEM LUGAR", "AO DIABO"]} destaque="DIABO" y={390} tam={86} id="g9l4" />
        <FlashHit a={a} t={M.lugar} op={0.3} />
      </g>
    ),
  },
  {
    de: S5, xfade: 0.2, flash: false, cam: (a) => camH5(a), cena: cenaH5,
    hud: (a) => (
      <g>
        <Letreiro9 a={a} de={S5} linhas={["VOCÊ ABRE 4"]} destaque="4" y={540} id="g9l5" />
        <Rastreador9 a={a} />
        <FlashHit a={a} t={M.quatro} op={0.3} />
      </g>
    ),
  },
];


