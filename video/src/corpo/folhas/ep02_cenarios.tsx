// FOLHAS DOS CENÁRIOS NOVOS DO EP. 02 (lote C): sala de jantar, sala de estar, casa de máquinas (dele/dela),
// cabine de DJ do ciclo, palco do Glóbi (normal/raio-X), banheiro + MovCenarios (6 s passando pelos ambientes).
// Cada folha: montado com bonecos de referência (Glóbi de verdade + silhuetas tracejadas com a altura de cada
// personagem do ep. 02 na escala sugerida), mapa de coordenadas marcado (cruzes + rótulos), camadas separadas e notas.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, Cam, Camera, DefsCorpo, Em, FONTE, Pt, c01, camEntre, ir, piscar, respira } from "../base";
import { Cabecalho, FundoFolha, Notas, Paleta, Rotulo, Secao } from "../folha";
import { Quadro } from "../cenarios/comum";
import { CruzMapa } from "../cenarios/ep02kit";
import { Globi } from "../personagens/globi";
import { JANTAR, JantarFundo, JantarMesa } from "../cenarios/salaJantar";
import { BocaFornalha, ComidaEsteira, MAQ, MaquinasFrente, MaquinasFundo, Rede, esteiraPonto } from "../cenarios/casaMaquinas";
import type { Dono } from "../cenarios/casaMaquinas";
import { CAB, CabineFundo, MesaSom, TocaDiscos, diaSobAgulha, faderPonto, giraParaDia } from "../cenarios/cabineCiclo";
import { PALCO, Palco, PalcoFrente } from "../cenarios/palco";
import { BANHO, BanheiroFundo } from "../cenarios/banheiro";
import { ESTAR, EstarFrente, SalaEstarFundo, Sofa } from "../cenarios/salaEstar";

/* ================================================================== bonecos de referência */
/** silhueta tracejada de referência (pés na origem): altura h, rótulo. `sentado` encurta (corpo até o quadril). */
export const Boneco: React.FC<{ h: number; t: string; cor?: string; sentado?: boolean; deitado?: boolean }> = ({ h, t, cor = "#2f7fff", sentado, deitado }) => {
  const H = sentado ? h * 0.78 : h;
  const cab = h * 0.2, larg = h * 0.3;
  const corpo = sentado
    ? `M${-larg / 2} 0 L${-larg / 2} ${-H + cab * 2} Q0 ${-H + cab * 1.6} ${larg / 2} ${-H + cab * 2} L${larg / 2} ${-h * 0.25} L${larg * 0.9} ${-h * 0.25} L${larg * 0.9} 0 Z`
    : `M${-larg / 2} 0 L${-larg / 2} ${-H + cab * 2} Q0 ${-H + cab * 1.6} ${larg / 2} ${-H + cab * 2} L${larg / 2} 0 Z`;
  return (
    <g transform={deitado ? "rotate(-90)" : undefined}>
      <path d={corpo} fill={cor} fillOpacity={0.16} stroke={cor} strokeWidth={5} strokeDasharray="14 9" strokeLinejoin="round" />
      <circle cx={0} cy={-H + cab} r={cab} fill={cor} fillOpacity={0.16} stroke={cor} strokeWidth={5} strokeDasharray="14 9" />
      <path d={`M-26 0 L26 0`} stroke={cor} strokeWidth={6} strokeLinecap="round" />
      <text x={0} y={-H - 22} textAnchor="middle" fontFamily="Mon" fontWeight={800} fontSize={34} fill={cor} stroke="#fff" strokeWidth={9} paintOrder="stroke" transform={deitado ? `rotate(90 0 ${-H - 22})` : undefined}>{t}</text>
    </g>
  );
};

const Tela: React.FC<{ fundo?: string; children: React.ReactNode }> = ({ fundo = "#2a0c18", children }) => (
  <AbsoluteFill style={{ background: fundo }}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080"><DefsCorpo />{children}</svg>
  </AbsoluteFill>
);

/** layout padrão das folhas de cenário */
const FolhaCen: React.FC<{
  nome: string; papel: string; frase: string; cor: string; folha: string; fundo?: string; corFolha?: string;
  montado: React.ReactNode; rotMontado: string; mapa: React.ReactNode; rotMapa?: string;
  camadas: [string, React.ReactNode, string?][]; notas: string[]; paleta: [string, string][]; camMapa?: Cam; camMontado?: Cam;
}> = ({ nome, papel, frase, cor, folha, fundo = "#2a0c18", corFolha, montado, rotMontado, mapa, rotMapa = "mapa (mundo 1920x1080)", camadas, notas, paleta, camMapa, camMontado }) => (
  <FundoFolha cor={corFolha}>
    <Cabecalho nome={nome} papel={papel} frase={frase} cor={cor} folha={folha} />
    <Secao x={44} y={170} texto="montado + bonecos de referência" />
    <Quadro x={40} y={190} w={900} fundo={fundo} rotulo={rotMontado} cam={camMontado}>{montado}</Quadro>
    <Secao x={984} y={170} texto="mapa de coordenadas" />
    <Quadro x={980} y={190} w={900} fundo={fundo} rotulo={rotMapa} cam={camMapa}>{mapa}</Quadro>
    <Secao x={44} y={746} texto="camadas" />
    {camadas.map(([t, el, f], i) => (
      <g key={i}>
        <Quadro x={40 + i * 300} y={766} w={285} fundo={f ?? "#3b1424"}>{el}</Quadro>
        <Rotulo x={40 + i * 300 + 142} y={766 + 160 + 28} texto={t} tam={24} />
      </g>
    ))}
    <Notas x={40 + camadas.length * 300 + 10} y={740} w={1880 - (40 + camadas.length * 300 + 10) - 300} titulo="mapa / uso" linhas={notas} />
    <Paleta x={1600} y={770} cores={paleta} />
  </FundoFolha>
);

