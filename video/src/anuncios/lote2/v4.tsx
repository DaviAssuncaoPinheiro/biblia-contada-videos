// Anúncio V4 "Por dentro" — mão segurando o celular com o site de verdade na tela (cenário gerado, tela gravada do site).
// Modelo: anúncios de "mão mostrando o material" (Bíblia Map, Saúde Sempre). Roteiro: episodios/anuncio-v4-por-dentro/roteiro.json.
import React from "react";
import { Img, OffthreadVideo, Sequence, staticFile } from "remotion";
import words from "../../../episodios/anuncio-v4-por-dentro/audio/words.json";
import type { Clipe } from "../../stories/01-site/comum";
import { Chamada, FIG, FPS, Legenda, Moldura, Oferta, SITE, Titulo, back, c01, clipe, f1, f3, mix, pop, quadros, suave, tempos, trechos } from "./comum";

export const TV4 = tempos(words);
export const QUADROS_V4 = quadros(TV4);
const { w, T } = TV4;
const TR = trechos(TV4.palavras);

// cenário: foto 1620×2902 com a tela recortada (x 510–1189, y 699–2176)
const FOTO = { w: 1620, h: 2902 }, TELA = { x: 505, y: 694, w: 690, h: 1488, barra: 66 };
const q = (s: number) => Math.round(s * FPS);

const CLIPES: Clipe[] = [
  clipe("marcos", 0, 0.9, 1.25),
  clipe("marcos", T.P1 - 0.06, 2.9, 0.85),
  clipe("leproso", T.P2 - 0.06, 0.1, 0.62),
  clipe("cartoes", T.C1 - 0.06, 0.2, 1),
  clipe("biblioteca", T.P3 - 0.06, 0, 1.0),
  clipe("mapa", w("P3", "mapa") - 0.12, 0.2, 1.2),
  clipe("linha", w("P3", "linha") - 0.1, 0, 1),
  clipe("quiz", w("P3", "quiz") - 0.28, 0.1, 1.2),
];

const Tela: React.FC<{ a: number }> = ({ a }) => (
  <div style={{ position: "absolute", left: TELA.x, top: TELA.y, width: TELA.w, height: TELA.h, overflow: "hidden", background: "#fdfdfd" }}>
    {CLIPES.map((c, i) => {
      const fim = CLIPES[i + 1]?.de ?? 1e9;
      if (a < c.de || a >= fim) return null;
      return (
        <Sequence key={i} from={q(c.de)} layout="none">
          <OffthreadVideo src={staticFile(`${c.pasta}/${c.arq}.mp4`)} muted trimBefore={q(c.ini ?? 0)} playbackRate={c.vel ?? 1} style={{ position: "absolute", left: 0, top: TELA.barra, width: TELA.w, height: (TELA.w * 1688) / 780 }} />
        </Sequence>
      );
    })}
    <div style={{ position: "absolute", left: 52, top: 20, fontFamily: FIG, fontWeight: 800, fontSize: 30, color: SITE.tinta }}>9:41</div>
  </div>
);

// ------------------------------------------------------------------ câmera (z, centro x, centro y em pixels da foto): a mão se aproxima para mostrar o detalhe
type P = { de: number; z: [number, number]; x: [number, number]; y: [number, number] };
const PL: P[] = [
  { de: 0, z: [0.9, 0.95], x: [848, 848], y: [1225, 1232] },
  { de: T.P1 - 0.06, z: [1.0, 1.03], x: [848, 848], y: [1262, 1275] },
  { de: w("P1", "rosto") - 0.1, z: [1.32, 1.38], x: [838, 832], y: [1612, 1618] },
  { de: T.P2 - 0.06, z: [1.02, 1.05], x: [848, 848], y: [1270, 1280] },
  { de: w("P2", "explicação") - 0.12, z: [1.36, 1.42], x: [848, 848], y: [1668, 1676] },
  { de: T.C1 - 0.06, z: [0.94, 0.98], x: [848, 848], y: [1300, 1305] },
  { de: T.P3 - 0.06, z: [1.0, 1.04], x: [848, 848], y: [1262, 1275] },
  { de: w("P3", "mapa") - 0.12, z: [1.1, 1.13], x: [848, 848], y: [1290, 1300] },
  { de: w("P3", "quiz") - 0.28, z: [1.1, 1.14], x: [848, 848], y: [1420, 1430] },
  { de: T.O1 - 0.06, z: [0.96, 1.0], x: [848, 848], y: [1400, 1390] },
];
const camera = (a: number) => {
  let i = 0; while (i + 1 < PL.length && PL[i + 1].de <= a) i++;
  const p = PL[i], ate = PL[i + 1]?.de ?? TV4.dur, k = c01((a - p.de) / (ate - p.de)), ant = PL[i - 1], e = ant ? suave(c01((a - p.de) / 0.34)) : 1;
  const v = (c: "z" | "x" | "y") => mix(ant ? ant[c][1] : p[c][0], mix(p[c][0], p[c][1], k), e);
  // leve tremor de mão segurando a câmera
  const hx = 5 * Math.sin(a * 1.7) + 3 * Math.sin(a * 3.1 + 1), hy = 6 * Math.sin(a * 1.3 + 2) + 3 * Math.sin(a * 2.7), rot = 0.45 * Math.sin(a * 1.1) + 0.2 * Math.sin(a * 2.3 + 1);
  return { z: v("z"), x: v("x") + hx, y: v("y") + hy, rot };
};

