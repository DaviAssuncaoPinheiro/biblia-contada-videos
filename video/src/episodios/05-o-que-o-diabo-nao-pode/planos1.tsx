// Planos do ep. 5 — abertura, item 1 (a mão), item 2 (permissão/coleira) e CTA do meio.
import React from "react";
import { Easing } from "remotion";
import { COR, Carimbo, FONTE, XErrado } from "../../estilo/tintaPapel";
import { Ovelha, Pessoa, JESUS, Pt } from "../../estilo/personagens";
import { acao, amassa, arco, balanco, congela, estica, QuadroImpacto, Rastro, SS, tremor, veloc, Velocidade } from "../../estilo/dinamica";
import { Brilhos, CarimboGrande, Em, Impacto, ir, mola, pisca, q, Xis } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Raios } from "../../estilo/pecas";
import { Calendario, MaoGrande, Sombra } from "../05-teste-dinamica/elenco";
import { Balao, ET, F, H, Maos, OvelhaNaMao, Ov, Plano, Ps, push, Sb, TUFO } from "./comum";
import { Carneiro, Coleira, Corrente, Moscas, Pedido, Peneira, Redoma, Tenda, TunicaPendurada, JO, PEDRO } from "./elenco";
import { T, fala, palavra as w } from "./tempos";

const DISCURSO = (bloco: string, a: number) => fala(bloco, a);

// ------------------------------------------------------------------ marcas (palavras)
export const M1_ = {
  diabo: w("H1", "diabo"), poder: w("H1", "poder."), mas: w("H1", "Mas"), quatro: w("H1", "quatro"), nao: w("H1", "não"), voce: w("H1", "você."), nem: w("H1", "Nem"),
  quarta: w("H2", "quarta…"), tenta: w("H2", "tenta"), todo: w("H2", "todo"), muita: w("H2", "muita"), acredita: w("H2", "acredita"),
  guarda: T.H3, roupa: w("H3", "roupa"), suja: w("H3", "suja."), volta: w("H3", "voltar."),
  imagina: w("H4", "imagina"), deus: w("H4", "Deus"), diabo4: w("H4", "diabo"), iguais: w("H4", "iguais,"), brigando: w("H4", "brigando"), esquece: w("H4", "Esquece."),
  criatura: w("H4", "criatura."), criatura2: w("H4", "criatura", 2), limite: w("H4", "limite."),
  um: T.I1a, arrancar: w("I1a", "arrancar"), jesus: w("I1a", "Jesus."),
  ovelhas: w("I1b", "ovelhas"), disse: w("I1b", "disse:"),
  vida: w("J1", "vida"), ninguem: w("J1", "Ninguém"), arrebatara: w("J1", "arrebatará"), eda: w("J1", "E"), pai: w("J1", "Pai,"), ninguem2: w("J1", "ninguém", 2),
  ninguemC: T.I1c, inclui: w("I1c", "inclui"), diaboC: w("I1c", "diabo."),
  repara: T.I1d, duas: w("I1d", "duas"), cima: w("I1d", "cima"),
  ele: T.I1e, puxar: w("I1e", "puxar."), gritar: w("I1e", "Gritar."), assustar: w("I1e", "Assustar."),
  arrancar2: T.I1f, naoFim: w("I1f", "Não."),
  dois: T.I2a, encostar: w("I2a", "encostar"), permissao: w("I2a", "permissão."),
  jo: w("I2b", "Jó,"), aparece: w("I2b", "aparece"), deusJ: w("I2b", "Deus."), repara2: w("I2b", "repara:"), ataca: w("I2b", "ataca."), pede: w("I2b", "pede."),
  poe: w("I2c", "põe"), limite2: w("I2c", "limite:"),
  tudo: w("D1", "Tudo"), poderD: w("D1", "poder."), masD: w("D1", "Mas"), nele: w("D1", "nele,"), estenda: w("D1", "estenda"), maoD: w("D1", "mão."),
  para: w("I2d", "para"), ali: w("I2d", "ali."), nemP: w("I2d", "Nem"), passo: w("I2d", "passo"),
  novo: w("I2e", "Novo"), pedro: w("I2e", "Pedro"), diz: w("I2e", "diz:"),
  simao: w("J2", "Simão,"), satanas: w("J2", "Satanás"), pediu: w("J2", "pediu"), peneirar: w("J2", "peneirar"), trigo: w("J2", "trigo."), masJ: w("J2", "Mas"), orei: w("J2", "orei"), fe: w("J2", "fé"),
  pediu2: T.I2f, denovo: w("I2f", "novo."), coleira: w("I2f", "coleira."), ponta: w("I2f", "ponta"), maoF: w("I2f", "mão"), dele: w("I2f", "dele."),
  cta: T.M1, escreve: w("M1", "escreve"), to: w("M1", "tô"),
};
const M = M1_;
export const BATE1 = M.naoFim + 0.4;

// mão do item 1
const fechaJ = (a: number) => acao(a, M.ninguem, 0, 0.84, { prep: 0.28, recuo: 0.12, dur: 0.22, sobra: 0.07, assenta: 0.5 });
const paiY = (a: number) => acao(a, M.pai - 0.3, -760, 0, { prep: 0.25, recuo: 0.04, dur: 0.32, sobra: 0.07, assenta: 0.6 });
const sobeJ = (a: number) => acao(a, T.I1a + 0.35, 640, 0, { prep: 0.25, recuo: 0.05, dur: 0.3, sobra: 0.06, assenta: 0.5 });

/** fundo de luz divina (sem rosto): brilho + raios girando devagar */
const Gloria: React.FC<{ a: number; x: number; y: number; r?: number; pulso?: number }> = ({ a, x, y, r = 300, pulso = 0 }) => (
  <g>
    <Brilho cx={x} cy={y} rx={r * 1.6 * (1 + pulso * 0.15)} ry={r * 1.6 * (1 + pulso * 0.15)} cor="#fff3c4" op={0.9} />
    <g transform={`rotate(${a * 6} ${x} ${y})`}><Raios cx={x} cy={y} r0={r * 0.4} r1={r * (1.5 + pulso * 0.4)} n={40} op={0.5} achata={1} /></g>
    <circle cx={x} cy={y} r={r * 0.42 * (1 + pulso * 0.1)} fill="#fffaf0" stroke={COR.ouro} strokeWidth={6} />
  </g>
);

