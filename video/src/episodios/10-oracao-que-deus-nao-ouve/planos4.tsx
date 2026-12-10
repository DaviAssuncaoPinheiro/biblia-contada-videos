// Planos do ep. 10 — item 4 "a que tá escondida no Pai Nosso" (Mt 6:12-15; Mt 18:23-35) e final (Lc 18:9-14; Sl 51:17; manda; EU QUERO; segue).
import React from "react";
import { Easing } from "remotion";
import { COR, Carimbo, Nota, XErrado } from "../../estilo/tintaPapel";
import { amassa, arco, QuadroImpacto, Rastro, tremor } from "../../estilo/dinamica";
import { Raios } from "../../estilo/pecas";
import { DISCIPULO, JESUS } from "../../estilo/personagens";
import { Brilhos, camEntre, CarimboGrande, Em, Impacto, ir, MaoAberta, mola, q } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Celular } from "../05-o-que-o-diabo-nao-pode/elenco";
import { Lupa } from "../06-miguel-vs-diabo/elenco";
import { Divida, REI } from "../07-juizo-final/elenco";
import { Interroga, k01, pk, PopIn, Silhueta } from "../07-juizo-final/fx";
import { Aviao, BalaoComentario, Cartao, Grade, Navegador, Selo } from "../08-o-que-deus-nao-pode/elenco";
import { ET, F, Gloria, H, ORA_O, ORA_P, Ov, Plano, Ps, push, S_ } from "./comum";
import { Bilhete, COLEGA, CoracaoGrande, CoroaCabeca, FARISEU, PUBLICANO, Punho, Raiva, RoloPaiNosso, SERVO } from "./elenco";
import { fala, T, palavra as w } from "./tempos";

export const M4_ = {
  quarta: w("I4a", "quarta."), escondida: w("I4a", "escondida"), pai: w("I4a", "Pai"),
  rezou: w("I4b", "rezou"), mil: w("I4b", "mil"), perdoa: w("I4b", "perdoa"), dividas: w("I4b", "dívidas,"), assim: w("I4b", "assim"), perdoamos: w("I4b", "perdoamos"), devedores: w("I4b", "devedores."),
  assimC: T.I4c, pedindo: w("I4c", "pedindo"), perdoar: w("I4c", "perdoar"), mesmo: w("I4c", "mesmo"), jeito: w("I4c", "jeito"), perdoaC: w("I4c", "perdoa."),
  logo: w("I4d", "logo"), jesus: w("I4d", "Jesus"), explica: w("I4d", "explica:"),
  se: T.J1, perdoarem: w("J1", "perdoarem"), outros: w("J1", "outros,"), paiJ: w("J1", "Pai"), tambem: w("J1", "também"), naoJ: w("J1", "não", 2), perdoarJ: w("J1", "perdoar"), ofensas: w("J1", "ofensas"),
  contou: w("I4e", "contou"), servo: w("I4e", "servo"), perdoado: w("I4e", "perdoado"), divida: w("I4e", "dívida"), nunca: w("I4e", "nunca"), pagar: w("I4e", "pagar."),
  saiu: w("I4e", "saiu"), encontrou: w("I4e", "encontrou"), colega: w("I4e", "colega"), trocados: w("I4e", "trocados…"), mandou: w("I4e", "mandou"), prender: w("I4e", "prender."),
  guardar: T.I4f, magoa: w("I4f", "mágoa"), orar: w("I4f", "orar"), pedir: w("I4f", "pedir"), perdao: w("I4f", "perdão"), mao: w("I4f", "mão"), fechada: w("I4f", "fechada."),
  entao: T.F1, oracao: w("F1", "oração"), ouve: w("F1", "ouve?"), jesusF: w("F1", "Jesus"), dois: w("F1", "dois"), templo: w("F1", "templo."), um: w("F1", "Um"), listava: w("F1", "listava"),
  outro: w("F1", "outro"), levantava: w("F1", "levantava"), olhos: w("F1", "olhos."), batia: w("F1", "batia"), peito: w("F1", "peito"), dizia: w("F1", "dizia:"),
  o: T.PUB, misericordia: w("PUB", "misericórdia"), pecador: w("PUB", "pecador."),
  disse: w("F2", "disse:"), esse: w("F2", "esse"), voltou: w("F2", "voltou"), justificado: w("F2", "justificado."), deusF: w("F2", "Deus"), bonita: w("F2", "bonita."), ouveF: w("F2", "Ouve", 2), coracao: w("F2", "coração"), quebrado: w("F2", "quebrado."),
  manda: T.F3, precisa: w("F3", "precisa"), primeira: w("F3", "primeira."), voce: w("F3", "Você"), sabe: w("F3", "sabe"), quem2: w("F3", "quem", 2),
  comentou: w("F4", "comentou"), quero: w("F4", "quero,"), direct: w("F4", "direct."), segue: w("F4", "Segue"), contada: w("F4", "Contada."),
};
const M = M4_;