/** grade de fundo xadrez (camada isolada) */
const Xadrez: React.FC = () => <g opacity={0.35}>{Array.from({ length: 13 }, (_, k) => <rect key={k} x={-240 + k * 200} y={-160} width={100} height={1400} fill="#5a2a3a" />)}</g>;

/* ================================================================== JANTAR */
const montaJantar = (a: number, emPe = true, marcas = false) => {
  const J = JANTAR, s = J.escala;
  return (
    <g>
      <JantarFundo a={a} cadeiras={{ ele: true, ela: !emPe }} />
      <Em x={J.ele.x} y={J.ele.y} s={s}><Boneco h={400} t="ELE 400" sentado cor="#1f6f78" /></Em>
      {emPe ? <Em x={J.elaEmPe.x} y={J.elaEmPe.y} s={s}><Boneco h={360} t="ELA 360" cor="#ff5a3c" /></Em>
        : <Em x={J.elaSentada.x} y={J.elaSentada.y} s={s}><Boneco h={360} t="ELA 360" sentado cor="#ff5a3c" /></Em>}
      <JantarMesa a={a} />
      {[J.pratoEle1, J.pratoEle2, J.pratoEla].map(([px, py], i) => (
        <g key={i}>
          <ellipse cx={px} cy={py + 4} rx={i === 2 ? 70 : 92} ry={i === 2 ? 14 : 19} fill="#e8dccb" stroke={C.linha} strokeWidth={4} />
          <ellipse cx={px} cy={py} rx={i === 2 ? 70 : 92} ry={i === 2 ? 14 : 19} fill="#fffaf3" stroke={C.linha} strokeWidth={4} />
        </g>
      ))}
      <g transform={`translate(${J.celular.de[0]} ${J.celular.de[1]})`}><rect x={-34} y={-9} width={68} height={18} rx={6} fill="#2a2a3a" stroke={C.linha} strokeWidth={3} /></g>
      {marcas && <MarcasJantar />}
    </g>
  );
};
const MarcasJantar: React.FC = () => {
  const J = JANTAR;
  return (
    <g>
      <path d={`M${J.tampo.x0} ${J.tampo.yFrente} L${J.tampo.x1} ${J.tampo.yFrente}`} stroke="#ff2d55" strokeWidth={5} strokeDasharray="22 14" />
      <path d={`M${J.tampo.x0} ${J.barra} L${J.tampo.x1} ${J.barra}`} stroke="#2f7fff" strokeWidth={5} strokeDasharray="22 14" />
      <text x={J.tampo.x1 + 14} y={J.tampo.yFrente + 10} fontFamily="Mon" fontWeight={800} fontSize={30} fill="#ff2d55" stroke="#fff" strokeWidth={8} paintOrder="stroke">tampo {J.tampo.yFrente}</text>
      <text x={J.tampo.x1 + 14} y={J.barra + 12} fontFamily="Mon" fontWeight={800} fontSize={30} fill="#2f7fff" stroke="#fff" strokeWidth={8} paintOrder="stroke">barra {J.barra}</text>
      <CruzMapa x={J.ele.x} y={J.ele.y} t="ELE sentado" dy={50} />
      <CruzMapa x={J.elaSentada.x} y={J.elaSentada.y} t="ELA sentada" dy={50} />
      <CruzMapa x={J.elaEmPe.x} y={J.elaEmPe.y} t="ELA em pé" dx={-40} dy={12} anc="end" />
      <CruzMapa x={J.pratoEle1[0]} y={J.pratoEle1[1]} t="PRATO_ELE_1" dy={-36} tam={28} />
      <CruzMapa x={J.pratoEle2[0]} y={J.pratoEle2[1]} t="PRATO_ELE_2" dy={-70} tam={28} />
      <CruzMapa x={J.pratoEla[0]} y={J.pratoEla[1]} t="PRATO_ELA" dy={-36} tam={28} />
      <CruzMapa x={J.celular.de[0]} y={J.celular.de[1]} r={14} cor="#9b3dff" />
      <CruzMapa x={J.celular.ate[0]} y={J.celular.ate[1]} r={14} cor="#9b3dff" />
      <path d={`M${J.celular.de[0] - 30} ${J.celular.de[1] + 30} L${J.celular.ate[0] + 30} ${J.celular.ate[1] + 30}`} stroke="#9b3dff" strokeWidth={6} markerEnd="" strokeDasharray="16 10" />
      <path d={`M${J.celular.ate[0] + 50} ${J.celular.ate[1] + 18} L${J.celular.ate[0] + 30} ${J.celular.ate[1] + 30} L${J.celular.ate[0] + 50} ${J.celular.ate[1] + 42}`} stroke="#9b3dff" strokeWidth={6} fill="none" />
      <text x={(J.celular.de[0] + J.celular.ate[0]) / 2} y={J.celular.de[1] + 74} textAnchor="middle" fontFamily="Mon" fontWeight={800} fontSize={28} fill="#9b3dff" stroke="#fff" strokeWidth={8} paintOrder="stroke">CELULAR desliza</text>
      <CruzMapa x={J.lustre.bulbo[0]} y={J.lustre.bulbo[1]} t="lustre (bulbo)" dy={-130} />
    </g>
  );
};

