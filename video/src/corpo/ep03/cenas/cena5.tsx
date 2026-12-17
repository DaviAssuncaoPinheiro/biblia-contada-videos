// EP. 03 · CENA 5 — A MÃE TINHA RAZÃO (35,45–48,85 s). Entra por chicote; sai por íris (cena 6).
// Planos (tempo GLOBAL, ancorado em palavra()):
//  P1 COZINHA  35,27–36,15  plano geral: o filho abre o POTE DE BALAS e pesca uma cápsula; a mãe de braço cruzado na porta.
//  P2 CHICOTE  "mãe" 36,27  câmera chicoteia até a mãe na porta (sobrancelha "eu avisei", pé batendo).
//  P3 2-SHOT   "antibiótico" 37,24  descruza e aponta o CHINELO (vira mira laser na cápsula); o filho trava com a cápsula na boca.
//  P4 BALA     "bala" 38,51  NÃO É BALA! (carimbo gigante + hit-stop + tremor), mãe grita, filho congela.
//  P5 CLOSE    "Tomou" 39,46  ele engole escondido; o VÍRUS da gripe ri no cabelo; TCHIM em "precisar" 40,1 (antibiótico não mata vírus).
//              40,72 mergulho da câmera pra dentro da barriga.
//  P6 BARRIGA  Capitão cai do esôfago, mira e BLAM: escudo DEFESA racha em "destrói" 41,18 e quebra; Florinhas viram anjinhos.
//  P7 ACADEMIA "treina" 42,5: Bombadão no halter-comprimido, Capitão de treinador com apito, cresce a cada repetição; TREINA O INIMIGO.
//  P8 RECEITA  "receita" 44,41: receita escrita + carimbo COM RECEITA ✓; o Capitão tira o abafador (agora escuta) e bate continência.
//  P9 HERÓI    "salva" 45,29 trava a mira SÓ na Infecta (passa pelas Florinhas), "vidas" 45,69 BLAM → POF; Florinhas comemoram.
//  P10 COZINHA "toma" 46,38: relógio 8 EM 8 H toca, dose certa da caixa, time-lapse com calendário até FIM em "mandou" 47,81; mãe joinha.
import React from "react";
import {
  C, Camera, Cam, Em, Pt, acao, amassa, arco, balanco, c01, camEntre, congela, entrada, ir, lerp, mola, piscar, respira, saida, suave, tagarela, tremor,
} from "../../base";
import { Confete, Estrela, Faiscas, Flash, Fumacinha, LinhasVelocidade, RotuloMao, TituloImpacto, Brilhinho } from "../../fx";
import { CENAS, fala, palavra } from "../roteiro";
import { AcademiaFlora, ACAD, COZ_MAE, CozinhaMae, FundoReceita, RECEITA, VilaFlora } from "../cenarios";
import { Filho, Mae, cicloAndar as cicloAndarM, espirroCurva } from "../humanos";
import { CaixaAntibiotico, CalendarioDose, CarimboTexto, Comprimido, ESCUDO_IMPACTO, EscudoDefesa, PoteBalas, POTE_BOCA, RelogioDose, Virus, Receita } from "../objetos";
import { Bombadao, CapitaoCapsula, CORES_INFECTA, Florinha, Infecta, MiraLaser, ProjetilCapsula, capitaoBazuca } from "../elenco";
import { Apito, GlobiCanto, NumRep, Ono, pulsoRep } from "./c5_pecas";

/* ------------------------------------------------------------------ TEMPOS (palavra) */
const T = {
  ini: CENAS.c5[0], fim: CENAS.c5[1],
  por: palavra("por"), mae: palavra("mãe"), anti: palavra("antibiótico", 3), nao: palavra("não", 3), bala: palavra("bala"),
  tomou: palavra("tomou"), sem: palavra("sem"), precisar: palavra("precisar"), tu: palavra("tu"), destroi: palavra("destrói"), defesa: palavra("defesa"),
  treina: palavra("treina"), inimigo: palavra("inimigo"), receita: palavra("receita"), salva: palavra("salva"), vidas: palavra("vidas"),
  toma: palavra("toma", 1), medico: palavra("médico"), mandou: palavra("mandou"),
};
const F10 = fala(10), F11 = fala(11), F12 = fala(12);
// cortes
const K = {
  whipMae: T.mae - 0.1, abre2: T.anti - 0.2, close: 39.3, mergulho: 40.72, barriga: 40.9, acad: 42.36, receita: 44.1, heroi: 44.98, coz2: 46.26,
};
const Q = 1 / 30;

/* ================================================================== P1–P5 · COZINHA (flagra) */
const POTE: Pt = [1478, 756];
const POTE_S = 0.7;
const FX = COZ_MAE.filho.x, FY = COZ_MAE.filho.y, FS = COZ_MAE.filho.s;
const MX = COZ_MAE.porta.pes[0], MY = COZ_MAE.porta.pes[1];
const mundoFilho = (p: Pt): Pt => [FX + p[0] * FS, FY + p[1] * FS];

