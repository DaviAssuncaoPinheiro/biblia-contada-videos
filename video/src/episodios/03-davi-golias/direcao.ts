// Direção do ep. 3 (Davi e Golias, 1 Sm 17). Vertical 1080x1920, 98,5 s.
// Mapa de atenção: gancho com 3 rostos em 6,7 s (irmão, rei, gigante); "ME DÁ UM HOMEM" aos 12,4; fatos aos 15–22;
// as 3 humilhações aos 31, 36 e 50 (contador na tela); o desafio aos 52; a virada (DROP) em "Senhor dos Exércitos"
// aos 63,8; corrida aos 71; pedra em câmera lenta aos 73,3–75,8; queda aos 78,4; payoff aos 79; AMÉM aos 92.
// Regras de câmera (playbook): personagem de frente, centrado, rosto inteiro nos closes, altura dos olhos ou levemente
// de baixo; troca de plano a cada 1,5–2,5 s; ação dentro de cada plano.
import * as THREE from "three";
import { Shot, V3, pushK, dolly, glide } from "../../engine/camera";
import type { PlanoEp } from "../../engine/Episodio";
import { figura, Pose, Expr, Roupa } from "../../engine/toon";
import { MundoElah, GOLIAS_P, DAVI_P, PEDRAS, TENDA_SAUL, altura } from "./mundo";
import { DAVI, DAVI_ARMADURA, GOLIAS, SAUL, ELIABE, ESCUDEIRO } from "./personagens";
import { leao, urso, queijo } from "./desenhos";
import { T, palavra as w, fimBloco as fim, WORDS } from "./tempos";

const F = 30;
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const q = (x: number, n = 8) => Math.round(x * n) / n;

// ---------------- lugares ----------------
const yA = (x: number, z: number) => altura(x, z);
/** encosta de Israel (abaixo da linha de soldados): Eliabe e Davi */
const ELIABE_P = V(-33.6, 0, 3.4); ELIABE_P.y = yA(ELIABE_P.x, ELIABE_P.z);
const DAVI_ENC = V(-32.2, 0, 4.9); DAVI_ENC.y = yA(DAVI_ENC.x, DAVI_ENC.z);
const SAUL_P = V(TENDA_SAUL.x - 0.2, TENDA_SAUL.y, TENDA_SAUL.z - 0.9);
const DAVI_TENDA = V(TENDA_SAUL.x + 1.1, TENDA_SAUL.y, TENDA_SAUL.z + 0.9);
const DAVI_RIACHO = V(PEDRAS[2].x + 1.5, 0, PEDRAS[2].z - 0.6); DAVI_RIACHO.y = yA(DAVI_RIACHO.x, DAVI_RIACHO.z);
const FLASH = V(0, 0, 30); FLASH.y = yA(FLASH.x, FLASH.z); // leão e urso (lembrança)

// ---------------- tempos-chave ----------------
const T_AVANCA = w("N6", "avançou") - 0.3;       // Golias anda
const T_CORRE = w("N6", "correu") - 0.25;         // Davi dispara
const T_FUNDA = w("N6", "direção");               // gira a funda
const T_SOLTA = 73.22;                            // solta a pedra (SFX)
const T_IMPACTO = 75.84;                          // pedra na testa (SFX thwack)
const T_CHAO = 78.42;                             // corpo no chão (SFX)
const T_DROP = w("D3", "Senhor");
const T_REPLAY = w("N11", "também");              // replay da queda em "também vai cair"
const T_REPLAY_CHAO = w("N11", "cair.") + 0.3;

/** Davi chegando pela encosta com o pão e o queijo (N3) */
const daviN3 = (t: number) => { const u = cl((t - T.N3) / (T.D1 - T.N3)); const P = V(lerp(-27.5, DAVI_ENC.x, u), 0, lerp(13.5, DAVI_ENC.z, u)); P.y = yA(P.x, P.z); return P; };
// posições na corrida
const goliasX = (t: number) => 6 - 3.0 * glide(cl((t - T_AVANCA) / 3.6));   // 6 → 3
const daviX = (t: number) => -6 + 3.4 * glide(cl((t - T_CORRE) / 1.9));      // -6 → -2.6
const TESTA = (t: number) => V(goliasX(t) - 0.05, 2.42, 0.05);
const MAO_DAVI = (t: number) => V(daviX(t) + 0.35, 1.9, 0.1);

