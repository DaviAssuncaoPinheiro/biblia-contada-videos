// Anúncio V2 — PRODUTO E OFERTA (T_PRODUTO → fim), no estilo do site de hoje (lavanda/branco, tinta #121214, roxo #4a3f9c, Figtree).
// Celular grande com a gravação real do site (comprador: sem cadeado, sem aviso de cookies), etiquetas uma por vez,
// cartão de oferta (preço só aqui, no O1) e o botão igual ao da página /conheca.
import React from "react";
import { Freeze, OffthreadVideo, staticFile } from "remotion";
import { SITE, FIG, SERIF, T, w, c01, mix, gesto, pulinho, entraSai, Easing, T_PRODUTO, T_OFERTA, DURACAO, hs } from "./comum";
import type { Plano } from "./comum";

const PASTA = "anuncios/v2-sentimentos";
/** quadros de cada gravação (grava/grava.cjs; 30 fps, 780×1688) */
const QUADROS_REC: Record<string, number> = { R1: 234, R2: 90, R3: 93, R4: 87 };

// ================================================================== TEMPOS
const tToca = w("P1", "toca"), tPassagens = w("P1", "passagens"), tExplicadas = w("P1", "explicadas");
const tDoze = w("P2", "doze"), tSessenta = w("P2", "sessenta"), tContados = w("P2", "contados");
const tVinte = w("O1", "Vinte"), tUma = w("O1", "uma"), tSo = w("O1", "só"), tSem = w("O1", "Sem"), tSete2 = w("O1", "sete", 2), tGarantia = w("O1", "garantia");
const tToca2 = w("CTA", "Toca"), tSaiba = w("CTA", "saiba");
const P_FIM = T.P2 - 0.05; // fim do P1 (troca de clipe)

// ================================================================== CLIPES (a = segundos do vídeo)
// R1: grade parada 0 → 0,8 · toque 0,8 → 1,2 · "Com ansiedade" 1,2 · rola até "Leitura 3 · As aves e os lírios" 1,7 → 3,0 · parado → 3,8 · desce devagar 3,8 → 6,6
//     O toque cai em "toca" (início do clipe = tToca − 0,85).
// R2: grade dos 12 rolando (0,4 → 2,2) · R3: biblioteca rolando (0,3 → 2,5) · R4: Sermão do Monte, cena 1 → toque em Próximo (1,0) → cena 2
type Clipe = { arq: string; de: number; ini?: number; vel?: number };
const CLIPES: Clipe[] = [
  { arq: "R1", de: tToca - 0.85 },
  { arq: "R2", de: P_FIM, ini: 0.1, vel: 1.25 },
  { arq: "R3", de: tSessenta - 0.32, ini: 0.15, vel: 1.25 },
  { arq: "R4", de: tContados - 0.1, ini: 0.25, vel: 1.0 },
  { arq: "R2", de: T_OFERTA + 0.3, ini: 0, vel: 0 },
];
const quadroDo = (c: Clipe, a: number) => Math.max(0, Math.min(QUADROS_REC[c.arq] - 1, Math.round(((c.ini ?? 0) + Math.max(0, a - c.de) * (c.vel ?? 1)) * 30)));

