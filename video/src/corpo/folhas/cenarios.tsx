// Folhas de apresentação dos CENÁRIOS (estômago, sala de controle, cozinha) + teste de movimento do estômago.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, Cam, DefsCorpo, Em, FONTE, camEntre, ir, piscar, respira } from "../base";
import { Bucho } from "../personagens/bucho";
import { Gota } from "../personagens/gota";
import { EST, Estomago, EstomagoFrente, EstomagoFundo, EstomagoMeio, Esofago, EsofagoToboga, EsofagoTobogaFrente, LagoAcido, MedidorPH, Painel, Plataforma, TOBOGA_GRAUS, Torneira, alavancaPonta, ondaEm, tobogaPonto } from "../cenarios/estomago";
import { LuzAlerta, Monitor, Pulpito, SALA, SalaFrente, SalaFundo, Telao, TintaAlerta } from "../cenarios/salaControle";
import { COZ, CozinhaFundo, Mesa } from "../cenarios/cozinha";
import { Quadro } from "../cenarios/comum";
import { Cabecalho, FundoFolha, Notas, Paleta, Rotulo, Secao } from "../folha";
import { Miolo } from "../personagens/miolo";
import { TumTum } from "../personagens/tumtum";
import { Voce } from "../personagens/voce";

const Tela: React.FC<{ fundo?: string; children: React.ReactNode }> = ({ fundo = "#2a0c18", children }) => (
  <AbsoluteFill style={{ background: fundo }}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080"><DefsCorpo />{children}</svg>
  </AbsoluteFill>
);

/** quadro único do estômago montado, sem câmera (para conferir detalhe e tempo de render) */
export const CenEstomago: React.FC = () => {
  const a = useCurrentFrame() / 30 + 2;
  return (
    <Tela>
      <Estomago a={a} agitacao={0.4} alavanca={0} ph={7}
        noLago={<Em x={900} y={ondaEm(900, a) + 20}><Gota a={a} seed={2} pisca={piscar(a, 4)} /></Em>}
        naPlataforma={<Em x={EST.plataforma.bucho} y={EST.plataforma.y}><Bucho a={a} expr="feliz" pisca={piscar(a, 1)} s={[1, respira(a)]} /></Em>} />
    </Tela>
  );
};

/** MovEstomago (8 s): lago, bolhas, vapor, gotas escorrendo, esôfago abrindo, splash, alavanca puxada, pH despencando,
 *  torneiras jorrando, câmera com paralaxe. */
