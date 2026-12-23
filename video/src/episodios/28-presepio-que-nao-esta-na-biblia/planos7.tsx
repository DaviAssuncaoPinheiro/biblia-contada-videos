// Ep. 28 · PARTE 7 (final): F1 uma peça sai por frase · F2 "não pode faltar você" · F3 a vó manda no grupo (emenda com o quadro 0).
import React from "react";
import type { Ap } from "../../estilo/apoio";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { PELE, Pessoa2 } from "../../estilo/v2/pessoa2";
import { Pipoca } from "../11-coisas-que-deus-odeia/elenco";
import { Hoje28 } from "./elenco6";
import { c01, D, INI, k01, lerp, Ov, Plano, Ps, pulso, push, salta, Sfx, suave, V, w } from "./comum";
import { Balao, Bebe28, Beto, CampoBelem28, Carla, Estrela28, JOSE28, MAGOS, Manjedoura28, MARIA2, PASTORES28, Placa, Presente28, Presepio28, SalaVo28, Vo } from "./kit28";

const L = M.linha, s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const FIM = 158.08;
const corta = (t: number) => D(t - 0.06);

const T2 = corta(w("F1", "Pode", 2)), T3 = corta(w("F1", "Pode", 3)), T4 = corta(w("F1", "Só")), T5 = corta(w("F2", "E")), T6 = corta(w("F3", "Agora")), T7 = corta(w("F3", "antes")), T8 = corta(w("F3", "vê"));
const tRei = w("F1", "rei"), tEst = w("F1", "estábulo"), tData = w("F1", "data"), tEle = w("F1", "ele"), tVoce = w("F2", "você");
const tManda = w("F3", "manda"), tFam = w("F3", "família"), tAntes = w("F3", "antes"), tCeia = w("F3", "ceia"), tQuem = w("F3", "quem"), tDisc = w("F3", "discordar"), tPrim = w("F3", "primeiro");

// ------------------------------------------------------------------ peças soltas
/** estábulo do presépio, com o telhado que voa (`voa` 0..1) */
const Estabulo: React.FC<{ voa: number }> = ({ voa }) => {
  const q = c01(voa), cai = c01(voa * 1.5 - 0.2);
  return <g>
    {cai < 1 && <g transform={`translate(0 ${-6 * cai}) scale(1 ${1 - cai * cai})`} opacity={1 - cai * 0.5}><path d="M-290 -6 L-290 -330 L290 -330 L290 -6 Z" fill="#e6c08a" {...J} strokeWidth={5} />{[-240, -180, -120, -60, 0, 60, 120, 180, 240].map((x) => <path key={x} d={`M${x} -326 L${x} -8`} stroke={L} strokeWidth={2.6} opacity={0.35} />)}{[-290, 290].map((x) => <rect key={x} x={x - 17} y={-340} width={34} height={338} fill="#8a5631" {...J} strokeWidth={5} />)}</g>}
    <g transform={`translate(${420 * q} ${-760 * q}) rotate(${38 * q} 0 -400)`}><path d="M-370 -318 L0 -520 L370 -318 L346 -290 L0 -478 L-346 -290 Z" fill="#c25a41" {...J} strokeWidth={6} /><path d="M-346 -302 L0 -492 L346 -302" stroke="#f2cf6a" strokeWidth={10} fill="none" strokeDasharray="34 12" /></g>
  </g>;
};
/** os três reis de barro, que saem marchando para a esquerda */
const Reis: React.FC<{ a: number; de: number }> = ({ a, de }) => <g>{[-520, -440, -360].map((x, i) => {
  const t = Math.max(0, a - de - i * 0.05), dx = -1500 * t * t - 300 * t, pulo = t > 0 ? -34 * Math.abs(s_(t * 15 + i)) : 0;
  return <g key={x} transform={`translate(${x + dx} ${4 + pulo}) rotate(${t > 0 ? 7 * s_(t * 15 + i) : 0})`}><ellipse cy={2} rx={42} ry={11} fill="#c9a06a" {...J} strokeWidth={3.4} /><g transform="scale(0.6)"><Pessoa2 id={`p7r${i}`} {...MAGOS[i]} cabeca="coroa" cabeloTipo="curto" expr="calmo" vira={t > 0 ? -0.7 : 0.5} maoE={[-10, -160]} maoD={[24, -160]} objD={<g transform="scale(0.5)"><Presente28 tipo={i as 0 | 1 | 2} /></g>} /></g></g>;
})}</g>;
const Folhinha: React.FC = () => <g>
  <path d="M-190 -170 L190 -170 L190 230 L-190 230 Z" fill="#fffaf0" {...J} strokeWidth={7} />
  <path d="M-190 -170 L190 -170 L190 -74 L-190 -74 Z" fill="#c8392b" {...J} strokeWidth={7} />
  <text y={-99} fontFamily={FONTE.titulo} fontSize={66} fill="#fffaf0" textAnchor="middle">DEZEMBRO</text>
  <text y={176} fontFamily={FONTE.titulo} fontSize={260} fill={L} textAnchor="middle">25</text>
  {[-110, 110].map((x) => <g key={x}><circle cx={x} cy={-170} r={16} fill="#8a5631" {...J} /><path d={`M${x} -170 l0 -34`} stroke={L} strokeWidth={9} strokeLinecap="round" /></g>)}