export const FolhaJantar: React.FC = () => {
  const a = useCurrentFrame() / 30 + 1.2;
  const J = JANTAR;
  return (
    <FolhaCen nome="SALA DE JANTAR" papel="CENÁRIO NOVO · ep02 cenas 1 e 7 (gancho + envio)" frase="noite aconchegante: lustre quente balançando, cidade na janela" cor="#e0892a" folha="cenário · lote C" corFolha="#fff6ea" fundo="#fff0d2"
      montado={<g>{montaJantar(a, true)}<Em x={230} y={1075} s={0.85}><Globi expr="feliz" pisca={piscar(a, 2)} /></Em></g>} rotMontado="JantarFundo → ELE/ELA → JantarMesa → pratos/celular"
      mapa={<g>{montaJantar(a, false)}<rect x={-240} y={-160} width={2400} height={1400} fill="#fff" opacity={0.35} /><MarcasJantar /></g>}
      camadas={[["fundo (cadeiras on)", <JantarFundo key="f" a={a} />, "#fff0d2"], ["mesa (frente)", <g key="m"><Xadrez /><JantarMesa a={a} /></g>]]}
      notas={[
        `escala 1,15 · ELE (${J.ele.x},${J.ele.y}) · ELA sent. (${J.elaSentada.x},${J.elaSentada.y}) / em pé (${J.elaEmPe.x},${J.elaEmPe.y})`,
        `tampo: fundo y=${J.tampo.yFundo}, frente y=${J.tampo.yFrente}, x ${J.tampo.x0}–${J.tampo.x1} · barra toalha ${J.barra}`,
        `pratos: E1 (${J.pratoEle1.join(",")}) E2 (${J.pratoEle2.join(",")}) ELA (${J.pratoEla.join(",")})`,
        `celular: (${J.celular.de.join(",")}) → (${J.celular.ate.join(",")}) · lustrePonto(a)`,
        "props: luz 0…1, balanco, cadeiras {ele, ela}, centro",
      ]}
      paleta={[["parede", "#fff0d2"], ["listra", "#ffdfa6"], ["mostarda", "#f2b134"], ["lambri", "#e98a55"], ["madeira", "#b86a3c"]]} />
  );
};

/* ================================================================== ESTAR */
const montaEstar = (a: number, afunda = 0, frente = true, deitado = true) => {
  const E = ESTAR;
  return (
    <g>
      <SalaEstarFundo a={a} />
      <Sofa a={a} afunda={afunda} />
      {deitado
        ? <Em x={E.eleDeitado.x} y={E.eleDeitado.y} s={E.eleDeitado.s}><Boneco h={400} t="ELE 400" deitado cor="#1f6f78" /></Em>
        : <Em x={E.elaSentada.x} y={E.elaSentada.y} s={E.elaSentada.s}><Boneco h={360} t="ELA 360" sentado cor="#ff5a3c" /></Em>}
      {frente && <EstarFrente a={a} />}
    </g>
  );
};
const MarcasEstar: React.FC = () => {
  const E = ESTAR, S = E.sofa;
  return (
    <g>
      <path d={`M${S.int0} ${S.assento} L${S.int1} ${S.assento}`} stroke="#ff2d55" strokeWidth={5} strokeDasharray="22 14" />
      <text x={S.int1 + 130} y={S.assento + 10} fontFamily="Mon" fontWeight={800} fontSize={30} fill="#ff2d55" stroke="#fff" strokeWidth={8} paintOrder="stroke">assento {S.assento}</text>
      <path d={`M${S.x0 - 40} ${S.chao} L${S.x1 + 40} ${S.chao}`} stroke="#2f7fff" strokeWidth={5} strokeDasharray="22 14" />
      <text x={S.x1 + 50} y={S.chao + 10} fontFamily="Mon" fontWeight={800} fontSize={30} fill="#2f7fff" stroke="#fff" strokeWidth={8} paintOrder="stroke">chão {S.chao}</text>
      <CruzMapa x={E.eleDeitado.x} y={E.eleDeitado.y} t="pés ELE deitado (rot −90)" dy={-40} anc="end" />
      <CruzMapa x={E.queda.x} y={E.queda.y} t="queda (onde)" dy={60} />
      <CruzMapa x={E.elaSentada.x} y={E.elaSentada.y} t="ELA sentada" dy={-30} cor="#ff5a3c" />
      <CruzMapa x={E.eleSentado.x} y={E.eleSentado.y} t="ELE sentado" dy={-30} cor="#1f6f78" />
      <CruzMapa x={E.almofadaE[0]} y={E.almofadaE[1]} t="almofada E" dy={-70} tam={28} />
      <CruzMapa x={E.almofadaD[0]} y={E.almofadaD[1]} t="almofada D" dy={-70} tam={28} />
      <CruzMapa x={E.tv.x} y={E.tv.y} t="TV" dy={-150} />
      <CruzMapa x={E.luminaria[0]} y={E.luminaria[1]} t="luminária" dy={-80} />
    </g>
  );
};

