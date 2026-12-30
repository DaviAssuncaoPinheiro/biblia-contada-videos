// Anúncio V6 "Cinco minutos" — os 5 minutos do feed viram uma história da Bíblia no app (só telas reais).
// Roteiro: episodios/anuncio-v6-cinco-minutos/roteiro.json. Estrutura: mão segurando o celular (como o V4), visual do lote 3.
import React from "react";
import { Img, OffthreadVideo, Sequence, staticFile } from "remotion";
import words from "../../../episodios/anuncio-v6-cinco-minutos/audio/words.json";
import { C, Chamada, Check, FIG, FPS, LON, Legenda, Moldura, Oferta, Titulo, arte, back, c01, clipe, eo, f1, f3, mix, pop, quadros, suave, tela, tempos, trechos, type PropsAnuncio } from "./comum";

export const TV6 = tempos(words);
export const QUADROS_V6 = quadros(TV6);
const { w, T } = TV6;
// a legenda não deixa um "é" sozinho: junta com o trecho anterior do mesmo bloco
const TR = trechos(TV6.palavras).reduce<ReturnType<typeof trechos>>((l, t) => {
  const ant = l[l.length - 1];
  if (ant && t.toks.length === 1 && t.toks[0].txt.length < 2 && ant.toks[0].bloco === t.toks[0].bloco) l[l.length - 1] = { ...ant, toks: [...ant.toks, ...t.toks], ate: t.ate };
  else l.push(t);
  return l;
}, []);
const q = (s: number) => Math.round(s * FPS);

// cenário: foto 1620×2902 com a tela recortada; coordenadas "de tela" = px dentro de TELA (690 de largura)
const FOTO = { w: 1620, h: 2902 }, TELA = { x: 505, y: 694, w: 690, h: 1488, barra: 66 };

// ------------------------------------------------------------------ tempos dos planos
const FREIO = w("H1", "né"), APP = T.P1 - 0.08, CARTOES = w("P1", "cinco") + 0.12, CENAS = w("P1", "entende") - 0.06;
const QUEM = T.P2 - 0.1, TOQUE = w("P2", "Toca") + 0.2, FICHA = TOQUE + 0.3;
const QUIZ = T.P3 - 0.1, CERTO = w("P3", "ver"), BIB = T.P4 - 0.1, VOLTA = w("P4", "explicados") - 0.08;
const QUIZ_INI = 0.15, QUIZ_CLIQUE = 1.53; // segundo do toque dentro de v-quiz.mp4
const VEL_QUIZ = (QUIZ_CLIQUE - QUIZ_INI) / (CERTO - 0.12 - QUIZ);