/** celular com a gravação do site. (x,y) = canto de cima da TELA; larg = largura da tela. Cada clipe entra deslizando da direita. */
const CelularSite: React.FC<{ a: number; x: number; y: number; larg: number; rot?: number; sombra?: number }> = ({ a, x, y, larg, rot = 0, sombra = 1 }) => {
  const k = larg / 470;
  const barra = 40 * k, b = 17 * k, alt = (larg * 1688) / 780 + barra;
  let atual = 0;
  CLIPES.forEach((c, i) => { if (a >= c.de) atual = i; });
  const st: React.CSSProperties = { position: "absolute", left: 0, top: barra, width: larg, height: (larg * 1688) / 780, objectFit: "cover" };
  const ativos = [Math.max(0, atual - 1), atual].filter((v, i, l) => l.indexOf(v) === i);
  return (
    <div style={{ position: "absolute", left: x - b, top: y - b, width: larg + 2 * b, height: alt + 2 * b, transform: `rotate(${rot}deg)`, transformOrigin: "50% 50%" }}>
      <div style={{ position: "absolute", left: 10 * k, top: 26 * k, right: -10 * k, bottom: -26 * k, borderRadius: 64 * k, background: `rgba(42,30,110,${0.16 * sombra})`, filter: `blur(${18 * k}px)` }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: 62 * k, background: SITE.tinta }} />
      <div style={{ position: "absolute", left: b, top: b, width: larg, height: alt, borderRadius: 46 * k, overflow: "hidden", background: "#fff" }}>
        {ativos.map((i) => {
          const c = CLIPES[i];
          const entra = i === 0 || i !== atual ? 0 : Easing.out(Easing.cubic)(c01((a - c.de) / 0.26));
          const dx = i === atual && i > 0 ? (1 - entra) * larg : 0;
          if (i !== atual && a > CLIPES[atual].de + 0.3) return null;
          return (
            <div key={i} style={{ ...st, transform: `translateX(${dx}px)`, boxShadow: i === atual && i > 0 ? "-12px 0 30px rgba(0,0,0,.12)" : undefined }}>
              <Freeze frame={quadroDo(c, a)}><OffthreadVideo src={staticFile(`${PASTA}/${c.arq}.mp4`)} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} /></Freeze>
            </div>
          );
        })}
        <div style={{ position: "absolute", left: 0, top: 0, width: larg, height: barra, background: "#fff" }} />
        <div style={{ position: "absolute", left: 30 * k, top: 9 * k, fontFamily: FIG, fontWeight: 800, fontSize: 19 * k, color: SITE.tinta }}>9:41</div>
        <div style={{ position: "absolute", right: 30 * k, top: 13 * k, width: 32 * k, height: 15 * k, borderRadius: 5 * k, border: `${2.4 * k}px solid ${SITE.tinta}`, boxSizing: "border-box" }}><div style={{ position: "absolute", left: 2 * k, top: 2 * k, bottom: 2 * k, width: 18 * k, borderRadius: 2 * k, background: SITE.tinta }} /></div>
      </div>
      <div style={{ position: "absolute", left: "50%", top: b + 8 * k, width: 96 * k, height: 24 * k, marginLeft: -48 * k, borderRadius: 12 * k, background: SITE.tinta }} />
    </div>
  );
};

// ================================================================== FUNDO (lavanda do site, estrelinhas roxa/laranja, passarinhos de traço)
const Estrela4: React.FC<{ x: number; y: number; r: number; cor: string; a: number; f: number }> = ({ x, y, r, cor, a, f }) => {
  const R = r * (0.75 + 0.25 * Math.sin(a * 2.4 + f));
  return <path transform={`translate(${x} ${y}) rotate(${Math.sin(a + f) * 8})`} d={`M0 ${-R} C${R * 0.14} ${-R * 0.14} ${R * 0.14} ${-R * 0.14} ${R} 0 C${R * 0.14} ${R * 0.14} ${R * 0.14} ${R * 0.14} 0 ${R} C${-R * 0.14} ${R * 0.14} ${-R * 0.14} ${R * 0.14} ${-R} 0 C${-R * 0.14} ${-R * 0.14} ${-R * 0.14} ${-R * 0.14} 0 ${-R} Z`} fill={cor} />;
};
const FundoSite: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <rect x={-300} y={-300} width={1680} height={2520} fill={SITE.fundo} />
    <circle cx={540} cy={860} r={600} fill={SITE.lav1} />
    <circle cx={540} cy={860} r={600} fill="none" stroke={SITE.lav2} strokeWidth={3} />
    {[[110, 520, 30, SITE.estrela, 0], [975, 430, 36, SITE.laranja, 1.3], [80, 1180, 22, SITE.laranja, 2.2], [1000, 1080, 26, SITE.estrela, 3.1], [930, 1330, 18, SITE.estrela, 4.0], [150, 860, 16, SITE.estrela, 5.2]].map(([x, y, r, c, f], i) => (
      <Estrela4 key={i} x={x as number} y={y as number} r={r as number} cor={c as string} a={a} f={f as number} />
    ))}
    {[[150, 340, 1.4, 0], [235, 380, 1.0, 1]].map(([x, y, s, f], i) => {
      const bate = Math.sin(a * 5 + f) * 10;
      return <path key={i} transform={`translate(${x + Math.sin(a * 0.8 + f) * 10} ${y}) scale(${s})`} d={`M-30 ${-bate * 0.4} Q-15 ${-14 - bate} 0 0 Q15 ${-14 - bate} 30 ${-bate * 0.4}`} stroke={SITE.roxo} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
    })}
  </g>
);

