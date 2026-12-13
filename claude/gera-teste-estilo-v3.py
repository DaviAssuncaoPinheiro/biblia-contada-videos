"""Teste de estilo v3: tinta + aquarela sobre papel (referência: ilustração editorial / BibleProject).
Uso: python3 gera-teste-estilo-v3.py saida.svg
Regras do estilo:
  - fundo é PAPEL (textura em multiply por cima de tudo), nada de degradê liso
  - cor = aguada chapada com borda irregular e granulação; sombra = hachura à mão, não degradê
  - todo contorno em tinta marrom-escura, linha grossa por fora e fina por dentro, tremida (displacement)
  - texto desenhado à mão (Londrina Solid / Caveat Brush), em faixas e carimbos, sem caixas brancas arredondadas
"""
import math, random, sys, os

FONTES = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "video", "public", "fonts"))
INK = "#2b1d17"
PAPEL = "#eadfc6"
OURO = "#dcaa48"
OURO2 = "#c18a33"
VERM = "#b4452f"
VERM2 = "#8f3427"
AZUL = "#8fadc0"
SALVIA = "#9fae80"
SALVIA2 = "#7f9064"
LA = "#f8f2e6"
PELE = "#e9b58d"
CAB = "#5a3923"

out = []
A = out.append
R = random.Random(7)
_HN = 0


def hach(clip, x0, y0, x1, y1, ang=-35, gap=11, sw=2.0, op=0.75, cor=INK):
    """Hachura à mão: linhas paralelas com leve variação, cortadas pelo clipPath."""
    global _HN
    _HN += 1
    rid = f"hr{_HN}"
    s = [f'<clipPath id="{rid}"><rect x="{min(x0,x1)}" y="{min(y0,y1)}" width="{abs(x1-x0)}" height="{abs(y1-y0)}"/></clipPath>',
         f'<g clip-path="url(#{clip})"><g clip-path="url(#{rid})" stroke="{cor}" stroke-width="{sw}" stroke-linecap="round" opacity="{op}" fill="none">']
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    L = math.hypot(x1 - x0, y1 - y0)
    a = math.radians(ang)
    dx, dy = math.cos(a), math.sin(a)
    nx, ny = -dy, dx
    k = -L / 2
    while k < L / 2:
        ox, oy = cx + nx * k, cy + ny * k
        a0 = -L / 2 + R.uniform(0, 30)
        a1 = L / 2 - R.uniform(0, 30)
        j = R.uniform(-1.5, 1.5)
        s.append(f'<path d="M{ox+dx*a0:.1f} {oy+dy*a0:.1f} L{ox+dx*a1+nx*j:.1f} {oy+dy*a1+ny*j:.1f}"/>')
        k += gap * R.uniform(0.8, 1.2)
    s.append("</g></g>")
    return "".join(s)


