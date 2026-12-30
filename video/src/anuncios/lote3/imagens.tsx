// Imagens do lote 3: I6 (2027), I7 (Levítico), I8 (sem mensalidade). Cada uma em 4:5, 9:16 e 1:1 (q = quadrado, usa as medidas compactas do 9:16).
// 9:16: título, prova e preço ficam entre y 270 e 1248; embaixo só desenho (os botões do Instagram cobrem essa parte).
import React from "react";
import { AbsoluteFill, Img } from "remotion";
import { C, Celular, Check, FIG, FaixaOferta, LON, Marca, arte, tela } from "./comum";
type F = { formato?: "9x16" | "4x5" | "1x1" };
export const Boneco: React.FC<{ n: string; x: number; y: number; h: number; flip?: boolean; rot?: number }> = ({ n, x, y, h, flip, rot = 0 }) => (
  <Img src={arte(n + ".png")} style={{ position: "absolute", left: x, top: y, height: h, transform: `${flip ? "scaleX(-1) " : ""}rotate(${rot}deg)` }} />
);
export const Raios: React.FC<{ cx: number; cy: number; cor: string; op?: number; w?: number }> = ({ cx, cy, cor, op = 1, w = 1080 }) => (
  <svg width={w} height={1920} style={{ position: "absolute", left: 0, top: 0, opacity: op }}>{Array.from({ length: 18 }, (_, i) => { const a = (i * Math.PI) / 9, b = a + Math.PI / 18, R = 2200; return <path key={i} fill={cor} d={`M${cx} ${cy}L${cx + R * Math.cos(a)} ${cy + R * Math.sin(a)}L${cx + R * Math.cos(b)} ${cy + R * Math.sin(b)}Z`} />; })}</svg>
);
const Rodape: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <div style={{ position: "absolute", left: 0, top: 1290, width: 1080, height: 630, overflow: "hidden", borderTop: `8px solid ${C.linha}` }}><Img src={arte("fundo-vale-de-ela.png")} style={{ position: "absolute", left: -20, top: -40, width: 1120 }} />{children}</div>
);

/** cabeçalho da tela com a marca grande o bastante para ler no feed */
const Topo: React.FC<{ h?: number }> = ({ h = 84 }) => <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: h, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box" }}><Marca tam={42} /></div>;

export const ImagemI6: React.FC<F> = ({ formato = "4x5" }) => {
  const v = formato === "9x16", q = formato === "1x1", preco = v ? 990 : q ? 812 : 1010, y0 = v ? 632 : q ? 366 : 478;
  return (
    <AbsoluteFill style={{ background: C.fundo, overflow: "hidden", color: C.tinta, fontFamily: LON }}>
      <div style={{ position: "absolute", left: 0, top: y0 - 10, width: 1080, height: 640, overflow: "hidden", borderTop: `8px solid ${C.linha}` }}><Img src={arte("cena-GEN-jose.png")} style={{ width: 1180, marginLeft: -50, marginTop: -20 }} /></div>
      <div style={{ position: "absolute", left: 0, width: 1080, top: v ? 266 : q ? 26 : 42, textAlign: "center", fontSize: v || q ? 104 : 128, lineHeight: 0.95, color: C.verm }}>EM 2027</div>
      <div style={{ position: "absolute", left: 0, width: 1080, top: v ? 368 : q ? 120 : 172, textAlign: "center", fontSize: v ? 126 : q ? 118 : 144, lineHeight: 0.96, whiteSpace: "nowrap" }}>ENTENDA O QUE<br />VOCÊ LÊ NA BÍBLIA</div>
      <Boneco n="jose-sorri" x={v || q ? 24 : 6} y={v ? 664 : q ? 392 : 520} h={v || q ? 580 : 700} />
      <Boneco n="ovelha-anota" x={v || q ? 768 : 744} y={v ? 690 : q ? 420 : 560} h={v || q ? 480 : 580} />
      <Celular x={300} y={y0} w={480} h={preco + 60 - y0} src={tela("historia-jose-topo.png")} dy={v ? 297 : q ? 232 : 139} semBase><Topo h={v || q ? 80 : 100} /></Celular>
      <FaixaOferta y={preco} fim={v ? 1300 : q ? 1080 : 1350} v={v || q} />
      {v && <Rodape><Boneco n="ovelha-feliz" x={400} y={90} h={470} /></Rodape>}
    </AbsoluteFill>
  );
};

