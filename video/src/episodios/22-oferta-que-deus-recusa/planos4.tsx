// Planos do ep. 22 — PARTE 4 (T.I3a − 0,12 → T.I4a − 0,12): item 3 "A QUE SOBRA" (Ml 1:8), tom CÔMICO, meio-dia, saturado.
//  p1  I3a  "Três: a oferta que sobra."        virada de página → pátio do templo, fila com bode (muleta), boi (cachecol), pomba (tapa-olho)
//  p2  I3b  "No tempo de Malaquias… templo"   câmera corre pela fila até o sacerdote, que chama o próximo
//  p3  I3b  "o animal cego, o manco, o doente" desfile: pomba de tapa-olho bate na coluna · bode de muleta pula · boi espirra no sacerdote
//  p4  I3b  "O que ninguém queria."            close do sacerdote: careta, tampa o nariz; os três bichos esperando
//  p5  I3c  "E Deus respondeu com ironia:"     luz do alto, todos olham pra cima; CARIMBO "ML 1:8" (golpe)
//  p6  I3c  "oferece isso pro teu governador." sala do governador persa: o homem entra todo orgulhoso com o bode de muleta
//  p7  I3c  "Vê se ele te recebe."             sobrancelha erguida; os guardas CRUZAM AS LANÇAS (golpe); o bode tosse
//  p8  I3c  "Malaquias um, oito."              o governador enxota; o homem sai de ré, murcho; carimbo ML 1:8 no canto
//  p9  I3d  "Deus não é a lixeira da sobra."   as sobras voam pra lixeira SOBRA; a TAMPA BATE (golpe) e o X vermelho
//  p10 I3d  "Nem do dinheiro,"                 ovelha de terno cata moedinha no fundo do bolso (sai uma traça) e põe no envelope
//  p11 I3d  "nem do tempo."                    relógio do dia em pizza: as fatias tomam tudo e sobra só uma fatiinha
//  p12 I3e  "Sabe quando sobram cinco minutos antes de dormir," cama, celular 23:55 rolando, bocejo
//  p13 I3e  "e você pensa: esse é de Deus?"   balão de pensamento (fatiinha + "?"); 23:59, "amém…" de 5 s num bocejo; dorme, celular cai
//  p14 I3e  "Provérbios três, nove:"          dormindo; CARIMBO "PV 3:9" (golpe); a janela começa a clarear
//  p15 I3e  "honra a Deus com"                amanhecer: despertador 06:00, ela acorda, se espreguiça e pega a Bíblia (o celular vibra, ignorado)
//  p16 I3e  "o primeiro."                     na janela com sol, abre a Bíblia (luz)
//  p17 I3e  "Não com o resto."                tela dividida O PRIMEIRO × O RESTO; o X vermelho bate no resto; o rastreador acende o item 3
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { Carimbo, XErrado } from "../../estilo/tintaPapel";
import { acao, amassa, arco, balanco, congela, QuadroImpacto, SS, tremor } from "../../estilo/dinamica";
import { Fio, Pt } from "../../estilo/v2/base";
import { M as MO, Pergaminho2 } from "../../estilo/v2/ovelha2";
import { Brilhos, Cam3, camEntre, Em, ir, linear, mola, pisca } from "../04-como-vai-ser-o-ceu/kit";
import { BibliaTerno, OvelhaTerno, OvelhaTernoProps } from "../18-nunca-te-conheci/terno";
import { CarimboBate } from "../18-nunca-te-conheci/elenco1";
import { ET, H, INICIO_PARTE, Plano, Ps, T, w, wf } from "./comum";
import {
  BalaoAmem, BalaoPensa4, BibliaAberta4, Despertador4, Relogio4, Bode4, Boi4, Careta, Celular4, ChapeuPersa, EnvelopeOferta4, ExprBicho, GOVERNADOR, GUARDA, HOMEM_BOI, Lanca4, Lixeira4, Moeda4,
  MULHER_POMBA, OFERTANTE, Peitoral, Pomba4, RostoP, SACERDOTE, SobrancelhaErguida, Traca4, Zzz,
} from "./elenco4";
import { CobertaNoite4, FundoLixeira4, Inspecao4, Janela4, Palacio4, PatioTemplo4, Quarto4, SalaIgreja4, TronoFrente4, TronoFundo4 } from "./elenco4_cenas";

const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
const c01 = (x: number) => Math.max(0, Math.min(1, x));
const somaT = (...l: [number, number][]): [number, number] => l.reduce((s, x) => [s[0] + x[0], s[1] + x[1]], [0, 0]);
const L = "#3b2416";
/** camada SVG da cena (o filtro de tinta v2 vai em cada grupo desenhado) */
const V: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>
);
/** câmera: empurra devagar até o golpe t, soco curto, depois continua devagar */
const camGolpe = (t: number, de: number, c0: Cam3, c1: Cam3, c2: Cam3, c3: Cam3) => (a: number, _de: number, ate: number): Cam3 =>
  a < t - 0.04 ? camEntre(a, de, t, c0, c1) : a < t + 0.16 ? camEntre(a, t - 0.04, t + 0.16, camEntre(t - 0.04, de, t, c0, c1), c2, Easing.out(Easing.cubic)) : camEntre(a, t + 0.16, ate, c2, c3);
const camPush = (c0: Cam3, c1: Cam3, ease = Easing.inOut(Easing.quad)) => (a: number, de: number, ate: number): Cam3 => camEntre(a, de, ate, c0, c1, ease);

// ================================================================== âncoras (todas nas palavras de words.json)
const M = {
  tres: w("I3a", "Três:"), oferta: w("I3a", "oferta"), sobra: w("I3a", "sobra."),
  no: w("I3b", "No"), malaquias: w("I3b", "Malaquias,"), povo: w("I3b", "povo"), templo: w("I3b", "templo"),
  animal: w("I3b", "animal"), cego: w("I3b", "cego,"), manco: w("I3b", "manco,"), doente: w("I3b", "doente."), fimDoente: wf("I3b", "doente."),
  o2: w("I3b", "O", 5), ninguem: w("I3b", "ninguém"), queria: w("I3b", "queria."),
  e: T.I3c, deus: w("I3c", "Deus"), respondeu: w("I3c", "respondeu"), ironia: w("I3c", "ironia:"),
  oferece: w("I3c", "oferece"), teu: w("I3c", "teu"), governador: w("I3c", "governador."), fimGov: wf("I3c", "governador."),
  ve: w("I3c", "Vê"), recebe: w("I3c", "recebe."), malaquias2: w("I3c", "Malaquias"), um: w("I3c", "um,"), oito: w("I3c", "oito."),
  deus2: w("I3d", "Deus"), lixeira: w("I3d", "lixeira"), sobra2: w("I3d", "sobra."), nem: w("I3d", "Nem"), dinheiro: w("I3d", "dinheiro,"),
  nem2: w("I3d", "nem", 2), tempo2: w("I3d", "tempo."),
  sabe: w("I3e", "Sabe"), e2: w("I3e", "e"), cinco: w("I3e", "cinco"), dormir: w("I3e", "dormir,"), pensa: w("I3e", "pensa:"), esse: w("I3e", "esse"), deus3: w("I3e", "Deus?"),
  proverbios: w("I3e", "Provérbios"), honra: w("I3e", "honra"), deus4: w("I3e", "Deus", 2), primeiro: w("I3e", "primeiro."),
  nao: w("I3e", "Não"), resto: w("I3e", "resto."), fimResto: wf("I3e", "resto."),
};
const INICIO = INICIO_PARTE[4];
// a parte termina em T.I4a − 0,12 (início da parte 5)

