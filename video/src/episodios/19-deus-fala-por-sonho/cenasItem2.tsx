// Ep. 19 — MÓDULO ITEM 2 ("de mentira"), de T.I2a − 0,12 até T.I3a − 0,12. Roxo-acinzentado sinistro (ROXO_MENTIRA, LILAS).
// ids SVG com prefixo "i2". Tudo ancorado na fala (w/T). Peças próprias em elenco_item2.tsx.
//   p1 "Dois: de mentira."           palco roxo; o SONHADOR (roupa chamativa, máscara sorridente) entra deslizando e acena; a nuvem MENTIRA
//                                    do Hud19 acende sozinha em "Dois:"; letreiro DE MENTIRA.
//   p2 "E esse é o perigoso."        close na máscara: os olhinhos espiam pelos furos e, em "perigoso" (GOLPE 1: clarão + tremor), a máscara
//                                    escorrega até o peito e mostra a cara ruim; a sombra dele cresce na parede com olhos lilás.
//   p3 "Tem gente que usa sonho pra mandar em você."  ele recoloca a máscara; a nuvem de sonho sai da cabeça dele e, em "mandar",
//                                    solta fios de marionete até a ovelha de pijama (esquerda), que dá trancos nos braços.
//   p4 "Sonhei que você tem que me dar dinheiro."     nuvem com monte de moedas; ele estende a mão; em "dinheiro" 3 moedas pulam da mão da ovelha pra dele.
//   p5 "Sonhei que fulano tá contra você."            ele cochicha no ouvido da ovelha e aponta outra ovelha ao fundo; em "contra" ela fica roxa,
//                                    com sombra; a ovelha de pijama desconfia.
//   p6 "Deus avisou em Jeremias vinte e três:"         Jeremias à DIREITA, no facho de luz, com o rolo, aponta as silhuetas dos falsos; carimbo JR 23.
//   p7 "tem gente contando sonho que eu nunca mandei." 3 falsos profetas em caixotes gritam SONHEI! (um por palavra); em "nunca"/"mandei"
//                                    um X vermelho enorme (GOLPE 2: tremor + clarão) e os balões murcham.
//   p8 "E perguntou: o que a palha tem a ver com o trigo?"  close na palha cinza seca tremendo no vento; em "palha" o vento leva tudo;
//                                    a câmera abre e em "trigo" o feixe dourado fica firme e a luz dourada volta pela direita (prepara o item 3).
import React from "react";
import { Easing } from "remotion";
import type { Plano, Cam, Pt } from "./comum";
import { T, w, ir, pk, tremor, L, LILAS, DOURADO, FONTE } from "./comum";
import { OvelhaPijama, Hud19, NuvemSonho19 } from "./elenco19";
import { Ovelha2 } from "../../estilo/v2/ovelha2";
import { Pessoa2, PROFETA2, PELE } from "../../estilo/v2/pessoa2";
import type { Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Pergaminho2 } from "../../estilo/v2/ovelha2";
import { acao } from "../../estilo/dinamica";
import { Letreiro9, CarimboRef } from "../../curtos/09-portas/elenco_portas";
import { Glow } from "../../curtos/06-anjo-na-casa/elenco_casa_anjo";
import {
  FundoMentira, FiltroRoxo, Sonhador, SombraParede, MoedaOuro, MonteMoedas, Caixote, BalaoGrito, XGrande, Palha, FeixeTrigo, VentoRisco,
} from "./elenco_item2";

