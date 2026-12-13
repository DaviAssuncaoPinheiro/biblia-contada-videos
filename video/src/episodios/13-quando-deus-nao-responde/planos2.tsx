// Planos do ep. 13 — item 2 "o silêncio de anos" (Ana, 1Sm 1) + "escreve: eu ainda espero".
import { Easing } from "remotion";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { amassa, QuadroImpacto, tremor } from "../../estilo/dinamica";
import { Brilhos, camEntre, CarimboGrande, Em, Impacto, ir, mola, passo, q } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Celular } from "../05-o-que-o-diabo-nao-pode/elenco";
import { k01, PopIn, Interroga } from "../07-juizo-final/fx";
import { BalaoComentario, Bebe, Berco, Folhinha, Selo } from "../08-o-que-deus-nao-pode/elenco";
import { Bilhete } from "../10-oracao-que-deus-nao-ouve/elenco";
import { CRIANCA, LagrimaP } from "../12-jesus-ficou-bravo/elenco";
import { SeloItem } from "../12-jesus-ficou-bravo/planos1";
import { ET, F, H, Ov, ORA_P, Plano, Ps, push, S_ } from "./comum";
import { AlmaDerramada, ANA, BalaoMudo, ChifreAzeite, DAVI_MENINO, ELI, Jarra, PENINA, Prato, SAMUEL, SeloRef } from "./elenco";
import { fala, T, palavra as w } from "./tempos";

export const M2_ = {
  anos: w("I2a", "esquecimento"),
  ana: w("I2b", "Ana"), filho: w("I2b", "filho"), ano: w("I2b", "Ano"), apos: w("I2b", "após"), ano2: w("I2b", "ano"), nada: w("I2b", "nada"),
  outra: w("I2c", "outra"), cheia: w("I2c", "cheia"), filhos: w("I2c", "filhos"), humilhava: w("I2c", "humilhava"), chorar: w("I2c", "chorar"), comer: w("I2c", "comer"),
  templo: w("I2d", "templo"), orou: w("I2d", "orou"), estranho: w("I2d", "estranho"), labios: w("I2d", "lábios"), mexiam: w("I2d", "mexiam"), voz: w("I2d", "voz"), saia: w("I2d", "saía"),
  sacerdote: w("I2e", "sacerdote"), bebada: w("I2e", "bêbada"), disse: w("I2e", "disse"),
  naoA: w("AN1", "Não"), derramando: w("AN1", "derramando"), alma: w("AN1", "alma"), diante: w("AN1", "diante"), senhorA: w("AN1", "Senhor", 2),
  foi: w("I2f", "foi"), comeu: w("I2f", "comeu"), rosto: w("I2f", "rosto"), triste: w("I2f", "triste"), antes: w("I2f", "Antes"), resposta: w("I2f", "resposta"),
  lembrou: w("I2g", "lembrou"), nasceu: w("I2g", "Nasceu"), samuel: w("I2g", "Samuel"), porque: w("I2g", "Porque"), pedi: w("I2g", "pedi"),
  pediu: w("I2h", "pediu"), filhoH: w("I2h", "filho"), deus: w("I2h", "Deus"), preparando: w("I2h", "preparando"), profeta: w("I2h", "profeta"), ungir: w("I2h", "ungir"), rei: w("I2h", "rei"), davi: w("I2h", "Davi"),
  vezes: w("I2i", "vezes"), silencio: w("I2i", "silêncio"), maior: w("I2i", "maior"), pedido: w("I2i", "pedido"),
  ora: w("M1", "ora"), anosM: w("M1", "anos"), escreve: w("M1", "escreve"), ainda: w("M1", "ainda"), espero: w("M1", "espero"), fica: w("M1", "fica"), quarta: w("M1", "quarta"), forte: w("M1", "forte"),
};
const M = M2_;

/** número de anos na folhinha, contando a partir de t0 (1 a cada `passoT` s) */
const anosAte = (a: number, t0: number, passoT = 0.32, max = 9) => Math.max(1, Math.min(max, 1 + Math.floor((a - t0) / passoT)));

