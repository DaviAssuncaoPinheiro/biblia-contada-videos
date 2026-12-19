// Curto 09 — MÓDULO ITEM 4 (o clímax, Mt 12:43-45): E1 "Quatro: a mais perigosa, uma casa limpa." · E2 "Espera. Limpa?"
// · E3 "O espírito volta e encontra a casa varrida e arrumada." · E4 "Mas vazia. E traz outros sete. Mateus doze."
// Faixa: T.E1 − 0,15 → T.F1 − 0,15. ids SVG com prefixo "v9". Tempos SEMPRE via w()/T.
// HITs deste módulo (tremor/flash): "perigosa" (E1), "Espera" (E2), "sete" (E4). Câmera parada quase sempre.
//   v1  "Quatro: a mais perigosa,"  close da PORTA (por dentro). Carimbo "4" cai com tremor no meio da porta, treme e voa pra portinha 4
//       do rastreador (que range e abre); a porta abre DEVAGAR, rangendo, e entra uma luz branca-fria pela fresta. HIT em "perigosa":
//       letreiro A MAIS / PERIGOSA (vermelho) + tremor + clarão + vinheta vermelha.
//   v2  "uma casa limpa."  dissolve (como se passasse pela porta) pra SALA VAZIA E BRILHANDO: piso espelhado, vassoura encostada,
//       3 almofadas alinhadas, brilhos ✨, luz neutra-fria; ninguém, nenhuma Bíblia, a marca da cruz que tiraram. Empurrão lento;
//       em "limpa" um brilho varre o chão.
//   v3  "Espera. Limpa?"  HIT: clarão e a câmera PARA SECO (hit-stop, até os brilhos congelam); em "Limpa?" zoom rápido (ease-out) num
//       brilho do chão — no reflexo, dois olhinhos de brasa piscam. Letreiro LIMPA? com o "?" pulando.
//   v4  "O espírito volta e encontra a casa"  exterior à noite SEM cúpula (a casa está vazia de Deus): a Sombra volta deslizando pela
//       estrada, chega na janela da sala, espia e sorri. Carimbo MT 12:44.
//   v5  "varrida"  inserto: a vassoura varre o piso e deixa um rastro de brilho.
//   v6  "e arrumada. Mas vazia. E traz outros"  inserto da almofada do meio se ajeitando sozinha (tim!); em "vazia" a câmera RECUA:
//       a sala está VAZIA — lençóis caem sobre os móveis, luz cinza-fria, poeira parada, eco; letreiro VAZIA (com eco).
//       Em "traz" a luz cai e a porta da esquerda abre pro escuro (olhinhos).
//   v7  "sete. Mateus doze."  HIT: a porta da frente se escancara pro escuro; a Sombra estala os dedos e 7 pares de olhos de brasa
//       acendem um a um, a fumaça entra rastejando, a luz da sala morre. Carimbo MT 12:45 em "Mateus". Termina escuro e ameaçador.
import { React, Easing, T, w, ir, pk, tremor, COR, BRASA } from "./comum";
import type { Plano, Cam } from "./comum";
import { congela } from "../../estilo/dinamica";
import { Glow } from "../06-anjo-na-casa/elenco_casa_anjo";
import { Cintila } from "../05-celular-na-cama/elenco_terceiro";
import { ExteriorCasa9, PortaClose, Sombra, OlhosNoEscuro, FumacaRoxa, Letreiro9, CarimboRef, RASTREADOR, CASA9, PORTA, SOMBRA_REF } from "./elenco_portas";
import { Rastreador9 } from "./rastreador";
import { SalaLimpa, SALA4, Vassoura, CarimboNumero, LetreiroPergunta, Estalo } from "./elenco_item4";