// ------------------------------------------------------------------ utilidades
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const f1 = (n: number) => n.toFixed(1);
const fr = (v: number) => v - Math.floor(v);
const lerp = (x: number, y: number, t: number) => x + (y - x) * t;
const lerpP = (p: Pt, q: Pt, t: number): Pt => [lerp(p[0], q[0], t), lerp(p[1], q[1], t)];
const io = Easing.inOut(Easing.cubic);
const sai = Easing.out(Easing.cubic);
const lin = (x: number) => x;
/** pulso 0→1→0 em volta de t */
const bump = (a: number, t: number, up = 0.08, dn = 0.3) => (a < t - up || a > t + dn ? 0 : a < t ? sai((a - (t - up)) / up) : 1 - io((a - t) / dn));
/** piscada: fecha ~0,1 s a cada ~2,4 s (fase k) */
const pisca = (a: number, k: number) => fr(a * 0.42 + k * 0.37) < 0.045;
/** câmera com tremor */
const camT = (z: number, x: number, y: number, a: number, hits: number[], amp = 16): Cam => {
  const [dx, dy] = tremor(a, hits, amp, 0.4);
  return [z, x - dx / z, y - dy / z];
};
/** clarão do golpe (hud) */
const Clarao: React.FC<{ a: number; t: number; cor?: string; op?: number }> = ({ a, t, cor = "#f3e9ff", op = 0.5 }) => {
  const k = op * bump(a, t, 0.02, 0.3);
  return k > 0.01 ? <rect x={0} y={0} width={1080} height={1920} fill={cor} opacity={k} /> : null;
};
/** rótulo grande na cena (Londrina com contorno) */
const Rotulo: React.FC<{ txt: string; x: number; y: number; k: number; cor: string; tam?: number; rot?: number }> = ({ txt, x, y, k, cor, tam = 86, rot = -3 }) =>
  k > 0.001 ? (
    <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${rot}) scale(${f1(k)})`}>
      <text x={0} y={0} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={cor} stroke={L} strokeWidth={14} paintOrder="stroke" strokeLinejoin="round" letterSpacing={2}>{txt}</text>
    </g>
  ) : null;

// ------------------------------------------------------------------ marcas na fala
const M = {
  dois: w("I2a", "Dois:"), mentira: w("I2a", "mentira."), esse: w("I2a", "esse"), perigoso: w("I2a", "perigoso."),
  usa: w("I2b", "usa"), sonho: w("I2b", "sonho"), mandar: w("I2b", "mandar"), voce1: w("I2b", "você."),
  sonhei1: w("I2b", "Sonhei", 1), dar: w("I2b", "dar"), dinheiro: w("I2b", "dinheiro."),
  sonhei2: w("I2b", "Sonhei", 2), fulano: w("I2b", "fulano"), contra: w("I2b", "contra"), voce3: w("I2b", "você.", 3),
  avisou: w("I2c", "avisou"), jeremias: w("I2c", "Jeremias"), tres: w("I2c", "três:"),
  temC: w("I2c", "tem"), gente: w("I2c", "gente"), contando: w("I2c", "contando"), sonhoC: w("I2c", "sonho"), nunca: w("I2c", "nunca"), mandei: w("I2c", "mandei."),
  perguntou: w("I2d", "perguntou:"), palha: w("I2d", "palha"), trigo: w("I2d", "trigo?"),
};
// inícios dos planos
const P1 = T.I2a - 0.12, P2 = M.esse - 0.25, P3 = T.I2b - 0.1, P4 = M.sonhei1 - 0.12, P5 = M.sonhei2 - 0.12;
const P6 = T.I2c - 0.12, P7 = M.temC - 0.11, P8 = T.I2d - 0.12;
export const FIM_ITEM2 = T.I3a - 0.12;
/** golpes principais do item 2 */
const HIT1 = M.perigoso, HIT2 = M.mandei;

// ================================================================== p1 — o sonhador entra ("Dois: de mentira.")
const S1 = { x0: -260, x1: 470, y: 1310, s: 1.75 };
const xSonh1 = (a: number) => lerp(S1.x0, S1.x1, ir(a, P1, P1 + 0.75, 0, 1, sai));
const cena1 = (a: number) => {
  const x = xSonh1(a);
  const anda = c01((P1 + 0.75 - a) / 0.75);
  const pula = Math.abs(Math.sin(a * 9)) * 14 * anda;
  const aceno = a > M.mentira - 0.25 ? 1 : 0;
  const kA = ir(a, M.mentira - 0.3, M.mentira, 0, 1, sai);
  const ondula = Math.sin((a - M.mentira) * 12) * 16 * aceno;
  return (
    <g>
      <FundoMentira a={a} id="i2f1" chao={1310} foco={[480, 1000]} />
      {/* sombra dele na parede, seguindo */}
      <g transform={`translate(${f1(x + 110)} 1300)`}><SombraParede k={0.45} s={1.15} /></g>
      <g transform={`translate(${f1(x)} ${f1(S1.y - pula)}) scale(${S1.s}) rotate(${f1(-6 * anda)})`} filter="url(#t2)">
        <Sonhador id="i2s1" vira={0.15 * anda} incl={-4 * anda + 3 * Math.sin(a * 2)}
          maoE={anda > 0.05 ? [-104, -196] : lerpP([-104, -196], [-58, -150], kA)}
          maoD={anda > 0.05 ? [104, -196] : lerpP([104, -196], [112 + ondula, -300], kA)}
          olharM={[4 * Math.sin(a * 1.7), 0]} piscar={pisca(a, 1)} />
      </g>
    </g>
  );
};
const cam1: Plano["cam"] = (a) => [ir(a, P1, P2, 1, 1.06, lin), 520, 1010];
const hud1 = (a: number) => (
  <g>
    <Hud19 a={a} />
    <Letreiro9 a={a} de={M.mentira - 0.04} linhas={["DE MENTIRA"]} destaque="MENTIRA" y={520} tam={104} id="i2L1" />
  </g>
);

// ================================================================== p2 — close: a máscara escorrega ("E esse é o perigoso.")
const mascaraCai = (a: number) => c01(acao(a, HIT1 - 0.03, 0, 1, { prep: 0.22, dur: 0.16, recuo: 0.08, sobra: 0.05, assenta: 0.35 }));
const cena2 = (a: number) => {
  const m = mascaraCai(a);
  const kS = ir(a, HIT1 - 0.05, HIT1 + 0.4, 0, 1, sai);
  const espia = a < M.esse ? Math.sin((a - P2) * 7) * 5 : lerp(5, 0, ir(a, M.esse, M.esse + 0.2, 0, 1));
  return (
    <g>
      <FundoMentira a={a} id="i2f2" chao={1950} foco={[470, 1100]} />
      {/* a sombra na parede cresce e acende os olhos */}
      <g transform={`translate(${f1(640 + 60 * kS)} 1700)`}><SombraParede k={0.4 + 0.5 * kS} olhos={kS} s={1.6 + 0.6 * kS} /></g>
      <g transform={`translate(470 1960) scale(3.1)`} filter="url(#t2)">
        <Sonhador id="i2s2" mascara={m} queda={300} malvado={ir(a, HIT1 - 0.1, HIT1 + 0.05, 0, 1)} incl={-6 * kS + 1.5 * Math.sin(a * 2)} vira={-0.05}
          maoE={[-66, -128]} maoD={[66, -128]} olharM={[espia, 0]} piscar={pisca(a, 2) && a < HIT1 - 0.2} />
      </g>
    </g>
  );
};
const cam2: Plano["cam"] = (a) => {
  const z = a < HIT1 ? ir(a, P2, HIT1, 1.0, 1.07, io) : ir(a, HIT1, P3, 1.12, 1.15, lin);
  return camT(z, 480, a < HIT1 ? 1040 : 1080, a, [HIT1], 22);
};
const hud2 = (a: number) => (
  <g>
    <Hud19 a={a} />
    <Clarao a={a} t={HIT1} cor="#e6dcff" op={0.55} />
  </g>
);

// ================================================================== p3 — a nuvem dele solta fios de marionete ("Tem gente que usa sonho pra mandar em você.")
const OV3 = { x: 270, y: 1300, s: 1.55 }, SO3 = { x: 700, y: 1300, s: 1.5 };
const NV3 = { x: 400, y: 640, rx: 230, ry: 135 };
/** trancos da marionete: 0 = solta, 1 = braços pra cima, 2 = torto */
const maosOv3 = (a: number): [Pt, Pt] => {
  const k1 = c01(acao(a, M.mandar + 0.1, 0, 1, { prep: 0.08, dur: 0.1, recuo: 0.1, sobra: 0.2, assenta: 0.35 }));
  const k2 = c01(acao(a, M.voce1 + 0.02, 0, 1, { prep: 0.06, dur: 0.1, recuo: 0.1, sobra: 0.2, assenta: 0.35 }));
  const e1 = lerpP([-70, -62], [-112, -170], k1), d1 = lerpP([70, -62], [112, -170], k1);
  return [lerpP(e1, [-126, -200], k2), lerpP(d1, [104, -76], k2)];
};
const MiolaNuvem: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <rect x={-300} y={-200} width={600} height={400} fill="#4b3a66" />
    {[[-150, -60], [140, -70], [-90, 70], [160, 60], [20, -95]].map(([x, y], i) => (
      <path key={i} transform={`translate(${x} ${y}) scale(${0.8 + 0.25 * Math.sin(a * 3 + i)})`} d="M0 -12 L3 -3 L12 0 L3 3 L0 12 L-3 3 L-12 0 L-3 -3 Z" fill="#e6dcff" opacity={0.8} />
    ))}
    {/* máscara sorridente grande no meio da nuvem */}
    <g transform="translate(0 8) scale(1.25)">
      <path d="M-58 -44 C-20 -60 20 -60 58 -44 C62 6 34 50 0 54 C-34 50 -62 6 -58 -44 Z" fill="#f7f1ff" stroke={L} strokeWidth={4} strokeLinejoin="round" />
      <path d="M-36 -12 Q-24 -28 -12 -12 Q-24 -18 -36 -12 Z M12 -12 Q24 -28 36 -12 Q24 -18 12 -12 Z" fill="#241a2e" stroke={L} strokeWidth={2.6} />
      <path d="M-28 12 Q0 46 28 12 Q0 26 -28 12 Z" fill="#c8392b" stroke={L} strokeWidth={3} strokeLinejoin="round" />
    </g>
  </g>
);
const cena3 = (a: number) => {
  const m = 1 - ir(a, P3 + 0.08, P3 + 0.5, 0, 1, io);
  const kMao = bump(a, P3 + 0.32, 0.26, 0.4);
  const kN = ir(a, M.sonho - 0.08, M.sonho + 0.3, 0, 1, lin);
  const kF = ir(a, M.mandar - 0.06, M.mandar + 0.2, 0, 1, sai);
  const [mE, mD] = maosOv3(a);
  const tranco = bump(a, M.mandar + 0.12, 0.05, 0.3) + bump(a, M.voce1 + 0.04, 0.05, 0.3);
  const susto = a > M.mandar ? 1 : 0;
  // pontos de onde saem os fios (base da nuvem) e onde chegam (mãos e cabeça da ovelha)
  const oy = OV3.y - 22 * tranco;
  const alvoE: Pt = [OV3.x + mE[0] * OV3.s, oy + mE[1] * OV3.s], alvoD: Pt = [OV3.x + mD[0] * OV3.s, oy + mD[1] * OV3.s];
  const alvoC: Pt = [OV3.x + 10, oy - 300 * OV3.s];
  const fios: [Pt, Pt][] = [[[NV3.x - 150, NV3.y + 95], alvoE], [[NV3.x - 60, NV3.y + 128], alvoC], [[NV3.x + 60, NV3.y + 122], alvoD]];
  // o sonhador rege: mão esquerda erguida mexendo os dedos
  const rege = ir(a, M.usa - 0.2, M.usa + 0.2, 0, 1, sai);
  const puxa = 18 * (bump(a, M.mandar + 0.08, 0.06, 0.3) + bump(a, M.voce1, 0.06, 0.3));
  return (
    <g>
      <FundoMentira a={a} id="i2f3" chao={1300} foco={[480, 1000]} />
      <g transform={`translate(${SO3.x + 110} 1290)`}><SombraParede k={0.4} s={1.05} /></g>
      {/* ovelha de pijama (esquerda) */}
      <g transform={`translate(${OV3.x} ${f1(oy)}) scale(${OV3.s})`} filter="url(#t2)">
        <OvelhaPijama id="i2o3" expr={susto ? "medo" : "surpresa"} vira={0.35} olhar={susto ? [-2, -8] : [6, 0]} maoE={mE} maoD={mD}
          reacao={susto > 0 && a < M.mandar + 0.7} orelha={0.3 * susto} gorro={8 * Math.sin(a * 3) + 14 * tranco} piscar={pisca(a, 3)} />
      </g>
      {/* o sonhador (direita) recoloca a máscara e rege */}
      <g transform={`translate(${SO3.x} ${SO3.y}) scale(${SO3.s})`} filter="url(#t2)">
        <Sonhador id="i2s3" mascara={m} malvado={1} vira={-0.3} incl={-3 + 2 * Math.sin(a * 2.2)}
          maoD={lerpP([66, -128], [34, -262], kMao)}
          maoE={lerpP([-66, -128], [-96, -258 - puxa], rege)} olharM={[-4, 1]} piscar={pisca(a, 4)} />
      </g>
      {/* a nuvem de sonho dele, com os fios */}
      <NuvemSonho19 x={NV3.x} y={NV3.y} rx={NV3.rx} ry={NV3.ry} k={kN} cauda={[SO3.x - 20, SO3.y - 330 * SO3.s]} cor="#4b3a66" tom={LILAS} id="i2n3">
        <MiolaNuvem a={a} />
      </NuvemSonho19>
      {kF > 0.001 && (
        <g strokeLinecap="round">
          {fios.map(([p, q], i) => {
            const e = lerpP(p, q, c01(kF * 1.15 - i * 0.07));
            return (
              <g key={i}>
                <path d={`M${f1(p[0])} ${f1(p[1])} L${f1(e[0])} ${f1(e[1])}`} stroke={L} strokeWidth={6} opacity={0.7} />
                <path d={`M${f1(p[0])} ${f1(p[1])} L${f1(e[0])} ${f1(e[1])}`} stroke="#efe9ff" strokeWidth={3} />
              </g>
            );
          })}
        </g>
      )}
    </g>
  );
};
const cam3: Plano["cam"] = (a) => [ir(a, P3, P4, 1.08, 1.13, lin), 500, 1010];

// ================================================================== p4 — "Sonhei que você tem que me dar dinheiro."
const OV4 = { x: 240, y: 1330, s: 1.8 }, SO4 = { x: 690, y: 1330, s: 1.65 };
const MAO_OV4: Pt = [80, -100], PALMA4: Pt = [-120, -150];
const T_MOEDA = [0, 0.13, 0.26].map((d) => M.dinheiro - 0.04 + d);
const DUR_MOEDA = 0.34;
const cena4 = (a: number) => {
  const kN = ir(a, M.sonhei1 - 0.06, M.sonhei1 + 0.3, 0, 1, lin);
  const kP = c01(acao(a, M.dar - 0.05, 0, 1, { prep: 0.2, dur: 0.14, recuo: 0.12, sobra: 0.1, assenta: 0.35 }));
  const palma = lerpP([-66, -128], PALMA4, kP);
  const maoOv = lerpP([66, -80], MAO_OV4, ir(a, M.dar - 0.3, M.dar + 0.1, 0, 1, sai));
  const saiu = T_MOEDA.filter((t) => a >= t).length;
  const chegou = T_MOEDA.filter((t) => a >= t + DUR_MOEDA).length;
  const pOv: Pt = [OV4.x + maoOv[0] * OV4.s, OV4.y + maoOv[1] * OV4.s - 14];
  const pPa: Pt = [SO4.x + palma[0] * SO4.s, SO4.y + palma[1] * SO4.s - 16];
  return (
    <g>
      <FundoMentira a={a} id="i2f4" chao={1330} foco={[460, 1020]} />
      <g transform={`translate(${SO4.x + 100} 1320)`}><SombraParede k={0.4} s={1.1} /></g>
      <g transform={`translate(${OV4.x} ${OV4.y}) scale(${OV4.s})`} filter="url(#t2)">
        <OvelhaPijama id="i2o4" expr="triste" vira={0.45} orelha={0.45} olhar={a < M.dar ? [6, -4] : [8, 2]} maoE={[-62, -70]} maoD={maoOv}
          objD={saiu < 3 ? <g transform="translate(0 -6)">{Array.from({ length: 3 - saiu }, (_, i) => <g key={i} transform={`translate(0 ${-i * 7})`}><ellipse rx={20} ry={8} fill="#f2c14e" stroke={L} strokeWidth={3} /></g>)}</g> : undefined}
          piscar={pisca(a, 5)} />
      </g>
      <g transform={`translate(${SO4.x} ${SO4.y}) scale(${SO4.s})`} filter="url(#t2)">
        <Sonhador id="i2s4" malvado={1} vira={-0.35} incl={-4 * kP + 2 * Math.sin(a * 2)} maoE={palma} maoD={[58, -150]}
          olharM={a < M.dar ? [-3, 0] : [-5, 4]} piscar={pisca(a, 6)}
          objE={chegou > 0 ? <g transform="translate(0 -14)">{Array.from({ length: chegou }, (_, i) => <g key={i} transform={`translate(${i * 3} ${-i * 7})`}><ellipse rx={19} ry={7.5} fill="#f2c14e" stroke={L} strokeWidth={3} /></g>)}</g> : undefined} />
      </g>
      {/* moedas pulando de uma mão pra outra */}
      {T_MOEDA.map((t, i) => {
        if (a < t || a >= t + DUR_MOEDA) return null;
        const k = (a - t) / DUR_MOEDA;
        const x = lerp(pOv[0], pPa[0], k), y = lerp(pOv[1], pPa[1] - i * 10, k) - 4 * 95 * k * (1 - k);
        return <g key={i} transform={`translate(${f1(x)} ${f1(y)})`}><MoedaOuro gira={k * 2 + i * 0.3} s={1.5} /></g>;
      })}
      {/* "sonhei": nuvem com o monte de moedas */}
      <NuvemSonho19 x={470} y={600} rx={225} ry={140} k={kN} cauda={[SO4.x - 30, SO4.y - 340 * SO4.s]} cor="#4b3a66" tom={LILAS} id="i2n4">
        <rect x={-300} y={-200} width={600} height={400} fill="#4b3a66" />
        <ellipse cx={0} cy={40} rx={170} ry={60} fill={DOURADO} opacity={0.25} />
        <g transform="translate(0 70) scale(2.1)"><MonteMoedas n={9} /></g>
        {[[-120, -60], [110, -70], [30, -100]].map(([x, y], i) => (
          <path key={i} transform={`translate(${x} ${y}) scale(${0.9 + 0.3 * Math.sin(a * 4 + i)})`} d="M0 -14 L3.5 -3.5 L14 0 L3.5 3.5 L0 14 L-3.5 3.5 L-14 0 L-3.5 -3.5 Z" fill="#fff1b8" />
        ))}
      </NuvemSonho19>
    </g>
  );
};
const cam4: Plano["cam"] = (a) => [ir(a, P4, P5, 1.1, 1.16, lin), 470, 1030];

// ================================================================== p5 — o cochicho ("Sonhei que fulano tá contra você.")
const OV5 = { x: 230, y: 1350, s: 1.8 }, SO5 = { x: 590, y: 1345, s: 1.55 }, FU5 = { x: 795, y: 1010, s: 0.85 };
const cena5 = (a: number) => {
  const kAp = c01(acao(a, M.fulano - 0.04, 0, 1, { prep: 0.16, dur: 0.14, recuo: 0.1, sobra: 0.12, assenta: 0.35 }));
  const kR = ir(a, M.contra - 0.04, M.contra + 0.35, 0, 1, sai);
  const olhaFu = ir(a, M.fulano - 0.1, M.fulano + 0.15, 0, 1, sai);
  const desconfia = a > M.contra - 0.1;
  const fala = a > M.sonhei2 - 0.05 && a < M.voce3 + 0.45;
  return (
    <g>
      <FiltroRoxo id="i2rx5" escuro={0.45} />
      <FundoMentira a={a} id="i2f5" chao={985} foco={[440, 1000]} />
      {/* "fulano", ao fundo à direita: fica roxo e com sombra em "contra" */}
      {kR > 0.01 && <ellipse cx={FU5.x} cy={FU5.y - 130} rx={150 + 40 * kR} ry={190 + 50 * kR} fill="#1a1022" opacity={0.8 * kR} filter="url(#nev2)" />}
      {kR > 0.01 && <path d={`M${FU5.x - 60} ${FU5.y} L${FU5.x - 260} ${FU5.y + 90} L${FU5.x - 120} ${FU5.y + 100} L${FU5.x + 40} ${FU5.y + 6} Z`} fill="#140c1c" opacity={0.55 * kR} />}
      <g transform={`translate(${FU5.x} ${FU5.y}) scale(${FU5.s})`} filter="url(#t2)">
        <g opacity={1 - kR}><Ovelha2 id="i2fu5" expr="feliz" vira={-0.3} maoD={[86, -150 + 10 * Math.sin(a * 6)]} piscar={pisca(a, 7)} /></g>
        {kR > 0.01 && <g opacity={kR} filter="url(#i2rx5)"><Ovelha2 id="i2fv5" expr="firme" vira={-0.3} orelha={0.2} maoD={[70, -62]} /></g>}
      </g>
      {kR > 0.2 && (
        <g opacity={c01((kR - 0.2) * 2)} transform={`translate(${FU5.x} ${FU5.y - 145 * FU5.s * 1.3})`}>
          <path d="M-30 0 Q-18 -10 -6 0 Q-18 -4 -30 0 Z M6 0 Q18 -10 30 0 Q18 -4 6 0 Z" fill="#cdb6ff" />
        </g>
      )}
      {/* o sonhador atrás do ombro dela, cochichando e apontando */}
      <g transform={`translate(${SO5.x} ${SO5.y}) scale(${SO5.s})`} filter="url(#t2)">
        <Sonhador id="i2s5" malvado={1} vira={-0.55} incl={-11 + 1.5 * Math.sin(a * 2.4)} maoE={[-44, -262]}
          maoD={lerpP([66, -128], [96, -250], kAp)} dedoD={kAp > 0.3} olharM={kAp > 0.3 ? [5, -2] : [-5, 2]} piscar={pisca(a, 8)} />
      </g>
      {/* cochicho: risquinhos do lado da boca até a orelha dela */}
      {fala && (
        <g stroke="#efe9ff" strokeWidth={5} fill="none" strokeLinecap="round">
          {[0, 1, 2].map((i) => {
            const k = fr(a * 1.6 + i / 3);
            return <path key={i} d={`M${f1(480 - 60 * k)} ${f1(842 + 12 * i)} q-10 ${f1(10 + 4 * i)} 0 ${f1(24 + 6 * i)}`} opacity={Math.sin(k * Math.PI)} />;
          })}
        </g>
      )}
      {/* a ovelha de pijama (frente, esquerda): escuta, olha pro "fulano" e desconfia */}
      <g transform={`translate(${OV5.x} ${OV5.y}) scale(${OV5.s})`} filter="url(#t2)">
        <OvelhaPijama id="i2o5" expr={desconfia ? "firme" : "surpresa"} vira={lerp(0.2, 0.55, olhaFu)} incl={desconfia ? 6 : 3}
          olhar={[lerp(4, 10, olhaFu), lerp(0, -6, olhaFu)]} orelha={desconfia ? 0.25 : 0} maoE={[-60, -66]} maoD={desconfia ? [40, -96] : [66, -64]} piscar={pisca(a, 9)} />
      </g>
    </g>
  );
};
const cam5: Plano["cam"] = (a) => [ir(a, P5, P6, 1.0, 1.05, lin), ir(a, M.fulano, M.contra + 0.3, 500, 560, io), 1060];
const hud5 = (a: number) => <Hud19 a={a} />;

// ================================================================== p6 — Jeremias ("Deus avisou em Jeremias vinte e três:")
const FALSO1: Omit<Pessoa2Props, "id"> = { tunica: "#8e5aa8", faixa: "#e3b341", cabeca: "touca", cabecaCor: "#5f4a7a", cabecaCor2: "#e3b341", barba: "curta", barbaCor: "#2a1d22", pele: PELE.morena };
const FALSO2: Omit<Pessoa2Props, "id"> = { tunica: "#5f6f9a", faixa: null, manto: { tipo: "faixa", cor: "#b2508e", cor2: "#8e3d70" }, cabeca: "turbante", cabecaCor: "#c9a6e8", barba: "cheia", barbaCor: "#3a2a22", pele: PELE.media };
const FALSO3: Omit<Pessoa2Props, "id"> = { tunica: "#a8506e", faixa: "#e3b341", cabeloTipo: "cacheado", cabelo: "#3a2418", barba: "longa", barbaCor: "#5a4a42", pele: PELE.clara };
const JR = { x: 655, y: 1320, s: 1.8 };
const cena6 = (a: number) => {
  const kAp = c01(acao(a, M.avisou + 0.02, 0, 1, { prep: 0.2, dur: 0.14, recuo: 0.12, sobra: 0.12, assenta: 0.4 }));
  const kL = ir(a, P6, P6 + 0.6, 0.5, 1, sai);
  const kT = bump(a, M.tres + 0.1, 0.15, 0.7);
  return (
    <g>
      <FiltroRoxo id="i2rx6" escuro={0.7} />
      <FundoMentira a={a} id="i2f6" chao={1320} foco={[640, 1000]} facho={kL} />
      <Glow id="i2g6" cx={JR.x} cy={JR.y - 330 * JR.s} rx={300 + 40 * kT} cor="#fbe3a0" op={0.4 + 0.25 * kT} />
      {/* silhuetas dos falsos, no escuro à esquerda */}
      <g opacity={0.85}>
        {[[130, 1330, FALSO1, 0.95], [320, 1310, FALSO3, 0.9]].map(([x, y, pr, s], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`} filter="url(#i2rx6)">
            <Pessoa2 id={`i2sil${i}`} {...(pr as Omit<Pessoa2Props, "id">)} expr="clama" maoE={[-100, -250 + 14 * Math.sin(a * 5 + i)]} maoD={[90, -150]} />
          </g>
        ))}
      </g>
      {/* Jeremias à direita, espelhado: aponta pra esquerda, rolo na outra mão */}
      <g transform={`translate(${JR.x} ${JR.y}) scale(${-JR.s} ${JR.s})`} filter="url(#t2)">
        <Pessoa2 id="i2jr" {...PROFETA2} expr="firme" vira={0.15} incl={-3 + 2 * Math.sin(a * 1.6)}
          maoD={lerpP([66, -128], [120, -248], kAp)} dedoD={kAp > 0.3}
          maoE={[-58, -176]} objE={<g transform="rotate(8)"><Pergaminho2 w={112} h={92} /></g>} piscar={pisca(a, 10)} />
      </g>
    </g>
  );
};
const cam6: Plano["cam"] = (a) => [ir(a, P6, P7, 1.0, 1.07, lin), 560, 1010];
const hud6 = (a: number) => (
  <g>
    <Hud19 a={a} />
    <CarimboRef a={a} de={M.jeremias} txt="JR 23" x={300} y={700} s={1.25} id="i2c6" />
  </g>
);