// --- instantes da ação (derivados das palavras)
/** p3: pomba bate na coluna; bode pula (3 pousos); boi entra e espirra */
const P0 = M.animal - 0.14, BONK = M.cego + 0.05, DESL0 = BONK + 0.2, DESL1 = BONK + 0.52;
const HOP = [M.manco - 0.28, M.manco - 0.02, M.manco + 0.25, M.manco + 0.52]; // decolagem + 3 pousos
const HOPX = [-300, 40, 310, 580];
const BOI0 = M.doente - 0.32, BOI1 = M.doente + 0.3, BOIX = 220, INSP = M.doente + 0.36, BLAST = M.fimDoente - 0.14;
/** p4: careta 3 quadros antes de "ninguém" */
const CARETA = M.ninguem - 0.1;
/** p5: luz desce; carimbo */
const LUZ = M.deus - 0.04, CARIMBO = M.ironia;
/** p6–p8 */
const ENTRA0 = M.oferece - 0.08, ENTRA1 = M.governador - 0.02, APRESENTA = M.governador + 0.1;
const CLOSE = APRESENTA + 0.35, SOBR = CLOSE + 0.12, PASSO0 = M.ve + 0.2, PASSO1 = M.recebe - 0.2, CRUZA = M.recebe, ESTALO = CRUZA - 0.09;
const COF = [M.recebe + 0.36, M.recebe + 0.62, M.recebe + 0.84];
const XOTA = [M.malaquias2 + 0.42, M.malaquias2 + 0.72];
const SAI0 = M.malaquias2 + 0.2, SAI1 = M.oito + 0.75, DESCRUZA = M.oito + 0.15;
/** p9: sobras voam pra lixeira; etiqueta; tampa bate; X */
const VOOS = [0, 1, 2, 3].map((i) => T.I3d - 0.06 + i * 0.22);
const ETI = M.sobra2 - 0.12, TAMPA = M.sobra2 + 0.3, XIS = TAMPA + 0.12;
/** p10: cava no bolso, puxa (sai a traça), põe as moedinhas no envelope */
const PUXA = M.dinheiro - 0.06, LEVA = M.dinheiro + 0.24, SOLTA = M.dinheiro + 0.4;
/** p11: as fatias do dia enchem o relógio; a fatiinha que sobra salta em "tempo" */
const PIZ0 = M.nem2 - 0.04, PIZ1 = M.tempo2 + 0.02, FATIA = M.tempo2 + 0.06;
/** p12–p14: cama de noite. 23:55 rolando o feed; bocejo em "dormir"; pensa; 23:59 "amém…" em "esse é de Deus?", dorme, celular cai */
const E2 = M.e2 - 0.1;
const BOC1 = M.dormir, PENSA = M.pensa - 0.06, BOCEJO = M.esse - 0.04, AMEM = M.deus3 - 0.12, DORME0 = M.deus3 + 0.5, DORME1 = M.deus3 + 0.8, CAI = M.deus3 + 0.84;
const PV = M.proverbios, AURORA0 = M.proverbios + 1.2, AURORA1 = M.honra + 0.3;
/** p15–p16: despertador 06:00, acorda, pega a Bíblia; abre na janela em "primeiro" */
const ALARME = M.honra - 0.1, ACORDA = M.honra + 0.06, PEGA = M.honra + 0.3, ABRE = M.primeiro - 0.12;
/** p17: tela dividida; X no resto; o rastreador acende no fim de "resto" */
const DIVIDE = M.nao - 0.1, XRESTO = M.resto + 0.12, ACENDE = M.fimResto - 0.12;

// ================================================================== peças de movimento
/** pulinhos periódicos (bode de muleta andando): deslocamento vertical, squash e ângulo da muleta */
const pulinhos = (a: number, t0: number, per: number, h: number) => {
  const u = (a - t0) / per, ph = u - Math.floor(u);
  const ar = ph < 0.55 ? Math.sin((ph / 0.55) * Math.PI) : 0;
  const ult = t0 + (Math.floor(u - 0.55) + 0.55) * per;
  const ss = a >= ult && ult >= t0 ? amassa(a, [ult], 0.14, 0.26) : ([1, 1] as [number, number]);
  return { dy: -h * ar, ss, mul: ph < 0.55 ? -10 * Math.cos((ph / 0.55) * Math.PI) : 6 * (1 - (ph - 0.55) / 0.45) };
};
/** caminhar de gente: balanço vertical e leve rotação */
const anda = (a: number, ritmo = 3.2, amp = 7) => ({ dy: -Math.abs(Math.sin(a * Math.PI * ritmo)) * amp, rot: 1.6 * Math.sin(a * Math.PI * ritmo) });
/** corda entre dois pontos (com barriga) */
const Corda: React.FC<{ p0: Pt; p1: Pt; barriga?: number }> = ({ p0, p1, barriga = 30 }) => {
  const mx = (p0[0] + p1[0]) / 2, my = (p0[1] + p1[1]) / 2 + barriga;
  return (
    <g fill="none" strokeLinecap="round">
      <path d={`M${p0[0]} ${p0[1]} Q${mx} ${my} ${p1[0]} ${p1[1]}`} stroke={L} strokeWidth={7} />
      <path d={`M${p0[0]} ${p0[1]} Q${mx} ${my} ${p1[0]} ${p1[1]}`} stroke="#c9a26a" strokeWidth={3} />
    </g>
  );
};
/** bode posicionado (pés em x,y), com squash */
const BodeEm: React.FC<{ x: number; y: number; s: number; esp?: boolean; rot?: number; ss?: [number, number]; children: React.ReactNode }> = ({ x, y, s, esp, rot = 0, ss = [1, 1], children }) => (
  <g filter="url(#t2)"><Em x={x} y={y} s={s} espelho={esp} rot={rot}><SS s={ss}>{children}</SS></Em></g>
);
/** gotinhas de suor/nervoso */
const Gotas: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => (k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={c01(k * 3)}>
    {[[0, 0, 1], [26, 18, 0.7]].map(([gx, gy, r], i) => (
      <path key={i} transform={`translate(${gx} ${gy + k * 16 * (i + 1)}) scale(${r})`} d="M0 -14 q11 15 0 22 q-11 -7 0 -22 z" fill="#bfdcea" stroke={L} strokeWidth={2.6} strokeLinejoin="round" />
    ))}
  </g>
));
/** nuvenzinha de tosse/fedor */
const Bafo: React.FC<{ a: number; ts: number[]; x: number; y: number; dir?: number; cor?: string; dur?: number }> = ({ a, ts, x, y, dir = 1, cor = "#d9d3c4", dur = 0.6 }) => (
  <g filter="url(#t2)">
    {ts.filter((t) => a >= t && a < t + dur).map((t) => {
      const u = (a - t) / dur;
      return (
        <g key={t} opacity={1 - u}>
          {[[0, 0, 16], [18, -10, 12], [12, 12, 10]].map(([dx, dy, r], i) => (
            <circle key={i} cx={x + dir * (dx + 70 * u)} cy={y + dy - 22 * u} r={r * (0.6 + u)} fill={cor} stroke={L} strokeWidth={2.4} />
          ))}
        </g>
      );
    })}
  </g>
);
/** linhas de fedor (onduladas, verdes) subindo */
const Fedor: React.FC<{ a: number; x: number; y: number; k: number; n?: number }> = ({ a, x, y, k, n = 3 }) => (k <= 0 ? null : (
  <g opacity={k} fill="none" stroke="#7d9a4a" strokeWidth={6} strokeLinecap="round">
    {Array.from({ length: n }, (_, i) => {
      const u = ((a * 0.7 + i / n) % 1);
      const x0 = x + i * 46, y0 = y - u * 160;
      return <path key={i} opacity={Math.sin(Math.PI * u)} d={`M${x0} ${y0} q14 -18 0 -36 q-14 -18 0 -36 q14 -18 0 -36`} />;
    })}
  </g>
));
/** ovelha de terno com bocejo e suor (mesma Ovelha2 + paletó do ep. 18) */
const OTx: React.FC<Omit<OvelhaTernoProps, "olhar" | "piscar"> & { x: number; y: number; s: number; a: number; ss?: [number, number]; rot?: number; olho?: Pt; fecha?: boolean; bocejo?: number; suor?: number }> = ({
  x, y, s, a, ss = [1, 1], rot = 0, olho = [0, 0], fecha, bocejo = 0, suor = 0, vira = 0, incl = 0, ...p
}) => {
  const oy = p.sentada ? 18 : 0;
  return (
    <g filter="url(#t2)">
      <Em x={x} y={y} s={s} rot={rot}>
        <SS s={ss}>
          <OvelhaTerno {...p} vira={vira} incl={incl} piscar={fecha ?? pisca(a, 3)} olhar={[Math.max(-3.5, Math.min(3.5, olho[0] * 0.16)), Math.max(-3.5, Math.min(3.5, olho[1] * 0.16))]} />
          <g transform={`translate(0 ${oy}) rotate(${incl} 0 -134) translate(${vira * 22} 0)`}>
            {bocejo > 0.02 && (
              <g>
                <ellipse cx={0} cy={-156} rx={9 + 5 * bocejo} ry={4 + 16 * bocejo} fill={MO.boca} stroke={L} strokeWidth={3} />
                <ellipse cx={0} cy={-150 + 8 * bocejo} rx={6 * bocejo} ry={5 * bocejo} fill="#ee9a8e" />
              </g>
            )}
            {suor > 0 && <Gotas x={58} y={-236} k={suor} s={0.7} />}
          </g>
        </SS>
      </Em>
    </g>
  );
};