</g>;
/** coroinha de barro de rei */
const Coroa: React.FC = () => <g><path d="M-74 44 L-84 -48 L-40 -8 L0 -70 L40 -8 L84 -48 L74 44 Z" fill="#e8ad35" {...J} strokeWidth={7} /><path d="M-76 20 L76 20" stroke={L} strokeWidth={4} opacity={0.5} />{[[-84, -52], [0, -76], [84, -52]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={13} fill="#f6d27a" {...J} />)}{[-36, 0, 36].map((x, i) => <circle key={x} cx={x} cy={32} r={8} fill={["#c8392b", "#4b8f96", "#c8392b"][i]} {...J} strokeWidth={3} />)}</g>;
const Coracao: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 14 C-34 -10 -26 -40 -10 -38 C-4 -38 0 -32 0 -28 C0 -32 4 -38 10 -38 C26 -40 34 -10 0 14 Z" fill="#e2705a" {...J} strokeWidth={4} />;
/** mesa da sala em primeiro plano (tampo em y) */
const Tampo: React.FC<{ y: number }> = ({ y }) => <g filter="url(#t2)"><path d={`M-100 ${y} L2020 ${y} L2020 1200 L-100 1200 Z`} fill="#b9793f" {...J} strokeWidth={6} /><path d={`M-100 ${y} L2020 ${y} L2020 ${y + 46} L-100 ${y + 46} Z`} fill="#cf9356" {...J} strokeWidth={6} /><path d={`M-100 ${y + 46} ${"q45 50 90 0 ".repeat(24)}`} fill="#fffaf0" stroke={L} strokeWidth={4} /></g>;

// ------------------------------------------------------------------ F1
const cenaRei = (a: number) => <V><SalaVo28 a={a} id="p7a" />
  <g transform="translate(1270 744) scale(1.22)" filter="url(#t2)"><Presepio28 id="p7pa" a={a} tira={["reis"]} /><Reis a={a} de={tRei - 0.12} /></g>
  <Ov id="p7oa" a={a} k={1} x={235} y={1085} s={2.1} expr={a < tRei ? "feliz" : "surpresa"} vira={0.6} olho={[20, -4]} maoD={a < tRei ? [86, -90] : [104 + 20 * s_(a * 14), -196]} />