// ================================================================== p7 — falsos profetas em caixotes ("tem gente contando sonho que eu nunca mandei.")
const PROF = [
  { x: 195, t: M.gente, pr: FALSO1, bx: 200, by: 650, seed: 1 },
  { x: 455, t: M.contando, pr: FALSO2, bx: 455, by: 530, seed: 2 },
  { x: 712, t: M.sonhoC, pr: FALSO3, bx: 680, by: 650, seed: 3 },
];
const TOPO_CX = 1160;
const cena7 = (a: number) => {
  const p1 = ir(a, M.nunca - 0.04, M.nunca + 0.16, 0, 1, sai);
  const p2 = ir(a, HIT2 - 0.04, HIT2 + 0.14, 0, 1, sai);
  const murcha = ir(a, HIT2 + 0.06, HIT2 + 0.4, 0, 1, io);
  return (
    <g>
      <FundoMentira a={a} id="i2f7" chao={1300} foco={[455, 1000]} />
      {/* focos lilás em cada caixote */}
      {PROF.map((p, i) => <path key={i} d={`M${p.x - 40} 300 L${p.x + 40} 300 L${p.x + 150} 1300 L${p.x - 150} 1300 Z`} fill="#cdb6ff" opacity={0.1} />)}
      {PROF.map((p, i) => {
        const grita = a >= p.t - 0.08 && murcha < 0.5;
        const pulo = 26 * bump(a, p.t, 0.08, 0.35);
        const espanto = a > HIT2 + 0.02;
        return (
          <g key={i}>
            <g transform={`translate(${p.x} 1300)`} filter="url(#t2)"><Caixote /></g>
            <g transform={`translate(${p.x} ${f1(TOPO_CX - pulo)})`} filter="url(#t2)">
              <Pessoa2 id={`i2pf${i}`} {...p.pr} expr={espanto ? "espanto" : grita ? "clama" : "fala"} boca={grita ? 1 : 0.2}
                vira={i === 0 ? 0.25 : i === 2 ? -0.25 : 0} incl={grita ? (i - 1) * 4 + 3 * Math.sin(a * 9 + i) : 0}
                maoE={espanto ? [-80, -150] : grita ? [-112, -300 + 12 * Math.sin(a * 8 + i)] : [-66, -128]}
                maoD={espanto ? [80, -150] : grita ? [104, -210] : [66, -128]} piscar={pisca(a, 11 + i)} />
            </g>
          </g>
        );
      })}
      {/* X vermelho por cima de todos */}
      <g transform="translate(455 930)"><XGrande p1={p1} p2={p2} r={330} /></g>
    </g>
  );
};
const baloes7 = (a: number) => {
  const murcha = ir(a, HIT2 + 0.06, HIT2 + 0.4, 0, 1, io);
  return PROF.map((p, i) => {
    const k = ir(a, p.t - 0.04, p.t + 0.22, 0, 1, sai) * (1 - murcha);
    return <g key={i} transform={`translate(${p.bx} ${f1(p.by + 60 * murcha)}) rotate(${(i - 1) * 4})`}><BalaoGrito texto="SONHEI!" k={k} cauda={[p.x - p.bx, 150]} tam={62} treme={a < HIT2 ? 3 : 0} seed={p.seed} /></g>;
  });
};
const cam7: Plano["cam"] = (a) => camT(ir(a, P7, P8, 1.06, 1.11, lin), 455, 1000, a, [HIT2], 20);
const hud7 = (a: number) => (
  <g>
    <Hud19 a={a} />
    <Clarao a={a} t={HIT2} cor="#fff4d6" op={0.45} />
  </g>
);