// ------------------------------------------------------------------ utilidades
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const f1 = (n: number) => n.toFixed(1);
const sai = Easing.out(Easing.cubic);
const io = Easing.inOut(Easing.cubic);
const lin = (x: number) => x;
/** pulso 0→1→0 em volta de t */
const bump = (a: number, t: number, up = 0.05, dn = 0.3) => (a < t - up || a > t + dn ? 0 : a < t ? sai((a - (t - up)) / up) : 1 - io((a - t) / dn));
/** câmera com tremor nos golpes */
const camT = (z: number, x: number, y: number, a: number, hits: number[], amp = 16): Cam => {
  const [dx, dy] = tremor(a, hits, amp, 0.42);
  return [z, x - dx / z, y - dy / z];
};
/** clarão branco de golpe (no hud) */
const Clarao: React.FC<{ a: number; t: number; op?: number }> = ({ a, t, op = 0.4 }) => {
  const k = a < t ? 0 : 1 - c01((a - t) / 0.16);
  return k > 0.001 ? <rect x={-50} y={-50} width={1180} height={2020} fill="#fffaf0" opacity={op * k} /> : null;
};

// ------------------------------------------------------------------ marcas na fala
const M = {
  quatro: w("E1", "Quatro:"), a: w("E1", "a"), mais: w("E1", "mais"), perigosa: w("E1", "perigosa,"), uma: w("E1", "uma"), casa: w("E1", "casa"),
  limpa: w("E1", "limpa."),
  espera: w("E2", "Espera."), limpa2: w("E2", "Limpa?"),
  espirito: w("E3", "espírito"), volta: w("E3", "volta"), encontra: w("E3", "encontra"), casa3: w("E3", "casa"), varrida: w("E3", "varrida"),
  arrumada: w("E3", "arrumada."),
  mas: w("E4", "Mas"), vazia: w("E4", "vazia."), traz: w("E4", "traz"), outros: w("E4", "outros"), sete: w("E4", "sete."), mateus: w("E4", "Mateus"),
  doze: w("E4", "doze."),
};
// inícios dos planos
const S1 = T.E1 - 0.15, S2 = M.casa - 0.08, S3 = M.espera - 0.02, S4 = T.E3 - 0.08, S5 = M.varrida - 0.06, S6 = M.arrumada - 0.06, S7 = M.sete - 0.04;
const FIM = T.F1 - 0.15;