/** Ana sentada perto do berço vazio, em casa; a folhinha conta os anos */
export const cenaAna = (a: number, o: { conta0?: number; triste?: boolean } = {}) => {
  const c0 = o.conta0 ?? M.ano;
  const n = a < c0 ? 1 : anosAte(a, c0, 0.28, 9);
  return (
    <>
      <F n="ep8/lar" />
      <S_>
        <Em x={1260} y={930} s={1.25}><Berco /></Em>
        <Ps id="ana" a={a} x={760} y={1080} s={1.55} {...ANA} expr={o.triste === false ? "calmo" : "triste"} olho={[16, 8]} maoE={[-60, -140]} maoD={[120, -170]}
          frente={<LagrimaP k={k01(a, M.nada - 0.1, M.nada + 0.5)} />} />
        <PopIn a={a} t={T.I2b - 0.4} x={1580} y={360} s={0.85} rot={6}>
          <Folhinha n={a >= M.nada - 0.05 ? "+" + n : String(n)} sub={n > 1 ? "ANOS" : "ANO"} vira={a < M.nada && a >= c0 ? Math.max(0, (((a - c0) % 0.28) / 0.28 - 0.6) / 0.4) : 0} />
        </PopIn>
      </S_>
    </>
  );
};

export const PLANOS2: Plano[] = [
  // 25 · "Dois: o silêncio de Deus não é esquecimento." — selo 2 sobre a casa; a folhinha conta rápido
  {
    de: T.I2a - 0.12, virada: true, cam: push(1.0, 1.06, 960, 540),
    cena: (a) => (
      <>
        <F n="ep8/lar" />
        <S_>
          <SeloItem a={a} t={T.I2a + 0.15} n={2} x={760} y={430} s={1.3} />
          <PopIn a={a} t={M.anos - 0.15} x={1360} y={540} s={1} rot={6}>
            <Folhinha n={String(Math.max(1, Math.min(9, 1 + Math.floor((a - M.anos) / 0.12))))} sub="ANOS" vira={a >= M.anos && a < M.anos + 1 ? Math.max(0, (((a - M.anos) % 0.12) / 0.12 - 0.6) / 0.4) : 0} />
          </PopIn>
        </S_>
      </>
    ),
    tremor: (a) => tremor(a, [T.I2a + 0.15], 14, 0.3),
  },
  // 26 · "Ana queria um filho. Ano após ano… nada." — o berço vazio; a folhinha conta; "nada"
  {
    de: T.I2b - 0.12, cam: (a) => camEntre(a, T.I2b, M.nada + 0.5, [1.0, 960, 560], [1.1, 1000, 600]),
    cena: (a) => cenaAna(a),
  },
  // 27 · "E a outra mulher do marido dela, cheia de filhos, humilhava Ana até ela chorar e não comer." — Penina e os filhos; Ana chora; o prato intocado
  {
    de: T.I2c - 0.12, cam: (a) => camEntre(a, T.I2c, M.comer + 0.6, [1.0, 960, 560], [1.06, 900, 580]),
    cena: (a) => {
      const entra = ir(a, T.I2c, M.cheia, 0, 1, Easing.out(Easing.cubic));
      const aponta = k01(a, M.humilhava - 0.15, M.humilhava + 0.1);
      const [sx, sy] = amassa(a, [M.humilhava], 0.18);
      return (
        <>
          <F n="ep8/lar" />
          <S_>
            <Ps id="ana27" a={a} x={540} y={1080} s={1.5} {...ANA} expr="triste" olho={[16, 10]} maoE={[-14, -230]} maoD={[14, -230]} ss={[sx, sy]} frente={<LagrimaP k={k01(a, M.chorar - 0.1, M.chorar + 0.4)} />} />
            <PopIn a={a} t={M.comer - 0.1} x={820} y={960} s={1}><Prato /></PopIn>
            {[0, 1, 2].map((i) => {
              const t = M.filhos - 0.1 + i * 0.12;
              return a > t ? <Ps key={i} id={`cr27${i}`} a={a} k={i} x={1240 + i * 170} y={1080 + (i % 2) * 10} s={0.95} {...CRIANCA(i)} expr="sorriso" olho={[-14, -6]} maoE={[-70, -170]} maoD={[70, -170]} /> : null;
            })}
            <Ps id="pn27" a={a} x={1900 - entra * 700} y={1080 - passo(a, 3) * 10 * (1 - entra)} s={1.55} {...PENINA} expr={aponta > 0.5 ? "fala" : "sorriso"} boca={aponta > 0.5 ? 0.5 + 0.3 * Math.sin(a * 14) : undefined}
              olho={[-16, -4]} maoE={[-60 - 150 * aponta, -140 - 120 * aponta]} dedoE={aponta > 0.5} maoD={[80, -150]} />
          </S_>
        </>
      );
    },
  },
  // 28 · "No templo, Ana orou de um jeito estranho: os lábios se mexiam, mas a voz não saía." — santuário; balão vazio
  {
    de: T.I2d - 0.12, cam: (a) => camEntre(a, T.I2d, M.saia + 0.6, [1.0, 960, 560], [1.3, 860, 420], Easing.inOut(Easing.cubic)),
    cena: (a) => (
      <>
        <F n="ep9/santuario" />
        <S_>
          <Ps id="ana28" a={a} x={820} y={1080} s={1.6} {...ANA} expr={a > M.labios ? "fala" : "olhos-fechados"} boca={a > M.labios ? 0.1 + 0.35 * Math.abs(Math.sin(a * 11)) : undefined} olho={[0, 0]} {...ORA_P}
            frente={<LagrimaP k={k01(a, M.orou, M.estranho)} />} />
          {a > M.labios - 0.1 && <Em x={1140} y={360} s={1.1}><BalaoMudo a={a} k={mola(a, M.labios - 0.1)} /></Em>}
          {a > M.voz && <PopIn a={a} t={M.voz} x={1260} y={300} s={0.8}><g><circle r={60} fill="#fbf8f1" stroke={COR.tinta} strokeWidth={5} /><path d="M-34 -34 L34 34" stroke={COR.verm} strokeWidth={12} strokeLinecap="round" /><path d="M-14 -20 q14 -12 28 0 l0 30 q-14 12 -28 0 z" fill="none" stroke={COR.tinta} strokeWidth={5} /></g></PopIn>}
        </S_>
      </>
    ),
  },
  // 29 · "O sacerdote achou que ela tava bêbada. E ela disse:" — Eli de cara feia; a jarra com "?"
  {
    de: T.I2e - 0.12, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const acusa = k01(a, M.bebada - 0.2, M.bebada + 0.1);
      return (
        <>
          <F n="ep9/santuario" />
          <S_>
            <Ps id="eli29" a={a} x={1320} y={1080} s={1.55} {...ELI} expr={acusa > 0.5 ? "fala" : "calmo"} boca={acusa > 0.5 ? 0.2 + 0.5 * Math.abs(Math.sin(a * 12)) : undefined} olho={[-16, 4]}
              maoE={[-60 - 140 * acusa, -140 - 80 * acusa]} dedoE={acusa > 0.5} maoD={[60, -140]} />
            <Ps id="ana29" a={a} x={620} y={1080} s={1.5} {...ANA} expr={a > M.bebada ? "espanto" : "olhos-fechados"} olho={[16, 0]} {...(a > M.bebada ? { maoE: [-60, -160] as [number, number], maoD: [80, -200] as [number, number] } : ORA_P)} />
            <PopIn a={a} t={M.bebada - 0.1} x={960} y={420} s={1.05} rot={-8}><g><Jarra /><g transform="translate(70 -110)"><Interroga s={0.8} /></g></g></PopIn>
          </S_>
        </>
      );
    },
  },
  // 30 · Ana: "Não, meu senhor. Eu tava derramando a minha alma diante do Senhor." — close; a luz sobe dela
  {
    de: T.AN1 - 0.12, cam: (a) => camEntre(a, T.AN1, M.senhorA + 0.6, [1.25, 920, 450], [1.12, 920, 420]),
    cena: (a) => {
      const k = ir(a, M.derramando - 0.1, M.senhorA + 0.4, 0, 1, Easing.out(Easing.quad));
      return (
        <>
          <F n="ep9/santuario" />
          <S_>
            {k > 0 && <Brilho cx={920} cy={300} rx={420 * k} ry={520 * k} cor="#fff1c4" op={0.55 * k} />}
            <Em x={920} y={760} s={1.2}><AlmaDerramada a={a} k={k} h={760} /></Em>
            <Ps id="ana30" a={a} x={920} y={1130} s={1.75} {...ANA} expr={a < M.derramando ? "fala" : "triste"} boca={0.12 + 0.5 * fala("AN1", a)} olho={[0, -4 - 10 * k]}
              maoE={[-120 + 40 * (1 - k), -200 - 60 * k]} maoD={[120 - 40 * (1 - k), -200 - 60 * k]} frente={<LagrimaP />} />
          </S_>
        </>
      );
    },
  },
  // 31 · "Ela foi embora, comeu… e o rosto dela não tava mais triste. Antes de ver qualquer resposta." — o berço continua vazio, mas ela sorri
  {
    de: T.I2f - 0.12, cam: (a) => camEntre(a, M.rosto - 0.4, M.resposta + 0.5, [1.0, 960, 560], [1.2, 820, 460], Easing.inOut(Easing.cubic)),
    cena: (a) => {
      const sorri = k01(a, M.triste - 0.1, M.triste + 0.3);
      return (
        <>
          <F n="ep8/lar" />
          <S_>
            {sorri > 0 && <Brilho cx={760} cy={600} rx={420 * sorri} ry={420 * sorri} cor="#fff1c4" op={0.5} />}
            <Em x={1300} y={930} s={1.25}><Berco /></Em>
            <PopIn a={a} t={M.comeu - 0.2} x={1000} y={980} s={0.9}><g><Prato />{a > M.comeu + 0.2 && <path d="M-50 -14 C-50 -54 20 -54 20 -14 Z" fill="#efe4cc" stroke={COR.tinta} strokeWidth={4} />}</g></PopIn>
            <Ps id="ana31" a={a} x={760} y={1080} s={1.55} {...ANA} expr={sorri > 0.5 ? "sorriso" : "calmo"} olho={[16, -4]} maoE={[-60, -140]} maoD={a < M.rosto ? [150, -230] : [90, -160]} />
            {a > M.antes - 0.1 && <PopIn a={a} t={M.antes - 0.1} x={1300} y={640} s={0.9}><Interroga s={1} cor={COR.tinta} /></PopIn>}
          </S_>
        </>
      );
    },
  },
  // 32 · "E o Senhor se lembrou dela. Nasceu Samuel. Porque do Senhor eu o pedi." — o bebê no colo; selo 1SM 1:20
  {
    de: T.I2g - 0.12, cam: (a) => camEntre(a, T.I2g, M.pedi + 0.6, [1.0, 960, 560], [1.1, 900, 520]),
    cena: (a) => {
      const chega = mola(a, M.nasceu);
      return (
        <>
          <F n="ep8/amanhecer" />
          <S_>
            <Brilho cx={900} cy={600} rx={420 + 200 * chega} ry={460} cor="#fff1c4" op={0.75 * Math.max(chega, k01(a, M.lembrou, M.lembrou + 0.5))} />
            <Ps id="ana32" a={a} x={900} y={1080} s={1.6} {...ANA} expr={a > M.samuel ? "choro-alegre" : "sorriso"} olho={[14, 10]} maoE={[-30, -170]} maoD={[70, -170]}
              frente={a > M.nasceu - 0.1 ? <g transform={`translate(10 -128) scale(${0.62 * chega})`}><Bebe ri={a > M.samuel} /></g> : undefined} />
            <PopIn a={a} t={M.samuel} x={1340} y={340} s={1} rot={-4}>
              <g><path d="M-190 -60 L190 -66 L196 56 L-194 62 Z" fill="#fbf8f1" stroke={COR.tinta} strokeWidth={6} /><text x={0} y={30} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={84} fill={COR.verm}>SAMUEL</text></g>
            </PopIn>
            {a > M.pedi && <Em x={1420} y={700} s={1}><g transform={`scale(${1 + 0.6 * (1 - mola(a, M.pedi))})`}><SeloRef txt="1SM 1:20" r={120} rot={-8} /></g></Em>}
            <Impacto a={a} de={M.pedi} x={1420} y={700} r={110} />
            <Brilhos a={a} pts={a > M.samuel ? [[760, 640, 18], [1060, 600, 16], [900, 480, 14]] : []} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.pedi], 10, 0.3),
  },
  // 33 · "Ana pediu um filho. Deus tava preparando um profeta, o que ia ungir o rei Davi." — o pedido pequeno; a resposta grande (Samuel unge Davi)
  {
    de: T.I2h - 0.12, cam: (a) => camEntre(a, M.deus - 0.2, M.davi + 0.6, [1.0, 960, 540], [1.04, 1060, 540]),
    cena: (a) => {
      const g = mola(a, M.deus - 0.1);
      const unge = k01(a, M.ungir - 0.1, M.davi + 0.3);
      return (
        <>
          <F n="ep8/escrivaninha" />
          <S_>
            <PopIn a={a} t={T.I2h} x={380 - 40 * g} y={560} s={1 - 0.25 * g} rot={-4}>
              <g>
                <path d="M-230 -230 L230 -236 L236 230 L-234 236 Z" fill="#fbf8f1" stroke={COR.tinta} strokeWidth={6} />
                <text x={0} y={-170} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={50} fill={COR.tinta}>ELA PEDIU</text>
                <g transform="translate(0 60) scale(1.3)"><Bebe ri /></g>
              </g>
            </PopIn>
            {a > M.deus - 0.1 && (
              <Em x={1180} y={560} s={0.6 + 0.45 * g}>
                <g>
                  <path d="M-560 -400 L560 -410 L570 400 L-566 410 Z" fill="#fff6dc" stroke={COR.tinta} strokeWidth={8} />
                  <Brilho cx={0} cy={0} rx={520} ry={360} cor="#fff1c4" op={0.8} />
                  <text x={0} y={-310} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={76} fill={COR.verm}>DEUS PREPARAVA</text>
                  <Ps id="sm33" a={a} x={-150} y={360} s={1.45} {...SAMUEL} expr="calmo" olho={[16, -4]} maoE={[-60, -140]} maoD={[150 + 40 * unge, -360]}
                    objD={<g transform="translate(-10 0) rotate(140)"><ChifreAzeite derrama={unge} /></g>} />
                  <Ps id="dv33" a={a} x={200} y={360} s={1.15} {...DAVI_MENINO} expr={unge > 0.6 ? "sorriso" : "olhos-fechados"} olho={[-16, -4]} {...ORA_P} />
                  {unge > 0.7 && <Brilhos a={a} pts={[[200, -80, 18], [120, -20, 14], [280, -40, 14]]} />}
                </g>
              </Em>
            )}
            {a > M.profeta - 0.05 && a < M.rei && <PopIn a={a} t={M.profeta - 0.05} x={1000} y={320} s={0.85}><g><path d="M-160 -44 L160 -48 L166 40 L-164 44 Z" fill="#fbf8f1" stroke={COR.tinta} strokeWidth={5} /><text x={0} y={22} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={60} fill={COR.tinta}>PROFETA</text></g></PopIn>}
            {a >= M.rei && <PopIn a={a} t={M.rei} x={1380} y={320} s={0.9} rot={4}><g><path d="M-160 -44 L160 -48 L166 40 L-164 44 Z" fill="#fbf8f1" stroke={COR.tinta} strokeWidth={5} /><text x={0} y={22} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={60} fill={COR.verm}>REI DAVI</text></g></PopIn>}
          </S_>
        </>
      );
    },
  },
  // 34 · "Às vezes, o silêncio é Deus preparando algo maior do que o seu pedido." — o bilhete pequeno da ovelha; atrás dele, um bilhete de luz gigante
  {
    de: T.I2i - 0.12, cam: (a) => camEntre(a, T.I2i, M.pedido + 0.6, [1.0, 960, 560], [1.08, 1000, 520]),
    cena: (a) => {
      const g = ir(a, M.silencio, M.maior + 0.4, 0, 1, Easing.out(Easing.cubic));
      return (
        <>
          <F n="ep8/amanhecer" />
          <S_>
            {g > 0 && <Brilho cx={1160} cy={480} rx={600 * g} ry={480 * g} cor="#fff1c4" op={0.8 * g} />}
            {g > 0 && <Em x={1160} y={470} s={0.4 + 3.2 * g} rot={-6 + 6 * g}><Bilhete dourado brilho={g} /></Em>}
            <Ov a={a} x={480} y={1070} s={1.5} expr={g > 0.6 ? "boquiaberta" : "doce"} reacao={g > 0.8} olho={[16, -16]} maoE={[-70, -140]} maoD={[110, -210]}
              objD={<g transform="translate(20 -30)"><Bilhete s={0.55} rot={-6} /></g>} />
            <Brilhos a={a} pts={g > 0.8 ? [[900, 260, 22], [1420, 300, 20], [1500, 700, 16], [860, 700, 16]] : []} />
          </S_>
        </>
      );
    },
  },
  // 35 · "Se você ora por alguma coisa há anos, escreve aqui: eu ainda espero. E fica, que a quarta é a mais forte." — a ovelha digita; o balão; o selo 4
  {
    de: T.M1 - 0.12, cam: push(1.0, 1.04, 960, 560),
    cena: (a) => {
      const kb = mola(a, M.ainda - 0.1, { damping: 10, stiffness: 240 });
      const sai = k01(a, M.fica - 0.1, M.fica + 0.3);
      return (
        <>
          <F n="ep8/lar" />
          <S_>
            <Ov a={a} x={420} y={1070} s={1.4} expr={a > M.escreve ? "doce" : "triste"} olho={[16, -6]} maoE={[60, -150]} maoD={[110, -170]} objD={<g transform="translate(-20 -20) scale(0.6)"><Celular /></g>} />
            {a > M.ainda - 0.1 && <Em x={1060 - 200 * sai} y={480 - 140 * sai} s={(2 - kb) * 0.85 * (1 - 0.35 * sai)} rot={-3}><BalaoComentario txt="EU AINDA ESPERO" tam={96} /></Em>}
            {a > M.quarta - 0.15 && <Em x={1420} y={760}><g transform={`scale(${(2.2 - 1.2 * mola(a, M.quarta - 0.15)) * 1.1})`}><Selo n={4} r={110} rot={8} interroga /></g></Em>}
            <Impacto a={a} de={M.quarta - 0.1} x={1420} y={760} r={150} />
            <QuadroImpacto a={a} t={M.ainda} x={1060} y={480} r={320} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.ainda, M.quarta - 0.1], 12, 0.3),
  },
];
void M.ana; void M.filho; void M.apos; void M.ano2; void M.outra; void M.templo; void M.mexiam; void M.sacerdote; void M.disse; void M.naoA; void M.alma; void M.diante;
void M.foi; void M.porque; void M.pediu; void M.filhoH; void M.preparando; void M.vezes; void M.ora; void M.anosM; void M.espero; void M.forte;
void CarimboGrande; void q; void ET; void H;
