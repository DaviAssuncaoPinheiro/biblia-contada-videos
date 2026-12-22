// CTA do final: a frase-ponte ("Quer começar a andar com Ele? Eu fiz isso aqui pra você.") traz o celular; depois o molde aprovado nos eps. 24–26 na vertical:
// app abre → conversa dos personagens → quiz → leitura "como você tá" → ovelhinha digita EU QUERO → Gênesis é de graça.
import React from "react";
import { Pessoa2, PELE } from "../../estilo/v2/pessoa2";
import { Brilhos, pisca } from "../04-como-vai-ser-o-ceu/kit";
import { Ov } from "../14-trombetas-nao-sao-o-fim/comum";
import { FundoRaios } from "../23-e-pecado-ou-nao/elenco1";
import { Balao, GolaOuro, JOSE_PRE, Placa, Quadrinho } from "../25-quem-ja-morreu/kit25";
import { Celular26 } from "../26-como-e-o-inferno/cta26";
import { D, k01, L, lerp, Plano, pulo, s_, salta, Sfx, suave, T, w } from "./comum";

const c = (t: string, n = 1) => w("C2", t, n);
const K = { ini: D(w("P1", "Eu") - 0.08), ti: T.C2 - 0.06, jo: c("comum") - 0.1, ja: c("conversa") + 0.12, qz: c("quiz") - 0.1, le: c("leitura") - 0.02, to: c("como") - 0.02, com: c("Comenta"), eu: c("EU"), g: c("mando") - 0.3 };
export const CTA_DE = K.ini;
const JUDA = { tunica: "#cf7f5c", faixa: "#8a5631", cabeca: "turbante", cabecaCor: "#b8432e", barba: "cheia", barbaCor: "#2f2018", cabelo: "#2f2018", pele: PELE.escura } as const;
const IRMAO = { tunica: "#8fb0a6", faixa: "#8a5631", cabeca: "turbante", cabecaCor: "#e6c06a", barba: "curta", barbaCor: "#4a2f1e", cabelo: "#4a2f1e", pele: PELE.morena } as const;
const SALA = <><rect x={-60} y={-60} width={1300} height={560} fill="#fbe2ae" />{[140, 420, 700, 980].map((x) => <g key={x}><rect x={x - 34} y={-40} width={68} height={440} fill="#f0c98a" stroke={L} strokeWidth={4.5} /><path d={`M${x - 48} 20 L${x + 48} 20 M${x - 48} 40 L${x + 48} 40`} stroke="#4b9aa6" strokeWidth={12} /></g>)}<rect x={-60} y={300} width={1300} height={200} fill="#e2b578" stroke={L} strokeWidth={4.5} /></>;
const Tg: React.FC<{ x: number; y: number; txt: string; tam: number; s: number; rot?: number }> = ({ x, y, txt, tam, s, rot = -1.5 }) => <Placa x={x} y={y} w={txt.replace(/\*/g, "").length * tam * 0.5 + 70} linhas={[[txt, tam]]} s={s} rot={rot} />;