// ================================================================== v1 — "Quatro: a mais perigosa," (a porta 4)
const BATE4 = M.quatro - 0.02, VOA4 = M.quatro + 0.42, CHEGA4 = M.quatro + 0.72;
const L1 = M.quatro - 0.02; // letreiro entra no 1º quadro do trecho (o HIT é em "perigosa")
const LX = 400, LY = 520; // letreiro descido (y ≥ 470) pra conviver com o rastreador; carimbo "4" à direita dele
const abre1 = (a: number) => {
  // range devagar: um tranco em "Quatro" e depois vai abrindo devagarinho até "casa"
  const k = 0.07 * ir(a, M.quatro + 0.12, M.quatro + 0.5, 0, 1, sai) + 0.2 * ir(a, M.mais, M.casa, 0, 1, io);
  return k + 0.006 * Math.sin(a * 23) * c01((a - M.quatro - 0.12) * 3);
};
const cenaPorta = (a: number) => {
  const ab = abre1(a);
  const ld = 1 - 0.55 * ir(a, M.quatro, M.perigosa, 0, 1);
  const fresta = PORTA.x1 - 4 - (PORTA.x1 - PORTA.x0) * 0.06 * c01(ab / 0.3);
  return (
    <g>
      <PortaClose a={a} abre={ab} luzFora="dia" luzDentro={ld} id="v9pc1" />
      {/* luz branca-fria vazando da fresta (a sala limpa do outro lado) */}
      {ab > 0.005 && (
        <g style={{ mixBlendMode: "screen" }}>
          <Glow id="v9fr1" cx={fresta + 30} cy={800} rx={110 + 220 * ab} ry={560} cor="#e8f4ff" op={0.55 + 0.4 * c01(ab * 3)} miolo={0.3} />
          <path d={`M${PORTA.x1 - 30} ${PORTA.y1} L${PORTA.x1 + 10} ${PORTA.y1} L${PORTA.x1 + 220} 1920 L${PORTA.x1 - 200} 1920 Z`} fill="#eaf6ff" opacity={0.3 * c01(ab * 4)} />
        </g>
      )}
      {/* vinheta vermelha no "perigosa" */}
      <defs>
        <radialGradient id="v9vr" cx={0.5} cy={0.45} r={0.75}><stop offset={0.38} stopColor="#9a1010" stopOpacity={0} /><stop offset={1} stopColor="#9a1010" stopOpacity={1} /></radialGradient>
      </defs>
      <rect x={-300} y={-300} width={1680} height={2520} fill="url(#v9vr)" opacity={0.35 * c01((a - M.quatro) * 2) + 0.65 * ir(a, M.perigosa - 0.03, M.perigosa + 0.08, 0, 1, sai)} />
    </g>
  );
};
const camPorta: Plano["cam"] = (a) => camT(ir(a, S1, S2, 1.0, 1.07, lin), 540, ir(a, S1, S2, 830, 800, lin), a, [BATE4, M.perigosa], 18);
const hudPorta = (a: number) => {
  const [dx, dy] = tremor(a, [M.perigosa], 14, 0.4);
  return (
    <g>
      <Rastreador9 a={a} />
      <g transform={`translate(${f1(dx + LX)} ${f1(dy + LY)}) scale(${f1(1 + 0.16 * bump(a, M.perigosa, 0.05, 0.35))}) translate(${-LX} ${-LY})`}>
        <Letreiro9 a={a} de={L1} linhas={["A MAIS", "PERIGOSA"]} destaque="PERIGOSA" x={LX} y={LY} tam={98} id="v9L1" />
      </g>
      <CarimboNumero a={a} n="4" x={748} y={500} r={92} rot={12} bate={BATE4} voa={VOA4} chega={CHEGA4} alvo={RASTREADOR.slots[3] as [number, number]} />
      <Clarao a={a} t={M.perigosa} op={0.45} />
    </g>
  );
};

// ================================================================== v2 — "uma casa limpa." (sala vazia e brilhando)
const VARRE2 = M.limpa - 0.05;
const cenaSala2 = (a: number) => (
  <SalaLimpa a={a} varreBrilho={ir(a, VARRE2, VARRE2 + 0.55, 0, 1, io) + (a < VARRE2 ? -1 : 0) + (a > VARRE2 + 0.55 ? 1 : 0)} id="v9s2" />
);
/** termina exatamente onde o v3 começa (a câmera "para seco" no Espera) */
const Z2 = 1.24, CX2 = 545, CY2 = 1010;
const camSala2: Plano["cam"] = (a) => [ir(a, S2, S3, 1.16, Z2, lin), ir(a, S2, S3, 540, CX2, lin), ir(a, S2, S3, 1000, CY2, lin)];
const hudSala2 = (a: number) => (
  <g>
    <Rastreador9 a={a} />
    {/* "tim!" de limpeza na ponta do brilho */}
    {(() => {
      const k = pk(a, M.limpa + 0.2, 0.3) * (1 - c01((a - M.limpa - 0.55) / 0.3));
      return k > 0.01 ? <g transform={`translate(760 1640) rotate(${f1(a * 60)}) scale(${f1(k)})`}><Glow id="v9tm" rx={90} cor="#ffffff" op={0.8} /><Cintila r={60} cor="#ffffff" /></g> : null;
    })()}
  </g>
);