def nuvem(id_, x0, x1, yb, alt, seed, fill="#f7f1e3", hachura=True):
    """Cúmulo de gravura: união de lóbulos de raios variados (maiores no meio), base reta,
    arcos internos sugerindo os lóbulos de trás, hachura só na base."""
    r = random.Random(seed)
    n = max(3, int((x1 - x0) / 80))
    cs = []
    for i in range(n):
        t = (i + 0.5) / n
        dome = math.sin(math.pi * t) ** 0.8
        rad = (0.32 + 0.68 * dome) * alt * 0.62 * r.uniform(0.8, 1.2)
        cx = x0 + t * (x1 - x0) + r.uniform(-18, 18)
        cy = yb - rad * 0.45 - dome * alt * 0.38 + r.uniform(-10, 10)
        cs.append((cx, cy, rad))
    # segunda fileira de lóbulos menores na frente, perto da base
    for i in range(n - 1):
        t = (i + 1) / n
        rad = alt * r.uniform(0.18, 0.3)
        cs.append((x0 + t * (x1 - x0) + r.uniform(-25, 25), yb - rad * 0.5, rad))
    circ = "".join(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{q:.0f}"/>' for x, y, q in cs)
    xa = min(x - q for x, y, q in cs) - 10
    xb = max(x + q for x, y, q in cs) + 10
    s = [f'<clipPath id="{id_}r"><rect x="{xa:.0f}" y="-2000" width="{xb-xa:.0f}" height="{2000+yb}"/></clipPath>',
         f'<clipPath id="{id_}" clip-path="url(#{id_}r)">{circ}</clipPath>']
    s.append(f'<g clip-path="url(#{id_}r)">')
    s.append(f'<g fill="{INK}" stroke="{INK}" stroke-width="9">{circ}</g>')
    s.append(f'<g fill="{fill}">{circ}</g>')
    s.append('</g>')
    if hachura:
        s.append(hach(id_, xa, yb - alt * 0.2, xb, yb, ang=-18, gap=9, sw=1.8, op=0.5))
    # arcos internos (lóbulo de trás aparecendo)
    s.append(f'<g clip-path="url(#{id_})" fill="none" stroke="{INK}" stroke-width="3" stroke-linecap="round">')
    for (x, y, q) in cs[1:n - 1]:
        if r.random() < 0.75:
            a0, a1 = math.radians(r.uniform(95, 110)), math.radians(r.uniform(135, 150))
            s.append(f'<path d="M{x+q*math.cos(a0):.0f} {y-q*math.sin(a0):.0f} A{q:.0f} {q:.0f} 0 0 0 {x+q*math.cos(a1):.0f} {y-q*math.sin(a1):.0f}"/>')
    s.append('</g>')
    # base: traço reto e levemente torto entre os extremos que tocam a base
    xs = [x - math.sqrt(max(0, q * q - (yb - y) ** 2)) for x, y, q in cs if y + q > yb]
    xe = [x + math.sqrt(max(0, q * q - (yb - y) ** 2)) for x, y, q in cs if y + q > yb]
    if xs:
        s.append(f'<path d="M{min(xs):.0f} {yb} Q{(min(xs)+max(xe))/2:.0f} {yb+r.uniform(-4,4):.0f} {max(xe):.0f} {yb}" stroke="{INK}" stroke-width="4.5" fill="none" stroke-linecap="round"/>')
    return "".join(s)


# ---------------------------------------------------------------- defs
A('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">')
A(f'''<defs>
<style>
@font-face{{font-family:Lon;src:url('file://{FONTES}/LondrinaSolid-Black.ttf')}}
@font-face{{font-family:Cav;src:url('file://{FONTES}/CaveatBrush-Regular.ttf')}}
</style>
<filter id="tinta" x="-3%" y="-3%" width="106%" height="106%">
  <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="3" result="t"/>
  <feDisplacementMap in="SourceGraphic" in2="t" scale="4.5" xChannelSelector="R" yChannelSelector="G"/>
</filter>
<filter id="aguada" x="-5%" y="-5%" width="110%" height="110%">
  <feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="3" seed="5" result="t1"/>
  <feDisplacementMap in="SourceGraphic" in2="t1" scale="22" xChannelSelector="R" yChannelSelector="G" result="d"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="4" seed="11" result="t2"/>
  <feColorMatrix in="t2" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.5 0 0 0 0.02" result="m"/>
  <feComposite in="d" in2="m" operator="in"/>
</filter>
<filter id="ceu" x="-5%" y="-5%" width="110%" height="110%">
  <feTurbulence type="fractalNoise" baseFrequency="0.008" numOctaves="3" seed="5" result="t1"/>
  <feDisplacementMap in="SourceGraphic" in2="t1" scale="30" xChannelSelector="R" yChannelSelector="G" result="d"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="4" seed="17" result="t2"/>
  <feColorMatrix in="t2" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.9 0 0 0 0.35" result="m"/>
  <feComposite in="d" in2="m" operator="in"/>
</filter>
<filter id="papel" x="0" y="0" width="100%" height="100%">
  <feTurbulence type="fractalNoise" baseFrequency="0.006" numOctaves="5" seed="21" result="a"/>
  <feColorMatrix in="a" type="matrix" values="0.32 0 0 0 0.80  0.32 0 0 0 0.76  0.32 0 0 0 0.70  0 0 0 0 1"/>
</filter>
<filter id="fibra" x="0" y="0" width="100%" height="100%">
  <feTurbulence type="fractalNoise" baseFrequency="0.9 0.35" numOctaves="2" seed="8" result="f"/>
  <feColorMatrix in="f" type="matrix" values="0 0 0 0 0.2  0 0 0 0 0.14  0 0 0 0 0.1  0.75 0 0 0 -0.36"/>
</filter>
<radialGradient id="borda" cx="0.5" cy="0.5" r="0.75">
  <stop offset="0.6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#7a5530" stop-opacity="0.55"/>
</radialGradient>
</defs>''')

# ---------------------------------------------------------------- papel e céu
A(f'<rect width="1920" height="1080" fill="{PAPEL}"/>')
# aguada de céu (azul) com borda de baixo irregular, clareando perto da cidade
A('<g filter="url(#ceu)" style="mix-blend-mode:multiply">')
A(f'<rect x="-40" y="-40" width="2000" height="1160" fill="{AZUL}" opacity="0.35"/>')
A(f'<path d="M-40 -40 L1960 -40 L1960 520 C1700 560 1500 470 1300 520 C1000 600 700 470 420 560 C250 610 80 560 -40 600 Z" fill="{AZUL}" opacity="0.75"/>')
A(f'<path d="M-40 -40 L700 -40 C600 120 360 160 260 330 C180 460 60 420 -40 470 Z" fill="#6f8ea6" opacity="0.45"/>')
A('</g>')
# luz: papel "levantado" + aguada de ouro em volta da cidade
A('<g filter="url(#aguada)">')
A(f'<ellipse cx="1270" cy="400" rx="520" ry="420" fill="{PAPEL}" opacity="0.85"/>')
A('</g>')
A('<g filter="url(#aguada)" style="mix-blend-mode:multiply">')
A(f'<ellipse cx="1270" cy="380" rx="430" ry="360" fill="#f0c86e" opacity="0.55"/>')
A('</g>')

# raios de glória (gravura): traços finos, longos e curtos alternados
A(f'<g filter="url(#tinta)" stroke="{INK}" stroke-linecap="round" fill="none" opacity="0.55">')
for i in range(70):
    ang = math.radians(185 + i * (170 / 69) + R.uniform(-0.6, 0.6))
    r0 = 470 + R.uniform(0, 40)
    r1 = (900 if i % 2 == 0 else 700) + R.uniform(-60, 60)
    x0, y0 = 1270 + math.cos(ang) * r0, 420 + math.sin(ang) * r0 * 0.85
    x1, y1 = 1270 + math.cos(ang) * r1, 420 + math.sin(ang) * r1 * 0.85
    A(f'<path d="M{x0:.0f} {y0:.0f} L{x1:.0f} {y1:.0f}" stroke-width="{1.4 if i%2 else 2.2}"/>')
A('</g>')

# estrelinhas à mão (cruz simples)
A(f'<g filter="url(#tinta)" stroke="{INK}" stroke-width="2.4" stroke-linecap="round">')
for (x, y, s) in [(420, 120, 10), (300, 300, 7), (640, 70, 8), (1760, 130, 10), (880, 230, 6), (1650, 60, 6)]:
    A(f'<path d="M{x-s} {y} L{x+s} {y} M{x} {y-s} L{x} {y+s}"/>')
A('</g>')

# nuvens do horizonte (atrás de tudo)
A('<g filter="url(#tinta)">')
A(nuvem("n0", 1480, 1960, 610, 120, 3))
A(nuvem("n1", -40, 520, 640, 100, 5))
A('</g>')

# ---------------------------------------------------------------- NOVA JERUSALÉM (cubo)
L_ = (1055, 236); T_ = (1270, 156); R_ = (1485, 236); F_ = (1270, 318)
H = 380


def fp(face, u, v):
    """ponto na face esquerda ('e') ou direita ('d'); u 0..1 ao longo, v em px para baixo"""
    if face == "e":
        return (L_[0] + u * (F_[0] - L_[0]), L_[1] + u * (F_[1] - L_[1]) + v)
    return (F_[0] + u * (R_[0] - F_[0]), F_[1] + u * (R_[1] - F_[1]) + v)


def poly(pts):
    return "M" + " L".join(f"{x:.1f} {y:.1f}" for x, y in pts) + " Z"


def arco(face, u0, u1, vtop, vbase, n=10):
    pts = [fp(face, u0, vbase)]
    um = (u0 + u1) / 2
    rw = (u1 - u0) / 2
    alt = vbase - vtop
    for k in range(n + 1):
        t = math.pi - math.pi * k / n
        u = um + rw * math.cos(t)
        v = vtop + alt * 0.35 - math.sin(t) * alt * 0.35
        pts.append(fp(face, u, v))
    pts.append(fp(face, u1, vbase))
    return poly(pts)


faceE = poly([L_, F_, (F_[0], F_[1] + H), (L_[0], L_[1] + H)])
faceD = poly([F_, R_, (R_[0], R_[1] + H), (F_[0], F_[1] + H)])
topo = poly([L_, T_, R_, F_])
A(f'<defs><clipPath id="cfd"><path d="{faceD}"/></clipPath><clipPath id="cfe"><path d="{faceE}"/></clipPath></defs>')
A('<g filter="url(#tinta)">')
A(f'<path d="{faceE}" fill="#e9bf5e"/><path d="{faceD}" fill="#d29f45"/><path d="{topo}" fill="#f6dc8e"/>')
# pedras preciosas dos alicerces (2 fileiras de blocos de cores diferentes)
gemas = ["#b4452f", "#4f7397", "#5f8a62", "#8a5b8c", "#d6a13e", "#3f7f86", "#c46a3a", "#6d6aa0"]
for face in "ed":
    for fila, (va, vb) in enumerate([(H - 84, H - 42), (H - 42, H)]):
        u = 0.0
        while u < 0.999:
            w = min(R.uniform(0.07, 0.13), 1 - u)
            A(f'<path d="{poly([fp(face,u,va),fp(face,u+w,va),fp(face,u+w,vb),fp(face,u,vb)])}" fill="{R.choice(gemas)}" opacity="0.9"/>')
            u += w
# tijolos (linhas finas na perspectiva)
A(f'<g stroke="{INK}" stroke-width="1.8" fill="none" opacity="0.8">')
for face in "ed":
    v = 34
    while v < H - 84:
        a, b = fp(face, 0, v), fp(face, 1, v)
        A(f'<path d="M{a[0]:.1f} {a[1]:.1f} L{b[0]:.1f} {b[1]:.1f}"/>')
        v += 34
    for fila in range(int((H - 84) / 34) + 1):
        off = 0.05 if fila % 2 else 0.0
        u = off + 0.1
        while u < 1:
            a, b = fp(face, u, fila * 34), fp(face, u, min(fila * 34 + 34, H - 84))
            A(f'<path d="M{a[0]:.1f} {a[1]:.1f} L{b[0]:.1f} {b[1]:.1f}"/>')
            u += 0.1
A('</g>')
# sombra hachurada na face direita
A(hach("cfd", F_[0], T_[1], R_[0], R_[1] + H, ang=60, gap=9, sw=1.8, op=0.55))
# portas de pérola (3 por face)
for face in "ed":
    for u0 in (0.12, 0.42, 0.72):
        d = arco(face, u0, u0 + 0.16, H - 210, H - 84)
        A(f'<path d="{d}" fill="#fbf6ea" stroke="{INK}" stroke-width="3.2" stroke-linejoin="round"/>')
        cx, cy = fp(face, u0 + 0.08, H - 168)
        A(f'<circle cx="{cx:.0f}" cy="{cy:.0f}" r="7" fill="#fff" stroke="{INK}" stroke-width="2.2"/>')
# janelinhas no alto
A(f'<g fill="#fff3c8" stroke="{INK}" stroke-width="2">')
for face in "ed":
    for u0 in [0.08 + i * 0.12 for i in range(8)]:
        A(f'<path d="{arco(face, u0, u0 + 0.05, 40, 78, 6)}"/>')
A('</g>')
# contorno forte
A(f'<g fill="none" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round">')
A(f'<path d="{topo}"/><path d="{faceE}"/><path d="{faceD}"/>')
A('</g>')
# brilho do topo: traços curtos de luz em tinta
A(f'<g stroke="{INK}" stroke-width="2" stroke-linecap="round" opacity="0.6">')
A('<path d="M1270 120 L1270 96 M1225 126 L1214 104 M1315 126 L1326 104 M1185 140 L1166 122 M1355 140 L1374 122"/>')
A('</g>')
A('</g>')

# nuvens na base da cidade
A('<g filter="url(#tinta)">')
A(nuvem("n2", 960, 1640, 830, 150, 9))
A(nuvem("n3", 1380, 1960, 840, 150, 12))
A(nuvem("n4", 880, 1500, 960, 160, 4))
A(nuvem("n5", 1250, 1980, 1110, 190, 15))
A('</g>')

# ---------------------------------------------------------------- MORRO
morro = "M-40 832 C140 792 340 784 540 806 C720 826 880 884 990 1010 L1010 1120 L-40 1120 Z"
A(f'<defs><clipPath id="cm"><path d="{morro}"/></clipPath></defs>')
A('<g filter="url(#aguada)" style="mix-blend-mode:multiply">')
A(f'<path d="{morro}" fill="{SALVIA}"/>')
A(f'<path d="M520 860 C700 880 860 940 960 1060 L1000 1120 L380 1120 C500 1040 560 960 520 860 Z" fill="{SALVIA2}" opacity="0.6"/>')
A('</g>')
A('<g filter="url(#tinta)">')
A(hach("cm", 560, 880, 1010, 1100, ang=-55, gap=12, sw=2, op=0.55))
A(f'<path d="{morro}" fill="none" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>')
# tufos de grama (3 traços) e florzinhas
A(f'<g stroke="{INK}" stroke-width="2.6" stroke-linecap="round" fill="none">')
for (x, y) in [(70, 836), (230, 808), (380, 798), (660, 826), (880, 880), (150, 930), (320, 990), (700, 960), (90, 1040), (520, 1050), (820, 1050)]:
    A(f'<path d="M{x-10} {y} q4 -14 2 -22 M{x} {y} q0 -16 2 -28 M{x+10} {y} q-2 -14 6 -22"/>')
A('</g>')
for (x, y) in [(200, 960), (420, 920), (600, 1010), (90, 900), (760, 1000)]:
    A(f'<circle cx="{x}" cy="{y}" r="7" fill="{OURO}" stroke="{INK}" stroke-width="2.2"/>')
A('</g>')

# ---------------------------------------------------------------- JESUS
OL = INK
SW = 4.2
A('<g transform="translate(560 872)" filter="url(#tinta)">')
A(f'<ellipse cx="10" cy="4" rx="96" ry="13" fill="{SALVIA2}" opacity="0.8"/>')
A(f'<circle cx="0" cy="-330" r="64" fill="#f3d58a" opacity="0.9"/>')
A(f'<circle cx="0" cy="-330" r="64" fill="none" stroke="{OL}" stroke-width="2.6"/>')
A(f'<circle cx="0" cy="-330" r="56" fill="none" stroke="{OL}" stroke-width="1.6" stroke-dasharray="4 7"/>')
A(f'<g stroke="{OL}" stroke-width="{SW}" stroke-linejoin="round" stroke-linecap="round">')
A(f'<path d="M-44 -340 C-58 -300 -60 -262 -48 -232 C-38 -222 -20 -226 -14 -236 L14 -236 C20 -226 38 -222 48 -232 C60 -262 58 -300 44 -340 Z" fill="{CAB}"/>')
A(f'<path d="M-46 0 q0 -14 18 -14 l16 0 q4 14 -2 14 z" fill="{PELE}"/><path d="M12 0 q-6 0 -2 -14 l16 0 q18 0 18 14 z" fill="{PELE}"/>')
tunica = "M-50 -246 C-70 -200 -82 -120 -88 -40 C-90 -18 -82 -6 -70 -4 C-40 2 40 2 70 -4 C82 -6 90 -18 88 -40 C82 -120 70 -200 50 -246 C30 -258 -30 -258 -50 -246 Z"
A(f'<path d="{tunica}" fill="{LA}"/>')
A('</g>')
A(f'<defs><clipPath id="ctun"><path d="{tunica}"/></clipPath></defs>')
A(hach("ctun", -92, -250, -36, 4, ang=-70, gap=8, sw=1.6, op=0.55))
A(f'<path d="M8 -150 C12 -100 14 -50 10 -6 M36 -170 C42 -110 46 -60 44 -6 M-30 -120 C-34 -80 -36 -40 -36 -4" stroke="{OL}" stroke-width="2" fill="none" stroke-linecap="round"/>')
A(f'<g stroke="{OL}" stroke-width="{SW}" stroke-linejoin="round" stroke-linecap="round">')
A(f'<path d="M-52 -248 C-74 -196 -84 -130 -88 -60 C-86 -44 -72 -40 -62 -48 C-60 -120 -50 -190 -30 -240 Z" fill="{VERM2}"/>')
A(f'<path d="M-50 -252 C-24 -238 30 -186 80 -126 L86 -96 C66 -98 40 -116 20 -136 C-6 -162 -38 -196 -64 -222 Z" fill="{VERM}"/>')
A('</g>')
A(f'<path d="M-36 -226 C-8 -204 30 -168 66 -126" stroke="{OL}" stroke-width="1.8" fill="none" opacity="0.7"/>')
A(f'<g stroke="{OL}" stroke-width="{SW}" stroke-linejoin="round" stroke-linecap="round">')
A(f'<path d="M-44 -236 C-66 -206 -76 -168 -78 -128 C-70 -118 -56 -118 -50 -126 C-50 -160 -44 -196 -30 -222 Z" fill="#ece3d2"/>')
A(f'<path d="M-76 -128 C-80 -112 -74 -98 -62 -98 C-50 -98 -46 -112 -50 -124 Z" fill="{PELE}"/>')
A(f'<path d="M38 -240 C80 -252 126 -284 160 -318 C172 -320 184 -306 180 -296 C150 -260 104 -222 54 -206 Z" fill="{LA}"/>')
A(f'<path d="M160 -318 C170 -332 188 -336 196 -326 L224 -346 C230 -350 236 -342 230 -336 L204 -314 C204 -300 192 -292 180 -296 Z" fill="{PELE}"/>')
A(f'<ellipse cx="0" cy="-318" rx="36" ry="41" fill="{PELE}"/>')
A(f'<path d="M-34 -314 C-34 -274 -16 -258 0 -258 C16 -258 34 -274 34 -314 C26 -298 18 -292 8 -294 C4 -297 -4 -297 -8 -294 C-18 -292 -26 -298 -34 -314 Z" fill="{CAB}"/>')
A(f'<path d="M-38 -316 C-44 -356 -18 -374 0 -368 C18 -374 44 -356 38 -316 C34 -336 20 -350 3 -352 L0 -342 L-3 -352 C-20 -350 -34 -336 -38 -316 Z" fill="{CAB}"/>')
A(f'<path d="M-37 -322 C-46 -292 -48 -262 -42 -240 L-30 -242 C-34 -266 -32 -292 -27 -314 Z" fill="{CAB}"/>')
A(f'<path d="M37 -322 C46 -292 48 -262 42 -240 L30 -242 C34 -266 32 -292 27 -314 Z" fill="{CAB}"/>')
A('</g>')
# fios de cabelo e barba (linha fina)
A(f'<g stroke="#e9c9a0" stroke-width="1.6" fill="none" stroke-linecap="round" opacity="0.8">')
A('<path d="M-22 -356 C-28 -340 -34 -330 -36 -318 M14 -360 C26 -350 32 -338 34 -326 M-40 -300 C-42 -280 -40 -262 -38 -248 M40 -300 C42 -280 40 -262 38 -248 M-20 -280 C-14 -270 -8 -266 -4 -264 M20 -280 C14 -270 8 -266 4 -264"/>')
A('</g>')
A(f'<path d="M-12 -296 q12 -7 24 0 q-12 5 -24 0 z" fill="{OL}"/>')
A(f'<ellipse cx="-12" cy="-320" rx="4.4" ry="5.8" fill="{OL}"/><ellipse cx="13" cy="-320" rx="4.4" ry="5.8" fill="{OL}"/>')
A('<circle cx="-10.6" cy="-322" r="1.5" fill="#fff"/><circle cx="14.4" cy="-322" r="1.5" fill="#fff"/>')
A(f'<path d="M-20 -333 q8 -4 15 -1 M6 -334 q8 -3 15 1" stroke="{OL}" stroke-width="3" fill="none" stroke-linecap="round"/>')
A(f'<path d="M1 -316 q4 7 -1 9" stroke="{OL}" stroke-width="2.2" fill="none" stroke-linecap="round"/>')
A(f'<ellipse cx="-21" cy="-304" rx="6" ry="3.5" fill="#d9776a" opacity="0.45"/><ellipse cx="22" cy="-304" rx="6" ry="3.5" fill="#d9776a" opacity="0.45"/>')
A('</g>')

# ---------------------------------------------------------------- OVELHA
O = INK
SO = 4.6
A('<g transform="translate(800 888)" filter="url(#tinta)">')
A(f'<ellipse cx="6" cy="6" rx="84" ry="12" fill="{SALVIA2}" opacity="0.8"/>')
A(f'<g stroke="{O}" stroke-width="{SO}" stroke-linejoin="round" stroke-linecap="round">')
caj = "M80 2 L98 -250 C100 -300 152 -302 152 -262 C152 -240 134 -236 128 -248"
A(f'<path d="{caj}" fill="none" stroke-width="15"/>')
A(f'<path d="{caj}" fill="none" stroke="#a8743f" stroke-width="7"/>')
corpo = ("M-70 -42 a26 26 0 0 1 4 -46 a28 28 0 0 1 30 -40 a30 30 0 0 1 72 0 a28 28 0 0 1 30 40 "
         "a26 26 0 0 1 4 46 a26 26 0 0 1 -34 22 a40 16 0 0 1 -72 0 a26 26 0 0 1 -34 -22 z")
A(f'<path d="{corpo}" fill="{LA}"/>')
A('</g>')
A(f'<defs><clipPath id="cov"><path d="{corpo}"/></clipPath></defs>')
A(hach("cov", -100, -40, 100, 10, ang=-30, gap=8, sw=1.5, op=0.5))
# cachinhos de lã
A(f'<g stroke="{O}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity="0.85">')
for (x, y) in [(-52, -84), (-20, -104), (18, -96), (48, -76), (-40, -50), (0, -60), (34, -44)]:
    A(f'<path d="M{x-8} {y+2} a8 7 0 1 1 10 6"/>')
A('</g>')
A(f'<g stroke="{O}" stroke-width="{SO}" stroke-linejoin="round" stroke-linecap="round">')
A('<path d="M-50 -10 q0 -16 20 -16 q20 0 20 16 q0 8 -20 8 q-20 0 -20 -8 z" fill="#6b4630"/>')
A('<path d="M10 -10 q0 -16 20 -16 q20 0 20 16 q0 8 -20 8 q-20 0 -20 -8 z" fill="#6b4630"/>')
A('<path d="M-64 -80 q64 26 128 0 l3 18 q-67 28 -134 0 z" fill="#8b5a35"/>')
A('<path d="M38 -68 l8 40 l14 -4 l-6 -38 z" fill="#7a4c2c"/>')
A('<path d="M-56 -128 q-40 -10 -56 -46" fill="none" stroke-width="30"/>')
A(f'<path d="M-56 -128 q-40 -10 -56 -46" fill="none" stroke="{LA}" stroke-width="21"/>')
A('<path d="M-126 -186 q0 -12 12 -12 q12 0 12 12 q0 12 -12 12 q-12 0 -12 -12 z" fill="#6b4630"/>')
A('<path d="M56 -128 q26 -6 40 -40" fill="none" stroke-width="30"/>')
A(f'<path d="M56 -128 q26 -6 40 -40" fill="none" stroke="{LA}" stroke-width="21"/>')
A('<path d="M84 -180 q0 -12 12 -12 q12 0 12 12 q0 12 -12 12 q-12 0 -12 -12 z" fill="#6b4630"/>')
A('<path d="M-74 -206 C-88 -170 -82 -132 -62 -114 L62 -114 C82 -132 88 -170 74 -206 Z" fill="#e6d2ac"/>')
A(f'<path d="M-60 -214 C-106 -214 -114 -182 -98 -168 C-86 -160 -66 -174 -54 -192 Z" fill="{LA}"/>')
A(f'<path d="M60 -214 C106 -214 114 -182 98 -168 C86 -160 66 -174 54 -192 Z" fill="{LA}"/>')
A('</g>')
A('<path d="M-64 -204 C-92 -204 -100 -188 -92 -180 C-84 -176 -72 -186 -64 -196 Z" fill="#eba39a"/>')
A('<path d="M64 -204 C92 -204 100 -188 92 -180 C84 -176 72 -186 64 -196 Z" fill="#eba39a"/>')
A(f'<g stroke="{O}" stroke-width="{SO}" stroke-linejoin="round" stroke-linecap="round">')
A('<ellipse cx="0" cy="-196" rx="60" ry="54" fill="#fbf6ec"/>')
A(f'<path d="M-46 -226 a14 14 0 0 1 22 -12 a15 15 0 0 1 26 -2 a15 15 0 0 1 26 2 a14 14 0 0 1 22 12 q-48 14 -96 0 z" fill="{LA}"/>')
A('<path d="M-66 -232 C-62 -292 62 -292 66 -232 C40 -246 -40 -246 -66 -232 Z" fill="#eedcb6"/>')
A('<path d="M-68 -236 C-40 -252 40 -252 68 -236 L66 -220 C40 -234 -40 -234 -66 -220 Z" fill="#8b5a35"/>')
A('<path d="M-66 -226 C-80 -200 -82 -160 -72 -128 L-58 -132 C-64 -164 -62 -196 -54 -220 Z" fill="#eedcb6"/>')
A('<path d="M66 -226 C80 -200 82 -160 72 -128 L58 -132 C64 -164 62 -196 54 -220 Z" fill="#eedcb6"/>')
A('</g>')
A(f'<path d="M-50 -258 C-20 -270 20 -270 50 -258 M-40 -270 C-14 -280 14 -280 40 -270" stroke="{O}" stroke-width="1.6" fill="none" opacity="0.7"/>')
A(f'<ellipse cx="-22" cy="-196" rx="9" ry="11" fill="{O}"/><ellipse cx="22" cy="-196" rx="9" ry="11" fill="{O}"/>')
A('<circle cx="-18.5" cy="-200.5" r="3.4" fill="#fff"/><circle cx="25.5" cy="-200.5" r="3.4" fill="#fff"/>')
A(f'<path d="M-31 -213 q8 -5 16 -1 M15 -214 q8 -4 16 1" stroke="{O}" stroke-width="3" fill="none" stroke-linecap="round"/>')
A('<path d="M-7 -179 q7 -4 14 0 q-2 6 -7 7 q-5 -1 -7 -7 z" fill="#5a3a28"/>')
A(f'<path d="M-9 -166 q0 -8 9 -8 q9 0 9 8 q0 12 -9 12 q-9 0 -9 -12 z" fill="#8f3a33" stroke="{O}" stroke-width="3"/>')
A('<path d="M-5 -160 q5 -4 10 0 q0 5 -5 6 q-5 -1 -5 -6 z" fill="#d9716b"/>')
A('<ellipse cx="-40" cy="-176" rx="10" ry="6" fill="#e58f86" opacity="0.55"/><ellipse cx="40" cy="-176" rx="10" ry="6" fill="#e58f86" opacity="0.55"/>')
# traços de surpresa
A(f'<path d="M96 -258 l16 -14 M80 -278 l6 -20 M108 -232 l20 -4" stroke="{O}" stroke-width="3.2" stroke-linecap="round"/>')
A('</g>')

# ---------------------------------------------------------------- TEXTOS (desenhados à mão)
A('<g filter="url(#tinta)">')
# selo do número + faixa (estilo letreiro)
A('<g transform="rotate(-2 300 100)">')
A(f'<path d="M58 44 L156 40 L160 140 L54 144 Z" fill="{INK}"/>')
A(f'<text x="107" y="126" font-family="Lon" font-size="96" fill="{PAPEL}" text-anchor="middle">2</text>')
A(f'<path d="M166 56 L930 50 L900 92 L934 132 L166 136 Z" fill="#f6edd8" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>')
A(f'<text x="190" y="116" font-family="Lon" font-size="58" fill="{INK}" letter-spacing="1">UMA CIDADE QUE DESCE DO CÉU</text>')
A('</g>')
# rastreador: 5 coisas
A(f'<text x="64" y="206" font-family="Cav" font-size="40" fill="{INK}">5 coisas sobre o céu</text>')
for i in range(5):
    x = 360 + i * 44
    A(f'<circle cx="{x}" cy="193" r="14" fill="{VERM if i < 2 else "none"}" stroke="{INK}" stroke-width="3.5"/>')
# régua de medida à mão
A(f'<g stroke="{INK}" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round">')
A('<path d="M1545 160 C1547 300 1543 450 1546 690"/>')
A('<path d="M1530 182 L1545 158 L1560 182 M1530 668 L1546 692 L1561 668"/>')
A('<path d="M1528 158 L1564 158 M1528 692 L1564 692"/>')
A('</g>')
A('<g transform="rotate(-5 1680 420)">')
A(f'<text x="1580" y="330" font-family="Cav" font-size="84" fill="{VERM}">2.200 km</text>')
A(f'<text x="1600" y="382" font-family="Cav" font-size="46" fill="{INK}">de altura!</text>')
A('</g>')
# carimbo da referência
A('<g transform="rotate(-4 1740 990)">')
A(f'<path d="M1628 950 L1856 946 L1860 1030 L1624 1034 Z" fill="none" stroke="{VERM}" stroke-width="5"/>')
A(f'<path d="M1638 959 L1846 956 L1850 1021 L1634 1024 Z" fill="none" stroke="{VERM}" stroke-width="2"/>')
A(f'<text x="1742" y="1010" font-family="Lon" font-size="58" fill="{VERM}" text-anchor="middle" letter-spacing="2">AP 21:16</text>')
A('</g>')
A('</g>')

# ---------------------------------------------------------------- papel por cima de tudo
A('<rect width="1920" height="1080" filter="url(#papel)" style="mix-blend-mode:multiply"/>')
A('<rect width="1920" height="1080" filter="url(#fibra)"/>')
A('<rect width="1920" height="1080" fill="url(#borda)" style="mix-blend-mode:multiply"/>')
A('</svg>')

open(sys.argv[1] if len(sys.argv) > 1 else "teste-v3.svg", "w").write("\n".join(out))