export const PLANOS1: Plano[] = [
  // ================================================================ ABERTURA
  // 1 · a Sombra sobe do chão (estica); a ovelha pula pra cena em arco e amassa no pouso
  {
    de: 0, cam: push(1.0, 1.07, 960, 560, 1000, 580),
    cena: (a) => {
      const yF = (t: number) => acao(t, M.diabo + 0.05, 560, 0, { prep: 0.25, recuo: 0.1, dur: 0.2, sobra: 0.1, assenta: 0.55 });
      const [al, tv] = estica(veloc(yF, a), 0.0004, 0.45);
      const bote = acao(a, M.nao, 0, 120, { prep: 0.25, recuo: 0.35, dur: 0.12, sobra: 0.15, assenta: 0.5 });
      const [oxs, oys] = amassa(a, [M.poder, M.nem], 0.1);
      const P0: Pt = [2150, 920], P1: Pt = [1400, 930];
      const [ox, oy, ang] = arco(a, M.mas - 0.15, M.mas + 0.3, P0, P1, 240);
      const [sx, sy] = amassa(a, [M.mas + 0.3, M.nao + 0.05], 0.26);
      const voando = a < M.mas + 0.3;
      const nem = a > M.nem; // "nem se quiser": a ovelha cruza os braços, a Sombra rosna
      return (
        <>
          <F n="escuro" />
          <S_>
            <Sb x={720 + bote} y={930 + yF(a)} s={1.3} ss={[tv * oxs, al * oys]} expr={nem ? "grita" : a > M.nao ? "bravo" : "ri"} olho={a > M.mas ? [9, 0] : [0, 6]} fase={a * 5}
              chifre={balanco(a, [M.poder, M.nem], 14, 3)} maoE={[-140, -40 + Math.sin(a * 4) * 10]} maoD={a > M.voce ? [acao(a, M.voce, 120, 300, { recuo: 0.2 }), -170] : [130, -50 + Math.sin(a * 4 + 1) * 10]} />
            {a > M.mas - 0.15 && (
              <Em x={ox} y={oy} s={1.05} rot={voando ? (ang - 180) * 0.15 : 0}>
                <SS s={[sx, sy]}><Ovelha id="o1" expr={nem ? "sem-graca" : a > M.nao ? "nervosa" : "surpresa"} olho={[-10, 0]} piscar={pisca(a)} suor={a > M.nao && !nem}
                  maoE={nem ? [30, -96] : undefined} maoD={nem ? [-30, -90] : undefined} /></SS>
              </Em>
            )}
            <Velocidade a={a} de={M.nem} ate={M.nem + 0.6} x={760} y={590} r={160} abre={90} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.nem], 8, 0.4),
    hud: () => <H>{ET("4 COISAS QUE ELE NÃO PODE FAZER", M.quatro, 960, 150, 70, -3)}</H>,
  },
  // 2 · "E a quarta… ele tenta todo dia" — calendário cai, balança; X em cada dia
  {
    de: T.H2 - 0.1, cam: push(1.12, 1.18, 840, 520, 880, 520),
    cena: (a) => {
      const cal = acao(a, M.quarta, -700, 0, { prep: 0.15, recuo: 0.03, dur: 0.22, sobra: 0.08 });
      const ginga = balanco(a, [M.quarta + 0.34], 9, 1.4, 2.2);
      const esfrega = Math.sin(a * 11) * 16;
      return (
        <>
          <F n="escuro" />
          <S_>
            <Sb x={720} y={860} s={1.3} expr={a > M.tenta ? "sonso" : "bravo"} olho={[12, -2]} fase={a * 5} chifre={balanco(a, [M.tenta], 16, 3)}
              maoE={[-26 + esfrega, -96]} maoD={[26 - esfrega, -92]} />
            <g transform={`translate(1320 ${400 + cal}) rotate(${ginga} 0 -190)`}>
              <circle cx={0} cy={-196} r={8} fill={COR.tinta} />
              <Calendario />
            </g>
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <Xis key={i} a={a} de={M.todo + i * 0.09} cx={1320 - 150 + (i % 4) * 100} cy={400 - 34 + Math.floor(i / 4) * 130} tam={70} sw={10} />)}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("A 4ª ELE TENTA TODO DIA", M.quarta, 760, 150, 64, -2)}</H>,
  },
  // 3 · "E muita gente acredita nele" — a Sombra cochicha no ouvido da ovelha, que murcha
  {
    de: M.muita - 0.12, cam: push(1.05, 1.16, 980, 600, 1020, 560),
    cena: (a) => {
      const murcha = ir(a, M.acredita, M.acredita + 0.8, 0, 1);
      const chega = acao(a, M.muita + 0.1, 380, 0, { prep: 0.2, recuo: 0.1, dur: 0.25, sobra: 0.1 });
      return (
        <>
          <F n="escuro" />
          <S_>
            <Sb x={760 + chega} y={900} s={1.15} expr="sonso" olho={[14, 4]} fase={a * 4} chifre={balanco(a, [M.muita + 0.35], 10, 3)}
              maoD={[150, -230]} maoE={[-90, -60]} boca={0.2 + DISCURSO("H2", a) * 0.5} />
            <Ov a={a} x={1150} y={920} s={1.15} ss={[1 + murcha * 0.06, 1 - murcha * 0.1]} expr={a > M.acredita ? "triste" : "nervosa"} olho={[-12, 4]} />
            {[0, 1, 2].map((i) => {
              const t = ((a - M.muita) * 0.9 + i * 0.33) % 1;
              return a > M.muita + 0.3 ? <text key={i} x={980 + t * 120} y={640 - t * 90 - i * 10} fontFamily={FONTE.mao} fontSize={46} fill="#cfc4dc" opacity={1 - t}>{["psss…", "você?", "culpa…"][i]}</text> : null;
            })}
          </S_>
        </>
      );
    },
  },
  // 4 · "Guarda essa imagem: uma roupa suja" — túnica suja no varal, moscas; ela vai voltar
  {
    de: T.H3 - 0.1, cam: push(1.0, 1.12, 960, 560, 960, 520),
    cena: (a) => {
      const cai = acao(a, M.guarda + 0.1, -800, 0, { prep: 0.1, recuo: 0.02, dur: 0.24, sobra: 0.1 });
      const ginga = balanco(a, [M.guarda + 0.45, M.suja], 7, 1.2, 1.6) + Math.sin(a * 1.5) * 2;
      const manchas = ir(a, M.suja - 0.1, M.suja + 0.4, 0.3, 1);
      return (
        <>
          <F n="escuro" />
          <S_>
            <path d="M80 300 Q960 360 1840 300" stroke={COR.tinta} strokeWidth={6} fill="none" />
            <g transform={`translate(960 ${334 + cai}) rotate(${ginga})`}>
              <TunicaPendurada manchas={manchas} />
              <path d="M-70 -8 l10 -26 l12 26 M58 -8 l10 -26 l12 26" stroke={COR.tinta} strokeWidth={5} fill="#c9a46a" />
            </g>
            {a > M.suja && <Moscas a={a} x={960} y={520} r={190} n={5} />}
            {a > M.suja && <Impacto a={a} de={M.suja} x={960} y={520} r={180} />}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("GUARDA ESSA IMAGEM", M.guarda, 960, 140, 66, -2)}{ET("ELA VAI VOLTAR…", M.volta, 1450, 860, 58, 3, COR.verm)}</H>,
  },
  // 5 · "Deus e o diabo como dois lados iguais, brigando de igual pra igual" — ringue, luz × Sombra do mesmo tamanho → X
  {
    de: T.H4 - 0.12, cam: push(1.0, 1.06, 960, 520),
    tremor: (a) => tremor(a, [M.brigando + 0.2, M.esquece], 12, 0.35),
    cena: (a) => {
      const soco = acao(a, M.brigando + 0.1, 0, 90, { prep: 0.2, recuo: 0.4, dur: 0.1, sobra: 0.2 });
      const pula = Math.abs(Math.sin(a * 6)) * 14;
      const cinza = a > M.esquece ? 0.55 : 0;
      return (
        <>
          <F n="ringue" />
          <S_>
            <g opacity={1 - cinza * 0.5}>
              <Gloria a={a} x={560 + soco * 0.3} y={560 - pula} r={210} />
              <Sb x={1360 - soco} y={900 - pula} s={1.45} expr="bravo" luvas olho={[-12, 0]} fase={a * 6} maoE={[-170, -170]} maoD={[-90, -240]} chifre={balanco(a, [M.brigando + 0.2], 12, 3)} />
              <text x={960} y={560} fontFamily={FONTE.titulo} fontSize={170} textAnchor="middle" fill={COR.verm} stroke={COR.tinta} strokeWidth={5} opacity={a > M.iguais ? 1 : 0}>VS</text>
            </g>
            {a > M.brigando + 0.2 && a < M.brigando + 0.6 && <Impacto a={a} de={M.brigando + 0.2} x={960} y={540} r={120} />}
          </S_>
          <H><XErrado cx={960} cy={540} tam={620} de={q(M.esquece)} /></H>
        </>
      );
    },
    hud: () => <H>{ET("“DOIS LADOS IGUAIS”?", M.iguais, 960, 150, 66, -2)}</H>,
  },
  // 6 · "O diabo é criatura. E criatura tem limite." — a Sombra encolhe sob a luz; uma linha a cerca
  {
    de: M.esquece + 1.0, cam: push(1.0, 1.08, 960, 560, 960, 600),
    cena: (a) => {
      const enc = acao(a, M.criatura, 1.6, 0.75, { prep: 0.2, recuo: 0.15, dur: 0.18, sobra: 0.12 });
      const [sx, sy] = amassa(a, [M.criatura + 0.3, M.limite + 0.55], 0.3);
      const circ = ir(a, M.limite - 0.2, M.limite + 0.3, 0, 1);
      const bate = M.limite + 0.55;
      const empurra = a < bate ? ir(a, M.limite + 0.25, bate, 0, -140, Easing.in(Easing.quad)) : -140 + Math.min(1, (a - bate) * 4) * 40;
      return (
        <>
          <F n="ceuFundoAlto" />
          <S_>
            <Gloria a={a} x={960} y={260} r={260} />
            <ellipse cx={960} cy={930} rx={300} ry={70} fill="none" stroke={COR.ouro} strokeWidth={12} strokeDasharray={`${circ * 1500} 2000`} />
            <ellipse cx={960} cy={930} rx={300} ry={70} fill="none" stroke={COR.tinta} strokeWidth={3} strokeDasharray={`${circ * 1500} 2000`} />
            <Sb x={960 - empurra * 0} y={930} s={enc} ss={[sx, sy]} expr={a > bate ? "tonto" : a > M.criatura ? "susto" : "bravo"} olho={[0, -10]} fase={a * 5}
              maoE={a > M.limite ? [-150 + (a < bate ? 0 : 0), -100] : [-130, -60]} maoD={a > M.limite ? [150, -100] : [130, -60]} />
            {a > bate && a < bate + 0.4 && <Impacto a={a} de={bate} x={960} y={860} r={150} />}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("CRIATURA", M.criatura, 520, 700, 72, -4, COR.verm)}{ET("TEM LIMITE", M.limite, 1420, 700, 72, 3)}<Carimbo texto="CL 1:16" de={q(M.criatura)} /></H>,
  },

  // ================================================================ ITEM 1 · a mão
  // 7 · a mão de Jesus sobe trazendo a ovelha; a Sombra espia
  {
    de: T.I1a - 0.15, virada: true, cam: push(1.0, 1.05, 1060, 560),
    cena: (a) => {
      const espia = acao(a, M.arrancar, -260, 0, { prep: 0.2, recuo: 0.05, dur: 0.18, sobra: 0.1 }) + (a > M.jesus + 0.5 ? ir(a, M.jesus + 0.5, M.jesus + 0.8, 0, -260) : 0);
      const pousa = T.I1a + 0.65;
      return (
        <>
          <F n="ceu" />
          <S_>
            <g transform={`translate(${espia + 60} 960) rotate(14)`}><Sombra expr="bravo" olho={[12, -4]} fase={a * 5} maoE={[-60, -60]} maoD={[60, -200]} /></g>
            <Maos a={a} fecha={0} sobe={sobeJ(a)} ovelha={<OvelhaNaMao a={a} contatos={[pousa + 0.04]} expr={a > M.arrancar ? "nervosa" : "feliz"} olho={a > M.arrancar ? [-10, 0] : [0, 0]} />} />
            {a > M.jesus && <Brilhos a={a} pts={[[1000, 560, 1], [1290, 520, 0.8], [1190, 470, 0.7]]} />}
          </S_>
        </>
      );
    },
  },
  // 8 · "Jesus falou das ovelhas dele" — Jesus pastor no campo, ovelhinhas, a nossa ovelha pula até ele
  {
    de: T.I1b - 0.12, cam: push(1.05, 1.0, 1000, 560),
    cena: (a) => {
      const t0 = M.ovelhas + 0.1, t1 = t0 + 0.45;
      const [ox, oy] = a < t0 ? [1500, 930] : arco(a, t0, t1, [1500, 930], [1180, 930], 160);
      const [sx, sy] = amassa(a, [t0, t1], 0.25);
      const fala = a > M.disse ? 0.3 : 0;
      return (
        <>
          <F n="campo" />
          <S_>
            {[[300, 900, 0.7, false], [470, 960, 0.8, true], [1650, 880, 0.6, true], [1760, 990, 0.75, false]].map(([x, y, s, e], i) => (
              <g key={i} transform={`translate(${x} ${(y as number) - Math.abs(Math.sin(a * 2 + i)) * 4})`}><Carneiro s={s as number} esp={e as boolean} /></g>
            ))}
            <Ps id="jp" a={a} {...JESUS} cajado x={900} y={940} s={1.25} expr={fala ? "fala" : "sorriso"} olho={[8, 2]} maoD={[90, -150]} boca={fala ? 0.4 : undefined} />
            <Ov a={a} x={ox} y={oy} s={0.95} ss={[sx, sy]} expr="feliz" olho={[-10, -4]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("AS OVELHAS DELE", M.ovelhas, 1200, 520, 60, 3)}{ET("= VOCÊ", M.ovelhas + 0.6, 1200, 610, 54, -2, COR.verm)}</H>,
  },
  // 9 · J1 "Eu dou a elas a vida eterna" — close em Jesus falando
  {
    de: T.J1 - 0.1, cam: push(1.55, 1.65, 900, 330, 900, 320),
    cena: (a) => (
      <>
        <F n="ceu" />
        <S_>
          <Brilho cx={900} cy={360} rx={500} ry={420} cor="#fff3c4" op={0.6} />
          <Ps id="jc" a={a} {...JESUS} x={900} y={700} s={1.2} expr="calmo" olho={[10, 0]} boca={DISCURSO("J1", a)} maoD={[110, -170]} maoE={[-70, -110]} />
          <Ov a={a} x={1180} y={720} s={0.7} expr="doce" olho={[-12, -8]} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("VIDA ETERNA", M.vida, 1340, 300, 58, 3)}</H>,
  },
  // 10 · "Ninguém as arrebatará da minha mão… do meu Pai" — a mão fecha; a mão do Pai desce por cima
  {
    de: M.ninguem - 0.15, cam: (a, de) => push(1.18, 1.0, 1150, 600, 1060, 540)(a, de, M.eda),
    cena: (a) => (
      <>
        <F n="ceu" />
        <S_>
          <Maos a={a} fecha={fechaJ(a)} pai={a > M.eda - 0.2 ? paiY(a) : null} ovelha={<OvelhaNaMao a={a} expr={a > M.ninguem + 0.3 ? "doce" : "feliz"} />} />
          {a > M.pai && <Brilhos a={a} pts={[[900, 420, 1], [1300, 380, 0.9], [1420, 600, 0.7], [820, 640, 0.8]]} />}
        </S_>
      </>
    ),
    hud: () => <H><Carimbo texto="JO 10:28" de={q(M.arrebatara)} /><Carimbo texto="JO 10:29" de={q(M.pai)} y={880} /></H>,
  },
  // 11 · "Ninguém. Isso inclui o diabo." — close na Sombra; carimbo NINGUÉM, seta, ela engole seco
  {
    de: T.I1c - 0.12, cam: push(1.08, 1.18, 900, 560, 860, 540),
    cena: (a) => {
      const [sx, sy] = amassa(a, [M.diaboC + 0.1], 0.3);
      const seta = ir(a, M.diaboC - 0.1, M.diaboC + 0.2, 0, 1);
      return (
        <>
          <F n="escuro" />
          <S_>
            <Sb x={820} y={930} s={1.5} ss={[sx, sy]} expr={a > M.diaboC ? "medo" : "bravo"} suor={a > M.diaboC} olho={a > M.inclui ? [0, -12] : [14, 0]} fase={a * 4}
              maoE={[-140, -60]} maoD={a > M.diaboC ? [60, -330] : [140, -60]} chifre={balanco(a, [M.diaboC + 0.1], 14, 3)} />
            <path d={`M1180 300 Q1150 ${300 + 60 * seta} ${1180 - 200 * seta} ${300 + 120 * seta}`} stroke={COR.verm} strokeWidth={14} fill="none" strokeLinecap="round" opacity={seta > 0 ? 1 : 0} />
            {seta >= 1 && <path d="M960 410 l40 -10 l-14 38 z" fill={COR.verm} stroke={COR.verm} strokeWidth={6} strokeLinejoin="round" />}
          </S_>
        </>
      );
    },
    hud: (a) => <H><CarimboGrande texto="NINGUÉM" a={a} de={M.ninguemC} x={1340} y={230} s={0.8} />{ET("INCLUSIVE ELE", M.diaboC, 1340, 470, 60, 3)}</H>,
  },
  // 12 · "são duas mãos. Por cima de você."
  {
    de: T.I1d - 0.12, cam: push(1.02, 0.98, 1060, 540),
    cena: (a) => (
      <>
        <F n="ceu" />
        <S_>
          <Maos a={a} fecha={0.84} pai={0} ovelha={<OvelhaNaMao a={a} expr="doce" contatos={[M.cima]} />} />
          <Brilhos a={a} pts={[[900, 420, 1], [1300, 380, 0.9], [1420, 600, 0.7], [820, 640, 0.8]]} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("MÃO DE JESUS", M.duas, 560, 860, 56, -3)}{ET("MÃO DO PAI", M.duas + 0.35, 1560, 180, 56, 3, COR.ouro2)}</H>,
  },
  // 13 · a Sombra puxa, grita, assusta — a mão nem se mexe
  {
    de: T.I1e - 0.12, cam: push(1.0, 1.04, 900, 560),
    tremor: (a) => tremor(a, [M.gritar], 9, 0.6),
    cena: (a) => {
      const chega = arco(a, M.ele - 0.1, M.ele + 0.3, [-300, 1000], [520, 1000], 200);
      const [sxC, syC] = amassa(a, [M.ele + 0.3], 0.3);
      const fP = (t: number) => acao(t, M.puxar, 0, -150, { prep: 0.2, recuo: 0.25, dur: 0.16, sobra: 0.15, assenta: 0.5 });
      const puxa = fP(a);
      const grita = a >= M.gritar && a < M.assustar - 0.1;
      const pulo = acao(a, M.assustar, 0, -170, { prep: 0.18, recuo: 0.3, dur: 0.14, sobra: 0.1 }) * (a < M.assustar + 0.7 ? 1 : 0) + (a >= M.assustar + 0.7 ? ir(a, M.assustar + 0.7, M.assustar + 0.95, -170, 0) : 0);
      const xS = chega[0] + puxa, yS = chega[1] + pulo;
      const [al] = estica(veloc(fP, a), 0.0005, 0.3);
      const garra: Pt = [TUFO[0] - xS, TUFO[1] - yS];
      const susto = a >= M.assustar && a < M.assustar + 0.8;
      return (
        <>
          <F n="ceu" />
          <S_>
            <Maos a={a} fecha={0.84} pai={0} firmeza={a > M.puxar && a < M.arrancar2 ? 1 : 0} tufo
              ovelha={<OvelhaNaMao a={a} expr={a > M.ele ? "nervosa" : "doce"} olho={[-10, 0]} contatos={[M.gritar, M.assustar]} />} />
            {a > M.ele - 0.1 && (
              <Em x={xS} y={yS}>
                <SS s={[al * sxC, syC / al]} ang={90}>
                  <Sombra expr={susto ? "susto" : grita ? "grita" : a > M.puxar - 0.2 ? "esforco" : "bravo"} fase={a * 6} olho={[10, 0]}
                    maoD={a > M.ele + 0.3 ? garra : [140, -120]} garraD={a > M.ele + 0.3}
                    maoE={susto ? [-200, -330] : grita ? [-150, -200] : [-120, -40]} chifre={balanco(a, [M.gritar, M.assustar], 18, 3)} />
                </SS>
              </Em>
            )}
            <Velocidade a={a} de={M.gritar} ate={M.assustar - 0.1} x={xS + 60} y={yS - 140} r={130} abre={80} />
          </S_>
        </>
      );
    },
  },
  // 14 · "Arrancar? Não." — escorrega, voa em arco e bate (hit-stop + quadro de impacto)
  {
    de: T.I1f - 0.12, cam: push(1.0, 1.0, 900, 540),
    tremor: (a) => tremor(a, [BATE1], 22, 0.45),
    cena: (a) => {
      const aS = congela(a, [BATE1], 5);
      const forca = ir(aS, M.arrancar2, M.naoFim, 0, 1);
      const recua = -60 - 110 * Easing.out(Easing.quad)(forca) + Math.sin(aS * 60) * 6 * forca;
      const solto = aS >= M.naoFim;
      const P0: Pt = [520 + recua, 1000];
      const voo = (t: number): [number, number] => { const [x, y] = arco(t, M.naoFim, BATE1, P0, [300, 960], 170, Easing.out(Easing.quad)); return [x, y]; };
      const [xS, yS] = solto ? voo(aS) : P0;
      const giro = solto ? ir(aS, M.naoFim, BATE1, 0, -260) : 0;
      const [sx, sy] = amassa(aS, [BATE1], 0.45, 0.5);
      const tonto = aS > BATE1;
      const garra: Pt = [TUFO[0] - xS, TUFO[1] - yS];
      return (
        <>
          <F n="ceu" />
          <S_>
            <Maos a={a} fecha={0.84} pai={0} firmeza={!solto ? 1 : 0} tufo ovelha={<OvelhaNaMao a={a} expr={tonto ? "ri" : "nervosa"} olho={[-10, 0]} contatos={[M.naoFim]} />} />
            {solto && !tonto && <Rastro pos={(t) => voo(congela(t, [BATE1], 5))} a={a} larg={110} cor="#3b3040" />}
            <Em x={xS} y={yS} rot={tonto ? 0 : giro}>
              <SS s={tonto ? [sx, sy] : [1, 1]}>
                <Sombra expr={tonto ? "tonto" : solto ? "susto" : "esforco"} fase={aS * 6} olho={[10, 0]}
                  maoD={solto ? [160, -260] : garra} garraD={!solto} maoE={solto ? [-180, -280] : [Math.max(-60, garra[0] - 60), garra[1] + 30]} garraE={!solto} />
              </SS>
            </Em>
            <QuadroImpacto a={a} t={BATE1} x={290} y={860} r={300} />
            {tonto && <Brilhos a={a} pts={[[240, 620, 0.8], [350, 600, 0.7], [300, 560, 0.6]]} cor="#f2c14e" />}
          </S_>
        </>
      );
    },
    hud: (a) => <H><CarimboGrande texto="NÃO" a={a} de={M.naoFim} x={1500} y={300} /></H>,
  },

  // ================================================================ ITEM 2 · sem permissão
  // 15 · "Dois: ele não pode encostar em você sem permissão" — a garra bate na redoma de luz
  {
    de: T.I2a - 0.15, virada: true, cam: push(1.0, 1.08, 960, 560),
    tremor: (a) => tremor(a, [M.encostar + 0.2], 10, 0.35),
    cena: (a) => {
      const toque = M.encostar + 0.2;
      const estende = a < toque ? acao(a, M.encostar, 0, 1, { prep: 0.3, recuo: 0.25, dur: 0.2, sobra: 0 }) : 1 - Math.min(1, (a - toque) * 3) * 0.35;
      const dedo: Pt = [-200 + 340 * estende, -230 - 20 * estende];
      const [rsx, rsy] = amassa(a, [toque], 0.08);
      const [ssx, ssy] = amassa(a, [toque], 0.25);
      return (
        <>
          <F n="ceu" />
          <S_>
            <Em x={1180} y={600}><SS s={[rsx, rsy]}><Redoma r={300} /></SS></Em>
            <Ov a={a} x={1180} y={830} s={1.05} expr={a > toque ? "ri" : "nervosa"} olho={[-14, 0]} />
            <Sb x={500} y={940} s={1.2} ss={[ssx, ssy]} expr={a > toque ? "susto" : "sonso"} olho={[14, 0]} fase={a * 5} maoD={dedo} garraD={a < toque} maoE={[-130, -50]} chifre={balanco(a, [toque], 16, 3)} />
            {a > toque && a < toque + 0.4 && <Impacto a={a} de={toque} x={880} y={640} r={90} />}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("SEM PERMISSÃO", M.permissao, 1180, 200, 70, 3, COR.verm)}</H>,
  },
  // 16 · "No livro de Jó" — Jó com seu rebanho e tendas
  {
    de: T.I2b - 0.12, cam: push(1.0, 1.06, 900, 560, 1000, 560),
    cena: (a) => (
      <>
        <F n="campo" />
        <S_>
          <g transform="translate(1500 870)"><Tenda s={1.1} /></g>
          <g transform="translate(260 860)"><Tenda s={0.8} /></g>
          {[[520, 960, 0.75], [700, 990, 0.8], [1300, 980, 0.7], [1720, 990, 0.8], [380, 1010, 0.65]].map(([x, y, s], i) => (
            <g key={i} transform={`translate(${x} ${y - Math.abs(Math.sin(a * 2 + i)) * 4})`}><Carneiro s={s} esp={i % 2 === 0} /></g>
          ))}
          <Ps id="jo" a={a} {...JO} x={960} y={950} s={1.3} expr="sorriso" maoE={[-30, -170]} maoD={[30, -170]} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("JÓ", M.jo, 960, 330, 80, -3)}<Carimbo texto="JÓ 1" de={q(M.jo)} /></H>,
  },
  // 17 · "o diabo aparece diante de Deus" — corte celestial (luz no alto); a Sombra chega em arco, pousa pequena
  {
    de: w("I2b", "o") - 0.1, cam: push(1.0, 1.05, 960, 520),
    cena: (a) => {
      const t0 = M.aparece - 0.1, t1 = t0 + 0.45;
      const [x, y] = a < t0 ? [2200, 980] : arco(a, t0, t1, [2200, 980], [1250, 980], 220);
      const [sx, sy] = amassa(a, [t1], 0.3);
      const curva = acao(a, M.deusJ, 0, 1, { prep: 0.15, recuo: 0.1, dur: 0.2, sobra: 0.1 });
      return (
        <>
          <F n="ceuFundoAlto" />
          <S_>
            <Gloria a={a} x={960} y={300} r={300} />
            <Sb x={x} y={y} s={1.0} ss={[sx, sy]} rot={-12 * curva} expr={a > M.deusJ ? "medo" : "sonso"} olho={[-10, -14]} fase={a * 5} maoE={[-110, -80]} maoD={[110, -80]} />
          </S_>
        </>
      );
    },
  },
  // 18 · "E repara: ele não ataca. Ele pede." — pose de ataque riscada → a Sombra estende um PEDIDO
  {
    de: M.repara2 - 0.12, cam: push(1.12, 1.2, 1000, 600),
    cena: (a) => {
      const pede = a > M.pede - 0.1;
      const papel = acao(a, M.pede, 140, 0, { prep: 0.15, recuo: 0.1, dur: 0.18, sobra: 0.15 });
      return (
        <>
          <F n="ceuFundoAlto" />
          <S_>
            <Gloria a={a} x={1500} y={240} r={260} />
            <Sb x={900} y={960} s={1.25} expr={pede ? "sonso" : "bravo"} olho={pede ? [14, -10] : [10, 0]} fase={a * 5}
              maoE={pede ? [-40, -150] : [-190, -260]} maoD={pede ? [170, -220] : [190, -260]} garraE={!pede} garraD={!pede} chifre={balanco(a, [M.ataca, M.pede], 12, 3)} />
            {pede && <g transform={`translate(${1130 + papel} ${640 - papel}) rotate(8)`}><Pedido /></g>}
          </S_>
          <H>{a > M.ataca && a < M.pede - 0.1 && <XErrado cx={900} cy={760} tam={380} de={q(M.ataca + 0.2)} />}</H>
        </>
      );
    },
    hud: () => <H>{ET("NÃO ATACA", M.ataca, 520, 260, 62, -3)}{ET("ELE PEDE", M.pede, 1420, 900, 66, 3, COR.verm)}</H>,
  },
  // 19 · "E Deus põe o limite: Tudo o que ele tem está em seu poder" — Jó e suas coisas; as coisas ficam tracejadas
  {
    de: T.I2c - 0.12, cam: push(1.0, 1.04, 960, 560),
    cena: (a) => {
      const luz = DISCURSO("D1", a);
      const tracejo = ir(a, M.tudo, M.poderD, 0, 1);
      return (
        <>
          <F n="campo" />
          <S_>
            <Brilho cx={960} cy={120} rx={900} ry={360} cor="#fff3c4" op={0.5 + luz * 0.4} />
            {[[1500, 870, 1.1], [260, 860, 0.8]].map(([x, y, s], i) => (
              <g key={i} transform={`translate(${x} ${y})`}><Tenda s={s} />
                <path d={`M${-220 * s} 20 L${-150 * s} ${-200 * s} L${150 * s} ${-200 * s} L${220 * s} 20 Z`} fill="none" stroke={COR.verm} strokeWidth={6} strokeDasharray="20 14" opacity={tracejo} />
              </g>
            ))}
            {[[540, 970, 0.75], [700, 1000, 0.8], [1280, 990, 0.7], [1700, 1000, 0.8]].map(([x, y, s], i) => (
              <g key={i} transform={`translate(${x} ${y})`}><Carneiro s={s} esp={i % 2 === 0} /><ellipse cx={20} cy={-40 * s} rx={110 * s} ry={70 * s} fill="none" stroke={COR.verm} strokeWidth={5} strokeDasharray="14 10" opacity={tracejo} /></g>
            ))}
            <Ps id="jo2" a={a} {...JO} x={960} y={950} s={1.3} expr={luz > 0.3 ? "surpresa" : "calmo"} olho={[0, -10]} maoE={[-30, -170]} maoD={[30, -170]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("O LIMITE", M.limite2, 960, 160, 76, -2, COR.verm)}{ET("AS COISAS DELE: PODE", M.poderD, 960, 270, 54, 2)}<Carimbo texto="JÓ 1:12" de={q(M.tudo)} /></H>,
  },
  // 20 · "Mas nele, não estenda a mão." — círculo de ouro se desenha em volta de Jó
  {
    de: M.masD - 0.12, cam: push(1.25, 1.4, 960, 620, 960, 600),
    cena: (a) => {
      const luz = DISCURSO("D1", a);
      const c = ir(a, M.nele, M.nele + 0.6, 0, 1);
      return (
        <>
          <F n="campo" />
          <S_>
            <Brilho cx={960} cy={160} rx={800} ry={360} cor="#fff3c4" op={0.5 + luz * 0.4} />
            <ellipse cx={960} cy={940} rx={250} ry={66} fill="#fff1c4" opacity={0.4 * c} />
            <Ps id="jo3" a={a} {...JO} x={960} y={950} s={1.3} brilho={0.3 * c} expr="olhos-fechados" maoE={[-30, -170]} maoD={[30, -170]} />
            <ellipse cx={960} cy={940} rx={250} ry={66} fill="none" stroke={COR.ouro} strokeWidth={14} strokeDasharray={`${c * 1200} 2000`} />
            <path d={`M710 940 L710 ${940 - 520 * c} M1210 940 L1210 ${940 - 520 * c}`} stroke={COR.ouro} strokeWidth={6} opacity={0.6} strokeDasharray="30 18" />
          </S_>
        </>
      );
    },
    hud: (a) => <H><CarimboGrande texto="NELE, NÃO" a={a} de={M.estenda} x={1380} y={330} s={0.7} /></H>,
  },
  // 21 · "E o diabo para exatamente ali. Nem um passo a mais." — bate na parede invisível (hit-stop); tenta pôr o pé, leva choque
  {
    de: T.I2d - 0.12, cam: push(1.0, 1.0, 960, 560),
    tremor: (a) => tremor(a, [M.ali], 18, 0.4),
    cena: (a) => {
      const aS = congela(a, [M.ali], 5);
      const corre = (t: number) => ir(t, M.para - 0.3, M.ali, 200, 660, Easing.in(Easing.quad));
      const x = aS < M.ali ? corre(aS) : 660 - Math.min(1, (aS - M.ali) * 3) * 50;
      const [al, tv] = estica(veloc(corre, aS), 0.0005, 0.4);
      const [sx, sy] = amassa(aS, [M.ali], 0.4, 0.5);
      const pe = M.passo;
      const choque = a > pe + 0.15 && a < pe + 0.6;
      const pulaPe = acao(a, pe, 0, 70, { prep: 0.3, recuo: 0.2, dur: 0.15, sobra: 0 }) * (a < pe + 0.15 ? 1 : 0) + (a >= pe + 0.15 ? ir(a, pe + 0.15, pe + 0.35, 70, -60) : 0);
      return (
        <>
          <F n="campo" />
          <S_>
            <ellipse cx={960} cy={940} rx={250} ry={66} fill="#fff1c4" opacity={0.4} />
            <Ps id="jo4" a={a} {...JO} x={960} y={950} s={1.3} expr={a > M.ali ? "sorriso" : "calmo"} maoE={[-30, -170]} maoD={[30, -170]} />
            <ellipse cx={960} cy={940} rx={250} ry={66} fill="none" stroke={COR.ouro} strokeWidth={14} />
            <path d="M710 940 L710 420" stroke={COR.ouro} strokeWidth={8} strokeDasharray="30 18" opacity={a > M.ali - 0.05 && a < M.ali + 0.4 ? 1 : 0.4} />
            <Em x={x + (a > M.nemP ? pulaPe * 0.3 : 0)} y={950}>
              <SS s={aS < M.ali ? [al, tv] : [sy, sx]} px={aS < M.ali ? 0 : 100}>
                <Sombra expr={choque ? "susto" : a > M.ali ? (a > M.nemP ? "esforco" : "tonto") : "bravo"} fase={aS * 6} olho={[14, 0]} maoE={[-120, -80]}
                  maoD={a > M.nemP ? [140 + pulaPe, -40] : [120, -150]} />
              </SS>
            </Em>
            <QuadroImpacto a={a} t={M.ali} x={720} y={760} r={260} />
            {choque && <g stroke={COR.ouro} strokeWidth={6} fill="none">{[0, 1, 2].map((i) => <path key={i} d={`M${700 + i * 10} ${900 - i * 30} l20 -20 l-16 -10 l24 -24`} />)}</g>}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("NEM UM PASSO A MAIS", M.nemP, 1320, 230, 62, 3, COR.verm)}</H>,
  },
  // 22 · "No Novo Testamento… Jesus olha pra Pedro e diz:" — a sala, à noite
  {
    de: T.I2e - 0.12, virada: false, cam: push(1.0, 1.1, 960, 580, 960, 560),
    cena: (a) => {
      const vira = acao(a, M.pedro - 0.2, 0, 1, { prep: 0.15, recuo: 0.1, dur: 0.2, sobra: 0.1 });
      return (
        <>
          <F n="sala" />
          <S_>
            <Ps id="js" a={a} {...JESUS} x={760} y={900} s={1.25} expr="calmo" olho={[10 * vira, 0]} maoD={[80, -120]} />
            <Ps id="pd" a={a} k={2} {...PEDRO} x={1180} y={910} s={1.22} expr={a > M.diz ? "surpresa" : "calmo"} olho={[-10, 0]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("NOVO TESTAMENTO", M.novo, 960, 150, 62, -2)}{ET("PEDRO", M.pedro, 1180, 380, 64, 3)}</H>,
  },
  // 23 · J2 "Simão, Satanás pediu pra peneirar vocês como trigo" — a Sombra sacode uma peneira com Pedrinho dentro
  {
    de: M.satanas - 0.12, cam: push(1.0, 1.05, 960, 560),
    cena: (a) => {
      const sac = a > M.peneirar - 0.1 ? Math.sin(a * 22) * 40 : 0;
      const fase = a * 22;
      return (
        <>
          <F n="escuro" />
          <S_>
            <Sb x={960} y={1000} s={1.25} expr="ri" olho={[0, 14]} fase={a * 5} maoE={[-300 + sac * 0.3, -180]} maoD={[300 + sac * 0.3, -180]} />
            <g transform={`translate(${960 + sac} 760)`}>
              <Peneira fase={fase}>
                <g transform={`translate(0 ${-20 - Math.abs(Math.sin(fase)) * 70}) rotate(${Math.sin(fase) * 12}) scale(0.4)`}><Pessoa id="pdz" {...PEDRO} expr="medo" piscar={false} maoE={[-90, -260]} maoD={[90, -260]} /></g>
              </Peneira>
            </g>
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("PEDIU PRA PENEIRAR", M.pediu, 960, 160, 64, -2)}<Carimbo texto="LC 22:31" de={q(M.peneirar)} /></H>,
  },
  // 24 · "Mas eu orei por você, pra que a sua fé não desfaleça" — Jesus com a mão no ombro de Pedro; a chama da fé firma
  {
    de: M.masJ - 0.12, cam: push(1.15, 1.25, 980, 520),
    cena: (a) => {
      const chama = ir(a, M.fe - 0.2, M.fe + 0.8, 0.4, 1.2);
      const treme = a < M.fe ? Math.sin(a * 30) * 6 : 0;
      return (
        <>
          <F n="sala" />
          <S_>
            <Brilho cx={980} cy={540} rx={520} ry={380} cor="#fff1c4" op={0.5} />
            <Ps id="js2" a={a} {...JESUS} x={800} y={920} s={1.25} expr={a > M.orei ? "olhos-fechados" : "calmo"} boca={DISCURSO("J2", a)} maoD={[300, -250]} />
            <Ps id="pd2" a={a} k={2} {...PEDRO} x={1160} y={930} s={1.22} expr={a > M.fe + 0.3 ? "choro-alegre" : "triste"} olho={[-10, 0]} />
            <g transform={`translate(${1160 + treme} 560) scale(${chama})`}>
              <path d={`M-26 0 C-34 -40 ${-6 + Math.sin(a * 13) * 5} -70 ${Math.sin(a * 13) * 7} -120 C${12 + Math.sin(a * 13) * 5} -70 36 -40 26 0 Q0 14 -26 0 Z`} fill="#f2b84b" stroke={COR.tinta} strokeWidth={4} />
              <path d="M-12 -2 C-16 -26 0 -46 2 -70 C8 -46 16 -26 12 -2 Q0 6 -12 -2 Z" fill="#fff1c4" stroke={COR.tinta} strokeWidth={2.4} />
            </g>
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("“EU OREI POR VOCÊ”", M.orei, 960, 150, 64, -2)}{ET("FÉ", M.fe, 1340, 470, 60, 4, COR.ouro2)}<Carimbo texto="LC 22:32" de={q(M.orei)} /></H>,
  },
  // 25 · "Pediu. De novo." — segundo pedido, carimbado nº 2
  {
    de: T.I2f - 0.12, cam: push(1.1, 1.18, 960, 540),
    cena: (a) => {
      const sobe = acao(a, M.pediu2, 260, 0, { prep: 0.12, recuo: 0.1, dur: 0.15, sobra: 0.15 });
      return (
        <>
          <F n="ceuFundoAlto" />
          <S_>
            <Sb x={720} y={980} s={1.2} expr="sonso" olho={[14, -6]} fase={a * 5} maoD={[230, -260]} maoE={[-120, -70]} />
            <g transform={`translate(1060 ${560 + sobe}) rotate(6) scale(1.5)`}><Pedido n={a > M.denovo ? 2 : undefined} /></g>
          </S_>
        </>
      );
    },
    hud: (a) => <H><CarimboGrande texto="DE NOVO" a={a} de={M.denovo} x={1420} y={300} s={0.6} rot={8} /></H>,
  },
  // 26 · "O diabo tem coleira. E a ponta da coleira não tá na mão dele." — dá o bote, a corrente estica; a câmera sobe até a mão de luz
  {
    de: w("I2f", "O") - 0.12, cam: (a) => {
      const k = ir(a, M.ponta - 0.2, M.ponta + 0.9, 0, 1);
      return [1.35 - 0.35 * k, 980, 700 - 160 * k];
    },
    tremor: (a) => tremor(a, [M.coleira + 0.3], 14, 0.35),
    cena: (a) => {
      const estica_ = M.coleira + 0.3;
      const bote = a < estica_ ? acao(a, M.coleira, 0, 320, { prep: 0.25, recuo: 0.3, dur: 0.18, sobra: 0 }) : 320 - Math.min(1, (a - estica_) * 4) * 120;
      const [sx, sy] = amassa(a, [estica_], 0.3);
      const xS = 640 + bote, yS = 1000;
      const ancora: Pt = [760, 250];
      return (
        <>
          <F n="ceuFundoAlto" />
          <S_>
            <Corrente de={[xS, yS - 74]} ate={[ancora[0], ancora[1] + 40]} folga={a < M.coleira ? 120 : 0} />
            <g transform={`translate(${ancora[0] - 40} ${ancora[1] - 60}) scale(0.7) rotate(70)`}><MaoGrande luz fecha={0.95} /><MaoGrande luz fecha={0.95} parte="frente" /></g>
            <Sb x={xS} y={yS} s={1.15} ss={[sx, sy]} expr={a > estica_ ? "esforco" : "bravo"} olho={[14, 0]} fase={a * 6} maoD={[190, -150]} garraD maoE={[-120, -40]}
              chifre={balanco(a, [estica_], 16, 3)} extra={<Coleira />} />
            <Ov a={a} x={1500} y={1000} s={1.05} expr={a > estica_ ? "ri" : "surpresa"} olho={[-14, 0]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("O DIABO TEM COLEIRA", M.coleira, 960, 150, 66, -2)}</H>,
  },
  // 27 · CTA: "escreve aqui nos comentários: tô na mão dele" — a ovelha na mão digitando no celular
  {
    de: T.M1 - 0.15, virada: false, cam: push(1.15, 1.05, 1100, 500, 1060, 540),
    cena: (a) => {
      const digita = Math.sin(a * 24) > 0 ? -4 : 0;
      return (
        <>
          <F n="ceu" />
          <S_>
            <Maos a={a} fecha={0.45} pai={-80} paiFecha={0.55} ovelha={<OvelhaNaMao a={a} expr="feliz" olho={[0, 10]} extra={{ maoE: [-20, -110 + digita], maoD: [20, -110 - digita], objD: <g transform="translate(-20 -50) scale(0.55)"><CelularMini /></g> }} />} />
            <Brilhos a={a} pts={[[880, 420, 1], [1340, 380, 0.9], [1420, 600, 0.7]]} />
          </S_>
        </>
      );
    },
    hud: (a) => <H><Balao x={600} y={330} texto={"TÔ NA MÃO DELE"} k={mola(a, M.to)} tam={66} cauda={[260, 160]} />{ET("ESCREVE NOS COMENTÁRIOS:", M.escreve, 600, 180, 56, -3, COR.verm)}</H>,
  },
];

const CelularMini: React.FC = () => (
  <g strokeLinejoin="round">
    <rect x={-58} y={-110} width={116} height={200} rx={18} fill="#2f2a2e" stroke={COR.tinta} strokeWidth={5} />
    <rect x={-48} y={-92} width={96} height={160} rx={8} fill="#f6edd8" />
    <path d="M-36 -60 L36 -60 M-36 -36 L24 -36 M-36 -12 L30 -12" stroke={COR.tinta} strokeWidth={4} />
  </g>
);

/** camada SVG ao vivo com o filtro de tinta (atalho local) */
const S_: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><g filter="url(#tinta)">{children}</g></svg>
);
export { S_, Gloria };