// ================================================================== v3 — "Espera. Limpa?" (hit-stop + zoom no brilho do chão)
const HS = M.espera; // hit-stop: 6 quadros parados
const ZOOM3 = M.limpa2 - 0.04;
const cenaSala3 = (a: number) => (
  <SalaLimpa a={a} aBrilho={congela(a, [HS], 6)} olhosReflexo={ir(a, ZOOM3 + 0.08, ZOOM3 + 0.4, 0, 1) * (1 - 0.6 * bump(a, M.limpa2 + 0.62, 0.03, 0.12))} id="v9s3" />
);
/** metade do zoom: o sofá continua no quadro (em cima) e o reflexo da Sombra ocupa o meio */
const Z3 = 1.55, CX3 = 470, CY3 = SALA4.chao + 468 * SALA4.sombraReflexo - 130;
const camSala3: Plano["cam"] = (a) => {
  const k = ir(a, ZOOM3, ZOOM3 + 0.3, 0, 1, sai);
  const z = mix(Z2, Z3, k) + 0.05 * ir(a, ZOOM3 + 0.3, S4, 0, 1, lin);
  return camT(z, mix(CX2, CX3, k), mix(CY2, CY3, k), a, [HS], 10);
};
const hudSala3 = (a: number) => {
  const v = ir(a, ZOOM3, ZOOM3 + 0.35, 0, 1, sai);
  return (
    <g>
      <defs>
        <radialGradient id="v9vg3" cx={0.5} cy={0.55} r={0.72}><stop offset={0.5} stopColor="#120c1e" stopOpacity={0} /><stop offset={1} stopColor="#120c1e" stopOpacity={0.9} /></radialGradient>
      </defs>
      <rect x={-50} y={-50} width={1180} height={2020} fill="url(#v9vg3)" opacity={0.35 + 0.55 * v} />
      <LetreiroPergunta a={a} de={S3} pula={M.limpa2} txt="LIMPA" y={360} />
    </g>
  );
};

// ================================================================== v4 — "O espírito volta e encontra a casa" (exterior sem cúpula)
const JAN = CASA9.janelas[0]; // [548, 1070]
const SB4 = { s: 0.54, y: CASA9.frente };
/** x final: os olhos (pose espia) encostam na beirada esquerda do vidro */
const XF4 = JAN[0] - 44 - SOMBRA_REF.olhos.espia[0] * SB4.s;
const CHEGA_J = M.encontra + 0.02;
const cenaFora4 = (a: number) => {
  const u = ir(a, S4 + 0.05, CHEGA_J, 0, 1, Easing.out(Easing.quad));
  const x = mix(-130, XF4, u);
  const anda = a < CHEGA_J - 0.04;
  const bob = anda ? Math.abs(Math.sin(a * 9)) * 10 : 0;
  const sq = anda ? 1 : 1 - 0.06 * bump(a, CHEGA_J, 0.02, 0.25);
  const sorri = 0.35 + 0.65 * ir(a, M.casa3 - 0.1, M.casa3 + 0.2, 0, 1, sai);
  return (
    <ExteriorCasa9 a={a} cupula={0} janelas={[1, 0, 0.25]} frio={0} id="v9ex4"
      atras={
        <g>
          {/* a luz da sala é branca-fria (casa limpa, mas sem Deus) */}
          <rect x={500} y={1023} width={95} height={92} fill="#eaf4ff" opacity={0.55} style={{ mixBlendMode: "screen" }} />
          <Glow id="v9jl" cx={JAN[0]} cy={JAN[1] + 20} rx={150} ry={120} cor="#dbeaff" op={0.35} />
          <g transform={`translate(${JAN[0] + 18} ${JAN[1] - 12}) scale(${f1(0.6 + 0.4 * Math.abs(Math.sin(a * 3)))})`}><Cintila r={16} cor="#ffffff" /></g>
        </g>
      }
      naFrente={
        <g>
          <rect x={-400} y={-400} width={1880} height={2720} fill="#3b2463" opacity={0.22} />
          {anda && <FumacaRoxa a={a} x={x - 60} y={SB4.y - 40} k={0.8} s={0.6} n={5} sobe={140} espalha={60} id="v9fm4" />}
          <g transform={`translate(${f1(x)} ${f1(SB4.y - bob)}) scale(1 ${f1(sq)})`}>
            <Sombra a={a} pose={anda ? "pe" : "espia"} s={SB4.s} sorriso={sorri} olhos={0.75 + 0.25 * sorri} aura={0.8} id="v9sb4" />
          </g>
        </g>
      }
    />
  );
};
const camFora4: Plano["cam"] = (a) => {
  const k = ir(a, CHEGA_J - 0.05, CHEGA_J + 0.28, 0, 1, sai);
  return [mix(1.45, 1.62, k) + 0.03 * ir(a, S4, S5, 0, 1, lin), mix(470, 500, k), mix(1040, 1060, k)];
};
const hudFora4 = (a: number) => (
  <g>
    <Rastreador9 a={a} />
    <CarimboRef a={a} de={M.volta} txt="MT 12:44" x={640} y={560} rot={-7} id="v9c4" />
  </g>
);