export const MovEstomago: React.FC = () => {
  const a = useCurrentFrame() / 30;
  const cam: Cam = a < 3.2 ? camEntre(a, 0, 3.2, { z: 1.12, x: 760, y: 470 }, { z: 1.05, x: 1050, y: 520 }) : camEntre(a, 3.2, 8, { z: 1.05, x: 1050, y: 520 }, { z: 1.2, x: 1250, y: 470 });
  const abre = a < 0.6 ? 0 : a < 1.2 ? ir(a, 0.6, 1.2, 0, 1) : ir(a, 2.2, 3, 1, 0);
  // alavanca: antecipação (empurra pra trás) → puxa → assenta
  const alavanca = a < 3.4 ? ir(a, 3.0, 3.4, 0, -0.12) : a < 3.7 ? ir(a, 3.4, 3.7, -0.12, 1.08) : ir(a, 3.7, 4.0, 1.08, 1);
  const jorro = ir(a, 3.8, 4.4, 0, 1);
  const ph = a < 4.2 ? 7 : ir(a, 4.2, 5.8, 7, 1.5, (x) => 1 - Math.pow(1 - x, 2)) + (a > 4.2 && a < 6 ? 0.25 * Math.sin(a * 30) * (6 - a) / 1.8 : 0);
  const agitacao = 0.3 + ir(a, 4, 5.5, 0, 0.6);
  const splash = [{ x: 560, t: 1.55, forca: 1 }];
  // algo caindo do esôfago (bolota de comida placeholder)
  const cai = a > 1.0 && a < 1.6 ? (a - 1.0) / 0.6 : -1;
  const kn = alavancaPonta(Math.max(0, Math.min(1, alavanca)));
  const bx = EST.plataforma.bucho;
  return (
    <Tela>
      <Estomago a={a} cam={cam} agitacao={agitacao} splash={splash} abre={abre} alavanca={alavanca} ph={ph} jorro={jorro}
        noLago={
          <g>
            {cai >= 0 && <circle cx={470 + 90 * cai} cy={300 + 520 * cai * cai} r={34} fill="#c98a4a" stroke={C.linha} strokeWidth={5} />}
            <Em x={980} y={ondaEm(980, a, EST.lago, agitacao, splash) + 26}><Gota a={a} seed={3} pisca={piscar(a, 7)} expr={a > 4 ? "ri" : "maroto"} /></Em>
            <Em x={760} y={ondaEm(760, a, EST.lago, agitacao, splash) + 40} s={0.8}><Gota a={a} seed={5} pisca={piscar(a, 9)} expr="feliz" /></Em>
          </g>
        }
        naPlataforma={
          <Em x={bx} y={EST.plataforma.y}>
            <Bucho a={a} expr={a > 3.3 && a < 4.2 ? "determinado" : a > 5 ? "maroto" : "feliz"} pisca={piscar(a, 1)} s={[1, respira(a)]}
              maoD={a > 2.6 && a < 4.6 ? [kn[0] - bx, kn[1] - EST.plataforma.y] : [140, -170]} fechaD={a > 2.6 && a < 4.6 ? 1 : 0.5} />
          </Em>
        } />
      <rect x={0} y={0} width={1920} height={1080} fill="url(#vinheta)" />
      <text x={50} y={80} fontFamily={FONTE.titulo} fontSize={52} fill={C.acido} stroke={C.linha} strokeWidth={8} paintOrder="stroke">ESTÔMAGO · teste de movimento</text>
    </Tela>
  );
};

/** quadro único da sala de controle (alerta laranja ligado) */
export const CenSala: React.FC = () => {
  const a = useCurrentFrame() / 30 + 1.3;
  return (
    <Tela fundo="#4b2a55">
      <SalaFundo a={a} alerta={1} corAlerta="laranja" />
      <Em x={SALA.pulpito.x} y={SALA.pulpito.y}><Miolo a={a} expr="bravo" megafone grito={0.8} pisca={piscar(a, 2)} /></Em>
      <Em x={SALA.tumtum.x} y={SALA.tumtum.y}><TumTum a={a} bate={a} expr="medo" treme={0.6} suor={0.6} pisca={piscar(a, 5)} /></Em>
      <SalaFrente a={a} />
      <TintaAlerta a={a} alerta={1} cor="laranja" />
    </Tela>
  );
};

/** quadro único da cozinha com o Você sentado */
export const CenCozinha: React.FC = () => {
  const a = useCurrentFrame() / 30 + 1;
  return (
    <Tela fundo="#ffe6c2">
      <CozinhaFundo a={a} />
      <Em x={COZ.voce.x} y={COZ.voce.y} s={COZ.voce.s}><Voce a={a} sentado hamburguer={1} expr="feliz" mastiga={0.6} pisca={piscar(a, 3)} /></Em>
      <Mesa a={a} />
    </Tela>
  );
};

/* ================================================================== FOLHAS */
const XADREZ = "#3b1424";
const Cela: React.FC<{ x: number; y: number; w: number; h: number; rotulo: string; cam: Cam; fundo?: string; children: React.ReactNode }> = ({ x, y, w, h, rotulo, cam, fundo = "#6a2238", children }) => (
  <g>
    <Quadro x={x} y={y} w={w} h={h} cam={cam} fundo={fundo}>{children}</Quadro>
    <Rotulo x={x + w / 2} y={y + h + 30} texto={rotulo} tam={26} />
  </g>
);