// ================================================================== p1–p2: pátio do templo, a fila
const cenaPatio = (a: number) => {
  const avanca = ir(a, INICIO, M.templo + 0.4, 0, 46, linear);
  // homem + bode de muleta (na frente)
  const mx = 250 + avanca, my = 938, ms = 0.98, ma = anda(a, 2.6, 6);
  const pb = pulinhos(a, INICIO + 0.1, 0.62, 30);
  const bx = 470 + avanca, by = 938 + pb.dy, bs = 0.9;
  // dono do boi + boi
  const ox = 650 + avanca * 0.9, oy = 908, os = 0.86, oa = anda(a + 0.3, 2.2, 5);
  const boiX = 850 + avanca * 0.9, boiS = 0.68, boiCab = 4 * Math.sin(a * 2.2) + (a > M.sobra - 0.1 && a < M.sobra + 0.6 ? -8 * Math.sin(((a - M.sobra + 0.1) / 0.7) * Math.PI) : 0);
  // mulher com a pomba (tapa-olho)
  const fx = 1120 + avanca * 0.6, fy = 886, fs = 0.82, fa = anda(a + 0.6, 2, 4);
  // sacerdote: confere o pergaminho, olha a fila; em "templo" ergue a mão chamando o próximo
  const chama = ir(a, M.templo - 0.15, M.templo + 0.15, 0, 1, Easing.out(Easing.back(2)));
  const sx = 1330, sy = 872, sS = 0.86;
  const maoS: Pt = [lerp(66, 96, chama), lerp(-128, -236 - 8 * Math.sin(a * 9) * chama, chama)];
  return (
    <V>
      <PatioTemplo4 a={a} />
      {/* sacerdote */}
      <g filter="url(#t2)">
        <Ps id="sac0" a={a} k={1} x={sx} y={sy} s={sS} {...SACERDOTE} vira={-0.55} expr={chama > 0.3 ? "fala" : "calmo"} boca={chama > 0.3 ? 0.6 : 0}
          maoE={[-74, -168]} objE={<g transform="rotate(-8) scale(0.7)"><Pergaminho2 /></g>} maoD={maoS} frente={<Peitoral />} />
      </g>
      {/* mulher com pomba */}
      <g filter="url(#t2)">
        <Ps id="mpo" a={a} k={3} x={fx} y={fy + fa.dy} s={fs} rot={fa.rot} {...MULHER_POMBA} vira={0.4} expr="sorri" maoE={[-24, -186]} maoD={[24, -186]}
          frente={<g transform="translate(0 -196) scale(0.95)"><Pomba4 tapa asa={-6 + 10 * Math.sin(a * 6)} pes={false} a={a} /></g>} />
      </g>
      {/* boi + dono */}
      <BodeEm x={boiX} y={908} s={boiS}><Boi4 id="boi0" passo={Math.sin(a * Math.PI * 2.2)} cab={boiCab} rabo={8 * Math.sin(a * 3)} cachecol={6 * Math.sin(a * 2.5)} piscar={pisca(a, 5)} /></BodeEm>
      <Corda p0={[ox + 70 * os, oy - 128 * os]} p1={[boiX + 150 * boiS, 908 - 196 * boiS]} barriga={26} />
      <g filter="url(#t2)">
        <Ps id="hbo" a={a} k={4} x={ox} y={oy + oa.dy} s={os} rot={oa.rot} {...HOMEM_BOI} vira={0.5} expr="calmo" maoD={[72, -132]} />
      </g>
      {/* bode de muleta + homem (o nosso) */}
      <BodeEm x={bx} y={by} s={bs} ss={pb.ss}><Bode4 id="bod0" muleta muletaAng={pb.mul} expr={a > M.oferta - 0.1 && a < M.sobra + 0.5 ? "orgulho" : "feliz"} rabo={10 * Math.sin(a * 7)} piscar={pisca(a, 6)} /></BodeEm>
      <Corda p0={[mx + 74 * ms, my + ma.dy - 124 * ms]} p1={[bx + 66 * bs, by - 150 * bs]} barriga={22} />
      <g filter="url(#t2)">
        <Ps id="ofe0" a={a} k={2} x={mx} y={my + ma.dy} s={ms} rot={ma.rot} {...OFERTANTE} vira={a > M.oferta - 0.1 && a < M.sobra + 0.6 ? -0.2 : 0.55}
          expr={a > M.oferta - 0.1 && a < M.sobra + 0.6 ? "sorri" : "calmo"} incl={a > M.oferta - 0.1 && a < M.sobra + 0.6 ? -5 : 0} maoD={[74, -124]} />
      </g>
      {a > M.oferta && a < M.sobra + 0.7 && <Brilhos a={a} pts={[[bx + 40, by - 250, 14], [bx + 140, by - 210, 10], [bx - 40, by - 200, 9]]} />}
    </V>
  );
};

// ================================================================== p3–p5: desfile na frente do sacerdote
const SX = 1520, SY = 940, SS_ = 1.24;
const pombaEstado = (a: number) => {
  if (a < P0) return null;
  const aL = congela(a, [BONK], 5);
  if (aL < BONK) {
    const u = c01((aL - P0) / (BONK - P0));
    const e = Easing.in(Easing.quad)(u);
    return { x: lerp(-160, 860, e), y: lerp(360, 520, u) + 60 * Math.sin(u * Math.PI * 4), rot: 14 * Math.cos(u * Math.PI * 4), asa: 46 * Math.sin(a * 42), sq: [1, 1] as [number, number], tonta: 0 };
  }
  const desce = ir(a, DESL0, DESL1, 0, 1, Easing.in(Easing.quad));
  const sq: [number, number] = a < BONK + 0.3 ? [lerp(0.62, 1, c01((a - BONK - 0.17) / 0.13)), lerp(1.25, 1, c01((a - BONK - 0.17) / 0.13))] : amassa(a, [DESL1], 0.3, 0.3);
  return { x: 860 + desce * 6, y: lerp(520, 884, desce), rot: a < DESL1 ? 8 * desce : 5 * Math.sin(a * 3), asa: a < DESL1 ? -30 : -8 + 4 * Math.sin(a * 5), sq, tonta: ir(a, BONK, BONK + 0.3, 0, 1) };
};
const bodeEstado = (a: number) => {
  if (a < HOP[0]) return { x: -400, y: SY, ss: [1, 1] as [number, number], mul: 0, vis: false };
  for (let i = 0; i < 3; i++) {
    if (a < HOP[i + 1]) {
      const [x, y] = arco(a, HOP[i], HOP[i + 1], [HOPX[i], SY], [HOPX[i + 1], SY], 84);
      return { x, y, ss: [0.92, 1.1] as [number, number], mul: -14, vis: true };
    }
  }
  return { x: HOPX[3], y: SY, ss: amassa(a, HOP.slice(1), 0.2, 0.3), mul: 4 * Math.sin(a * 2), vis: true };
};