// ================================================================== v5 — "varrida" (inserto da vassoura)
const cenaVarre = (a: number) => {
  const u = ir(a, S5, S5 + 0.42, 0, 1, io);
  const bx = mix(700, 380, u), by = 1400;
  const ang = mix(-16, 14, u) + 4 * Math.sin(a * 14);
  return (
    <g>
      <SalaLimpa a={a} vassoura={false} id="v9s5" />
      {/* rastro de brilho atrás da vassoura */}
      <g style={{ mixBlendMode: "screen" }}>
        <path d={`M${f1(bx + 50)} ${by - 6} Q${f1((bx + 760) / 2)} ${by + 26} 780 ${by - 4}`} stroke="#ffffff" strokeWidth={30} strokeLinecap="round" fill="none" opacity={0.5 * c01(u * 3)} />
        {[0, 1, 2, 3, 4].map((i) => {
          const x = mix(bx + 70, 780, i / 4), k = c01(u * 3 - i * 0.25);
          return k > 0.01 ? <g key={i} transform={`translate(${f1(x)} ${by - 20 - (i % 2) * 30}) rotate(${f1(a * 90 + i * 30)}) scale(${f1(k * (0.7 + 0.3 * Math.sin(a * 12 + i)))})`}><Cintila r={20} cor="#ffffff" /></g> : null;
        })}
      </g>
      {/* poeirinha sumindo na frente da vassoura */}
      {[0, 1, 2].map((i) => <circle key={i} cx={f1(bx - 70 - i * 26 - u * 40)} cy={f1(by - 14 - i * 12 - u * 30)} r={f1(9 - i * 2)} fill="#c9bfae" opacity={0.6 * (1 - u)} />)}
      <g transform={`translate(${f1(bx)} ${by}) rotate(${f1(ang)})`} filter="url(#t2)"><Vassoura s={1.05} dobra={-0.6 * Math.sign(14 * (u - 0.5)) * Math.sin(Math.PI * u)} /></g>
    </g>
  );
};
const camVarre: Plano["cam"] = (a) => [ir(a, S5, S6, 1.85, 1.95, lin), 540, 1240];
const hudVarre = (a: number) => <Rastreador9 a={a} />;