</V>;
const cenaEstabulo = (a: number) => { const k = k01(a, tEst - 0.08, tEst + 0.62); return <V><SalaVo28 a={a} id="p7b" />
  <g transform="translate(1100 744) scale(1.22)" filter="url(#t2)"><Estabulo voa={k * k * 0.5 + k * 0.5} /><Presepio28 id="p7pb" a={a} tira={["reis", "estabulo"]} /></g>
  <Ov id="p7ob" a={a} k={1} x={290} y={1085} s={2.15} expr={a < tEst ? "feliz" : "surpresa"} vira={0.6} olho={[24, a < tEst ? 0 : -26]} orelha={a < tEst ? 0 : -pulso(a, [tEst], 2.5)} maoE={a < tEst ? [-70, -62] : [-84, -196]} maoD={a < tEst ? [96, -96] : [98, -204]} reacao={a >= tEst && a < tEst + 0.5} />
</V>; };
const cenaData = (a: number) => { const t = Math.max(0, a - tData + 0.04), pula = a > tData ? 70 * Math.abs(s_(Math.min(1, t / 0.6) * Math.PI)) : 0; return <V><SalaVo28 a={a} id="p7c" />
  <g transform="translate(1160 744) scale(1.12)" filter="url(#t2)"><Presepio28 id="p7pc" a={a} tira={["reis", "estabulo", "estrela"]} /></g>
  <g filter="url(#t2)"><path d="M900 40 L900 90 M1120 40 L1120 90" stroke={L} strokeWidth={6} />
    <g transform={`translate(${1010 + 700 * t * t + 120 * t} ${290 - 780 * t * t - 40 * t}) rotate(${t > 0 ? 210 * t : 2.5 * s_(a * 9)})`}><Folhinha /></g>
    {t > 0 && [0, 1, 2].map((i) => <path key={i} d={`M${860 + i * 60} ${420 - i * 30} l${70} ${-60}`} stroke={L} strokeWidth={8} strokeLinecap="round" opacity={1 - c01(t * 1.6)} />)}
  </g>
  <Ov id="p7oc" a={a} k={1} x={420} y={1085} pulo={pula / 2.2} s={2.2} expr={a < tData ? "feliz" : "surpresa"} vira={0.6} olho={[24, -20]} maoD={a < tData ? [96, -110] : [110, -224]} maoE={[-70, -62]} />
</V>; };
const cenaEle = (a: number) => { const luz = suave(a, T4, tEle + 0.25), ac = a >= tEle; return <V><SalaVo28 a={a} id="p7d" aparador={false} arvore={false} />
  <rect x={-100} y={-100} width={2120} height={1300} fill="#ffe6a8" opacity={0.3 + 0.2 * luz} />
  <ellipse cx={1180} cy={470} rx={640 + 180 * luz} ry={520 + 140 * luz} fill="#fffbe6" opacity={0.95} filter="url(#bri2)" />
  <g opacity={0.3 + 0.4 * luz}>{Array.from({ length: 12 }, (_, i) => { const g = (i * Math.PI) / 6 + a * 0.12; return <path key={i} d={`M1180 470 L${1180 + 1300 * Math.cos(g - 0.06)} ${470 + 1300 * Math.sin(g - 0.06)} L${1180 + 1300 * Math.cos(g + 0.06)} ${470 + 1300 * Math.sin(g + 0.06)} Z`} fill="#fff6cf" />; })}</g>
  <Tampo y={920} />
  <g filter="url(#t2)"><g transform="translate(1190 950) scale(1.55)"><Manjedoura28 /><g transform="translate(0 -318)"><Bebe28 a={a} acordado={ac} luz={0.55 + 0.35 * luz} /></g></g></g>
  <Ov id="p7od" a={a} k={1} x={470} y={1190} s={2.9} expr={ac ? "doce" : "reza"} vira={0.7} olho={[26, -4]} incl={6} maoE={[-6, -92]} maoD={[22, -96]} />
  {ac && <Coracao x={760} y={300 - 60 * (a - tEle)} s={1.6 * salta(a, tEle, 0.3)} />}
</V>; };