export const FolhaEstar: React.FC = () => {
  const a = useCurrentFrame() / 30 + 1.4;
  const E = ESTAR;
  return (
    <FolhaCen nome="SALA DE ESTAR" papel="CENÁRIO NOVO · ep02 cenas 3 (sofá) e 6 (objeção)" frase="TV azul tremulando, luminária de arco, sofá de veludo que afunda" cor="#3d8a5a" folha="cenário · lote C" corFolha="#fff3ea" fundo="#ffd9bf"
      montado={<g>{montaEstar(a, 0.6)}<Em x={1250} y={1060} s={0.85}><Globi expr="surpresa" pisca={piscar(a, 3)} olhar={[-0.6, -0.2]} /></Em></g>} rotMontado="Fundo → Sofa(afunda .6) → ELE → EstarFrente"
      mapa={<g>{montaEstar(a, 0, false, false)}<rect x={-240} y={-160} width={2400} height={1400} fill="#fff" opacity={0.35} /><MarcasEstar /></g>}
      camadas={[["fundo (TV ligada)", <SalaEstarFundo key="f" a={a} />, "#ffd9bf"], ["sofá afunda 0", <g key="s0"><Xadrez /><Sofa a={a} /></g>], ["sofá afunda 1 + almofada voando", <g key="s1"><Xadrez /><Sofa a={a} afunda={1} onde={1000} almofadas={[{ dx: -40, dy: -260, rot: -50 }]} /></g>], ["frente (mesinha) · subida 320 só aqui", <g key="fr"><Xadrez /><g transform="translate(0 -320)"><EstarFrente a={a} /></g></g>]]}
      notas={[
        `escala 1,2 · chão ${E.sofa.chao}`,
        `assento y=${E.sofa.assento} (${E.sofa.int0}–${E.sofa.int1})`,
        `ELE deitado (${E.eleDeitado.x},${E.eleDeitado.y}) −90°`,
        `ELA sentada (${E.elaSentada.x},${E.elaSentada.y})`,
        `queda do ELE x=${E.queda.x}`,
        "Sofa: afunda 0…1, onde",
        "almofadas [{dx,dy,rot}]",
      ]}
      paleta={[["parede", "#ffd9bf"], ["veludo", "#5fa05a"], ["tapete", "#2a7f86"], ["TV", "#3aa0ff"], ["madeira", "#c98a52"]]} />
  );
};

/* ================================================================== CASA DE MÁQUINAS */
const montaMaq = (a: number, dono: Dono, fogo = 1, contador = 12480, bonecos = true) => {
  const lista = dono === "ele" ? MAQ.muques : MAQ.muquesEla;
  return (
    <g>
      <MaquinasFundo a={a} dono={dono} fogo={fogo} contador={contador} />
      <Rede a={a} carga={dono === "ele" ? 1 : 0.2} />
      {bonecos && lista.map((m, i) => <Em key={i} x={m.x} y={m.y} s={m.s}><Boneco h={320} t={i === 0 ? "MUQUE 320" : ""} cor="#ff3b3b" /></Em>)}
      {bonecos && dono === "ele" && <Em x={MAQ.rede.deitado[0] + 150} y={MAQ.rede.deitado[1] - 40} s={0.8}><Boneco h={320} t="" deitado cor="#ff3b3b" /></Em>}
      <MaquinasFrente a={a} dono={dono} fogo={fogo} />
    </g>
  );
};
const MarcasMaq: React.FC<{ dono: Dono }> = ({ dono }) => {
  const lista = dono === "ele" ? MAQ.muques : MAQ.muquesEla;
  return (
    <g>
      {lista.map((m, i) => <CruzMapa key={i} x={m.x} y={m.y} r={30} t={`M${i + 1}`} dy={-34} tam={56} />)}
      {[0, 0.25, 0.5, 0.75, 1].map((u) => { const [x, y] = esteiraPonto(u); return <CruzMapa key={u} x={x} y={y} r={20} cor="#9b3dff" t={`u${u.toString().replace(".", ",")}`} dy={-30} tam={44} />; })}
      <CruzMapa x={MAQ.fornalha.boca[0]} y={MAQ.fornalha.boca[1]} t="boca" dy={-140} tam={56} />
      <CruzMapa x={MAQ.rede.ganchoE[0]} y={MAQ.rede.ganchoE[1]} t="gancho E" dy={-60} cor="#2f7fff" tam={48} />
      <CruzMapa x={MAQ.rede.ganchoD[0]} y={MAQ.rede.ganchoD[1]} t="gancho D" dy={-60} cor="#2f7fff" tam={48} />
      <CruzMapa x={MAQ.rede.deitado[0]} y={MAQ.rede.deitado[1]} t="deita" dy={80} cor="#2f7fff" tam={48} />
      <CruzMapa x={MAQ.contador.x} y={MAQ.contador.y} t="contador" dy={-110} tam={52} />
      <CruzMapa x={MAQ.porta.x} y={MAQ.porta.y} t="porta" dy={-40} anc="end" tam={48} />
      <path d={`M-240 ${MAQ.chao} L2160 ${MAQ.chao}`} stroke="#2f7fff" strokeWidth={5} strokeDasharray="22 14" />
      <path d={`M${MAQ.passarela.x0} ${MAQ.passarela.y} L2160 ${MAQ.passarela.y}`} stroke="#2f7fff" strokeWidth={5} strokeDasharray="22 14" />
    </g>
  );
};