// ================================================================== p8 — palha × trigo ("E perguntou: o que a palha tem a ver com o trigo?")
const PA = { x: 300, y: 1250, s: 1.35 }, TR = { x: 705, y: 1255, s: 1.0 };
const cena8 = (a: number) => {
  const vento = ir(a, P8 + 0.15, P8 + 0.7, 0.25, 1, sai);
  const voa = ir(a, M.palha + 0.22, M.palha + 1.4, 0, 1, lin);
  const ouro = 0.12 + 0.88 * ir(a, M.trigo - 0.2, M.trigo + 0.7, 0, 1, sai);
  const kTr = ir(a, M.trigo - 0.1, M.trigo + 0.5, 0, 1, sai);
  const kPal = pk(a, M.palha - 0.04, 0.3);
  return (
    <g>
      <FundoMentira a={a} id="i2f8" chao={1250} foco={[320, 1000]} ouro={ouro} />
      <Glow id="i2g8" cx={TR.x} cy={TR.y - 330} rx={320} ry={380} cor="#ffe39a" op={0.15 + 0.5 * kTr} />
      <VentoRisco a={a} k={vento * (1 - 0.6 * kTr)} y0={760} y1={1180} n={7} />
      <g transform={`translate(${PA.x} ${PA.y}) scale(${PA.s})`} filter="url(#t2)"><Palha a={a} voa={voa} vento={vento} /></g>
      <g transform={`translate(${TR.x} ${TR.y}) scale(${TR.s})`} filter="url(#t2)"><FeixeTrigo balanca={2.5 * Math.sin(a * 2.3) * vento * (1 - 0.6 * kTr)} /></g>
      {/* brilhinhos no trigo */}
      {kTr > 0.05 && [[-90, -520], [80, -470], [-20, -600], [110, -380]].map(([x, y], i) => (
        <path key={i} transform={`translate(${TR.x + x} ${TR.y + y}) scale(${f1(kTr * (0.8 + 0.3 * Math.sin(a * 5 + i)))})`} d="M0 -16 L4 -4 L16 0 L4 4 L0 16 L-4 4 L-16 0 L-4 -4 Z" fill="#fff6d6" stroke={L} strokeWidth={2} />
      ))}
      <Rotulo txt="PALHA" x={PA.x - 20} y={800} k={kPal} cor="#cfc9bb" rot={-4 - 6 * voa} />
      <Rotulo txt="TRIGO" x={TR.x - 15} y={610} k={pk(a, M.trigo - 0.04, 0.3)} cor={DOURADO} rot={3} />
    </g>
  );
};
const cam8: Plano["cam"] = (a) => {
  if (a < M.palha - 0.1) return [ir(a, P8, M.palha - 0.1, 1.45, 1.5, lin), 340, 1030];
  if (a < M.trigo - 0.15) {
    const k = ir(a, M.palha - 0.1, M.palha + 0.55, 0, 1, io);
    return [lerp(1.5, 1.0, k), lerp(340, 540, k), lerp(1030, 960, k)];
  }
  const k = ir(a, M.trigo - 0.15, M.trigo + 0.6, 0, 1, io);
  return [lerp(1.0, 1.12, k), lerp(540, 640, k), lerp(960, 980, k)];
};

