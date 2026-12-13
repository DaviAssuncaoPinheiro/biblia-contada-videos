import random, math
random.seed(7)
W, H = 1920, 1080
out = []
A = out.append

def nuvem(cx, cy, larg, alt, sombra, luz, brilho=None, n=9, seed=0):
    """Banco de nuvem em duas cores: base sombreada + topo iluminado."""
    r = random.Random(seed)
    lumps = []
    for i in range(n):
        t = i / (n - 1)
        x = cx - larg / 2 + t * larg + r.uniform(-larg * 0.03, larg * 0.03)
        k = math.sin(math.pi * t) ** 0.7
        rr = alt * (0.45 + 0.55 * k) * r.uniform(0.8, 1.1)
        y = cy - rr * 0.35 * k
        lumps.append((x, y, rr))
    g = []
    # base
    g.append(f'<rect x="{cx-larg/2:.0f}" y="{cy:.0f}" width="{larg:.0f}" height="{alt*0.55:.0f}" rx="{alt*0.27:.0f}" fill="{sombra}"/>')
    for x, y, rr in lumps:
        g.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{rr:.1f}" fill="{sombra}"/>')
    for x, y, rr in lumps:
        g.append(f'<circle cx="{x-rr*0.12:.1f}" cy="{y-rr*0.16:.1f}" r="{rr*0.86:.1f}" fill="{luz}"/>')
    if brilho:
        for x, y, rr in lumps:
            g.append(f'<circle cx="{x-rr*0.22:.1f}" cy="{y-rr*0.34:.1f}" r="{rr*0.55:.1f}" fill="{brilho}"/>')
    return '<g>' + ''.join(g) + '</g>'

def estrela4(x, y, s, cor="#fff6d0", op=1):
    return (f'<path d="M{x} {y-s} Q{x+s*0.18} {y-s*0.18} {x+s} {y} Q{x+s*0.18} {y+s*0.18} {x} {y+s} '
            f'Q{x-s*0.18} {y+s*0.18} {x-s} {y} Q{x-s*0.18} {y-s*0.18} {x} {y-s} Z" fill="{cor}" opacity="{op}"/>')