// ================================================================== ETIQUETAS (uma por vez, na base do celular)
type Etq = { de: number; ate: number; txt: string; icone?: "toque" | "livro" | "check" | "logo" };
const ETIQUETAS: Etq[] = [
  { de: T_PRODUTO + 0.22, ate: tToca - 0.12, txt: "Bíblia Contada", icone: "logo" },
  { de: tToca - 0.1, ate: tPassagens - 0.12, txt: "Como estou", icone: "toque" },
  { de: tPassagens - 0.12, ate: tExplicadas - 0.12, txt: "As aves e os lírios · Mt 6", icone: "livro" },
  { de: tExplicadas - 0.1, ate: P_FIM, txt: "Explicado em português simples", icone: "check" },
  { de: tDoze - 0.08, ate: tSessenta - 0.2, txt: "12 sentimentos" },
  { de: tSessenta - 0.18, ate: tContados - 0.14, txt: "+ 66 livros" },
  { de: tContados - 0.12, ate: T_OFERTA, txt: "+ contados em cenas" },
];
const Icone: React.FC<{ n: Etq["icone"] }> = ({ n }) => {
  if (!n) return null;
  if (n === "logo") return (
    <span style={{ display: "inline-flex", width: 64, height: 64, borderRadius: 16, background: SITE.tinta, alignItems: "center", justifyContent: "center", marginRight: 18, flexShrink: 0 }}>
      <svg width={40} height={40} viewBox="0 0 24 24"><path d="M3 5.5c3-1.3 6-1.3 9 .6 3-1.9 6-1.9 9-.6V19c-3-1.3-6-1.3-9 .6-3-1.9-6-1.9-9-.6zM12 6.1V19.6" fill="none" stroke="#fff" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" /></svg>
    </span>
  );
  const d = n === "toque" ? "M9 11.2V5.5a2 2 0 0 1 4 0v5.2l4.3.9a2 2 0 0 1 1.6 2.3l-.8 4.6A3 3 0 0 1 15.2 21h-3.6a3 3 0 0 1-2.4-1.2l-3.4-4.6a1.6 1.6 0 0 1 2.5-2z"
    : n === "livro" ? "M3 5.5c3-1.3 6-1.3 9 .6 3-1.9 6-1.9 9-.6V19c-3-1.3-6-1.3-9 .6-3-1.9-6-1.9-9-.6zM12 6.1V19.6" : "M5 12.5l4.2 4.2L19 7";
  return (
    <span style={{ display: "inline-flex", width: 58, height: 58, borderRadius: 29, background: SITE.lav1, alignItems: "center", justifyContent: "center", marginRight: 16, flexShrink: 0 }}>
      <svg width={34} height={34} viewBox="0 0 24 24"><path d={d} fill="none" stroke={SITE.roxo} strokeWidth={2.3} strokeLinecap="round" strokeLinejoin="round" /></svg>
    </span>
  );
};
const Etiquetas: React.FC<{ a: number }> = ({ a }) => (
  <>
    {ETIQUETAS.map((e, i) => {
      const k = entraSai(a, e.de, e.ate - 0.12, 0.32, 0.14);
      if (k <= 0.001) return null;
      return (
        <div key={i} style={{ position: "absolute", left: 0, width: 1080, top: 1262, display: "flex", justifyContent: "center", transform: `translateY(${(1 - Math.min(1, k)) * 40}px) scale(${0.7 + 0.3 * k})`, opacity: Math.min(1, k * 1.6) }}>
          <div style={{ display: "flex", alignItems: "center", background: SITE.branco, border: `3px solid ${SITE.lav2}`, borderRadius: 999, padding: e.icone ? "10px 34px 10px 12px" : "16px 38px", boxShadow: "0 14px 34px rgba(74,63,156,.20)", fontFamily: FIG, fontWeight: 800, fontSize: 44, letterSpacing: "-0.02em", color: e.icone === "logo" ? SITE.tinta : SITE.roxo, whiteSpace: "nowrap" }}>
            <Icone n={e.icone} />{e.txt}
          </div>
        </div>
      );
    })}
  </>
);