type FaseInsp = "desfile" | "careta" | "luz";
const cenaInspecao = (a: number, fase: FaseInsp) => {
  const p = pombaEstado(a);
  const b = bodeEstado(a);
  // boi
  const boiX = a < BOI0 ? -600 : ir(a, BOI0, BOI1, -520, BOIX, Easing.out(Easing.quad));
  const inspira = ir(a, INSP, BLAST - 0.02, 0, 1, Easing.inOut(Easing.quad));
  const aB = congela(a, [BLAST], 3);
  const espirra = aB < BLAST ? 0 : Math.exp(-5 * (aB - BLAST));
  const boiCab = a < BLAST ? -16 * inspira : acao(a, BLAST, -16, 0, { prep: 0, dur: 0.08, recuo: 0, sobra: 1.4, assenta: 0.55 });
  const boiBoca = a < BLAST ? 0.25 * inspira : 0.2 + 0.8 * espirra;
  // reações do sacerdote
  const vento = a >= BLAST + 0.06 ? Math.exp(-3.2 * (a - BLAST - 0.06)) : 0;
  const luz = fase === "luz" ? ir(a, LUZ, LUZ + 0.5, 0, 1) : 0;
  const careta = fase === "careta" ? ir(a, CARETA, CARETA + 0.12, 0, 1) : 0;
  const olhaCima = fase === "luz" ? ir(a, LUZ + 0.08, LUZ + 0.4, 0, 1, Easing.out(Easing.back(1.6))) : 0;
  let sExpr: "calmo" | "espanto" | "triste" | "firme" = "calmo";
  if (a > BONK + 0.04 && a < BONK + 0.6) sExpr = "espanto";
  if (a > BLAST + 0.06 && a < BLAST + 0.75) sExpr = "espanto";
  if (careta > 0) sExpr = "triste";
  if (olhaCima > 0.2) sExpr = "espanto";
  const sRot = -7 * vento - 4 * careta;
  const sIncl = -6 * careta - 10 * olhaCima + 8 * vento;
  const sVira = careta > 0 ? -0.15 : olhaCima > 0 ? -0.25 : -0.55;
  const maoNariz: Pt = [8, -282];
  const sMaoD: Pt = careta > 0 ? [lerp(66, maoNariz[0], careta), lerp(-128, maoNariz[1], careta)] : vento > 0.05 ? [96, -200] : [66, -128];
  const sMaoE: Pt = careta > 0 ? [lerp(-74, -112, careta), lerp(-168, -236, careta)] : [-74, -168];
  const resp = 1 + 0.012 * Math.sin(a * 3.1);
  // bode reage: olha o sacerdote, tosse no "ninguém queria", olha pra cima na luz
  const bCab = fase === "luz" ? -22 * olhaCima : fase === "careta" ? (a > M.queria - 0.05 && a < M.queria + 0.2 ? 10 : 0) : 0;
  const bExpr: ExprBicho = fase === "luz" ? "espanto" : fase === "careta" ? (a > M.queria - 0.05 && a < M.queria + 0.25 ? "tosse" : "feliz") : (a > BLAST && a < BLAST + 0.5 ? "fechado" : "feliz");
  return (
    <V>
      <Inspecao4 a={a} luz={luz} />
      {/* feixe de luz do alto (Deus responde): sem rosto, só luz */}
      {luz > 0 && (
        <g>
          <rect x={-200} y={-200} width={2320} height={1500} fill="#a58a63" opacity={0.3 * luz} style={{ mixBlendMode: "multiply" }} />
          <g opacity={luz}>
            <path d={`M${470 - 30 * luz} -80 L${640 + 30 * luz} -80 L${820} 980 L${260} 980 Z`} fill="#ffd76a" opacity={0.55} filter="url(#bri2)" />
            <path d="M510 -80 L600 -80 L700 980 L380 980 Z" fill="#fff6d0" opacity={0.85} filter="url(#bri2)" />
            <ellipse cx={540} cy={950} rx={300} ry={46} fill="#fff1b0" opacity={0.8} filter="url(#bri2)" />
            {Array.from({ length: 9 }, (_, i) => {
              const u = (a * 0.45 + i / 9) % 1;
              return <path key={i} transform={`translate(${380 + i * 40 + 16 * Math.sin(a * 2 + i)} ${930 - u * 820}) scale(${0.6 + 0.5 * Math.sin(Math.PI * u)})`} d="M0 -9 Q2 -2 9 0 Q2 2 0 9 Q-2 2 -9 0 Q-2 -2 0 -9 Z" fill="#fffbe6" stroke="#c99538" strokeWidth={1.5} opacity={Math.sin(Math.PI * u)} />;
            })}
          </g>
        </g>
      )}
      {/* sacerdote */}
      <g filter="url(#t2)">
        <Ps id="sac1" a={a} k={1} x={SX} y={SY} s={SS_} ss={[1, resp]} rot={sRot} {...SACERDOTE} vira={sVira} incl={sIncl} expr={sExpr}
          maoE={sMaoE} objE={careta > 0 ? undefined : <g transform="rotate(-8) scale(0.72)"><Pergaminho2 /></g>} maoD={sMaoD}
          frente={<>{<Peitoral />}{careta > 0 && <RostoP incl={sIncl} vira={sVira}><Careta pele={SACERDOTE.pele!} k={careta} /></RostoP>}</>} />
      </g>
      {careta > 0 && <Gotas x={SX + 70} y={SY - 440 * SS_ + 40} k={ir(a, CARETA + 0.2, CARETA + 0.7, 0, 1)} s={1.1} />}
      {/* boi (entra devagar e espirra) */}
      {boiX > -590 && (
        <BodeEm x={boiX} y={SY} s={1.0}>
          <Boi4 id="boi1" passo={a < BOI1 ? Math.sin(a * Math.PI * 3) : 0} cab={boiCab} boca={boiBoca} olhos={a > INSP && a < BLAST + 0.3 ? "fechado" : "doente"} rabo={8 * Math.sin(a * 2.6)} cachecol={a > BLAST ? 30 * espirra : 4 * Math.sin(a * 2)} piscar={pisca(a, 5)} />
        </BodeEm>
      )}
      {/* bode de muleta */}
      {b.vis && (
        <BodeEm x={b.x} y={b.y} s={1.2} ss={b.ss}>
          <Bode4 id="bod1" muleta muletaAng={b.mul} expr={bExpr} cab={bCab + (a > BLAST && a < BLAST + 0.4 ? -8 * Math.exp(-4 * (a - BLAST)) : 0)} olhar={fase === "luz" ? [2, -4] : [3, 0]} rabo={10 * Math.sin(a * 6)} piscar={pisca(a, 6)} />
        </BodeEm>
      )}
      {fase === "careta" && <Bafo a={a} ts={[M.queria, M.queria + 0.32]} x={HOPX[3] + 200} y={SY - 200} />}
      {/* pomba de tapa-olho */}
      {p && (
        <g filter="url(#t2)" transform={`translate(${p.x} ${p.y}) rotate(${p.rot}) scale(1.8)`}>
          <SS s={p.sq} px={50} py={-20}><Pomba4 tapa asa={p.asa} tonta={p.tonta} a={a} pes={a > DESL1} piscar={pisca(a, 7)} /></SS>
        </g>
      )}
      {/* espirro: rajada de vento + gotinhas até o sacerdote */}
      {a >= BLAST && a < BLAST + 0.7 && (() => {
        const u = (a - BLAST) / 0.7, ox = boiX + 236, oy = SY - 150;
        return (
          <g opacity={1 - u * u} strokeLinecap="round" fill="none">
            {[-60, -24, 10, 44, 78].map((dy, i) => (
              <path key={i} d={`M${ox + 60 + u * 900 - 240} ${oy + dy * (0.6 + u)} L${ox + 60 + u * 1100} ${oy + dy * (0.6 + u) - 10}`} stroke={L} strokeWidth={6 - i * 0.6} opacity={0.7} />
            ))}
            {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={ox + 40 + u * (500 + i * 70)} cy={oy + (i % 5 - 2) * 30 * (0.5 + u)} r={9 - (i % 3) * 2} fill="#bfe3f2" stroke={L} strokeWidth={2.4} />)}
            {u < 0.35 && <path transform={`translate(${ox + 30} ${oy}) scale(${0.6 + u * 2})`} d="M0 -60 L20 -22 L64 -34 L36 0 L70 30 L22 22 L10 64 L-6 24 L-40 40 L-20 4 L-50 -24 L-10 -18 Z" fill="#eaf6fb" stroke={L} strokeWidth={4} strokeLinejoin="round" opacity={1 - u * 2} />}
          </g>
        );
      })()}
      <QuadroImpacto a={a} t={BONK} x={962} y={470} r={110} />
      {/* penas voando no espirro */}
      {a > BLAST + 0.1 && a < BLAST + 1.2 && [0, 1, 2].map((i) => {
        const u = (a - BLAST - 0.1) / 1.1;
        return <ellipse key={i} cx={900 + i * 40 + u * (200 + i * 80)} cy={840 - u * 160 + 30 * Math.sin(u * 9 + i)} rx={12} ry={5} transform={`rotate(${u * 400 + i * 50} ${900 + i * 40 + u * (200 + i * 80)} ${840 - u * 160})`} fill="#fbf8f0" stroke={L} strokeWidth={2} opacity={1 - u} />;
      })}
      {/* fedor subindo dos bichos (no "ninguém queria") */}
      <Fedor a={a} x={800} y={SY - 110} k={fase === "careta" ? ir(a, CARETA - 0.2, CARETA + 0.2, 0, 0.9) : 0} n={4} />
      <Fedor a={a} x={HOPX[3] - 60} y={SY - 250} k={fase === "careta" ? ir(a, CARETA, CARETA + 0.3, 0, 0.8) : 0} n={2} />
      {fase === "luz" && <CarimboBate texto="ML 1:8" a={a} t={CARIMBO} x={1420} y={330} rot={-9} s={0.5} />}
    </V>
  );
};

