// Anúncio V1 — OFERTA (O1, O2) e CTA: cartão branco no estilo da página /conheca, montado palavra a palavra.
// O cartão é um só; os planos mudam a câmera (preço → R$ 0,41 → garantia → botão).
import React from "react";
import { FIG, SERIF, SITE, w, T, c01, mix, f1, eo, back, suave, ir } from "./comum";
import type { Plano, Cam } from "./comum";
import { FundoSite, Logo, Check } from "./site";

// ================================================================== TEMPOS
export const O = {
  o1: T.O1 - 0.04, vinte: w("O1", "vinte"), reais: w("O1", "reais"), uma: w("O1", "uma"), so: w("O1", "só"),
  da: w("O1", "Dá"), quarenta: w("O1", "quarenta"), centavos: w("O1", "centavos"), livro: w("O1", "livro"),
  o2: T.O2 - 0.04, gostar: w("O2", "gostar"), sete: w("O2", "sete"), pede: w("O2", "pede"), volta: w("O2", "volta"),
  cta: T.CTA - 0.04, toca: w("CTA", "Toca"), saiba: w("CTA", "saiba"), mais: w("CTA", "mais"), dentro: w("CTA", "dentro"),
};

// ================================================================== CARTÃO (coordenadas do quadro 1080×1920)
const CARTAO = { x: 80, y: 352, larg: 920, alt: 968 }; // 352 → 1320
const BOT = { y: 1172, alt: 112 };

const pop = (a: number, t: number, d = 0.3) => back(c01((a - t) / d));
const ent = (a: number, t: number, d = 0.25) => eo(c01((a - t) / d));