// ================================================================== OFERTA
const Check: React.FC = () => (
  <span style={{ display: "inline-flex", width: 62, height: 62, borderRadius: 31, background: SITE.roxo, alignItems: "center", justifyContent: "center", marginRight: 22, flexShrink: 0 }}>
    <svg width={36} height={36} viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="#fff" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" /></svg>
  </span>
);
const pop = (a: number, t: number, d = 0.34) => Easing.out(Easing.back(1.7))(c01((a - t) / d));
const Aparece: React.FC<{ a: number; t: number; style: React.CSSProperties; children: React.ReactNode; dy?: number; origem?: string }> = ({ a, t, style, children, dy = 26, origem = "0% 50%" }) => {
  const k = pop(a, t);
  if (k <= 0.001) return null;
  return <div style={{ position: "absolute", ...style, opacity: Math.min(1, k * 1.8), transform: `translateY(${(1 - k) * dy}px) scale(${0.86 + 0.14 * k})`, transformOrigin: origem }}>{children}</div>;
};

/** botão igual ao do site: pílula roxa, texto branco, borda de baixo mais escura */
const Botao: React.FC<{ a: number }> = ({ a }) => {
  const pulsa = a > tToca2 - 0.2 ? 1 + 0.035 * Math.max(0, Math.sin((a - tToca2) * 6.5)) : 1;
  const aperta = pulinho(a, tSaiba - 0.06, 0.22);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 920, height: 128, transform: `scale(${pulsa * (1 - 0.04 * aperta)})`, transformOrigin: "50% 50%" }}>
      <div style={{ position: "absolute", inset: 0, top: 10 - 6 * aperta, borderRadius: 999, background: SITE.botaoBorda }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 6 * aperta, height: 118, borderRadius: 999, background: SITE.botao, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FIG, fontWeight: 800, fontSize: 42, letterSpacing: "-0.015em", color: "#fff", whiteSpace: "nowrap" }}>
        Quero acesso vitalício por R$ 27
        <svg width={44} height={44} viewBox="0 0 24 24" style={{ marginLeft: 16 }}><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="#fff" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" /></svg>
      </div>
    </div>
  );
};

/** cartão de oferta (HTML) + toque no botão + setas pra baixo */
const Oferta: React.FC<{ a: number }> = ({ a }) => {
  const kC = Easing.out(Easing.cubic)(c01((a - T_OFERTA) / 0.4));
  if (kC <= 0.001) return null;
  const tBotao = tGarantia - 0.55;
  const toque = c01((a - (tSaiba - 0.12)) / 0.5);
  const setas = c01((a - (tToca2 - 0.1)) / 0.3);
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 300, width: 960, height: 1080, borderRadius: 56, background: SITE.branco, boxShadow: "0 24px 60px rgba(42,30,110,.16)", opacity: kC, transform: `translateY(${(1 - kC) * 60}px) scale(${0.94 + 0.06 * kC})`, transformOrigin: "50% 40%" }} />
      <Aparece a={a} t={tVinte - 0.12} style={{ left: 110, top: 348 }}>
        <div style={{ background: SITE.lav2, borderRadius: 999, padding: "14px 32px", fontFamily: FIG, fontWeight: 800, fontSize: 40, color: SITE.tinta, letterSpacing: "-0.01em", whiteSpace: "nowrap" }}>66 livros · R$ 27</div>
      </Aparece>
      <Aparece a={a} t={tVinte - 0.02} dy={40} style={{ left: 100, top: 418 }}>
        <div style={{ fontFamily: FIG, fontWeight: 800, fontSize: 236, lineHeight: 1, letterSpacing: "-0.045em", color: SITE.tinta, whiteSpace: "nowrap" }}>R$ 27</div>
      </Aparece>
      <Aparece a={a} t={tUma - 0.06} style={{ left: 110, top: 668 }}>
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 600, fontSize: 86, lineHeight: 1.05, color: SITE.roxo, letterSpacing: "-0.01em", whiteSpace: "nowrap" }}>uma vez só.</div>
      </Aparece>
      <Aparece a={a} t={tSo + 0.18} style={{ left: 112, top: 786 }}>
        <div style={{ fontFamily: FIG, fontWeight: 700, fontSize: 40, color: SITE.suave, whiteSpace: "nowrap" }}>Dá R$ 0,41 por livro</div>
      </Aparece>
      {a > tSem - 0.3 && <div style={{ position: "absolute", left: 110, top: 880, width: 860 * Easing.out(Easing.cubic)(c01((a - (tSem - 0.3)) / 0.4)), height: 3, background: SITE.lav2, borderRadius: 2 }} />}
      <Aparece a={a} t={tSem - 0.06} style={{ left: 110, top: 916 }}>
        <div style={{ display: "flex", alignItems: "center", fontFamily: FIG, fontWeight: 800, fontSize: 54, color: SITE.tinta, letterSpacing: "-0.02em", whiteSpace: "nowrap" }}><Check />Sem mensalidade</div>
      </Aparece>
      <Aparece a={a} t={tSete2 - 0.1} style={{ left: 110, top: 1012 }}>
        <div style={{ display: "flex", alignItems: "center", fontFamily: FIG, fontWeight: 800, fontSize: 54, color: SITE.tinta, letterSpacing: "-0.02em", whiteSpace: "nowrap" }}><Check />Garantia de 7 dias</div>
      </Aparece>
      <Aparece a={a} t={tBotao} dy={50} origem="50% 50%" style={{ left: 80, top: 1180, width: 920, height: 140 }}>
        <Botao a={a} />
      </Aparece>
      {/* toque no botão em "saiba" */}
      {toque > 0 && toque < 1 && (
        <div style={{ position: "absolute", left: 700 - 50 - 40 * toque, top: 1244 - 50 - 40 * toque, width: 100 + 80 * toque, height: 100 + 80 * toque, borderRadius: "50%", background: `rgba(255,255,255,${0.45 * (1 - toque)})`, border: `4px solid rgba(255,255,255,${0.9 * (1 - toque)})` }} />
      )}
      {/* setas pra baixo (o "Saiba mais" do anúncio fica embaixo) */}
      {setas > 0 && [100, 980].map((x, i) => {
        const y = 1398 + 16 * Math.abs(Math.sin((a - tToca2) * 5 + i * 0.4));
        return (
          <svg key={i} width={80} height={90} viewBox="0 0 24 27" style={{ position: "absolute", left: x - 40, top: y, opacity: setas }}>
            <path d="M5 4l7 7 7-7M5 13l7 7 7-7" fill="none" stroke={SITE.roxo} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      })}
    </>
  );
};