const camCoz1 = (a: number): Cam => {
  const larga0: Cam = { z: 1.1, x: 1050, y: 565 }, larga1: Cam = { z: 1.24, x: 1150, y: 560 };
  const mae0: Cam = { z: 1.72, x: 340, y: 640 }, mae1: Cam = { z: 1.8, x: 330, y: 645 };
  const dois0: Cam = { z: 1.04, x: 890, y: 560 }, dois1: Cam = { z: 1.1, x: 905, y: 556 };
  const bala0: Cam = { z: 1.16, x: 880, y: 600 }, bala1: Cam = { z: 1.24, x: 900, y: 600 };
  const cl0: Cam = { z: 1.95, x: 1300, y: 585 }, cl1: Cam = { z: 2.12, x: 1312, y: 590 };
  if (a < K.whipMae) return camEntre(a, T.ini - 0.2, K.whipMae, larga0, larga1, (x) => x);
  if (a < K.whipMae + 0.26) return camEntre(a, K.whipMae, K.whipMae + 0.26, larga1, mae0, (x) => saida(entrada(x) * 0.4 + x * 0.6));
  if (a < K.abre2) return camEntre(a, K.whipMae + 0.26, K.abre2, mae0, mae1, (x) => x);
  if (a < K.abre2 + 0.45) return camEntre(a, K.abre2, K.abre2 + 0.45, mae1, dois0, saida);
  if (a < T.bala) return camEntre(a, K.abre2 + 0.45, T.bala, dois0, dois1, (x) => x);
  if (a < K.close) return camEntre(a, T.bala, K.close, bala0, bala1, saida);
  if (a < K.mergulho) return camEntre(a, K.close, K.mergulho, cl0, cl1, (x) => x);
  return camEntre(a, K.mergulho, K.barriga, cl1, { z: 10, x: 1330, y: 632 }, entrada);
};

