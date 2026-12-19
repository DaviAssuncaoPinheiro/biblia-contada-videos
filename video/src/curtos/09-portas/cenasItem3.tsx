// Curto 09 — MÓDULO ITEM 3: D1 ("Três: a mentira pequena.") · D2 ("Ananias mentiu, e Pedro perguntou por que Satanás encheu o
// coração dele.", At 5:3). Faixa: T.D1 − 0,15 até T.E1 − 0,15. ids SVG com prefixo "m9". Tudo ancorado na fala (w/T).
// Ritmo: 3 planos de ≈ 2,2 s, imagem nova a cada trecho; câmera parada (empurrão lento), 1–2 coisas animando por vez.
//   m1  "Três: a mentira pequena."  carimbo "3" cai e voa pro rastreador (a portinha 3 abre pelo Rastreador9). Close do Carneiro
//       na sala à noite, abajur aceso à esquerda: ele olha o bilhete-bichinho "SÓ UMA MENTIRINHA" e, em "mentira", afasta-o pro
//       lado (bilhete grande e legível na mão, x≈560–820) e assobia, inocente. O abajur projeta o bilhete na parede; em "pequena"
//       a projeção cresce e vira a SOMBRA enorme (olhos de brasa), a sala esfria pro roxo e o bilhete ganha olhinhos de brasa.
//   m2  "Ananias mentiu, e Pedro perguntou"  dissolve pro Pórtico de Salomão (dia), os dois de frente um pro outro: Ananias (rico:
//       túnica vinho bordada, turbante dourado, barba ruiva) chega e solta um saquinho na pilha aos pés de Pedro (grisalho, no degrau
//       alto), com OUTRO saquinho escondido na mão de trás (brilho + setinha "!" + fiapo roxo; em "mentiu" ele olha de lado pro saco
//       e sua). Pedro aponta firme pra cara dele em "perguntou"; Ananias leva um susto. Carimbo AT 5:3. Sai num arranque de zoom
//       pro peito dele.
//   m3  "por que Satanás encheu o coração dele."  (sem dissolver: começa perto e assenta) close do Ananias com um RAIO-X fofo no
//       peito: em "Satanás" um fio de fumaça roxa entra no visor; em "encheu" (HIT: clarão + tremor) o coração se enche de fumaça
//       até a borda, transborda e acende dois olhinhos de brasa. A luz do pórtico esfria. Sem morte, sem queda.
import { React, Easing, T, w, ir, pk } from "./comum";
import type { Plano, Pt, Cam } from "./comum";
import { tremor } from "../../estilo/dinamica";
import { pisca } from "../../episodios/04-como-vai-ser-o-ceu/kit";
import { Carneiro } from "../05-celular-na-cama/elenco_casal";
import { Pessoa2 } from "../../estilo/v2/pessoa2";
import type { ExprP2 } from "../../estilo/v2/pessoa2";
import { Sombra, Letreiro9, CarimboRef, FumacaRoxa, RASTREADOR } from "./elenco_portas";
import { Rastreador9 } from "./rastreador";
import {
  DefsItem3, SalaMentira, Mentirinha, NotasAssobio, CarimboNumero, ANANIAS2, SacoMoedas, PilhaOferta, FundoPortico, PORTICO,
  RaioXCoracao, FioFumaca, Suor, Risquinhos, BordadoRico, SetaAviso, PEDRO_GRISALHO,
} from "./elenco_item3";