// ================================================================== v6 — "e arrumada. Mas vazia. E traz outros" (almofada → sala VAZIA)
const AJ = M.arrumada + 0.08; // a almofada se ajeita
const RECUA = M.vazia - 0.04;
const LENC = M.vazia + 0.02;
const ESC6 = M.traz - 0.06;
const cenaSala6 = (a: number) => {
  const aj = ir(a, AJ, AJ + 0.22, 0, 1, (t) => { const k = 2.4, u = t - 1; return 1 + (k + 1) * u * u * u + k * u * u; });
  const vz = ir(a, RECUA, RECUA + 0.35, 0, 1);
  const tim = pk(a, AJ + 0.18, 0.3) * (1 - c01((a - AJ - 0.55) / 0.25));
  const [ax, ay] = SALA4.almofadas[1];
  // eco: ondas que se abrem do meio da sala vazia
  const eco = (i: number) => c01((a - (M.vazia + 0.05 + i * 0.22)) / 0.8);
  return (
    <g>
      <SalaLimpa a={a} ajeita={aj} vazia={vz} lencol={ir(a, LENC, LENC + 0.36, 0, 1, lin)} porta={ir(a, ESC6, S7, 0, 0.75, sai)} olhosPorta={ir(a, ESC6 + 0.25, ESC6 + 0.45, 0, 1)}
        escuro={ir(a, ESC6, ESC6 + 0.3, 0, 0.85)} id="v9s6" />
      {/* tim! da almofada alinhada */}
      {tim > 0.01 && (
        <g transform={`translate(${ax + 52} ${ay - 58}) rotate(${f1(a * 80)}) scale(${f1(tim)})`}>
          <Glow id="v9t6" rx={70} cor="#ffffff" op={0.8} />
          <Cintila r={34} cor="#ffffff" />
        </g>
      )}
      {tim > 0.01 && [-1, 1].map((l) => <path key={l} d={`M${ax + l * 70} ${ay - 10} l${l * 26} -4 M${ax + l * 68} ${ay + 16} l${l * 24} 6`} stroke={COR.tinta} strokeWidth={5} strokeLinecap="round" opacity={tim} />)}
      {/* eco da sala vazia */}
      {[0, 1, 2].map((i) => {
        const e = eco(i);
        return e > 0 && e < 1 ? <ellipse key={i} cx={560} cy={760} rx={f1(120 + 520 * e)} ry={f1(90 + 380 * e)} fill="none" stroke="#f4f6fa" strokeWidth={f1(10 * (1 - e) + 2)} opacity={0.55 * (1 - e)} /> : null;
      })}
    </g>
  );
};
const camSala6: Plano["cam"] = (a) => {
  const k = ir(a, RECUA, RECUA + 0.32, 0, 1, sai);
  const [ax, ay] = SALA4.almofadas[1];
  const z0 = 2.15 + 0.06 * ir(a, S6, RECUA, 0, 1, lin);
  const kp = ir(a, ESC6, S7, 0, 1, sai);
  return [mix(z0, 1.0, k) + 0.1 * kp, mix(ax, 540, k) - 90 * kp, mix(ay + 10, 960, k) + 20 * kp];
};
const hudSala6 = (a: number) => {
  const ecoL = (i: number) => c01((a - (M.vazia + 0.05 + i * 0.2)) / 0.7);
  return (
    <g>
      <Rastreador9 a={a} visivel={1 - ir(a, RECUA - 0.08, RECUA, 0, 1, lin)} />
      {/* VAZIA com eco (cópias que se abrem e somem) */}
      {[1, 0].map((i) => {
        const e = ecoL(i);
        return e > 0 && e < 1 ? (
          <g key={i} opacity={0.4 * (1 - e)} transform={`translate(540 450) scale(${f1(1 + 0.45 * e)}) translate(-540 -450)`}>
            <Letreiro9 a={a} de={RECUA} linhas={["VAZIA"]} destaque="VAZIA" cor="#4f6288" y={450} tam={150} id={`v9Le${i}`} />
          </g>
        ) : null;
      })}
      <Letreiro9 a={a} de={RECUA} linhas={["VAZIA"]} destaque="VAZIA" cor="#4f6288" y={450} tam={150} id="v9L6" />
    </g>
  );
};