// ================================================================== p6–p8: sala do governador persa
const GX = 1600;
const GA: Pt = [930, 892], GB: Pt = [1290, 892], GS = 0.92;
const cenaPalacio = (a: number) => {
  const aX = congela(a, [CRUZA], 4);
  // homem: entra (anda), apresenta, dá um passo, leva o susto, sai de ré
  let mx = ir(a, ENTRA0, ENTRA1, -260, 690, Easing.out(Easing.quad));
  if (a > PASSO0) mx = ir(aX, PASSO0, PASSO1, 690, 770, Easing.inOut(Easing.quad));
  if (aX > CRUZA) mx = acao(aX, CRUZA + 0.03, 770, 720, { prep: 0.02, recuo: 0, dur: 0.1, sobra: 0.3, assenta: 0.35 });
  const saindo = ir(a, SAI0, SAI1, 0, 1, Easing.inOut(Easing.sin));
  if (a > SAI0) mx = lerp(720, 100, saindo);
  const andando = (a > ENTRA0 && a < ENTRA1) || (a > PASSO0 && a < PASSO1) || (a > SAI0 && a < SAI1);
  const ma = andando ? anda(a, a > SAI0 ? 2.4 : 3.4, a > SAI0 ? 4 : 8) : { dy: 0, rot: 0 };
  const susto = aX > CRUZA ? 1 : 0;
  const apres = ir(a, APRESENTA - 0.15, APRESENTA + 0.1, 0, 1, Easing.out(Easing.back(2))) * (1 - ir(a, PASSO0 - 0.1, PASSO0 + 0.1, 0, 1));
  let mExpr: "sorri" | "espanto" | "triste" | "calmo" = "sorri";
  if (susto) mExpr = "espanto";
  if (a > SAI0 + 0.1) mExpr = "triste";
  const mVira = a > SAI0 + 0.05 ? -0.65 : 0.6;
  const mIncl = susto && a < SAI0 ? 4 : a > SAI0 ? 9 : -6;
  let mMaoD: Pt = [lerp(70, 112, apres), lerp(-124, -200, apres)];
  let mMaoE: Pt = [-72, -120];
  if (susto && a < SAI0 + 0.1) { mMaoD = [92, -212]; mMaoE = [-86, -206]; }
  if (a > SAI0 + 0.1) { mMaoD = [66, -116]; mMaoE = [-70, -120]; }
  const mS = 1.0, my = 940 + ma.dy;
  // bode atrás do homem (corda), pulinhos; tosse depois do susto
  const indo = a > SAI0 + 0.25;
  const pb = andando || indo ? pulinhos(a, ENTRA0, 0.5, 26) : { dy: 0, ss: [1, 1] as [number, number], mul: 0 };
  const bx = indo ? mx - 260 + 60 * saindo : mx - 236, by = 940 + pb.dy;
  const tosse = COF.reduce((s, t) => s + (a >= t && a < t + 0.22 ? Math.sin(((a - t) / 0.22) * Math.PI) : 0), 0);
  const bExpr: ExprBicho = tosse > 0.1 ? "tosse" : a > APRESENTA - 0.1 && a < CRUZA ? "orgulho" : a > CRUZA ? "triste" : "feliz";
  // guardas: lanças cruzam (antecipação, estalo, passa do ponto)
  const ang = aX < DESCRUZA ? acao(aX, ESTALO, 0, 34, { prep: 0.2, recuo: 0.14, dur: 0.09, sobra: 0.14, assenta: 0.4 }) : ir(a, DESCRUZA, DESCRUZA + 0.5, 34, 10, Easing.inOut(Easing.quad));
  const olhoG = mx < 900 ? -0.45 : -0.2;
  // governador: sobrancelha, enxota
  const sob = a < SOBR ? 0 : c01(acao(a, SOBR + 0.12, 0, 1, { prep: 0.1, recuo: 0.2, dur: 0.1, sobra: 0.25, assenta: 0.4 }));
  const xota = XOTA.reduce((s, t) => s + (a >= t - 0.12 && a < t + 0.2 ? Math.sin(c01((a - t + 0.12) / 0.32) * Math.PI) : 0), 0);
  const gMaoD: Pt = a > XOTA[0] - 0.2 && a < XOTA[1] + 0.3 ? [118 + 26 * xota, -236 - 30 * xota] : [112, -204];
  const gVira = -0.35, gIncl = 3 * sob + (a > XOTA[0] - 0.2 ? -3 : 0);
  const gResp = 1 + 0.01 * Math.sin(a * 2.7);
  // ponto do X (cruzamento) para o quadro de impacto
  const crX = (GA[0] + GB[0]) / 2, crY = GA[1] - 150 * GS - (GB[0] - GA[0] - 132 * GS) / 2 / Math.tan((34 * Math.PI) / 180);
  return (
    <V>
      <Palacio4 a={a} />
      <TronoFundo4 x={GX} />
      {/* governador sentado (corta abaixo do assento) */}
      <defs><clipPath id="gov4c"><rect x={0} y={-200} width={1920} height={1045} /></clipPath></defs>
      <g filter="url(#t2)" clipPath="url(#gov4c)">
        <Ps id="gov" a={a} k={2} x={GX} y={960} s={1.0} ss={[1, gResp]} {...GOVERNADOR} vira={gVira} incl={gIncl} expr={sob > 0.3 ? "firme" : "calmo"}
          maoE={[-112, -204]} maoD={gMaoD}
          frente={<>
            <g transform={`rotate(${gIncl} 0 -246) translate(${gVira * 3} 0)`}><ChapeuPersa /></g>
            {sob > 0.02 && <RostoP incl={gIncl} vira={gVira}><SobrancelhaErguida k={sob} pele={GOVERNADOR.pele!} /></RostoP>}
          </>} />
      </g>
      <TronoFrente4 x={GX} tunica={GOVERNADOR.tunica!} pele={GOVERNADOR.pele!} />
      {/* guardas com lança (B espelhado) */}
      {([[GA, false, "gA"], [GB, true, "gB"]] as [Pt, boolean, string][]).map(([g, esp, id]) => (
        <g key={id} filter="url(#t2)">
          <Ps id={id} a={a} k={esp ? 5 : 4} x={g[0]} y={g[1]} s={GS} esp={esp} {...GUARDA} vira={esp ? -olhoG : olhoG} expr="firme"
            maoD={[66, -150]} objD={<g transform={`rotate(${ang})`}><Lanca4 comp={340} baixo={140} /></g>} maoE={[-66, -128]} />
        </g>
      ))}
      <QuadroImpacto a={a} t={CRUZA} x={crX} y={crY} r={120} />
      {/* bode de muleta (vai na frente quando sai) */}
      <BodeEm x={bx} y={by} s={1.0} ss={pb.ss} esp={indo}>
        <Bode4 id="bod2" muleta muletaAng={pb.mul} expr={bExpr} boca={tosse} cab={-6 * tosse + (bExpr === "orgulho" ? -6 : 0)} rabo={10 * Math.sin(a * 6)} piscar={pisca(a, 6)} />
      </BodeEm>
      <Bafo a={a} ts={COF} x={indo ? bx - 150 : bx + 150} y={by - 160} dir={indo ? -1 : 1} />
      <Corda p0={[mx + (a > SAI0 + 0.1 ? 66 : -72) * mS, my - 120 * mS]} p1={[bx + (indo ? -66 : 66), by - 150]} barriga={20} />
      {/* o homem */}
      <g filter="url(#t2)">
        <Ps id="ofe1" a={a} k={2} x={mx} y={my} s={mS} ss={[susto && a < SAI0 ? 0.96 : 1.02, susto && a < SAI0 ? 1.04 : 1]} rot={ma.rot + (susto && a < SAI0 ? -3 : 0)} {...OFERTANTE}
          vira={mVira} incl={mIncl} expr={mExpr} maoD={mMaoD} maoE={mMaoE} />
      </g>
      <Gotas x={mx + 54} y={my - 380} k={susto && a < SAI0 + 0.6 ? ir(a, CRUZA + 0.1, CRUZA + 0.6, 0, 1) : 0} />
      {apres > 0.3 && a < CRUZA && <Brilhos a={a} pts={[[bx + 30, by - 270, 16], [bx + 140, by - 230, 11], [bx - 70, by - 210, 10], [bx + 90, by - 300, 8]]} />}
    </V>
  );
};

// ================================================================== p9: a lixeira da sobra
const VOO_ITENS: { de: Pt; spin: number; obj: React.ReactNode }[] = [
  { de: [-160, 360], spin: 560, obj: <g><path d="M0 -60 L0 60" stroke={L} strokeWidth={13} strokeLinecap="round" /><path d="M0 -60 L0 60" stroke="#c08a55" strokeWidth={6} strokeLinecap="round" /><rect x={-22} y={-68} width={44} height={13} rx={6} fill="#c08a55" stroke={L} strokeWidth={3} /></g> },
  { de: [2080, 300], spin: -440, obj: <g><path d="M-40 -6 L40 6" stroke={L} strokeWidth={3} /><ellipse cx={0} cy={0} rx={16} ry={14} fill="#2a1b15" stroke={L} strokeWidth={2} /></g> },
  { de: [-160, 640], spin: 700, obj: <g><rect x={-40} y={-7} width={80} height={14} rx={7} fill="#f4fbff" stroke={L} strokeWidth={3} /><circle cx={-40} cy={0} r={9} fill="#d8402e" stroke={L} strokeWidth={2.4} /><path d="M-34 0 L18 0" stroke="#d8402e" strokeWidth={4} /></g> },
  { de: [2080, 600], spin: -320, obj: <g><path d="M-60 -10 C-20 -24 20 4 60 -10 L62 10 C20 24 -20 -4 -58 10 Z" fill="#c8392b" stroke={L} strokeWidth={3.4} /><path d="M-30 -14 l0 20 M0 -6 l0 20 M30 -4 l0 20" stroke="#fbf3e2" strokeWidth={5} /></g> },
];
const LXX = 960, LXY = 915, LXS = 1.72;
const cenaLixeira = (a: number) => {
  const pousos = VOOS.map((t) => t + 0.36);
  const [sx, sy] = amassa(a, [...pousos, TAMPA], 0.1, 0.3);
  const [sx2, sy2] = amassa(a, [TAMPA], 0.22, 0.32);
  const tampa = a < TAMPA - 0.22 ? 1 + 0.06 * Math.sin(a * 9) * Math.exp(-2 * Math.max(0, a - VOOS[3])) : acao(a, TAMPA, 1, 0, { prep: 0.2, recuo: 0.18, dur: 0.08, sobra: 0.06, assenta: 0.3 });
  const eti = a < ETI ? null : balanco(a, [ETI + 0.12], 22, 1.6, 2.6);
  const etiK = a < ETI ? 0 : Math.min(1, mola(a, ETI, { damping: 10, stiffness: 220 }));
  const boca: Pt = [LXX, LXY - 300 * LXS];
  return (
    <V>
      <FundoLixeira4 a={a} />
      {/* as sobras do desfile voam pra dentro (desenhadas atrás da lixeira: somem ao cair) */}
      {VOO_ITENS.map((it, i) => {
        const t0 = VOOS[i], t1 = t0 + 0.36;
        if (a < t0 || a > t1 + 0.2) return null;
        const [x, y] = arco(a, t0, t1, it.de, [boca[0] + (i % 2 ? 30 : -30), boca[1] + 120], 260, Easing.out(Easing.quad));
        return <g key={i} filter="url(#t2)" transform={`translate(${x} ${y}) rotate(${(a - t0) * it.spin}) scale(1.8)`}>{it.obj}</g>;
      })}
      <g filter="url(#t2)">
        <Em x={LXX} y={LXY} s={LXS}><SS s={[sx * sx2, sy * sy2]}>
          <Lixeira4 id="lx4" tampa={tampa} eti={eti} etiK={etiK} />
        </SS></Em>
      </g>
      {/* poeira da tampa batendo */}
      {a > TAMPA && a < TAMPA + 0.5 && [-1, 1].map((l) => {
        const u = (a - TAMPA) / 0.5;
        return [0, 1, 2].map((i) => <circle key={`${l}${i}`} cx={LXX + l * (220 + u * 140 + i * 34)} cy={LXY - 296 * LXS - i * 18 - u * 30} r={(14 - i * 3) * (1 - u * 0.5)} fill="#efe3c8" stroke={L} strokeWidth={2.4} opacity={1 - u} />);
      })}
      <XErrado cx={LXX} cy={LXY - 170 * LXS} tam={400} de={Math.round(XIS * 30)} />
    </V>
  );
};