const Cozinha1: React.FC<{ a: number }> = ({ a }) => {
  const aL = congela(a, [T.bala], 4); // hit-stop no "bala"
  const cam = camCoz1(a);
  const tr = tremor(a, [T.bala], 22, 0.5);
  const close = a >= K.close;

  /* ---------- FILHO */
  const tampa = ir(aL, T.ini - 0.12, T.ini + 0.3, 0, 1);
  const bocaPote: Pt = [(POTE[0] - FX) / FS + POTE_BOCA[0] * POTE_S / FS, (POTE[1] + POTE_BOCA[1] * POTE_S - FY) / FS];
  const repouso: Pt = [96, -120];
  const fuca = Math.sin(aL * 34) * 6;
  let maoD: Pt;
  const tPega = T.por + 0.2; // tira a cápsula
  if (aL < T.ini + 0.05) maoD = [lerp(repouso[0], bocaPote[0], ir(aL, T.ini - 0.3, T.ini + 0.05, 0, 1)), lerp(repouso[1], bocaPote[1] - 40, ir(aL, T.ini - 0.3, T.ini + 0.05, 0, 1))];
  else if (aL < tPega) maoD = [bocaPote[0] + fuca, lerp(bocaPote[1] - 40, bocaPote[1] + 16, ir(aL, T.ini + 0.05, T.ini + 0.2, 0, 1)) + Math.abs(fuca) * 0.6];
  else if (aL < T.mae + 0.2) { const k = ir(aL, tPega, tPega + 0.3, 0, 1, saida); maoD = [lerp(bocaPote[0], 118, k), lerp(bocaPote[1] + 16, -300, k)]; }
  else { const k = ir(aL, T.mae + 0.2, T.anti + 0.1, 0, 1); maoD = [lerp(118, 44, k), lerp(-300, -262, k)]; }
  const temCap = aL >= tPega && a < T.tomou + 0.02;
  // cápsula indo pra boca já no close (engole escondido em "Tomou")
  const tEngole = T.tomou + 0.1;
  const comCapBoca = close && a < tEngole;
  if (close) maoD = a < T.tomou ? [lerp(60, 30, ir(a, K.close, T.tomou, 0, 1)), -258] : [lerp(30, 70, ir(a, T.tomou, T.tomou + 0.3, 0, 1)), lerp(-258, -150, ir(a, T.tomou + 0.1, T.tomou + 0.5, 0, 1))];
  const vira = aL < T.mae ? 0.35 : aL < T.anti + 0.25 ? lerp(0.35, 0.05, ir(aL, T.mae, T.mae + 0.4, 0, 1)) : close ? (a < T.tomou ? -0.15 : 0.05) : -0.3;
  const olharF: Pt = aL < tPega ? [0.9, 0.7] : aL < T.mae ? [Math.sin(aL * 9) > 0 ? -0.9 : 0.9, 0] : aL < T.anti + 0.25 ? [0.6, 0.6] : aL < T.bala ? [-1, 0] : close ? (a < T.tomou ? [Math.sin(a * 12) > 0 ? -1 : 1, 0] : [-0.6, -0.8]) : [-1, -0.1];
  const ep = espirroCurva(a, T.precisar, 0.48, 0.45);
  let exprF: React.ComponentProps<typeof Filho>["expr"] = aL < T.anti + 0.25 ? "maroto" : aL < T.bala ? "culpado" : !close ? "congelado" : a < tEngole ? "maroto" : "doente";
  if (close && a > tEngole && a < tEngole + 0.25) exprF = "ri";
  const bocaF = !close && aL > T.anti - 0.2 && aL < T.anti + 0.3 ? ir(aL, T.anti - 0.2, T.anti, 0, 0.7) : close && a > T.tomou - 0.12 && a < tEngole ? 0.8 : 0;
  const sqF = amassa(a, [T.bala, tEngole], 0.1, 0.35);
  const capBoca = comCapBoca && a >= T.tomou ? arco(a, T.tomou, tEngole, [lerp(30, 30, 0) , -258 - 20], [0, -250], 60) : null;
  const filho = (
    <Em x={FX} y={FY} s={FS}>
      <g transform={`scale(${sqF[0]} ${sqF[1] * respira(a, 2, 0.012)})`}>
        <Filho a={a} expr={exprF} gripe={close ? 1 : 0.55} espirro={close ? ep : 0} vira={vira} olhar={olharF} pisca={exprF === "congelado" ? 0 : piscar(a, 5)}
          boca={close && a > K.mergulho - 0.15 ? ir(a, K.mergulho - 0.15, K.mergulho, 0, 1) : bocaF} maoD={maoD} fechaD={0.85} maoE={[-70, -130]} suor={aL > T.anti + 0.25 && !close ? 1 : 0}
          objD={temCap && !(close && a >= T.tomou) ? <g transform="translate(4 -20)"><Comprimido rot={-30} s={0.72} /></g> : undefined} objFrente={temCap} />
      </g>
      {capBoca && <g transform={`translate(${capBoca[0]} ${capBoca[1]}) rotate(${a * 900})`}><Comprimido s={0.72} /></g>}
    </Em>
  );

  /* ---------- MÃE */
  const ch = a < T.anti - 0.4 ? 0 : acao(aL, T.anti, 0, 1, { prep: 0.28, dur: 0.12, recuo: 0.35, sobra: 0.14, assenta: 0.4 });
  const cruza = 1 - ir(aL, T.anti - 0.36, T.anti - 0.2, 0, 1);
  const grito = aL >= T.bala - 0.04;
  const exprM: React.ComponentProps<typeof Mae>["expr"] = aL < T.mae ? "desconfiada" : aL < T.anti - 0.36 ? "fulminante" as never : grito ? "grita" : "bravo";
  const pe = aL < T.anti - 0.4 ? Math.max(0, Math.sin(aL * 10)) * 0.2 : 0;
  const maoDM: Pt = [lerp(90, 168, ch), lerp(-80, grito ? -250 : -214, ch)];
  const angCh = lerp(96, grito ? -20 : -4, ch);
  const sqM = amassa(a, [T.bala], 0.1, 0.4);
  const tipCh: Pt = [MX + maoDM[0] + Math.cos((angCh * Math.PI) / 180) * 86, MY + maoDM[1] + Math.sin((angCh * Math.PI) / 180) * 86];
  const mae = (
    <Em x={MX} y={MY}>
      <g transform={`scale(${sqM[0]} ${sqM[1] * respira(a, 1, 0.012)})`}>
        <Mae a={a} expr={exprM} cruza={cruza} chinelo={ch} chineloAng={angCh} maoD={ch > 0.01 ? maoDM : undefined} pisca={grito ? 0 : piscar(a, 3)} passo={pe}
          olhar={[0.9, aL < T.mae ? 0.1 : 0]} vira={0.25} incl={aL < T.anti - 0.4 ? -2 : 3 * ch + (grito ? 3 : 0)}
          boca={!grito && aL > T.anti - 0.05 ? tagarela(aL, T.anti, T.bala - 0.05) : 0} veia={grito ? 1 : undefined} />
      </g>
    </Em>
  );
  // mira do chinelo na cápsula (gag: chinelo vira mira laser)
  const capW = mundoFilho([maoD[0] + 4, maoD[1] - 20]);
  const ligaMira = !close ? ir(aL, T.anti + 0.15, T.anti + 0.35, 0, 1) : 0;
  const travaMira = ir(aL, T.anti + 0.5, T.anti + 0.85, 0, 1);

  /* ---------- VÍRUS no close (gripe = vírus) */
  const vx = FX + 70, vy = FY - 470;
  const sopro = c01((a - T.precisar) / 0.6);
  const vPos: Pt = a < T.precisar ? [vx + Math.sin(a * 2.3) * 10, vy + Math.sin(a * 3.1) * 8] : [lerp(vx, vx - 470, saida(sopro)), lerp(vy, vy - 60, saida(sopro)) - Math.sin(sopro * Math.PI) * 90];

  /* ---------- montagem */
  const naMesa = (
    <g>
      <Em x={POTE[0]} y={POTE[1]} s={POTE_S}><PoteBalas tampa={tampa} a={a} /></Em>
    </g>
  );
  return (
    <g>
      <g transform={`translate(${tr[0]} ${tr[1]})`}>
        <Camera cam={cam}>
          <CozinhaMae a={a} pote={false} hora={10.1 + (a - T.ini) * 0.05} naPorta={mae} naCena={filho} naMesa={naMesa}
            naFrente={
              <g>
                {ligaMira > 0 && aL < T.bala + 0.5 && <MiraLaser de={tipCh} ate={capW} a={a} liga={ligaMira} trava={travaMira} tam={0.7} />}
                {close && a < T.precisar + 1.2 && (
                  <Em x={vPos[0]} y={vPos[1]} s={0.55} rot={a > T.precisar ? sopro * 540 : Math.sin(a * 2) * 8}>
                    <Virus a={a} expr={a > tEngole && a < T.precisar - 0.3 ? "ri" : a >= T.precisar ? "tonto" : "maroto"} pisca={piscar(a, 9)} olhar={[-0.6, 0.4]} boca={a > tEngole && a < T.precisar - 0.3 ? 0.5 + 0.4 * Math.abs(Math.sin(a * 16)) : 0} />
                  </Em>
                )}
              </g>
            } />
        </Camera>
      </g>
      {/* --- tela: NÃO É BALA! */}
      {a > T.bala - 0.5 && a < K.close && (
        <g>
          <Em x={960} y={260} s={2.2}><CarimboTexto k={c01((a - (T.bala - 0.42 * 0.8)) / 0.8)} texto="NÃO É BALA!" rot={-6} semCabo={a > T.bala + 0.12} /></Em>
          <Estrela a={a} t={T.bala} x={960} y={270} r={330} cor={C.verm} />
        </g>
      )}
      {a >= T.bala && a < T.bala + 0.12 && <Flash a={a} t={T.bala} quadros={1} op={0.35} />}
      {/* chicote até a mãe */}
      <LinhasVelocidade a={a} tipo="paralelas" de={K.whipMae} ate={K.whipMae + 0.28} ang={180} vel={5200} n={30} op={0.5} cor={C.branco} />
      {/* --- tela: rótulos do close */}
      {close && <RotuloMao a={a} t={K.close + 0.12} texto="gripe é VÍRUS" x={520} y={150} alvo={[790, 250]} tam={72} cor={C.branco} rot={-4} />}
      {close && <RotuloMao a={a} t={tEngole + 0.1} texto="antibiótico não mata vírus!" x={640} y={262} tam={66} cor={C.amarelo} rot={-3} />}
      {close && <Ono a={a} t={tEngole - 0.02} texto="GLUP!" x={1100} y={470} tam={70} cor={C.branco} rot={8} dur={0.5} />}
      {close && <Ono a={a} t={T.precisar} texto="TCHIM!" x={1230} y={300} tam={130} cor={C.branco} rot={-10} dur={0.6} />}
      {/* --- Glóbi repórter (canto) */}
      {!close ? (
        <GlobiCanto a={a} x={150} y={1150} s={0.82} fala={[F10.de, F10.ate]} expr={a > T.bala - 0.05 ? "surpresa" : "fala"} olhar={[0.8, -0.3]} vira={0.3}
          sq={amassa(a, [T.bala], 0.18, 0.4)} incl={a > T.bala ? -6 : 0} />
      ) : (
        <GlobiCanto a={a} x={1790} y={1130} s={0.8} fala={[F11.de, F11.ate]} expr={a > T.precisar && a < T.precisar + 0.6 ? "nojo" : "fala"} olhar={[-0.8, -0.3]} vira={-0.3}
          incl={a > T.precisar ? -14 * Math.exp(-4 * (a - T.precisar)) : 0} lenco={a > T.precisar ? -40 * Math.exp(-3 * (a - T.precisar)) : undefined} />
      )}
      {a > K.mergulho && <rect width={1920} height={1080} fill="#fffaf3" opacity={c01((a - (K.barriga - 0.1)) / 0.1)} />}
    </g>
  );
};

