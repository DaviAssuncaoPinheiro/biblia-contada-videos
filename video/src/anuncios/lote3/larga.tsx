// Lote 3 em 1.91:1 (1200×628): texto e preço à esquerda, prova à direita. PainelVideo = moldura dos vídeos (o quadrado do vídeo entra em x 572–1200).
import React from "react";
import { AbsoluteFill, Img } from "remotion";
import { C, Celular, Check, FIG, LON, Marca, arte, tela } from "./comum";
import { Boneco, Conta, Raios } from "./imagens";
const Faixa: React.FC<{ w?: number; y?: number }> = ({ w = 730, y = 424 }) => (
  <div style={{ position: "absolute", left: 0, top: y, width: w, height: 628 - y, boxSizing: "border-box", background: C.tinta, borderRadius: "0 44px 0 0", color: "#fff", fontFamily: FIG, display: "flex", alignItems: "center", gap: 34, padding: "0 20px 4px 44px", whiteSpace: "nowrap" }}>
    <div>
      <div style={{ display: "flex", alignItems: "flex-start" }}><span style={{ fontWeight: 900, fontSize: 46, letterSpacing: -1.5, marginTop: 3 }}>R$</span><span style={{ fontWeight: 900, fontSize: 124, letterSpacing: -6, lineHeight: 0.86, marginLeft: 4 }}>27</span></div>
      <div style={{ fontWeight: 800, fontSize: 35, letterSpacing: -0.8, color: C.amarelo, marginTop: 6 }}>uma vez só</div>
    </div>
    <div style={{ display: "flex", flexDirection: "column", gap: 11, fontWeight: 700, fontSize: 31, letterSpacing: -0.7 }}>{["66 livros explicados", "Mapa, linha do tempo e quiz", "7 dias de garantia"].map((t) => <div key={t} style={{ display: "flex", alignItems: "center", gap: 13 }}><Check s={35} cor={C.verm} />{t}</div>)}</div>
  </div>
);
const Tit: React.FC<{ y: number; tam: number; cor?: string; children: React.ReactNode }> = ({ y, tam, cor, children }) => <div style={{ position: "absolute", left: 44, top: y, fontSize: tam, lineHeight: 0.96, whiteSpace: "nowrap", color: cor }}>{children}</div>;
const fundo = (background: string): React.CSSProperties => ({ background, overflow: "hidden", color: C.tinta, fontFamily: LON });
const Tampa: React.FC<{ y: number; h: number; children?: React.ReactNode }> = ({ y, h, children }) => <div style={{ position: "absolute", left: 0, top: y, width: "100%", height: h, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>{children}</div>;

export const LargaI6: React.FC = () => (
  <AbsoluteFill style={fundo(C.fundo)}>
    <div style={{ position: "absolute", left: 730, top: 0, width: 470, height: 628, overflow: "hidden", borderLeft: `7px solid ${C.linha}` }}><Img src={arte("fundo-vale-de-ela.png")} style={{ position: "absolute", height: 660, left: -330, top: -16 }} /></div>
    <Celular x={772} y={30} w={330} h={600} src={tela("historia-jose-topo.png")} dy={112} borda={12} raio={50} semBase><Tampa y={0} h={62}><Marca tam={30} /></Tampa></Celular>
    <Boneco n="ovelha-anota" x={1036} y={388} h={240} />
    <Tit y={40} tam={92} cor={C.verm}>EM 2027</Tit>
    <Tit y={136} tam={95}>ENTENDA O QUE<br />VOCÊ LÊ NA BÍBLIA</Tit>
    <Faixa y={396} />
  </AbsoluteFill>
);
export const LargaI7: React.FC = () => (
  <AbsoluteFill style={fundo(C.mel)}>
    <Raios cx={600} cy={314} cor="#fbeac3" w={1200} />
    <Tit y={30} tam={134}>TRAVOU EM<br /><span style={{ color: C.verm }}>LEVÍTICO?</span></Tit>
    <div style={{ position: "absolute", left: 46, top: 300, fontFamily: FIG, fontWeight: 800, fontSize: 38, letterSpacing: -1, whiteSpace: "nowrap" }}>Os 66 livros explicados, cena por cena.</div>
    <Celular x={760} y={30} w={410} h={600} src={tela("levitico-bode-expiatorio.png")} dy={66} borda={13} raio={54} semBase><Tampa y={0} h={15} /><Tampa y={251} h={500} /></Celular>
    <div style={{ position: "absolute", left: 742, top: 312, width: 436, boxSizing: "border-box", background: "#fff", border: `7px solid ${C.linha}`, boxShadow: `0 9px 0 ${C.linha}`, borderRadius: 24, padding: "11px 14px 9px", transform: "rotate(-2deg)" }}><Img src={tela("recorte-bode-expiatorio.png")} style={{ width: "100%", display: "block" }} /></div>
    <Boneco n="bode" x={880} y={474} h={190} />
    <Faixa y={396} />
  </AbsoluteFill>
);
export const LargaI8: React.FC = () => (
  <AbsoluteFill style={fundo(C.verm)}>
    <Raios cx={600} cy={330} cor="#9d3d2f" w={1200} />
    <Tit y={42} tam={97} cor="#fff">BÍBLIA EXPLICADA<br /><span style={{ color: C.amarelo }}>SEM MENSALIDADE</span></Tit>
    <Celular x={300} y={272} w={380} h={600} src={tela("biblioteca.png")} rot={-3} borda={13} raio={58} />
    <Boneco n="ovelha-ri" x={70} y={276} h={346} />
    <div style={{ position: "absolute", left: 734, top: 16, width: 560, transformOrigin: "0 0", transform: "scale(0.79) rotate(1.5deg)", filter: `drop-shadow(0 12px 0 ${C.linha})` }}><Conta c /></div>
  </AbsoluteFill>
);
export const PainelVideo: React.FC = () => (
  <AbsoluteFill style={fundo(C.mel)}>
    <Raios cx={286} cy={300} cor="#fbeac3" w={1200} />
    <div style={{ position: "absolute", left: 0, top: 44, width: 565, display: "flex", justifyContent: "center" }}><Marca tam={52} /></div>
    <div style={{ position: "absolute", left: 0, top: 140, width: 565, textAlign: "center", fontSize: 92, lineHeight: 0.96, whiteSpace: "nowrap" }}>OS 66 LIVROS<br /><span style={{ color: C.verm }}>EXPLICADOS</span></div>
    <div style={{ position: "absolute", left: 0, top: 344, width: 565, height: 290, background: C.tinta, borderRadius: "44px 44px 0 0", color: "#fff", fontFamily: FIG, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 26, whiteSpace: "nowrap" }}><div style={{ display: "flex", alignItems: "flex-start" }}><span style={{ fontWeight: 900, fontSize: 56, letterSpacing: -2, marginTop: 4 }}>R$</span><span style={{ fontWeight: 900, fontSize: 158, letterSpacing: -8, lineHeight: 0.86, marginLeft: 4 }}>27</span></div><span style={{ fontWeight: 800, fontSize: 44, letterSpacing: -1, lineHeight: 1.05, color: C.amarelo }}>uma<br />vez só</span></div>
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 22, fontWeight: 700, fontSize: 36, letterSpacing: -0.8 }}><Check s={40} cor={C.verm} />7 dias de garantia</div>
    </div>
    <div style={{ position: "absolute", left: 565, top: 0, width: 640, height: 628, background: C.linha }} />
  </AbsoluteFill>
);