export const FolhaMaquinas: React.FC = () => {
  const a = useCurrentFrame() / 30 + 1.3;
  return (
    <FundoFolha cor="#fff1ea">
      <Cabecalho nome="CASA DE MÁQUINAS" papel="CENÁRIO NOVO · dentro DELE / DELA · ep02 cenas 3 e 6" frase="músculo é motor: fornalha, esteira de comida, contador de kcal" cor="#d0502a" folha="cenário · lote C" />
      <Secao x={44} y={170} texto="dono=&quot;ele&quot; · fogo 1 · 10 Muques" />
      <Quadro x={40} y={190} w={900} fundo="#4a160e" rotulo="MaquinasFundo → Rede → Muques → MaquinasFrente">{montaMaq(a, "ele", 1, 12480)}<Em x={1250} y={1075} s={0.8}><Globi expr="surpresa" pisca={piscar(a, 2)} olhar={[0.4, -0.5]} /></Em></Quadro>
      <Secao x={984} y={170} texto="dono=&quot;ela&quot; · fogo 0,5 · 5 Muques (mais vazio)" />
      <Quadro x={980} y={190} w={900} fundo="#3e1838" rotulo="mesma arquitetura, tom rosado/lilás">{montaMaq(a, "ela", 0.5, 8215)}</Quadro>
      <Secao x={44} y={736} texto="mapa (ele)" />
      <Quadro x={40} y={752} w={560} fundo="#4a160e">{montaMaq(a, "ele", 1, 12480, false)}<rect x={-240} y={-160} width={2400} height={1400} fill="#fff" opacity={0.3} /><MarcasMaq dono="ele" /></Quadro>
      <Secao x={620} y={736} texto="fogo" />
      {([[0, "fogo 0 (brasa)"], [0.6, "fogo 0,6"], [1.5, "fogo 1,5 (labareda)"]] as [number, string][]).map(([fg, t], i) => (
        <g key={i}>
          <Quadro x={620 + i * 205} y={752} w={195} h={170} fundo="#4a160e" cam={{ z: 3, x: 960, y: 600 }}><MaquinasFundo a={a} fogo={fg} itens={2} /></Quadro>
          <Rotulo x={620 + i * 205 + 97} y={950} texto={t} tam={22} />
        </g>
      ))}
      <Quadro x={620} y={962} w={195} h={100} fundo="#4a160e" cam={{ z: 3, x: 1600, y: 236 }}><MaquinasFundo a={a} contador={1999.6} itens={0} /></Quadro>
      <Quadro x={825} y={962} w={195} h={100} fundo="#4a160e" cam={{ z: 2.4, x: 1640, y: 760 }}><MaquinasFundo a={a} itens={0} /><Rede a={a} carga={1} /></Quadro>
      <Quadro x={1030} y={962} w={195} h={100} fundo="#3b1424" cam={{ z: 2.2, x: 700, y: 620 }}>{[0, 1, 2, 3].map((t) => <Em key={t} x={420 + t * 180} y={640} s={1.6}><ComidaEsteira tipo={t} /></Em>)}</Quadro>
      <Rotulo x={920} y={1080} texto="contador · rede · comidas da esteira" tam={20} />
      <Secao x={1250} y={736} texto="frente" />
      <Quadro x={1250} y={752} w={240} fundo="#3b1424"><Xadrez /><MaquinasFrente a={a} fogo={1} /><BocaFornalha a={a} /></Quadro>
      <Rotulo x={1370} y={915} texto="frente + BocaFornalha" tam={22} />
      <Notas x={1505} y={736} w={375} titulo="uso" linhas={[
        `chão y=${MAQ.chao} · passarela y=${MAQ.passarela.y}`,
        "esteiraPonto(u) → [x,y,ang]",
        "itens={0} + seus itens + Boca",
        "fogo 0…1,5 · contador kcal",
        "esteira = velocidade",
        "Muque escala 0,78–1,2",
      ]} />
    </FundoFolha>
  );
};

/* ================================================================== CABINE */
const montaCab = (a: number, o: { fome?: number; agua?: number; energia?: number; knob?: number; gira?: number; letreiro?: number; adipas?: boolean; baloes?: boolean } = {}) => (
  <g>
    <CabineFundo a={a} letreiro={o.letreiro ?? 1} />
    {o.baloes && [0, 1, 2].map((i) => { const x = CAB.cano.saida[0] - 160 - i * 330, y = CAB.cano.saida[1] - 60 - i * 70 + 14 * Math.sin(a * 1.5 + i); return <g key={i}><circle cx={x} cy={y} r={60} fill="#7fd8f5" fillOpacity={0.5} stroke="#2f7fff" strokeWidth={5} strokeDasharray="12 8" /><text x={x} y={y + 10} textAnchor="middle" fontFamily="Mon" fontWeight={800} fontSize={24} fill="#2f7fff">balão</text></g>; })}
    <Em x={CAB.estro.x} y={CAB.estro.y} s={CAB.estro.s}><Boneco h={220} t="ESTRO 220" cor="#ff3b9a" /></Em>
    <Em x={CAB.proge.x} y={CAB.proge.y} s={CAB.proge.s}><Boneco h={220} t="PROGE 220" cor="#8a3bff" /></Em>
    <MesaSom a={a} fome={o.fome} agua={o.agua} energia={o.energia} knob={o.knob} gira={o.gira ?? a * 30} />
    {o.adipas && CAB.adipas.map((p, i) => <Em key={i} x={p.x} y={p.y}><Boneco h={230} t={i === 2 ? "ADIPA 230" : ""} cor="#e0a000" /></Em>)}
  </g>
);
const MarcasCab: React.FC = () => (
  <g>
    <rect x={CAB.baloes.x0} y={CAB.baloes.y0} width={CAB.baloes.x1 - CAB.baloes.x0} height={CAB.baloes.y1 - CAB.baloes.y0} fill="#7fd8f5" fillOpacity={0.12} stroke="#2f7fff" strokeWidth={6} strokeDasharray="26 14" />
    <text x={CAB.baloes.x0 + 20} y={CAB.baloes.y0 + 50} fontFamily="Mon" fontWeight={800} fontSize={40} fill="#2f7fff" stroke="#fff" strokeWidth={10} paintOrder="stroke">área dos balões</text>
    <CruzMapa x={CAB.cano.saida[0]} y={CAB.cano.saida[1]} t="saída do cano" dy={-60} tam={42} />
    <CruzMapa x={CAB.estro.x} y={CAB.estro.y} t="ESTRO (pés)" dy={-20} tam={40} />
    <CruzMapa x={CAB.proge.x} y={CAB.proge.y} t="PROGE (pés)" dy={-20} dx={-40} anc="end" tam={40} />
    {(["fome", "agua", "energia"] as const).map((n) => { const [x, y] = faderPonto(n, 1); const [, y0] = faderPonto(n, 0); return <g key={n}><path d={`M${x} ${y} L${x} ${y0}`} stroke="#9b3dff" strokeWidth={8} /><CruzMapa x={x} y={y} r={14} cor="#9b3dff" /><CruzMapa x={x} y={y0} r={14} cor="#9b3dff" /></g>; })}
    <text x={960} y={560} textAnchor="middle" fontFamily="Mon" fontWeight={800} fontSize={34} fill="#9b3dff" stroke="#fff" strokeWidth={8} paintOrder="stroke">faderPonto(nome, 0…1)</text>
    <CruzMapa x={CAB.knob.x} y={CAB.knob.y} t="knob ÁGUA" dy={-70} dx={30} anc="start" tam={38} />
    <CruzMapa x={CAB.toca.x} y={CAB.toca.y} t="toca-discos" dy={-110} tam={38} />
    {CAB.adipas.map((p, i) => <CruzMapa key={i} x={p.x} y={p.y} t={`A${i + 1}`} dy={-24} tam={40} cor="#e08a00" />)}
    <CruzMapa x={CAB.adipasEntrada[0] + 200} y={CAB.adipasEntrada[1]} t="← entram" dy={-24} tam={36} cor="#e08a00" anc="start" />
    <CruzMapa x={CAB.letreiro.x} y={CAB.letreiro.y} t="letreiro" dy={110} tam={36} />
  </g>
);