/* ================================================================== P6 · BARRIGA — escudo DEFESA quebra */
const PX_BARRIGA = 1520;
const Barriga: React.FC<{ a: number }> = ({ a }) => {
  const aL = congela(a, [T.destroi], 4);
  const tPouso = T.tu + 0.0;
  const yQueda = a < tPouso ? lerp(-700, 0, Math.pow(c01((a - (K.barriga - 0.06)) / (tPouso - (K.barriga - 0.06))), 2)) : 0;
  const sqC = amassa(a, [tPouso], 0.24, 0.4);
  const tTiro = T.destroi - 0.09;
  const recuo = a > tTiro ? acao(aL, tTiro, 0, 1, { prep: 0.02, dur: 0.05, sobra: 0 }) * (1 - c01((aL - tTiro - 0.15) / 0.5)) : 0;
  const disparo = a > tTiro ? c01((aL - tTiro) / 1.1) : 0;
  const CX = 330, CY = 920, CS = 0.95;
  const ang = -6;
  const b = capitaoBazuca(ang, recuo);
  const boca: Pt = [CX + b.boca[0] * CS, CY + b.boca[1] * CS];
  const laser: Pt = [CX + b.laser[0] * CS, CY + b.laser[1] * CS];
  const EX = 880, EY = 650, ES = 1.45;
  const alvo: Pt = [EX + ESCUDO_IMPACTO[0] * ES, EY + ESCUDO_IMPACTO[1] * ES];
  const racha = ir(aL, T.destroi, T.destroi + 0.12, 0, 1, saida);
  const quebra = ir(aL, T.destroi + 0.35, T.defesa + 0.3, 0, 1, (x) => x);
  const poseC = a < tPouso ? "pouso" : a < T.defesa + 0.1 ? "disparo" : "ombros";
  const flor = [
    { x: 1040, tipo: "coco" as const, seed: 3 }, { x: 1170, tipo: "bacilo" as const, seed: 4 }, { x: 1300, tipo: "coco" as const, seed: 6 },
    { x: 1430, tipo: "bacilo" as const, seed: 7 }, { x: 1560, tipo: "coco" as const, seed: 8 }, { x: 1690, tipo: "bacilo" as const, seed: 9 },
  ];
  const cam = camEntre(a, K.barriga, K.acad, { z: 1.14, x: 980, y: 700 }, { z: 1.22, x: 1010, y: 690 }, (x) => x);
  const entra = c01((a - K.barriga) / 0.18);
  const camZ: Cam = { ...cam, x: (cam.x ?? 960) + PX_BARRIGA, z: (cam.z ?? 1) * lerp(1.5, 1, saida(entra)) };
  const tr = tremor(a, [T.destroi, tPouso], 20, 0.45);
  const naRua = (
    <g>
      {flor.map((f, i) => {
        const tAnjo = T.destroi + 0.4 + i * 0.09;
        const anjo = aL > tAnjo;
        return (
          <Em key={i} x={f.x} y={920} s={1.05}>
            <Florinha a={a + i * 0.3} tipo={f.tipo} seed={f.seed} estado={anjo ? "anjo" : "vivo"} sobe={anjo ? ir(aL, tAnjo, tAnjo + 1.1, 0, 1, (x) => x) : 0}
              escudo={anjo ? 0 : 1} expr={aL < T.destroi ? "determinado" : anjo ? "feliz" : "panico"} olhar={[-0.8, -0.2]} vira={-0.25}
              s={aL > T.destroi && !anjo ? [1.06, 0.94] : [1, respira(a, i, 0.02)]} incl={aL > T.destroi && !anjo ? Math.sin(a * 50 + i) * 4 : 0} />
          </Em>
        );
      })}
      <Em x={EX} y={EY} s={ES}><EscudoDefesa racha={racha} quebra={quebra} a={a} /></Em>
      <Em x={CX} y={CY + yQueda} s={CS}>
        <g transform={`scale(${sqC[0]} ${sqC[1]})`}>
          <CapitaoCapsula a={a} pose={poseC} angMira={ang} recuo={recuo} disparo={disparo} abafador={1} oculos={1} municao={a > tTiro ? 4 : 5} expr={poseC === "ombros" ? "maroto" : undefined} />
        </g>
      </Em>
      {a > tPouso + 0.02 && a < tTiro && <MiraLaser de={laser} ate={alvo} a={a} liga={ir(a, tPouso + 0.02, tPouso + 0.1, 0, 1)} trava={ir(a, tPouso + 0.08, tTiro, 0, 1)} tam={0.8} />}
      {a > tTiro && a < T.destroi + 0.01 && <g transform={`translate(${lerp(boca[0], alvo[0], c01((a - tTiro) / (T.destroi - tTiro)))} ${lerp(boca[1], alvo[1], c01((a - tTiro) / (T.destroi - tTiro)))}) rotate(-2)`}><ProjetilCapsula a={a} tam={1.2} /></g>}
      <Estrela a={a} t={T.destroi} x={alvo[0]} y={alvo[1]} r={240} />
      <Faiscas a={a} t={T.destroi} x={alvo[0]} y={alvo[1]} n={18} ang={0} abre={200} />
      <Faiscas a={a} t={tPouso} x={CX} y={CY} n={12} ang={-90} abre={160} cor="#ffe1ea" vel={0.6} />
    </g>
  );
  return (
    <g>
      <g transform={`translate(${tr[0]} ${tr[1]})`}>
        <Camera cam={camZ}>
          <VilaFlora a={a} px={PX_BARRIGA} estado="vida" frente={false} naRua={<g transform={`translate(${PX_BARRIGA} 0)`}>{naRua}</g>} populacao="38 TRILHÕES" />
        </Camera>
      </g>
      <GlobiCanto a={a} x={1800} y={1110} s={0.78} fala={[F11.de, F11.ate]} expr={a > T.destroi ? "panico" : "medo"} agacha={0.6} olhar={[-1, -0.2]} vira={-0.35}
        sq={amassa(a, [T.destroi], 0.15, 0.35)} />
      <rect width={1920} height={1080} fill="#fffaf3" opacity={1 - c01((a - K.barriga) / 0.14)} />
    </g>
  );
};

