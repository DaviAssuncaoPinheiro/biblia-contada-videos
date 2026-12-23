// Ep. 31 — PARTE 7: final (F1, F2). Os quatro livros num relance, a mensagem só com o nome, e a emenda com o quadro 0.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { amassa, tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Pessoa2 } from "../../estilo/v2/pessoa2";
import { Brilhos, Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { D, DURACAO, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { Bia, Campo27, Cruz31, DAVI31, FundoRaios, J27, Lista31, Livro31, MaoDeus30, Pena31, Placa, Rafa } from "./kit31";
import { Carimbo7, Coracao7, Fone7, Sala7 } from "./elenco7";
import { cena1 } from "./planos1";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const M = {
  os: w("F1", "Os"), escr: w("F1", "escreveu"), o: w("F1", "O"), anot: w("F1", "anotou"), divida: w("F1", "A"), risc: w("F1", "riscou"), e: w("F1", "E"), nome: w("F1", "nome"), quer: w("F1", "quer"), la: w("F1", "lá"),
  agora: w("F2", "Agora"), pessoa: w("F2", "pessoa"), enc: w("F2", "encontrar"), manda: w("F2", "Manda"), ela: w("F2", "ela"), escreve: w("F2", "Escreve"), so: w("F2", "só"),
};
const C = { bem: D(M.o - 0.06), fez: D(M.divida - 0.06), vida: D(M.e - 0.06), pensa: D(M.agora - 0.06), fone: D(M.enc - 0.06), fim: D(DURACAO - 0.6) };

// ---------------------------------------------------------------- F1a — os seus dias: Davi coroado
const dias = (a: number) => {
  const esc = k01(a, M.escr - 0.45, M.escr + 0.35), ent = Easing.out(Easing.back(1.1))(k01(a, INI.final, INI.final + 0.5));
  const coroa = "M-130 40 L-145 -110 L-70 -40 L0 -150 L70 -40 L145 -110 L130 40 Z";
  return <V>
    <Campo27 id="p7a" />
    <g filter="url(#t2)">
      <g transform={`translate(890 ${lerp(1400, 540, ent)})`}><Livro31 qual="dias" a={a} s={1.15} rot={-2}
        esq={<g>{Array.from({ length: 9 }, (_, i) => { const on = a > INI.final + 0.35 + i * 0.13; return <g key={i} transform={`translate(${-125 + (i % 3) * 125} ${-130 + Math.floor(i / 3) * 135})`}><rect x={-50} y={-52} width={100} height={104} rx={12} fill={on ? "#ffe39a" : "#eaf4f6"} {...J27} /><path d="M-50 -22 L50 -22" stroke={L} strokeWidth={4} />{on && <path d="M-24 14 l18 18 l32 -34" fill="none" stroke="#4f7fae" strokeWidth={10} strokeLinecap="round" />}</g>; })}</g>}
        dir={<g><path d={coroa} fill="#f2c94c" fillOpacity={suave(a, M.escr, M.escr + 0.35)} stroke="#8a5631" strokeWidth={12} strokeLinejoin="round" pathLength={1} strokeDasharray={`${esc} 1`} />{[110, 170].map((y, i) => <path key={y} d={`M-150 ${y} q45 -9 90 0 t90 0 t${60 + i * 40} 0`} fill="none" stroke="#a48d6f" strokeWidth={8} strokeLinecap="round" />)}</g>} /></g>
      {a < M.escr + 0.5 && <g transform={`translate(${lerp(1030, 1310, esc) + 8 * s_(a * 30)} ${500 + 60 * s_(esc * 14)})`}><Pena31 s={1.3} rot={8} /></g>}
      <Ps {...DAVI31} cabeca="coroa" id="p7dav" a={a} x={1630} y={1330} s={2.85} expr={a > M.escr ? "sorri" : "espanto"} vira={-0.5} maoE={[-70, -150 - 8 * s_(a * 6)]} maoD={[58, -130]} />
      <Ov id="p7o1" a={a} k={1} x={250} y={1270} s={2.4} expr={a > M.escr ? "ri" : "doce"} vira={0.6} olho={[20, -10]} pulo={14 * abs(s_(a * 7))} maoE={[-70, -80]} maoD={[108, -172]} />
    </g>
    <Brilhos a={a} pts={[[1500, 200, 34], [1820, 420, 30], [330, 300, 28]]} />
  </V>;
};
// ---------------------------------------------------------------- F1b — o seu bem: Bia e o carimbo ANOTADO
const bem = (a: number) => {
  const hit = D(M.anot + 0.02), sobe = suave(a, C.bem, hit - 0.18), cai = Easing.in(Easing.quad)(k01(a, hit - 0.16, hit)), volta = suave(a, hit + 0.18, hit + 0.55);
  const hx = lerp(lerp(1520, 1400, cai), 1630, volta), hy = lerp(lerp(lerp(690, 560, sobe), 700, cai), 790, volta);
  return <V>
    <Sala7 a={a} cozinha />
    <g filter="url(#t2)">
      <g transform="translate(1080 500)"><Livro31 qual="bem" a={a} s={1.15} rot={1.5} abre={Easing.out(Easing.back(1.1))(k01(a, C.bem - 0.05, C.bem + 0.4))}
        esq={<g><g transform="translate(0 -110)"><rect x={-90} y={-70} width={180} height={150} rx={30} fill="#d98a5b" {...J27} /><circle cy={-50} r={46} fill="#fbe0c4" {...J27} /><path d="M-44 -66 C-40 -116 40 -116 44 -66 Z" fill="#cfc7b8" {...J27} /><path d="M-100 20 Q0 -14 100 20 L96 92 L-96 92 Z" fill="#8fc0a9" {...J27} /></g><g transform="translate(0 110)"><path d="M-110 -50 L110 -56 L104 70 L-104 76 Z" fill="#fffdf6" {...J27} /><path d="M-70 -16 L70 -18 M-70 16 L40 14" stroke="#a48d6f" strokeWidth={8} strokeLinecap="round" /><circle cx={70} cy={40} r={30} fill="#f2c94c" {...J27} /></g></g>}
        dir={<g>{[-200, -150, -100].map((y) => <path key={y} d={`M-170 ${y} q45 -9 90 0 t90 0 t90 0`} fill="none" stroke="#a48d6f" strokeWidth={7} strokeLinecap="round" />)}{a >= hit && <g transform={`translate(-45 190) rotate(-7) scale(${1 + 0.25 * Math.exp(-14 * (a - hit))})`}><rect x={-180} y={-74} width={360} height={148} rx={20} fill="#fffaf0" stroke="#c8392b" strokeWidth={13} /><text y={32} fontFamily={FONTE.titulo} fontSize={88} fill="#c8392b" textAnchor="middle">ANOTADO</text></g>}</g>} /></g>
      <Bia id="p7bia" a={a} k={2} x={330} y={1330} s={2.85} expr={a > hit ? "sorri" : "calmo"} vira={0.5} maoE={[-44, -128]} maoD={[50, -130]} frente={<g transform={`translate(4 ${-126 + 2 * s_(a * 5)})`}><ellipse rx={50} ry={32} fill="#fffaf0" stroke={L} strokeWidth={4} /><ellipse rx={32} ry={19} fill="none" stroke="#9fc4d4" strokeWidth={4} /><path d="M10 -18 q34 -8 40 22 q-6 24 -30 20 q6 -22 -10 -42 Z" fill="#e2705a" stroke={L} strokeWidth={3.4} /></g>} />
      <Ov id="p7o2" a={a} k={1} x={1720} y={1250} s={2.45} expr={a > hit ? "ri" : "firme"} vira={-0.6} olho={[-22, -8]} incl={-4 - 6 * cai + 6 * volta} ss={amassa(a, [hit], 0.1, 0.3)} maoE={[(hx - 1720) / 2.45, (hy - 1250) / 2.45]} maoD={[62, -84]} />
      <g transform={`translate(${hx} ${hy})`}><Carimbo7 /></g>
    </g>
    {a >= hit && <Impacto a={a} de={hit} x={1310} y={718} r={270} n={10} />}
  </V>;
};
// ---------------------------------------------------------------- F1c — a sua dívida: riscada, presa na cruz
const fez = (a: number) => {
  const r = k01(a, M.risc - 0.04, M.risc + 0.3), foi = a > M.risc + 0.12;
  return <V>
    <FundoRaios a={a} cx={1060} cy={430} cor="#d7eaf0" cor2="#c2dfe8" />
    <ellipse cx={1060} cy={430} rx={620} ry={520} fill="#fff3bf" opacity={0.9} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <path d="M-200 960 Q500 850 1060 830 Q1600 850 2200 960 L2200 1300 L-200 1300 Z" fill="#a9c77f" {...J27} strokeWidth={6} />
      <g transform="translate(1060 870)"><Cruz31 s={1.6} /></g>
      <g transform={`translate(1060 ${300 + 3 * s_(a * 3)})`}><Lista31 h={520} risca={r} rot={1.5 * s_(a * 2.2)} /><circle cy={-6} r={17} fill="#8d8478" {...J27} /></g>
      <Ov id="p7o3" a={a} k={1} x={370} y={1250} s={2.6} expr={foi ? "ri" : "surpresa"} vira={0.6} olho={[22, -10]} pulo={foi ? 22 * abs(s_((a - M.risc) * 8)) : 0} maoE={foi ? [-86, -200] : [-52, -96]} maoD={foi ? [90, -204] : [96, -160]} />
      <Rafa id="p7raf3" a={a} k={2} x={1650} y={1330} s={2.7} expr={foi ? "sorri" : "triste"} vira={-0.55} incl={foi ? 0 : -5} maoE={[-20, -150]} maoD={[20, -150]} />
    </g>
    {a >= M.risc && <Impacto a={a} de={M.risc + 0.06} x={1060} y={610} r={360} n={14} />}
  </V>;
};
// ---------------------------------------------------------------- F1d — o seu nome: a linha esperando e a pena em cima
const vida = (a: number) => {
  const d = suave(a, C.vida, M.quer), luz = suave(a, M.nome - 0.1, M.la);
  const px = lerp(1220, 1150, d), py = lerp(540, 712, d) + 6 * s_(a * 3);
  const rab = (n: number) => <g>{Array.from({ length: n }, (_, i) => <path key={i} d={`M-180 ${-200 + i * 70} q45 -9 90 0 t90 0 t${70 + ((i * 47) % 90)} 0`} fill="none" stroke="#a48d6f" strokeWidth={9} strokeLinecap="round" />)}</g>;
  return <V>
    <FundoRaios a={a} cx={1180} cy={600} />
    <g filter="url(#t2)">
      <g transform="translate(940 610)"><Livro31 qual="vida" a={a} s={1.4} rot={-1} luz={1} esq={rab(6)}
        dir={<g>{rab(3)}<ellipse cx={0} cy={90} rx={220} ry={70} fill="#ffe27a" opacity={0.75 * luz} filter="url(#bri2)" /><path d="M-190 100 L190 100" stroke="#c8392b" strokeWidth={12} strokeDasharray="30 18" strokeDashoffset={-a * 40} strokeLinecap="round" /><Coracao7 x={160} y={170} s={0.6 * salta(a, M.quer - 0.05, 0.3)} /></g>} /></g>
      <g transform={`translate(${px} ${py})`}><Pena31 s={1.7} rot={10} /></g>
      <g transform={`translate(${px + 104} ${py - 212}) rotate(38)`}><MaoDeus30 a={a} s={0.8} semLuz /></g>
      <Ov id="p7o4" a={a} k={1} x={270} y={1240} s={2.55} expr={a > M.quer ? "doce" : "surpresa"} vira={0.65} olho={[22, -8]} incl={5} maoE={[-14, -112]} maoD={[30, -116]} />
    </g>
    <Brilhos a={a} pts={[[560, 190, 30], [1780, 640, 34], [820, 130, 24], [1240, 750, 26]]} />
  </V>;
};
// ---------------------------------------------------------------- F2a — pensa numa pessoa
const pensa = (a: number) => {
  const b = salta(a, M.pessoa - 0.08, 0.3), z = 1 + 0.04 * k01(a, C.pensa, C.fone);
  return <V><g transform={`translate(960 540) scale(${z}) translate(-960 -540)`}>
    <Sala7 a={a} />
    <g filter="url(#t2)">
      <Rafa id="p7raf5" a={a} k={2} x={680} y={1480} s={3.3} expr="sorri" vira={a > M.pessoa ? 0.45 : 0} incl={a > M.pessoa ? 5 : -3 + 2 * s_(a * 3)} maoE={[-34, -148]} maoD={[34, -148]} frente={<g transform="translate(0 -154) rotate(-4)"><rect x={-30} y={-44} width={60} height={88} rx={12} fill="#2f2a3a" stroke={L} strokeWidth={4} /><circle cy={-24} r={6} fill="#bfe3ef" /></g>} />
      {a > M.pessoa - 0.2 && <circle cx={950} cy={420} r={24} fill="#fffaf0" {...J27} />}{a > M.pessoa - 0.14 && <circle cx={1025} cy={370} r={38} fill="#fffaf0" {...J27} />}
      {b > 0 && <g transform={`translate(1390 ${370 + 8 * s_(a * 3)}) scale(${b})`}><path d="M-290 0 C-330 -150 -190 -270 -60 -240 C30 -330 220 -300 240 -180 C360 -140 350 60 240 100 C260 230 80 290 -20 220 C-140 300 -300 220 -260 110 C-330 90 -340 30 -290 0 Z" fill="#fffdf6" {...J27} strokeWidth={7} />
        <clipPath id="p7pens"><ellipse cx={-10} cy={-10} rx={240} ry={200} /></clipPath><ellipse cx={-10} cy={-10} rx={240} ry={200} fill="#ffe9b0" />
        <g clipPath="url(#p7pens)"><g transform="translate(-20 640) scale(2)"><Pessoa2 id="p7mae" expr="sorri" mulher tunica="#b98bb0" faixa={null} cabelo="#cfc7b8" cabeloTipo="longo" pele="#ecbd96" maoE={[-60, -130]} maoD={[60, -130]} /></g></g>
        <Coracao7 x={220} y={-190} s={1.3 + 0.1 * s_(a * 8)} /></g>}
      <Ov id="p7o5" a={a} k={1} x={1580} y={1280} s={2.35} expr={a > M.pessoa ? "doce" : "feliz"} vira={-0.6} olho={[-20, -10]} incl={-5} maoE={[-84, -186]} maoD={[60, -80]} />
    </g>
  </g></V>;
};
// ---------------------------------------------------------------- F2b — manda pra ela: só o nome
const ENV = D(M.escreve + 0.08);
const fone = (a: number) => {
  const n = Math.max(0, Math.min(6, Math.floor((a - (M.manda - 0.05)) / 0.18) + 1)), env = salta(a, ENV, 0.28), ap = k01(a, ENV - 0.22, ENV), solta = suave(a, ENV + 0.1, ENV + 0.4);
  const azul = a > ENV + 0.22, dig = salta(a, ENV + 0.36, 0.22), ent = Easing.out(Easing.back(1.05))(k01(a, C.fone - 0.05, C.fone + 0.4)), z = 1 + 0.035 * k01(a, C.fone, C.fim);
  const ox = 1680, oy = 1230, os = 2.5, rep = [ox - 90, 790], tg = [1420, 748];
  const hx = lerp(lerp(rep[0], tg[0], ap), 1500, solta), hy = lerp(lerp(rep[1], tg[1], ap), 830, solta);
  return <V><g transform={`translate(960 540) scale(${z}) translate(-960 -540)`}>
    <Sala7 a={a} />
    <g filter="url(#t2)">
      <Rafa id="p7raf6" a={a} k={2} x={390} y={1380} s={2.85} expr="sorri" vira={0.55} incl={4} maoE={[-30, -148]} maoD={[42, -152 + (n > 0 && n < 6 ? 5 * s_(a * 30) : 0)]} frente={<g transform="translate(6 -156) rotate(-6)"><rect x={-30} y={-44} width={60} height={88} rx={12} fill="#2f2a3a" stroke={L} strokeWidth={4} /><circle cy={-24} r={6} fill="#bfe3ef" /></g>} />
      <g transform={`translate(1110 ${lerp(1700, 484, ent)})`}><Fone7 a={a} n={n} enviado={a > ENV ? env : 0} azul={azul} digitando={dig} aperto={ap * (1 - solta)} /></g>
      <Ov id="p7o6" a={a} k={1} x={ox} y={oy} s={os} expr={a > ENV + 0.3 ? "ri" : "firme"} vira={-0.65} olho={[-22, -6]} pulo={a > ENV + 0.3 ? 10 * abs(s_((a - ENV) * 8)) : 0} maoE={[(hx - ox) / os, (hy - oy) / os]} maoD={[60, -80]} />
    </g>
    <Placa x={330} y={150} w={540} rot={-3} linhas={[["SÓ O *NOME*", 82]]} s={salta(a, M.escreve - 0.06, 0.24)} />
  </g></V>;
};
// ---------------------------------------------------------------- F2c — o telefone vira o livro do quadro 0
const fim = (a: number) => {
  const k = Easing.inOut(Easing.cubic)(k01(a, C.fim, C.fim + 0.3));
  // o quadro 0 nasce dentro da tela do telefone e cresce até tomar tudo
  const z = lerp(0.32, 1, k), cx = lerp(1110, 960, k), cy = lerp(484, 540, k);
  return <>
    {k < 1 && fone(a)}
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, overflow: "hidden", transform: k < 1 ? `translate(${cx - 960}px, ${cy - 540}px) scale(${z})` : undefined, borderRadius: 90 * (1 - k), boxShadow: k < 1 ? "0 0 0 14px #e0a53a, 0 0 90px 40px rgba(255,240,170,0.9)" : undefined, opacity: k01(a, C.fim, C.fim + 0.1) }}>{cena1(a - DURACAO)}</div>
  </>;
};