export const FolhaCabine: React.FC = () => {
  const a = useCurrentFrame() / 30 + 0.8;
  return (
    <FundoFolha cor="#fbf0ff">
      <Cabecalho nome="CABINE DO CICLO" papel="CENÁRIO NOVO · dentro DELA · ep02 cena 5 (hormônios)" frase="a rádio interna dela: DJs Estro e Proge, disco-calendário, faders" cor="#a04ad0" folha="cenário · lote C" />
      <Secao x={44} y={170} texto="montado + bonecos (fome no talo, semana antes)" />
      <Quadro x={40} y={190} w={900} fundo={"#2a1238"} rotulo="CabineFundo → balões/DJs → MesaSom → Adipas">{montaCab(a, { fome: 1, agua: 0.7, energia: 0.3, knob: 0.8, gira: giraParaDia(24), baloes: true })}<Em x={1790} y={1080} s={0.8}><Globi expr="ri" pisca={piscar(a, 4)} /></Em></Quadro>
      <Secao x={984} y={170} texto="mapa de coordenadas" />
      <Quadro x={980} y={190} w={900} fundo={"#2a1238"}>{montaCab(a, { adipas: true })}<rect x={-240} y={-160} width={2400} height={1400} fill="#fff" opacity={0.3} /><MarcasCab /></Quadro>
      <Secao x={44} y={736} texto="disco-calendário (inclina 1)" />
      {[[0, "gira 0 (dia 6)"], [giraParaDia(25), "dia 25 · SEMANA ANTES"]].map(([g, t], i) => (
        <g key={i}>
          <Quadro x={40 + i * 250} y={752} w={240} h={240} fundo="#2a1238" cam={{ z: 3.6, x: 960, y: 540 }}><Em x={960} y={540}><TocaDiscos a={a} gira={g as number} /></Em></Quadro>
          <Rotulo x={40 + i * 250 + 120} y={1022} texto={t as string} tam={22} />
        </g>
      ))}
      <Secao x={550} y={736} texto="mesa: faders 0 / 0,5 / 1 · knob" />
      {[[0, 0, "tudo 0"], [0.5, 0.5, "0,5"], [1, 1, "FOME 1 (estoura)"]].map(([v, k, t], i) => (
        <g key={i}>
          <Quadro x={550 + i * 250} y={752} w={240} h={240} fundo="#2a1238" cam={{ z: 2.7, x: 1010, y: 760 }}><Xadrez /><MesaSom a={a} fome={i === 2 ? 1 : (v as number)} agua={v as number} energia={v as number} knob={k as number} gira={a * 20} /></Quadro>
          <Rotulo x={550 + i * 250 + 120} y={1022} texto={t as string} tam={22} />
        </g>
      ))}
      <Secao x={1310} y={736} texto="letreiro" />
      <Quadro x={1310} y={752} w={240} h={110} fundo="#2a1238" cam={{ z: 3, x: 960, y: 118 }}><CabineFundo a={a} letreiro={0} /></Quadro>
      <Quadro x={1310} y={872} w={240} h={110} fundo="#2a1238" cam={{ z: 3, x: 960, y: 118 }}><CabineFundo a={a} letreiro={1} /></Quadro>
      <Rotulo x={1430} y={1012} texto="letreiro 0 / 1" tam={22} />
      <Notas x={1570} y={736} w={310} titulo="uso" linhas={[
        "faderPonto(n, v)",
        "giraParaDia(d)",
        `diaSobAgulha(g)`,
        "batidaEm(a) 120bpm",
        `DJs s=${CAB.estro.s.toString().replace(".", ",")}, pés y=${CAB.estro.y}`,
        `dia sob agulha: ${diaSobAgulha(giraParaDia(25))}`,
      ]} />
    </FundoFolha>
  );
};