const Escudo: React.FC<{ s?: number }> = ({ s = 56 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <path d="M12 2.2l8 3v6.1c0 5-3.4 8.9-8 10.5-4.6-1.6-8-5.5-8-10.5V5.2z" fill={SITE.roxoBotao} />
    <path d="M8.2 12.2l2.7 2.7 5-5.2" stroke="#fff" strokeWidth={2.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const SetaDir: React.FC<{ s?: number }> = ({ s = 44 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24"><path d="M4 12h15M13 5.5l6.5 6.5-6.5 6.5" stroke="#fff" strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/** preço que "carimba": cresce e assenta */
const Preco27: React.FC<{ a: number }> = ({ a }) => {
  const k = c01((a - (O.vinte - 0.04)) / 0.32);
  if (k <= 0) return null;
  const s = k < 1 ? mix(1.6, 1, back(k)) : 1 + 0.035 * Math.max(0, Math.sin((a - O.reais) * 9)) * Math.exp(-(a - O.reais) * 4) * (a > O.reais ? 1 : 0);
  return (
    <div style={{ position: "absolute", left: 120, top: 640, width: 520, height: 200, display: "flex", alignItems: "baseline", transform: `scale(${f1(s)})`, transformOrigin: "30% 70%", opacity: c01(k * 3) }}>
      <span style={{ fontFamily: FIG, fontWeight: 900, fontSize: 92, color: SITE.tinta, letterSpacing: -2, marginRight: 10, transform: "translateY(-82px)" }}>R$</span>
      <span style={{ fontFamily: FIG, fontWeight: 900, fontSize: 236, color: SITE.tinta, letterSpacing: -10, lineHeight: 0.85 }}>27</span>
    </div>
  );
};

/** contador 27,00 → 0,41 */
const Centavos: React.FC<{ a: number }> = ({ a }) => {
  const k = suave(c01((a - O.quarenta) / 0.55));
  const v = mix(27, 0.41, k);
  return <>{"R$ " + v.toFixed(2).replace(".", ",")}</>;
};

/** fundo do cartão e deslocamento vertical para mantê-lo centrado em y≈860 */
const altura = (a: number) => {
  const k = (t: number) => suave(c01((a - t) / 0.32));
  const fundo = 872 + 168 * k(O.da - 0.06) + 120 * k(O.sete - 0.06) + 180 * k(O.cta - 0.02);
  return { fundo, ty: 840 - (CARTAO.y + fundo) / 2 };
};
export const CartaoOferta: React.FC<{ a: number }> = ({ a }) => {
  const kC = pop(a, O.o1 - 0.02, 0.36);
  const kUma = ent(a, O.uma - 0.04, 0.3);
  const kPag = ent(a, O.so - 0.02, 0.3);
  const kBanda = pop(a, O.da - 0.06, 0.3);
  const kRes = pop(a, O.quarenta - 0.04, 0.3);
  const kG = pop(a, O.sete - 0.06, 0.32);
  const kPede = ent(a, O.pede - 0.06, 0.3);
  const kBot = pop(a, O.cta - 0.02, 0.34);
  // botão: pulsa no CTA e é "tocado" em "saiba"
  const toque = a > O.saiba ? Math.exp(-(a - O.saiba) * 7) * c01((a - O.saiba) / 0.05) : 0;
  const pulso = a > O.cta + 0.3 ? 1 + 0.028 * Math.sin((a - O.cta) * 7.5) : 1;
  const sBot = kBot * pulso * (1 - 0.06 * toque);
  // marcador amarelo sob "uma vez só"
  const kMarca = ent(a, O.so - 0.05, 0.3);
  const { fundo, ty } = altura(a);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translateY(${f1((1 - kC) * 160 + ty)}px) scale(${f1(0.94 + 0.06 * kC)})`, transformOrigin: "540px 840px", opacity: c01(kC * 2.5) }}>
      <div style={{ position: "absolute", left: 540, top: 300, transform: "translate(-50%,-50%)" }}><Logo tam={40} /></div>
      {/* cartão: cresce conforme a oferta é montada */}
      <div style={{ position: "absolute", left: CARTAO.x, top: CARTAO.y, width: CARTAO.larg, height: fundo - CARTAO.y, borderRadius: 56, background: "#fff", border: "3px solid #e4def7", boxShadow: "0 30px 70px rgba(46,32,110,0.20)" }} />
      {/* selo */}
      <div style={{ position: "absolute", left: 540, top: 424, transform: "translate(-50%,-50%)", padding: "12px 30px", borderRadius: 999, background: SITE.lav2, fontFamily: FIG, fontWeight: 800, fontSize: 33, color: SITE.tinta, letterSpacing: -0.4, whiteSpace: "nowrap" }}>66 livros · R$ 27</div>
      {/* título */}
      <div style={{ position: "absolute", left: 0, width: 1080, top: 478, textAlign: "center", fontFamily: FIG, fontWeight: 900, fontSize: 70, color: SITE.tinta, letterSpacing: -2, lineHeight: 1 }}>Acesso vitalício</div>
      <div style={{ position: "absolute", left: 0, width: 1080, top: 552, textAlign: "center", fontFamily: SERIF, fontStyle: "italic", fontWeight: 700, fontSize: 62, color: SITE.roxo, letterSpacing: -1, lineHeight: 1 }}>aos 66 livros explicados</div>
      {/* preço */}
      <Preco27 a={a} />
      <div style={{ position: "absolute", left: 560, top: 700, opacity: kUma, transform: `translateX(${f1((1 - kUma) * 30)}px)` }}>
        <div style={{ position: "absolute", left: -6, top: 52, height: 30, width: 380 * kMarca, background: "#ffe08a", borderRadius: 8 }} />
        <div style={{ position: "relative", fontFamily: SERIF, fontStyle: "italic", fontWeight: 700, fontSize: 76, color: SITE.roxo, letterSpacing: -1, whiteSpace: "nowrap", lineHeight: 1 }}>uma vez só</div>
      </div>
      <div style={{ position: "absolute", left: 566, top: 798, opacity: kPag, fontFamily: FIG, fontWeight: 700, fontSize: 32, color: SITE.tinta2, whiteSpace: "nowrap", lineHeight: 1.2 }}>Pagamento único<br />Sem mensalidade</div>
      {/* banda R$ 0,41 */}
      {kBanda > 0.001 && (
        <div style={{ position: "absolute", left: 130, top: 900, width: 820, height: 112, borderRadius: 30, background: SITE.lav, border: `3px solid ${SITE.lav2}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 16, transform: `scale(${f1(kBanda)})`, fontFamily: FIG, whiteSpace: "nowrap" }}>
          <span style={{ fontWeight: 700, fontSize: 36, color: SITE.tinta2 }}>R$ 27 ÷ 66 livros =</span>
          <span style={{ display: "inline-block", transform: `scale(${f1(kRes)})`, fontWeight: 900, fontSize: 58, color: SITE.roxo, letterSpacing: -1.5 }}><Centavos a={a} /></span>
          <span style={{ display: "inline-block", opacity: c01(kRes), fontWeight: 800, fontSize: 36, color: SITE.tinta }}>por livro</span>
        </div>
      )}
      {/* garantia */}
      {kG > 0.001 && (
        <div style={{ position: "absolute", left: 540, top: 1092, transform: `translate(-50%,-50%) scale(${f1(kG)})`, display: "flex", alignItems: "center", gap: 18, whiteSpace: "nowrap" }}>
          <Escudo s={70} />
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <div style={{ fontFamily: FIG, fontWeight: 900, fontSize: 50, color: SITE.tinta, letterSpacing: -1, lineHeight: 1 }}>Garantia de 7 dias</div>
            <div style={{ fontFamily: FIG, fontWeight: 700, fontSize: 30, color: SITE.tinta2, lineHeight: 1.1, opacity: kPede }}>Não gostou? Pede o dinheiro de volta.</div>
          </div>
        </div>
      )}
      {/* botão */}
      {kBot > 0.001 && (
        <div style={{ position: "absolute", left: 120, top: BOT.y, width: 840, height: BOT.alt, transform: `scale(${f1(sBot)})`, transformOrigin: "50% 50%" }}>
          <div style={{ position: "absolute", inset: 0, top: 10, borderRadius: 999, background: SITE.roxoBorda }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 10 * toque, height: BOT.alt - 6, borderRadius: 999, background: SITE.roxoBotao, display: "flex", alignItems: "center", justifyContent: "center", gap: 18, fontFamily: FIG, fontWeight: 800, fontSize: 44, color: "#fff", letterSpacing: -0.8, whiteSpace: "nowrap" }}>
            Quero acesso vitalício por R$ 27 <SetaDir s={46} />
          </div>
          {/* onda do toque */}
          {a > O.saiba && a < O.saiba + 0.6 && (
            <div style={{ position: "absolute", left: 780, top: 56, width: 0, height: 0 }}>
              <div style={{ position: "absolute", left: -90 * c01((a - O.saiba) / 0.5), top: -90 * c01((a - O.saiba) / 0.5), width: 180 * c01((a - O.saiba) / 0.5), height: 180 * c01((a - O.saiba) / 0.5), borderRadius: 999, border: "8px solid rgba(255,255,255,0.9)", opacity: 1 - c01((a - O.saiba) / 0.5) }} />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

/** dedo que toca o botão (do CTA em diante) */
const Dedo: React.FC<{ a: number }> = ({ a }) => {
  const k = eo(c01((a - (O.toca - 0.05)) / 0.35));
  if (k <= 0.001) return null;
  const desce = a < O.saiba ? 0 : Math.sin(c01((a - O.saiba + 0.12) / 0.3) * Math.PI) * 22;
  const x = mix(1060, 880, k), y = mix(1560, 1240, k) + desce;
  return (
    <svg viewBox="0 0 120 150" width={130} height={162} style={{ position: "absolute", left: x - 34, top: y - 10, overflow: "visible" }}>
      <path d="M38 12c0-7 12-7 12 0v52l6-2c0-6 11-6 11 0v4c1-6 11-6 11 0v5c1-5 11-5 11 1v30c0 22-14 36-34 36-16 0-26-8-33-22L10 84c-3-6 5-11 10-6l18 18z" fill="#fff" stroke={SITE.tinta} strokeWidth={6} strokeLinejoin="round" />
    </svg>
  );
};

/** "Toque em Saiba mais" + seta para baixo (abaixo do cartão, acima da legenda) */
const ChamadaSaibaMais: React.FC<{ a: number }> = ({ a }) => {
  const k = pop(a, O.saiba - 0.08, 0.3);
  if (k <= 0.001) return null;
  const bob = Math.sin((a - O.saiba) * 8) * 6;
  return (
    <div style={{ position: "absolute", left: 540, top: 1372 + bob, transform: `translate(-50%,-50%) scale(${f1(k)})`, display: "flex", alignItems: "center", gap: 14, padding: "10px 30px", borderRadius: 999, background: SITE.tinta, color: "#fff", fontFamily: FIG, fontWeight: 800, fontSize: 40, whiteSpace: "nowrap", letterSpacing: -0.5 }}>
      Toque em “Saiba mais”
      <svg width={36} height={36} viewBox="0 0 24 24"><path d="M12 4v15M5.5 13l6.5 6.5 6.5-6.5" stroke="#ffd75e" strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </div>
  );
};


// ================================================================== PLANOS
const camOf = (z0: number, z1: number, x0: number, y0: number, x1 = x0, y1 = y0, dur = 0.5) => (a: number, de: number): Cam => {
  const k = suave(c01((a - de) / dur));
  const lento = c01((a - de) / 3) * 0.02;
  return [mix(z0, z1, k) + lento, mix(x0, x1, k), mix(y0, y1, k)];
};
const base = (de: number, cam: Plano["cam"], flash = false): Plano => ({
  de, mundo: "site", flash, faixaPreco: false, cam,
  cena: (a) => <FundoSite a={a} sol={false} />,
  cenaHtml: (a) => <CartaoOferta a={a} />,
  hudHtml: (a) => <><Dedo a={a} /><ChamadaSaibaMais a={a} /></>,
});
export const PLANOS_OFERTA: Plano[] = [
  base(O.o1, camOf(1.04, 1.04, 540, 860)),
  base(O.da - 0.06, camOf(1.04, 1.16, 540, 900, 540, 1060)),
  base(O.o2, camOf(1.14, 1.2, 540, 1060, 540, 1110)),
  base(O.cta, camOf(1.16, 1.0, 540, 1080, 540, 960, 0.45)),
];
export { Check, ir };
