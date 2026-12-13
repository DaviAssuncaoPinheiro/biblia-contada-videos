// Planos do ep. 7 — gancho (0–36 s) e item 1 "Ninguém vai faltar".
import { Easing } from "remotion";
import { COR, Carimbo } from "../../estilo/tintaPapel";
import { DISCIPULO, JESUS, Ovelha } from "../../estilo/personagens";
import { amassa, arco, balanco, congela, QuadroImpacto, tremor, Velocidade } from "../../estilo/dinamica";
import { Brilhos, camEntre, CarimboGrande, Chama, Em, Impacto, ir, MaoAberta, q, Xis } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Coroa, Celular, Livro } from "../05-o-que-o-diabo-nao-pode/elenco";
import { POVO } from "../06-miguel-vs-diabo/elenco";
import { Balao, ET, F, Gloria, H, Ov, Plano, Ps, push, S_ } from "./comum";
import { Bode, JOVEM, Labaredas, LivroGrande, MENDIGO, NuvemFoge, REI, RICO, TerraFoge } from "./elenco";
import { Interroga, k01, PaoIc, pk, Placa, PopIn, SacoDinheiro, Silhueta, Txt } from "./fx";
import { T, fala, palavra as w } from "./tempos";

export const M1_ = {
  segredo: w("H1", "segredo"), anunciado: w("H1", "anunciado"), telhados: w("H1", "telhados."),
  nao: T.H2, foi: w("H2", "Foi"), jesus: w("H2", "Jesus."),
  dia: T.H3, gente: w("H3", "gente"), milagre: w("H3", "milagre"), nunca: w("H3", "nunca"), conheci: w("H3", "conheci."), gente2: w("H3", "gente", 2), nada: w("H3", "nada"), vem: w("H3", "vem,"), bendito: w("H3", "bendito."),
  mas: T.H4, grupo: w("H4", "grupo"), nem: w("H4", "nem"), julgamento: w("H4", "julgamento."), fica: w("H4", "Fica"), final: w("H4", "final,"), saber: w("H4", "saber"), nele: w("H4", "nele."),
  nome: T.H5, juizo: w("H5", "Juízo"), ninguem: w("H5", "Ninguém"), data: w("H5", "data."), masB: w("H5", "Mas"), biblia: w("H5", "Bíblia"), cinco: w("H5", "cinco"), cenas: w("H5", "cenas."),
  um: T.I1a, faltar: w("I1a", "faltar."),
  homem: w("I1b", "homem"), morre: w("I1b", "morre"), vez: w("I1b", "vez"), depois: w("I1b", "depois"), juizo1: w("I1b", "juízo."),
  joao: w("I1c", "João"), grande: w("I1c", "grande"), trono: w("I1c", "trono"), sentado: w("I1c", "sentado"), santo: w("I1c", "santo,"), terra: w("I1c", "terra"), fugiram: w("I1c", "fugiram"),
  diante: w("I1d", "diante"), todos: w("I1d", "todos"), grandes: w("I1d", "Grandes"), pequenos: w("I1d", "pequenos."), mar: w("I1d", "mar"), entregou: w("I1d", "entregou"),
  rei: T.I1e, fila: w("I1e", "fila."), chega: w("I1e", "chega"), dinheiro: w("I1e", "dinheiro,"), cargo: w("I1e", "cargo"), seguidor: w("I1e", "seguidor."), so: w("I1e", "Só"), vida: w("I1e", "vida."),
};
const M = M1_;

/** balões de segredo que explodem do megafone */
const SEGREDOS = ["EU MENTI", "NINGUÉM PODE SABER", "APAGA ISSO", "ELE NUNCA VAI DESCOBRIR", "FOI EU"];