/* ================================================================== P7 · ACADEMIA — treina o inimigo */
const REPS = [T.treina, T.inimigo + 0.05, T.inimigo + 0.5, T.inimigo + 0.95];
const Academia: React.FC<{ a: number }> = ({ a }) => {
  const lev = Math.max(...REPS.map((t) => pulsoRep(a, t)));
  const cresce = REPS.reduce((s, t) => s + 0.25 * c01(mola(a, t, 13, 6)), 0);
  const entra = c01((a - K.acad) / 0.3);
  const cam0: Cam = { z: 1.0, x: lerp(1300, 960, saida(entra)), y: 640 };
  const cam = camEntre(a, K.acad + 0.3, K.receita, { z: 1.0, x: 960, y: 640 }, { z: 1.1, x: 930, y: 620 }, (x) => x);
  const camF = a < K.acad + 0.3 ? cam0 : cam;
  const hits = REPS.map((t) => t);
  const tr = tremor(a, hits.slice(1), 8, 0.25);
  const B = { ...ACAD.bombadao, x: ACAD.bombadao.x - 90 };
  const apSopra = Math.max(...REPS.map((t) => (a > t - 0.05 && a < t + 0.25 ? 1 - Math.abs(a - t - 0.08) / 0.2 : 0)));
  const CX = 1640, CY = 960, CS = 0.82;
  const bomb = (esp: boolean) => (
    <Em x={esp ? B.x - 60 : B.x} y={esp ? 740 : B.y} s={esp ? B.s * 0.66 : B.s} sx={esp ? -1 : 1}>
      <Bombadao a={a} pose="halter" levanta={lev} cresce={c01(cresce)} oculos={1} expr={lev > 0.6 ? "determinado" : "maroto"} pisca={piscar(a, 21)} sombra={!esp} />
    </Em>
  );
  return (
    <g>
      <g transform={`translate(${tr[0]} ${tr[1]})`}>
        <Camera cam={camF}>
          <AcademiaFlora a={a} pulso={lev} noEspelho={bomb(true)}
            naCena={
              <g>
                {bomb(false)}
                <Em x={CX} y={CY} s={CS}>
                  <CapitaoCapsula a={a} pose="base" abafador={1} oculos={1} vira={-0.45} expr="determinado" maoD={[-20, -214]} fechaD={0.9} maoE={[-120, -120 - apSopra * 30]}
                    s={[1, respira(a, 3, 0.02)]} />
                  <g transform="translate(-34 -212)"><Apito sopra={apSopra} rot={-8} a={a} s={1.1} /></g>
                </Em>
                {REPS.map((t, i) => <Ono key={i} a={a} t={t + 0.02} texto="PRIII!" x={CX - 200} y={CY - 380 - i * 10} tam={58} cor={C.amarelo} rot={-12 + i * 5} dur={0.4} />)}
                <NumRep a={a} tempos={REPS} x={B.x + 340} y={B.y - 360} tam={90} />
              </g>
            } />
        </Camera>
      </g>
      <TituloImpacto a={a} t={T.treina} texto={"TREINA O\nINIMIGO"} destaque="INIMIGO" cor="#ff9a3c" x={1420} y={215} tam={112} rot={-4} />
      {cresce > 0.8 && <Ono a={a} t={REPS[3] + 0.05} texto="RASG!" x={B.x - 250} y={420} tam={80} cor={C.branco} rot={-14} dur={0.9} />}
      <GlobiCanto a={a} x={140} y={1110} s={0.78} fala={[F11.de, F11.ate]} expr={cresce > 0.5 ? "panico" : "surpresa"} olhar={[1, -0.6]} vira={0.35} />
      <LinhasVelocidade a={a} tipo="paralelas" de={K.acad - 0.05} ate={K.acad + 0.28} ang={180} vel={5600} n={34} op={0.55} cor={C.branco} />
    </g>
  );
};