/** cena do Rolo do Pai Nosso (planos 38–40) */
const Rolo: React.FC<{ a: number; mostra: number; destaque?: number; brilhoLinha?: number; selo?: boolean }> = ({ a, mostra, destaque = 0, brilhoLinha = -1, selo }) => (
  <>
    <F n="ep8/escrivaninha" />
    <S_>
      <Brilho cx={960} cy={540} rx={760} ry={480} cor="#fff1c4" op={0.35} />
      <Em x={960} y={540} rot={-1.5}><RoloPaiNosso mostra={mostra} destaque={destaque} brilhoLinha={brilhoLinha} /></Em>
      {selo && <PopIn a={a} t={M.quarta - 0.05} x={260} y={240} s={0.85} rot={-12}><Selo n={4} /></PopIn>}
    </S_>
  </>
);

export const PLANOS4: Plano[] = [
  // ================================================================ ITEM 4 — ESCONDIDA NO PAI NOSSO
  // 38 · "E a quarta. A que tá escondida no Pai Nosso." — o rolo desenrola, selo 4
  {
    de: T.I4a - 0.12, virada: true, cam: (a) => camEntre(a, T.I4a, M.pai + 0.8, [1.12, 960, 520], [1.0, 960, 540], Easing.out(Easing.cubic)),
    cena: (a) => <Rolo a={a} mostra={ir(a, M.escondida, M.pai + 0.6, 0, 1.2)} selo />,
  },
  // 39 · "Você já rezou isso mil vezes: perdoa as nossas dívidas, assim como nós perdoamos aos nossos devedores." — as linhas aparecem com a fala
  {
    de: M.rezou - 0.15, cam: (a) => camEntre(a, M.perdoa - 0.2, M.devedores + 0.6, [1.0, 960, 540], [1.12, 960, 600]),
    cena: (a) => {
      const linha = a > M.devedores - 0.1 ? 4 : a > M.assim - 0.1 ? 3 : a > M.perdoa - 0.1 ? 2 : -1;
      return <Rolo a={a} mostra={ir(a, M.rezou - 0.1, M.devedores + 0.3, 1.2, 5)} brilhoLinha={linha} />;
    },
    hud: () => <H>{ET("MIL VEZES", M.mil, 1540, 170, 60, 4, COR.verm)}<Carimbo texto="MT 6:12" de={q(M.perdoa)} /></H>,
  },
  // 40 · "Assim como." — a lupa crava em ASSIM COMO; sublinhado vermelho; impacto
  {
    de: T.I4c - 0.1, cam: (a) => camEntre(a, T.I4c - 0.1, T.I4c + 0.35, [1.0, 960, 560], [1.55, 790, 690], Easing.out(Easing.cubic)),
    cena: (a) => {
      const des = k01(a, T.I4c + 0.15, T.I4c + 0.7);
      const [lx, ly] = arco(a, T.I4c - 0.1, T.I4c + 0.25, [1500, 900], [790, 700], -120, Easing.out(Easing.back(1.4)));
      return (
        <>
          <Rolo a={a} mostra={5} destaque={des} brilhoLinha={3} />
          <S_>
            <Em x={lx} y={ly} rot={-10}><Lupa r={120} /></Em>
            <QuadroImpacto a={a} t={T.I4c + 0.25} x={790} y={690} r={260} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [T.I4c + 0.25], 14, 0.35),
  },
  // 41 · "Você tá pedindo pra Deus te perdoar do mesmo jeito que você perdoa." — os dois cartões viram iguais; ovelha engole seco
  {
    de: M.pedindo - 0.2, cam: push(1.0, 1.06, 960, 520),
    cena: (a) => {
      const igual = a > M.mesmo - 0.05;
      const k = mola(a, M.mesmo - 0.05, { damping: 9, stiffness: 260 });
      return (
        <>
          <F n="ep8/ceuAberto" />
          <S_>
            <PopIn a={a} t={M.pedindo} x={560} y={420} rot={-4}><Cartao txt="COMO VOCÊ PERDOA" w={560} /></PopIn>
            <PopIn a={a} t={M.perdoar} x={1360} y={420} rot={4}><Cartao txt="COMO DEUS TE PERDOA" w={600} /></PopIn>
            {igual && <Em x={960} y={420} s={0.6 + 0.6 * k}><text x={0} y={40} textAnchor="middle" fontFamily="Londrina Solid" fontSize={170} fill={COR.verm} stroke={COR.tinta} strokeWidth={6} paintOrder="stroke">=</text></Em>}
            <Ov a={a} x={960} y={1090} s={1.6} expr={a > M.perdoaC ? "nervosa" : "surpresa"} suor={a > M.perdoaC} olho={[0, -16]} maoE={[-80, -150]} maoD={[80, -150]} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.mesmo], 10, 0.3),
    hud: () => <H>{ET("DO MESMO JEITO", M.mesmo - 0.05, 960, 700, 62, -2, COR.verm)}</H>,
  },
  // 42 · "E logo depois da oração, Jesus explica:" — Jesus ensinando no monte
  {
    de: T.I4d - 0.1, cam: push(1.0, 1.08, 760, 560),
    cena: (a) => (
      <>
        <F n="ep7/monte" />
        <S_>
          {[0, 1, 2, 3].map((i) => <Ps key={i} id={`dc42${i}`} a={a} k={i + 1} x={1160 + i * 190} y={1040 + (i % 2) * 20} s={0.95 - (i % 2) * 0.08} {...DISCIPULO(i)} expr="calmo" olho={[-18, -2]} maoE={[-70, -110]} maoD={[70, -110]} />)}
          <Ps id="js42" a={a} x={640} y={1030} s={1.45} {...JESUS} expr="fala" boca={fala("I4d", a)} olho={[18, -2]} maoE={[-70, -110]} maoD={a > M.jesus ? [190, -240] : [80, -120]} />
        </S_>
      </>
    ),
  },
  // 43 · voz de Jesus: "Se vocês não perdoarem os outros, o Pai de vocês também não vai perdoar as ofensas de vocês." — close
  {
    de: T.J1 - 0.1, cam: (a) => camEntre(a, T.J1, M.ofensas + 0.6, [1.0, 960, 540], [1.08, 960, 500]),
    cena: (a) => (
      <>
        <F n="ep7/monte" style={{ filter: "blur(3px)" }} />
        <S_>
          <Brilho cx={960} cy={420} rx={560} ry={460} cor="#fff1c4" op={0.6} />
          <Ps id="js43" a={a} x={960} y={1260} s={2.4} {...JESUS} expr="fala" boca={fala("J1", a)} olho={[0, 0]} maoE={[-70, -110]} maoD={a > M.perdoarJ - 0.2 ? [120, -250] : [70, -110]} />
        </S_>
      </>
    ),
    hud: () => <H><Carimbo texto="MT 6:14-15" de={q(M.perdoarem)} /></H>,
  },
  // 44 · "E contou de um servo perdoado de uma dívida que ele nunca ia conseguir pagar." — o rei rasga a dívida
  {
    de: T.I4e - 0.1, cam: (a) => camEntre(a, M.servo, M.pagar + 0.5, [1.0, 960, 540], [1.06, 900, 560]),
    cena: (a) => {
      const risca = ir(a, M.perdoado - 0.1, M.perdoado + 0.6, 0, 1);
      const alivio = a > M.perdoado + 0.3;
      return (
        <>
          <F n="ep8/palacio" />
          <S_>
            <Ps id="rei44" a={a} x={1420} y={1020} s={1.45} {...REI} expr={alivio ? "sorriso" : "calmo"} olho={[-18, -2]} maoE={[-150, -220]} maoD={[70, -110]} frente={<CoroaCabeca />} />
            <Em x={900} y={460} rot={-3} s={0.95}><g transform="scale(1.35)"><Divida itens={["10 MIL TALENTOS"]} riscado={risca} /></g></Em>
            <Ps id="sv44" a={a} k={2} x={480} y={1040} s={1.3} {...SERVO} expr={alivio ? "choro-alegre" : "medo"} olho={[18, -6]} maoE={ORA_P.maoE} maoD={ORA_P.maoD} />
            <CarimboGrande texto="PERDOADO" a={a} de={M.perdoado + 0.15} x={900} y={500} rot={-8} s={0.8} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.perdoado + 0.15], 12, 0.3),
    hud: () => <H><Nota x={1180} y={250} grande="IMPAGÁVEL" pequena="Mt 18:24" de={q(M.nunca)} rot={4} /><Carimbo texto="MT 18:23-27" de={q(M.perdoado)} /></H>,
  },
  // 45 · "Ele saiu dali, encontrou um colega que devia uns trocados… e mandou prender." — agarra o colega; a grade desce
  {
    de: M.saiu - 0.15, cam: (a) => camEntre(a, M.colega, M.prender + 0.5, [1.0, 960, 540], [1.1, 1040, 560]),
    cena: (a) => {
      const agarra = a > M.colega + 0.1;
      const desce = ir(a, M.prender - 0.05, M.prender + 0.25, 0, 1, Easing.in(Easing.quad));
      const [sx, sy] = amassa(a, [M.prender + 0.25], 0.25);
      return (
        <>
          <F n="ep7/vila" />
          <S_>
            <Ps id="sv45" a={a} x={agarra ? 860 : 560} y={1030} s={1.35} {...SERVO} expr={agarra ? "fala" : "sorriso"} boca={agarra ? 0.4 + 0.5 * Math.abs(Math.sin(a * 12)) : undefined} olho={[18, 0]} maoE={[-70, -110]} maoD={agarra ? [210, -200] : [70, -110]} />
            {agarra && <Em x={800} y={590}><Raiva a={a} s={0.9} /></Em>}
            <Em x={1240} y={1030 - (1 - desce) * 0}><g transform={`scale(${sx} ${sy})`}><Ps id="cl45" a={a} k={3} x={0} y={0} s={1.25} {...COLEGA} expr={agarra ? "medo" : "calmo"} olho={[-18, -4]} maoE={agarra ? [-130, -230] : [-70, -110]} maoD={agarra ? [130, -230] : [70, -110]} /></g></Em>
            {desce > 0 && <Em x={1240} y={-380 + desce * 980}><Grade w={520} h={760} /></Em>}
            <Impacto a={a} de={M.prender + 0.25} x={1240} y={980} r={180} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.prender + 0.25], 18, 0.4),
    hud: () => <H><Nota x={1160} y={250} grande="100 DENÁRIOS" pequena="uns trocados" de={q(M.trocados - 0.2)} rot={-4} /><Carimbo texto="MT 18:28-30" de={q(M.colega)} /></H>,
  },
  // 46 · "Guardar mágoa e orar ao mesmo tempo é pedir perdão com a mão fechada." — a mão aberta pedindo; a outra fechada segurando a mágoa
  {
    de: T.I4f - 0.1, cam: (a) => camEntre(a, M.pedir, M.fechada + 0.5, [1.0, 960, 540], [1.14, 1180, 560]),
    cena: (a) => {
      const fecha = a > M.mao - 0.05;
      const [sx, sy] = amassa(a, [M.fechada], 0.2);
      return (
        <>
          <F n="ep9/breu" />
          <S_>
            <Brilho cx={960} cy={160} rx={560} ry={260} cor="#fff1c4" op={0.45} />
            <PopIn a={a} t={M.orar - 0.1} x={620} y={640} rot={-12}><MaoAberta s={5.5} /></PopIn>
            <PopIn a={a} t={T.I4f + 0.05} x={1280} y={680} rot={10}><g transform={`scale(${2.0 * sx} ${2.0 * sy})`}>{fecha ? <Punho /> : <Punho magoa />}</g></PopIn>
            {a > M.magoa - 0.1 && <Em x={1290} y={360}><text x={0} y={0} textAnchor="middle" fontFamily="Londrina Solid" fontSize={64} fill="#e8dcc8" opacity={0.85}>MÁGOA</text></Em>}
            <QuadroImpacto a={a} t={M.fechada} x={1280} y={680} r={260} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.fechada], 12, 0.3),
    hud: () => <H>{ET("MÃO FECHADA", M.mao, 1500, 200, 70, -3, COR.verm)}</H>,
  },

  // ================================================================ FINAL
  // 47 · "Então, que oração Deus ouve?" — ovelha rezando, pergunta
  {
    de: T.F1 - 0.12, virada: true, cam: push(1.12, 1.0, 960, 500),
    cena: (a) => (
      <>
        <F n="ep8/ceuAberto" />
        <S_>
          <Gloria a={a} x={960} y={160} r={170} />
          <Ov a={a} x={960} y={1130} s={2.1} expr="doce" piscar olho={[0, -10]} maoE={ORA_O.maoE} maoD={ORA_O.maoD} />
          <PopIn a={a} t={M.ouve} x={1460} y={460} s={1.1}><Interroga /></PopIn>
        </S_>
      </>
    ),
    hud: () => <H>{ET("QUE ORAÇÃO DEUS OUVE?", M.oracao - 0.1, 960, 330, 80, -3)}</H>,
  },
  // 48 · "Jesus contou de dois homens no templo. Um listava tudo de bom que fazia. O outro nem levantava os olhos." — fariseu e publicano
  {
    de: M.jesusF - 0.15, cam: (a) => camEntre(a, M.um, M.olhos + 0.5, [1.0, 960, 540], [1.06, 1000, 560]),
    cena: (a) => {
      const lista = ir(a, M.listava - 0.1, M.outro - 0.2, 0, 2);
      const curva = a > M.outro - 0.1;
      return (
        <>
          <F n="ep9/templo" />
          <S_>
            <Ps id="fa48" a={a} x={720} y={1020} s={1.45} {...FARISEU} expr={a > M.listava ? "fala" : "sorriso"} boca={a > M.listava && a < M.outro ? fala("F1", a) : undefined} olho={[0, -18]} maoE={[-170, -280]} maoD={[90, -150]} />
            {lista > 0 && <Em x={460} y={420} rot={-4} s={0.8}><Divida titulo="EU FAÇO:" itens={["JEJUO 2X POR SEMANA", "DOU O DÍZIMO DE TUDO"].slice(0, Math.ceil(lista))} /></Em>}
            <Em x={1500} y={1040} rot={curva ? 8 : 0}><Ps id="pb48" a={a} k={2} x={0} y={0} s={1.25} {...PUBLICANO} expr={curva ? "triste" : "calmo"} olho={[0, 22]} maoE={[-70, -110]} maoD={curva ? [10, -190] : [70, -110]} /></Em>
          </S_>
        </>
      );
    },
    hud: () => <H><Carimbo texto="LC 18:10-12" de={q(M.listava)} /></H>,
  },
  // 49 · "Só batia no peito e dizia:" + voz de Jesus: "Ó Deus, tem misericórdia de mim, pecador." — close do publicano, a luz desce
  {
    de: M.batia - 0.15, cam: (a) => camEntre(a, M.batia, M.pecador + 0.6, [1.0, 960, 560], [1.14, 960, 500]),
    cena: (a) => {
      const bate = [M.batia + 0.1, M.peito + 0.15, M.dizia + 0.1];
      const [sx, sy] = amassa(a, bate, 0.2);
      const luz = k01(a, M.misericordia - 0.3, M.pecador + 0.6);
      const batendo = bate.some((t) => a > t - 0.15 && a < t + 0.1);
      return (
        <>
          <F n="ep9/templo" style={{ filter: `brightness(${0.75 + 0.25 * luz})` }} />
          <S_>
            {luz > 0 && <Brilho cx={960} cy={360} rx={520 * (0.6 + luz)} ry={520 * (0.6 + luz)} cor="#fff1c4" op={0.75 * luz} />}
            {luz > 0 && <g transform={`rotate(${a * 5} 960 120)`}><Raios cx={960} cy={120} r0={60} r1={900} n={30} op={0.3 * luz} achata={1} /></g>}
            <Ps id="pb49" a={a} x={960} y={1220} s={2.2} ss={[sx, sy]} {...PUBLICANO} expr={a > T.PUB ? "olhos-fechados" : "triste"} boca={a > T.PUB ? fala("PUB", a) : undefined} olho={[0, 20]} maoE={[-70, -110]} maoD={batendo ? [10, -200] : [40, -170]} />
            <Brilhos a={a} pts={luz > 0.5 ? [[760, 400, 22], [1170, 360, 24], [960, 260, 28]] : []} />
          </S_>
        </>
      );
    },
    hud: () => <H><Carimbo texto="LC 18:13" de={q(M.batia)} /></H>,
  },
  // 50 · "E Jesus disse: esse voltou pra casa justificado." — ele vai embora pela estrada, leve
  {
    de: T.F2 - 0.1, cam: push(1.0, 1.07, 960, 560),
    cena: (a) => {
      const anda = ir(a, M.esse, M.justificado + 0.6, 0, 1);
      const pulo = Math.abs(Math.sin(a * 6)) * 16;
      return (
        <>
          <F n="ep8/estrada" />
          <S_>
            <Gloria a={a} x={1600} y={200} r={150} />
            <Em x={0} y={-pulo}><Ps id="pb50" a={a} x={500 + anda * 700} y={1020} s={1.3} {...PUBLICANO} expr="choro-alegre" olho={[18, -8]} maoE={[-70, -110]} maoD={[150, -260]} /></Em>
            <CarimboGrande texto="JUSTIFICADO" a={a} de={M.justificado} x={960} y={360} rot={-6} s={0.85} />
            <QuadroImpacto a={a} t={M.justificado} x={960} y={360} r={320} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.justificado], 16, 0.35),
    hud: () => <H><Carimbo texto="LC 18:14" de={q(M.justificado)} /></H>,
  },
  // 51 · "Deus não ouve oração bonita. Ouve coração quebrado." — o bilhete dourado leva X; o coração rachado brilha
  {
    de: M.deusF - 0.15, cam: (a) => camEntre(a, M.deusF, M.quebrado + 0.7, [1.0, 960, 540], [1.1, 960, 520]),
    cena: (a) => {
      const vira = a > M.ouveF - 0.1;
      const k = mola(a, M.ouveF - 0.1, { damping: 10, stiffness: 220 });
      const brilho = k01(a, M.coracao, M.quebrado + 0.5);
      return (
        <>
          <F n="ep8/ceuAberto" />
          <S_>
            {!vira && <Em x={960} y={520} rot={-6} s={1.3}><Bilhete dourado /></Em>}
            {!vira && <XErrado cx={960} cy={520} tam={300} de={q(M.bonita)} />}
            {vira && <Gloria a={a} x={960} y={500} r={220 * (0.6 + 0.4 * brilho)} pulso={brilho} />}
            {vira && <Em x={960} y={540} s={0.6 + 0.5 * k}><CoracaoGrande racha={1} brilho={brilho} /></Em>}
            <Brilhos a={a} pts={brilho > 0.4 ? [[760, 380, 26], [1170, 420, 24], [960, 260, 30]] : []} />
          </S_>
        </>
      );
    },
    hud: (a) => <H>{a < M.ouveF - 0.1 ? ET("ORAÇÃO BONITA", M.bonita - 0.4, 960, 200, 66, -3) : ET("CORAÇÃO QUEBRADO", M.coracao, 960, 200, 74, -3, COR.verm)}<Carimbo texto="SL 51:17" de={q(M.coracao)} /></H>,
  },
  // 52 · "Manda esse vídeo pra quem precisa ouvir a primeira. Você sabe quem é." — o aviãozinho voa até a casa
  {
    de: T.F3 - 0.1, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const sai = T.F3 + 0.25, chega = M.primeira + 0.1;
      const [px, py] = arco(a, sai, chega, [520, 640], [1420, 540], 260, Easing.inOut(Easing.cubic));
      const pisca = a > M.sabe && a < M.sabe + 0.5;
      return (
        <>
          <F n="ep7/telhados" />
          <S_>
            <Em x={1420} y={1010} s={1.4}><Silhueta cor="#5a5260" /></Em>
            <Ov a={a} x={480} y={1070} s={1.4} expr={pisca ? "ri" : a > sai ? "doce" : "fala"} piscar={pisca} olho={[16, -6]} maoE={[-70, -140]} maoD={a > sai - 0.1 && a < sai + 0.4 ? [160, -260] : [90, -180]} objD={<g transform="translate(30 -40) scale(0.5)"><Celular /></g>} />
            {a > sai && a < chega && <Rastro a={a} pos={(t) => { const [x, y] = arco(t, sai, chega, [520, 640], [1420, 540], 260, Easing.inOut(Easing.cubic)); return [x, y]; }} larg={30} />}
            {a > sai && a < chega + 0.1 && <Em x={px} y={py} rot={-10} s={0.8}><Aviao /></Em>}
            <Impacto a={a} de={chega} x={1420} y={640} r={110} />
            {a > chega && <Em x={1420} y={760} s={0.7}><g opacity={k01(a, chega, chega + 0.4)}><Bilhete brilho={1} /></g></Em>}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("MANDA PRA ELE(A)", T.F3, 960, 200, 70, -3, COR.verm)}{ET("VOCÊ SABE QUEM É", M.voce, 1420, 380, 54, 3)}</H>,
  },
  // 53 · "E se você comentou eu quero, olha o seu direct. Segue o Bíblia Contada." — igual ao final do ep8; fica até o fim
  {
    de: T.F4 - 0.1, cam: (a) => camEntre(a, M.segue - 0.2, M.segue + 0.6, [1.0, 960, 540], [1.04, 960, 560]),
    cena: (a) => {
      const kb = mola(a, M.quero - 0.05, { damping: 10, stiffness: 240 });
      const livro = mola(a, M.segue - 0.05, { damping: 11, stiffness: 200 });
      return (
        <>
          <F n="ep8/biblioteca" />
          <S_>
            <g transform={`rotate(${a * 3} 960 500)`}><Raios cx={960} cy={500} de={0} ate={360} n={60} r0={300} r1={1100} op={0.35} achata={1} seed={8} /></g>
            {a > M.quero - 0.05 && a < M.segue && <Em x={960} y={430}><g transform={`scale(${(2.2 - 1.2 * kb) * 0.9}) rotate(-3)`}><BalaoComentario txt="EU QUERO" tam={150} /></g></Em>}
            {a > M.direct - 0.1 && a < M.segue && <Em x={1500} y={300} rot={-14} s={0.9 * pk(a, M.direct - 0.1, 0.35)}><Aviao /></Em>}
          </S_>
          <S_ tinta={false}>
            {a > M.segue - 0.05 && <Em x={790} y={530}><g transform={`scale(${2 - livro})`}>
              <Navegador w={1120} h={720} src="ep8/site/home.png" vista={[300, 0, 2280]} />
            </g></Em>}
          </S_>
          <S_>
            <Ov a={a} x={1620} y={1070} s={1.35} pulo={a > M.segue ? Math.abs(Math.sin((a - M.segue) * 5)) * 30 : 0} expr="ri" olho={[-16, -10]}
              maoE={a > M.segue ? [-150, -280] : [-80, -150]} maoD={a > M.segue ? [140, -300 + Math.sin(a * 10) * 30] : [80, -150]} />
            <QuadroImpacto a={a} t={M.quero} x={960} y={430} r={360} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.quero], 16, 0.35),
    hud: (a) => <H>{a < M.segue && ET("OLHA O SEU DIRECT", M.direct - 0.2, 1460, 160, 60, 3)}</H>,
  },
];