/* ================================================================== PALCO */
const montaPalco = (a: number, raiox = 0, holofote: Pt = [960, 900], bonecos = true) => (
  <g>
    <Palco a={a} raiox={raiox} holofote={holofote} />
    {bonecos && <Em x={PALCO.esquerda.x} y={PALCO.esquerda.y} s={PALCO.esquerda.s}><Boneco h={400} t="ELE 400" cor={raiox > 0.5 ? "#5ae8ff" : "#1f6f78"} /></Em>}
    {bonecos && <Em x={PALCO.direita.x} y={PALCO.direita.y} s={PALCO.direita.s}><Boneco h={360} t="ELA 360" cor={raiox > 0.5 ? "#5ae8ff" : "#ff5a3c"} /></Em>}
    {bonecos && <Em x={PALCO.globi.x} y={PALCO.globi.y} s={PALCO.globi.s}><Globi expr="fala" boca={0.4 + 0.3 * Math.sin(a * 12)} pisca={piscar(a, 6)} vira={-0.3} maoE={[-150, -230]} dedoE /></Em>}
    <PalcoFrente a={a} raiox={raiox} />
  </g>
);
const MarcasPalco: React.FC = () => (
  <g>
    <path d={`M-240 ${PALCO.chao} L2160 ${PALCO.chao}`} stroke="#2f7fff" strokeWidth={5} strokeDasharray="22 14" />
    <text x={20} y={PALCO.chao + 120} fontFamily="Mon" fontWeight={800} fontSize={62} fill="#2f7fff" stroke="#fff" strokeWidth={14} paintOrder="stroke">chão {PALCO.chao}</text>
    {([["esquerda", PALCO.esquerda], ["centro", PALCO.centro], ["direita", PALCO.direita]] as [string, { x: number; y: number }][]).map(([t, p]) => <CruzMapa key={t} x={p.x} y={p.y} t={t} dy={92} tam={66} r={30} />)}
    <CruzMapa x={PALCO.objEsquerda.x} y={PALCO.objEsquerda.y} t="obj E" dy={-44} dx={-40} anc="end" tam={58} cor="#9b3dff" />
    <CruzMapa x={PALCO.objDireita.x} y={PALCO.objDireita.y} t="obj D" dy={-44} dx={40} anc="start" tam={58} cor="#9b3dff" />
    <CruzMapa x={PALCO.globi.x} y={PALCO.globi.y} t="Glóbi" dy={-60} tam={62} r={30} />
    {PALCO.spots.map(([x, y], i) => <CruzMapa key={i} x={x} y={y} r={14} cor="#e08a00" />)}
    <path d={`M${PALCO.boca.x0} 200 L${PALCO.boca.x0} 1000 M${PALCO.boca.x1} 200 L${PALCO.boca.x1} 1000`} stroke="#ff2d55" strokeWidth={5} strokeDasharray="22 14" />
    <text x={960} y={250} textAnchor="middle" fontFamily="Mon" fontWeight={800} fontSize={60} fill="#ff2d55" stroke="#fff" strokeWidth={14} paintOrder="stroke">boca de cena x {PALCO.boca.x0}–{PALCO.boca.x1}</text>
  </g>
);

export const FolhaPalco: React.FC = () => {
  const a = useCurrentFrame() / 30 + 1.1;
  return (
    <FundoFolha cor="#fff0f2">
      <Cabecalho nome="PALCO DO GLÓBI" papel="CENÁRIO NOVO · estúdio de explicação · ep02 cenas 2, 4, 7" frase="normal: cortina de veludo e holofote · raiox: azul-petróleo com grade" cor="#8a1f3a" folha="cenário · lote C" />
      <Secao x={44} y={170} texto="modo normal (holofote em [960, 900])" />
      <Quadro x={40} y={190} w={900} fundo="#f6a9b4" rotulo="Palco → personagens → PalcoFrente (ribalta)">{montaPalco(a, 0)}</Quadro>
      <Secao x={984} y={170} texto="modo raiox" />
      <Quadro x={980} y={190} w={900} fundo="#0d3340" rotulo="mesmo espaço, silhuetas de raio-X">{montaPalco(a, 1)}</Quadro>
      <Secao x={44} y={736} texto="mapa" />
      <Quadro x={40} y={752} w={560} fundo="#f6a9b4">{montaPalco(a, 0, [960, 900], false)}<rect x={-240} y={-160} width={2400} height={1400} fill="#fff" opacity={0.3} /><MarcasPalco /></Quadro>
      <Secao x={620} y={736} texto="holofote [x, y] · transição raiox" />
      {([[[600, 890], 0, "holofote [600, 890]"], [[1320, 900], 0, "holofote [1320, 900]"], [[960, 900], 0.5, "raiox 0,5 (transição)"]] as [Pt, number, string][]).map(([h, r, t], i) => (
        <g key={i}>
          <Quadro x={620 + i * 300} y={752} w={285} fundo="#f6a9b4">{montaPalco(a, r, h, false)}</Quadro>
          <Rotulo x={620 + i * 300 + 142} y={942} texto={t} tam={22} />
        </g>
      ))}
      <Notas x={620} y={962} w={880} titulo="uso" linhas={[`pés: E (${PALCO.esquerda.x},${PALCO.esquerda.y}) C (${PALCO.centro.x},${PALCO.centro.y}) D (${PALCO.direita.x},${PALCO.direita.y}) · escala 1,1`]} />
      <Paleta x={1540} y={770} cores={[["veludo", "#8a1f3a"], ["fundo", "#f6a9b4"], ["ouro", "#ffc93c"], ["petróleo", "#0d3340"], ["ciano", "#5ae8ff"]]} />
    </FundoFolha>
  );
};