// ================================================================== lista de planos
export const PLANOS_ITEM2: Plano[] = [
  { de: P1, cam: cam1, cena: cena1, hud: hud1 },
  { de: P2, xfade: 0.2, cam: cam2, cena: cena2, hud: hud2, escuro: (a) => 0.22 * ir(a, HIT1, HIT1 + 0.3, 0, 1) },
  { de: P3, xfade: 0.24, cam: cam3, cena: cena3, hud: (a) => <Hud19 a={a} /> },
  { de: P4, xfade: 0.2, cam: cam4, cena: cena4, hud: (a) => <Hud19 a={a} /> },
  { de: P5, xfade: 0.22, cam: cam5, cena: cena5, hud: hud5 },
  { de: P6, xfade: 0.26, cam: cam6, cena: cena6, hud: hud6 },
  { de: P7, xfade: 0.24, cam: cam7, cena: (a) => <g>{cena7(a)}{baloes7(a)}</g>, hud: hud7 },
  { de: P8, xfade: 0.26, cam: cam8, cena: cena8, hud: (a) => <Hud19 a={a} /> },
];

/** efeitos sonoros do item 2 (instante exato da ação) */
export const SFX_ITEM2: { t: number; sfx: string; forca?: number }[] = [
  { t: M.dois, sfx: "brilho", forca: 0.5 },
  { t: HIT1, sfx: "tum", forca: 1 },
  { t: M.sonho - 0.05, sfx: "pop", forca: 0.4 },
  { t: M.mandar + 0.05, sfx: "whoosh", forca: 0.5 },
  { t: M.sonhei1, sfx: "pop", forca: 0.35 },
  { t: M.dinheiro, sfx: "moedas", forca: 0.8 },
  { t: M.contra, sfx: "tum", forca: 0.6 },
  { t: M.jeremias, sfx: "carimbo", forca: 0.8 },
  { t: M.gente, sfx: "multidao", forca: 0.5 },
  { t: M.nunca, sfx: "whoosh", forca: 0.6 },
  { t: HIT2, sfx: "carimbo", forca: 1 },
  { t: P8 + 0.2, sfx: "vento", forca: 0.6 },
  { t: M.palha + 0.22, sfx: "whoosh", forca: 0.4 },
  { t: M.trigo, sfx: "brilho", forca: 0.7 },
];