A(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" font-family="Inter, sans-serif">')
A('''<defs>
<linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1">
 <stop offset="0" stop-color="#151c4a"/><stop offset="0.3" stop-color="#2f3a86"/>
 <stop offset="0.55" stop-color="#7c5fae"/><stop offset="0.75" stop-color="#e59aa6"/><stop offset="0.9" stop-color="#ffd2a1"/>
</linearGradient>
<radialGradient id="aura" cx="1270" cy="470" r="820" gradientUnits="userSpaceOnUse">
 <stop offset="0" stop-color="#fff8dc" stop-opacity="1"/><stop offset="0.14" stop-color="#ffe7a3" stop-opacity="0.75"/>
 <stop offset="0.4" stop-color="#ffc27e" stop-opacity="0.25"/><stop offset="1" stop-color="#ffb070" stop-opacity="0"/>
</radialGradient>
<linearGradient id="raio" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff2c4" stop-opacity="0.45"/><stop offset="1" stop-color="#fff2c4" stop-opacity="0"/></linearGradient>
<linearGradient id="faceE" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1bd"/><stop offset="1" stop-color="#f6c45c"/></linearGradient>
<linearGradient id="faceD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6cf78"/><stop offset="1" stop-color="#d99838"/></linearGradient>
<linearGradient id="topo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffbe9"/><stop offset="1" stop-color="#ffe9a6"/></linearGradient>
<linearGradient id="morro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f7a78"/><stop offset="0.5" stop-color="#2c5763"/><stop offset="1" stop-color="#1d3550"/></linearGradient>
<linearGradient id="morro2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4d6f8f"/><stop offset="1" stop-color="#36507a"/></linearGradient>
<radialGradient id="luzchao" cx="800" cy="880" r="520" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffe3a0" stop-opacity="0.55"/><stop offset="1" stop-color="#ffe3a0" stop-opacity="0"/></radialGradient>
<linearGradient id="halo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b8"/><stop offset="1" stop-color="#f7c95a"/></linearGradient>
<filter id="b3"><feGaussianBlur stdDeviation="3"/></filter>
<filter id="b8"><feGaussianBlur stdDeviation="8"/></filter>
<filter id="b24"><feGaussianBlur stdDeviation="24"/></filter>
<filter id="b50"><feGaussianBlur stdDeviation="50"/></filter>
<filter id="sombra" x="-20%" y="-30%" width="140%" height="180%"><feDropShadow dx="0" dy="6" stdDeviation="9" flood-color="#0b0e2a" flood-opacity="0.35"/></filter>
<radialGradient id="vin" cx="0.5" cy="0.5" r="0.78"><stop offset="0.62" stop-color="#090b22" stop-opacity="0"/><stop offset="1" stop-color="#090b22" stop-opacity="0.55"/></radialGradient>
<filter id="grao"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="3"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="table" tableValues="0 0.055"/></feComponentTransfer><feComposite in2="SourceGraphic" operator="in"/></filter>
</defs>''')

# céu
A(f'<rect width="{W}" height="{H}" fill="url(#ceu)"/>')
for i in range(70):
    x, y = random.uniform(0, W), random.uniform(0, 420)
    if abs(x - 1270) < 380 and y > 150: continue
    A(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{random.uniform(0.8,2.2):.1f}" fill="#fff" opacity="{random.uniform(0.3,0.9):.2f}"/>')
for x, y, s in [(240, 120, 9), (640, 70, 7), (1720, 110, 10), (1580, 260, 6), (420, 300, 6)]:
    A(estrela4(x, y, s, "#ffffff", 0.9))
A(f'<rect width="{W}" height="{H}" fill="url(#aura)"/>')
# raios
A('<g filter="url(#b8)">')
for ang, w in [(-62, 70), (-38, 50), (-18, 80), (4, 46), (22, 70), (44, 54), (66, 80)]:
    a = math.radians(ang - 90)
    L = 1400
    x1, y1 = 1270 + L * math.cos(a - math.radians(w / 30)), 470 + L * math.sin(a - math.radians(w / 30))
    x2, y2 = 1270 + L * math.cos(a + math.radians(w / 30)), 470 + L * math.sin(a + math.radians(w / 30))
    A(f'<polygon points="1270,470 {x1:.0f},{y1:.0f} {x2:.0f},{y2:.0f}" fill="url(#raio)"/>')
A('</g>')

# banco de nuvens distante (horizonte)
A(nuvem(330, 700, 820, 120, "#b88bbf", "#e0a9c8", "#f3c3d6", n=11, seed=1))
A(nuvem(1750, 690, 700, 110, "#b88bbf", "#e9b1c9", "#f8cfdc", n=9, seed=2))
A('<rect x="0" y="735" width="1920" height="345" fill="#e9a6b4"/>')
A('<rect x="0" y="735" width="1920" height="345" fill="url(#luzchao)"/>')

# NOVA JERUSALÉM
cx, top = 1270, 150
A('<g>')
A(f'<ellipse cx="{cx}" cy="470" rx="360" ry="330" fill="#fff1b4" opacity="0.6" filter="url(#b50)"/>')
A(f'<polygon points="{cx},{top} {cx+215},{top+82} {cx},{top+164} {cx-215},{top+82}" fill="url(#topo)"/>')
A(f'<polygon points="{cx-215},{top+82} {cx},{top+164} {cx},{top+560} {cx-215},{top+478}" fill="url(#faceE)"/>')
A(f'<polygon points="{cx},{top+164} {cx+215},{top+82} {cx+215},{top+478} {cx},{top+560}" fill="url(#faceD)"/>')
# janelas de luz (grade)
A('<g stroke="#fffbe6" stroke-width="2" opacity="0.5">')
for k in range(1, 6):
    dy = k * 66
    A(f'<path d="M{cx-215} {top+82+dy} L{cx} {top+164+dy}"/><path d="M{cx} {top+164+dy} L{cx+215} {top+82+dy}"/>')
for f in (0.25, 0.5, 0.75):
    A(f'<path d="M{cx-215*f:.0f} {top+164-82*f:.0f} L{cx-215*f:.0f} {top+560-82*f:.0f}"/>')
    A(f'<path d="M{cx+215*f:.0f} {top+164-82*f:.0f} L{cx+215*f:.0f} {top+560-82*f:.0f}"/>')
A('</g>')
# 12 alicerces coloridos (faixas de pedras preciosas)
gemas = ["#6fb7a8", "#4f78c8", "#9ad1e6", "#3fa36b", "#d96a6a", "#e58c3b", "#f2d16b", "#8fd18b", "#c8d86a", "#59c2c9", "#c7476b", "#8b62c9"]
for i, c in enumerate(gemas[:6]):
    y0 = top + 478 + i * 0 + 0
for i in range(6):
    yb = top + 478 - 13 * i
    A(f'<polygon points="{cx-215},{yb} {cx},{yb+82} {cx},{yb+69} {cx-215},{yb-13}" fill="{gemas[i]}" opacity="0.95"/>')
    A(f'<polygon points="{cx},{yb+82} {cx+215},{yb} {cx+215},{yb-13} {cx},{yb+69}" fill="{gemas[i+6]}" opacity="0.85"/>')
# portas de pérola
for i, f in enumerate((0.2, 0.5, 0.8)):
    x = cx - 215 + 215 * f
    yb = top + 478 - 78 + 82 * f
    A(f'<g transform="translate({x:.0f} {yb:.0f}) skewY(20.9)"><path d="M-18 0 L-18 -40 A18 18 0 0 1 18 -40 L18 0 Z" fill="#fffdf6"/><path d="M-10 0 L-10 -38 A10 10 0 0 1 10 -38 L10 0 Z" fill="#fff4c9"/></g>')
    x2 = cx + 215 * f
    yb2 = top + 560 - 78 - 82 * f
    A(f'<g transform="translate({x2:.0f} {yb2:.0f}) skewY(-20.9)"><path d="M-18 0 L-18 -40 A18 18 0 0 1 18 -40 L18 0 Z" fill="#fff8e6"/><path d="M-10 0 L-10 -38 A10 10 0 0 1 10 -38 L10 0 Z" fill="#f9e7b0"/></g>')
A(f'<path d="M{cx} {top+164} L{cx} {top+560}" stroke="#fffdf0" stroke-width="5"/>')
A(f'<path d="M{cx-215} {top+82} L{cx} {top} L{cx+215} {top+82}" stroke="#fff" stroke-width="4" fill="none"/>')
A(f'<path d="M{cx-215} {top+82} L{cx} {top+164} L{cx+215} {top+82}" stroke="#fffbe0" stroke-width="3" fill="none" opacity="0.9"/>')
A('</g>')
for x, y, s in [(1050, 210, 14), (1490, 300, 11), (1420, 140, 8), (1120, 520, 9), (1500, 560, 12), (1010, 400, 7)]:
    A(estrela4(x, y, s, "#fffbe8", 0.95))

# nuvens em volta da base da cidade
A(nuvem(1270, 830, 820, 120, "#d7a0c4", "#f6cbdc", "#fff0f0", n=12, seed=5))
A(nuvem(1680, 880, 560, 110, "#cf98bd", "#f1c0d4", "#fde2ea", n=9, seed=6))
A(nuvem(1100, 920, 620, 100, "#d9a5c6", "#f7cfdf", "#fff2f3", n=9, seed=8))
# ilhas de nuvem pequenas
A(nuvem(250, 520, 220, 46, "#a985bd", "#d6a9cc", "#ebc4da", n=6, seed=9))
A(nuvem(1800, 600, 180, 40, "#b08ac0", "#dcb0d0", "#efcade", n=5, seed=10))

# MORRO (primeiro plano)
A('<path d="M-20 820 C140 780 330 776 520 800 C700 822 860 860 960 930 C1010 966 1030 1030 1020 1100 L-20 1100 Z" fill="url(#morro)"/>')
A('<path d="M-20 820 C140 780 330 776 520 800 C700 822 860 860 960 930" stroke="#ffe39a" stroke-width="7" fill="none" opacity="0.85"/>')
A('<path d="M-20 834 C140 796 330 792 520 816 C700 838 850 874 944 940" stroke="#9fd0a0" stroke-width="10" fill="none" opacity="0.45"/>')
A('<path d="M-20 820 C140 780 330 776 520 800 C700 822 860 860 960 930 C1010 966 1030 1030 1020 1100 L-20 1100 Z" fill="url(#luzchao)" opacity="0.6"/>')
# tufos de grama na crista
for i in range(40):
    t = i / 39
    x = -10 + t * 950
    y = 820 - 40 * math.sin(math.pi * min(t * 1.1, 1)) * 0.9 + (t ** 3) * 110 + 4
    h = random.uniform(10, 22)
    A(f'<path d="M{x:.0f} {y:.0f} q3 {-h:.0f} 8 {-h*1.2:.0f} q-1 {h*0.6:.0f} 4 {h*1.2:.0f} z" fill="#7cc08f" opacity="0.9"/>')
# flores
for x, y, c in [(120, 860, "#fff4d6"), (200, 900, "#ffd36b"), (300, 870, "#fff4d6"), (380, 930, "#f6a8c0"), (860, 960, "#ffd36b"), (920, 1010, "#fff4d6"), (90, 980, "#f6a8c0"), (260, 1010, "#ffd36b")]:
    for k in range(5):
        a = k * 72
        A(f'<circle cx="{x + 6*math.cos(math.radians(a)):.1f}" cy="{y + 6*math.sin(math.radians(a)):.1f}" r="4.5" fill="{c}"/>')
    A(f'<circle cx="{x}" cy="{y}" r="3.5" fill="#f0a63a"/>')
# pedrinhas
A('<ellipse cx="420" cy="1000" rx="38" ry="14" fill="#2a4660"/><ellipse cx="414" cy="994" rx="26" ry="7" fill="#4b6e86"/>')

# ---------- PERSONAGENS ----------
OL = '#4a2f22'
# JESUS
A('<g transform="translate(560 872)">')
A('<ellipse cx="10" cy="6" rx="100" ry="15" fill="#0d1a2a" opacity="0.45"/>')
# auréola
A('<circle cx="0" cy="-330" r="62" fill="#fff4c2" opacity="0.35" filter="url(#b8)"/>')
A('<circle cx="0" cy="-330" r="58" fill="none" stroke="url(#halo)" stroke-width="5"/>')
A(f'<g stroke="{OL}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">')
# cabelo atrás
A('<path d="M-44 -340 C-58 -300 -60 -262 -48 -232 C-38 -222 -20 -226 -14 -236 L14 -236 C20 -226 38 -222 48 -232 C60 -262 58 -300 44 -340 Z" fill="#4e2d1b"/>')
# sandálias
A('<path d="M-46 0 q0 -14 18 -14 l16 0 q4 14 -2 14 z" fill="#e9b38c"/><path d="M12 0 q-6 0 -2 -14 l16 0 q18 0 18 14 z" fill="#e9b38c"/>')
A('<path d="M-40 -8 l24 0 M16 -8 l24 0" stroke="#8a5636" stroke-width="4"/>')
# túnica
A('<path d="M-50 -246 C-70 -200 -82 -120 -88 -40 C-90 -18 -82 -6 -70 -4 C-40 2 40 2 70 -4 C82 -6 90 -18 88 -40 C82 -120 70 -200 50 -246 C30 -258 -30 -258 -50 -246 Z" fill="#faf5ec"/>')
A('</g>')
A('<path d="M-50 -246 C-70 -200 -82 -120 -88 -40 C-90 -18 -82 -6 -70 -4 C-52 -2 -40 0 -30 0 C-40 -70 -46 -170 -34 -250 Z" fill="#e2d7c6"/>')
A('<path d="M8 -150 C12 -100 14 -50 10 -4 M34 -170 C40 -110 44 -60 42 -4" stroke="#e6dccb" stroke-width="4" fill="none" stroke-linecap="round"/>')
A('<path d="M50 -246 C70 -200 82 -120 88 -40" stroke="#ffe7a0" stroke-width="5" fill="none" opacity="0.9"/>')
A(f'<g stroke="{OL}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">')
# manto vermelho (ombro esquerdo, cruzando o peito)
A('<path d="M-52 -248 C-74 -196 -84 -130 -88 -60 C-86 -44 -72 -40 -62 -48 C-60 -120 -50 -190 -30 -240 Z" fill="#a92c26"/>')
A('<path d="M-50 -252 C-24 -238 30 -186 80 -126 L86 -96 C66 -98 40 -116 20 -136 C-6 -162 -38 -196 -64 -222 Z" fill="#cc3b33"/>')
A('</g>')
A('<path d="M-40 -240 C-10 -222 36 -178 78 -128" stroke="#ef6a58" stroke-width="5" fill="none" opacity="0.8" stroke-linecap="round"/>')
A(f'<g stroke="{OL}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">')
# braço esquerdo
A('<path d="M-44 -236 C-66 -206 -76 -168 -78 -128 C-70 -118 -56 -118 -50 -126 C-50 -160 -44 -196 -30 -222 Z" fill="#efe6d6"/>')
A('<path d="M-76 -128 C-80 -112 -74 -98 -62 -98 C-50 -98 -46 -112 -50 -124 Z" fill="#efc09b"/>')
# braço direito apontando
A('<path d="M38 -240 C80 -252 126 -284 160 -318 C172 -320 184 -306 180 -296 C150 -260 104 -222 54 -206 Z" fill="#f7f0e3"/>')
A('<path d="M160 -318 C170 -332 188 -336 196 -326 L224 -346 C230 -350 236 -342 230 -336 L204 -314 C204 -300 192 -292 180 -296 Z" fill="#efc09b"/>')
# rosto
A('<ellipse cx="0" cy="-318" rx="36" ry="41" fill="#f1c29c"/>')
A('</g>')
A('<path d="M-34 -330 C-36 -300 -26 -284 -14 -280 C-28 -296 -30 -316 -26 -334 Z" fill="#dca07a" opacity="0.7"/>')
A(f'<g stroke="{OL}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">')
# barba
A('<path d="M-34 -314 C-34 -274 -16 -258 0 -258 C16 -258 34 -274 34 -314 C26 -298 18 -292 8 -294 C4 -297 -4 -297 -8 -294 C-18 -292 -26 -298 -34 -314 Z" fill="#5f3720"/>')
# cabelo frente com risca
A('<path d="M-38 -316 C-44 -356 -18 -374 0 -368 C18 -374 44 -356 38 -316 C34 -336 20 -350 3 -352 L0 -342 L-3 -352 C-20 -350 -34 -336 -38 -316 Z" fill="#5f3720"/>')
A('<path d="M-37 -322 C-46 -292 -48 -262 -42 -240 L-30 -242 C-34 -266 -32 -292 -27 -314 Z" fill="#5f3720"/>')
A('<path d="M37 -322 C46 -292 48 -262 42 -240 L30 -242 C34 -266 32 -292 27 -314 Z" fill="#5f3720"/>')
A('</g>')
A('<path d="M-22 -356 C-14 -362 -6 -362 -2 -356 M10 -360 C18 -362 26 -356 30 -348" stroke="#8a5634" stroke-width="3" fill="none" stroke-linecap="round"/>')
A('<path d="M-12 -296 q12 -7 24 0 q-12 5 -24 0 z" fill="#4a2a18"/>')
A('<path d="M-6 -288 q6 4 12 0" stroke="#e8a58b" stroke-width="3" fill="none" stroke-linecap="round"/>')
A('<ellipse cx="-12" cy="-320" rx="4.2" ry="5.6" fill="#2a1a12"/><ellipse cx="13" cy="-320" rx="4.2" ry="5.6" fill="#2a1a12"/>')
A('<circle cx="-10.6" cy="-322" r="1.6" fill="#fff"/><circle cx="14.4" cy="-322" r="1.6" fill="#fff"/>')
A('<path d="M-20 -332 q8 -4 15 -1 M6 -333 q8 -3 15 1" stroke="#4a2a18" stroke-width="3" fill="none" stroke-linecap="round"/>')
A('<path d="M1 -316 q4 7 -1 9" stroke="#c98763" stroke-width="2.6" fill="none" stroke-linecap="round"/>')
A('<ellipse cx="-20" cy="-304" rx="6" ry="3.5" fill="#f19a86" opacity="0.4"/><ellipse cx="22" cy="-304" rx="6" ry="3.5" fill="#f19a86" opacity="0.4"/>')
A('<path d="M34 -336 C40 -318 40 -298 34 -282" stroke="#ffe7a0" stroke-width="3.5" fill="none" opacity="0.9"/>')
A('</g>')

# OVELHA
O = '#4a3020'
A('<g transform="translate(800 888)">')
A('<ellipse cx="6" cy="8" rx="86" ry="13" fill="#0d1a2a" opacity="0.45"/>')
A(f'<g stroke="{O}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">')
# cajado
A('<path d="M80 2 L98 -250 C100 -300 152 -302 152 -262 C152 -240 134 -236 128 -248" fill="none" stroke-width="16"/>')
A('<path d="M80 2 L98 -250 C100 -300 152 -302 152 -262 C152 -240 134 -236 128 -248" fill="none" stroke="#a46c3e" stroke-width="9"/>')
A('<path d="M86 -60 L96 -230 M104 -270 C110 -288 140 -290 144 -266" fill="none" stroke="#c98d55" stroke-width="3"/>')
# corpo de lã
body = ("M-70 -42 a26 26 0 0 1 4 -46 a28 28 0 0 1 30 -40 a30 30 0 0 1 72 0 a28 28 0 0 1 30 40 "
        "a26 26 0 0 1 4 46 a26 26 0 0 1 -34 22 a40 16 0 0 1 -72 0 a26 26 0 0 1 -34 -22 z")
A(f'<path d="{body}" fill="#fffaf0"/>')
A('</g>')
A('<path d="M-70 -42 a26 26 0 0 0 34 22 a40 16 0 0 0 72 0 a26 26 0 0 0 34 -22 C40 -10 -40 -10 -70 -42 Z" fill="#efe0c4"/>')
A('<path d="M-60 -60 a14 14 0 0 1 20 -14 M-20 -40 a14 14 0 0 1 20 -14 M24 -62 a14 14 0 0 1 20 -12" stroke="#ead9bb" stroke-width="4" fill="none" stroke-linecap="round"/>')
A('<path d="M66 -88 a28 28 0 0 1 4 46" stroke="#ffe7a0" stroke-width="5" fill="none"/>')
A(f'<g stroke="{O}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">')
# patas
A('<path d="M-50 -10 q0 -16 20 -16 q20 0 20 16 q0 8 -20 8 q-20 0 -20 -8 z" fill="#6b4630"/>')
A('<path d="M10 -10 q0 -16 20 -16 q20 0 20 16 q0 8 -20 8 q-20 0 -20 -8 z" fill="#6b4630"/>')
# cinto
A('<path d="M-64 -80 q64 26 128 0 l3 18 q-67 28 -134 0 z" fill="#8b5a35"/>')
A('<path d="M38 -68 l8 40 l14 -4 l-6 -38 z" fill="#7a4c2c"/>')
# braços
A('<path d="M-56 -128 q-40 -10 -56 -46" fill="none" stroke-width="30"/>')
A('<path d="M-56 -128 q-40 -10 -56 -46" fill="none" stroke="#fffaf0" stroke-width="22"/>')
A('<path d="M-126 -186 q0 -12 12 -12 q12 0 12 12 q0 12 -12 12 q-12 0 -12 -12 z" fill="#6b4630"/>')
A('<path d="M56 -128 q26 -6 40 -40" fill="none" stroke-width="30"/>')
A('<path d="M56 -128 q26 -6 40 -40" fill="none" stroke="#fffaf0" stroke-width="22"/>')
A('<path d="M84 -180 q0 -12 12 -12 q12 0 12 12 q0 12 -12 12 q-12 0 -12 -12 z" fill="#6b4630"/>')
# pano atrás
A('<path d="M-74 -206 C-88 -170 -82 -132 -62 -114 L62 -114 C82 -132 88 -170 74 -206 Z" fill="#ecdab8"/>')
# orelhas
A('<path d="M-60 -214 C-106 -214 -114 -182 -98 -168 C-86 -160 -66 -174 -54 -192 Z" fill="#fffaf0"/>')
A('<path d="M60 -214 C106 -214 114 -182 98 -168 C86 -160 66 -174 54 -192 Z" fill="#fffaf0"/>')
A('</g>')
A('<path d="M-64 -204 C-92 -204 -100 -188 -92 -180 C-84 -176 -72 -186 -64 -196 Z" fill="#f6b4ad"/>')
A('<path d="M64 -204 C92 -204 100 -188 92 -180 C84 -176 72 -186 64 -196 Z" fill="#f6b4ad"/>')
A(f'<g stroke="{O}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">')
# cabeça
A('<ellipse cx="0" cy="-196" rx="60" ry="54" fill="#fffcf4"/>')
A('</g>')
A('<path d="M-58 -186 C-54 -158 -30 -142 -4 -142 C-34 -150 -50 -168 -52 -196 Z" fill="#f2e6d0"/>')
A(f'<g stroke="{O}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">')
A('<path d="M-46 -226 a14 14 0 0 1 22 -12 a15 15 0 0 1 26 -2 a15 15 0 0 1 26 2 a14 14 0 0 1 22 12 q-48 14 -96 0 z" fill="#fffaf0"/>')
A('<path d="M-66 -232 C-62 -292 62 -292 66 -232 C40 -246 -40 -246 -66 -232 Z" fill="#f3e3c3"/>')
A('<path d="M-68 -236 C-40 -252 40 -252 68 -236 L66 -220 C40 -234 -40 -234 -66 -220 Z" fill="#8b5a35"/>')
A('<path d="M-66 -226 C-80 -200 -82 -160 -72 -128 L-58 -132 C-64 -164 -62 -196 -54 -220 Z" fill="#f3e3c3"/>')
A('<path d="M66 -226 C80 -200 82 -160 72 -128 L58 -132 C64 -164 62 -196 54 -220 Z" fill="#f3e3c3"/>')
A('</g>')
A('<path d="M-40 -270 C-20 -282 20 -282 40 -270" stroke="#fff6e2" stroke-width="5" fill="none" stroke-linecap="round"/>')
A('<path d="M-60 -244 C-30 -256 30 -256 60 -244" stroke="#a8724a" stroke-width="3" fill="none"/>')
# rosto
A('<ellipse cx="-22" cy="-196" rx="9" ry="11" fill="#22140d"/><ellipse cx="22" cy="-196" rx="9" ry="11" fill="#22140d"/>')
A('<circle cx="-18.5" cy="-200.5" r="3.6" fill="#fff"/><circle cx="25.5" cy="-200.5" r="3.6" fill="#fff"/>')
A('<circle cx="-24" cy="-191" r="1.6" fill="#fff" opacity="0.8"/><circle cx="20" cy="-191" r="1.6" fill="#fff" opacity="0.8"/>')
A('<path d="M-31 -212 q8 -5 16 -1 M15 -213 q8 -4 16 1" stroke="#7a5238" stroke-width="3" fill="none" stroke-linecap="round"/>')
A('<path d="M-7 -179 q7 -4 14 0 q-2 6 -7 7 q-5 -1 -7 -7 z" fill="#5a3a28"/>')
A(f'<path d="M-9 -166 q0 -8 9 -8 q9 0 9 8 q0 12 -9 12 q-9 0 -9 -12 z" fill="#9c3f38" stroke="{O}" stroke-width="3"/>')
A('<path d="M-5 -160 q5 -4 10 0 q0 5 -5 6 q-5 -1 -5 -6 z" fill="#e27a74"/>')
A('<ellipse cx="-40" cy="-176" rx="10" ry="6" fill="#f6a39a" opacity="0.6"/><ellipse cx="40" cy="-176" rx="10" ry="6" fill="#f6a39a" opacity="0.6"/>')
A('<path d="M56 -226 C68 -200 66 -168 52 -148" stroke="#ffe7a0" stroke-width="4" fill="none" opacity="0.9"/>')
A('</g>')

# primeiro plano: nuvem desfocada e folhas
A('<g filter="url(#b8)" opacity="0.9">' + nuvem(1700, 1060, 700, 120, "#d9a5c6", "#f7cfdf", "#fff2f3", n=8, seed=12) + '</g>')
A('<g fill="#132a3c">')
for x, h, a in [(30, 180, -10), (70, 230, 6), (120, 160, 18), (10, 120, -24)]:
    A(f'<path d="M{x} 1080 q{a} {-h*0.6:.0f} {a*2+10} {-h} q{-a+6} {h*0.5:.0f} {-a*2+4} {h} z"/>')
A('</g>')

# vinheta + grão
A(f'<rect width="{W}" height="{H}" fill="url(#vin)"/>')
A(f'<rect width="{W}" height="{H}" filter="url(#grao)" fill="#fff"/>')

# INTERFACE
def estrela(x, y, cor):
    pts = []
    for k in range(10):
        r = 13 if k % 2 == 0 else 5.5
        a = math.radians(-90 + k * 36)
        pts.append(f"{x + r*math.cos(a):.1f},{y + r*math.sin(a):.1f}")
    return f'<polygon points="{" ".join(pts)}" fill="{cor}" stroke-linejoin="round"/>'
A('<g transform="translate(48 44)" filter="url(#sombra)">')
A('<rect width="256" height="88" rx="20" fill="#ffffff"/>')
A('<text x="128" y="35" text-anchor="middle" font-size="22" font-weight="800" fill="#2b2f6b" letter-spacing="1.5">5 COISAS</text>')
for i in range(5):
    A(estrela(48 + i * 40, 62, "#f4b63c" if i < 2 else "#dfe1ef"))
A('</g>')
A('<g transform="translate(750 52)" filter="url(#sombra)">')
A('<rect width="420" height="100" rx="22" fill="#ffffff" stroke="#6c5ce0" stroke-width="4"/>')
A('<text x="210" y="48" text-anchor="middle" font-size="38" font-weight="900" fill="#2b2f6b">2 · UMA CIDADE</text>')
A('<text x="210" y="80" text-anchor="middle" font-size="22" font-weight="700" fill="#6c5ce0" letter-spacing="1">QUE DESCE DO CÉU</text>')
A('</g>')
A(f'<path d="M1530 {top} L1530 {top+560}" stroke="#ffffff" stroke-width="3" stroke-dasharray="10 8" opacity="0.95"/>')
A(f'<path d="M1514 {top} L1546 {top} M1514 {top+560} L1546 {top+560}" stroke="#ffffff" stroke-width="3"/>')
A('<g transform="translate(1552 398)" filter="url(#sombra)"><rect width="196" height="68" rx="18" fill="#ffffff"/><text x="98" y="46" text-anchor="middle" font-size="36" font-weight="900" fill="#2b2f6b">2.200 KM</text></g>')
A('<g transform="translate(1690 968)" filter="url(#sombra)"><rect width="184" height="60" rx="16" fill="#2b2f6b"/><text x="92" y="41" text-anchor="middle" font-size="29" font-weight="800" fill="#ffd96a">AP 21:16</text></g>')
A('</svg>')
open('ceu2.svg', 'w').write('\n'.join(out))
print('ok')