/* ================================================================== P8 · RECEITA — com receita, ele escuta */
const ReceitaP: React.FC<{ a: number }> = ({ a }) => {
  const escreve = ir(a, K.receita - 0.05, T.receita + 0.05, 0, 1, (x) => x);
  const carimbo = c01((a - (T.receita - 0.21)) / 0.6);
  const cam = camEntre(a, K.receita, K.heroi, { z: 1.0, x: 960, y: 560 }, { z: 1.08, x: 1000, y: 570 }, (x) => x);
  const tAbaf = T.receita + 0.08;
  const abaf = 1 - ir(a, tAbaf - 0.2, tAbaf, 0, 1); // larga o abafador (não aperta mais) — lê a receita
  const tCont = tAbaf + 0.28;
  const pose = a < tCont ? "base" : "continencia";
  const P = RECEITA.direita;
  const sq = amassa(a, [tCont], 0.1, 0.3);
  return (
    <g>
      <Camera cam={cam}>
        <FundoReceita a={a} escreve={escreve} carimbo={carimbo}
          naCena={
            <g>
              <Em x={P.x} y={P.y - 20} s={0.95}>
                <g transform={`scale(${sq[0]} ${sq[1] * respira(a, 2, 0.02)})`}>
                  <CapitaoCapsula a={a} pose={pose} abafador={abaf} oculos={a < tAbaf ? 1 : 1 - ir(a, tAbaf + 0.1, tAbaf + 0.3, 0, 1)} vira={-0.3}
                    expr={a < tAbaf ? "determinado" : a < tCont ? "surpresa" : "feliz"} olhar={[-0.8, -0.2]} medalha={a > tCont} />
                </g>
              </Em>
              <Brilhinho a={a} t={tCont} x={P.x - 30} y={P.y - 150} tam={1.1} />
            </g>
          } />
      </Camera>
      {<Ono a={a} t={tAbaf + 0.05} texto="SIM, DOUTOR!" x={1560} y={560} tam={56} cor={C.branco} rot={-6} dur={0.7} />}
      <GlobiCanto a={a} x={190} y={1100} s={0.82} fala={[F12.de, F12.ate]} expr="fala" olhar={[0.8, -0.4]} vira={0.3} maoE={[-140, -230]} dedoE />
      <rect width={1920} height={1080} fill="#fffaf3" opacity={1 - c01((a - K.receita) / 0.12)} />
    </g>
  );
};