// ------------------------------------------------------------------ F2: cabe você
const cenaVoce = (a: number) => { const toque = pulso(a, [tVoce - 0.45, tVoce, tVoce + 0.32], 9), bate = c01(toque);
  return <V><CampoBelem28 id="p7e" a={a} />
    <ellipse cx={1480} cy={470} rx={520} ry={440} fill="#fffbe6" opacity={0.9} filter="url(#bri2)" />
    <path d="M1446 190 L1514 190 L1640 700 L1320 700 Z" fill="#fff6cf" opacity={0.6} />
    <g transform="translate(1480 170) scale(1.05)" filter="url(#t2)"><Estrela28 a={a} /></g>
    {/* fundo: os que também chegaram */}
    <g filter="url(#t2)">
      <Carla id="p7ec" a={a} x={300} y={730} s={1.34} expr="sorri" vira={0.45} />
      <Beto id="p7eb" a={a} x={480} y={720} s={1.36} expr="sorri" vira={0.45} />
      <Ps {...PASTORES28[1]} id="p7ep2" a={a} x={690} y={720} s={1.32} expr="sorri" vira={0.5} />
      <Hoje28 id="p7eh" a={a} x={1110} y={750} s={1.34} expr="sorri" vira={0.5} cansada={0} mochila={false} />
      <Ps {...JOSE28} id="p7ej" a={a} x={1275} y={800} s={1.42} expr="sorri" vira={0.5} cajado maoD={[72, -170]} />
      <Ps {...MARIA2} id="p7em" a={a} x={1772} y={880} s={1.55} expr="sorri" vira={-0.6} maoE={[-30, -170]} maoD={[10, -176]} />
    </g>
    <g filter="url(#t2)"><g transform="translate(1490 950) scale(1.08)"><Manjedoura28 /><g transform="translate(0 -318)"><Bebe28 a={a} acordado /></g></g></g>
    {/* frente */}
    <g filter="url(#t2)">
      <Vo id="p7ev" a={a} x={150} y={955} s={1.7} vira={0.45} maoD={[60, -176]} />
      <Ps {...PASTORES28[2]} id="p7ek" a={a} x={335} y={975} s={1.2} expr="sorri" vira={0.4} />
    </g>
    {/* o lugar vazio */}
    <g transform="translate(935 935)">
      <ellipse cy={-10} rx={150} ry={34} fill="#fff1b8" opacity={0.9} />
      <ellipse cy={-200} rx={150} ry={250} fill="#fff1b8" opacity={0.6 + 0.3 * bate} filter="url(#bri2)" />
      <path d="M-105 0 C-100 -130 -84 -240 -36 -268 C-66 -284 -72 -310 -72 -336 C-72 -376 -40 -404 0 -404 C40 -404 72 -376 72 -336 C72 -310 66 -284 36 -268 C84 -240 100 -130 105 0 Z" fill="#fffdf0" fillOpacity={0.8} stroke="#c8392b" strokeWidth={11} strokeDasharray="28 20" strokeDashoffset={-a * 36} strokeLinecap="round" transform={`scale(${1 + 0.05 * bate})`} />
      {[tVoce - 0.45, tVoce, tVoce + 0.32].map((t) => { const u = k01(a, t, t + 0.4); return u > 0 && u < 1 ? <ellipse key={t} cy={-10} rx={60 + 170 * u} ry={14 + 36 * u} fill="none" stroke="#c8392b" strokeWidth={7} opacity={1 - u} /> : null; })}
    </g>
    <Ov id="p7oe" a={a} k={1} x={575} y={945} s={2.05} expr={a >= tVoce ? "ri" : "doce"} vira={0.1} incl={4} maoD={[122, lerp(-78, -18, bate)]} maoE={[-84, -130]} />
  </V>; };