// ================================================================== p10: o bolso (moedinhas de troco)
const cenaBolso = (a: number) => {
  const ox = 960, oy = 985, os = 2.35;
  const cava = a < PUXA;
  let mD: Pt = cava ? [72 + 5 * Math.sin(a * 41), -54 + 4 * Math.cos(a * 37)] : [acao(a, PUXA, 72, 118, { prep: 0.06, recuo: 0.1 }), acao(a, PUXA, -54, -126, { prep: 0.06, recuo: 0.1 })];
  if (a > LEVA) mD = [ir(a, LEVA, SOLTA - 0.04, 118, -22, Easing.inOut(Easing.quad)), ir(a, LEVA, SOLTA - 0.04, -126, -112, Easing.inOut(Easing.quad)) - 20 * Math.sin(c01((a - LEVA) / (SOLTA - LEVA)) * Math.PI)];
  const forro = a < PUXA ? 0 : Math.min(1.08, mola(a, PUXA, { damping: 9, stiffness: 260 }));
  const comMoeda = a > PUXA + 0.04 && a < SOLTA;
  const moedaQueda = a >= SOLTA ? c01((a - SOLTA) / 0.16) : 0;
  const expr = a < PUXA ? "fala" : a < PUXA + 0.3 ? "surpresa" : "feliz";
  const olho: Pt = a < PUXA ? [12, 6] : a < LEVA ? [20, 4] : [-14, 10];
  const tracaT = c01((a - PUXA - 0.02) / 0.9);
  const [tx, ty] = arco(a, PUXA + 0.02, PUXA + 0.92, [ox + 80 * os, oy - 70 * os], [1560, 360], 160, Easing.out(Easing.quad));
  const moedas = <g>{[[-7, 2, "#c98a4b"], [8, -4, "#c9ccd0"]].map(([x, y, c], i) => <g key={i} transform={`translate(${x} ${y})`}><Moeda4 r={8} cor={c as string} giro={Math.cos(a * 14 + i)} /></g>)}</g>;
  return (
    <V>
      <SalaIgreja4 a={a} />
      <OTx x={ox} y={oy} s={os} a={a} ss={[1, 1 + 0.012 * Math.sin(a * 3.3)]} expr={expr} boca={expr === "fala" ? 0.3 : undefined} olho={olho} vira={0.12} suor={ir(a, LEVA - 0.1, LEVA + 0.3, 0, 1)}
        maoE={[-78, -64]} objE={<g transform="translate(10 -6) rotate(-6) scale(0.6)"><EnvelopeOferta4 aberto={1} /></g>}
        maoD={mD} objD={comMoeda ? moedas : undefined}
        objFrente={forro > 0.01 ? (
          <g transform={`translate(70 -60) scale(${forro})`}>
            <path d="M-14 -4 C-18 18 -10 34 4 36 C18 36 24 20 18 -4 Z" fill="#fffaf0" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
            <Fio d="M-6 14 q4 4 10 0" sw={2} op={0.5} cor={L} />
            <circle cx={10} cy={30} r={3} fill="#cfc6b4" />
          </g>
        ) : undefined} />
      {/* moedinhas caindo no envelope */}
      {moedaQueda > 0 && moedaQueda < 1 && (
        <g transform={`translate(${ox - 22 * os} ${oy - 112 * os + moedaQueda * 50 * os}) scale(${os})`}>{moedas}</g>
      )}
      {a > SOLTA + 0.12 && <Brilhos a={a} pts={[[ox - 90 * os, oy - 120 * os, 12], [ox - 50 * os, oy - 110 * os, 8]]} />}
      {/* traça sai voando do bolso */}
      {a > PUXA + 0.02 && tracaT < 1 && <g filter="url(#t2)" transform={`translate(${tx} ${ty}) rotate(${-20 + 20 * Math.sin(a * 9)}) scale(1.6)`}><Traca4 asa={Math.sin(a * 50)} /></g>}
      {a > PUXA && a < PUXA + 0.6 && [0, 1, 2, 3].map((i) => {
        const u = (a - PUXA) / 0.6;
        return <circle key={i} cx={ox + 80 * os + (i - 1.5) * 30 * u * 3} cy={oy - 60 * os - u * 60 + i * 6} r={6 + 4 * u} fill="#e9e1cf" stroke={L} strokeWidth={2} opacity={1 - u} />;
      })}
    </V>
  );
};

// ================================================================== p11: o relógio do dia (sobra uma fatiinha)
const cenaRelogio = (a: number) => {
  const ocupa = ir(a, PIZ0, PIZ1, 0, 1, Easing.inOut(Easing.quad));
  const fatia = a < FATIA ? 0 : Math.max(0, 1 - 0.5 * ir(a, FATIA + 0.4, FATIA + 1, 0, 1)) * Math.min(1.2, mola(a, FATIA, { damping: 8, stiffness: 240 }));
  const ponteiro = 23.9 * ocupa;
  const [rx, ry] = amassa(a, [FATIA], 0.06, 0.3);
  return (
    <V>
      <SalaIgreja4 a={a} />
      <g filter="url(#t2)" transform={`translate(1190 470) scale(${rx} ${ry})`}><Relogio4 r={290} ocupa={ocupa} fatia={fatia} ponteiro={ponteiro} /></g>
      {fatia > 0.2 && <Brilhos a={a} pts={[[1190 + 60, 470 - 330, 16], [1190 - 30, 470 - 360, 10]]} />}
      <OTx id="otr" x={560} y={990} s={2.15} a={a} ss={[1, 1 + 0.012 * Math.sin(a * 3)]} expr={a < FATIA ? "surpresa" : "feliz"} olho={[24, -16]} vira={0.35} incl={-6}
        suor={ir(a, FATIA + 0.2, FATIA + 0.6, 0, 1)} maoE={[-70, -62]} maoD={a < FATIA ? [74, -60] : [acao(a, FATIA + 0.05, 74, 118, { prep: 0.05 }), acao(a, FATIA + 0.05, -60, -176, { prep: 0.05 })]} />
    </V>
  );
};

// ================================================================== p12–p14: cama de noite (5 minutos antes de dormir)
/** `aT` = tempo da história (a tela dividida usa um tempo congelado da noite) */
const cenaCama = (a: number, id = "otc") => {
  const ox = 760, oy = 932, os = 2.0;
  const boc1 = a > BOC1 && a < BOC1 + 0.6 ? 0.7 * Math.sin(((a - BOC1) / 0.6) * Math.PI) : 0;
  const boc = a < BOCEJO ? boc1 : a < DORME0 - 0.1 ? ir(a, BOCEJO, BOCEJO + 0.25, 0, 1, Easing.out(Easing.quad)) : ir(a, DORME0 - 0.1, DORME0 + 0.05, 1, 0);
  const dorme = ir(a, DORME0, DORME1, 0, 1, Easing.inOut(Easing.quad));
  const fecha = (a > BOCEJO + 0.05) || boc1 > 0.3 || pisca(a, 3);
  const cai = a >= CAI;
  const celQ = cai ? ir(a, CAI, CAI + 0.2, 0, 1, Easing.in(Easing.quad)) : 0;
  const hora = a < E2 ? "23:55" : "23:59";
  const cel = <Celular4 hora={hora} sub="" luz={1} rola={a < E2 ? (a - E2) * 160 : undefined} />;
  const balK = a < AMEM ? 0 : Math.min(1, mola(a, AMEM, { damping: 11, stiffness: 220 })) * (1 - ir(a, DORME1 - 0.05, DORME1 + 0.2, 0, 1));
  const pensaK = a < PENSA ? 0 : Math.min(1, mola(a, PENSA, { damping: 12, stiffness: 200 })) * (1 - ir(a, BOCEJO - 0.05, BOCEJO + 0.15, 0, 1));
  const manha = ir(a, AURORA0, AURORA1, 0, 0.3, Easing.in(Easing.quad));
  const rolando = a < E2;
  return (
    <V>
      <Quarto4 a={a} manha={manha} />
      <OTx id={id} x={ox} y={oy} s={os} a={a} sentada terno={0} cracha ss={[1, 1 + 0.015 * Math.sin(a * 2.4)]} rot={-17 * dorme}
        expr={a < BOCEJO ? (pensaK > 0.3 ? "surpresa" : "triste") : "reza"} fecha={fecha} orelha={0.45 + 0.4 * dorme} incl={-10 * boc + 12 * dorme + (pensaK > 0.3 ? -8 : 0)} bocejo={boc}
        olho={pensaK > 0.3 ? [10, -22] : [14, 4]}
        maoE={boc > 0.3 && dorme < 0.5 ? [-30, -176] : rolando ? [40 + 6 * Math.sin(a * 9), -112] : [-62, -86]} maoD={cai ? [64, -76] : [92, -118]}
        objD={!cai ? <g transform="translate(34 -40) rotate(-6) scale(0.44)">{cel}</g> : undefined} />
      {!cai && <ellipse cx={ox + 40} cy={oy - 380} rx={180} ry={150} fill="#bfe0ff" opacity={0.22} filter="url(#bri2)" />}
      {cai && <g filter="url(#t2)" transform={`translate(${lerp(ox + 140, 1010, celQ)} ${lerp(oy - 250, oy - 70, celQ)}) rotate(${lerp(-8, 72, celQ)}) scale(0.88)`}>{cel}</g>}
      <CobertaNoite4 a={a} />
      {pensaK > 0.01 && <g filter="url(#t2)" transform={`translate(${ox + 90} ${oy - 520})`}><BalaoPensa4 k={pensaK} a={a} /></g>}
      {balK > 0.01 && <g filter="url(#t2)" transform={`translate(${ox + 70} ${oy - 470})`}><BalaoAmem k={balK} sono={ir(a, AMEM + 0.4, DORME1, 0, 1)} /></g>}
      <g transform={`translate(${ox + 90} ${oy - 520 + 40 * dorme})`}><Zzz a={a} de={DORME1 + 0.02} s={1.3} /></g>
    </V>
  );
};