export const PLANOS1: Plano[] = [
  // ================================================================ GANCHO
  // 1 · quadro 0: ovelha grande e frontal com o celular, "SEU SEGREDO" já na tela; câmera recua no "anunciado"
  {
    de: 0, cam: (a) => camEntre(a, M.anunciado - 0.35, M.anunciado, [1.3, 960, 520], [1.0, 960, 540], Easing.out(Easing.cubic)),
    cena: (a) => {
      const hit = M.anunciado;
      const [sx, sy] = amassa(a, [hit], 0.3);
      const pulo = a > hit ? Math.max(0, Math.sin(ir(a, hit, hit + 0.45, 0, Math.PI)) * 60) : 0;
      return (
        <>
          <F n="telhados" />
          <S_>
            <Brilho cx={960} cy={560} rx={520} ry={420} cor="#fff1c8" op={0.55} />
            {/* megafone no telhado do meio aparece no hit */}
            {/* arauto no eirado (teto plano) anunciando */}
            {a > hit - 0.15 && <Ps id="arauto" a={a} x={470} y={ir(a, hit - 0.15, hit + 0.1, 620, 506, Easing.out(Easing.back(1.6)))} s={0.95} {...POVO(0)} expr="espanto" maoE={[-46, -300]} maoD={[46, -300]} />}
            {SEGREDOS.map((t, i) => {
              const t0 = hit + 0.05 + i * 0.22;
              if (a < t0) return null;
              const [x, y] = arco(a, t0, t0 + 0.7, [470, 190], [[900, 1300, 1650, 820, 1500][i], [150, 120, 250, 330, 420][i]], 160, Easing.out(Easing.quad));
              return <Balao key={i} x={x} y={y} texto={t} k={pk(a, t0)} tam={40} cauda={[60, 40]} rot={i % 2 ? 3 : -3} />;
            })}
            <Ov a={a} x={960} y={1000} s={1.85} ss={[sx, sy]} pulo={pulo} expr={a > hit ? "boquiaberta" : "nervosa"} olho={a > hit ? [10, -10] : [0, 4]}
              suor={a > hit} maoE={a > hit ? [-120, -250] : [-60, -120]} maoD={a > hit ? [120, -250] : [40, -130]}
              objD={a > hit ? undefined : <g transform="translate(10 -40) scale(0.7)"><Celular><Txt x={0} y={-30} t="psiu…" tam={28} /><Txt x={0} y={20} t="🤫" tam={40} /></Celular></g>} />
            <QuadroImpacto a={a} t={hit} x={470} y={220} r={260} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.anunciado], 20, 0.45),
    hud: () => <H>{ET("SEU SEGREDO", -0.4, 960, 150, 96, -3, COR.verm)}{ET("DE CIMA DOS TELHADOS", M.telhados - 0.1, 960, 290, 60, 2)}</H>,
  },
  // 2 · "Não sou eu que tô dizendo. Foi Jesus." — ovelha nega com as mãos; Jesus entra na luz
  {
    de: M.nao - 0.1, cam: push(1.05, 1.12, 960, 540),
    cena: (a) => {
      const ent = M.jesus - 0.15;
      const [jx] = arco(a, ent - 0.3, ent + 0.15, [1700, 1000], [1300, 1000], 0, Easing.out(Easing.back(1.4)));
      return (
        <>
          <F n="monte" />
          <S_>
            {a > ent - 0.3 && <Brilho cx={1300} cy={620} rx={420 * k01(a, ent - 0.3, ent + 0.3)} ry={460} cor="#fff3c4" op={0.9} />}
            <Ov a={a} x={a > ent ? 560 : 860} y={990} s={1.5} expr={a > ent ? "boquiaberta" : "sem-graca"} olho={a > ent ? [14, -4] : [0, 0]}
              maoE={[-120 + Math.sin(a * 18) * (a < M.foi ? 20 : 0), -200]} maoD={[120 - Math.sin(a * 18) * (a < M.foi ? 20 : 0), -200]} />
            {a > ent - 0.3 && <Ps id="j2" a={a} x={jx} y={1000} s={1.45} {...JESUS} expr="calmo" brilho={0.25} maoE={[-90, -140]} maoD={[90, -140]} />}
            <Brilhos a={a} pts={[[1180, 300, 26], [1460, 360, 20], [1360, 240, 16]]} />
          </S_>
        </>
      );
    },
    hud: (a) => <H>{ET("NÃO SOU EU", M.nao, 560, 300, 64, -3)}{ET("FOI JESUS", M.jesus, 1300, 230, 84, 3, COR.verm)}<Carimbo texto="LUCAS 12:3" de={q(M.jesus + 0.2)} /></H>,
  },
  // 3 · "gente que fez milagre no nome dele… ouvindo: eu nunca te conheci" — o homem dos milagres e a porta que fecha
  {
    de: M.dia - 0.1, cam: push(1.0, 1.1, 960, 560),
    cena: (a) => {
      const hit = M.nunca;
      const lt = congela(a, [hit], 5);
      const fecha = ir(lt, hit - 0.1, hit + 0.12, 0, 1, Easing.in(Easing.quad));
      return (
        <>
          <F n="tronoBranco" />
          <S_>
            {/* plateia aplaudindo */}
            {[300, 430, 1490, 1620].map((x, i) => <Ps key={i} id={"pl" + i} a={a} k={i} x={x} y={1040} s={0.8} {...POVO(i)} expr={a > hit ? "espanto" : "sorriso"} maoE={a < hit ? [-30 + Math.sin(a * 20 + i) * 20, -230] : [-70, -110]} maoD={a < hit ? [30 - Math.sin(a * 20 + i) * 20, -230] : [70, -110]} />)}
            <Ps id="mil" a={a} x={960} y={1010} s={1.4} {...RICO} expr={a > hit ? "medo" : "sorriso"} olho={a > hit ? [0, -6] : [0, 0]} maoE={a < hit ? [-160, -330] : [-90, -200]} maoD={a < hit ? [160, -330] : [90, -200]} />
            {a < hit && a > M.milagre - 0.1 && <Brilhos a={a} pts={[[740, 480, 34], [1180, 480, 34], [820, 380, 22], [1100, 380, 22], [960, 300, 28]]} />}
            {/* porta de luz que se fecha na frente dele */}
            {fecha > 0 && (
              <g>
                                <rect x={-20 + 980 * fecha - 980} y={40} width={980} height={1060} fill="#5a3f30" stroke={COR.tinta} strokeWidth={8} />
                <rect x={1920 - 980 * fecha + 20} y={40} width={980} height={1060} fill="#5a3f30" stroke={COR.tinta} strokeWidth={8} />
              </g>
            )}
            <QuadroImpacto a={a} t={hit + 0.1} x={960} y={540} r={360} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.nunca + 0.1], 18, 0.4),
    hud: (a) => <H>{ET("FEZ MILAGRE", M.milagre, 960, 160, 70, -3)}{a > M.nunca && ET("“NUNCA TE CONHECI”", M.nunca + 0.1, 960, 470, 88, -2, "#fff7e8", COR.verm)}</H>,
  },
  // 4 · "E gente que achava que não tinha feito nada… vem, bendito" — moça dando pão a um mendigo; luz de ouro
  {
    de: M.gente2 - 0.1, cam: push(1.0, 1.12, 960, 560, 900, 540),
    cena: (a) => {
      const luz = k01(a, M.vem - 0.2, M.vem + 0.5);
      return (
        <>
          <F n="vila" />
          <S_>
            {luz > 0 && <path d={`M${780 - 160 * luz} -40 L${780 + 160 * luz} -40 L${780 + 300 * luz} 1080 L${780 - 300 * luz} 1080 Z`} fill="#fff3c4" opacity={0.65 * luz} />}
            <Ps id="moca" a={a} x={780} y={1000} s={1.35} {...JOVEM} expr={a > M.vem ? "choro-alegre" : a > M.nada ? "surpresa" : "sorriso"} brilho={luz * 0.4}
              maoD={[150, -170]} objD={<g transform="translate(20 -10) scale(0.6)"><PaoIc /></g>} maoE={a > M.vem ? [-110, -260] : [-70, -110]} />
            <Ps id="mend" a={a} k={2} x={1220} y={1020} s={1.15} {...MENDIGO} expr={a > M.vem ? "sorriso" : "triste"} maoE={[-110, -150]} esp />
            {a > M.nada - 0.1 && a < M.vem && <PopIn a={a} t={M.nada - 0.1} x={600} y={400}><Interroga s={0.8} /></PopIn>}
            {luz > 0 && <Brilhos a={a} pts={[[640, 300, 30], [900, 240, 24], [780, 160, 36], [980, 420, 20]]} />}
          </S_>
        </>
      );
    },
    hud: (a) => <H>{ET("“NÃO FIZ NADA”", M.nada, 560, 220, 62, -3)}{a > M.vem && ET("“VEM, BENDITO”", M.vem, 1240, 300, 86, 3, "#5a3a10", "#f6dc8a")}</H>,
  },
  // 5 · "Mas tem um grupo que nem entra nesse julgamento" — tribunal; um grupo brilhando fora da fila com "?"
  {
    de: M.mas - 0.12, cam: push(1.0, 1.15, 960, 560, 1200, 560),
    cena: (a) => (
      <>
        <F n="tronoBranco" />
        <S_>
          {/* fila para o tribunal */}
          {[200, 330, 460, 590].map((x, i) => <Em key={i} x={x} y={1000} s={1.1}><Silhueta cor="#6a6070" /></Em>)}
          <path d="M120 820 L760 820" stroke="#8f3427" strokeWidth={10} />
          {/* o grupo misterioso, de fora da fila */}
          {[1180, 1360, 1540].map((x, i) => (
            <PopIn key={i} a={a} t={M.grupo + i * 0.12} x={x} y={1010} s={1.25}>
              <circle cx={0} cy={-110} r={150} fill="#fff3c4" opacity={0.55} />
              <Silhueta cor="#f6edd8" />
              <g transform="translate(0 -270)"><Interroga s={0.55} /></g>
            </PopIn>
          ))}
          {a > M.nem && <g transform={`translate(1360 560) scale(${pk(a, M.nem)})`}><Placa texto="NEM ENTRA" tam={60} cor={COR.verm} /></g>}
        </S_>
      </>
    ),
    hud: () => <H>{ET("UM GRUPO", M.grupo, 1360, 230, 74, 3)}</H>,
  },
  // 6 · "Fica até o final, que você vai saber se tá nele" — ovelha aponta pra você
  {
    de: M.fica - 0.1, cam: push(1.15, 1.3, 960, 520, 960, 480),
    cena: (a) => {
      const barra = k01(a, M.fica, M.nele + 0.4);
      return (
        <>
          <F n="monte" />
          <S_>
            <Ov a={a} x={960} y={1060} s={2.1} expr={a > M.saber ? "fala" : "doce"} boca={fala("H4", a) || undefined} maoD={[110, -230]} maoE={[-80, -90]} olho={[0, 2]} />
            <g transform="translate(560 860)">
              <rect x={-300} y={-22} width={600} height={44} rx={22} fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={5} />
              <rect x={-294} y={-16} width={588 * barra} height={32} rx={16} fill={COR.verm} />
              <Txt x={330} y={18} t="FINAL" tam={44} anc="start" />
            </g>
          </S_>
        </>
      );
    },
    hud: (a) => <H>{ET("FICA ATÉ O FINAL", M.fica, 600, 250, 70, -3)}{ET("VOCÊ TÁ NELE?", M.saber, 1380, 330, 70, 3, COR.verm)}</H>,
  },
  // 7 · "O nome desse dia é Juízo Final" — a câmera revela o grande trono; a glória acende no "Juízo" com o carimbo
  {
    de: M.nome - 0.12, cam: (a, de) => camEntre(a, de, M.juizo, [1.7, 960, 900], [1.0, 960, 540], Easing.inOut(Easing.cubic)),
    cena: (a) => {
      const hit = M.juizo + 0.05;
      return (
        <>
          <F n="tronoBranco" />
          <S_>
            {a > hit - 0.1 && <Gloria a={a} x={960} y={430} r={190} pulso={0.5 + 0.8 * (1 - k01(a, hit, hit + 0.6))} />}
            <Impacto a={a} de={hit} x={960} y={430} r={260} n={14} />
            <CarimboGrande texto="JUÍZO FINAL" a={a} de={hit + 0.05} x={960} y={700} s={1.25} />
            <QuadroImpacto a={a} t={hit} x={960} y={430} r={320} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.juizo + 0.05], 22, 0.45),
  },
  // 8 · "Ninguém sabe a data" — Jesus ensinando no Monte das Oliveiras (Mt 24:3,36); a ovelha com "?"
  {
    de: M.ninguem - 0.1, cam: push(1.05, 1.12, 960, 540),
    cena: (a) => (
      <>
        <F n="monte" />
        <S_>
          <Ps id="jm" a={a} x={560} y={1000} s={1.35} {...JESUS} expr="fala" boca={fala("H5", a) || undefined} maoD={[150, -260]} />
          {[0, 1].map((i) => <Ps key={i} id={"d" + i} a={a} k={i + 1} x={1060 + i * 260} y={1030} s={1.1} {...DISCIPULO(i)} expr="surpresa" olho={[-12, -4]} />)}
          <Ov a={a} x={1600} y={1040} s={1.1} expr="sem-graca" maoE={[-120, -200 - balanco(a, [M.data], 20, 3)]} maoD={[120, -200 - balanco(a, [M.data], 20, 3)]} olho={[-10, -6]} />
          <PopIn a={a} t={M.data - 0.15} x={1200} y={330} s={1.1}><Placa texto="O DIA E A HORA: ?" tam={60} cor={COR.verm} /></PopIn>
        </S_>
      </>
    ),
    hud: () => <H><Carimbo texto="MATEUS 24:36" de={q(M.data)} /></H>,
  },
  // 9 · "Mas a Bíblia mostra como ele vai ser, em cinco cenas" — a Bíblia abre e solta 5 quadros numerados
  {
    de: M.masB - 0.1, cam: push(1.0, 1.05, 960, 540),
    cena: (a) => (
      <>
        <F n="tronoBranco" />
        <S_>
          <g transform="translate(960 900)"><Livro aberto={a > M.biblia ? 1 : 0} brilho={k01(a, M.biblia, M.biblia + 0.4)} s={2} /></g>
          {[0, 1, 2, 3, 4].map((i) => {
            const t0 = M.cinco - 0.25 + i * 0.13;
            if (a < t0) return null;
            const [x, y] = arco(a, t0, t0 + 0.4, [960, 820], [360 + i * 300, 430 + (i % 2) * 40], 200, Easing.out(Easing.quad));
            const [sx, sy] = amassa(a, [t0 + 0.4], 0.16);
            return (
              <g key={i} transform={`translate(${x} ${y}) rotate(${(i - 2) * 4}) scale(${0.9 * sx} ${0.9 * sy})`}>
                <rect x={-120} y={-150} width={240} height={300} rx={10} fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={6} />
                <rect x={-100} y={-130} width={200} height={190} fill={["#efe9dc", "#fff3c4", "#e8d9b9", "#b9c38c", "#e8743a"][i]} stroke={COR.tinta} strokeWidth={4} />
                <g transform="translate(0 -30)">
                  {i === 0 && <g transform="translate(0 80) scale(0.5)">{[-80, 0, 80].map((x) => <g key={x} transform={`translate(${x} 0)`}><Silhueta /></g>)}</g>}
                  {i === 1 && <MaoAberta s={2.2} marca />}
                  {i === 2 && <g transform="scale(0.2)"><LivroGrande /></g>}
                  {i === 3 && <g transform="translate(0 80) scale(0.32)"><g transform="translate(-110 0)"><Ovelha /></g><g transform="translate(120 0)"><Bode /></g></g>}
                  {i === 4 && <g transform="translate(0 70)"><Labaredas a={a} x0={-70} x1={70} y={0} n={4} alt={90} /></g>}
                </g>
                <Txt x={0} y={130} t={String(i + 1)} tam={80} cor={COR.verm} />
              </g>
            );
          })}
        </S_>
      </>
    ),
    hud: () => <H>{ET("5 CENAS", M.cinco, 960, 150, 96, -3, COR.verm)}</H>,
  },
  // ================================================================ ITEM 1 — NINGUÉM VAI FALTAR
  // 10 · fila sem fim até o horizonte; a ovelha entra nela
  {
    de: M.um, virada: true, cam: push(1.0, 1.12, 960, 560, 1100, 600),
    cena: (a) => (
      <>
        <F n="tronoBranco" />
        <S_>
          {Array.from({ length: 14 }, (_, i) => {
            const s = 1.2 * Math.pow(0.82, i), x = 1500 - i * 90 * Math.pow(0.85, i) - 40, y = 1060 - i * 34 * Math.pow(0.9, i);
            return <Em key={i} x={x} y={y} s={s}><Silhueta cor={i % 2 ? "#6a6070" : "#7a6a5e"} /></Em>;
          }).reverse()}
          <Ov a={a} x={ir(a, M.um, M.faltar, 1900, 1700, Easing.out(Easing.quad))} y={1060} s={1.2} expr="surpresa" olho={[-12, -6]} pulo={Math.abs(Math.sin(a * 10)) * 14 * (a < M.faltar ? 1 : 0)} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("NINGUÉM FALTA", M.faltar, 1250, 360, 76, 3, COR.verm)}</H>,
  },
  // 11 · "o homem morre uma vez só. E depois disso, vem o juízo" — a candeia se apaga uma vez; o trono aparece
  {
    de: M.homem - 0.2, cam: push(1.1, 1.2, 1100, 540, 1000, 520),
    cena: (a) => {
      const apaga = k01(a, M.morre, M.vez + 0.2);
      const hit = M.juizo1 + 0.05;
      return (
        <>
          <F n={a > M.depois - 0.1 ? "tronoBranco" : "casa"} />
          <S_>
            {a < M.depois - 0.1 && (
              <g transform="translate(1100 640) scale(2.6)">
                <path d="M-70 10 C-50 -30 50 -30 70 10 L90 0 L100 16 L-70 20 Z" fill="#b5683c" stroke={COR.tinta} strokeWidth={4} />
                {apaga < 1 && <g transform={`translate(90 -2) scale(${1 - apaga})`}><Chama a={a} s={0.6} /></g>}
                {apaga > 0.6 && <path d={`M90 -10 q-14 -20 4 -40 q16 -20 0 -44`} stroke="#8a8078" strokeWidth={4} fill="none" opacity={1 - k01(a, M.vez + 0.2, M.depois)} />}
              </g>
            )}
            {a < M.depois - 0.1 && <PopIn a={a} t={M.vez} x={1100} y={260}><Placa texto="UMA VEZ SÓ" tam={70} cor={COR.verm} /></PopIn>}
            {a > M.depois - 0.1 && <Gloria a={a} x={960} y={430} r={170} pulso={0.4 + 0.6 * (1 - k01(a, hit, hit + 0.5))} />}
            <QuadroImpacto a={a} t={hit} x={960} y={430} r={280} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.juizo1 + 0.05], 14, 0.35),
    hud: () => <H>{ET("DEPOIS, O JUÍZO", M.juizo1, 960, 760, 72, 2, COR.verm)}<Carimbo texto="HEBREUS 9:27" de={q(M.vez)} /></H>,
  },
  // 12 · "João viu um grande trono branco" — câmera sobe do chão de nuvem até o trono; a glória no assento
  {
    de: M.joao - 0.15, cam: (a, de) => camEntre(a, de, M.trono + 0.4, [1.6, 960, 860], [1.0, 960, 540], Easing.inOut(Easing.cubic)),
    cena: (a) => (
      <>
        <F n="tronoBranco" />
        <S_>
          <Gloria a={a} x={960} y={420} r={200} pulso={0.4 + 0.3 * Math.sin(a * 3) + k01(a, M.trono, M.trono + 0.4)} />
          <Brilhos a={a} pts={[[600, 260, 26], [1320, 300, 30], [1460, 180, 18], [480, 380, 20]]} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("UM GRANDE TRONO BRANCO", M.grande, 960, 160, 70, -2)}</H>,
  },
  // 13 · "tão santo, que a terra e o céu fugiram" — a Terra e uma nuvem saem correndo (velocidade)
  {
    de: M.santo - 0.15, cam: push(1.0, 1.06, 960, 540),
    cena: (a) => {
      const sai = M.fugiram;
      const tx = a < sai ? 760 : ir(a, sai, sai + 0.8, 760, -400, Easing.in(Easing.quad));
      const nx = a < sai ? 1260 : ir(a, sai + 0.1, sai + 0.9, 1260, 2400, Easing.in(Easing.quad));
      return (
        <>
          <F n="tronoBranco" />
          <S_>
            <Gloria a={a} x={960} y={420} r={170} pulso={0.6 + 0.3 * Math.sin(a * 4)} />
            <Em x={tx} y={720} s={1.1} rot={a > sai ? -10 : Math.sin(a * 30) * 3}><TerraFoge a={a} corre={a > sai - 0.3 ? 1 : 0} /></Em>
            <Em x={nx} y={330} s={1} rot={a > sai ? 10 : 0}><NuvemFoge a={a} corre={a > sai - 0.2 ? 1 : 0} /></Em>
            <Velocidade a={a} de={sai} ate={sai + 0.8} x={tx + 160} y={720} r={130} />
            <Velocidade a={a} de={sai + 0.1} ate={sai + 0.9} x={nx - 160} y={330} r={110} abre={-70} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("TÃO SANTO…", M.santo, 960, 160, 70, -2)}{ET("A TERRA E O CÉU FUGIRAM", M.fugiram, 960, 860, 62, 2, COR.verm)}<Carimbo texto="APOCALIPSE 20:11" de={q(M.terra)} /></H>,
  },
  // 14 · "diante do trono, todos os mortos. Grandes e pequenos." — multidão; um gigante e um pequenino lado a lado
  {
    de: M.diante - 0.2, cam: push(1.0, 1.1, 960, 600, 960, 640),
    cena: (a) => (
      <>
        <F n="tronoBranco" />
        <S_>
          <Gloria a={a} x={960} y={420} r={140} pulso={0.4} />
          {Array.from({ length: 3 }, (_, r) => Array.from({ length: 11 }, (_, i) => {
            const t0 = M.todos - 0.1 + (r * 11 + i) * 0.02;
            return <PopIn key={r * 20 + i} a={a} t={t0} x={140 + i * 165 + (r % 2) * 80} y={880 + r * 70} s={0.55 + r * 0.12}><Silhueta cor={["#6a6070", "#7a6a5e", "#5a6a70"][(i + r) % 3]} /></PopIn>;
          }))}
          <PopIn a={a} t={M.grandes} x={760} y={1060} s={1.6}><g><Silhueta cor="#7a3d6a" /><g transform="translate(0 -220) scale(0.6)"><Coroa /></g></g></PopIn>
          <PopIn a={a} t={M.pequenos} x={1120} y={1060} s={0.7}><Silhueta cor="#c9a46a" /></PopIn>
        </S_>
      </>
    ),
    hud: () => <H>{ET("TODOS OS MORTOS", M.todos, 960, 170, 74, -3)}{ET("GRANDES E PEQUENOS", M.grandes, 960, 300, 60, 2, COR.verm)}</H>,
  },
  // 15 · "Até o mar entregou os mortos" — onda sobe e devolve gente
  {
    de: M.mar - 0.4, cam: push(1.0, 1.08, 960, 560),
    cena: (a) => {
      const sobe = k01(a, M.mar - 0.3, M.entregou + 0.2);
      return (
        <>
          <F n="mar" />
          <S_>
            <path d={`M-40 ${1080 - 520 * sobe} C400 ${980 - 600 * sobe} 700 ${1100 - 420 * sobe} 1100 ${1000 - 560 * sobe} C1400 ${940 - 480 * sobe} 1700 ${1060 - 520 * sobe} 1960 ${1000 - 500 * sobe} L1960 1120 L-40 1120 Z`} fill="#6f95a8" stroke={COR.tinta} strokeWidth={7} opacity={0.95} />
            {[0, 1, 2, 3, 4].map((i) => {
              const t0 = M.entregou + 0.05 + i * 0.12;
              if (a < t0) return null;
              const [x, y] = arco(a, t0, t0 + 0.5, [500 + i * 230, 900], [400 + i * 280, 560 - (i % 2) * 60], 260, Easing.out(Easing.quad));
              return <Em key={i} x={x} y={y} s={0.9}><Silhueta cor="#f6edd8" /></Em>;
            })}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("ATÉ O MAR ENTREGOU", M.mar, 960, 170, 70, -2)}<Carimbo texto="APOCALIPSE 20:12-13" de={q(M.mar)} /></H>,
  },
  // 16 · "Rei e mendigo, na mesma fila" — lado a lado, frontais
  {
    de: M.rei - 0.15, cam: push(1.05, 1.12, 960, 540),
    cena: (a) => (
      <>
        <F n="tronoBranco" />
        <S_>
          <Ps id="rei" a={a} x={700} y={1020} s={1.45} {...REI} expr="surpresa" olho={[10, -4]} frente={<g transform="translate(0 -390) scale(0.9)"><Coroa /></g>} />
          <Ps id="men" a={a} k={2} x={1220} y={1020} s={1.45} {...MENDIGO} expr="calmo" olho={[-10, -4]} />
          <PopIn a={a} t={M.fila - 0.1} x={960} y={300}><Placa texto="MESMA FILA" tam={64} cor={COR.verm} /></PopIn>
        </S_>
      </>
    ),
    hud: () => <H>{ET("REI", M.rei, 700, 150, 70, -3)}{ET("MENDIGO", M.rei + 0.5, 1220, 150, 70, 3)}</H>,
  },
  // 17 · "Ninguém chega com dinheiro, cargo ou seguidor. Só com a própria vida." — itens com Xis; ovelha sozinha com o livro da vida dela
  {
    de: M.chega - 0.3, cam: push(1.0, 1.08, 960, 540),
    cena: (a) => {
      const itens = [
        { t: M.dinheiro, x: 420, el: <SacoDinheiro /> },
        { t: M.cargo, x: 960, el: <g transform="scale(1.5)"><Coroa /></g> },
        { t: M.seguidor, x: 1500, el: <Celular><Txt x={0} y={-20} t="1M" tam={46} cor={COR.verm} /><Txt x={0} y={30} t="seguidores" tam={22} /></Celular> },
      ];
      const fim = M.so - 0.1;
      return (
        <>
          <F n="tronoBranco" />
          <S_>
            {a < fim && itens.map((it, i) => (
              <g key={i}>
                <PopIn a={a} t={it.t - 0.1} x={it.x} y={480} s={1.6}>{it.el}</PopIn>
                <Xis a={a} de={it.t + 0.25} cx={it.x} cy={480} tam={240} />
              </g>
            ))}
            {a >= fim && (
              <>
                <Brilho cx={960} cy={640} rx={420} ry={380} cor="#fff3c4" op={0.8} />
                <Ov a={a} x={960} y={1000} s={1.7} expr="doce" maoE={[-50, -150]} maoD={[50, -150]}
                  objD={<g transform="translate(-50 -30) scale(0.55)"><Livro aberto={1} brilho={0.6} /></g>} />
              </>
            )}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("SÓ COM A PRÓPRIA VIDA", M.so, 960, 170, 72, -2, COR.verm)}</H>,
  },
];