/** FolhaEstomago: cenário montado + camadas separadas + estados das props */
export const FolhaEstomago: React.FC = () => {
  const a = useCurrentFrame() / 30 + 2.2;
  const cw = 218, ch = 170, cy = 838;
  return (
    <FundoFolha>
      <Cabecalho nome="ESTÔMAGO" papel="CENÁRIO · “a caverna” · ep01 cenas 1, 2, 4–7" frase="carne rosa com pregas úmidas, lago de ácido que brilha, obra do Bucho" cor="#c9506a" folha="cenário 1/2 · montagem e props" />
      <Secao x={44} y={172} texto="montado (câmera padrão)" />
      <Quadro x={40} y={194} w={1090} rotulo="paralaxe: fundo 0,55 · meio/lago/plataforma 1 · frente 1,35">
        <Estomago a={a} agitacao={0.45} jorro={[0, 1, 0]} splash={[{ x: 820, t: a - 0.5 }]}
          noLago={<g><Em x={1000} y={ondaEm(1000, a) + 26}><Gota a={a} seed={3} pisca={piscar(a, 7)} /></Em><Em x={700} y={ondaEm(700, a) + 34} s={0.8}><Gota a={a} seed={5} expr="feliz" /></Em></g>}
          naPlataforma={<Em x={EST.plataforma.bucho} y={EST.plataforma.y}><Bucho a={a} expr="feliz" pisca={piscar(a, 1)} /></Em>} />
      </Quadro>
      <Secao x={1170} y={172} texto="camadas separadas" />
      {([
        ["1 · FUNDO (k 0,55)", <EstomagoFundo key="f" a={a} />],
        ["2 · MEIO (paredes, esôfago…)", <EstomagoMeio key="m" a={a} jorro={[1, 0, 0]} />],
        ["3 · LAGO + PLATAFORMA", <g key="l"><LagoAcido a={a} /><Plataforma a={a} /></g>],
        ["4 · FRENTE (desfocada, k 1,35)", <EstomagoFrente key="r" a={a} />],
      ] as [string, React.ReactNode][]).map(([t, el], i) => (
        <g key={i}>
          <Quadro x={1170 + (i % 2) * 360} y={194 + Math.floor(i / 2) * 252} w={345} fundo={i === 0 ? "#2a0c18" : XADREZ}>
            {i > 0 && <g opacity={0.25}>{Array.from({ length: 12 }, (_, k) => <rect key={k} x={-200 + k * 200} y={-200} width={100} height={1500} fill="#5a2a3a" />)}</g>}
            {el}
          </Quadro>
          <Rotulo x={1170 + (i % 2) * 360 + 172} y={194 + Math.floor(i / 2) * 252 + 222} texto={t} tam={24} />
        </g>
      ))}
      <Secao x={44} y={cy - 22} texto="props com estado" />
      {([
        ["alavanca 0", { z: 4.2, x: 1640, y: 430 }, <Painel key="p0" a={a} alavanca={0} />],
        ["alavanca 1 (puxada)", { z: 4.2, x: 1640, y: 430 }, <Painel key="p1" a={a} alavanca={1} />],
        ["pH 7 (neutro)", { z: 4.6, x: 1760, y: 252 }, <MedidorPH key="m0" a={a} ph={7} />],
        ["pH 1,5 (alarme)", { z: 4.6, x: 1760, y: 252 }, <MedidorPH key="m1" a={a} ph={1.5} />],
        ["torneira fechada", { z: 2.6, x: 440, y: 650 }, <Torneira key="t0" a={a} {...EST.torneiras[0]} jorro={0} />],
        ["torneira jorrando", { z: 2.6, x: 440, y: 650 }, <Torneira key="t1" a={a} {...EST.torneiras[0]} jorro={1} />],
        ["esôfago fechado", { z: 2.9, x: 420, y: 190 }, <Esofago key="e0" a={a} abre={0} />],
        ["esôfago aberto", { z: 2.9, x: 420, y: 190 }, <Esofago key="e1" a={a} abre={1} />],
      ] as [string, Cam, React.ReactNode][]).map(([t, cam, el], i) => (
        <Cela key={i} x={44 + i * (cw + 11)} y={cy} w={cw} h={ch} rotulo={t} cam={cam}>{el}</Cela>
      ))}
    </FundoFolha>
  );
};