// ---------------- boca (lip-sync pelas palavras) ----------------
const VOZ_BLOCO: Record<string, string> = { G1: "golias", G2: "golias", D1: "davi", D2: "davi", D3: "davi", D4: "davi" };
const CITA: [string, number, number][] = [["eliabe", w("U1", "Com"), fim("U1")], ["saul", w("U2", "Você"), fim("U2")]];
const boca = (t: number, quem: string) => {
  for (const p of WORDS.words) {
    if (t < p.start - 0.02 || t > p.end + 0.04) continue;
    const dono = VOZ_BLOCO[p.block] ?? (CITA.find(([q2, a, b]) => p.start >= a - 0.01 && p.start < b)?.[0] ?? "narr");
    if (dono !== quem) continue;
    const u = (t - p.start) / Math.max(0.12, p.end - p.start);
    return q(0.25 + 0.75 * Math.abs(Math.sin(u * Math.PI * Math.max(1, Math.round((p.end - p.start) / 0.16)))), 4);
  }
  return 0;
};

// ---------------- roteiro (pose de todo mundo no tempo t) ----------------
export const criaMundo = () => {
  const m = new MundoElah();
  m.roteiro = (t, W) => {
    const E = W.elenco, L = W.light;
    const camR = new THREE.Vector3(1, 0, 0).applyQuaternion(W.cam.quaternion);
    const face = (dx: number, dz = 0): -1 | 0 | 1 => { const d = dx * camR.x + dz * camR.z; return Math.abs(d) < 0.3 ? 0 : d > 0 ? 1 : -1; };
    const put = (key: string, roupa: Roupa, P: THREE.Vector3, s: number, pose: Pose, expr: Expr | undefined, olha: [number, number] | 0, extra: { k?: number; boca?: number; roll?: number; blob?: number; seed?: number } = {}) => {
      const fc = olha === 0 ? 0 : face(olha[0], olha[1]);
      const k = extra.k ?? 0, b = extra.boca;
      E.put({ key: `${key}|${pose}|${expr}|${fc}|${q(k, 16)}|${b ?? "-"}|${L}`, x: P.x, y: P.y, z: P.z, s, roll: extra.roll, blob: extra.blob,
        draw: (pen) => figura(pen, roupa, { pose, expr, facing: fc, seed: extra.seed ?? 5, light: L, k, boca: b }) });
    };

    // ===== exércitos =====
    const recuam = t >= 12.6 && t < 22.7 ? cl((t - 12.6) / 1.2) : 0;
    const comemoram = t >= 78.8 && t < 85.4 ? 1 : t >= 89.0 ? 1 : 0;
    const fogem = t >= 79.4 && t < 85.4 ? cl((t - 79.4) / 5) : t >= 89 ? 1 : 0;
    W.exercitos(t, { recuam, comemoram, fogem });

    // ===== GOLIAS =====
    {
      const tg = t >= T_REPLAY - 2.2 && t < T_REPLAY ? 59 : t; // N11 "o gigante que tá rindo": volta ao riso (lembrança)
      const replay = t >= T_REPLAY && t < 91.5;              // N11 "também vai cair": a queda de novo
      let P = V(GOLIAS_P.x, 0, GOLIAS_P.z), pose: Pose = "pe", expr: Expr | undefined = "carranca", k = 0, roll = 0, b = boca(t, "golias");
      if (tg < T.U3) { pose = tg >= 4.6 && tg < 6.9 ? "ri" : tg >= 12.2 && tg < 15 ? "ruge" : "pe"; k = (tg * 1.6) % 1; expr = pose === "ri" ? "laugh" : pose === "ruge" ? "furia" : "carranca"; }
      else if (tg < T_AVANCA) {
        pose = tg < T.G2 ? "ruge" : tg < w("G2", "Vem!") ? "ri" : tg < w("G2", "carne") ? "aponta" : tg < T.D3 ? "ruge" : "pe";
        expr = pose === "ri" ? "laugh" : pose === "pe" ? "carranca" : "furia"; k = (tg * 1.4) % 1;
        if (tg >= T.D3 && tg < T_DROP) { pose = "ri"; expr = "laugh"; } // ri da "pedrinha"
        if (tg >= T_DROP) { pose = "pe"; expr = "shock"; }
      } else if (tg < T_IMPACTO && !replay) { P.x = goliasX(Math.min(tg, T_SOLTA)); pose = "anda"; expr = "furia"; k = (Math.min(tg, T_SOLTA + (tg - T_SOLTA) * 0.12) * 1.3) % 1; }
      if (!replay && tg >= T_IMPACTO) {
        P.x = goliasX(T_SOLTA); pose = "cai"; expr = "dazed";
        const u = cl((tg - T_IMPACTO) / (T_CHAO - T_IMPACTO));
        k = cl(u * 1.6); roll = 1.5 * Math.pow(cl((u - 0.45) / 0.55), 2.2);
      }
      if (replay) { // em câmera lenta: cai de novo
        P.x = goliasX(T_SOLTA); pose = "cai"; expr = "dazed";
        const u = cl((t - T_REPLAY) / (T_REPLAY_CHAO - T_REPLAY));
        k = cl(u * 1.6); roll = 1.5 * Math.pow(cl((u - 0.35) / 0.65), 2.2); b = 0;
      }
      if (pose === "cai") b = 0;
      put("golias", GOLIAS, P, 1.62, pose, expr, roll > 0 ? 0 : [-1, 0], { k, boca: b || undefined, roll, blob: 1.2, seed: 9 });
      if (tg < T_AVANCA) put("escudeiro", ESCUDEIRO, V(P.x + 1.7, 0, P.z - 1.3), 1.0, "pe", "carranca", [-1, 0], { seed: 12 });
      // efeitos da luta
      W.pedra(T_SOLTA, T_IMPACTO, MAO_DAVI(T_SOLTA), TESTA(T_SOLTA));
      W.impacto(T_IMPACTO, TESTA(T_SOLTA));
      if ((t >= T_CHAO - 0.05 && t < T.P1) || (t >= T_REPLAY_CHAO - 0.05 && t < w("N11", "A"))) W.queda(t >= T_REPLAY ? T_REPLAY_CHAO : T_CHAO, V(goliasX(T_SOLTA) - 1.6, 0, 0));
      if (t >= T_AVANCA && t < T_SOLTA) W.poeiraPassos(t, (tt) => V(goliasX(tt), 0, 0), 1.4, 3);
    }

    // ===== DAVI =====
    {
      let roupa: Roupa = DAVI, P = DAVI_P.clone(), pose: Pose = "pe", expr: Expr | undefined = "determinado", k = 0, olha: [number, number] | 0 = [1, 0];
      const b = boca(t, "davi");
      if (t >= T.N3 && t < T.D1) { // chega com pão e queijo: anda pela encosta rumo ao front
        P = daviN3(t);
        pose = "anda"; k = (t * 1.7) % 1; expr = "smile"; olha = [-0.3, -1];
        E.put({ key: `queijo|${L}`, x: P.x + 0.32, y: P.y + 0.55, z: P.z + 0.05, s: 0.42, blob: 0, draw: (pen) => queijo(pen) });
      } else if (t >= T.D1 && t < T.U2) { P = DAVI_ENC.clone(); pose = t < T.U1 ? "aponta" : "pe"; expr = t < T.U1 ? "carranca" : "neutral"; olha = t < T.U1 ? [1, 0] : [-1, -1]; }
      else if (t >= T.U2 && t < T.N5) { P = DAVI_TENDA.clone(); olha = [-1, -1]; pose = t >= T.D2 && t < w("D2", "E", 2) ? "pe" : t >= w("D2", "E", 2) ? "aponta" : "pe"; expr = t >= T.D2 ? "determinado" : "neutral"; }
      else if (t >= T.N5 && t < w("N5", "Só")) { roupa = DAVI_ARMADURA; P = DAVI_TENDA.clone(); pose = "cansado"; k = (t * 1.3) % 1; expr = undefined; olha = 0; }
      else if (t >= w("N5", "Só") && t < T.U3) {
        P = DAVI_RIACHO.clone(); olha = [-1, 0.2];
        pose = t >= w("N5", "pedras") - 0.2 && t < fim("N5") ? "pegaPedra" : "pe"; expr = "determinado";
      } else if (t >= T_CORRE && t < T_IMPACTO + 0.4) {
        P.x = daviX(Math.min(t, T_SOLTA));
        if (t < T_FUNDA) { pose = "corre"; k = (t * 2.4) % 1; }
        else if (t < T_SOLTA) { pose = "funda"; k = (t * 3.2) % 1; }
        else { pose = "arremessa"; k = cl(0.3 + (t - T_SOLTA) / 0.9); }
      } else if (t >= T_IMPACTO + 0.4 && t < T.N12) { pose = t >= w("P1", "Venceu") && t < T.N11 ? "olhaCima" : "pe"; expr = "determinado"; P.x = daviX(T_SOLTA); }
      else if (t >= T.N12) { pose = t >= w("N12", "comenta") ? "bracosCima" : "pe"; expr = "smile"; P.x = daviX(T_SOLTA); olha = 0; }
      else if (t >= T.D3 && t < T_CORRE) { pose = t >= T.D4 ? "aponta" : "pe"; }
      if (t >= T.D1 && t < T.U1 && !(t >= T.D1)) olha = [1, 0];
      if (!(t >= T.G1 && t < T.N3)) put(`davi${roupa === DAVI_ARMADURA ? "A" : ""}`, roupa, P, 1.0, pose, expr, olha, { k, boca: b || undefined, seed: 5 });
      if (t >= T_CORRE && t < T_SOLTA) W.poeiraPassos(t, (tt) => V(daviX(tt), 0, 0), 0.9, 7);
      if (t >= T_CORRE && t < T_SOLTA) W.velocidade(t, 0.8);
      // as 5 pedras: somem quando ele apanha
      W.pedrasNoChao(t >= w("N5", "lisas") ? 0 : 5);
      // luz divina na virada e no payoff
      const luz = t >= T_DROP - 0.3 && t < T.N6 ? cl((t - T_DROP + 0.3) / 0.5) * (1 - cl((t - T.N6 + 0.6) / 0.6)) :
        t >= w("P1", "Venceu") && t < T.N11 ? cl((t - w("P1", "Venceu")) / 0.6) : t >= w("N11", "batalha") ? 1 : 0;
      W.luzDivina(t, luz, V(P.x, 0, P.z));
    }

    // ===== ELIABE (encosta) =====
    if (t < 2.4 || (t >= T.D1 && t < T.U2)) {
      const zomba = t < 2.4 || t >= w("U1", "Com");
      put("eliabe", ELIABE, t < 2.4 ? V(ELIABE_P.x + 1.2, ELIABE_P.y, ELIABE_P.z + 1.4) : ELIABE_P, 1.04, zomba ? "aponta" : "pe", zomba ? "carranca" : "stern", t < 2.4 ? 0 : [1, 1], { boca: boca(t, "eliabe") || (t < 1.9 ? q(Math.abs(Math.sin(t * 9)), 4) : undefined), seed: 14 });
    }
    // ===== SAUL (tenda) =====
    if ((t >= 2.0 && t < 4.9) || (t >= T.U2 && t < w("N5", "Só"))) {
      const fala = t < 4.9 || (t >= w("U2", "Você") && t < fim("U2"));
      put("saul", SAUL, t < 4.9 ? V(SAUL_P.x + 1.0, SAUL_P.y, SAUL_P.z + 1.4) : SAUL_P, 1.12, fala ? "aponta" : "pe", fala ? "stern" : "nervous", t < 4.9 ? 0 : [1, 1], { boca: boca(t, "saul") || (t < 4.4 && t > 2.3 ? q(Math.abs(Math.sin(t * 8)), 4) : undefined), seed: 21 });
    }
    // ===== lembrança: leão e urso =====
    const tl = w("D2", "leão"), tu = w("D2", "urso");
    if (t >= tl - 0.1 && t < w("D2", "E", 2) + 0.1) {
      const ehLeao = t < tu - 0.05;
      E.put({ key: `fera|${ehLeao}|${q((t * 2) % 1, 4)}|${L}`, x: FLASH.x + 0.9, y: FLASH.y, z: FLASH.z, s: 1.05, blob: 1,
        draw: (pen) => (ehLeao ? leao : urso)(pen, q((t * 2) % 1, 4), L) });
      put("daviF", DAVI, V(FLASH.x - 0.9, FLASH.y, FLASH.z + 0.3), 1.0, ehLeao ? "arremessa" : "funda", "furia", [1, 0], { k: ehLeao ? 0.8 : (t * 3) % 1, seed: 5 });
    }
  };
  return m;
};