/* ================================================================== P9 · HERÓI — mira SÓ na Infecta */
const Heroi: React.FC<{ a: number }> = ({ a }) => {
  const aL = congela(a, [T.vidas + 0.14], 4);
  const px = lerp(1000, 1090, c01((a - K.heroi) / (K.coz2 - K.heroi)));
  const CX = 430, CY = 920, CS = 0.95;
  const flor = [
    { x: 780, tipo: "bacilo" as const, seed: 2 }, { x: 930, tipo: "coco" as const, seed: 5 }, { x: 1080, tipo: "bacilo" as const, seed: 10 },
    { x: 1400, tipo: "coco" as const, seed: 11 }, { x: 1550, tipo: "bacilo" as const, seed: 12 }, { x: 1700, tipo: "coco" as const, seed: 13 },
  ];
  const IX = 1240;
  const alvoInf: Pt = [IX, 920 - 105];
  void alvoInf;
  // varredura do laser: florinhas 0,1,2 → Infecta (trava em "salva")
  const pts: Pt[] = [[780, 808], [930, 820], [1080, 808], alvoInf];
  const tv = [K.heroi + 0.02, K.heroi + 0.12, K.heroi + 0.22, T.salva];
  let alvo: Pt = pts[0];
  for (let i = 0; i < 3; i++) if (aL >= tv[i]) { const k = suave(c01((aL - tv[i]) / (tv[i + 1] - tv[i]))); alvo = [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)]; }
  const ang0 = (Math.atan2(alvo[1] - (CY - 120 * CS), alvo[0] - CX) * 180) / Math.PI;
  const tTiro = T.vidas, tHit = T.vidas + 0.14;
  const recuo = aL > tTiro ? acao(aL, tTiro, 0, 1, { prep: 0.02, dur: 0.05, sobra: 0 }) * (1 - c01((aL - tTiro - 0.15) / 0.5)) : 0;
  const disparo = aL > tTiro ? c01((aL - tTiro) / 1.1) : 0;
  const b = capitaoBazuca(ang0, recuo);
  const laser: Pt = [CX + b.laser[0] * CS, CY + b.laser[1] * CS];
  const boca: Pt = [CX + b.boca[0] * CS, CY + b.boca[1] * CS];
  const ko = aL >= tHit;
  const pof = tHit + 0.35;
  const festa = aL > tHit + 0.1;
  const cam = a < T.salva ? camEntre(a, K.heroi, T.salva, { z: 1.04, x: 1000, y: 690 }, { z: 1.1, x: 1010, y: 690 }, (x) => x)
    : a < tHit ? camEntre(a, T.salva, tHit, { z: 1.1, x: 1010, y: 690 }, { z: 1.22, x: 1060, y: 690 }, saida)
      : camEntre(a, tHit, K.coz2, { z: 1.22, x: 1060, y: 690 }, { z: 1.1, x: 1010, y: 690 }, saida);
  const tr = tremor(a, [tHit], 18, 0.4);
  const naRua = (
    <g>
      {flor.map((f, i) => {
        const perto = Math.abs(alvo[0] - f.x) < 70 && aL < T.salva;
        return (
          <Em key={i} x={f.x} y={920} s={1.0}>
            <Florinha a={a + i * 0.4} tipo={f.tipo} seed={f.seed} estado={festa ? "mao" : "vivo"} expr={festa ? "ri" : perto ? "medo" : "surpresa"}
              olhar={festa ? [0, -0.4] : [-0.7, 0]} vira={(i % 2 ? 0.2 : -0.2)} incl={perto ? -8 : festa ? Math.sin(a * 9 + i) * 6 : 0}
              s={festa ? [1, 1 + 0.06 * Math.abs(Math.sin(a * 9 + i))] : [1, respira(a, i, 0.02)]} />
          </Em>
        );
      })}
      {aL < pof && (
        <Em x={IX} y={920} s={1.0}>
          <g transform={`scale(${ko ? 1.18 : 1} ${ko ? 0.82 : 1})`}>
            <Infecta a={a} pose={ko ? "ko" : aL > T.salva + 0.1 ? "brava" : "trama"} expr={ko ? undefined : aL > T.salva + 0.1 ? "medo" : "maroto"} seed={4} olhar={[-0.8, 0]} />
          </g>
        </Em>
      )}
      <Fumacinha a={a} t={pof} x={IX} y={820} tam={1.1} pedacos={CORES_INFECTA.cor} texto="POF!" />
      <Em x={CX} y={CY} s={CS}>
        <CapitaoCapsula a={a} pose="disparo" angMira={ang0} recuo={recuo} disparo={disparo} abafador={0} oculos={1} medalha municao={aL > tTiro ? 4 : 5}
          expr={festa ? "feliz" : undefined} s={[1, respira(a, 1, 0.015)]} />
      </Em>
      {aL < tTiro && <MiraLaser de={laser} ate={alvo} a={a} liga={ir(a, K.heroi, K.heroi + 0.08, 0, 1)} trava={ir(aL, T.salva, T.salva + 0.3, 0, 1)} tam={0.8} />}
      {aL > tTiro && aL < tHit && <g transform={`translate(${lerp(boca[0], alvoInf[0], c01((aL - tTiro) / (tHit - tTiro)))} ${lerp(boca[1], alvoInf[1], c01((aL - tTiro) / (tHit - tTiro)))}) rotate(${ang0})`}><ProjetilCapsula a={a} tam={1.1} /></g>}
      <Estrela a={a} t={tHit} x={alvoInf[0]} y={alvoInf[1]} r={200} cor={C.amarelo} />
    </g>
  );
  return (
    <g>
      <g transform={`translate(${tr[0]} ${tr[1]})`}>
        <Camera cam={{ ...cam, x: (cam.x ?? 960) + px }}>
          <VilaFlora a={a} px={px} estado="vida" frente={false} naFrente={<g transform="translate(1000 0)">{naRua}</g>} />
        </Camera>
      </g>
      <Confete a={a} t={tHit + 0.15} n={44} dur={2} />
      {a > T.salva && a < tTiro + 0.1 && <Ono a={a} t={T.salva + 0.05} texto="SÓ O VILÃO!" x={1240} y={330} tam={72} cor={C.amarelo} rot={-6} dur={0.6} />}
      <GlobiCanto a={a} x={1800} y={1100} s={0.78} fala={[F12.de, F12.ate]} expr={festa ? "ri" : "fala"} olhar={[-1, -0.3]} vira={-0.35}
        maoE={festa ? [-140, -260] : undefined} />
      <rect width={1920} height={1080} fill="#fffaf3" opacity={1 - c01((a - K.heroi) / 0.1)} />
    </g>
  );
};