const Etiq: React.FC<{ x: number; y: number; rot?: number; verm?: boolean; children: React.ReactNode }> = ({ x, y, rot = 0, verm, children }) => <div style={{ position: "absolute", left: x, top: y, transform: `rotate(${rot}deg)`, background: verm ? C.verm : "#fff", color: verm ? "#fff" : C.tinta, border: `6px solid ${C.linha}`, borderRadius: 18, padding: "4px 20px 8px", fontFamily: FIG, fontWeight: 800, fontSize: 40, letterSpacing: -1, whiteSpace: "nowrap" }}>{children}</div>;
export const ImagemI7: React.FC<F> = ({ formato = "4x5" }) => {
  const v = formato === "9x16", q = formato === "1x1", c = v || q, preco = v ? 990 : q ? 812 : 1010, y0 = v ? 490 : q ? 272 : 322;
  return (
    <AbsoluteFill style={{ background: C.mel, overflow: "hidden", color: C.tinta, fontFamily: LON }}>
      <Raios cx={540} cy={v ? 760 : q ? 540 : 640} cor="#fbeac3" />
      <div style={{ position: "absolute", left: 0, width: 1080, top: v ? 284 : q ? 40 : 54, textAlign: "center", fontSize: c ? 114 : 118, lineHeight: 0.95, whiteSpace: "nowrap" }}>TRAVOU EM <span style={{ color: C.verm }}>LEVÍTICO?</span></div>
      <div style={{ position: "absolute", left: 0, width: 1080, top: v ? 382 : q ? 150 : 184, textAlign: "center", fontFamily: FIG, fontWeight: 800, fontSize: 50, letterSpacing: -1.4, whiteSpace: "nowrap" }}>Os 66 livros explicados, cena por cena.</div>
      {/* texto bíblico real, em página corrida */}
      <div style={{ position: "absolute", left: c ? 66 : 34, top: y0 + 34, width: 440, height: preco - y0 + 60, transform: "rotate(-4deg)", background: "#fff", border: `7px solid ${C.linha}`, borderRadius: 26, overflow: "hidden" }}><Img src={tela("biblia-levitico-bodes.png")} style={{ width: 426, marginTop: c ? -235 : -130, display: "block", opacity: 0.72 }} /></div>
      <Celular x={c ? 462 : 456} y={y0} w={c ? 540 : 580} h={preco + 60 - y0} src={tela("levitico-bode-expiatorio.png")} dy={v ? 104 : q ? 90 : 29} semBase>{!c && <Topo />}{q && <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: 20, background: "#fff" }} />}<div style={{ position: "absolute", left: 0, top: v ? 318 : q ? 332 : 432, width: "100%", height: 500, background: "#fff" }} /></Celular>
      {/* o trecho da tela, ampliado (recorte da mesma captura) */}
      <div style={{ position: "absolute", left: c ? 500 : 474, top: v ? 830 : q ? 636 : 792, width: c ? 500 : 566, boxSizing: "border-box", background: "#fff", border: `8px solid ${C.linha}`, boxShadow: `0 11px 0 ${C.linha}`, borderRadius: 28, padding: "14px 18px 12px", transform: "rotate(-2deg)" }}><Img src={tela("recorte-bode-expiatorio.png")} style={{ width: "100%", display: "block" }} /></div>
      <Etiq x={c ? 84 : 58} y={y0 - 4} rot={-4}>O texto</Etiq><Etiq x={c ? 700 : 742} y={y0 - (v ? 38 : 54)} verm>A explicação</Etiq>
      <Boneco n="bode" x={c ? 84 : 40} y={v ? 786 : q ? 560 : 736} h={c ? 320 : 370} />
      <FaixaOferta y={preco} fim={v ? 1300 : q ? 1080 : 1350} v={c} />
      {v && <Rodape><Boneco n="bode" x={310} y={150} h={400} /></Rodape>}
    </AbsoluteFill>
  );
};