// ================================================================== p15: amanhecer, despertador 06:00, pega a Bíblia
const cenaAcorda = (a: number) => {
  const ox = 760, oy = 932, os = 2.0;
  const toca = a < ALARME ? 0 : 1 - ir(a, ACORDA + 0.3, ACORDA + 0.5, 0, 1);
  const espreg = a > ACORDA + 0.05 && a < PEGA ? Math.sin(c01((a - ACORDA - 0.05) / (PEGA - ACORDA - 0.05)) * Math.PI) : 0;
  const pegou = a > PEGA + 0.12;
  const mD: Pt = a < PEGA ? [lerp(64, 96, espreg), lerp(-80, -206, espreg)] : [acao(a, PEGA, 64, 116, { prep: 0.08 }), acao(a, PEGA, -80, -64, { prep: 0.08 })];
  const mD2: Pt = pegou ? [lerp(116, 30, ir(a, PEGA + 0.12, PEGA + 0.4, 0, 1)), lerp(-64, -120, ir(a, PEGA + 0.12, PEGA + 0.4, 0, 1))] : mD;
  const vibra = a > ALARME + 0.3 ? 3 * Math.sin(a * 90) : 0;
  const [sx, sy] = amassa(a, [ACORDA], 0.12, 0.35);
  return (
    <V>
      <Quarto4 a={a} manha={ir(a, ALARME - 0.1, ALARME + 0.2, 0.85, 1)} />
      {/* criado-mudo: despertador e celular vibrando (ignorado) */}
      <g filter="url(#t2)" transform="translate(1330 700) scale(0.9)"><Despertador4 hora="06:00" toca={toca} a={a} /></g>
      <g filter="url(#t2)" transform={`translate(${1420 + vibra} 694)`}>
        <rect x={-34} y={-12} width={68} height={12} rx={5} fill="#2f2a2e" stroke={L} strokeWidth={3} />
        {vibra !== 0 && <path d="M-46 -20 l-8 -8 M46 -20 l8 -8" stroke={L} strokeWidth={3} strokeLinecap="round" />}
      </g>
      {!pegou && <g filter="url(#t2)" transform={`translate(${a < PEGA ? 1000 : lerp(1000, 920, ir(a, PEGA, PEGA + 0.12, 0, 1))} 850) rotate(-14) scale(1.7)`}><BibliaTerno /></g>}
      <OTx id="ota" x={ox} y={oy} s={os} a={a} sentada terno={0} cracha ss={[sx, sy]} expr={a < ACORDA ? "reza" : a < ACORDA + 0.25 ? "surpresa" : "feliz"} fecha={a < ACORDA ? true : undefined}
        orelha={a < ACORDA ? 0.6 : 0} olho={a < PEGA ? [10, -6] : [20, 10]} vira={a > PEGA ? 0.3 : 0}
        maoE={[lerp(-64, -96, espreg), lerp(-80, -206, espreg)]} maoD={mD2}
        objD={pegou ? <g transform="rotate(-10) scale(0.9)"><BibliaTerno /></g> : undefined} />
      <CobertaNoite4 a={a} />
      {a > ACORDA && a < ACORDA + 0.6 && <Brilhos a={a} pts={[[ox - 140, oy - 600, 14], [ox + 150, oy - 620, 11]]} />}
    </V>
  );
};

// ================================================================== p16: na janela com sol, abre a Bíblia
const cenaJanela = (a: number, id = "otj") => {
  const ox = 700, oy = 1000, os = 2.3;
  const folha = ir(a, ABRE, ABRE + 0.35, 0, 1, Easing.inOut(Easing.quad));
  const brilho = ir(a, ABRE + 0.1, ABRE + 0.5, 0.25, 1);
  return (
    <V>
      <Janela4 a={a} sol={ir(a, ABRE - 0.8, ABRE + 1.2, 0.6, 1)} />
      <OTx id={id} x={ox} y={oy} s={os} a={a} terno={0} cracha ss={[1, 1 + 0.012 * Math.sin(a * 2.6)]} expr={a < ABRE + 0.2 ? "feliz" : "doce"} olho={[10, 14]} vira={0.4} incl={4}
        maoE={[-44, -100]} maoD={[44, -100]} objFrente={<g transform="translate(4 -104) scale(0.62)"><BibliaAberta4 brilho={brilho} folha={folha} /></g>} />
      <Brilhos a={a} pts={[[ox + 150, oy - 330, 14 * brilho], [ox - 120, oy - 300, 10 * brilho], [ox + 30, oy - 420, 9 * brilho]]} />
    </V>
  );
};