// ------------------------------------------------------------------ F3: o grupo da família
const Msg: React.FC<{ y: number; k: number; w: number; h: number; meu?: boolean; children: React.ReactNode }> = ({ y, k, w: wd, h, meu, children }) => k <= 0 ? null : <g transform={`translate(${meu ? 240 - wd / 2 : -240 + wd / 2} ${y}) scale(${k})`}><rect x={-wd / 2} y={-h / 2} width={wd} height={h} rx={30} fill={meu ? "#d6efc2" : "#fffdf6"} {...J} />{children}</g>;
const Telefone: React.FC<{ a: number }> = ({ a }) => <g filter="url(#t2)">
  <rect x={-300} y={-470} width={600} height={940} rx={64} fill="#4a3a36" {...J} strokeWidth={8} />
  <rect x={-272} y={-430} width={544} height={860} rx={30} fill="#f3e6cc" {...J} />
  <path d="M-272 -400 Q-272 -430 -242 -430 L242 -430 Q272 -430 272 -400 L272 -300 L-272 -300 Z" fill="#5f9a7a" {...J} />
  <circle cx={-205} cy={-365} r={42} fill="#fbf0d8" {...J} />{[[-220, -368, 14], [-190, -368, 14], [-205, -346, 10]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="#eaa48c" {...J} strokeWidth={3} />)}
  <text x={45} y={-341} fontFamily={FONTE.titulo} fontSize={74} fill="#fffaf0" textAnchor="middle">FAMÍLIA</text>
  <Msg y={-205} k={1} w={250} h={90}><text y={20} fontFamily={FONTE.titulo} fontSize={52} fill={L} textAnchor="middle">BOM DIA!</text></Msg>
  <Msg y={50} k={salta(a, tManda + 0.05, 0.3)} w={440} h={330} meu><g transform="translate(0 85) scale(0.33)"><Presepio28 id="p7pf" a={a} tira={["reis", "estrela"]} /></g><g transform="translate(-150 -105) scale(0.28)"><Estrela28 a={a} /></g>{a >= tFam && <path d="M130 135 l18 18 l30 -38 M168 135 l18 18 l30 -38" fill="none" stroke="#3f86b5" strokeWidth={9} strokeLinecap="round" />}</Msg>
  <rect x={-252} y={320} width={400} height={82} rx={41} fill="#fffdf6" {...J} />
  {a < tFam && <text x={-215} y={375} fontFamily={FONTE.titulo} fontSize={44} fill={L} opacity={0.7}>{"VEJAM ISSO!".slice(0, Math.floor(c01((a - T6) / (tFam - T6)) * 11))}</text>}
  <g transform={`translate(212 361) scale(${1 + 0.35 * pulso(a, [tFam], 8)})`}><circle r={46} fill="#5f9a7a" {...J} /><path d="M-18 -22 L26 0 L-18 22 L-8 0 Z" fill="#fffaf0" {...J} strokeWidth={3} /></g>
</g>;
const placaGrupo = (a: number) => <Placa x={360} y={130} w={600} linhas={[["MANDA *NO GRUPO*", 62]]} s={salta(a, tManda, 0.3)} rot={-2} />;
/** celular pequeno na mão (origem = centro) */
const Cel: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><rect x={-30} y={-52} width={60} height={104} rx={11} fill="#4a3a36" {...J} strokeWidth={3.4} /><rect x={-23} y={-42} width={46} height={82} rx={5} fill="#d6efc2" /><path d="M-15 -26 L15 -26 M-15 -10 L8 -10" stroke={L} strokeWidth={3} opacity={0.5} /></g>;