/** FolhaToboga: esôfago como tobogã (cena 4) + mapa de coordenadas do estômago */
export const FolhaToboga: React.FC = () => {
  const a = useCurrentFrame() / 30 + 1;
  const comida = [0.18, 0.42, 0.66].map((u, i) => {
    const uu = (u + a * 0.05) % 1, [x, y] = tobogaPonto(uu, (i - 1) * 0.4);
    return <g key={i} transform={`translate(${x} ${y}) rotate(${TOBOGA_GRAUS * 0.4})`}><ellipse cx={0} cy={-34} rx={70} ry={38} fill={["#d9a05a", "#8fd16a", C.amarelo][i]} stroke={C.linha} strokeWidth={5} /></g>;
  });
  return (
    <FundoFolha>
      <Cabecalho nome="ESÔFAGO" papel="CENÁRIO · tobogã de carne (cena 4) + mapa do estômago" frase="comida desce pela calha; anéis passam POR CIMA (camada da frente)" cor="#c9506a" folha="cenário 2/2 · tobogã e coordenadas" />
      <Secao x={44} y={172} texto="tobogã montado (comida = placeholders)" />
      <Quadro x={40} y={194} w={1090} rotulo="EsofagoToboga → comida (tobogaPonto) → EsofagoTobogaFrente">
        <EsofagoToboga a={a} />
        {comida}
        <EsofagoTobogaFrente a={a} />
      </Quadro>
      <Secao x={1170} y={172} texto="camadas" />
      <Quadro x={1170} y={194} w={345} fundo="#2a0c18"><EsofagoToboga a={a} /></Quadro>
      <Rotulo x={1342} y={416} texto="fundo + calha" tam={24} />
      <Quadro x={1530} y={194} w={345} fundo={XADREZ}><EsofagoTobogaFrente a={a} /></Quadro>
      <Rotulo x={1702} y={416} texto="frente (borda + anéis)" tam={24} />
      <Notas x={1170} y={450} w={705} titulo="tobogã" linhas={[
        "tobogaPonto(u, lado): u 0 topo … 1 fim, lado −1…1",
        `inclinação ${TOBOGA_GRAUS.toFixed(1).replace(".", ",")}° (TOBOGA_GRAUS) · vel = peristalse`,
        "pés da comida no ponto; gire ~0,4× o ângulo",
      ]} />
      <Secao x={44} y={862} texto="mapa do estômago (EST, mundo 1920x1080)" />
      <Quadro x={40} y={884} w={330} rotulo="">
        <Estomago a={a} frente={false} />
        <g fill="none" stroke="#fff" strokeWidth={10}>
          <circle cx={EST.esofago.x} cy={EST.esofago.y} r={60} />
          <rect x={EST.plataforma.x0} y={EST.plataforma.y - 20} width={EST.plataforma.x1 - EST.plataforma.x0} height={40} />
          <circle cx={EST.ph.x} cy={EST.ph.y} r={EST.ph.r} />
          <path d={`M-100 ${EST.lago} L2000 ${EST.lago}`} strokeDasharray="40 20" />
          <rect x={EST.livre.x0} y={300} width={EST.livre.x1 - EST.livre.x0} height={520} strokeDasharray="30 20" />
        </g>
      </Quadro>
      <Notas x={400} y={870} w={1475} titulo="coordenadas úteis" linhas={[
        `lago y=${EST.lago} · esôfago (${EST.esofago.x}, ${EST.esofago.y}) · plataforma ${EST.plataforma.x0}–${EST.plataforma.x1}, pés em y=${EST.plataforma.y} (Bucho x=${EST.plataforma.bucho})`,
        `pivô da alavanca (${EST.painel.pivo.join(", ")}) · bola: alavancaPonta(v) · pH (${EST.ph.x}, ${EST.ph.y}) r=${EST.ph.r} · piloro (${EST.piloro.x}, ${EST.piloro.y}) · livre x ${EST.livre.x0}–${EST.livre.x1}`,
      ]} />
    </FundoFolha>
  );
};