// ================================================================== CELULAR: grande no produto, pequeno no canto do cartão na oferta
const POS_PRODUTO = { x: 305, y: 312, larg: 470 };
const POS_OFERTA = { x: 768, y: 356, larg: 214 };
const Celular: React.FC<{ a: number }> = ({ a }) => {
  // corte seco pro site: o celular já está quase no lugar no 1º quadro e só termina de subir (sem tela vazia)
  const sobe = 0.74 + 0.26 * Easing.out(Easing.cubic)(c01((a - T_PRODUTO) / 0.3));
  const vai = Easing.inOut(Easing.cubic)(c01((a - (T_OFERTA - 0.18)) / 0.45));
  // aproxima na leitura ("lê as passagens certas, explicadas…"): a tela cresce em volta do alto do celular
  const zoom = (1 + 0.45 * (Easing.inOut(Easing.cubic)(c01((a - (tPassagens + 0.25)) / 0.5)) - Easing.inOut(Easing.cubic)(c01((a - (P_FIM - 0.35)) / 0.4)))) ;
  const fx = 540, fy = 410; // foco alto: o topo do celular fica abaixo de y 262 (cabe no corte 4:5)
  const larg0 = POS_PRODUTO.larg * zoom, x0 = fx + (POS_PRODUTO.x - fx) * zoom, y0 = fy + (POS_PRODUTO.y - fy) * zoom;
  const x = mix(x0, POS_OFERTA.x, vai), y = mix(y0, POS_OFERTA.y, vai) + (1 - sobe) * 700;
  const larg = mix(larg0, POS_OFERTA.larg, vai);
  const troca = CLIPES.reduce((s, c, i) => s + (i > 0 ? pulinho(a, c.de - 0.05, 0.35) : 0), 0);
  const rot = mix(-0.6 + 0.6 * Math.sin(a * 1.1) - 1.4 * troca + (1 - sobe) * 8, 6, vai);
  return <CelularSite a={a} x={x} y={y + (1 - vai) * 4 * Math.sin(a * 1.6)} larg={larg} rot={rot} sombra={1 - 0.4 * vai} />;
};

// ================================================================== PLANO
const PL_SITE: Plano = {
  de: T_PRODUTO,
  site: true,
  cam: () => [1, 540, 960],
  cena: (a) => <FundoSite a={a} />,
  html: (a) => (
    <>
      <Oferta a={a} />
      <Celular a={a} />
      {a < T_OFERTA + 0.1 && <Etiquetas a={a} />}
    </>
  ),
};
export const PLANOS_PRODUTO: Plano[] = [PL_SITE];
export const FIM = DURACAO;
export { hs, gesto };
