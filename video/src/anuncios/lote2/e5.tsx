// Imagem E5 "A Bíblia inteira explicada" — refeita da E2 com a arte do topo da página /conheca (continuidade anúncio → página).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { FIG, SERIF, SITE } from "./comum";
import { Check } from "../v1-57-quilos/site";

export const ImagemE5: React.FC<{ formato?: "9x16" | "4x5" }> = ({ formato = "4x5" }) => {
  const v = formato === "9x16";
  const y = v ? { t: 278, arte: 500, cel: 512, preco: 1030, fim: 1920 } : { t: 62, arte: 306, cel: 320, preco: 1010, fim: 1350 };
  const L = 1080, celL = 500, tela = celL - 32, celH = y.preco + 60 - y.cel, arteH = (L * 455) / 620;
  return (
    <AbsoluteFill style={{ background: "#f7f5fd", overflow: "hidden", fontFamily: FIG, color: SITE.tinta }}>
      <Img src={staticFile("anuncios/lote2/vale_de_ela.svg")} style={{ position: "absolute", left: 0, top: y.arte, width: L, height: arteH }} />
      <div style={{ position: "absolute", left: 0, width: L, top: y.t, textAlign: "center", lineHeight: 1.02 }}>
        <div style={{ fontWeight: 900, fontSize: 102, letterSpacing: -4.6 }}>A Bíblia inteira</div>
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 700, fontSize: 92, letterSpacing: -2.6, color: SITE.roxo, marginTop: 4 }}>explicada no celular</div>
      </div>
      {/* celular com a captura real */}
      <div style={{ position: "absolute", left: (L - celL) / 2, top: y.cel, width: celL, height: celH, overflow: "hidden" }}>
        <div style={{ boxSizing: "border-box", width: celL, height: celH + 200, border: "16px solid #271e3d", borderRadius: 74, background: "#fff", overflow: "hidden" }}>
          <Img src={staticFile("anuncios/lote2/e5_tela.png")} style={{ width: tela, display: "block" }} />
        </div>
      </div>
      {/* faixa da oferta */}
      <div style={{ position: "absolute", left: 0, top: y.preco, width: L, height: y.fim - y.preco, background: SITE.tinta, borderRadius: "56px 56px 0 0" }} />
      <div style={{ position: "absolute", left: 60, right: 60, top: y.preco + (v ? 26 : 58), color: "#fff", display: "flex", alignItems: "center", gap: v ? 56 : 48 }}>
        <div style={{ whiteSpace: "nowrap" }}>
          <div style={{ display: "flex", alignItems: "flex-start" }}><span style={{ fontWeight: 900, fontSize: 70, letterSpacing: -2, marginTop: 6 }}>R$</span><span style={{ fontWeight: 900, fontSize: v ? 176 : 206, letterSpacing: -9, lineHeight: 0.86, marginLeft: 6 }}>27</span></div>
          <div style={{ fontWeight: 800, fontSize: 46, letterSpacing: -1, color: "#ffd75e", marginTop: 10 }}>uma vez só</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: v ? 10 : 18, fontWeight: 700, fontSize: 44, letterSpacing: -1, whiteSpace: "nowrap" }}>
          {["66 livros explicados", "Mapa, linha do tempo e quiz", "7 dias de garantia"].map((t) => <div key={t} style={{ display: "flex", alignItems: "center", gap: 18 }}><Check s={v ? 46 : 50} />{t}</div>)}
        </div>
      </div>
      {/* 9:16: a parte de baixo costuma ficar sob os botões do Instagram, então só leva paisagem */}
      {v && <svg viewBox="0 0 1080 620" width={1080} height={620} style={{ position: "absolute", left: 0, top: 1300 }}>
        <circle cx="540" cy="330" r="230" fill="#ffce83" opacity={0.16} /><circle cx="540" cy="330" r="170" fill="#ffce83" />
        <path fill="#6951ba" d="M0 330L190 250L390 340L610 230L850 330L1080 240V620H0Z" /><path fill="#523c88" d="M0 400Q300 300 600 400T1080 380V620H0Z" /><path fill="#392862" d="M0 500Q320 430 640 500T1080 480V620H0Z" />
        {[[120, 90, 14], [300, 170, 9], [820, 120, 15], [980, 60, 9], [700, 40, 8]].map(([x, y, r], i) => <path key={i} transform={`translate(${x} ${y}) scale(${r})`} d="M0 -1.6Q.18 -.18 1.6 0Q.18 .18 0 1.6Q-.18 .18 -1.6 0Q-.18 -.18 0 -1.6Z" fill={i % 2 ? "#ffd75e" : "#b9b1da"} />)}
      </svg>}
    </AbsoluteFill>
  );
};