// ------------------------------------------------------------------ utilidades
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const mixP = (p: Pt, q: Pt, t: number): Pt => [mix(p[0], q[0], t), mix(p[1], q[1], t)];
const f1 = (n: number) => n.toFixed(1);
const sai = Easing.out(Easing.cubic);
const entra = Easing.in(Easing.quad);
const lin = (x: number) => x;
/** pulso 0→1→0 em volta de t */
const bump = (a: number, t: number, up = 0.06, dn = 0.3) => (a < t - up || a > t + dn ? 0 : a < t ? sai((a - (t - up)) / up) : 1 - sai((a - t) / dn));
const at = (x: number, y: number, s: number, el: React.ReactNode, rot = 0) => <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${s})`}>{el}</g>;

// ------------------------------------------------------------------ marcas na fala
const M = {
  tres: w("D1", "Três"), a: w("D1", "a"), mentira: w("D1", "mentira"), pequena: w("D1", "pequena"),
  ananias: w("D2", "Ananias"), mentiu: w("D2", "mentiu"), pedro: w("D2", "Pedro"), perguntou: w("D2", "perguntou"),
  satanas: w("D2", "Satanás"), encheu: w("D2", "encheu"), coracao: w("D2", "coração"), dele: w("D2", "dele"),
};
// inícios dos planos (faixa do módulo: T.D1 − 0,15 → T.E1 − 0,15)
const S1 = T.D1 - 0.15, S2 = T.D2 - 0.15, S3 = M.satanas - 0.13;
/** o único golpe do módulo (decupagem: HIT em "encheu") */
const HIT = M.encheu;
const XF = 0.23;

// ================================================================== m1 — "Três: a mentira pequena." (close do Carneiro, sombra na parede)
const C1 = { x: 320, y: 1480, s: 2.7 };
const KS = C1.s * 1.05; // o Carneiro tem escala 1,05 interna
const tela1 = (p: Pt): Pt => [C1.x + p[0] * KS, C1.y + p[1] * KS];
// mãos (coords locais do Carneiro): segurando o bilhete no peito → tirando ele de lado e segurando pela pontinha, longe do corpo
const MAO = {
  frente: [[-40, -104], [42, -104]] as [Pt, Pt],
  lado: [[-72, -62], [131, -99]] as [Pt, Pt],
};
/** o bilhete à vista na mão, do lado dele (centro na tela) e o tamanho dele */
const NOTA: Pt = [675, 1072];
const NOTA_S = 1.9, NOTA_S0 = 1.8;
const ESC0 = M.mentira - 0.12, ESC2 = M.mentira + 0.2; // o gesto de tirar o bilhete do peito e "esconder" de lado
/** a projeção do bilhete na parede vira a SOMBRA */
const VIRA = M.pequena - 0.04;
const SB1 = { x: 560, y: 1220, s: 0.94 };
/** onde a luz do abajur projeta o bilhete na parede (= centro da cabeça da Sombra, que nasce dali) */
const PROJ: Pt = [SB1.x, SB1.y - 462 * SB1.s];
const BATE3 = M.tres - 0.06;

const estadoMaos = (a: number) => {
  const u = ir(a, ESC0, ESC2, 0, 1, Easing.inOut(Easing.cubic));
  const e = mixP(MAO.frente[0], MAO.lado[0], u);
  const d = mixP(MAO.frente[1], MAO.lado[1], u);
  const papel = mixP(tela1([1, -108]), NOTA, u);
  return { e, d, u, papel, s: mix(NOTA_S0, NOTA_S, u), giro: mix(-3, -7, u) + 10 * Math.sin(Math.PI * u) };
};

const cenaMentira = (a: number) => {
  const m = estadoMaos(a);
  const kS = ir(a, VIRA, VIRA + 0.5, 0, 1, sai); // a Sombra nasce da projeção do bilhete e cresce
  const frio = ir(a, VIRA, VIRA + 0.7, 0, 0.85, lin);
  const piscaL = bump(a, VIRA + 0.05, 0.04, 0.55);
  const mau = ir(a, VIRA + 0.12, VIRA + 0.4, 0, 1, lin);
  const inocente = a >= ESC2 - 0.05;
  const expr = inocente ? "feliz" : "desconfia";
  const olhar: Pt = inocente ? [-3, -3] : [1, 3];
  const resp = 1 + 0.008 * Math.sin(a * 2.6);
  const rotN = m.giro + 3 * Math.sin(a * 2.4);
  // projeção do bilhete na parede: aparece quando ele sai do peito, cresce e some enquanto a Sombra nasce
  const kP = ir(a, ESC0 + 0.1, ESC2 + 0.1, 0, 1, sai);
  const projS = NOTA_S * mix(1.0, 1.45, kP) * (1 + 0.9 * kS);
  const projOp = 0.34 * kP * (1 - ir(a, VIRA + 0.05, VIRA + 0.4, 0, 1, lin));
  const projP = mixP(m.papel, PROJ, kP);
  const carneiro = (camada: "corpo" | "bracos", id: string) => (
    <g transform={`translate(${C1.x} ${C1.y}) scale(${C1.s} ${f1(C1.s * resp)})`} filter="url(#t2)">
      <Carneiro id={id} camada={camada} expr={expr} olhar={olhar} maoE={m.e} maoD={m.d} piscar={pisca(a, 2)} incl={inocente ? -4 + 2 * Math.sin(a * 2) : 3} />
    </g>
  );
  const kSb = 0.3 + 0.7 * kS;
  return (
    <g>
      <DefsItem3 />
      <SalaMentira a={a} frio={frio} pisca={piscaL} parte="fundo" id="m9sl1" />
      {/* sombra normal do Carneiro: pequena e suave, quase toda escondida atrás dele */}
      <g opacity={0.16} filter="url(#m9sil)">
        <g transform={`translate(${C1.x + 56} ${C1.y - 40}) scale(${f1(C1.s * 1.02)})`}>
          <Carneiro id="m9cs" expr={expr} maoE={m.e} maoD={m.d} sombra={false} />
        </g>
      </g>
      {/* a luz do abajur projeta o BILHETE na parede (silhueta maior, atrás e acima dele) */}
      {projOp > 0.005 && (
        <g opacity={projOp} filter="url(#m9sil)">
          {at(projP[0], projP[1], projS, <Mentirinha a={a} rot={rotN - 4} id="m9mtp" />)}
        </g>
      )}
      {/* a SOMBRA nasce da projeção do bilhete (escala em volta de PROJ) */}
      {kS > 0.001 && (
        <g transform={`translate(${PROJ[0]} ${PROJ[1]}) scale(${f1(kSb)}) translate(${-PROJ[0]} ${-PROJ[1]})`} opacity={c01(kS * 2.2)}>
          <g transform={`translate(${SB1.x} ${SB1.y})`}>
            <Sombra a={a} pose="pe" s={SB1.s} vira={-1} olhos={ir(a, VIRA + 0.25, VIRA + 0.55, 0, 1, lin)} sorriso={ir(a, VIRA + 0.42, VIRA + 0.75, 0, 1)} garra={0.2 * kS} aura={0.8} opacidade={0.92} id="m9Sb1" />
          </g>
        </g>
      )}
      {/* o Carneiro, com o bilhete entre o corpo e as mãos (o casco segura por cima) */}
      {carneiro("corpo", "m9cc")}
      {/* no peito as mãos seguram por cima; de lado o bilhete fica por cima da manga (texto sempre inteiro) */}
      {m.u < 0.5 && at(m.papel[0], m.papel[1], m.s, <Mentirinha a={a} mau={mau} rot={rotN} anda={0.5 * m.u} id="m9mt1" />)}
      {carneiro("bracos", "m9cb")}
      {m.u >= 0.5 && at(m.papel[0], m.papel[1], m.s, <Mentirinha a={a} mau={mau} rot={rotN} anda={0.5 * m.u} id="m9mt1" />)}
      {/* assobio inocente */}
      {at(C1.x - 120, C1.y - 162 * KS, 1.2, <NotasAssobio a={a} k={ir(a, ESC2, ESC2 + 0.2, 0, 1)} />)}
      <SalaMentira a={a} frio={frio} pisca={piscaL} parte="frente" id="m9sl1" />
    </g>
  );
};
const camMentira: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.0, 1.045, lin), 530, 980];
const hudMentira = (a: number) => {
  const de = M.a - 0.05;
  return (
    <g>
      <Rastreador9 a={a} visivel={1 - ir(a, de - 0.16, de - 0.02, 0, 1, lin)} />
      <CarimboNumero a={a} bate={BATE3} n="3" x={215} y={545} r={88} ini={1.5} alvo={RASTREADOR.slots[2] as Pt} />
      <Letreiro9 a={a} de={de} linhas={["A MENTIRA", "PEQUENA"]} destaque="PEQUENA" x={540} y={385} tam={86} id="m9L1" />
    </g>
  );
};

// ================================================================== m2 — "Ananias mentiu, e Pedro perguntou" (Pórtico de Salomão)
// Os dois de FRENTE um pro outro: Ananias (rico, turbante dourado) à esquerda, meio de perfil pra direita, com o 2º saquinho
// escondido atrás das costas (do lado esquerdo, o público vê: brilho + setinha "!"); Pedro (grisalho) no degrau alto à direita.
const AN = { x0: 180, x: 285, y: 1335, s: 2.0 };
const PD = { x: 748, y: PORTICO.degrau.y - 22, s: 1.9 };
const PILHA: Pt = [600, PORTICO.degrau.y - 20];
const SOLTA = M.ananias + 0.22, CAI = SOLTA + 0.36; // o saquinho sai da mão e cai na pilha
const OLHA_SACO = M.mentiu - 0.05, VOLTA_OLHAR = M.pedro - 0.08; // em "mentiu" ele olha de lado pro saco escondido
const APONTA = M.perguntou - 0.06;
const SUSTO = APONTA + 0.12;
const CARIMBO_AT = { x: 712, y: 318 };
/** zoom de saída do m2 pro peito do Ananias (troca pro m3 sem dissolver) */
const ZOOM0 = S3 - 0.34; // 10 quadros, ease-out
const anPos = (a: number) => {
  const u = ir(a, S2, S2 + 0.5, 0, 1, sai);
  const pulo = -16 * bump(a, SUSTO, 0.04, 0.3) - 7 * Math.abs(Math.sin(u * Math.PI * 2)) * (u < 1 ? 1 : 0);
  return { x: mix(AN.x0, AN.x, u) - 14 * ir(a, SUSTO, SUSTO + 0.2, 0, 1, sai), y: AN.y + pulo };
};
const MAO_E_ESCONDE: Pt = [-86, -116];
/** posição de tela da mão esquerda do Ananias (o saquinho escondido pende dela) */
const mE = (an: { x: number; y: number }, s = AN.s, mao = MAO_E_ESCONDE): Pt => [an.x + mao[0] * s, an.y + mao[1] * s];

/** saquinho escondido (na mão esquerda, atrás) — brilho sempre; em "mentiu" cintila forte e solta fiapo roxo */
const SacoEscondido: React.FC<{ a: number; x: number; y: number; s: number; id: string }> = ({ a, x, y, s, id }) => {
  const k = ir(a, M.mentiu - 0.05, M.mentiu + 0.25, 0, 1, lin);
  const br = Math.max(bump(a, M.mentiu + 0.05, 0.08, 0.6), 0.45 + 0.25 * Math.sin(a * 6));
  return (
    <g>
      {k > 0.01 && <FumacaRoxa a={a} x={x} y={y + 10 * s} k={0.55 * k} s={0.55 * s} n={3} sobe={120} espalha={18} id={`${id}fm`} />}
      {at(x, y, 1, <SacoMoedas a={a} s={s} rot={14 + 4 * Math.sin(a * 2.2)} brilho={br} id={id} />)}
    </g>
  );
};

const cenaAnanias = (a: number) => {
  const an = anPos(a);
  const solto = a >= SOLTA;
  const maoD: Pt = solto ? mixP([104, -158], [70, -140], ir(a, SOLTA, SOLTA + 0.3, 0, 1, sai)) : [104, -158];
  const susto = a >= SUSTO;
  const olhaSaco = a >= OLHA_SACO && a < VOLTA_OLHAR;
  const exprA: ExprP2 = susto ? "espanto" : a < OLHA_SACO ? "sorri" : "calmo";
  const viraA = olhaSaco ? -0.75 : 0.75;
  const inclA = olhaSaco ? -6 : susto ? -5 : 3;
  // saquinho da oferta caindo na pilha (aos pés do Pedro, em cima do degrau)
  const mD: Pt = [an.x + maoD[0] * AN.s, an.y + maoD[1] * AN.s];
  const pc = ir(a, SOLTA, CAI, 0, 1, entra);
  const alvo: Pt = [PILHA[0] - 64, PILHA[1] - 92];
  const saco: Pt = solto ? [mix(mD[0], alvo[0], pc), mix(mD[1], alvo[1], pc) - 110 * Math.sin(Math.PI * pc)] : mD;
  const quica = bump(a, CAI, 0.02, 0.25);
  // Pedro: aponta firme em "perguntou" e segura apontado
  const kA = ir(a, APONTA, APONTA + 0.2, 0, 1, sai);
  // aponta pra baixo-esquerda, na direção do saquinho escondido (onde está o "!"); o dedo para ~70 px antes do Ananias
  const maoPd: Pt = mixP([66, -128], [118, -180], kA);
  const exprP: ExprP2 = a < M.pedro - 0.1 ? "calmo" : "firme";
  const ponta: Pt = [PD.x - (maoPd[0] + 34) * PD.s, PD.y + (maoPd[1] + 18) * PD.s];
  const esc = mE(an);
  const kSeta = pk(a, M.mentiu - 0.02, 0.3);
  return (
    <g>
      <FundoPortico a={a} id="m9pt2" />
      {/* Pedro (espelhado: olha e aponta pra esquerda), no degrau alto */}
      <g transform={`translate(${PD.x} ${PD.y}) rotate(${f1(-3 * kA)}) scale(${-PD.s} ${PD.s})`} filter="url(#t2)">
        <Pessoa2 id="m9Pd2" {...PEDRO_GRISALHO} expr={exprP} vira={0.55} incl={-4 * kA} maoD={maoPd} maoE={[-70, -126]} dedoD={kA > 0.25} piscar={pisca(a, 5)} />
      </g>
      {/* pilha de ofertas aos pés do apóstolo */}
      {at(PILHA[0], PILHA[1], 0.85, <PilhaOferta a={a} id="m9po2" />)}
      {/* golpe do dedo: risquinhos e estalo na ponta */}
      {kA > 0.02 && at(ponta[0] - 16, ponta[1], 1.2 + 0.3 * bump(a, APONTA + 0.2, 0.05, 0.4), <Risquinhos k={Math.min(1, kA * 2) * (1 - 0.6 * ir(a, APONTA + 0.6, APONTA + 1.0, 0, 1))} />, 150)}
      {/* saquinho escondido: desenhado ANTES do Ananias (fica atrás das costas, aparecendo pelo lado de trás) */}
      <SacoEscondido a={a} x={esc[0] - 18} y={esc[1] - 4} s={1.25} id="m9se2" />
      {/* Ananias (roupa rica + bordado) */}
      <g transform={`translate(${f1(an.x)} ${f1(an.y)}) scale(${AN.s})`} filter="url(#t2)">
        <Pessoa2 id="m9An2" {...ANANIAS2} expr={exprA} vira={viraA} incl={inclA} maoD={maoD} maoE={MAO_E_ESCONDE} piscar={!susto && !olhaSaco && pisca(a, 1)} />
        <BordadoRico larg={ANANIAS2.larg} />
      </g>
      {/* saquinho da oferta (na mão → caindo → na pilha) */}
      {at(saco[0], saco[1] + 6 * quica, 1, <SacoMoedas a={a} s={1.0} rot={solto ? 14 * pc : 4 * Math.sin(a * 3)} brilho={bump(a, CAI, 0.02, 0.4)} id="m9so2" />)}
      {/* setinha "!" pro público: olha o saco escondido */}
      {at(esc[0] - 8, esc[1] - 18, 1, <SetaAviso a={a} k={kSeta} s={0.95} />)}
      {/* nervoso: gotinha desde "mentiu"; no susto, duas */}
      {[0, 1, 2].map((i) => {
        const t0 = i === 0 ? M.mentiu + 0.15 : SUSTO + (i - 1) * 0.14;
        const u = c01((a - t0) / 0.55);
        return u > 0 && u < 1 ? at(an.x + [120, 125, -118][i], an.y - [330, 336, 318][i] * AN.s + 40 * u, 1.7, <Suor op={1 - u * u} />, i === 2 ? -20 : 20) : null;
      })}
    </g>
  );
};
const camAnanias: Plano["cam"] = (a) => {
  const k = ir(a, APONTA, APONTA + 0.32, 0, 1, sai);
  // saída: arranque de câmera pro peito do Ananias (o m3 continua o movimento já de perto)
  // casado com o 1º quadro do m3: mesmo tamanho (2,0 × 2,1 = 4,0 × 1,05) e o peito no mesmo ponto da tela
  const z = ir(a, ZOOM0, S3 - 0.02, 0, 1, sai);
  const alvo = PEITO_M2();
  return [mix(1 + 0.035 * k, 2.1, z), mix(mix(540, 520, k), alvo[0], z), mix(mix(960, 930, k), alvo[1], z)];
};
/** centro de câmera do m2 (zoom 2,1) que põe o peito do Ananias onde o visor do m3 aparece no 1º quadro (zoom 1,05, já com a trava de borda) */
const PEITO_M2 = (): Pt => {
  const z3 = 1.05;
  const cx3 = Math.min(Math.max(VISOR[0], 540 / z3), 1080 - 540 / z3), cy3 = Math.min(Math.max(VISOR[1], 960 / z3), 1920 - 960 / z3);
  const sx = 540 + (VISOR[0] - cx3) * z3, sy = 960 + (VISOR[1] - cy3) * z3;
  const peito: Pt = [AN.x - 14, AN.y - 190 * AN.s];
  return [peito[0] - (sx - 540) / 2.1, peito[1] - (sy - 960) / 2.1];
};
const hudAnanias = (a: number) => (
  <g>
    <Rastreador9 a={a} />
    <CarimboRef a={a} de={M.ananias + 0.12} txt="AT 5:3" x={CARIMBO_AT.x} y={CARIMBO_AT.y} s={0.9} rot={-6} id="m9At" />
  </g>
);

// ================================================================== m3 — "por que Satanás encheu o coração dele." (raio-X)
const AN3 = { x: 470, y: 1880, s: 4.0 };
const VISOR: Pt = [AN3.x, AN3.y - 190 * AN3.s];
const camRaioX = (a: number, de: number): Cam => {
  const [dx, dy] = tremor(a, [HIT], 18, 0.45);
  // chega ainda perto (continuação do zoom do m2) e assenta em 0,3 s
  const ch = ir(a, de, de + 0.3, 0, 1, sai);
  const z = mix(1.05, ir(a, de, de + 2.2, 1.0, 1.04, lin), ch);
  const x = mix(VISOR[0], 520, ch), y = mix(VISOR[1], 980, ch);
  return [z, x - dx / z, y - dy / z];
};
const cenaRaioX = (a: number) => {
  const enche = ir(a, HIT - 0.02, M.coracao + 0.12, 0, 1, Easing.out(Easing.quad));
  const olhos = ir(a, M.coracao + 0.3, M.coracao + 0.6, 0, 1, sai);
  const kV = pk(a, S3 + 0.12, 0.34);
  const soco = bump(a, HIT, 0.03, 0.35);
  const fio = ir(a, M.satanas - 0.02, HIT, 0, 1, Easing.inOut(Easing.quad));
  const recolhe = ir(a, HIT + 0.04, HIT + 0.45, 0, 1, lin);
  const susto = a >= HIT;
  const mao = mixP([58, -120], [64, -134], 0.5 + 0.5 * Math.sin(a * 9));
  const escuro = ir(a, HIT, M.coracao + 0.4, 0, 0.85, lin);
  const exprA: ExprP2 = "espanto";
  return (
    <g>
      <g transform="translate(470 980) scale(1.55) translate(-420 -920)">
        <FundoPortico a={a} sombra={escuro} degrau={false} id="m9pt3" />
      </g>
      {/* saquinho escondido ainda na mão (continuidade) */}
      <SacoEscondido a={a} x={AN3.x - 104 * AN3.s} y={AN3.y - 168 * AN3.s} s={1.6} id="m9se3" />
      <g transform={`translate(${AN3.x} ${AN3.y + 6 * soco}) scale(${AN3.s})`} filter="url(#t2)">
        <Pessoa2 id="m9An3" {...ANANIAS2} expr={exprA} vira={susto ? 0.32 : 0.6} incl={susto ? -4 : 2} maoD={mao} maoE={[-98, -168]} piscar={!susto && pisca(a, 3)} />
        <BordadoRico larg={ANANIAS2.larg} />
      </g>
      {/* gotinhas de nervoso */}
      {[0, 1, 2].map((i) => {
        const t0 = (susto ? HIT + 0.05 : S3 + 0.3) + i * 0.22;
        const u = c01((a - t0) / 0.6);
        return u > 0 && u < 1 ? at(AN3.x + [250, -250, 265][i], AN3.y - [330, 320, 290][i] * AN3.s + 60 * u, 1.5, <Suor op={1 - u * u} />, [20, -20, 26][i]) : null;
      })}
      {/* o visor do raio-X no peito */}
      {at(VISOR[0], VISOR[1], 1 + 0.07 * soco, <RaioXCoracao a={a} enche={enche} olhos={olhos} k={kV} id="m9rx3" />, -2 + 3 * soco * Math.sin(a * 40))}
      {/* o fio de fumaça (Satanás) entrando no coração */}
      <FioFumaca a={a} p0={[-120, 700]} c={[130, 1010]} p1={[VISOR[0] - 62, VISOR[1] - 70]} k={fio} some={recolhe} r={30} />
    </g>
  );
};
const hudRaioX = (a: number) => {
  const clarao = 0.42 * bump(a, HIT, 0.02, 0.28);
  return (
    <g>
      <Rastreador9 a={a} />
      <CarimboRef a={a} de={M.ananias + 0.12} txt="AT 5:3" x={CARIMBO_AT.x} y={CARIMBO_AT.y} s={0.9} rot={-6} id="m9At" />
      {clarao > 0.01 && <rect x={0} y={0} width={1080} height={1920} fill="#fff4d6" opacity={clarao} />}
    </g>
  );
};

// ================================================================== planos
export const PLANOS_ITEM3: Plano[] = [
  // m1 · "Três: a mentira pequena." — carimbo 3 → portinha 3; Carneiro esconde a mentirinha; a sombra na parede vira a SOMBRA
  { de: S1, xfade: XF, flash: false, cam: camMentira, cena: cenaMentira, hud: hudMentira },
  // m2 · "Ananias mentiu, e Pedro perguntou" — Pórtico de Salomão; saquinho na pilha, outro escondido; Pedro aponta; AT 5:3
  { de: S2, xfade: XF, flash: false, cam: camAnanias, cena: cenaAnanias, hud: hudAnanias },
  // m3 · "por que Satanás encheu o coração dele." — raio-X: o coração enche de fumaça roxa (HIT em "encheu")
  // (troca SEM dissolver: o m2 termina num arranque de zoom pro peito dele e o m3 já começa perto e assenta)
  { de: S3, flash: false, cam: camRaioX, cena: cenaRaioX, hud: hudRaioX },
];
// marcas exportadas para conferência (stills)
export const MARCAS_ITEM3 = { ...M, S1, S2, S3, FIM: T.E1 - 0.15 };