/** etiqueta curta no alto, uma por vez */
const Etiqueta: React.FC<{ a: number; t: number; ate: number; children: React.ReactNode; roxo?: boolean }> = ({ a, t, ate, children, roxo }) => {
  const k = pop(a, t, ate);
  if (k <= 0.001) return null;
  return <div style={{ position: "absolute", left: 540, top: 330, transform: `translate(-50%,-50%) scale(${f3(k)})`, background: roxo ? SITE.roxoBotao : "#fff", color: roxo ? "#fff" : SITE.tinta, borderRadius: 24, padding: "14px 34px 18px", fontFamily: FIG, fontWeight: 800, fontSize: 58, letterSpacing: -1.6, whiteSpace: "nowrap", textAlign: "center", lineHeight: 1.08, boxShadow: "0 14px 40px rgba(20,12,50,.28)" }}>{children}</div>;
};

export const AnuncioV4: React.FC<{ semAudio?: boolean; formato?: "9x16" | "4x5"; guia?: boolean }> = (p) => (
  <Moldura {...p} slug="v4">
    {(a) => {
      const c = camera(a), of = back(c01((a - T.O1 + 0.12) / 0.3));
      return (
        <>
          <div style={{ position: "absolute", left: 0, top: 0, width: FOTO.w, height: FOTO.h, transformOrigin: "0 0", transform: `translate(540px, 960px) rotate(${c.rot.toFixed(3)}deg) scale(${c.z.toFixed(4)}) translate(${f1(-c.x)}px, ${f1(-c.y)}px)`, filter: of > 0 ? `blur(${f1(9 * c01(of))}px) brightness(${(1 - 0.18 * c01(of)).toFixed(3)})` : undefined }}>
            <Tela a={a} />
            <Img src={staticFile("anuncios/lote2/mao.webp")} style={{ position: "absolute", left: 0, top: 0, width: FOTO.w, height: FOTO.h }} />
          </div>
          <Titulo a={a} t={0} ate={T.P1 - 0.06} linhas={["A Bíblia inteira", "explicada, no celular"]} tam={72} />
          <Etiqueta a={a} t={w("P1", "cenas") - 0.05} ate={w("P1", "rosto") - 0.12}>Cenas curtas</Etiqueta>
          <Etiqueta a={a} t={w("P1", "rosto") - 0.05} ate={T.P2 - 0.08}>O rosto de quem fala</Etiqueta>
          <Etiqueta a={a} t={T.P2 - 0.02} ate={w("P2", "A") - 0.05}>Por que tocar nele era tão forte?</Etiqueta>
          <Etiqueta a={a} t={w("P2", "A") + 0.02} ate={T.C1 - 0.08} roxo>Explicação logo ali</Etiqueta>
          <Etiqueta a={a} t={w("P3", "sessenta") - 0.05} ate={w("P3", "mapa") - 0.2}>66 livros</Etiqueta>
          <Etiqueta a={a} t={w("P3", "mapa") - 0.05} ate={w("P3", "linha") - 0.1}>Mapa</Etiqueta>
          <Etiqueta a={a} t={w("P3", "linha") - 0.05} ate={w("P3", "quiz") - 0.2}>Linha do tempo</Etiqueta>
          <Etiqueta a={a} t={w("P3", "quiz") - 0.1} ate={T.O1 - 0.12}>Quiz</Etiqueta>
          <Oferta a={a} t={TV4} />
          <Chamada a={a} t={T.C1 - 0.02} ate={T.P3 - 0.08} preco />
          <Chamada a={a} t={T.CTA - 0.02} y={1158} />
          <Legenda a={a} tr={TR} esconde={[[T.C1 - 0.1, T.P3 - 0.1], [w("P3", "Tem") - 0.1, T.O1 - 0.1], [T.CTA - 0.1, 99]]} />
        </>
      );
    }}
  </Moldura>
);