const cena = (a: number) => {
  const conv = suave(a, K.jo - 0.2, K.jo + 0.12) * (1 - suave(a, K.qz - 0.16, K.qz + 0.16)), ped = suave(a, K.com - 0.14, K.com + 0.22), turno = a < K.ja ? 0 : 1;
  const fala = (q: number) => (a > K.jo && turno === q ? 0.25 + 0.55 * Math.abs(s_(a * 13)) : 0);
  const n = Math.floor(k01(a, K.eu - 0.12, K.eu + 0.4) * 8.99), fim = K.eu + 0.45, dig = a > K.eu - 0.15 && a < fim;
  const ent = salta(a, K.ini, 0.36, 1.1), painel = a < K.qz ? 1200 * (1 - suave(a, K.jo - 0.2, K.jo + 0.12)) : -1200 * suave(a, K.qz - 0.16, K.qz + 0.16);
  const cx = lerp(700, 800, ped) + (a < K.jo + 0.2 ? -1100 : 1100) * conv, cy = lerp(890, 1000, ped) + 1300 * (1 - ent), cs = lerp(1.08, 0.86, ped);
  return <g>
    <FundoRaios a={a} cx={540} cy={860} />
    {conv > 0 && <g transform={`translate(${painel} 0)`}>
      <g transform="translate(-4 214) scale(0.93)">
        <Quadrinho id="k1" x={56} y={220} w={1060} h={372} rot={-0.6}>{SALA}
          <g filter="url(#t2)" transform={`translate(336 610) rotate(${-2 * s_(a * 5)}) scale(1.24)`}><Pessoa2 id="k1i" {...IRMAO} expr="triste" vira={0.4} piscar={pisca(a, 3)} maoD={[14, -190]} maoE={[-14, -190]} /></g>
          <g filter="url(#t2)" transform={`translate(160 596) rotate(${2 * s_(a * 5)}) scale(1.42)`}><Pessoa2 id="k1p" {...JUDA} expr={turno === 0 ? "clama" : "triste"} boca={fala(0)} vira={0.5} piscar={pisca(a, 2)} maoD={[70, -200 + 8 * s_(a * 9)]} maoE={[-24, -190]} /></g></Quadrinho>
        <Balao x={786} y={400} w={570} h={262} txt={["E SE JOSÉ", "*SE VINGAR?*"]} tam={108} ponta={[252, 446]} s={salta(a, K.jo + 0.05, 0.24)} rot={s_(a * 2) * 0.6} />
        <Tg x={220} y={580} txt="OS IRMÃOS" tam={60} s={salta(a, K.jo + 0.1)} rot={-3} />
        <Quadrinho id="k2" x={56} y={640} w={1060} h={384} rot={0.5} fundo="#dcebe4">{SALA}
          <g filter="url(#t2)" transform={`translate(868 600) rotate(${2 * s_(a * 4)}) scale(-1.42 1.42)`}><Pessoa2 id="k2p" {...JOSE_PRE} expr={turno === 1 ? "fala" : "chora"} boca={fala(1)} vira={0.45} lagrima={0.5} piscar={pisca(a, 5)} maoE={[-50, -150]} maoD={[100, -206 + 8 * s_(a * 6)]} /><GolaOuro /></g></Quadrinho>
        <Balao x={420} y={824} w={670} h={290} txt={["*NÃO TENHAM MEDO.*", "EU ESTOU NO", "LUGAR DE DEUS?"]} tam={78} ponta={[790, 844]} s={salta(a, K.ja, 0.24)} rot={-s_(a * 2) * 0.6} />
        <Tg x={950} y={1010} txt="JOSÉ" tam={60} s={salta(a, K.ja)} rot={2} />
      </g></g>}
    {a < K.jo && <Brilhos a={a} pts={[[400, 520, 34], [1010, 560, 30], [420, 1190, 26], [1000, 1330, 32]]} />}
    <Celular26 a={a} id="k3" x={cx} y={cy} s={cs} rot={1.5 + s_(a * 1.6) * 0.5} telas={[
      { t: 0, img: "biblioteca", alto: 1700, rol: (q) => lerp(64, 520, suave(q, K.ini + 0.35, K.jo)) }, { t: K.jo + 0.3, img: "quiz_ok", alto: 780, fixa: true }, { t: K.le, img: "sentir", alto: 780, fixa: true }, { t: K.to + 0.38, img: "medo", alto: 1500, rol: (q) => lerp(64, 520, suave(q, K.com + 0.35, K.com + 1.25)) }]} toques={[[K.to, 0.73, 0.73]]} />
    <Ov id="ko" a={a} x={lerp(lerp(215, 180, conv), 300, ped)} y={lerp(lerp(1425, 1450, conv), 1410, ped)} s={lerp(lerp(1.5, 0.98, conv), 1.85, ped)} expr={a > K.g || a < K.jo ? "ri" : dig ? "fala" : "feliz"} boca={dig ? 0.3 + 0.6 * Math.abs(s_(a * 14)) : 0} vira={ped > 0.5 ? 0.2 : 0.45} olho={[18, -20]} maoE={[-60, -96 + (dig ? 6 * s_(a * 26) : 0)]} maoD={ped > 0.5 ? [86, -150] : [84, -180 + 8 * s_(a * 6)]} pulo={pulo(a, K.ini + 0.15, 40) + pulo(a, K.qz, 26) + pulo(a, fim, 44)} />
    {ped > 0 && <Balao x={400} y={610} w={690} h={270} txt={[n ? "*" + "EU QUERO".slice(0, n) + "*" : "…"]} tam={168} ponta={[330, 880]} s={salta(a, K.com + 0.02, 0.24) * (1 + (a > fim ? 0.1 * Math.exp(-7 * (a - fim)) : 0))} rot={s_(a * 2) * 0.8} />}
  </g>;
};
const hud = (a: number) => <g>
  {a < K.ti ? <Tg x={540} y={300} txt="FIZ *PRA VOCÊ*" tam={118} s={salta(a, K.ini + 0.12, 0.24)} rot={1} /> : a < K.qz ? <Tg x={540} y={300} txt="NÃO É UMA BÍBLIA *COMUM*" tam={84} s={salta(a, K.ti, 0.24)} /> : a < K.le ? <Tg x={540} y={290} txt="TEM *QUIZ*" tam={118} s={salta(a, K.qz, 0.24)} rot={1} /> : a < K.com - 0.05 ? <Tg x={540} y={290} txt="LEITURA PRA *COMO VOCÊ TÁ*" tam={78} s={salta(a, K.le, 0.24)} /> : <Tg x={400} y={330} txt="COMENTA AQUI:" tam={104} s={salta(a, K.com, 0.24)} rot={-2} />}
  <Tg x={540} y={1520} txt="GÊNESIS É *DE GRAÇA*" tam={96} s={salta(a, K.g, 0.24)} rot={-1} />
</g>;
export const PLANO_CTA: Plano = { de: K.ini, xf: 0.2, cena, hud };
export const SFX_CTA: Sfx[] = [{ t: K.ini, sfx: "whoosh", forca: 0.35 }, { t: K.ini + 0.35, sfx: "ding", forca: 0.3 }, { t: K.jo + 0.05, sfx: "pop", forca: 0.35 }, { t: K.ja, sfx: "pop", forca: 0.35 }, { t: K.qz, sfx: "ding", forca: 0.35 }, { t: K.to, sfx: "pop", forca: 0.35 }, { t: K.com, sfx: "pop", forca: 0.35 }, { t: K.eu + 0.4, sfx: "tum", forca: 0.4 }];
