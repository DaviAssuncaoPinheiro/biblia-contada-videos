// Curto 09 — MÓDULO ITENS 1–2: A1 "Um: dormir brigado." · A2 "Não deixe o sol se pôr enquanto você ainda tá com raiva." ·
// B1 "Dois: guardar mágoa." · B2 "Paulo perdoou pra Satanás não levar vantagem. Segunda Coríntios dois."
// Faixa: T.A1 − 0,15 até T.D1 − 0,15. ids SVG com prefixo "i9". Tudo ancorado na fala (w/T). Peças próprias em elenco_itens12.tsx.
//   i1  "Um:"            close da PORTA DO QUARTO: carimbo "1" bate na porta e voa pro slot 1 (a portinha 1 abre no Rastreador9); a porta
//                        range e abre sozinha e a câmera ENTRA pelo vão — o vão já mostra o quarto (mesma imagem do i2, em miniatura).
//   i2  "dormir brigado." quarto do casal: Carneiro e Ovelhinha DE COSTAS um pro outro, bravos, cada um puxa a sua metade do cobertor
//                        (abre um buraco frio no meio); nuvenzinha de raiva rabiscada em cima, 💢 e bufo no "brigado". Letreiro DORMIR BRIGADO.
//   i3  "Não deixe o sol se pôr" janela do quarto: o sol (preocupado) desce e se põe em "pôr", céu laranja → roxo; os dois ainda emburrados
//                        embaixo. Carimbo EF 4:26.
//   i4  "ainda tá com raiva." porta do quarto por dentro, chão; em "raiva" (HIT: clarão + tremor + hit-stop) a luz esfria, a SOMBRA entra
//                        rastejando por baixo da porta e some atrás do pé da cama — os olhos de brasa acendem lá atrás.
//   i5  "Dois: guardar mágoa." carimbo "2" → slot 2; a Ovelhinha joga a caixa MÁGOA no baú, a tampa bate, o cadeado estala; o baú treme e
//                        vaza fumaça roxa. Letreiro GUARDAR MÁGOA.
//   i6  "Paulo perdoou…"  Paulo escreve à luz da lamparina e carimba PERDOEI (a carta brilha); a câmera abre: a SOMBRA estende a garra pra
//                        pilha de moedas VANTAGEM e leva um TAPA da mão de luz em "vantagem" (HIT); carimbo 2 CO 2:11 em "Segunda".
import { React, Easing, T, w, ir, pk, tremor } from "./comum";
import type { Plano, Pt, Cam } from "./comum";
import { congela } from "../../estilo/dinamica";
import { Pessoa2 } from "../../estilo/v2/pessoa2";
import {
  PortaClose, pontoPorta, PORTA, Letreiro9, CarimboRef, Sombra, FumacaRoxa, RASTREADOR,
  QuartoFrente, CamaCasal, CabecaDeitada, Ovelhinha, Glow, Abajur, CriadoMudo, Janela, Cintila, SOMBRA_REF,
} from "./elenco";
import type { ExprCasal } from "./elenco";
import { Rastreador9 } from "./rastreador";
import {
  CarimboVoa, NuvemRaiva, MarcaRaiva, Bufo, ParedeQuarto, JanelaPorDoSol, JP, PeCama, Bau, CaixaMagoa,
  PAULO9, CabeloPaulo, ParedePedra, MesaPaulo, LamparinaAcesa, CartaPaulo, CARTA, MoedasVantagem, MaoLuz, corMix, RastroRoxo,
} from "./elenco_itens12";

