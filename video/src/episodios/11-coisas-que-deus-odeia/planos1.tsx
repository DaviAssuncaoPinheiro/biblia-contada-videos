// Planos do ep. 11 — gancho (0–26 s) e item 1 "olhos altivos" (Pv 6:17; Dn 4:30-33; Tg 4:6).
import React from "react";
import { Easing } from "remotion";
import { COR, Carimbo, FONTE, XErrado } from "../../estilo/tintaPapel";
import { amassa, arco, congela, QuadroImpacto, tremor } from "../../estilo/dinamica";
import { Brilhos, camEntre, CarimboGrande, Em, Impacto, ir, mola, q } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Balao } from "../05-o-que-o-diabo-nao-pode/comum";
import { Lupa } from "../06-miguel-vs-diabo/elenco";
import { LivroGrande } from "../07-juizo-final/elenco";
import { Interroga, k01, Placa, PopIn } from "../07-juizo-final/fx";
import { Selo } from "../08-o-que-deus-nao-pode/elenco";
import { CoracaoGrande, CoroaCabeca } from "../10-oracao-que-deus-nao-ouve/elenco";
import { ET, F, Gloria, H, ORA_O, Ov, OndaVoz, Plano, Ps, push, S_ } from "./comum";
import { Boi, Capim, GrupoFamilia, Msg, NABUCO, NABUCO_CAPIM, Pedestal } from "./elenco";
import { fala, T, palavra as w } from "./tempos";

export const M1_ = {
  odeia: w("H1", "odeia"), odeiaO: w("H1", "odeia", 2), escrito: w("H1", "escrito:"), proverbios: w("H1", "Provérbios"), seis: w("H1", "seis,"), dezesseis: w("H1", "dezesseis."),
  aprendeu: w("H2", "aprendeu"), amor: w("H2", "amor"), aceita: w("H2", "aceita"), tudo: w("H2", "tudo."), esquece: w("H2", "Esquece."),
  lista: w("H3", "lista"), sete: w("H3", "sete"), odeiaH3: w("H3", "odeia."), pelo: w("H3", "pelo"), uma: w("H3", "uma"), voce: w("H3", "você"), fez: w("H3", "fez"), semana: w("H3", "semana."),
  setima: w("H4", "sétima"), diferente: w("H4", "diferente."), texto: w("H4", "texto"), separa: w("H4", "separa"), outras: w("H4", "outras."), acontece: w("H4", "acontece…"), grupo: w("H4", "grupo"), familia: w("H4", "família."),
  um: T.I1a, olhos: w("I1a", "olhos"), altivos: w("I1a", "altivos."), olhar: w("I1a", "olhar"), acha: w("I1a", "acha"), acima: w("I1a", "acima"),
  rei: w("I1b", "rei"), nabuco: w("I1b", "Nabucodonosor"), subiu: w("I1b", "subiu"), terraco: w("I1b", "terraço"), disse: w("I1b", "disse:"), olha: w("I1b", "olha"),
  grande: w("I1b", "grande"), babilonia: w("I1b", "Babilônia"), construi: w("I1b", "construí"), poder: w("I1b", "poder."),
  palavra: w("I1c", "palavra"), boca: w("I1c", "boca"), eTirado: w("I1c", "E"), tirado: w("I1c", "tirado"), homens: w("I1c", "homens"), passou: w("I1c", "passou"), comer: w("I1c", "comer"), capim: w("I1c", "capim"), boi: w("I1c", "boi."),
  tiago: T.I1d, deus: w("I1d", "Deus"), resiste: w("I1d", "resiste"), orgulhosos: w("I1d", "orgulhosos,"), mas: w("I1d", "mas"), graca: w("I1d", "graça"), humildes: w("I1d", "humildes."),
};
const M = M1_;

/** os 7 selos no pergaminho */
export const SELOS7: [number, number][] = Array.from({ length: 7 }, (_, i) => [330 + i * 210, 590 + (i % 2) * 24 - 12]);
const ROT7 = [-8, 6, -4, 9, -6, 5, -9];