/** FolhaSala: sala de controle montada + camadas + telão, giroflex, monitores e púlpito */
export const FolhaSala: React.FC = () => {
  const a = useCurrentFrame() / 30 + 1.3;
  const telaAlmoco = (
    <g>
      <rect width={760} height={370} fill="#ffd36a" />
      <circle cx={380} cy={200} r={150} fill="#ffb347" />
      <g transform="translate(380 220)">
        <path d="M-150 -20 C-150 -110 150 -110 150 -20 Z" fill="#e0a050" stroke={C.linha} strokeWidth={8} />
        <rect x={-160} y={-24} width={320} height={26} rx={12} fill="#6cbf55" stroke={C.linha} strokeWidth={6} />
        <rect x={-150} y={0} width={300} height={34} rx={16} fill="#7a3a1e" stroke={C.linha} strokeWidth={6} />
        <path d="M-150 40 L150 40 C150 80 -150 80 -150 40 Z" fill="#e0a050" stroke={C.linha} strokeWidth={8} />
      </g>
      <text x={380} y={60} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={54} fill={C.verm} stroke={C.linha} strokeWidth={8} paintOrder="stroke">ALMOÇO À VISTA!</text>
    </g>
  );
  return (
    <FundoFolha cor="#f4ecf8">
      <Cabecalho nome="SALA DE CONTROLE" papel="CENÁRIO · dentro da cabeça · cenas 3 e 5" frase="parede cor de cérebro, telão, consoles, giroflex" cor="#9b6bd0" folha="cenário · montagem e props" />
      <Secao x={44} y={172} texto="montado (alerta laranja)" />
      <Quadro x={40} y={194} w={1090} fundo="#4b2a55" rotulo="SalaFundo → Miolo/Tum-Tum → SalaFrente → TintaAlerta">
        <SalaFundo a={a} alerta={1} corAlerta="laranja" tela={telaAlmoco} />
        <Em x={SALA.pulpito.x} y={SALA.pulpito.y}><Miolo a={a} expr="bravo" megafone grito={0.8} pisca={piscar(a, 2)} /></Em>
        <Em x={SALA.tumtum.x} y={SALA.tumtum.y}><TumTum a={a} bate={a} expr="medo" treme={0.6} suor={0.6} /></Em>
        <SalaFrente a={a} />
        <TintaAlerta a={a} alerta={1} cor="laranja" />
      </Quadro>
      <Secao x={1170} y={172} texto="camadas" />
      <Quadro x={1170} y={194} w={345} fundo="#4b2a55"><SalaFundo a={a} /></Quadro>
      <Rotulo x={1342} y={416} texto="fundo (alerta 0)" tam={24} />
      <Quadro x={1530} y={194} w={345} fundo="#2a1a30"><SalaFrente a={a} /></Quadro>
      <Rotulo x={1702} y={416} texto="frente (púlpito + console)" tam={24} />
      <Secao x={1170} y={466} texto="giroflex" />
      {([[0, "vermelho", "apagado"], [1, "laranja", "laranja"], [1, "vermelho", "vermelho"]] as [number, "vermelho" | "laranja", string][]).map(([al, cor, t], i) => (
        <Cela key={i} x={1170 + i * 238} y={488} w={225} h={150} rotulo={t} cam={{ z: 4, x: 960, y: 60 }} fundo="#e3a3c6"><LuzAlerta a={a + i * 0.2} alerta={al} cor={cor} /></Cela>
      ))}
      <Secao x={1170} y={704} texto="púlpito" />
      <Cela x={1170} y={726} w={300} h={180} rotulo="Miolo atrás · topo y=830" cam={{ z: 3.6, x: 730, y: 880 }} fundo="#7c5a92"><Pulpito a={a} /></Cela>
      <Notas x={1500} y={704} w={375} titulo="coordenadas" linhas={[`telão ${SALA.telao.x},${SALA.telao.y} ${SALA.telao.w}x${SALA.telao.h}`, `púlpito pés (${SALA.pulpito.x}, ${SALA.pulpito.y})`, `Tum-Tum (${SALA.tumtum.x}, ${SALA.tumtum.y})`, `chão y=${SALA.chao}`]} />
      <Secao x={44} y={880} texto="telão e monitores" />
      <Cela x={44} y={902} w={250} h={140} rotulo="telão ligando" cam={{ z: 2.2, x: 960, y: 383 }} fundo="#4b2a55"><Telao a={a} ligado={0.35} /></Cela>
      <Cela x={310} y={902} w={250} h={140} rotulo="telão com chiado" cam={{ z: 2.2, x: 960, y: 383 }} fundo="#4b2a55"><Telao a={a} chiado={0.8} /></Cela>
      {(["ecg", "radar", "barras", "ph"] as const).map((t, i) => (
        <Cela key={t} x={576 + i * 140} y={902} w={128} h={140} rotulo={t} cam={{ z: 5.4, x: 160, y: 120 }} fundo="#4b2a55"><Monitor a={a} x={20} y={30} w={280} h={180} tipo={t} seed={i + 1} /></Cela>
      ))}
    </FundoFolha>
  );
};