// ------------------------------------------------------------------ utilidades
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const f1 = (n: number) => n.toFixed(1);
const fr = (v: number) => v - Math.floor(v);
const io = Easing.inOut(Easing.cubic);
const sai = Easing.out(Easing.cubic);
const entra = Easing.in(Easing.quad);
const lin = (x: number) => x;
const eo = (t: number) => 1 - Math.pow(1 - c01(t), 3);
/** pulso 0→1→0 em volta de t */
const bump = (a: number, t: number, up = 0.08, dn = 0.3) => (a < t - up || a > t + dn ? 0 : a < t ? sai((a - (t - up)) / up) : 1 - io((a - t) / dn));
/** piscada: fecha ~0,1 s a cada ~2,4 s (fase k) */
const pisca = (a: number, k: number) => fr(a * 0.42 + k * 0.37) < 0.045;
/** câmera com tremor */
const camT = (z: number, x: number, y: number, a: number, hits: number[], amp = 16): Cam => {
  const [dx, dy] = tremor(a, hits, amp, 0.4);
  return [z, x - dx / z, y - dy / z];
};
const at = (x: number, y: number, s: number, el: React.ReactNode, rot = 0) => <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${s})`}>{el}</g>;

// ------------------------------------------------------------------ marcas na fala
const M = {
  um: w("A1", "Um:"), dormir: w("A1", "dormir"), brigado: w("A1", "brigado."),
  sol: w("A2", "sol"), por: w("A2", "pôr"), ainda: w("A2", "ainda"), raiva: w("A2", "raiva."),
  dois: w("B1", "Dois:"), guardar: w("B1", "guardar"), magoa: w("B1", "mágoa."),
  perdoou: w("B2", "perdoou"), satanas: w("B2", "Satanás"), vantagem: w("B2", "vantagem."), segunda: w("B2", "Segunda"),
};
// inícios dos planos
const S1 = T.A1 - 0.15, S2 = M.dormir - 0.05, S3 = T.A2, S4 = M.ainda - 0.05, S5 = T.B1 - 0.15, S6 = T.B2 - 0.15;
const FIM = T.D1 - 0.15;
/** os dois golpes do módulo (decupagem): "raiva" e "vantagem" */
const HIT1 = M.raiva, HIT2 = M.vantagem;
/** clarão branco-quente do golpe (hud) */
const Clarao: React.FC<{ a: number; t: number; op?: number }> = ({ a, t, op = 0.45 }) => {
  const k = op * bump(a, t, 0.02, 0.28);
  return k > 0.01 ? <rect x={0} y={0} width={1080} height={1920} fill="#fff4d6" opacity={k} /> : null;
};

// ================================================================== i2 — o quarto do casal (também vai em miniatura no vão da porta do i1)
const XE = 385, XA = 695, YC = 1112;
/** os dois puxam cada um a sua metade do cobertor (em "dormir" e em "brigado"): abre um vão frio no meio */
const puxaQ = (a: number) => -(18 * eo((a - (M.dormir + 0.1)) / 0.16) + 22 * eo((a - (M.brigado + 0.04)) / 0.16)) - 2 * Math.sin(a * 2.2) * c01((a - M.dormir) / 0.3);
const CabecasBravas: React.FC<{ a: number; id: string; xs: [number, number]; y: number; s?: number; olhaEla?: number }> = ({ a, id, xs, y, s = 1, olhaEla = 0 }) => {
  const jerk = bump(a, M.brigado + 0.02, 0.06, 0.4);
  const resp = Math.sin(a * 2.6) * 2;
  const cab = (quem: "ele" | "ela", x: number, lado: number, k: number) => {
    const olha = quem === "ela" ? olhaEla : 0;
    const expr: ExprCasal = "firme";
    return (
      <g transform={`translate(${f1(x)} ${f1(y + resp * (k ? 1 : -1))}) scale(${s})`}>
        <CabecaDeitada quem={quem} id={`${id}${quem}`} vista="lado" virado="frente" lado={lado} expr={expr} incl={lado * (16 + 9 * jerk) - lado * 10 * olha}
          vira={lado * (0.95 - 1.1 * olha)} olhar={[lado * (5 - 7 * olha), 1]} piscar={pisca(a, k * 3 + 1)} camada="cabeca" />
      </g>
    );
  };
  return <g filter="url(#t2)">{cab("ele", xs[0], -1, 0)}{cab("ela", xs[1], 1, 1)}</g>;
};
/** marcas de raiva + bufo + puxões (por cima da cama) */
const RaivaCasal: React.FC<{ a: number; xs: [number, number]; y: number; s?: number; nuvem: Pt; ns?: number; id: string }> = ({ a, xs, y, s = 1, nuvem, ns = 0.85, id }) => {
  const kM = pk(a, M.brigado, 0.3);
  const pulsa = 1 + 0.08 * Math.sin(a * 9);
  return (
    <g>
      {at(nuvem[0], nuvem[1], 1, <NuvemRaiva a={a} k={pk(a, S2 + 0.12, 0.4)} s={ns} id={`${id}nr`} />)}
      {kM > 0.001 && (
        <g filter="url(#t2)">
          {at(xs[0] - 92 * s, y - 150 * s, kM * pulsa * s, <MarcaRaiva />, -12)}
          {at(xs[1] + 92 * s, y - 150 * s, kM * pulsa * s, <MarcaRaiva />, 12)}
        </g>
      )}
      {at(xs[0] - 96 * s, y - 52 * s, 1, <Bufo a={a} t={M.brigado + 0.06} dir={196} s={s} />)}
      {at(xs[1] + 96 * s, y - 52 * s, 1, <Bufo a={a} t={M.brigado + 0.1} dir={-16} s={s} />)}
    </g>
  );
};
/** riscos de puxão nas bordas da cama */
const Puxoes: React.FC<{ a: number }> = ({ a }) => {
  const k = Math.max(bump(a, M.dormir + 0.18, 0.06, 0.3), bump(a, M.brigado + 0.12, 0.06, 0.3));
  if (k < 0.02) return null;
  return (
    <g stroke="#3b2416" strokeWidth={6} strokeLinecap="round" fill="none" opacity={k}>
      <path d="M120 1300 q-30 30 -60 40 M118 1380 q-34 24 -70 26 M124 1460 q-30 18 -56 16" />
      <path d="M960 1300 q30 30 60 40 M962 1380 q34 24 70 26 M956 1460 q30 18 56 16" />
    </g>
  );
};
const cenaQuarto = (a: number) => (
  <QuartoFrente a={a} id="i9q2" luz="abajur" abajurAceso={1} janela={0.32} cobertor="dois" puxa={puxaQ(a)} travesseiros={["esq", "dir"]}
    naCama={<CabecasBravas a={a} id="i9h2" xs={[XE, XA]} y={YC} />}
    naFrente={<g><Puxoes a={a} /><RaivaCasal a={a} xs={[XE, XA]} y={YC} nuvem={[540, 850]} id="i9r2" /></g>}
  />
);
const camQuarto: Plano["cam"] = (a) => [ir(a, S2, S3, 1, 1.05, lin), 540, ir(a, S2, S3, 960, 1010, lin)];
const hudQuarto = (a: number) => (
  <g>
    <Rastreador9 a={a} />
    <Letreiro9 a={a} de={S2 + 0.02} linhas={["DORMIR", "BRIGADO"]} destaque="BRIGADO" y={500} tam={100} id="i9L2" />
  </g>
);

// ================================================================== i1 — "Um:" porta do quarto, carimbo 1, a câmera entra pelo vão
const ABRE0 = M.um + 0.06, ABRE1 = ABRE0 + 0.36;
const ZOOM0 = S2 - 0.3;
/** o vão (560×1000) tem a proporção da tela: o quarto do i2 cabe nele inteiro em escala 560/1080 */
const MINI = (PORTA.x1 - PORTA.x0) / 1080;
const ZP = 1 / MINI;
const CY_VAO = PORTA.y0 + 960 * MINI;
const cenaPorta = (a: number) => {
  const ab = ir(a, ABRE0, ABRE1, 0, 1, sai);
  const mac = ir(a, M.um - 0.06, ABRE0 + 0.04, 0, 1, sai) * (1 - ir(a, ABRE1 - 0.05, ABRE1 + 0.2, 0, 1));
  const t0 = pontoPorta(ab, 1, 0), t1 = pontoPorta(ab, 1, 1);
  const sK = (t1[1] - t0[1]) / (PORTA.y1 - PORTA.y0);
  const esp = 26 * Math.sin((95 * ab * Math.PI) / 180) * sK + 2;
  const xAt = (y: number) => t0[0] + ((t1[0] - t0[0]) * (y - t0[1])) / (t1[1] - t0[1] || 1);
  const yb = PORTA.y1 - 4;
  const xa = Math.max(PORTA.x0, xAt(PORTA.y0) + esp), xb = Math.max(PORTA.x0, xAt(yb) + esp);
  const range = ab > 0.02 && ab < 0.9 ? 1 : 0;
  return (
    <g>
      <PortaClose a={a} abre={ab} macaneta={mac} luzDentro={0.9} id="i9pc1" />
      {ab > 0.005 && (
        <g>
          <defs><clipPath id="i9vao"><path d={`M${f1(xa)} ${PORTA.y0} L${PORTA.x1} ${PORTA.y0} L${PORTA.x1} ${yb} L${f1(xb)} ${yb} Z`} /></clipPath></defs>
          <g clipPath="url(#i9vao)">
            <g transform={`translate(${PORTA.x0} ${PORTA.y0}) scale(${MINI.toFixed(5)})`}>{cenaQuarto(a)}</g>
            {/* a fresta acabou de abrir: o quarto ainda está meio no escuro */}
            <rect x={PORTA.x0} y={PORTA.y0} width={PORTA.x1 - PORTA.x0} height={PORTA.y1 - PORTA.y0} fill="#1c1a2a" opacity={0.45 * (1 - ab)} />
          </g>
        </g>
      )}
      {/* rangido: risquinhos nas dobradiças */}
      {range > 0 && (
        <g stroke="#3b2416" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.8 * Math.abs(Math.sin(a * 30))}>
          {[0.1, 0.5, 0.9].map((v) => { const p = pontoPorta(ab, 0, v); return <path key={v} d={`M${f1(p[0] - 30)} ${f1(p[1] - 26)} q-14 26 0 52 M${f1(p[0] - 50)} ${f1(p[1] - 40)} q-20 40 0 80`} />; })}
        </g>
      )}
    </g>
  );
};
const camPorta: Plano["cam"] = (a) => {
  const u = ir(a, ZOOM0, S2, 0, 1, io);
  const z0 = ir(a, S1, ZOOM0, 1.0, 1.025, lin);
  return [Math.exp(mix(Math.log(z0), Math.log(ZP), u)), 540, mix(960, CY_VAO, u)];
};
const hudPorta = (a: number) => (
  <g>
    <Rastreador9 a={a} />
    <CarimboVoa a={a} t={M.um} n="1" x={560} y={640} para={RASTREADOR.slots[0]} r={128} />
  </g>
);

// ================================================================== i3 — "Não deixe o sol se pôr" (a janela do quarto)
const kCeu = (a: number) => (a < M.por ? ir(a, S3, M.por, 0.04, 0.5, lin) : ir(a, M.por, M.por + 0.75, 0.5, 1, lin));
const solY = (a: number) => (a < M.por ? ir(a, S3, M.por, 560, 702, lin) : ir(a, M.por, M.por + 0.6, 702, 900, entra));
const XE3 = 262, XA3 = 690, YC3 = 1292, S_CAB3 = 1.2;
const cenaJanela = (a: number) => {
  const k = kCeu(a);
  // a Ovelhinha espia por cima do ombro logo depois do "pôr" e vira de novo, emburrada
  const olha = bump(a, M.por + 0.32, 0.16, 0.35);
  return (
    <g>
      <ParedeQuarto id="i9pq3" />
      <JanelaPorDoSol a={a} k={k} solY={solY(a)} id="i9jp" parte="moldura" />
      {/* chão (a cama encolhida deixa ver o assoalho embaixo) */}
      <rect x={-300} y={1560} width={1700} height={700} fill="#a7714a" />
      <g transform="translate(470 822) scale(0.9) translate(-470 -842)">
        <g transform="translate(470 1200) scale(1.2)" filter="url(#t2)"><CamaCasal parte="fundo" travesseiros={["esq", "dir"]} id="i9cc3" /></g>
        <CabecasBravas a={a} id="i9h3" xs={[XE3, XA3]} y={YC3} s={S_CAB3} olhaEla={olha} />
        <g transform="translate(470 1200) scale(1.2)" filter="url(#t2)"><CamaCasal parte="frente" cobertor="dois" puxa={-42} id="i9cc3" /></g>
      </g>
      {/* luz da cena: tarde dourada → noite azul (multiplica tudo, menos o céu) */}
      <rect x={-300} y={-300} width={1680} height={2520} fill={corMix("#ffd2a2", "#6c74b6", k)} opacity={0.5} style={{ mixBlendMode: "multiply" }} />
      <JanelaPorDoSol a={a} k={k} solY={solY(a)} id="i9jp" parte="ceu" />
      <JanelaPorDoSol a={a} k={k} solY={solY(a)} id="i9jp" parte="cortina" />
      {/* feixe de sol entrando e caindo na cama */}
      <g style={{ mixBlendMode: "screen" }}>
        <path d={`M${JP.x} ${JP.y + 40} L${JP.x + JP.w} ${JP.y} L1180 1640 L360 1760 Z`} fill="#ffb35c" opacity={0.2 * (1 - c01(k * 1.4))} />
        <Glow id="i9jl" cx={470} cy={760} rx={620} ry={560} cor={corMix("#ffb46a", "#8b7ad8", k)} op={0.4 - 0.15 * k} />
      </g>
      {at(470, 822 + (1020 - 842) * 0.9, 0.9, <NuvemRaiva a={a} k={1} s={0.62} id="i9nr3" />)}
    </g>
  );
};
const camJanela: Plano["cam"] = (a) => [ir(a, S3, S4, 1.02, 1.06, lin), 530, ir(a, S3, S4, 975, 1000, lin)];
const hudJanela = (a: number) => (
  <g>
    <Rastreador9 a={a} />
    <CarimboRef a={a} de={S3 + 0.25} txt="EF 4:26" x={640} y={455} rot={-7} id="i9C3" />
  </g>
);

// ================================================================== i4 — "ainda tá com raiva." (HIT: a Sombra entra por baixo da porta)
const RAST0 = HIT1 + 0.02, RAST1 = HIT1 + 0.5;
const SOBE0 = HIT1 + 0.5, SOBE1 = SOBE0 + 0.26;
const cenaPortaQuarto = (a: number) => {
  const aa = congela(a, [HIT1], 3);
  const frio = ir(aa, HIT1, HIT1 + 0.22, 0, 1, sai);
  const pisc = frio > 0 && frio < 1 ? 0.5 + 0.5 * Math.sign(Math.sin(a * 70)) : 1;
  const luz = mix(0.85, 0, frio) * pisc;
  const kR = ir(aa, RAST0, RAST1, 0, 1, lin);
  const sobe = ir(aa, SOBE0, SOBE1, 0, 1, sai);
  const opR = 1 - 0.7 * ir(aa, SOBE0 + 0.1, SOBE1 + 0.25, 0, 1, lin);
  const opN = mix(0.42, 0.62, frio);
  const cN = [corMix("#8f96cc", "#4f5aa6", frio)].map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255))[0];
  const fN = cN.map((c) => (1 - opN * (1 - c) * 1.1).toFixed(3));
  return (
    <g>
      <defs>
        <filter id="i9noite4" x="-10%" y="-10%" width="120%" height="120%">
          <feColorMatrix type="matrix" values={`${fN[0]} 0 0 0 0  0 ${fN[1]} 0 0 0  0 0 ${fN[2]} 0 0  0 0 0 1 0`} />
        </filter>
      </defs>
      <PortaClose a={aa} abre={0} luzDentro={luz} id="i9pc4" />
      {/* risco de luz por baixo da porta: quente → roxo */}
      <rect x={264} y={1290} width={552} height={10} fill={corMix("#ffd98a", "#9a6ad8", frio)} />
      <Glow id="i9pl" cx={540} cy={1300} rx={330} ry={46} cor={corMix("#ffd98a", "#9a6ad8", frio)} op={0.7} />
      {/* noite: tudo mais azul; no HIT esfria de vez */}
      <rect x={-300} y={-300} width={1680} height={2520} fill={corMix("#8f96cc", "#4f5aa6", frio)} opacity={mix(0.42, 0.62, frio)} style={{ mixBlendMode: "multiply" }} />
      {frio > 0.01 && <FumacaRoxa a={aa} x={420} y={1296} k={frio} s={0.9} n={6} sobe={150} espalha={260} id="i9f4" />}
      {/* a fumaça roxa GROSSA sai do vão da porta e rasteja até a cama */}
      {frio > 0.01 && (
        <g style={{ mixBlendMode: "screen" }}>
          <Glow id="i9pv4" cx={540} cy={1296} rx={380} ry={70} cor="#a35cff" op={0.8 * frio} />
        </g>
      )}
      {kR > 0.001 && <RastroRoxo a={aa} k={kR} x0={330} y0={1312} x1={760} y1={1372} op={opR} id="i9rr4" />}
      {/* ela levanta atrás do pé da cama: só a cabeça e os olhos aparecem */}
      {sobe > 0.001 && (
        <g transform={`translate(880 ${f1(mix(1500, 1300, sobe))})`}>
          <Sombra a={aa} pose="espia" s={0.62} vira={-1} olhos={ir(aa, SOBE1 - 0.1, SOBE1 + 0.12, 0, 1)} sorriso={sobe} id="i9sb4" />
        </g>
      )}
      <g filter="url(#i9noite4)"><PeCama a={aa} /></g>
      {/* luar frio pela janela (de lado) */}
      <g style={{ mixBlendMode: "screen" }}>
        <Glow id="i9lu4" cx={980} cy={700} rx={420} ry={700} cor="#7d8fe0" op={0.18 + 0.12 * frio} />
      </g>
    </g>
  );
};
const camPortaQuarto: Plano["cam"] = (a) => {
  const u = ir(a, HIT1 + 0.2, FIM_A2, 0, 1, lin);
  return camT(mix(1.1, 1.16, u) + 0.03 * bump(a, HIT1, 0.03, 0.3), mix(560, 610, u), 1060, a, [HIT1], 20);
};
const FIM_A2 = S5;
const hudPortaQuarto = (a: number) => (
  <g>
    <Rastreador9 a={a} />
    <Clarao a={a} t={HIT1} op={0.5} />
  </g>
);

// ================================================================== i5 — "Dois: guardar mágoa." (a Ovelhinha tranca a mágoa no baú)
const OV = { x: 320, y: 1300, s: 1.85 };
const BAU = { x: 680, y: 1300 };
const SOBE_CX = M.guardar - 0.28, JOGA = M.guardar + 0.02, CAI = JOGA + 0.28;
const FECHA0 = CAI - 0.02, FECHA1 = FECHA0 + 0.14, CADEADO = M.magoa + 0.02, TREME = CADEADO + 0.22;
/** posição (tela) e giro da caixa */
const caixaPos = (a: number): { x: number; y: number; r: number; s: number } => {
  const segura: Pt = [OV.x, OV.y - 104 * OV.s];
  const alto: Pt = [OV.x + 95 * OV.s, OV.y - 124 * OV.s];
  if (a < JOGA) {
    const u = ir(a, SOBE_CX, JOGA, 0, 1, io);
    return { x: mix(segura[0], alto[0], u), y: mix(segura[1], alto[1], u) + 3 * Math.sin(a * 5), r: mix(0, -8, u), s: 0.95 };
  }
  const u = c01((a - JOGA) / (CAI - JOGA));
  const fim: Pt = [BAU.x - 6, BAU.y - 150];
  return { x: mix(alto[0], fim[0], u), y: mix(alto[1], fim[1], u * u) - Math.sin(u * Math.PI) * 170, r: mix(-8, 24, u), s: mix(0.95, 0.82, u) };
};
const cenaBau = (a: number) => {
  const segurando = a < JOGA;
  const ergue = ir(a, SOBE_CX, JOGA, 0, 1, io);
  const solta = ir(a, JOGA, JOGA + 0.3, 0, 1, sai);
  const vira = ir(a, CADEADO, CADEADO + 0.25, 0, 1, sai);
  const maoE: Pt = segurando ? [mix(-48, 50, ergue), mix(-104, -124, ergue)] : [mix(50, -70, solta), mix(-124, -64, solta)];
  const maoD: Pt = segurando ? [mix(48, 140, ergue), mix(-104, -124, ergue)] : [mix(140, 70, solta), mix(-124, -64, solta)];
  const cx = caixaPos(a);
  const tampa = ir(a, FECHA0, FECHA1, 0, 1, entra);
  const treme = ir(a, TREME, TREME + 0.2, 0, 1, lin) + 0.6 * bump(a, FECHA1, 0.02, 0.25);
  const vaza = ir(a, TREME, TREME + 0.35, 0, 1, lin);
  const tremeCaixa = 0.35 + 0.65 * ir(a, M.dois, SOBE_CX, 0, 1, lin);
  const caixa = (
    <g transform={`translate(${f1(cx.x)} ${f1(cx.y)})`}>
      <CaixaMagoa a={a} treme={tremeCaixa} s={cx.s} rot={cx.r} id="i9cx5" />
    </g>
  );
  return (
    <g>
      <ParedeQuarto id="i9pq5" />
      {/* janela com lua (fundo, à direita) */}
      <g filter="url(#t2)"><Janela x={700} y={600} w={210} h={230} ceu="lua" a={a} id="i9j5" corCortina="#c98a7c" /></g>
      {/* rodapé + assoalho */}
      <g filter="url(#t2)">
        <rect x={-300} y={1300} width={1680} height={760} fill="#c89a6a" stroke="#3b2416" strokeWidth={4} />
        <path d={Array.from({ length: 24 }, (_, i) => { const kx = i - 12; return `M${f1(540 + kx * 70)} 1300 L${f1(540 + kx * 70 * 2.6)} 2060`; }).join(" ")} stroke="#3b2416" strokeWidth={2.4} opacity={0.3} />
        <rect x={-300} y={1262} width={1680} height={40} fill="#efe4cc" stroke="#3b2416" strokeWidth={4} />
        <ellipse cx={520} cy={1560} rx={430} ry={110} fill="#7d9c9a" stroke="#3b2416" strokeWidth={4} />
        <ellipse cx={520} cy={1560} rx={370} ry={84} fill="none" stroke="#f2e3c2" strokeWidth={6} strokeDasharray="16 12" />
      </g>
      {/* criado-mudo com abajur (a luz quente dela) */}
      <g transform="translate(70 1300)" filter="url(#t2)"><CriadoMudo /></g>
      <g transform="translate(70 1050)" filter="url(#t2)"><Abajur parte="objeto" corBase="#c98a7c" /></g>
      {/* a Ovelhinha */}
      <g transform={`translate(${OV.x} ${OV.y}) scale(${OV.s})`} filter="url(#t2)">
        <Ovelhinha id="i9ov5" expr="firme" maoE={maoE} maoD={maoD} vira={segurando ? 0.15 : mix(0.5, -0.55, vira)} incl={-9 * vira} olhar={segurando ? [2, 3] : [mix(3, -3, vira), 0]}
          orelha={0.25} piscar={pisca(a, 5)} />
      </g>
      {/* o baú (a caixa cai lá dentro) */}
      <g transform={`translate(${BAU.x} ${BAU.y})`}>
        <Bau a={a} tampa={tampa} cadeado={pk(a, CADEADO, 0.3)} treme={c01(treme)} vaza={vaza} id="i9bau5"
          dentro={!segurando && a < FECHA1 + 0.05 ? <g transform={`translate(${-BAU.x} ${-BAU.y})`}>{caixa}</g> : null} />
      </g>
      {segurando && caixa}
      {/* noite: tudo mais azul */}
      <rect x={-300} y={-300} width={1680} height={2520} fill="#8f95c8" opacity={0.42} style={{ mixBlendMode: "multiply" }} />
      {/* luzes por cima: abajur quente × roxo do baú */}
      <g transform="translate(70 1050)" filter="url(#t2)"><Abajur parte="luz" aceso={1} corBase="#c98a7c" id="i9ab5" cone={false} /></g>
      <Glow id="i9bg5" cx={BAU.x} cy={BAU.y - 200} rx={360} ry={260} cor="#9a6ad8" op={0.45 * vaza} />
      {/* poeirinha da tampa batendo */}
      {a > FECHA1 && a < FECHA1 + 0.5 && [0, 1, 2, 3, 4].map((i) => {
        const u = (a - FECHA1) / 0.5, g = Math.PI * (1.05 + i * 0.22);
        return <circle key={i} cx={f1(BAU.x + Math.cos(g) * (170 + 80 * u))} cy={f1(BAU.y - 205 + Math.sin(g) * 30 * u - 30 * u)} r={f1(10 + 10 * u)} fill="#efe4cc" stroke="#3b2416" strokeWidth={2.4} opacity={1 - u} />;
      })}
    </g>
  );
};
const camBau: Plano["cam"] = (a) => [ir(a, S5, S6, 1.0, 1.04, lin) + 0.015 * bump(a, FECHA1, 0.03, 0.25), 540, ir(a, S5, S6, 1000, 1030, lin)];
const hudBau = (a: number) => (
  <g>
    <Rastreador9 a={a} />
    <CarimboVoa a={a} t={M.dois} n="2" x={600} y={700} para={RASTREADOR.slots[1]} r={118} />
    <Letreiro9 a={a} de={M.guardar - 0.03} linhas={["GUARDAR", "MÁGOA"]} destaque="MÁGOA" y={500} tam={100} id="i9L5" />
  </g>
);

// ================================================================== i6 — Paulo perdoa; a Sombra perde a vantagem (B2)
// Coordenadas do primeiro plano em "espaço mesa" (o grupo inteiro é deslocado DX): Paulo, carta, moedas, Sombra e lamparina.
// Enquadramento final: z 1,15 centrado (540, 1077) → Paulo inteiro com centro em x≈330 / y≈900; Sombra entre x≈565–820.
const DX = 127;
const PA = { x: 230, y: 1500, s: 1.85 };
const CX = -60; // a carta vai 60 px pra esquerda (fica bem na frente do Paulo)
const cartaPt = (p: Pt): Pt => [p[0] + CX, p[1]];
const MV: Pt = [456, 1236]; // pilha de moedas VANTAGEM
const SB = { x: 548, y: 1184, s: 0.6, lean: -14 };
const ERGUE = M.perdoou - 0.24, BATE = M.perdoou;
const SURGE = M.satanas - 0.02;
/** mão local (coords da Pessoa2) a partir de um ponto do espaço mesa */
const loc = (p: Pt): Pt => [(p[0] - PA.x) / PA.s, (p[1] - PA.y) / PA.s];
const escreve = (a: number, y: number, x0: number, x1: number): Pt => {
  const c = cartaPt([mix(x0, x1, fr(a * 0.55)), y]);
  return [c[0] + Math.sin(a * 31) * 5, c[1] + Math.sin(a * 23) * 3];
};
const maoEscreve = (a: number): Pt => {
  const esc = escreve(a, 1192, 235, 395);
  const carimbo = cartaPt(CARTA.carimbo);
  const alto: Pt = [carimbo[0] + 30, 1020];
  const bate: Pt = [carimbo[0] + 4, carimbo[1] - 22];
  const solto: Pt = [carimbo[0] + 70, 1150];
  if (a < ERGUE) return loc(esc);
  if (a < BATE - 0.05) return loc([mix(esc[0], alto[0], io(c01((a - ERGUE) / 0.19))), mix(esc[1], alto[1], io(c01((a - ERGUE) / 0.19)))]);
  if (a < BATE) return loc([mix(alto[0], bate[0], entra(c01((a - BATE + 0.05) / 0.05))), mix(alto[1], bate[1], entra(c01((a - BATE + 0.05) / 0.05)))]);
  if (a < BATE + 0.14) return loc(bate);
  const s0: Pt = [mix(bate[0], solto[0], io(c01((a - BATE - 0.14) / 0.25))), mix(bate[1], solto[1], io(c01((a - BATE - 0.14) / 0.25)))];
  // depois do tapa ele volta a escrever (embaixo do PERDOEI)
  const kV = io(c01((a - HIT2 - 0.45) / 0.35));
  if (kV <= 0) return loc(s0);
  const e2 = escreve(a, 1240, 215, 380);
  return loc([mix(s0[0], e2[0], kV), mix(s0[1], e2[1], kV)]);
};
/** inclinação da Sombra (graus): vai se debruçando sobre as moedas; no tapa joga o corpo pra trás */
const sombraLean = (a: number) => (a < HIT2 ? ir(a, SURGE + 0.15, HIT2, 0, SB.lean, sai) : ir(a, HIT2, HIT2 + 0.25, SB.lean, 3, sai));
const sombraX = (a: number) => SB.x + (a < HIT2 ? ir(a, SURGE, HIT2, 30, 0, sai) : ir(a, HIT2, HIT2 + 0.4, 0, 14, sai));
/** sobe de trás da mesa */
const sombraDY = (a: number) => ir(a, SURGE, SURGE + 0.4, 300, 0, sai);
const rot = (p: Pt, g: number): Pt => { const r = (g * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; };
/** ponta da garra (espaço mesa) na pose "pe", virada pra esquerda */
const garraSombra = (lean: number): Pt => {
  const g = SOMBRA_REF.garra.pe;
  const q = rot([-g[0] * SB.s, g[1] * SB.s], lean);
  return [SB.x + q[0], SB.y + q[1]];
};
/** mão de luz: sai da carta, faz um arco e estapeia a garra em HIT2 */
const maoLuzPos = (a: number): { x: number; y: number; r: number; k: number } => {
  const u = c01((a - (HIT2 - 0.24)) / 0.24);
  const g = garraSombra(SB.lean);
  const alvo: Pt = [g[0] - 40, g[1] - 50];
  const c = cartaPt(CARTA.p[1]);
  const x = mix(c[0], alvo[0], io(u)), y = mix(c[1] - 30, alvo[1], u) - Math.sin(u * Math.PI) * 110;
  const k = u <= 0 ? 0 : a < HIT2 + 0.1 ? 1 : 1 - c01((a - HIT2 - 0.1) / 0.3);
  return { x, y, r: mix(-30, 10, u), k };
};
const PauloMao: React.FC<{ p: Pt; carimbo: boolean; vazia?: boolean; pena?: number }> = ({ p, carimbo, vazia, pena = 0 }) => (
  <g transform={`translate(${f1(p[0])} ${f1(p[1])})`}>
    {carimbo ? (
      <g>
        {/* carimbo de madeira na mão */}
        <rect x={-26} y={8} width={52} height={14} rx={4} fill="#b8432e" stroke="#3b2416" strokeWidth={3.4} />
        <rect x={-20} y={-6} width={40} height={16} rx={4} fill="#a87048" stroke="#3b2416" strokeWidth={3.4} />
        <rect x={-6} y={-34} width={12} height={30} fill="#c4875a" stroke="#3b2416" strokeWidth={3} />
        <circle cx={0} cy={-38} r={14} fill="#a87048" stroke="#3b2416" strokeWidth={3.4} />
      </g>
    ) : vazia ? null : (
      <g transform={`rotate(${f1(pena)})`}>
        {/* pena de escrever */}
        <path d="M-2 10 L-10 26" stroke="#3b2416" strokeWidth={4} strokeLinecap="round" />
        <path d="M-2 10 C14 -30 40 -70 74 -100 C62 -62 40 -28 6 12 Z" fill="#fffaf0" stroke="#3b2416" strokeWidth={3} strokeLinejoin="round" />
        <path d="M0 8 C20 -30 44 -64 70 -94" stroke="#3b2416" strokeWidth={2} fill="none" opacity={0.6} />
      </g>
    )}
    <circle cx={0} cy={-4} r={13} fill="#ecbd96" stroke="#3b2416" strokeWidth={4} />
    <path d="M-6 -15 q8 -8 14 -2" fill="#ecbd96" stroke="#3b2416" strokeWidth={3.4} strokeLinecap="round" />
  </g>
);
const cenaPaulo = (a: number) => {
  const aa = congela(a, [HIT2], 4);
  const mD = maoEscreve(aa);
  const mE = loc(cartaPt([CARTA.p[0][0] + 4, 1206]));
  const comCarimbo = aa >= ERGUE - 0.02 && aa < BATE + 0.2;
  const escrito = ir(aa, S6, ERGUE, 0.35, 0.85, lin);
  const perdoei = pk(aa, BATE, 0.3);
  const brilho = ir(aa, BATE + 0.04, BATE + 0.4, 0, 1, sai) * (0.85 + 0.15 * Math.sin(a * 4));
  const olhaSombra = ir(aa, SURGE + 0.2, SURGE + 0.45, 0, 1, sai) * (1 - ir(aa, HIT2 + 0.5, HIT2 + 0.8, 0, 1, sai));
  const tapa = aa >= HIT2 + 0.02;
  const exprP = aa < BATE - 0.3 ? "calmo" : aa < BATE + 0.25 ? "firme" : aa < SURGE + 0.2 ? "sorri" : tapa && aa > HIT2 + 0.15 ? "sorri" : "firme";
  const sx = sombraX(aa), lean = sombraLean(aa), sdy = sombraDY(aa);
  const opS = ir(aa, SURGE, SURGE + 0.2, 0, 1, lin) * (1 - ir(aa, HIT2 + 0.35, HIT2 + 0.85, 0, 1, lin));
  const kFu = ir(aa, HIT2 + 0.3, HIT2 + 0.6, 0, 1, sai) * (1 - ir(aa, HIT2 + 1.1, HIT2 + 1.7, 0, 1, lin));
  const ml = maoLuzPos(aa);
  const choque = ir(aa, HIT2, HIT2 + 0.5, 0, 1, lin);
  const PS = { ...PAULO9 };
  const resp = 1 + 0.014 * Math.sin(a * 2.4); // respiração do Paulo
  const tP = `translate(${PA.x} ${PA.y}) scale(${PA.s} ${(PA.s * resp).toFixed(4)})`;
  const pena = 6 * Math.sin(a * 9) + 4 * Math.sin(a * 23);
  const pl = <g transform={tP}><PauloMao p={mD} carimbo={comCarimbo} pena={pena} /><PauloMao p={mE} carimbo={false} vazia /></g>;
  return (
    <g>
      <ParedePedra a={a} id="i9pp6" />
      {/* frio do lado de onde a Sombra vem */}
      <defs>
        <linearGradient id="i9fr6" x1={560} y1={0} x2={1080} y2={0} gradientUnits="userSpaceOnUse"><stop offset={0} stopColor="#1c1a3a" stopOpacity={0} /><stop offset={1} stopColor="#1c1a3a" stopOpacity={0.6} /></linearGradient>
      </defs>
      <rect x={-300} y={-300} width={1680} height={2520} fill="url(#i9fr6)" />
      <g transform={`translate(${DX} 0)`}>
        {/* a Sombra (vem da direita, no frio) — atrás da mesa: sobe de trás do tampo */}
        {opS > 0.001 && (
          <g transform={`translate(${f1(sx)} ${f1(SB.y + sdy)}) rotate(${f1(lean)})`} opacity={opS}>
            <Sombra a={aa} pose={tapa ? "recua" : "pe"} s={SB.s} vira={-1} garra={tapa ? 0.2 : ir(aa, SURGE + 0.2, HIT2, 0.3, 1)} queimada={tapa ? 1 - 0.4 * choque : 0}
              brilho={0.25 + 0.45 * brilho} olhos={1} id="i9sb6" />
          </g>
        )}
        <MesaPaulo parte="tampo" />
        {/* Paulo (atrás da mesa) */}
        <g transform={tP} filter="url(#t2)">
          <Pessoa2 id="i9pa6" {...PS} expr={exprP} maoD={mD} maoE={mE} vira={0.12 + 0.4 * olhaSombra} incl={mix(6, -2, olhaSombra) + 1.2 * Math.sin(a * 1.3)} piscar={pisca(a, 7)} />
          <CabeloPaulo incl={mix(6, -2, olhaSombra) + 1.2 * Math.sin(a * 1.3)} />
        </g>
        {kFu > 0.001 && <FumacaRoxa a={aa} x={sx - 20} y={1150} k={kFu} s={0.8} n={5} sobe={200} espalha={150} id="i9f6" />}
        <MesaPaulo parte="frente" />
        {/* a lamparina (luz quente) na ponta esquerda da mesa */}
        <g transform="translate(-14 1215)"><LamparinaAcesa a={a} id="i9lp6" s={2.4} /></g>
        <g transform={`translate(${CX} 0)`}><CartaPaulo a={a} escrito={escrito} perdoei={perdoei} brilho={brilho} id="i9ct6" /></g>
        <g transform={`translate(${MV[0]} ${MV[1]})`}><MoedasVantagem a={a} tomba={bump(aa, HIT2 + 0.05, 0.02, 0.4)} /></g>
        {pl}
        {/* o tapa de luz */}
        {ml.k > 0.01 && at(ml.x, ml.y, 1, <MaoLuz k={ml.k} id="i9ml6" />, ml.r)}
        {aa > HIT2 && aa < HIT2 + 0.6 && (
          <g>
            {Array.from({ length: 10 }, (_, i) => {
              const u = c01((aa - HIT2) / 0.55), g = (i / 10) * Math.PI * 2 + 0.2, d = 30 + 150 * sai(u);
              return <g key={i} transform={`translate(${f1(ml.x + Math.cos(g) * d)} ${f1(ml.y + 30 + Math.sin(g) * d * 0.7)}) rotate(${f1(a * 200 + i * 30)})`} opacity={1 - u}><Cintila r={16 - 8 * u} cor="#fff1b8" /></g>;
            })}
          </g>
        )}
      </g>
    </g>
  );
};
const camPaulo: Plano["cam"] = (a) => {
  const u = ir(a, SURGE - 0.06, SURGE + 0.3, 0, 1, sai);
  const zc = ir(a, S6, SURGE, 1.3, 1.34, lin);
  const zw = 1.15 + ir(a, HIT2 + 0.35, FIM, 0, 0.04, lin) + 0.03 * bump(a, HIT2, 0.03, 0.3);
  return camT(mix(zc, zw, u), mix(420, 540, u), mix(1050, 1077, u), a, [HIT2], 18);
};
const hudPaulo = (a: number) => (
  <g>
    <Rastreador9 a={a} />
    <CarimboRef a={a} de={M.segunda} txt="2 CO 2:11" x={640} y={520} rot={-6} id="i9C6" />
    <Clarao a={a} t={HIT2} op={0.42} />
  </g>
);

// ================================================================== planos
export const PLANOS_ITENS12: Plano[] = [
  // i1 · "Um:" — porta do quarto; carimbo 1 → slot 1; a porta range, abre e a câmera entra pelo vão
  { de: S1, xfade: 0.23, cam: camPorta, cena: cenaPorta, hud: hudPorta },
  // i2 · "dormir brigado." — o casal de costas, bravo; cobertor puxado; nuvenzinha de raiva; DORMIR BRIGADO
  { de: S2, xfade: 0.1, cam: camQuarto, cena: cenaQuarto, hud: hudQuarto },
  // i3 · "Não deixe o sol se pôr" — janela: o sol se põe em "pôr", céu laranja → roxo; EF 4:26
  { de: S3, xfade: 0.23, cam: camJanela, cena: cenaJanela, hud: hudJanela },
  // i4 · "ainda tá com raiva." — HIT em "raiva": a luz esfria, a Sombra entra por baixo da porta, olhos atrás da cama
  { de: S4, xfade: 0.23, cam: camPortaQuarto, cena: cenaPortaQuarto, hud: hudPortaQuarto },
  // i5 · "Dois: guardar mágoa." — carimbo 2; a Ovelhinha tranca a caixa MÁGOA no baú, que treme e vaza fumaça roxa
  { de: S5, xfade: 0.23, cam: camBau, cena: cenaBau, hud: hudBau },
  // i6 · "Paulo perdoou … Segunda Coríntios dois." — PERDOEI; a câmera abre; tapa de luz na garra (HIT "vantagem"); 2 CO 2:11
  { de: S6, xfade: 0.23, cam: camPaulo, cena: cenaPaulo, hud: hudPaulo },
];