/* ================================================================== P10 · COZINHA — do jeito que o médico mandou */
const DOSES = [T.toma, T.toma + 0.36, T.toma + 0.6, T.toma + 0.82, T.medico, T.medico + 0.2, T.mandou];
const Cozinha2: React.FC<{ a: number }> = ({ a }) => {
  const cam = camEntre(a, K.coz2, T.mandou + 0.2, { z: 1.1, x: 960, y: 560 }, { z: 1.14, x: 930, y: 550 }, (x) => x);
  const camF = a > T.mandou + 0.2 ? camEntre(a, T.mandou + 0.2, 49.2, { z: 1.14, x: 930, y: 550 }, { z: 1.18, x: 900, y: 550 }, saida) : cam;
  let n = 0;
  DOSES.forEach((t) => { if (a >= t) n++; });
  const checks = n + (n < 7 && n > 0 ? 0 : 0);
  const lapse = a > DOSES[1] - 0.1 && a < T.mandou + 0.05;
  const toca = a > T.toma - 0.04 && a < T.toma + 0.45 ? 1 : lapse ? Math.max(...DOSES.slice(1).map((t) => (a > t - 0.03 && a < t + 0.12 ? 1 : 0))) : 0;
  // gesto de dose (mão vai da caixa à boca) em cada dose
  const gesto = Math.max(...DOSES.map((t, i) => (i === 0 ? pulsoRep(a, t + 0.18, 0.2, 0.25) : pulsoRep(a, t, 0.1, 0.12))));
  const caixaL: Pt = [(1500 - FX) / FS, (700 - FY) / FS];
  const maoD: Pt = [lerp(caixaL[0], 30, gesto), lerp(caixaL[1], -258, gesto)];
  const jn = mola(a, T.mandou, 11, 6);
  const RX = 1125, RY = 752;
  // a mãe entra andando pela esquerda (primeiro plano) e faz joinha em "mandou"
  const tEntra = T.medico - 0.25;
  const andaM = c01((a - tEntra) / 0.5);
  const cic = cicloAndarM(a, 2.2);
  const xM = lerp(140, 520, saida(andaM)), andando = andaM > 0 && andaM < 0.95;
  const sqM = amassa(a, [T.mandou], 0.06, 0.35);
  const maeFrente = a < tEntra ? null : (
    <Em x={xM} y={965 + (andando ? cic.dy : 0)} s={1.1}>
      <g transform={`scale(${sqM[0]} ${sqM[1] * respira(a, 1, 0.012)})`}>
        <Mae a={a} expr={a > T.mandou ? "orgulho" : "carinho"} joinha={c01(jn)} coracoes={a > T.mandou + 0.2 ? 1 : 0} vira={0.2} olhar={[0.7, -0.3]}
          pisca={a > T.mandou ? 0 : piscar(a, 3)} passo={andando ? cic.passo : 0} incl={a > T.mandou ? -4 * c01(jn) : 0} />
      </g>
    </Em>
  );
  const tr = tremor(a, [T.mandou], 10, 0.3);
  return (
    <g>
      <g transform={`translate(${tr[0]} ${tr[1]})`}>
        <Camera cam={camF}>
          <CozinhaMae a={a} pote={false} hora={lapse ? 8 + (a - DOSES[1]) * 30 : 8} marcaDias={n}
            naCena={
              <Em x={FX} y={FY} s={FS}>
                <Filho a={a} expr={gesto > 0.6 ? "feliz" : "neutro" as never} gripe={0} vira={0.1} olhar={gesto > 0.3 ? [0, -0.2] : [0.7, 0.6]} pisca={piscar(a, 5)}
                  maoD={maoD} fechaD={0.85} maoE={[-70, -130]} boca={gesto > 0.8 ? 0.4 : 0} s={[1, respira(a, 2, 0.012)]}
                  objD={gesto > 0.15 ? <g transform="translate(4 -20)"><Comprimido rot={-30} s={0.72} /></g> : undefined} objFrente={gesto > 0.15} />
              </Em>
            }
            naMesa={
              <g>
                <Em x={1500} y={760} s={0.55}><CaixaAntibiotico tampa={1} cartela={1} tirados={Math.min(21, n * 3)} /></Em>
                <Em x={1640} y={752} s={0.32} rot={-6}><Receita carimbo={1} assina={1} /></Em>
                <Em x={RX} y={RY} s={0.62}><RelogioDose a={a} vel={lapse ? 2.4 : 0.3} toca={toca} /></Em>
              </g>
            }
            naFrente={<g>{maeFrente}<Em x={1094} y={330} s={(0.72 + 0.14 * Math.max(0, mola(a, T.mandou, 12, 6) - ir(a, T.mandou + 0.5, T.mandou + 0.9, 0, 1))) * mola(a, K.coz2 + 0.1, 12, 6)} rot={-3 + balanco(a, DOSES, 2, 3)}><CalendarioDose checks={checks} a={a} /></Em></g>} />
        </Camera>
      </g>
      <Brilhinho a={a} t={T.mandou} x={1150} y={290} tam={1.7} n={7} raio={170} />
      <Ono a={a} t={T.toma - 0.02} texto="TRIIIM!" x={760} y={540} tam={74} cor={C.amarelo} rot={-10} dur={0.5} />
      {lapse && <Ono a={a} t={DOSES[1]} texto="8 EM 8 H" x={1130} y={500} tam={64} cor={C.branco} rot={-6} dur={T.mandou - DOSES[1]} />}
      <GlobiCanto a={a} x={1790} y={1110} s={0.8} fala={[F12.de, F12.ate]} expr={a > T.mandou ? "ri" : "fala"} olhar={[-0.8, -0.4]} vira={-0.3}
        maoE={a > T.mandou ? [-150, -200] : undefined} />
      <rect width={1920} height={1080} fill="#fffaf3" opacity={1 - c01((a - K.coz2) / 0.1)} />
    </g>
  );
};

/* ================================================================== MONTAGEM */
export const Cena5: React.FC<{ a: number }> = ({ a: aG }) => {
  const a = Math.min(T.fim + 0.7, Math.max(T.ini - 0.6, aG));
  if (a < K.barriga) return <Cozinha1 a={a} />;
  if (a < K.acad) return <Barriga a={a} />;
  if (a < K.receita) return <Academia a={a} />;
  if (a < K.heroi) return <ReceitaP a={a} />;
  if (a < K.coz2) return <Heroi a={a} />;
  return <Cozinha2 a={a} />;
};
void Q; void Flash; void Brilhinho;