/* ================================================================== BANHEIRO */
const montaBanho = (a: number, bonecos = true) => (
  <g>
    <BanheiroFundo a={a} />
    <g transform={`translate(${BANHO.balanca.x} ${BANHO.balanca.y})`}>
      <rect x={-BANHO.balanca.larg / 2} y={-40} width={BANHO.balanca.larg} height={40} rx={16} fill="#fff" fillOpacity={0.5} stroke="#2f7fff" strokeWidth={5} strokeDasharray="14 9" />
      <text y={-12} textAnchor="middle" fontFamily="Mon" fontWeight={800} fontSize={22} fill="#2f7fff">balança</text>
    </g>
    {bonecos && <Em x={BANHO.ela.x} y={BANHO.ela.y} s={BANHO.ela.s}><Boneco h={360} t="ELA 360" cor="#ff5a3c" /></Em>}
    {bonecos && <Em x={BANHO.lado.x} y={BANHO.lado.y} s={BANHO.lado.s}><Globi expr="medo" pisca={piscar(a, 8)} olhar={[-0.8, -0.2]} /></Em>}
  </g>
);

export const FolhaBanheiro: React.FC = () => {
  const a = useCurrentFrame() / 30 + 1.6;
  const B = BANHO;
  return (
    <FolhaCen nome="BANHEIRO" papel="CENÁRIO NOVO · ep02 cena 5 (“a balança sobe”)" frase="azulejo metrô, espelho rosé com bilhete, box de gotinhas" cor="#7a8ad8" folha="cenário · lote C" corFolha="#f4f2ff" fundo="#efe2ff"
      montado={montaBanho(a)} rotMontado="BanheiroFundo → balança → ELA"
      mapa={<g>{montaBanho(a, false)}<rect x={-240} y={-160} width={2400} height={1400} fill="#fff" opacity={0.3} />
        <CruzMapa x={B.balanca.x} y={B.balanca.y} t="balança (apoio)" dy={70} tam={40} />
        <CruzMapa x={B.ela.x} y={B.ela.y} t="pés ELA" dy={-30} tam={40} cor="#ff5a3c" />
        <CruzMapa x={B.lado.x} y={B.lado.y} t="ao lado" dy={-30} tam={36} cor="#2f7fff" />
        <CruzMapa x={B.espelho.x} y={B.espelho.y} t="espelho" dy={-30} tam={36} />
        <CruzMapa x={B.pia.x} y={B.pia.y} t="pia" dy={-30} tam={36} />
        <path d={`M-240 ${B.chao} L2160 ${B.chao}`} stroke="#2f7fff" strokeWidth={5} strokeDasharray="22 14" />
      </g>}
      camadas={[["fundo (único)", <BanheiroFundo key="f" a={a} />, "#efe2ff"], ["close: pia + espelho", <g key="c"><BanheiroFundo a={a} /></g>, "#efe2ff"]]}
      notas={[
        `balança (${B.balanca.x},${B.balanca.y}) larg ${B.balanca.larg} · chão ${B.chao}`,
        `pés da ELA em cima (${B.ela.x},${B.ela.y}) · escala ${B.ela.s.toString().replace(".", ",")}`,
        `ao lado (${B.lado.x},${B.lado.y}) · espelho (${B.espelho.x},${B.espelho.y})`,
        "vida: gota da torneira, toalha, patinho, arandelas",
      ]}
      paleta={[["lilás", "#efe2ff"], ["azulejo", "#cfe6ff"], ["rosé", "#f3b6a0"], ["toalha", "#ff9ab4"], ["piso", "#eef2f8"]]} />
  );
};

/* ================================================================== MOV */
export const MovCenarios: React.FC = () => {
  const f = useCurrentFrame(), a = f / 30;
  const seg = Math.min(5, Math.floor(a)), t = a - seg;
  const push: Cam = camEntre(t, 0, 1, { z: 1.0, x: 960, y: 540 }, { z: 1.06, x: 960, y: 550 });
  const cenas: React.ReactNode[] = [
    montaJantar(a, true),
    montaEstar(a, seg === 1 ? Math.max(0, Math.sin(c01(t / 0.6) * Math.PI)) * Math.exp(-t) : 0),
    montaMaq(a, t < 0.5 ? "ele" : "ela", ir(t, 0, 1, 0.3, 1.5), 12000 + a * 400),
    montaCab(a, { fome: ir(t, 0.2, 0.5, 0.2, 1.05), agua: ir(t, 0.5, 0.8, 0.2, 0.8), energia: 0.5 + 0.2 * Math.sin(a * 3), knob: ir(t, 0.5, 0.9, 0.1, 0.9), gira: giraParaDia(ir(t, 0, 1, 12, 25)), letreiro: 1 }),
    montaPalco(a, t > 0.55 ? 1 : 0, [ir(t, 0, 1, 520, 1400), 900]),
    montaBanho(a),
  ];
  return (
    <Tela fundo="#2a0c18">
      <Camera cam={push}>{cenas[seg]}</Camera>
      <text x={40} y={70} fontFamily={FONTE.titulo} fontSize={46} fill="#fff" stroke={C.linha} strokeWidth={8} paintOrder="stroke">CENÁRIOS EP. 02 · vida ambiente</text>
    </Tela>
  );
};

// evita aviso de import não usado enquanto as folhas crescem
void [c01, ir, respira, FONTE];
export type { Pt };