// ================================================================== v7 — "sete. Mateus doze." (os sete entram)
const SETE = M.sete;
const ACENDE = (a: number) => ir(a, SETE + 0.04, SETE + 1.15, 0, 7, lin);
const POSE_RI = SETE + 0.3;
const VAO = { x0: PORTA.x0, x1: PORTA.x1, y0: PORTA.y0, y1: PORTA.y1 };
const SB7 = { x: 470, y: 1345, s: 0.82 };
const cenaPorta7 = (a: number) => {
  const ab = ir(a, S7, S7 + 0.2, 0.6, 1, sai);
  const apaga = ir(a, M.doze - 0.1, FIM, 0, 1, lin);
  const pisca = M.mateus < a && a < M.doze ? (Math.sin(a * 47) > 0.55 ? 0.35 : 0) : 0;
  const ld = Math.max(0, 0.45 * (1 - apaga) - pisca);
  const pose = a < POSE_RI ? "golpe" : "ri";
  const [gx, gy] = SOMBRA_REF.garra.golpe;
  const estalo = c01((a - SETE) / 0.32);
  const aproxima = ir(a, SETE + 1.1, FIM, 0, 1, Easing.in(Easing.quad));
  return (
    <g>
      <PortaClose a={a} abre={ab} luzFora="noite" luzDentro={ld} fumacaFresta={ir(a, SETE + 0.35, SETE + 1.3, 0, 1)} id="v9pc7" />
      {/* frio sobre a sala inteira (a casa sem Deus) */}
      <rect x={-300} y={-300} width={1680} height={2520} fill="#262c58" opacity={0.62 + 0.3 * apaga} style={{ mixBlendMode: "multiply" }} />
      <rect x={-300} y={-300} width={1680} height={2520} fill="#07050d" opacity={0.7 * apaga} />
      {/* o vão: escuro total com os sete chegando */}
      <clipPath id="v9vc7"><rect x={VAO.x0} y={VAO.y0} width={VAO.x1 - VAO.x0} height={VAO.y1 - VAO.y0 + 4} /></clipPath>
      <g clipPath="url(#v9vc7)">
        <rect x={VAO.x0} y={VAO.y0} width={VAO.x1 - VAO.x0} height={VAO.y1 - VAO.y0 + 4} fill="#0b0814" opacity={0.88} />
        <Glow id="v9ag7" cx={540} cy={760} rx={420} ry={520} cor="#3e2a66" op={0.6} />
        <g transform={`translate(540 ${f1(590 + 60 * aproxima)}) scale(${f1(1 + 0.22 * aproxima)})`}>
          <OlhosNoEscuro a={a} pares={7} acesos={ACENDE(a)} espalha={0.7} id="v9on7" />
        </g>
        <g transform={`translate(${SB7.x} ${f1(SB7.y + 10 * aproxima)}) scale(${f1(1 + 0.12 * aproxima)})`}>
          <Sombra a={a} pose={pose} s={SB7.s} garra={pose === "golpe" ? 0.15 : 0} olhos={1} sorriso={1} aura={1} id="v9sb7" />
        </g>
      </g>
      {/* o estalo dos dedos (por cima do batente, pode vazar) */}
      <g transform={`translate(${f1(SB7.x + gx * SB7.s)} ${f1(SB7.y + gy * SB7.s)})`}><Estalo k={estalo} r={80} /></g>
      {/* brasa refletindo no chão */}
      <Glow id="v9br7" cx={540} cy={1380} rx={360} ry={90} cor={BRASA} op={0.22 * c01(ACENDE(a) / 7)} />
    </g>
  );
};
const camPorta7: Plano["cam"] = (a) => camT(ir(a, S7, FIM, 1.0, 1.08, lin), 540, ir(a, S7, FIM, 860, 820, lin), a, [SETE], 20);
const hudPorta7 = (a: number) => (
  <g>
    <Rastreador9 a={a} />
    <CarimboRef a={a} de={M.mateus} txt="MT 12:45" x={600} y={235 + 95} rot={-6} id="v9c7" />
  </g>
);

// ================================================================== planos
export const PLANOS_ITEM4: Plano[] = [
  { de: S1, xfade: 0.23, flash: false, cam: camPorta, cena: cenaPorta, hud: hudPorta },
  { de: S2, xfade: 0.23, flash: false, cam: camSala2, cena: cenaSala2, hud: hudSala2 },
  { de: S3, flash: true, cam: camSala3, cena: cenaSala3, hud: hudSala3 },
  { de: S4, xfade: 0.23, flash: false, cam: camFora4, cena: cenaFora4, hud: hudFora4 },
  { de: S5, xfade: 0.12, flash: false, cam: camVarre, cena: cenaVarre, hud: hudVarre },
  { de: S6, xfade: 0.12, flash: false, cam: camSala6, cena: cenaSala6, hud: hudSala6 },
  { de: S7, flash: true, cam: camPorta7, cena: cenaPorta7, hud: hudPorta7 },
];