const cenaManda = (a: number) => { const dedo = a < tFam ? Math.abs(s_(a * 11)) : 0, envia = pulso(a, [tFam], 4);
  return <V><SalaVo28 a={a} id="p7f" aparador={false} />
    <g transform="translate(1390 525) scale(1.0) rotate(2)"><Telefone a={a} /></g>
    <Vo id="p7fv" a={a} x={690} y={1310} s={2.75} expr={a >= tFam ? "sorri" : "calmo"} vira={0.45} maoE={[-6, -148]} objE={<g transform="translate(14 -18)"><Cel s={1.05} /></g>} maoD={[36 + 14 * dedo, -152 - 12 * dedo - 30 * envia]} dedoD />
    <Ov id="p7of" a={a} k={1} x={215} y={1150} s={2.05} expr={a >= tFam ? "ri" : "surpresa"} vira={0.6} olho={[24, -12]} maoD={[84, a >= tFam ? -200 : -110]} />
    {placaGrupo(a)}
  </V>; };

const BAL: { t: number; x: number; y: number; w: number; txt: string; tam: number; rot: number }[] = [
  { t: tAntes, x: 640, y: 390, w: 300, txt: "??", tam: 130, rot: -7 },
  { t: tAntes + 0.34, x: 1480, y: 270, w: 400, txt: "KKKK", tam: 110, rot: 6 },
  { t: tCeia, x: 1430, y: 680, w: 660, txt: "NÃO *CONCORDO*", tam: 84, rot: -4 },
];
const cenaBaloes = (a: number) => { const tr = pulso(a, BAL.map((b) => b.t), 7);
  return <V><SalaVo28 a={a} id="p7g" aparador={false} />
    <g transform={`translate(${980 + 9 * tr * s_(a * 70)} 560) rotate(${-3 + 2 * tr * s_(a * 55)})`}><g transform="scale(0.9)"><Telefone a={a} /></g></g>
    <Ov id="p7og" a={a} k={1} x={320} y={1110} s={2.2} expr={a < tCeia ? "surpresa" : "medo"} vira={0.6} olho={[22, -14]} maoE={[-86, -190]} maoD={[86, -190]} reacao={a >= tCeia && a < tCeia + 0.4} />
    {BAL.map((b) => <Balao key={b.txt} x={b.x} y={b.y} w={b.w} h={b.tam * 1.8} txt={[b.txt]} tam={b.tam} rot={b.rot} ponta={[b.x < 980 ? 800 : 1160, b.y + (b.y > 500 ? -150 : 130)]} s={salta(a, b.t, 0.28)} />)}
    {placaGrupo(a)}
  </V>; };

const cenaQuem = (a: number) => { const esp = a >= tQuem, pisca = a >= tDisc, k = k01(a, FIM - 0.52, FIM - 1 / 30), sobe = 1 - (1 - k) * (1 - k), mast = Math.abs(s_(a * 9));
  return <V><SalaVo28 a={a} id="p7h" aparador={false} />
    <g transform="translate(620 1360) scale(3)" filter="url(#t2)">
      <Vo id="p7hv" a={a} k={5} x={0} y={0} expr={pisca ? "sorri" : "calmo"} vira={esp ? 0 : 0.6} incl={esp ? -6 * suave(a, tQuem, tQuem + 0.25) : 0} maoE={[-46, -150]} objE={<g transform="translate(-4 -20)"><Cel s={0.95} /></g>} maoD={[50, -172]} />
      {/* cara de esperta: uma sobrancelha levantada, um olho aberto e sorrisinho de lado */}
      {pisca && <g transform={`rotate(${-6} 0 -246)`}><circle cx={-20} cy={-298} r={11} fill={PELE.clara} /><ellipse cx={-20} cy={-298} rx={6.6} ry={8} fill={L} /><circle cx={-22} cy={-301} r={2.2} fill="#fff" /><path d={`M-31 ${-316 - 5 * salta(a, tDisc, 0.25)} q11 -10 22 -1`} fill="none" stroke={L} strokeWidth={3.4} strokeLinecap="round" /></g>}
    </g>
    <Balao x={1180} y={180} w={300} h={170} txt={["??"]} tam={100} rot={7} ponta={[1040, 290]} s={a < tPrim ? salta(a, T8 + 0.05, 0.25) : 1 - k01(a, tPrim, tPrim + 0.15)} />
    <Ov id="p7oh" a={a} k={1} x={1450} y={1150} s={2.45} expr={pisca && mast < 0.5 ? "ri" : "feliz"} vira={-0.5} olho={[-24, -6]} maoE={[-42, -78]} objE={<g transform="translate(2 -10) scale(0.6)"><Pipoca a={a} /></g>} maoD={[lerp(50, 8, mast), lerp(-90, -148, mast)]} objD={<circle r={13} fill="#fbf3dc" stroke={L} strokeWidth={3} />} />
    {placaGrupo(a)}
    {k > 0 && <g transform={`translate(${lerp(700, 960, sobe)} ${lerp(1010, 430, sobe)}) rotate(${-360 * (1 - sobe)})`}><circle r={150} fill="#fff1b8" opacity={0.8} filter="url(#bri2)" />{[1, 2, 3].map((i) => <circle key={i} cx={-i * 22 * (1 - sobe)} cy={60 + i * 46 * (1 - sobe)} r={13 - i * 2} fill="#f6d27a" opacity={1 - sobe} />)}<g filter="url(#t2)"><Coroa /></g></g>}
  </V>; };