// ------------------------------------------------------------------ feed genérico (nenhuma rede de verdade: só blocos de cor e barras cinza)
const CORES = [["#e58f6b", "#f3c9a5"], ["#7fa9c9", "#c9dfee"], ["#b9b4ad", "#dcd8d2"], ["#d9a9c0", "#f1dbe5"], ["#8fb58d", "#d3e4cc"], ["#c9b26a", "#efe2b4"], ["#9b94c4", "#d9d5ec"], ["#c4bfb8", "#e6e2dc"]];
const ALT = [430, 560, 360, 500, 620, 400, 540, 380], VAO = 28;
const PASSO = ALT.reduce((s, h) => s + h + VAO, 0);
/** posição da rolagem: em disparada até o "né?", aí trava e dá um tranco */
const V0 = 5200, rolagem = (a: number) => {
  if (a <= FREIO) return 1420 + V0 * a;
  const d = a - FREIO, base = 1420 + V0 * FREIO;
  return base + 130 * (1 - Math.exp(-d * 34)) - 46 * eo(c01((d - 0.08) / 0.26));
};
const Feed: React.FC<{ a: number }> = ({ a }) => {
  const y = rolagem(a), vel = (rolagem(a + 0.012) - rolagem(a - 0.012)) / 0.024, b = Math.min(20, Math.abs(vel) * 0.0036), tops: number[] = [];
  let s = 0; ALT.forEach((h) => { tops.push(s); s += h + VAO; });
  return (
    <div style={{ position: "absolute", inset: 0, background: "#eceae7" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><filter id="borraV6" x="-5%" y="-10%" width="110%" height="120%"><feGaussianBlur stdDeviation={`0 ${f1(b)}`} /></filter></svg>
      <div style={{ position: "absolute", inset: 0, filter: b > 0.4 ? "url(#borraV6)" : undefined }}>
        {[0, 1, 2].flatMap((v) => ALT.map((h, i) => {
          const top = tops[i] + v * PASSO - (y % PASSO), [c1, c2] = CORES[i];
          if (top > TELA.h + 60 || top + h < -60) return null;
          return (
            <div key={`${v}-${i}`} style={{ position: "absolute", left: 24, top, width: TELA.w - 48, height: h, borderRadius: 30, background: "#fff", overflow: "hidden" }}>
              <div style={{ position: "absolute", left: 0, top: 0, right: 0, height: h - 118, overflow: "hidden", background: `linear-gradient(${120 + i * 25}deg, ${c1}, ${c2})` }}>
                <div style={{ position: "absolute", left: `${12 + ((i * 23) % 50)}%`, top: "22%", width: 170, height: 170, borderRadius: i % 2 ? 90 : 34, background: "rgba(255,255,255,.42)" }} />
                <div style={{ position: "absolute", left: -40, right: -40, bottom: -90, height: 190, borderRadius: "50%", background: "rgba(60,40,30,.16)" }} />
              </div>
              <div style={{ position: "absolute", left: 30, bottom: 66, width: 330 + ((i * 53) % 190), height: 24, borderRadius: 12, background: "#c9c5bf" }} />
              <div style={{ position: "absolute", left: 30, bottom: 28, width: 200 + ((i * 71) % 170), height: 20, borderRadius: 10, background: "#dedbd6" }} />
            </div>
          );
        }))}
      </div>
    </div>
  );
};

// ------------------------------------------------------------------ o que aparece na tela do celular
type Item = { de: number; img?: string; arq?: string; ini?: number; vel?: number; topo?: number };
const ITENS: Item[] = [
  { de: APP, img: "historia-golias-topo.png" },
  { ...clipe("v-cartoes-davi", CARTOES, 0.75, 1.62) },
  { ...clipe("v-historia-davi", CENAS, 0.1, 1.5) },
  { de: QUEM, img: "quem-e-quem.png" },
  { de: FICHA, img: "personagem-golias.png" },
  { ...clipe("v-quiz", QUIZ, QUIZ_INI, VEL_QUIZ) },
  { ...clipe("v-biblioteca", BIB, 0.45, 1.28) },
];
const Tela: React.FC<{ a: number }> = ({ a }) => {
  const troca = suave(c01((a - APP) / 0.3)); // o app entra como a próxima rolagem do feed
  return (
    <div style={{ position: "absolute", left: TELA.x, top: TELA.y, width: TELA.w, height: TELA.h, overflow: "hidden", background: a < BIB ? "#fdfdfd" : C.fundo }}>
      {troca < 1 && <div style={{ position: "absolute", inset: 0, transform: `translateY(${f1(-troca * TELA.h)}px)` }}><Feed a={a} /></div>}
      {ITENS.map((c, i) => {
        if (a < c.de || a >= (ITENS[i + 1]?.de ?? 1e9)) return null;
        const st: React.CSSProperties = { position: "absolute", left: 0, top: TELA.barra, width: TELA.w, transform: i === 0 ? `translateY(${f1((1 - troca) * TELA.h)}px)` : undefined };
        if (c.img) return <Img key={i} src={tela(c.img)} style={st} />;
        return (
          <Sequence key={i} from={q(c.de)} layout="none">
            <OffthreadVideo src={tela(`${c.arq}.mp4`)} muted trimBefore={q(c.ini ?? 0)} playbackRate={c.vel ?? 1} style={{ ...st, height: (TELA.w * 1688) / 780 }} />
          </Sequence>
        );
      })}
      <div style={{ position: "absolute", left: 0, top: 0, width: TELA.w, height: TELA.barra, background: a < APP + 0.15 ? "#eceae7" : a < BIB ? "#fdfdfd" : C.fundo }} />
      {a > APP && <div style={{ position: "absolute", left: 52, top: 20, fontFamily: FIG, fontWeight: 800, fontSize: 30, color: C.tinta }}>9:41</div>}
      <Toque a={a} t={TOQUE} x={330} y={TELA.barra + 1086} />
      <Destaque a={a} />
    </div>
  );
};
/** círculo de toque (mesmo jeito do que aparece nas gravações do app) */
const Toque: React.FC<{ a: number; t: number; x: number; y: number }> = ({ a, t, x, y }) => {
  const vem = eo(c01((a - t + 0.42) / 0.36)), ap = c01((a - t) / 0.1), some = c01((a - t - 0.16) / 0.13);
  if (vem <= 0 || some >= 1) return null;
  const onda = c01((a - t) / 0.28);
  return (
    <>
      {ap > 0 && <div style={{ position: "absolute", left: 22, top: y - 72, width: TELA.w - 44, height: 144, background: C.mel, opacity: 0.55 * ap, mixBlendMode: "multiply" }} />}
      {ap > 0 && <div style={{ position: "absolute", left: x - 110 * onda - 40, top: y - 110 * onda - 40, width: 80 + 220 * onda, height: 80 + 220 * onda, boxSizing: "border-box", borderRadius: "50%", border: `7px solid ${C.verm}`, opacity: 1 - onda }} />}
      <div style={{ position: "absolute", left: x - 52, top: y - 52 + (1 - vem) * 210, width: 104, height: 104, boxSizing: "border-box", borderRadius: "50%", background: "rgba(143,52,39,.42)", border: `6px solid ${C.verm}`, opacity: vem * (1 - some), transform: `scale(${f3(1.12 - 0.26 * ap)})` }} />
    </>
  );
};
/** contorno desenhado em volta da resposta certa, quando ela fica verde */
const Destaque: React.FC<{ a: number }> = ({ a }) => {
  const t = CERTO + 0.36;
  if (a < t || a >= BIB) return null;
  const k = eo(c01((a - t) / 0.34));
  return (
    <>
      <svg width={TELA.w} height={400} style={{ position: "absolute", left: 0, top: 500 }}><rect x={62} y={42} width={566} height={166} rx={40} fill="none" stroke={C.ouro} strokeWidth={13} pathLength={1} strokeDasharray={`${f3(k)} 1`} strokeLinecap="round" /></svg>
      <div style={{ position: "absolute", left: 572, top: 500, transform: `scale(${f3(back(c01((a - t - 0.16) / 0.28)))})` }}><Check s={92} /></div>
    </>
  );
};

// ------------------------------------------------------------------ câmera: ponto da tela (sx, sy) que fica no ponto do vídeo (vx, vy), com zoom z
type P = { de: number; z: [number, number]; sx?: number; vx: [number, number]; sy: [number, number]; vy: [number, number]; corte?: boolean };
const PL: P[] = [
  { de: 0, z: [1.0, 1.06], vx: [412, 408], sy: [0, 0], vy: [500, 482] },
  { de: APP, z: [1.0, 1.03], vx: [540, 540], sy: [509, 509], vy: [392, 386] },
  { de: CARTOES, z: [1.12, 1.14], vx: [540, 540], sy: [446, 446], vy: [416, 408] },
  { de: CENAS, z: [1.3, 1.33], vx: [540, 540], sy: [190, 190], vy: [330, 326] },
  { de: QUEM, z: [1.22, 1.28], vx: [540, 540], sy: [360, 640], vy: [330, 330] },
  { de: FICHA, z: [1.1, 1.13], vx: [408, 404], sy: [292, 292], vy: [330, 330] },
  { de: QUIZ, z: [1.08, 1.11], vx: [540, 540], sy: [343, 343], vy: [345, 340] },
  { de: CERTO - 0.45, z: [1.23, 1.26], vx: [540, 540], sy: [560, 560], vy: [450, 446] },
  { de: BIB, z: [1.2, 1.24], vx: [540, 540], sy: [0, 0], vy: [486, 480] },
  { de: VOLTA, z: [0.82, 0.85], vx: [540, 540], sy: [0, 0], vy: [490, 484] },
  { de: T.O1 - 0.06, z: [0.92, 0.96], vx: [540, 540], sy: [0, 0], vy: [420, 410] },
];
const camera = (a: number) => {
  let i = 0; while (i + 1 < PL.length && PL[i + 1].de <= a) i++;
  const centro = (p: P, k: number) => {
    const m = (v: [number, number]) => mix(v[0], v[1], k), z = m(p.z);
    return { z, x: TELA.x + TELA.w / 2 - (m(p.vx) - 540) / z, y: TELA.y + m(p.sy) - (m(p.vy) - 960) / z };
  };
  const p = PL[i], ate = PL[i + 1]?.de ?? TV6.dur, b = centro(p, c01((a - p.de) / (ate - p.de))), ant = i ? centro(PL[i - 1], 1) : b, e = i ? suave(c01((a - p.de) / 0.34)) : 1;
  const tranco = a > FREIO && a < FREIO + 0.5 ? 16 * Math.exp(-(a - FREIO) * 11) * Math.sin((a - FREIO) * 46) : 0;
  const hx = 4 * Math.sin(a * 1.7) + 2 * Math.sin(a * 3.1 + 1), hy = 5 * Math.sin(a * 1.3 + 2) + 2 * Math.sin(a * 2.7), rot = 0.4 * Math.sin(a * 1.1) + 0.15 * Math.sin(a * 2.3 + 1);
  return { z: mix(ant.z, b.z, e), x: mix(ant.x, b.x, e) + hx, y: mix(ant.y, b.y, e) + hy - tranco, rot };
};

// ------------------------------------------------------------------ cronômetro: dispara até 5:00 no feed, volta a 0:00 e corre calmo na história
const minutos = (a: number) => {
  if (a <= FREIO) return 300 * (a / FREIO);
  if (a < APP) return 300;
  const rec = APP + 0.42;
  if (a < rec) return 300 * (1 - suave(c01((a - APP) / 0.4)));
  return 300 * c01((a - rec) / (QUEM - 0.35 - rec));
};
const Cronometro: React.FC<{ a: number }> = ({ a }) => {
  const some = c01((a - QUEM + 0.12) / 0.16);
  if (some >= 1) return null;
  const s = minutos(a), v = s / 300, ida = suave(c01((a - APP) / 0.42)), r = mix(178, 122, ida), cx = mix(832, 886, ida), cy = mix(880, 402, ida);
  const pulo = a > FREIO ? 1 + 0.12 * Math.exp(-(a - FREIO) * 7) * Math.cos((a - FREIO) * 20) * (1 - ida) : 1;
  const ang = v * Math.PI * 2, px = 100 + 78 * Math.sin(ang), py = 100 - 78 * Math.cos(ang), cheio = v > 0.9995;
  const fmt = `${Math.floor(s / 60 + 1e-6)}:${String(Math.floor((s + 1e-6) % 60)).padStart(2, "0")}`;
  return (
    <div style={{ position: "absolute", left: cx - r, top: cy - r, width: r * 2, height: r * 2, transform: `scale(${f3(pulo * (1 - some))})` }}>
      <svg viewBox="-6 -30 212 242" width={r * 2.12} height={r * 2.42} style={{ position: "absolute", left: -r * 0.06, top: -r * 0.3 }}>
        <rect x={84} y={-24} width={32} height={26} rx={7} fill={C.verm} stroke={C.linha} strokeWidth={6} />
        <circle cx={100} cy={107} r={99} fill={C.linha} />
        <circle cx={100} cy={100} r={96} fill={C.papel} stroke={C.linha} strokeWidth={8} />
        <circle cx={100} cy={100} r={78} fill="none" stroke={C.pardo} strokeWidth={14} />
        {cheio ? <circle cx={100} cy={100} r={78} fill="none" stroke={C.verm} strokeWidth={14} /> : v > 0.002 && <path d={`M100 22A78 78 0 ${v > 0.5 ? 1 : 0} 1 ${px.toFixed(2)} ${py.toFixed(2)}`} fill="none" stroke={C.verm} strokeWidth={14} strokeLinecap="round" />}
        <circle cx={px} cy={py} r={11} fill={C.ouro} stroke={C.linha} strokeWidth={5} />
        <text x={100} y={126} textAnchor="middle" fontFamily={LON} fontSize={74} fill={cheio ? C.verm : C.tinta}>{fmt}</text>
      </svg>
    </div>
  );
};

// ------------------------------------------------------------------ personagens como adesivos (contorno branco)
const ADESIVO = "drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(0 10px 14px rgba(43,29,23,.35))";
const Adesivo: React.FC<{ a: number; t: number; ate: number; n: string; x: number; base: number; h: number; rot?: number; fase?: number }> = ({ a, t, ate, n, x, base, h, rot = 0, fase = 0 }) => {
  const k = pop(a, t, ate, 0.32);
  if (k <= 0.001) return null;
  return <Img src={arte(`${n}.png`)} style={{ position: "absolute", left: x, top: base - h, height: h, transform: `translateX(-50%) rotate(${f3(rot + 1.4 * Math.sin((a - t) * 2.6 + fase))}deg) scale(${f3(k)})`, transformOrigin: "50% 100%", filter: ADESIVO }} />;
};
const Golias: React.FC<{ a: number }> = ({ a }) => {
  if (a < FICHA || a >= QUIZ + 0.1) return null;
  const k = back(c01((a - FICHA - 0.08) / 0.42)), sai = suave(c01((a - QUIZ + 0.12) / 0.2)), h = 1230;
  return <Img src={arte("golias.png")} style={{ position: "absolute", left: 508 + (1 - k) * 700 + sai * 800, top: 540, height: h, transformOrigin: "50% 100%", transform: `rotate(${f3(0.9 * Math.sin((a - FICHA) * 2.1))}deg) scale(${f3(1 + 0.012 * (a - FICHA))})`, filter: ADESIVO }} />;
};

export const AnuncioV6: React.FC<PropsAnuncio> = (p) => (
  <Moldura {...p} slug="v6">
    {(a) => {
      const c = camera(a), of = c01((a - T.O1 + 0.12) / 0.3), sai = T.O1 - 0.1;
      return (
        <>
          <div style={{ position: "absolute", left: 0, top: 0, width: FOTO.w, height: FOTO.h, transformOrigin: "0 0", transform: `translate(540px, 960px) rotate(${c.rot.toFixed(3)}deg) scale(${c.z.toFixed(4)}) translate(${f1(-c.x)}px, ${f1(-c.y)}px)`, filter: of > 0 ? `blur(${f1(9 * of)}px) brightness(${f3(1 - 0.16 * of)})` : undefined }}>
            <Tela a={a} />
            <Img src={staticFile("anuncios/lote2/mao.webp")} style={{ position: "absolute", left: 0, top: 0, width: FOTO.w, height: FOTO.h }} />
          </div>
          <Golias a={a} />
          <Titulo a={a} t={0} ate={APP} tam={208} y={280}>5 minutos</Titulo>
          <Cronometro a={a} />
          <Titulo a={a} t={w("P4", "sessenta") - 0.08} ate={sai} tam={128} y={280} fundo={C.mel}>66 livros</Titulo>
          <Adesivo a={a} t={VOLTA + 0.2} ate={sai} n="moises-tabuas" x={172} base={800} h={350} rot={-3} />
          <Adesivo a={a} t={VOLTA + 0.42} ate={sai} n="jesus" x={918} base={800} h={370} rot={3} fase={1} />
          <Adesivo a={a} t={VOLTA + 0.64} ate={sai} n="davi-funda" x={180} base={1128} h={320} rot={-2} fase={2} />
          <Adesivo a={a} t={VOLTA + 0.86} ate={sai} n="ester" x={912} base={1128} h={320} rot={2} fase={3} />
          <Oferta a={a} t={TV6} />
          <Chamada a={a} t={T.CTA - 0.02} y={1168} />
          <Legenda a={a} tr={TR} esconde={[[-1, w("H1", "Passa") - 0.06], [T.O1 - 0.1, 99]]} />
        </>
      );
    }}
  </Moldura>
);