export const PLANOS_7: Plano[] = [
  { de: INI.final, virada: true, cam: push(1.0, 1.04, 960, 540, 1000, 540), cena: dias },
  { de: C.bem, cam: push(1.0, 1.04, 960, 540, 1100, 560), cena: bem },
  { de: C.fez, cam: push(1.0, 1.05, 960, 540, 1060, 540), tremor: (a) => tremor(a, [M.risc + 0.06], 12, 0.3), cena: fez },
  { de: C.vida, cam: push(1.0, 1.06, 960, 540, 1150, 620), cena: vida },
  { de: C.pensa, cena: pensa },
  { de: C.fone, cena: fone },
  { de: C.fim, cena: fim },
];
export const APOIO_7: Ap[] = [
  { t: M.os - 0.05, txt: "SEUS DIAS: ELE *ESCREVEU*" }, { t: M.o - 0.05, txt: "ATÉ O BEM QUE NINGUÉM *VIU*" }, { t: M.divida - 0.05, txt: "SUA DÍVIDA: ELE *RISCOU*" }, { t: M.e - 0.05, txt: "O SEU NOME: ELE *QUER LÁ*" },
  { t: M.agora - 0.05, txt: "PENSA EM *ALGUÉM*" }, { t: M.manda - 0.05, txt: "MANDA *PRA ELA*", ate: M.escreve - 0.1 },
];
export const SFX_7: Sfx[] = [
  { t: INI.final + 0.05, sfx: "livro_abre", forca: 0.45 }, { t: M.escr - 0.35, sfx: "caneta", forca: 0.4 }, { t: C.bem, sfx: "pagina", forca: 0.4 }, { t: M.anot + 0.02, sfx: "carimbo", forca: 0.55 }, { t: M.risc, sfx: "baque", forca: 0.5 }, { t: M.risc + 0.2, sfx: "luz", forca: 0.35 },
  { t: C.vida, sfx: "coral_brilho", forca: 0.45 }, { t: M.quer, sfx: "luz", forca: 0.4 }, { t: M.pessoa - 0.08, sfx: "pop", forca: 0.4 }, { t: C.fone, sfx: "whoosh", forca: 0.35 }, { t: M.manda, sfx: "caneta", forca: 0.3 }, { t: ENV, sfx: "pop", forca: 0.45 }, { t: ENV + 0.22, sfx: "ding", forca: 0.45 }, { t: C.fim, sfx: "whoosh", forca: 0.45 }, { t: C.fim + 0.15, sfx: "livro_abre", forca: 0.5 },
];