// ================================================================== p17: tela dividida O PRIMEIRO × O RESTO
const Painel: React.FC<{ clip: string; dx: number; s?: number; children: React.ReactNode }> = ({ clip, dx, s = 1, children }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, clipPath: clip, overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${dx}px, 0) scale(${s})`, transformOrigin: "960px 1080px" }}>{children}</div>
  </div>
);
const cenaDividida = (a: number) => {
  const k = ir(a, DIVIDE, DIVIDE + 0.32, 0, 1, Easing.out(Easing.cubic));
  const xm = lerp(1980, 960, k); // divisória (topo); embaixo fica 70 px à esquerda
  const aNoite = DORME1 + 0.3 + (a - DIVIDE) * 0.5; // a noite fica parada no "resto" (dormindo, 23:59)
  const bate = a >= XRESTO;
  return (
    <>
      <Painel clip={`polygon(0 0, ${xm + 35}px 0, ${xm - 35}px 100%, 0 100%)`} dx={-260 * k} s={lerp(1, 0.8, k)}>{cenaJanela(a, "otj2")}</Painel>
      <Painel clip={`polygon(${xm + 35}px 0, 1920px 0, 1920px 100%, ${xm - 35}px 100%)`} dx={lerp(1100, 640, k)} s={0.8}>
        {cenaCama(aNoite, "otc2")}
      </Painel>
      <H>
        <g filter="url(#t2)"><path d={`M${xm + 35} -20 L${xm - 35} 1100`} stroke={L} strokeWidth={14} /><path d={`M${xm + 35} -20 L${xm - 35} 1100`} stroke="#fbf3e2" strokeWidth={5} /></g>
        {bate && <rect x={960} y={0} width={960} height={1080} fill="#3a3550" opacity={0.18 * ir(a, XRESTO, XRESTO + 0.2, 0, 1)} style={{ mixBlendMode: "multiply" }} />}
        {a > DIVIDE + 0.15 && ET("O PRIMEIRO", DIVIDE + 0.15, 500, 380, 70, -3, "#b4452f")}
        {a > M.resto - 0.12 && ET("O RESTO", M.resto - 0.12, 1440, 380, 70, 2)}
        <XErrado cx={1440} cy={660} tam={380} de={Math.round(XRESTO * 30)} />
      </H>
    </>
  );
};

// ================================================================== planos
export const PLANOS_4: Plano[] = [
  // 1 · "Três: a oferta que sobra." — virada de página para o pátio do templo; a fila anda; o bode de muleta pulando
  { de: INICIO, virada: true, cam: camPush([1.0, 960, 540], [1.1, 860, 600]), cena: (a) => cenaPatio(a) },
  // 2 · "No tempo de Malaquias, o povo levava pro templo" — câmera corre pela fila até o sacerdote, que chama o próximo
  {
    de: M.no - 0.1,
    cam: (a) => camEntre(a, M.no - 0.1, M.templo + 0.15, [1.55, 640, 650], [1.55, 1280, 620], Easing.inOut(Easing.cubic)),
    cena: (a) => cenaPatio(a),
  },
  // 3 · "o animal cego, o manco, o doente." — o desfile na frente do sacerdote
  {
    de: P0,
    cam: (a) => (a < BOI0 ? camEntre(a, P0, BOI0, [1.28, 1000, 620], [1.32, 960, 630]) : a < BLAST ? camEntre(a, BOI0, BLAST, [1.32, 960, 630], [1.24, 880, 620]) : camEntre(a, BLAST, M.ninguem, [1.24, 880, 620], [1.22, 1020, 610], Easing.out(Easing.cubic))),
    cena: (a) => cenaInspecao(a, "desfile"),
    tremor: (a) => somaT(tremor(a, [BONK], 7, 0.25), tremor(a, [BLAST], 12, 0.4)),
  },
  // 4 · "O que ninguém queria." — close do sacerdote: careta e nariz tampado; o bode tosse
  { de: M.o2 - 0.06, cam: camPush([1.4, 1220, 600], [1.52, 1250, 590]), cena: (a) => cenaInspecao(a, "careta") },
  // 5 · "E Deus respondeu com ironia:" — a câmera abre, luz do alto, todos olham; CARIMBO ML 1:8
  {
    de: M.e - 0.09,
    cam: camGolpe(CARIMBO, M.e - 0.09, [1.4, 1200, 590], [1.1, 900, 560], [1.16, 980, 520], [1.2, 990, 520]),
    cena: (a) => cenaInspecao(a, "luz"),
    tremor: (a) => tremor(a, [CARIMBO], 18, 0.45),
  },
  // 6 · "oferece isso pro teu governador." — sala do governador; o homem entra todo orgulhoso com o bode de muleta
  { de: M.oferece - 0.12, cam: camPush([1.0, 960, 540], [1.1, 1000, 560]), cena: (a) => cenaPalacio(a) },
  // 7 · "Vê se ele te recebe." — sobrancelha; os guardas cruzam as lanças (golpe); o bode tosse
  { de: CLOSE, cam: camPush([2.05, 1600, 570], [2.2, 1600, 560]), cena: (a) => cenaPalacio(a) },
  {
    de: PASSO0 - 0.06,
    cam: camGolpe(CRUZA, PASSO0 - 0.06, [1.26, 1080, 610], [1.32, 1060, 610], [1.42, 1040, 620], [1.44, 1030, 620]),
    cena: (a) => cenaPalacio(a),
    tremor: (a) => tremor(a, [CRUZA], 18, 0.45),
  },
  // 8 · "Malaquias um, oito." — o governador enxota; o homem sai de ré, murcho, com o bode tossindo
  { de: M.malaquias2 - 0.08, cam: camPush([1.24, 1080, 600], [1.06, 900, 570]), cena: (a) => cenaPalacio(a), hud: () => <H><Carimbo texto="ML 1:8" de={Math.round(M.malaquias2 * 30)} /></H> },
  // 9 · "Deus não é a lixeira da sobra." — as sobras voam pra lixeira; etiqueta SOBRA; a tampa bate (golpe); X
  {
    de: T.I3d - 0.1,
    cam: camGolpe(TAMPA, T.I3d - 0.1, [1.0, 960, 540], [1.08, 960, 520], [1.14, 960, 540], [1.16, 960, 540]),
    cena: (a) => cenaLixeira(a),
    tremor: (a) => tremor(a, [TAMPA], 16, 0.4),
  },
  // 10 · "Nem do dinheiro," — moedinha do fundo do bolso (sai uma traça) pro envelope de oferta
  { de: M.nem - 0.1, cam: camPush([1.02, 980, 560], [1.16, 940, 540]), cena: (a) => cenaBolso(a) },
  // 11 · "nem do tempo." — o relógio do dia: as fatias tomam tudo e sobra só uma fatiinha
  { de: M.nem2 - 0.08, cam: camPush([1.0, 960, 540], [1.1, 1040, 520]), cena: (a) => cenaRelogio(a) },
  // 12 · "Sabe quando sobram cinco minutos antes de dormir," — cama, 23:55, feed rolando, bocejo
  { de: T.I3e - 0.1, cam: camPush([1.0, 960, 540], [1.14, 880, 570]), cena: (a) => cenaCama(a) },
  // 13 · "e você pensa: esse é de Deus?" — pensa; 23:59; "amém…" de 5 s; dorme; o celular cai
  { de: E2, cam: camPush([1.3, 860, 520], [1.42, 860, 540]), cena: (a) => cenaCama(a) },
  // 14 · "Provérbios três, nove:" — dormindo; carimbo PV 3:9; a janela começa a clarear
  {
    de: PV - 0.1,
    cam: camGolpe(PV, PV - 0.1, [1.06, 960, 540], [1.08, 960, 540], [1.14, 1000, 520], [1.06, 1100, 500]),
    cena: (a) => cenaCama(a),
    hud: (a) => <H><CarimboBate texto="PV 3:9" a={a} t={PV} x={1300} y={420} rot={-8} s={0.55} /></H>,
    tremor: (a) => tremor(a, [PV], 16, 0.4),
  },
  // 15 · "honra a Deus com" — amanhecer: despertador 06:00, acorda, espreguiça, pega a Bíblia (o celular vibra, ignorado)
  { de: ALARME - 0.02, cam: camPush([1.08, 1000, 560], [1.16, 960, 560]), cena: (a) => cenaAcorda(a), tremor: (a) => tremor(a, [ALARME], 4, 0.25) },
  // 16 · "o primeiro." — na janela com sol, abre a Bíblia
  { de: M.primeiro - 0.3, cam: camPush([1.12, 900, 560], [1.24, 900, 560]), cena: (a) => cenaJanela(a) },
  // 17 · "Não com o resto." — tela dividida; o X bate no resto; o rastreador acende
  { de: DIVIDE, cena: (a) => cenaDividida(a), tremor: (a) => tremor(a, [XRESTO + 0.1], 14, 0.35) },
];

export const APOIO_4: Ap[] = [
  { t: M.tres - 0.1, txt: "3: A OFERTA QUE *SOBRA*" },
  { t: M.no - 0.1, txt: "NO TEMPO DE *MALAQUIAS*" },
  { t: M.cego - 0.1, txt: "CEGO, MANCO, *DOENTE*" },
  { t: M.ninguem - 0.1, txt: "O QUE *NINGUÉM* QUERIA" },
  { t: M.deus - 0.1, txt: "DEUS RESPONDEU COM *IRONIA*" },
  { t: M.oferece - 0.1, txt: "OFERECE PRO *GOVERNADOR*" },
  { t: M.ve - 0.1, txt: "VÊ SE ELE TE *RECEBE*" },
  { t: M.malaquias2 - 0.1, txt: "*MALAQUIAS* 1:8" },
  { t: M.deus2 - 0.1, txt: "DEUS NÃO É *LIXEIRA*" },
  { t: M.nem - 0.1, txt: "NEM DO *DINHEIRO*…" },
  { t: M.nem2 - 0.1, txt: "…NEM DO *TEMPO*" },
  { t: M.sabe - 0.1, txt: "*5 MINUTOS* ANTES DE DORMIR" },
  { t: M.esse - 0.1, txt: "ESSE É DE *DEUS*?" },
  { t: PV - 0.1, txt: "*PROVÉRBIOS* 3:9" },
  { t: M.honra - 0.1, txt: "HONRA A DEUS COM O *PRIMEIRO*" },
  { t: M.nao - 0.1, txt: "NÃO COM O *RESTO*" },
];

/** o item 3 acende no fim de "Não com o resto" (I3e) */
export const ACENDE_4: number[] = [ACENDE];

export const SFX_4: { t: number; sfx: string; forca?: number }[] = [
  { t: INICIO + 0.05, sfx: "papel", forca: 0.4 },
  { t: M.oferta, sfx: "plim", forca: 0.2 },
  { t: M.templo - 0.1, sfx: "pop", forca: 0.25 },
  { t: P0 + 0.05, sfx: "whoosh", forca: 0.3 },
  { t: BONK, sfx: "tum", forca: 0.6 },
  ...HOP.slice(1).map((t) => ({ t, sfx: "tum", forca: 0.2 })),
  { t: BLAST, sfx: "whoosh", forca: 0.75 },
  { t: BLAST + 0.04, sfx: "vento", forca: 0.4 },
  { t: CARETA, sfx: "pop", forca: 0.25 },
  { t: LUZ, sfx: "brilho", forca: 0.5 },
  { t: CARIMBO, sfx: "carimbo", forca: 1 },
  { t: ENTRA0 + 0.1, sfx: "porta_abre", forca: 0.35 },
  { t: APRESENTA, sfx: "plim", forca: 0.35 },
  { t: SOBR + 0.12, sfx: "pop", forca: 0.3 },
  { t: ESTALO - 0.12, sfx: "whoosh", forca: 0.45 },
  { t: CRUZA, sfx: "baque", forca: 1 },
  { t: COF[0], sfx: "pop", forca: 0.2 },
  { t: M.malaquias2, sfx: "carimbo", forca: 0.45 },
  { t: XOTA[0], sfx: "whoosh", forca: 0.25 },
  { t: VOOS[0], sfx: "whoosh", forca: 0.3 },
  { t: VOOS[2], sfx: "whoosh", forca: 0.3 },
  { t: VOOS[3] + 0.36, sfx: "tum", forca: 0.3 },
  { t: ETI, sfx: "papel", forca: 0.4 },
  { t: TAMPA - 0.2, sfx: "whoosh", forca: 0.3 },
  { t: TAMPA, sfx: "baque", forca: 1 },
  { t: PUXA, sfx: "pop", forca: 0.35 },
  { t: SOLTA + 0.08, sfx: "moedas", forca: 0.3 },
  { t: PIZ0, sfx: "whoosh", forca: 0.3 },
  { t: FATIA, sfx: "pop", forca: 0.4 },
  { t: PENSA, sfx: "pop", forca: 0.25 },
  { t: AMEM, sfx: "pop", forca: 0.2 },
  { t: CAI + 0.2, sfx: "tum", forca: 0.3 },
  { t: PV, sfx: "carimbo", forca: 1 },
  { t: ALARME, sfx: "sino", forca: 0.5 },
  { t: PEGA, sfx: "papel", forca: 0.3 },
  { t: ABRE, sfx: "brilho", forca: 0.45 },
  { t: DIVIDE, sfx: "whoosh", forca: 0.4 },
  { t: XRESTO + 0.1, sfx: "baque", forca: 0.9 },
  { t: ACENDE, sfx: "plim", forca: 0.45 },
];