/** pergaminho com os 7 selos (aparecem a partir de t0; o 7º pode se separar e ficar vermelho) */
export const PergaminhoSelos: React.FC<{ a: number; t0: number; separa?: number; titulo?: string; acesos?: number }> = ({ a, t0, separa = 0, titulo = "O QUE DEUS ODEIA", acesos = 0 }) => (
  <g>
    <path d="M150 330 L1770 316 L1780 790 L142 802 Z" fill="#f2e3c0" stroke={COR.tinta} strokeWidth={6} />
    <text x={960} y={420} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={66} fill={COR.tinta}>{titulo}</text>
    {SELOS7.map(([x, y], i) => {
      const t = t0 + i * 0.16;
      if (a < t) return null;
      const k = mola(a, q(t) / 30, { damping: 10, stiffness: 240 });
      const ult = i === 6;
      const dx = ult ? separa * 80 : 0, dy = ult ? separa * 70 : 0, sc = ult ? 1 + separa * 0.45 : 1;
      const acende = i < acesos;
      return (
        <g key={i} opacity={!ult && separa > 0 ? 1 - 0.45 * separa : 1}>
          <Em x={x + dx} y={y + dy}><g transform={`scale(${(2 - k) * sc})`}><Selo n={i + 1} r={86} rot={ROT7[i]} cor={ult && separa > 0.3 ? COR.verm : acende ? COR.verm : undefined} /></g></Em>
          <Impacto a={a} de={t} x={x} y={y} r={70} n={6} />
        </g>
      );
    })}
  </g>
);

/** cena do item 1 que fecha antes da pausa (também é o quadro congelado da pausa): orgulhoso repelido, humilde recebe graça */
export const cenaHumildes = (a: number) => {
  const empurra = ir(a, M.resiste - 0.05, M.resiste + 0.35, 0, 1, Easing.out(Easing.back(1.6)));
  const [sx, sy] = amassa(a, [M.resiste + 0.05], 0.25);
  const graca = k01(a, M.graca - 0.3, M.humildes + 0.3);
  return (
    <>
      <F n="ep8/ceuAberto" />
      <S_>
        <Em x={520 - empurra * 140} y={1020} rot={-empurra * 6}>
          <Pedestal h={240} w={240} />
          <Ps id="nb15" a={a} x={0} y={-240} s={0.95} ss={[sx, sy]} {...NABUCO} expr={empurra > 0.2 ? "espanto" : "calmo"} olho={empurra > 0.2 ? [10, -4] : [8, 16]}
            maoE={empurra > 0.2 ? [-170, -280] : [-60, -120]} maoD={empurra > 0.2 ? [150, -300] : [80, -170]} frente={<CoroaCabeca />} />
        </Em>
        {empurra > 0 && <path d={`M${780 + (1 - empurra) * 40} 150 L${790 + (1 - empurra) * 40} 1000`} stroke="#fff1c4" strokeWidth={60 * empurra} opacity={0.75} strokeLinecap="round" />}
        <Impacto a={a} de={M.resiste + 0.05} x={700} y={620} r={110} />
        {graca > 0 && <Brilho cx={1380} cy={700} rx={520 * graca} ry={520 * graca} cor="#fff1c4" op={0.7} />}
        {graca > 0 && <Gloria a={a} x={1380} y={200} r={150 * graca} />}
        <Ov a={a} x={1380} y={1070} s={1.35} expr={graca > 0.5 ? "feliz" : "doce"} piscar={graca < 0.5} olho={graca > 0.5 ? [0, -18] : [0, 0]} {...ORA_O} />
        <Brilhos a={a} pts={graca > 0.4 ? [[1240, 560, 20], [1520, 520, 22], [1380, 420, 18]] : []} />
      </S_>
    </>
  );
};

const MSGS: Msg[] = [
  { de: "TIA", txt: "Bom dia, família!" },
  { de: "PRIMA", txt: "vcs viram o que ela falou?", ruim: true },
  { de: "TIO", txt: "falou de quem??" },
  { de: "PRIMA", txt: "não vou falar nada…", ruim: true },
];