// ---------------- câmera ----------------
type Plano = PlanoEp;
const push = (pos: V3, look: V3, fov = 40, rate = 0.0025, punch = 0, roll = 0) => (f: number, f0: number): Shot => dolly(pos, look, pushK(f, f0, rate, punch), { fov, roll });
/** câmera de frente para um ponto (rosto), no ângulo az (graus; 0 = do lado +x), distância d, desnível dy */
const frente = (alvo: V3, az: number, d: number, dy = 0, fov = 40, rate = 0.003, punch = 0) => {
  const a = (az * Math.PI) / 180, z = d < 3 ? 2.05 : 1.3; // os rostos do estilo são grandes: closes precisam de ~2x a distância "real"
  return push([alvo[0] + Math.cos(a) * d * z, alvo[1] + dy * z, alvo[2] + Math.sin(a) * d * z], alvo, fov, rate, punch);
};
/** travelling que acompanha um alvo móvel */
const segue = (alvo: (t: number) => V3, off: V3, lookOff: V3 = [0, 0, 0], fov = 40) => (f: number): Shot => {
  const p = alvo(f / F);
  return { pos: [p[0] + off[0], p[1] + off[1], p[2] + off[2]], look: [p[0] + lookOff[0], p[1] + lookOff[1], p[2] + lookOff[2]], fov };
};
const grua = (pa: V3, la: V3, pb: V3, lb: V3, d: number, fov = 45) => (f: number, f0: number): Shot => {
  const u = glide((f - f0) / (d * F));
  const m = (a: V3, b: V3) => a.map((x, i) => x + (b[i] - x) * u) as V3;
  return { pos: m(pa, pb), look: m(la, lb), fov };
};
const v3 = (p: THREE.Vector3, dy = 0): V3 => [p.x, p.y + dy, p.z];