const Linha: React.FC<{ a: string; b: React.ReactNode; forte?: boolean }> = ({ a, b, forte }) => (
  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontWeight: forte ? 900 : 700, fontSize: 38, letterSpacing: -0.9, padding: "11px 0", borderBottom: `4px dashed ${C.pardo}`, whiteSpace: "nowrap" }}><span>{a}</span><span>{b}</span></div>
);
/** a conta: 560 de largura; c = versão compacta */
export const Conta: React.FC<{ c?: boolean }> = ({ c }) => {
  const R = 560;
  return (
      <>
        <div style={{ background: "#fff", borderRadius: "26px 26px 0 0", padding: c ? "26px 38px 14px" : "34px 38px 26px", fontFamily: FIG }}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: c ? 10 : 20 }}><Marca tam={48} /></div>
          <Linha a="66 livros explicados" b={<Check s={40} />} />
          <Linha a="Mapa e linha do tempo" b={<Check s={40} />} />
          <Linha a="Quem é quem e quiz" b={<Check s={40} />} />
          <Linha a="Mensalidade" b={<span style={{ color: C.verm }}>não tem</span>} forte />
          <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-start", marginTop: c ? 16 : 30 }}><span style={{ fontWeight: 900, fontSize: 84, letterSpacing: -3, marginTop: 8 }}>R$</span><span style={{ fontWeight: 900, fontSize: c ? 190 : 270, letterSpacing: -12, lineHeight: 0.86, marginLeft: 8 }}>27</span></div>
          <div style={{ textAlign: "center", marginTop: c ? 10 : 22 }}><span style={{ background: C.mel, borderRadius: 12, padding: "2px 18px 6px", fontWeight: 900, fontSize: 56, letterSpacing: -1.6 }}>uma vez só</span></div>
          <div style={{ textAlign: "center", fontWeight: 700, fontSize: 38, letterSpacing: -0.8, marginTop: c ? 12 : 22, color: C.certo }}>7 dias de garantia</div>
        </div>
        <svg width={R} height={28} style={{ display: "block" }}><path fill="#fff" d={`M0 0H${R}` + Array.from({ length: 20 }, (_, i) => `L${R - (i + 0.5) * (R / 20)} 26L${R - (i + 1) * (R / 20)} 0`).join("") + "Z"} /></svg>
      </>
  );
};
export const ImagemI8: React.FC<F> = ({ formato = "4x5" }) => {
  const v = formato === "9x16", q = formato === "1x1", c = v || q, y0 = v ? 508 : q ? 284 : 356;
  return (
    <AbsoluteFill style={{ background: C.verm, overflow: "hidden", color: C.tinta, fontFamily: LON }}>
      <Raios cx={540} cy={v ? 860 : q ? 540 : 760} cor="#9d3d2f" />
      <div style={{ position: "absolute", left: 0, width: 1080, top: v ? 276 : q ? 36 : 46, textAlign: "center", color: "#fff", fontSize: c ? 114 : 138, lineHeight: 0.95, whiteSpace: "nowrap" }}>BÍBLIA EXPLICADA<br /><span style={{ color: C.amarelo }}>SEM MENSALIDADE</span></div>
      <Celular x={c ? 70 : 46} y={y0 + 24} w={460} h={c ? 700 : 900} src={tela("biblioteca.png")} rot={-4} />
      {/* a conta: papel com borda serrilhada */}
      <div style={{ position: "absolute", left: c ? 448 : 470, top: y0, width: 560, transform: "rotate(2.5deg)", filter: `drop-shadow(0 12px 0 ${C.linha})` }}>
        <Conta c={c} />
      </div>
      {!v && <Boneco n="ovelha-ri" x={24} y={q ? 738 : 850} h={q ? 326 : 500} />}
      {v && <Rodape><Boneco n="ovelha-ri" x={390} y={80} h={480} /></Rodape>}
    </AbsoluteFill>
  );
};