/** FolhaCozinha: cozinha montada com o Você + fundo + mesa com guia de altura */
export const FolhaCozinha: React.FC = () => {
  const a = useCurrentFrame() / 30 + 1;
  const { x, y, s } = COZ.voce;
  return (
    <FundoFolha cor="#fff6ea">
      <Cabecalho nome="COZINHA" papel="CENÁRIO · mundo de fora · cena 8" frase="lanchonete quente e clara — contraste com o “dentro” do corpo" cor={C.laranja} folha="cenário · montagem" />
      <Secao x={44} y={172} texto="montado (Você sentado, escala 1,5)" />
      <Quadro x={40} y={194} w={1090} fundo="#ffe6c2" rotulo="CozinhaFundo → Voce (sentado) → Mesa">
        <CozinhaFundo a={a} />
        <Em x={x} y={y} s={s}><Voce a={a} sentado hamburguer={1} expr="feliz" mastiga={0.6} pisca={piscar(a, 3)} /></Em>
        <Mesa a={a} />
      </Quadro>
      <Secao x={1170} y={172} texto="camadas" />
      <Quadro x={1170} y={194} w={345} fundo="#ffe6c2"><CozinhaFundo a={a} /></Quadro>
      <Rotulo x={1342} y={416} texto="fundo" tam={24} />
      <Quadro x={1530} y={194} w={345} fundo="#efe6dc">
        <Mesa a={a} />
        <g stroke={C.verm} strokeWidth={6} fill="none">
          <path d={`M300 ${COZ.tampo} L1620 ${COZ.tampo}`} strokeDasharray="30 18" />
          <path d={`M${x - 60} ${y} L${x + 60} ${y} M${x} ${y - 60} L${x} ${y + 30}`} />
        </g>
      </Quadro>
      <Rotulo x={1702} y={416} texto="mesa (frente) + guias" tam={24} />
      <Notas x={1170} y={450} w={705} titulo="mesa e personagem" linhas={[
        `Você: pés em (${x}, ${y}), escala ${s.toString().replace(".", ",")}, sentado`,
        `tampo da mesa: y = pés − 96·s = ${COZ.tampo}`,
        "toalha cobre colo e banqueta até o chão",
        "hambúrguer nas mãos fica logo acima do tampo",
        "Mesa prato={…}: conteúdo no prato (raio 70)",
        `janela ${COZ.janela.x},${COZ.janela.y} · chão y=${COZ.chao}`,
      ]} />
      <Secao x={1170} y={820} texto="paleta quente" />
      <Paleta x={1170} y={860} cores={[["parede", "#ffe6c2"], ["azulejo", "#bfeee0"], ["piso", "#ef6a5e"], ["balcão", "#ff9a8a"], ["madeira", "#c98a52"], ["céu", "#8fd3ff"]]} col={3} />
    </FundoFolha>
  );
};