export const PLANOS1: Plano[] = [
  // ================================================================ GANCHO
  // 1 · quadro 0: ovelha enorme, "DEUS ODEIA ALGUMA COISA?" já na tela; "ODEIA" carimbado
  {
    de: 0, cam: (a) => camEntre(a, M.odeiaO - 0.12, M.odeiaO + 0.1, [1.28, 960, 470], [1.0, 960, 540], Easing.out(Easing.cubic)),
    cena: (a) => {
      const hit = M.odeiaO;
      const [sx, sy] = amassa(a, [hit], 0.3);
      const depois = a > hit;
      return (
        <>
          <F n="ep8/ceuAberto" />
          <S_>
            <Ov a={a} x={960} y={1130} s={2.2} ss={[sx, sy]} expr={depois ? "boquiaberta" : "doce"} olho={depois ? [0, -10] : [0, -4]}
              maoE={depois ? [-130, -240] : [-70, -120]} maoD={depois ? [130, -240] : [70, -120]} reacao={depois} boca={depois ? undefined : 0.15 + 0.3 * fala("H1", a)} />
            <CarimboGrande texto="ODEIA" a={a} de={hit} x={960} y={330} rot={-7} s={1.1} />
            <QuadroImpacto a={a} t={hit} x={960} y={330} r={320} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.odeiaO], 22, 0.45),
    hud: () => <H>{ET("DEUS ODEIA ALGUMA COISA?", -0.4, 960, 120, 84, -3)}</H>,
  },
  // 2 · "E tá escrito: Provérbios 6:16" — livro abre, selo na página
  {
    de: M.escrito - 0.45, cam: (a, de) => camEntre(a, de, M.dezesseis + 0.6, [1.0, 960, 560], [1.16, 960, 520]),
    cena: (a) => {
      const de = M.escrito - 0.45;
      const abre = ir(a, de, de + 0.45, 0, 1, Easing.out(Easing.back(1.4)));
      return (
        <>
          <F n="ep8/escrivaninha" />
          <S_>
            <Em x={960} y={560}><LivroGrande w={980} h={520} abre={abre} titulo="PROVÉRBIOS" capa="#6b3a2a" brilho={0.6 * k01(a, M.proverbios, M.proverbios + 0.4)} esq={
              <g>{["SEIS COISAS", "O SENHOR", "ODEIA…", "E A SÉTIMA", "A SUA ALMA", "ABOMINA."].map((l, i) => (
                <text key={i} x={0} y={-160 + i * 64} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={i === 2 || i === 5 ? 48 : 42} fill={i === 2 || i === 5 ? COR.verm : COR.tinta}>{l}</text>))}</g>} /></Em>
            {a > M.seis && <Em x={1190} y={560} s={0.9}><g transform={`scale(${1 + 0.6 * (1 - mola(a, M.seis))})`}><Selo n="6:16" r={130} rot={-8} /></g></Em>}
            <Impacto a={a} de={M.seis} x={1190} y={560} r={120} />
            <Ov a={a} x={330} y={1080} s={1.2} expr="surpresa" olho={[16, -6]} maoE={[-50, -130]} maoD={[90, -160]} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.seis], 12, 0.3),
    hud: () => <H><Carimbo texto="PV 6:16" de={q(M.seis)} /></H>,
  },
  // 3 · "Você aprendeu que Deus é só amor e aceita tudo." — coração de luz; a ovelha levanta a placa "DEUS ACEITA TUDO"
  {
    de: T.H2 - 0.1, cam: (a) => camEntre(a, T.H2, M.esquece, [1.0, 960, 560], [1.08, 960, 520]),
    cena: (a) => {
      const placa = mola(a, M.aceita - 0.1, { damping: 10, stiffness: 220 });
      return (
        <>
          <F n="ep8/ceuAberto" />
          <S_>
            <PopIn a={a} t={M.amor - 0.1} x={1400} y={420} s={0.75}><CoracaoGrande brilho={0.8} /></PopIn>
            <Brilhos a={a} pts={a > M.amor ? [[1260, 260, 20], [1560, 300, 22], [1420, 160, 16]] : []} />
            {placa > 0 && <Em x={760} y={440 + (1 - placa) * 200} rot={-4 + Math.sin(a * 3) * 3}><Placa texto="DEUS ACEITA TUDO" tam={62} /></Em>}
            <Ov a={a} x={600} y={1060} s={1.5} expr={a > M.aceita ? "ri" : "doce"} olho={[16, -14]} maoE={[-80, -160]} maoD={placa > 0.3 ? [150, -320] : [80, -160]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("SÓ AMOR?", M.amor - 0.1, 1400, 820, 64, 3)}</H>,
  },
  // 4 · "Esquece." — X vermelho na placa, ela racha e cai; o coração continua
  {
    de: M.esquece - 0.06, cam: push(1.08, 1.0, 960, 520, 960, 540),
    cena: (a) => {
      const hit = M.esquece + 0.08;
      const lt = congela(a, [hit], 5);
      const [px, py, pr] = arco(lt, hit + 0.15, hit + 0.9, [760, 440], [880, 1150], 60, Easing.in(Easing.quad));
      return (
        <>
          <F n="ep8/ceuAberto" />
          <S_>
            <Em x={1400} y={420} s={0.75}><CoracaoGrande brilho={0.8} /></Em>
            <Em x={px} y={py} rot={-4 + pr * 4}><Placa texto="DEUS ACEITA TUDO" tam={62} /></Em>
            {a < hit + 0.3 && <XErrado cx={760} cy={440} tam={380} de={q(hit)} />}
            <Ov a={a} x={600} y={1060} s={1.5} expr="boquiaberta" olho={[16, -14]} maoE={[-140, -250]} maoD={[140, -250]} reacao />
            <QuadroImpacto a={a} t={hit} x={760} y={440} r={320} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.esquece + 0.08], 24, 0.45),
    hud: () => <H>{ET("ESQUECE.", M.esquece + 0.08, 1300, 860, 96, -3, COR.verm)}</H>,
  },
  // 5 · "A Bíblia lista sete coisas que Deus odeia." — 7 selos no pergaminho
  {
    de: T.H3 - 0.05, cam: push(1.0, 1.06, 960, 540),
    cena: (a) => (
      <>
        <F n="ep8/escrivaninha" />
        <S_><PergaminhoSelos a={a} t0={M.sete + 0.1} /></S_>
      </>
    ),
    hud: () => <H>{ET("7 COISAS", M.sete, 960, 170, 96, -2, COR.verm)}</H>,
  },
  // 6 · "E pelo menos uma delas você fez essa semana." — a lupa passa e para na ovelha
  {
    de: M.pelo - 0.1, cam: (a) => camEntre(a, M.voce, M.semana + 0.4, [1.0, 960, 560], [1.14, 960, 500]),
    cena: (a) => {
      const lx = ir(a, M.pelo, M.voce, 1600, 1210, Easing.inOut(Easing.cubic));
      const ly = ir(a, M.pelo, M.voce, 360, 560, Easing.inOut(Easing.cubic));
      const achou = a > M.voce;
      return (
        <>
          <F n="ep8/lar" />
          <S_>
            <Ov a={a} x={900} y={1100} s={1.9} expr={achou ? "sem-graca" : "doce"} suor={achou} olho={achou ? [14, -6] : [0, 0]} maoE={[-60, -130]} maoD={[60, -130]} />
            <Em x={lx + Math.sin(a * 5) * (achou ? 4 : 16)} y={ly} s={1.1}><Lupa r={120} /></Em>
            <PopIn a={a} t={M.fez} x={1380} y={300} s={1.1}><Interroga /></PopIn>
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("VOCÊ FEZ ESSA SEMANA", M.fez, 760, 210, 66, -2, COR.verm)}</H>,
  },
  // 7 · "Mas a sétima é diferente. O texto separa ela das outras." — o 7º selo se separa e fica vermelho
  {
    de: T.H4 - 0.1, cam: (a) => camEntre(a, M.separa, M.outras + 0.6, [1.0, 960, 540], [1.22, 1300, 600]),
    cena: (a) => {
      const sep = ir(a, M.separa - 0.1, M.separa + 0.5, 0, 1, Easing.out(Easing.back(1.5)));
      return (
        <>
          <F n="ep8/escrivaninha" />
          <S_>
            <PergaminhoSelos a={a} t0={-10} separa={sep} />
            <Impacto a={a} de={M.separa + 0.3} x={1680} y={660} r={120} />
            {a > M.setima && a < M.separa && <circle cx={1590} cy={602} r={120 + Math.sin(a * 10) * 8} fill="none" stroke={COR.verm} strokeWidth={10} />}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("A 7ª É DIFERENTE", M.diferente - 0.2, 960, 180, 80, -2, COR.verm)}</H>,
  },
  // 8 · "E ela acontece… no grupo da sua família." — o celular vibra: grupo da família
  {
    de: M.acontece - 0.35, cam: (a) => camEntre(a, M.grupo - 0.1, M.familia + 0.5, [1.0, 960, 540], [1.1, 1080, 520]),
    cena: (a) => {
      const k = mola(a, M.acontece - 0.3, { damping: 12, stiffness: 200 });
      const n = a < M.grupo ? 0 : 1 + (a - M.grupo) / 0.55;
      const vibra = a > M.grupo && a < M.grupo + 0.4 ? Math.sin(a * 80) * 8 : 0;
      return (
        <>
          <F n="ep8/lar" />
          <S_>
            <Em x={1180 + vibra} y={560 + (1 - k) * 700} rot={3}><GrupoFamilia msgs={MSGS} n={n} /></Em>
            <Impacto a={a} de={M.grupo} x={1180} y={180} r={120} />
            <Ov a={a} x={430} y={1080} s={1.45} expr={a > M.grupo ? "boquiaberta" : "nervosa"} olho={[18, -8]} maoE={[-70, -150]} maoD={a > M.grupo ? [120, -270] : [80, -160]} reacao={a > M.grupo && a < M.grupo + 0.6} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.grupo], 10, 0.3),
    hud: () => <H>{ET("NO GRUPO DA FAMÍLIA", M.grupo, 470, 200, 66, -3, COR.verm)}</H>,
  },

  // ================================================================ ITEM 1 — OLHOS ALTIVOS
  // 9 · "Um: olhos altivos. O olhar de quem se acha acima dos outros." — o rei no pedestal "EU", olhando de cima
  {
    de: T.I1a - 0.12, virada: true, cam: push(1.0, 1.08, 960, 600),
    cena: (a) => {
      const sobe = ir(a, M.olhos - 0.2, M.olhos + 0.3, 0, 1, Easing.out(Easing.back(1.4)));
      const h = 180 + sobe * 160;
      return (
        <>
          <F n="ep8/palacio" />
          <S_>
            <Em x={1060} y={1040}>
              <Pedestal h={h} w={280} />
              <Ps id="nb9" a={a} x={0} y={-h} s={1.0} {...NABUCO} rot={-3 * sobe} expr="calmo" olho={[6, 18]} maoE={[-60, -120]} maoD={[90, -130]} frente={<CoroaCabeca />} />
            </Em>
            {[0, 1, 2].map((i) => <Ov key={i} a={a} k={i + 1} x={380 + i * 170} y={1060} s={0.75} expr={a > M.olhar ? "triste" : "doce"} olho={[16, -18]} maoE={[-50, -110]} maoD={[50, -110]} />)}
            <PopIn a={a} t={M.um} x={1600} y={420} s={0.9}><Selo n={1} r={110} rot={-8} /></PopIn>
          </S_>
        </>
      );
    },
  },
  // 10 · "O rei Nabucodonosor subiu no terraço do palácio" — ele sobe, coroa na cabeça
  {
    de: M.rei - 0.15, cam: push(1.0, 1.08, 900, 560),
    cena: (a) => {
      const x = ir(a, M.rei, M.disse, 520, 900, Easing.inOut(Easing.quad));
      const y = ir(a, M.subiu, M.terraco + 0.4, 1060, 940, Easing.inOut(Easing.quad));
      return (
        <>
          <F n="ep8/palacio" />
          <S_>
            {[0, 1, 2, 3].map((i) => <path key={i} d={`M${700 + i * 120} ${1080 - i * 40} L${1920} ${1080 - i * 40}`} stroke={COR.tinta} strokeWidth={6} />)}
            <Ps id="nb10" a={a} x={x} y={y + Math.abs(Math.sin(a * 6)) * -10} s={1.35} {...NABUCO} expr="sorriso" olho={[16, -6]} maoE={[-60, -110]} maoD={[80, -110]} frente={<CoroaCabeca />} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("NABUCODONOSOR", M.nabuco, 1350, 300, 70, -2)}{ET("REI DA BABILÔNIA", M.subiu, 1350, 400, 50, 2)}</H>,
  },
  // 11 · "e disse: olha essa grande Babilônia que eu construí com o meu poder." — braços abertos sobre a cidade
  {
    de: M.disse - 0.1, cam: (a) => camEntre(a, M.olha, M.poder + 0.6, [1.0, 960, 540], [1.1, 860, 520]),
    cena: (a) => {
      const abre = a > M.olha - 0.1;
      return (
        <>
          <F n="ep4/cidadeGrande" />
          <S_>
            <Brilhos a={a} pts={a > M.babilonia ? [[1200, 420, 24], [1500, 360, 20], [1700, 480, 22]] : []} />
            <path d="M0 860 L1100 850 L1100 1080 L0 1080 Z" fill="#d6ccb8" stroke={COR.tinta} strokeWidth={6} />
            {Array.from({ length: 9 }, (_, i) => <rect key={i} x={40 + i * 118} y={870} width={40} height={140} rx={10} fill="#c4b89f" stroke={COR.tinta} strokeWidth={5} />)}
            <path d="M0 850 L1110 840 L1110 880 L0 890 Z" fill="#b9ad98" stroke={COR.tinta} strokeWidth={6} />
            <Ps id="nb11" a={a} x={560} y={860} s={1.5} {...NABUCO} expr={abre ? "fala" : "sorriso"} boca={abre ? fala("I1b", a) * 1.1 : undefined} olho={[18, -12]}
              maoE={abre ? [-200, -300] : [-60, -120]} maoD={abre ? [220, -320] : [80, -120]} frente={<CoroaCabeca />} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("“EU CONSTRUÍ”", M.construi, 1400, 760, 76, -3, COR.verm)}<Carimbo texto="DN 4:30" de={q(M.disse)} /></H>,
  },
  // 12 · "A palavra ainda tava na boca dele." — close; a voz do céu interrompe
  {
    de: T.I1c - 0.1, cam: (a) => camEntre(a, T.I1c, M.eTirado, [1.0, 960, 540], [1.1, 960, 480]),
    cena: (a) => {
      const corta = a > M.palavra + 0.1;
      return (
        <>
          <F n="ep8/palacio" style={{ filter: "blur(3px)" }} />
          <S_>
            <Gloria a={a} x={1500} y={130} r={160} />
            <OndaVoz a={a} x={1500} y={130} ts={[M.palavra + 0.1, M.palavra + 0.5, M.boca, M.boca + 0.4]} r={260} />
            <Ps id="nb12" a={a} x={820} y={1330} s={2.4} {...NABUCO} expr={corta ? "espanto" : "fala"} boca={corta ? 0.8 : 0.7} olho={corta ? [18, -18] : [10, -4]} maoE={[-70, -110]} maoD={[70, -110]} frente={<CoroaCabeca />} />
            <Balao x={1000} y={300} texto={"MEU PODER…"} k={1} tam={60} cauda={[-120, 150]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("UMA VOZ DO CÉU", M.palavra + 0.1, 1560, 400, 56, 3)}</H>,
  },
  // 13 · "E ele foi tirado do meio dos homens" — ele é arrancado de cena; a coroa voa e quica
  {
    de: M.eTirado - 0.1, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const hit = M.tirado;
      const lt = congela(a, [hit], 4);
      const [nx, ny, nr] = arco(lt, hit, hit + 0.9, [900, 1040], [2300, 1200], 220, Easing.in(Easing.quad));
      const [cx, cy, cr] = arco(lt, hit, hit + 0.7, [900, 690], [560, 980], 240, Easing.in(Easing.quad));
      const quica = a > hit + 0.7 ? Math.abs(Math.sin((a - hit - 0.7) * 9)) * 60 * Math.max(0, 1 - (a - hit - 0.7) * 1.5) : 0;
      return (
        <>
          <F n="ep8/palacio" />
          <S_>
            {[0, 1].map((i) => <Ps key={i} id={`pv13${i}`} a={a} k={i + 2} x={300 + i * 1300} y={1040} s={1.05} tunica={["#8a9a7a", "#b8a07a"][i]} cabelo="#2a1d17" barba="curta" cabeloTipo="curto" expr={a > hit ? "espanto" : "calmo"} olho={[i ? -16 : 16, -6]} maoE={a > hit ? [-150, -270] : [-60, -110]} maoD={a > hit ? [150, -270] : [60, -110]} />)}
            <Ps id="nb13" a={a} x={nx} y={ny} s={1.35} rot={a > hit ? nr * 3 + (a - hit) * 220 : 0} {...NABUCO} expr={a > hit ? "medo" : "fala"} olho={[0, -14]} maoE={[-180, -290]} maoD={[180, -290]} />
            <Em x={cx} y={cy - quica} rot={cr * 6}><CoroaCabeca y={0} s={1.0} /></Em>
            <Impacto a={a} de={hit + 0.7} x={560} y={1000} r={90} />
            <QuadroImpacto a={a} t={hit} x={900} y={700} r={300} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.tirado, M.tirado + 0.7], 18, 0.4),
  },
  // 14 · "e passou a comer capim como boi." — o rei no pasto, mastigando capim ao lado de um boi
  {
    de: M.passou - 0.15, cam: (a) => camEntre(a, M.passou, M.boi + 0.6, [1.0, 960, 560], [1.1, 1000, 600]),
    cena: (a) => {
      const mastiga = a > M.capim - 0.1;
      const muge = a > M.boi;
      return (
        <>
          <F n="ep7/pasto" />
          <S_>
            <Em x={1360} y={1020} s={1.15} espelho><Boi a={a} mastiga={!muge || a > M.boi + 1} /></Em>
            {muge && a < M.boi + 1 && <Balao x={1500} y={460} texto="MUUU" k={mola(a, M.boi)} tam={64} cauda={[60, 160]} />}
            <Ps id="nb14" a={a} x={720} y={1080} s={1.3} {...NABUCO_CAPIM} expr={muge ? "surpresa" : "calmo"} boca={mastiga && !muge ? 0.2 + 0.4 * Math.abs(Math.sin(a * 14)) : undefined} olho={muge ? [20, -6] : [14, 4]}
              maoE={[-60, -120]} maoD={mastiga ? [40, -300] : [90, -150]} objD={<g transform="translate(0 -20)"><Capim s={0.9} /></g>} />
            <Em x={980} y={1060}><Capim s={1.3} /></Em><Em x={260} y={1070}><Capim s={1.1} /></Em>
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("COMENDO CAPIM", M.capim, 720, 400, 72, -3, COR.verm)}<Carimbo texto="DN 4:33" de={q(M.comer)} /></H>,
  },
  // 15 · "Tiago 4:6: Deus resiste aos orgulhosos, mas dá graça aos humildes." — o orgulhoso é empurrado; o humilde recebe luz
  {
    de: T.I1d - 0.1, cam: push(1.0, 1.06, 960, 540),
    cena: cenaHumildes,
    hud: () => <H>{ET("RESISTE AOS ORGULHOSOS", M.resiste, 560, 380, 56, -2)}{ET("GRAÇA AOS HUMILDES", M.graca - 0.1, 1380, 300, 60, 2, COR.verm)}<Carimbo texto="TG 4:6" de={q(M.tiago + 0.2)} /></H>,
  },
];