export const PLANOS_7: Plano[] = [
  { de: INI.final, virada: true, cena: cenaRei, cam: push(1.03, 1.08, 800, 640) },
  { de: T2, cena: cenaEstabulo, cam: push(1.0, 1.06, 960, 560) },
  { de: T3, cena: cenaData, cam: push(1.06, 1.0, 900, 480) },
  { de: T4, cena: cenaEle, cam: push(1.0, 1.1, 1060, 520) },
  { de: T5, cena: cenaVoce, cam: push(1.18, 1.0, 950, 650, 960, 540) },
  { de: T6, cena: cenaManda, cam: push(1.0, 1.04, 900, 500) },
  { de: T7, cena: cenaBaloes, cam: push(1.0, 1.05, 960, 540) },
  { de: T8, cena: cenaQuem },
];
export const APOIO_7: Ap[] = [
  { t: tRei - 0.3, txt: "PODE FALTAR *REI*" },
  { t: tEst - 0.3, txt: "PODE FALTAR *ESTÁBULO*" },
  { t: tData - 0.3, txt: "ATÉ A *DATA CERTA*" },
  { t: w("F1", "Só") - 0.05, txt: "SÓ NÃO PODE FALTAR *ELE*" },
  { t: T5 + 0.05, txt: "PRA ELE, NÃO PODE FALTAR *VOCÊ*", ate: T6 - 0.1 },
  { t: tAntes - 0.05, txt: "ANTES DA *CEIA*" },
  { t: tQuem - 0.05, txt: "QUEM VAI *DISCORDAR* PRIMEIRO?" },
];
export const SFX_7: Sfx[] = [
  { t: tRei - 0.05, sfx: "boing", forca: 0.35 },
  { t: tEst, sfx: "whoosh", forca: 0.5 },
  { t: tData, sfx: "papel_arranca", forca: 0.5 },
  { t: T4, sfx: "coral_brilho", forca: 0.5 },
  { t: tEle, sfx: "coracao", forca: 0.3 },
  { t: T5, sfx: "sinos_alegria", forca: 0.35 },
  { t: tVoce - 0.45, sfx: "tum", forca: 0.3 },
  { t: tVoce, sfx: "tum", forca: 0.45 },
  { t: tFam, sfx: "pop", forca: 0.5 },
  { t: tAntes, sfx: "pop", forca: 0.45 },
  { t: tAntes + 0.34, sfx: "risadinha", forca: 0.4 },
  { t: tCeia, sfx: "boing", forca: 0.45 },
  { t: tDisc, sfx: "ding", forca: 0.35 },
  { t: FIM - 0.52, sfx: "whoosh", forca: 0.45 },
];