// rostos (centro do rosto)
const R_GOL: V3 = [GOLIAS_P.x, 2.5, GOLIAS_P.z];
const R_DAVI: V3 = [DAVI_P.x, 1.3, DAVI_P.z];
const R_ELI = v3(V(ELIABE_P.x + 1.2, ELIABE_P.y, ELIABE_P.z + 1.4), 1.48);
const R_ELI2 = v3(ELIABE_P, 1.48);
const R_SAUL = v3(V(SAUL_P.x + 1.0, SAUL_P.y, SAUL_P.z + 1.4), 1.72);
const R_SAUL2 = v3(SAUL_P, 1.72);
const R_DENC = v3(DAVI_ENC, 1.3);
const R_DTEN = v3(DAVI_TENDA, 1.3);
const R_DRIO = v3(DAVI_RIACHO, 1.3);
const GX = (t: number) => goliasX(t), DX = (t: number) => daviX(t);

export const PLANOS: Plano[] = [
  // ===== H1 gancho: irmão → rei → gigante =====
  { nome: "01 Eliabe aponta (POV de Davi)", t: 0, cinf: 12, foco: R_ELI, s: frente(R_ELI, 20, 1.55, -0.12, 40, 0.004, 0.02) },
  { nome: "02 Eliabe mais perto", t: w("H1", "humilhou."), cinf: 14, foco: R_ELI, s: frente(R_ELI, 12, 1.15, -0.1, 40, 0.004) },
  { nome: "03 o rei: você é pequeno demais", t: w("H1", "O"), cinf: 14, foco: R_SAUL, s: frente(R_SAUL, 30, 1.5, -0.25, 40, 0.004, 0.02) },
  { nome: "04 o rei, close", t: w("H1", "pequeno"), cinf: 16, foco: R_SAUL, s: frente(R_SAUL, 24, 1.1, -0.2, 40, 0.005) },
  { nome: "05 o gigante ri (contra-plongée)", t: w("H1", "E", 2), cinf: 10, foco: R_GOL, s: frente([GOLIAS_P.x, 2.2, 0], 180, 4.2, -1.2, 48, 0.004, 0.03) },
  { nome: "06 o riso, close", t: w("H1", "tua"), cinf: 14, foco: R_GOL, s: frente(R_GOL, 180, 1.9, -0.45, 40, 0.004) },
  // ===== H2 Davi ouviu as três =====
  { nome: "07 Davi, close frontal", t: T.H2, cinf: 16, foco: R_DAVI, s: frente(R_DAVI, 0, 1.25, -0.05, 40, 0.004, 0.015) },
  { nome: "08 Davi pequeno diante do gigante (por trás de Davi)", t: w("H2", "mesmo"), cinf: 6, foco: R_GOL, s: push([DAVI_P.x - 3.4, 1.05, 1.2], [GOLIAS_P.x, 2.3, -0.2], 44, 0.002) },
  { nome: "09 não foi autoconfiança: Davi, contra-plongée", t: w("H2", "E"), cinf: 10, foco: R_DAVI, s: frente([DAVI_P.x, 1.05, 0], 10, 2.6, -0.55, 46, 0.0035) },
  // ===== G1 ME DÁ UM HOMEM =====
  { nome: "10 Golias ruge, close baixo", t: T.G1 - 0.08, cinf: 14, foco: R_GOL, s: frente(R_GOL, 180, 2.0, -0.6, 42, 0.004, 0.035) },
  { nome: "11 Golias inteiro + filisteus", t: w("G1", "LUTAR"), cinf: 6, foco: [GOLIAS_P.x, 1.6, 0], s: frente([GOLIAS_P.x, 1.7, 0], 185, 6.8, -0.6, 46, 0.003) },
  // ===== N1 fatos =====
  { nome: "12 2,9 m: tilt dos pés à cabeça", t: w("N1", "Quase"), cinf: 8, foco: R_GOL, s: grua([GOLIAS_P.x - 3.6, 0.5, 0.7], [GOLIAS_P.x, 0.4, 0], [GOLIAS_P.x - 3.6, 1.0, 0.7], [GOLIAS_P.x, 2.6, 0], 1.6, 52) },
  { nome: "13 57 kg: a couraça", t: w("N1", "Armadura"), cinf: 16, foco: [GOLIAS_P.x, 1.9, 0], s: frente([GOLIAS_P.x, 1.85, 0], 165, 1.6, 0, 40, 0.006, 0.03) },
  { nome: "14 40 dias: Israel recua (por trás de Golias)", t: w("N1", "Quarenta"), cinf: 4, foco: [-40, 8, 0], s: push([GOLIAS_P.x + 2.4, 2.6, 1.6], [-38, 7.5, -1], 40, 0.002) },
  { nome: "15 o exército com medo (na crista)", t: w("N1", "exército") - 0.15, cinf: 8, foco: [-40, 9, 2], s: push([-31, 9.6, 6], [-41, 9.2, 0], 44, 0.003) },
  // ===== N3 o moleque com pão e queijo =====
  { nome: "16 Davi chega andando (frente)", t: T.N3, cinf: 12, s: segue((t) => v3(daviN3(t), 1.0), [1.4, 0.15, -5.2], [0, 0, 0], 44) },
  { nome: "17 pão e queijo (close)", t: w("N3", "pão") - 0.1, cinf: 16, s: segue((t) => v3(daviN3(t), 0.9), [0.55, 0.2, -2.6], [0.2, -0.05, 0], 40) },
  // ===== D1 quem é esse filisteu =====
  { nome: "18 Davi indignado (close)", t: T.D1, cinf: 16, foco: R_DENC, s: frente(R_DENC, 5, 1.3, -0.05, 40, 0.004, 0.02) },
  { nome: "19 por trás de Davi: o gigante lá embaixo", t: w("D1", "afrontar"), cinf: 3, foco: [GOLIAS_P.x, 1.5, 0], s: push([DAVI_ENC.x - 1.6, DAVI_ENC.y + 1.55, DAVI_ENC.z + 0.9], [GOLIAS_P.x, 2.0, -0.6], 30, 0.003) },
  { nome: "20 Davi: do Deus vivo!", t: w("D1", "Deus"), cinf: 14, foco: R_DENC, s: frente(R_DENC, 15, 1.8, -0.35, 42, 0.005) },
  // ===== U1 humilhação 1: o irmão =====
  { nome: "21 HUMILHAÇÃO 1: Eliabe", t: T.U1, cinf: 14, foco: R_ELI2, s: frente(R_ELI2, 40, 1.35, -0.2, 40, 0.005, 0.03) },
  { nome: "22 Eliabe zomba (dois)", t: w("U1", "Com"), cinf: 8, foco: [-33, R_ELI2[1] - 0.2, 4.1], s: push([-30.6, R_ELI2[1] - 0.15, 7.6], [-33.1, R_ELI2[1] - 0.3, 4.1], 42, 0.003) },
  { nome: "23 Davi ouve", t: w("U1", "ovelhas?") - 0.1, cinf: 16, foco: R_DENC, s: frente(R_DENC, -10, 1.2, 0, 40, 0.004) },
  // ===== U2 humilhação 2: o rei =====
  { nome: "24 HUMILHAÇÃO 2: Saul", t: T.U2, cinf: 14, foco: R_SAUL2, s: frente(R_SAUL2, 35, 1.5, -0.3, 40, 0.005, 0.03) },
  { nome: "25 rei e garoto (dois)", t: w("U2", "Você"), cinf: 8, foco: [TENDA_SAUL.x + 0.5, TENDA_SAUL.y + 1.3, TENDA_SAUL.z], s: push([TENDA_SAUL.x + 4.4, TENDA_SAUL.y + 1.25, TENDA_SAUL.z + 3.6], [TENDA_SAUL.x + 0.45, TENDA_SAUL.y + 1.15, TENDA_SAUL.z], 44, 0.003) },
  // ===== D2 leão e urso =====
  { nome: "26 Davi encara o rei", t: T.D2, cinf: 16, foco: R_DTEN, s: frente(R_DTEN, 15, 1.25, -0.08, 40, 0.004, 0.02) },
  { nome: "27 LEÃO", t: w("D2", "leão") - 0.04, cinf: 8, foco: [FLASH.x + 0.9, FLASH.y + 1.0, FLASH.z], s: push([FLASH.x + 0.9, FLASH.y + 1.25, FLASH.z + 3.9], [FLASH.x + 0.9, FLASH.y + 1.0, FLASH.z], 44, 0.008, 0.05) },

  { nome: "28 URSO", t: w("D2", "urso") - 0.04, cinf: 8, foco: [FLASH.x + 0.9, FLASH.y + 1.0, FLASH.z], s: push([FLASH.x + 0.5, FLASH.y + 1.1, FLASH.z + 3.6], [FLASH.x + 0.8, FLASH.y + 1.05, FLASH.z], 44, 0.008, 0.05) },

  { nome: "29 Davi: igual a um deles!", t: w("D2", "E", 2), cinf: 12, foco: R_DTEN, s: frente(R_DTEN, 25, 2.2, -0.45, 44, 0.004) },
  // ===== N5 sem armadura, a funda, 5 pedras =====
  { nome: "30 a armadura de Saul (cômico)", t: T.N5, cinf: 12, foco: R_DTEN, s: frente(v3(DAVI_TENDA, 1.0), 10, 2.5, 0.05, 44, 0.003) },
  { nome: "31 Davi no riacho com a funda", t: w("N5", "Só"), cinf: 10, foco: R_DRIO, s: frente(R_DRIO, 40, 1.9, -0.25, 42, 0.004) },
  { nome: "32 as 5 pedras (close no riacho)", t: w("N5", "cinco") - 0.1, cinf: 14, foco: [PEDRAS[2].x, PEDRAS[2].y, PEDRAS[2].z], s: push([PEDRAS[2].x + 0.15, PEDRAS[2].y + 1.3, PEDRAS[2].z + 2.3], [PEDRAS[2].x + 0.2, PEDRAS[2].y + 0.25, PEDRAS[2].z], 40, 0.004) },
  { nome: "33 Davi apanha as pedras", t: w("N5", "lisas"), cinf: 12, foco: R_DRIO, s: frente(v3(DAVI_RIACHO, 0.8), 35, 2.1, 0.3, 44, 0.004) },
  // ===== U3 humilhação 3: o gigante =====
  { nome: "34 HUMILHAÇÃO 3: o gigante (contra-plongée)", t: T.U3, cinf: 10, foco: R_GOL, s: frente([GOLIAS_P.x, 2.2, 0], 178, 3.6, -1.4, 52, 0.004, 0.04) },
  // ===== G2 sou eu algum cão =====
  { nome: "35 Golias ri, close", t: T.G2, cinf: 14, foco: R_GOL, s: frente(R_GOL, 182, 1.9, -0.5, 40, 0.004, 0.02) },
  { nome: "36 por cima do ombro do gigante: Davi pequenininho", t: w("G2", "pra"), cinf: 4, foco: R_DAVI, s: push([GOLIAS_P.x + 1.5, 3.1, 1.3], [DAVI_P.x, 0.9, 0], 36, 0.003) },
  { nome: "37 VEM!", t: w("G2", "Vem!") - 0.05, cinf: 12, foco: R_GOL, s: frente([GOLIAS_P.x, 2.3, 0], 180, 2.6, -0.8, 46, 0.004, 0.06) },
  { nome: "38 carne às aves (close)", t: w("G2", "carne"), cinf: 14, foco: R_GOL, s: frente(R_GOL, 175, 1.7, -0.4, 40, 0.005) },
  // ===== D3 a declaração (DROP) =====
  { nome: "39 Davi calmo (close)", t: T.D3, cinf: 16, foco: R_DAVI, s: frente(R_DAVI, 0, 1.25, -0.05, 40, 0.003) },
  { nome: "40 Golias ri dele", t: w("D3", "lança.") - 0.1, cinf: 14, foco: R_GOL, s: frente(R_GOL, 180, 2.2, -0.5, 40, 0.004) },
  { nome: "41 Mas EU VOU A TI: Davi, push forte", t: w("D3", "Mas"), cinf: 14, foco: R_DAVI, s: frente(R_DAVI, 5, 2.0, -0.35, 42, 0.004, 0.03) },
  { nome: "42 DROP: Davi na luz (contra-plongée amplo)", t: T_DROP - 0.04, cinf: 6, foco: R_DAVI, s: grua([DAVI_P.x + 3.2, 0.45, 0.8], [DAVI_P.x, 1.7, 0], [DAVI_P.x + 4.2, 0.55, 1.0], [DAVI_P.x, 2.4, 0], 1.6, 56) },
  { nome: "43 Golias perde o riso", t: w("D3", "Exércitos!") + 0.55, cinf: 14, foco: R_GOL, s: frente(R_GOL, 180, 1.9, -0.4, 40, 0.006, 0.03) },
  // ===== D4 hoje mesmo =====
  { nome: "44 Davi aponta (hoje mesmo)", t: T.D4, cinf: 12, foco: R_DAVI, s: frente(R_DAVI, 20, 1.9, -0.3, 42, 0.004) },
  { nome: "45 mão / entrega (dois, Davi à frente)", t: w("D4", "entrega"), cinf: 4, foco: R_GOL, s: push([DAVI_P.x - 2.4, 1.2, 1.4], [GOLIAS_P.x, 2.1, -0.4], 40, 0.003) },
  // ===== N6 a corrida (cortes curtos) =====
  { nome: "46 Golias avança (frente, baixo)", t: T.N6, cinf: 10, foco: R_GOL, s: (f) => ({ pos: [GX(f / F) - 6.5, 0.6, 0.6], look: [GX(f / F), 2.2, 0], fov: 46 }) },
  { nome: "47 os pés do gigante", t: w("N6", "avançou.") + 0.35, cinf: 10, s: (f) => ({ pos: [GX(f / F) - 2.6, 0.35, 1.3], look: [GX(f / F), 0.5, 0], fov: 44 }) },
  { nome: "48 E Davi... (close)", t: w("N6", "E"), cinf: 16, foco: R_DAVI, s: frente(R_DAVI, 0, 1.25, -0.05, 40, 0.006) },
  { nome: "49 CORREU: travelling lateral", t: w("N6", "correu") - 0.12, cinf: 6, s: (f) => ({ pos: [DX(f / F) + 0.6, 1.0, 4.4], look: [DX(f / F) + 0.9, 1.0, 0], fov: 44 }) },
  { nome: "50 Davi corre para a câmera", t: w("N6", "direção") - 0.2, cinf: 8, s: (f) => ({ pos: [DX(f / F) + 3.2, 1.05, 0.25], look: [DX(f / F), 1.4, 0], fov: 46 }) },
  { nome: "51 a funda gira (close)", t: 72.55, cinf: 12, s: (f) => ({ pos: [DX(f / F) + 1.9, 1.75, 0.9], look: [DX(f / F), 1.75, 0], fov: 44 }) },
  // ===== N7 uma pedra (câmera lenta) =====
  { nome: "52 a pedra sai (Davi solta, lenta)", t: T_SOLTA - 0.02, cinf: 6, foco: v3(MAO_DAVI(T_SOLTA)), s: push([DX(T_SOLTA) - 2.3, 1.3, 1.9], [DX(T_SOLTA) + 3.0, 1.65, -0.1], 50, 0.0015) },


  { nome: "53 o gigante vê a pedra vindo", t: w("N7", "Direto") - 0.1, cinf: 14, foco: v3(TESTA(T_SOLTA)), s: frente(v3(TESTA(T_SOLTA)), 178, 2.2, -0.3, 40, 0.006) },
  { nome: "54 IMPACTO na testa (perfil)", t: T_IMPACTO - 0.22, cinf: 8, foco: v3(TESTA(T_SOLTA)), s: push([TESTA(T_SOLTA).x - 1.2, 2.4, 3.2], v3(TESTA(T_SOLTA)), 42, 0.004, 0.06) },
  // ===== N8 a queda =====
  { nome: "55 o gigante cambaleia (de lado, amplo)", t: w("N8", "E") - 0.1, cinf: 6, foco: [GX(T_SOLTA), 1.4, 0], s: push([GX(T_SOLTA) - 2.5, 1.2, 9.5], [GX(T_SOLTA) - 1.6, 1.4, 0], 50, 0.002) },
  { nome: "56 CHÃO: rente ao chão", t: T_CHAO - 0.35, cinf: 6, foco: [GX(T_SOLTA) - 2, 0.3, 0], s: push([GX(T_SOLTA) - 6.4, 0.35, 3.2], [GX(T_SOLTA) - 1.6, 0.5, 0], 48, 0.002, 0.02) },
  // ===== P1 payoff =====
  { nome: "57 Israel comemora (crista)", t: T.P1, cinf: 6, foco: [-40, 9, 0], s: push([-22, 4.2, 8], [-40, 8.8, -1], 46, 0.0025) },
  { nome: "58 Davi de pé diante da poeira", t: w("P1", "acreditava"), cinf: 10, foco: [DX(T_SOLTA), 1.2, 0], s: frente([DX(T_SOLTA), 1.15, 0], 205, 3.4, -0.4, 44, 0.003) },
  { nome: "59 Venceu porque sabia: olha o céu", t: w("P1", "Venceu"), cinf: 12, foco: [DX(T_SOLTA), 1.2, 0], s: grua([DX(T_SOLTA) + 2.7, 1.1, 0.8], [DX(T_SOLTA), 1.0, 0], [DX(T_SOLTA) + 3.2, 0.85, 1.0], [DX(T_SOLTA), 1.3, 0], 3.0, 44) },


  // ===== N11 o gigante que ri de você =====
  { nome: "60 o gigante ri (lembrança)", t: T.N11, cinf: 14, foco: R_GOL, s: frente(R_GOL, 180, 1.9, -0.5, 40, 0.004) },
  { nome: "61 também vai cair (de novo, de lado)", t: T_REPLAY - 0.05, cinf: 6, foco: [GX(T_SOLTA) - 1, 1.2, 0], s: push([GX(T_SOLTA) - 2.4, 1.15, 5.6], [GX(T_SOLTA) - 1.6, 1.2, 0], 46, 0.002) },

  { nome: "62 A batalha é do Senhor: Davi na luz, amplo", t: w("N11", "A") - 0.05, cinf: 4, foco: [DX(T_SOLTA), 1.3, 0], s: push([DX(T_SOLTA) + 4.6, 0.8, 1.9], [DX(T_SOLTA) - 1.5, 2.0, -0.3], 50, 0.002) },

  // ===== N12 CTA =====
  { nome: "63 Davi frontal, braços para o céu", t: T.N12, cinf: 12, foco: [DX(T_SOLTA), 1.2, 0], s: push([DX(T_SOLTA) + 2.9, 1.2, 0.35], [DX(T_SOLTA), 1.12, 0], 40, 0.0015) },

];

export const LUZ_T = 0;
export { T_IMPACTO, T_CHAO, T_DROP, T_SOLTA, T_REPLAY_CHAO, T_CORRE };
