# Gera 1_PROMPT_VIDEO_SANSAO.md e 2_PROMPT_IMAGENS_SANSAO.md. Uso: python3 completo.py
ESTILO = """- Anime japonês 2D de ação feito para TV, no estilo dos animes de ninja dos anos 2000.
- Traço preto de tinta (#1A1210), com espessura variável: grosso no contorno do corpo, fino dentro do rosto e nas dobras da roupa.
- Cel shading: cores chapadas, um tom de luz e um tom de sombra, com borda dura entre os dois. Sem degradê suave na pele.
- Olhos expressivos com um ponto de brilho branco. Nariz e boca com poucas linhas.
- Corpo com cerca de 7 cabeças e meia de altura, músculos marcados por linhas simples.
- Fundo pintado à mão em guache, com pincelada visível e menos contraste que os personagens.
- Luz sempre de dia, quente e clara. Sombras em marrom-avermelhado, nunca em preto puro.
- Personagens originais. Não copiar rosto, roupa, bandana, símbolo ou golpe de nenhum anime existente."""
SANSAO = """- **Corpo:** homem de 30 anos, 1,95 m, ombros muito largos, braços e antebraços enormes, peito largo, cintura firme, pescoço grosso, mãos grandes. Pele morena bronzeada (#B9743F na luz, #8A4F2A na sombra).
- **Rosto:** mandíbula quadrada, nariz reto e largo, sobrancelhas grossas e pretas, olhos cor de âmbar (#D98A1F) em formato de amêndoa, boca larga, barba cheia castanho-escura, aparada na altura do queixo.
- **Cabelo:** castanho-escuro (#3A2218), até a cintura, dividido em exatamente SETE tranças grossas. Cada trança é amarrada na ponta com um cordão de couro. Duas caem na frente dos ombros, uma de cada lado, e cinco caem nas costas. Três fios soltos na testa.
- **Roupa:** túnica curta de linho cru (#E6D3AE), sem mangas, até um palmo acima do joelho, com a barra gasta. Faixa de tecido vermelho-queimado (#B5341C) na cintura, com a ponta solta do lado esquerdo do corpo dele, até o meio da coxa. Por cima dela, cinto largo de couro marrom (#6B3E22) com fivela de bronze redonda.
- **Acessórios:** munhequeira lisa de couro marrom em cada pulso, com dois cordões cruzados. Sandálias de couro amarradas até o meio da canela.
- **Nunca:** armadura, capa, joia, tatuagem, cicatriz, espada."""
CEGO = """- **O que continua igual:** rosto, nariz, mandíbula, cor de pele, altura e músculos de Sansão.
- **Cabelo:** só 3 cm, castanho-escuro, irregular, espetado, começando a crescer. Nenhuma trança.
- **Barba:** mais cheia e desarrumada, dois dedos abaixo do queixo.
- **Olhos:** cobertos por uma faixa de linho branco encardido (#EDE6D6), com 6 cm de largura, amarrada atrás da cabeça, com duas pontas soltas de um palmo. Não aparece ferida nem sangue. Os olhos nunca aparecem.
- **Roupa:** túnica cinza de saco (#8D8378), sem mangas, até o joelho, rasgada na barra e no ombro direito. Corda fina no lugar do cinto. Pés descalços e sujos de pó.
- **Correntes:** algema larga de bronze (#C08A3E) em cada pulso, com 5 elos de corrente pendurados. As duas algemas NÃO são ligadas uma à outra."""
DALILA = """- **Corpo:** mulher adulta de 30 anos, 1,68 m, postura reta e segura. Pele morena clara (#D9A277).
- **Rosto:** oval, maçãs do rosto altas, olhos verdes (#4F8F5B) alongados com contorno preto de kohl, sobrancelhas finas e arqueadas, boca cor de vinho.
- **Cabelo:** preto (#16110F), liso, brilhante, até o meio das costas, repartido no meio, com tiara fina de ouro na testa.
- **Roupa:** vestido longo roxo-escuro (#5A2A6E) até o tornozelo, de tecido grosso, fechado até a base do pescoço, mangas compridas e largas, barra dourada de dois dedos. Manto turquesa (#2A9D9A) sobre o ombro esquerdo. Cinto de placas de ouro.
- **Acessórios:** brincos de argola de ouro, três pulseiras finas de ouro no braço direito, sandálias douradas."""
CAP = """- **Corpo:** homem de 45 anos, 1,85 m, alto e magro, pele clara queimada de sol (#D8A07A).
- **Rosto:** comprido, nariz fino e curvo, cavanhaque preto pontudo, olhos pequenos e pretos, duas rugas fundas ao lado da boca, sorriso de deboche puxado para a direita.
- **Capacete:** bronze (#C08A3E), com uma coroa de penas VERMELHAS (#C9260F) de um palmo, em pé.
- **Roupa:** couraça de bronze em escamas, saiote de couro azul-escuro (#25365A) com franjas, capa vermelha até o joelho, espada curta de bronze na cintura, sandálias altas."""
SOL = """- **Corpo:** homem de 25 anos, 1,75 m, rosto quadrado sem barba, pele clara queimada de sol.
- **Capacete:** bronze, com penas BRANCAS de um palmo, em pé.
- **Roupa:** couraça lisa de bronze, saiote azul-escuro. Sem capa.
- **Armas:** escudo redondo de madeira com borda de bronze e lança de 2 metros com ponta de bronze.
- Todos os soldados usam a mesma roupa. Varia só o rosto e a altura."""
LEAO = """- **Corpo:** macho novo, 2 metros de comprimento, musculoso, pelo dourado-alaranjado (#D9902F), barriga clara (#F0D29A), patas grandes com garras à mostra.
- **Juba:** castanho-avermelhada (#7A3218), espetada para trás em mechas pontudas, como chamas.
- **Cabeça:** olhos amarelos com pupila pequena, focinho largo, uma mecha preta no meio da testa, dentes grandes e brancos. Nunca tem ferida nem sangue."""
TEMPLO = """- Interior de um templo filisteu gigante, de pedra cor de areia (#D9B27C). Meio-dia.
- No centro, duas colunas redondas e lisas, de 2 metros de grossura e 12 metros de altura, com 2 metros de vão entre elas. No alto de cada uma, uma faixa pintada de azul e outra de vermelho.
- As colunas sustentam uma viga de pedra que segura o teto inteiro. No teto, uma abertura quadrada por onde entra um feixe forte de sol, que cai bem entre as colunas.
- Dos dois lados e ao fundo, galeria de pedra de dois andares, com parapeito e panos vermelhos pendurados.
- Chão de lajes grandes com pó. Dois braseiros de bronze ao fundo, um de cada lado."""
VINHAS = """- Caminho de terra laranja (#C9793F) no meio de uma plantação de uvas, em terra seca do Oriente Médio antigo. 10 da manhã, sol vindo da esquerda.
- O caminho começa largo embaixo do quadro e some no fundo, no centro.
- Dos dois lados, até as bordas, fileiras de parreiras verdes com cachos roxos e muro de pedra na altura do joelho.
- Do lado direito, uma falha escura entre as parreiras: é dali que o leão sai.
- Ao fundo, morros claros e uma torre de vigia de pedra. Céu azul forte (#3FA0DE) com três nuvens brancas grandes."""
CAMPO = """- Vale seco e aberto, cercado de paredões de rocha laranja (#C4682F). Meio da tarde, sol vindo de trás dos paredões, sombras compridas.
- No centro, em primeiro plano, uma rocha plana de 1 metro de altura e 4 de largura, como um palco.
- Atrás dela, um descampado de terra enorme, de uma borda à outra do quadro.
- Ao pé da rocha, do lado direito, uma queixada de jumento branca e limpa, com os dentes visíveis.
- Capim seco, pedras soltas, poeira levada pelo vento da esquerda para a direita. Céu azul claro com nuvens rasgadas."""
CASA = """- Sala de uma casa rica da época bíblica, com paredes de barro liso cor de creme (#F0DDB8). Fim de tarde.
- No centro, tapete vermelho e azul com cinco almofadas grandes.
- À esquerda, janela em arco sem vidro, com sol dourado entrando. À direita, porta coberta por uma cortina roxa pesada até o chão.
- Mesa baixa de madeira com jarra de barro e tigela de figos. Tear de madeira encostado na parede do fundo. Lamparina apagada numa prateleira.
- O sol desenha o formato do arco da janela na parede da direita, ao lado da cortina."""
PRISAO = """- Porão de prisão de pedra cinza-azulada (#6E7A8A), de dia. Triste, mas bem iluminado, sem parecer terror.
- No centro, moinho de pedra redondo, de 1,5 metro de largura, com uma trave grossa de madeira saindo para a esquerda, na altura do peito.
- No chão, em volta do moinho, uma trilha circular gasta. Grãos e farinha espalhados.
- No alto da parede do fundo, janela pequena com três grades de bronze, por onde entra um feixe dourado de sol que cai sobre o moinho.
- Argolas de bronze presas na parede da direita."""
H = lambda t,b: f"### {t}\n{b}\n"

# ---------- VÍDEO ----------
def tom(n,t,titulo,**k):
    ordem=[("cen","Cenário"),("cam","Câmera e enquadramento"),("ini","Primeiro instante"),("mov","Movimento, passo a passo"),("ros","Rosto e expressão"),("fun","Fundo e efeitos"),("som","Som"),("fala","Fala"),("fim","Como termina")]
    return f"### Tomada {n} | {t} | {titulo}\n"+"\n".join(f"- **{r}:** {k[c]}" for c,r in ordem if c in k)+"\n"
T=[]
def parte(n,t,titulo,obj): T.append(f"## PARTE {n} | {t} | {titulo}\n**O que o público tem que sentir:** {obj}\n")
parte(1,"0 a 8 s","GANCHO","reconhecer Sansão no primeiro segundo e querer saber como ele chegou ali.")
T+= [tom(1,"0,0 a 1,5 s","Sansão entre as colunas",
cen="templo.",cam="câmera colada no chão, de baixo para cima, centralizada, lente aberta. Avança rápido na direção dele, do plano de corpo inteiro até o plano da cintura para cima.",
ini="a tela abre num véu de pó branco, que se rasga em 0,2 segundo. Sansão cego JÁ está empurrando. Nada de cena parada.",
mov="pernas abertas, joelhos dobrados, pés descalços cravados no chão. Braços abertos em cruz, a mão direita espalmada numa coluna e a esquerda na outra. Os braços tremem de força. As correntes balançam. O pé esquerdo escorrega um palmo e ele firma de novo.",
ros="cabeça um pouco baixa, dentes cerrados, músculo da mandíbula saltado, suor descendo pela testa e pela faixa branca.",
fun="duas rachaduras finas nascem debaixo das mãos e sobem pela pedra em zigue-zague. Cai pó do teto. Na galeria, centenas de filisteus com penas no capacete riem, apontam para baixo e batem a mão no parapeito.",
som="risada de multidão, pedra estalando, corrente tilintando.",fala="MULTIDÃO, em coro, zombando: \"Sansão! Sansão!\"",fim="corte seco no segundo grito."),
tom(2,"1,5 a 3,0 s","O capitão debocha",
cen="galeria do templo, primeiro andar.",cam="close do capitão, do peito para cima, visto levemente de baixo. A câmera se aproxima devagar.",
ini="ele já está debruçado no parapeito, com uma taça de bronze na mão direita.",
mov="inclina o corpo para a frente, gira a taça com o pulso, ergue o queixo e fala. No fim, a capa vermelha balança com a risada.",
ros="sobrancelha esquerda sobe, olhos apertados, sorriso puxado para o lado direito, mostrando os dentes de cima.",
fun="dois filisteus atrás dele riem, desfocados. Feixe de sol cortando o ar com pó brilhando.",som="a multidão continua rindo, mais baixo.",
fala="CAPITÃO, com deboche: \"Cadê a tua força agora?\"",fim="corte seco no fim da fala, com ele ainda sorrindo."),
tom(3,"3,0 a 5,0 s","O sussurro",
cen="templo, entre as colunas.",cam="close extremo do rosto de Sansão, de frente, da testa ao queixo. Câmera quase parada, com avanço bem lento.",
ini="rosto baixo, metade na sombra.",
mov="uma gota de suor escorre pela faixa e cai. O queixo treme. Ele puxa o ar pelo nariz e as narinas abrem. Levanta o rosto devagar até o feixe de sol cobrir a testa e a faixa.",
ros="primeiro cansaço e dor; depois as sobrancelhas sobem e o rosto fica sereno. A boca abre pouco, com os lábios secos.",
fun="tudo atrás dele fica desfocado e escurece levemente. As pontas da faixa mexem com o vento.",som="as risadas ficam abafadas, como debaixo d'água. Uma batida lenta de coração.",
fala="SANSÃO, rouco e baixo, quase sem voz: \"Deus... só mais uma vez.\"",fim="ele fecha a boca com força. Corte seco."),
tom(4,"5,0 a 6,0 s","A pedra racha",
cen="templo.",cam="close da mão direita dele na coluna, de lado. Tremor forte no impacto.",
ini="mão espalmada, dedos abertos, veias saltadas.",
mov="os dedos se fecham e afundam na pedra. A coluna racha de uma vez, da mão até sair do alto do quadro. Lascas voam na direção da câmera.",
fun="um único quadro desenhado em preto e branco, em alto contraste, no instante do impacto. Linhas de velocidade saindo da mão. Depois, clarão branco que enche a tela.",
som="estalo grave de pedra e uma batida de taiko. Silêncio de um décimo de segundo.",fala="NARRADOR, tenso, começa: \"Esse homem venceu um leão...\"",fim="a tela fica branca."),
tom(5,"6,0 a 8,0 s","Volta no tempo: o leão salta",
cen="vinhas.",cam="começa atrás de Sansão, na altura do joelho, inclinada 15 graus. Gira meia-volta em torno dele até pegar os dois de lado.",
ini="o branco vira uma nuvem no céu azul. Sansão antes, de cabelo comprido, está de costas, com as sete tranças bem visíveis.",
mov="as parreiras da direita sacodem. Ele vira o corpo de repente e as sete tranças rodam em leque. O leão salta da falha escura, com as patas da frente esticadas. Sansão abaixa, puxa o pé direito para trás e abre as duas mãos vazias.",
ros="olhos âmbar arregalam e logo se apertam, focados. Dentes cerrados.",
fun="folhas verdes voam. Linhas de velocidade no fundo. No último meio segundo entra câmera lenta, com as garras a um palmo das mãos dele.",
som="cigarras, um segundo de calma, depois o rugido estourando em 7,0 s.",fala="NARRADOR termina: \"...sem nada na mão!\"",fim="corta com o leão no ar, antes do choque.")]
parte(2,"8 a 16 s","AÇÃO","adrenalina, e a certeza de que ninguém segura esse homem.")
T+= [tom(6,"8,0 a 9,5 s","O choque com o leão",
cen="vinhas.",cam="de lado, plano de corpo inteiro. A câmera treme no choque e avança até o plano do peito.",
ini="continua do mesmo ponto: leão no ar, mãos de Sansão abertas.",
mov="ele segura o leão pelas mandíbulas, a mão direita em cima e a esquerda embaixo. O peso empurra os dois, e os pés dele abrem dois sulcos na terra por um metro, até parar. Os braços tremem e começam a abrir.",
ros="rosto com rosto com o bicho, dentes cerrados, veia na testa, olhos fixos. Depois a boca abre no grito.",
fun="quadro em preto e branco no choque. Onda de poeira em círculo. Juba e tranças voam para trás.",som="impacto grave, rugido, terra raspando, taiko rápido.",fala="SANSÃO grita: \"AAAAH!\"",fim="ele começa a girar o quadril para arremessar."),
tom(7,"9,5 a 11,0 s","O leão vencido",
cen="vinhas.",cam="acompanha o giro em arco e termina parada, levemente de baixo, com Sansão em pé.",
ini="corpo de Sansão no meio do giro.",
mov="ele gira a cintura e joga o leão no chão. A poeira sobe e tapa tudo por meio segundo. Quando baixa, o leão está deitado de lado, imóvel, de olhos fechados, inteiro e sem sangue. Sansão está em pé ao lado, ombros subindo e descendo.",
ros="ele olha para as próprias mãos, surpreso, e sopra um fio de cabelo da testa. Meio sorriso.",
fun="folhas caindo devagar. Sol atrás da cabeça dele, com contorno dourado nas tranças.",som="pancada grave no chão, depois só vento e a respiração dele.",fim="uma folha passa na frente da câmera e faz a troca de cena."),
tom(8,"11,0 a 12,5 s","Mil contra um",
cen="campo de pedra.",cam="começa num close das costas de Sansão e sobe se afastando rápido, até ele virar uma figura pequena em cima da rocha.",
ini="a folha sai do quadro e o cenário já é o vale.",
mov="conforme a câmera sobe, aparecem os soldados em círculos fechados em volta da rocha, até perto dos paredões. As lanças descem todas juntas, apontadas para ele. Na frente, à esquerda, o capitão tira a espada e aponta.",
ros="capitão com a boca bem aberta no grito, testa franzida. Sansão, visto de costas, nem se mexe.",
fun="centenas de penas brancas ao vento, brilho do bronze, poeira.",som="tropa marchando, lanças batendo, metal da espada saindo.",fala="CAPITÃO grita: \"Somos mil contra um!\"",fim="corte seco para o chão."),
tom(9,"12,5 a 14,0 s","A queixada",
cen="campo de pedra.",cam="close na altura do chão e depois plano aberto lateral, correndo junto com ele, com tremor forte.",
ini="a queixada branca no chão, em primeiro plano.",
mov="a mão de Sansão entra pela esquerda e fecha em volta dela. Ele levanta o rosto e sorri de lado. Dispara para a frente deixando um rastro de poeira. Gira o braço direito num arco horizontal, da direita para a esquerda. O vento do golpe joga dezenas de soldados, escudos e lanças para o alto, em leque.",
ros="olhos apertados, só o canto direito da boca sobe. No golpe, dentes à mostra.",
fun="braço e queixada esticados em borrão desenhado. Quadro em preto e branco no golpe. Linhas de velocidade horizontais. Os soldados voam inteiros, sem ferida e sem sangue.",
som="taiko e guitarra rápida, assobio do golpe, estrondo, metal caindo.",fim="a poeira cobre a tela."),
tom(10,"14,0 a 16,0 s","Mil homens no chão",
cen="campo de pedra.",cam="baixa, girando devagar em torno dele, da direita para a esquerda, terminando com o sol atrás da cabeça.",
ini="a poeira baixa e mostra a silhueta dele em cima da rocha.",
mov="Sansão ofegante, pés afastados. As tranças e a ponta da faixa vermelha voam para a direita. Ele levanta a queixada acima da cabeça, com o braço direito esticado, e fala.",
ros="queixo erguido, sorriso largo e orgulhoso, suor e pó no rosto. Os olhos brilham: orgulho demais.",
fun="soldados caídos ao longe, pequenos, alguns se arrastando. Escudos espalhados. Três penas brancas descendo no ar.",
som="a música para de uma vez. Só o vento e a respiração.",fala="SANSÃO, orgulhoso, com pausa no meio: \"Mil homens... com uma queixada!\"",fim="uma pena branca passa na frente do sol e escurece a tela por um instante.")]
parte(3,"16 a 24 s","TRAIÇÃO","aflição. O público percebe a armadilha e ele não.")
T+= [tom(11,"16,0 a 18,0 s","A pergunta",
cen="casa de Dalila.",cam="na altura dos olhos deles, plano da cintura para cima, os dois no quadro. Avanço lento na direção de Dalila.",
ini="Dalila sentada à esquerda e Sansão à direita, de cabelo comprido, no tapete, com um palmo de distância entre os dois.",
mov="ela passa os dedos pela ponta de uma trança, enrola a ponta no indicador e inclina a cabeça para a direita. Ele ri com os ombros, tranquilo, e pega um figo.",
ros="ela com sorriso doce, sem piscar. Ele com olhos relaxados, sem desconfiar de nada.",
fun="sol dourado pela janela, pó brilhando no ar. Na fresta da cortina roxa, à direita, um olho do capitão espiando.",som="alaúde calmo, passarinhos longe.",fala="DALILA, suave: \"De onde vem a tua força?\"",fim="corte seco quando ela termina."),
tom(12,"18,0 a 19,0 s","A prata",
cen="atrás da cortina e volta para o rosto de Dalila.",cam="dois closes rápidos de meio segundo cada.",
ini="um saco de couro na mão do capitão.",
mov="a mão dele abre o saco e aparecem moedas de prata brilhando; uma cai e tilinta. Corta para os olhos de Dalila: eles desviam para o lado da cortina e voltam na hora.",
ros="só os olhos verdes dela. A pupila diminui quando vê a prata.",fun="reflexo prateado passando no rosto dela.",som="moedas tilintando. O alaúde erra uma nota.",fim="corte seco."),
tom(13,"19,0 a 22,2 s","O segredo",
cen="casa de Dalila.",cam="close do rosto de Sansão, chegando cada vez mais perto, até sobrar só os olhos.",
ini="ele ainda com resto de sorriso.",
mov="o sorriso some. Ele olha para o chão, pega a própria trança e aperta. Respira fundo, o peito sobe. Levanta os olhos para ela e fala quase em segredo.",
ros="sobrancelhas se juntam no meio, olhos úmidos, sério e vulnerável. No fim da fala, engole em seco.",
fun="o fundo perde cor aos poucos. A luz do sol sai do rosto dele no fim da frase.",som="a música some. Uma nota grave e contínua.",
fala="SANSÃO, baixo: \"Nunca cortei meu cabelo. Se cortar, eu fico fraco.\"",fim="ficam só os olhos âmbar na tela. Corte seco."),
tom(14,"22,2 a 24,0 s","O sinal",
cen="casa de Dalila, luz mais laranja, uma hora depois.",cam="começa no rosto dele dormindo, sobe devagar até o rosto dela e segue até a parede da direita.",
ini="Sansão dorme de lado no tapete, coberto por uma manta, com a cabeça apoiada nos joelhos de Dalila. Ela está sentada reta. Os dois totalmente vestidos.",
mov="ele respira fundo. Ela ergue os olhos para a porta e encosta o indicador nos lábios, pedindo silêncio. Na parede cresce a sombra de um homem que segura uma navalha.",
ros="ele tranquilo. Ela sem sorriso, olhar frio, rosto parado.",
fun="a sombra é grande e bem recortada, mas a sala continua clara.",som="batida de coração cada vez mais alta. No último décimo de segundo, silêncio.",fim="a câmera para na navalha da sombra. Corte seco.")]
parte(4,"24 a 32 s","QUEDA","o choque de ver o homem mais forte perder tudo, e no fim uma ponta de esperança.")
T+= [tom(15,"24,0 a 25,2 s","A última trança",
cen="casa de Dalila.",cam="close extremo, de cima, em câmera lenta. Desce junto com a trança.",
ini="navalha de bronze encostada na última trança, já cortada pela metade.",
mov="a lâmina termina o corte. A trança gira duas vezes no ar e bate no tapete, ao lado das outras seis. O cordão de couro solta da ponta.",
fun="brilho em estrela na lâmina. Fios soltos flutuando no sol. A lâmina só encosta no cabelo.",som="silêncio total. Só o som abafado da trança batendo no tapete.",fim="corte seco no instante da batida."),
tom(16,"25,2 a 27,2 s","O grito",
cen="casa de Dalila.",cam="começa em Dalila, de baixo para cima, e corre para o lado até o rosto de Sansão.",
ini="Dalila já se levantando, com o vestido em movimento.",
mov="ela dá um passo para trás e grita. Atrás dela a cortina roxa é arrancada e oito soldados entram correndo com cordas. Sansão acorda de repente, senta, põe a mão na cabeça e sente o cabelo curto.",
ros="ela de boca bem aberta e olhos frios. Ele com olhos arregalados, pupilas pequenas, boca entreaberta, sem ar.",
fun="almofadas voando, jarra quebrando no chão. A luz entra forte pela porta aberta.",som="tambores rápidos, passos, metal.",fala="DALILA grita: \"Os filisteus vêm sobre ti, Sansão!\"",fim="close na mão dele parada no cabelo curto."),
tom(17,"27,2 a 28,6 s","A força não vem",
cen="casa de Dalila.",cam="de frente, plano da cintura para cima, com avanço rápido.",
ini="ele de joelhos, com cordas passando pelos braços e pelo peito.",
mov="faz força para arrebentar as cordas, como quem sempre conseguiu. Uma luz dourada acende em volta dele, pisca duas vezes e apaga, como vela no vento. Ele olha para as próprias mãos. Quatro soldados puxam as cordas e o arrastam para a direita, para fora do quadro.",
ros="de raiva para susto, e de susto para vazio. A boca abre e não sai som.",
fun="fiapos de luz subindo e sumindo. Sete tranças no chão, em primeiro plano, desfocadas.",som="corda esticando. O som da luz apagando é um sopro.",fala="NARRADOR, grave: \"Perdeu a força.\"",fim="a tela escurece por um instante."),
tom(18,"28,6 a 30,0 s","O moinho",
cen="prisão.",cam="de lado, acompanhando o passo dele na mesma velocidade.",
ini="Sansão cego, algemado e descalço, já empurrando a trave.",
mov="um passo pesado, outro passo pesado. O peito encosta na trave, os braços dobrados, a cabeça baixa. A corrente arrasta no chão. A pedra do moinho gira devagar.",
ros="boca fechada, lábios secos, cansaço. A faixa branca cobre os olhos.",
fun="farinha no ar dentro do feixe de sol. Ele passa da sombra para a luz.",som="pedra raspando em pedra, corrente, passos.",fala="NARRADOR: \"Perdeu os olhos.\"",fim="ele entra no feixe de sol."),
tom(19,"30,0 a 32,0 s","O cabelo volta",
cen="prisão.",cam="sobe devagar pelas costas dele, passa pela nuca e termina muito perto do cabelo curto.",
ini="nuca e nó da faixa branca.",
mov="o sol toca a cabeça dele. Os fios curtos crescem um pouquinho, um por um, com um brilho dourado na ponta. Ele para de andar. O moinho para. Ele levanta o rosto devagar na direção da janela.",
ros="visto de lado: a testa relaxa e a boca se abre um pouco, como quem lembra de alguma coisa.",
fun="grãos de farinha viram pontos de luz.",som="o moinho para. Entra um coro suave, subindo.",fala="NARRADOR, mais baixo: \"Mas o cabelo voltou a crescer.\"",fim="o brilho do sol enche a tela e vira o sol do templo.")]
parte(5,"32 a 40 s","FINAL","arrepio. A cena do começo volta, e agora o público sabe o que ela significa.")
T+= [tom(20,"32,0 a 33,5 s","A mão na coluna",
cen="templo.",cam="close lateral, na altura do peito dele. Avança até a mão.",
ini="a mão de Sansão a dois centímetros da pedra.",
mov="a mão pequena de um rapaz, com manga de linho bege, guia o pulso dele. Do rapaz só aparece a mão. A palma de Sansão encosta na coluna e o pó salta. Os dedos se abrem, sentindo a pedra. A mão do rapaz solta e sai por baixo do quadro.",
ros="Sansão de perfil, cabeça baixa. Quando toca a pedra, a sobrancelha levanta.",
fun="galeria cheia, desfocada, com filisteus erguendo taças.",som="os risos vão sumindo, como debaixo d'água.",fim="corte seco para o rosto."),
tom(21,"33,5 a 36,5 s","A oração",
cen="templo, entre as colunas.",cam="close do rosto, de frente. Avanço lento e contínuo por três segundos.",
ini="rosto baixo, na sombra.",
mov="ele levanta o rosto até o feixe de sol cair inteiro nele. Uma lágrima desce por baixo da faixa branca. A respiração, antes tremida, fica firme. Na segunda frase, a voz sobe e o pescoço enrijece.",
ros="primeiro arrependimento, com o queixo tremendo. Depois paz. Depois decisão, com a mandíbula firme.",
fun="tudo escurece em volta e só ele fica na luz. Pó dourado subindo.",som="só a voz e o coração. O coro começa a crescer.",
fala="SANSÃO, primeiro baixo, depois forte: \"Senhor Deus, lembra de mim. Só mais uma vez!\"",fim="corte seco na última palavra."),
tom(22,"36,5 a 37,5 s","A força volta",
cen="templo.",cam="IGUAL à tomada 1: no chão, de baixo para cima, centralizada.",
ini="ele abre os braços e as duas mãos batem nas colunas.",
mov="empurra com o corpo todo. Uma luz dourada explode em volta dele. Dentro dela aparecem sete tranças compridas feitas de luz, saindo da cabeça e voando para trás. As colunas racham de cima a baixo.",
ros="boca toda aberta no grito, dentes à mostra, pescoço tenso.",
fun="as pontas da faixa e da túnica voam para cima. Lascas de pedra flutuam. Linhas de velocidade saindo do centro.",som="coro forte, taiko, pedra partindo.",fala="SANSÃO grita: \"AAAAAH!\"",fim="corte seco para o capitão, sem parar o grito."),
tom(23,"37,5 a 38,0 s","O capitão entende",
cen="galeria.",cam="close rápido do capitão, no mesmo ângulo da tomada 2.",
ini="ele ainda com o sorriso do começo.",mov="o sorriso some, a taça escapa da mão e cai. As penas do capacete tremem.",ros="olhos arregalados, sobrancelhas no alto, boca aberta sem som.",
fun="luz dourada batendo no rosto dele, pó caindo.",som="o grito de Sansão continua. A taça não faz barulho.",fim="corte seco."),
tom(24,"38,0 a 39,0 s","O templo cai",
cen="templo.",cam="plano bem aberto, se afastando rápido, com tremor forte.",
ini="as duas colunas quebram ao meio ao mesmo tempo.",
mov="a viga cede no centro e o teto começa a descer. A silhueta de Sansão fica em pé no meio da luz, de braços abertos, com as sete tranças de luz.",
fun="um quadro em preto e branco e, em seguida, clarão branco. Ninguém aparece sendo atingido. Nada de corpos.",som="desabamento grave por meio segundo, cortado de uma vez.",fim="tela branca."),
tom(25,"39,0 a 40,0 s","Silêncio",
cen="o que sobrou do templo, com céu azul aberto em cima.",cam="parada, centralizada, na mesma altura da tomada 1.",
ini="pó branco no ar.",
mov="o pó mostra duas colunas partidas e um feixe de sol entre elas. Uma trança de luz se desfaz em pontos dourados que sobem. Nos últimos três décimos de segundo, o pó cobre a tela inteira de branco.",
fun="nenhuma pessoa, nenhum corpo.",som="silêncio total, depois só vento.",fala="NARRADOR, calmo: \"E Deus respondeu.\"",
fim="tela toda branca, igual ao início da tomada 1, para o vídeo recomeçar sem emenda.")]
V=f"""# PROMPT COMPLETO DO VÍDEO: SANSÃO EM ANIME 2D (40 SEGUNDOS)

Você é o diretor de animação deste vídeo. Crie o vídeo exatamente como está descrito aqui. Tudo já foi decidido: personagens, roupas, cenários, câmera, movimentos, expressões, falas e sons. Não invente cena, não troque a ordem, não mude nenhuma fala e não acrescente personagem.

## FORMATO
- **Duração:** 40 segundos, em 5 partes de 8 segundos e 25 tomadas.
- **Tela:** horizontal, 16:9, 1920 x 1080, 24 quadros por segundo.
- **Animação:** personagens animados a 12 desenhos por segundo, como anime de TV. Câmera e efeitos a 24.
- **Cortes:** secos, a não ser onde a tomada disser outra coisa.
- **Texto na tela:** nenhum. Sem legenda, sem título, sem logotipo, sem marca d'água.
- **Se você não conseguir gerar 40 segundos de uma vez:** gere uma parte de 8 segundos por vez, da PARTE 1 à PARTE 5, usando sempre as mesmas descrições e as mesmas imagens.

## IMAGENS ANEXADAS
As imagens anexadas mandam na aparência. Copie delas rosto, cabelo, roupa, cores e cenário. Se alguma imagem não estiver anexada, siga a descrição escrita deste prompt.
- **Personagens:** P1 Sansão de cabelo comprido, P2 Sansão preso e cego, P3 Dalila, P4 capitão e soldado filisteu, P5 leão.
- **Cenários:** C1 templo, C2 vinhas, C3 campo de pedra, C4 casa de Dalila, C5 prisão.
- **Primeiro quadro de cada parte:** Q1 abre a parte 1, Q2 a parte 2, Q3 a parte 3, Q4 a parte 4 e Q5 a parte 5.

## ESTILO VISUAL
{ESTILO}
- Nos golpes fortes: um único quadro em preto e branco de alto contraste, linhas de velocidade e tremor de câmera. Só nos golpes.
- Cabelo e tecido sempre se mexem um pouco depois do corpo.

## PERSONAGENS
{H("Sansão antes (tomadas 5 a 14)",SANSAO)}
{H("Sansão na hora do corte (tomadas 15 a 17)","- Igual ao Sansão antes, com a mesma roupa, mas sem as tranças. Depois da tomada 15 o cabelo fica curto, com 2 cm, irregular. Os olhos aparecem normalmente.")}
{H("Sansão preso e cego (tomadas 1 a 4 e 18 a 25)",CEGO)}
{H("Dalila (tomadas 11 a 16)",DALILA)}
{H("Capitão filisteu (tomadas 2, 8, 11, 12 e 23)",CAP)}
{H("Soldados filisteus (tomadas 8, 9, 10, 16 e 17)",SOL)}
{H("Leão (tomadas 5 a 7)",LEAO)}
## CENÁRIOS
{H("Templo (tomadas 1 a 4 e 20 a 25)",TEMPLO)}
{H("Vinhas (tomadas 5 a 7)",VINHAS)}
{H("Campo de pedra (tomadas 8 a 10)",CAMPO)}
{H("Casa de Dalila (tomadas 11 a 17)",CASA)}
{H("Prisão (tomadas 18 e 19)",PRISAO)}
## VOZES E SOM
- **Idioma:** todas as falas em português do Brasil, com sotaque brasileiro neutro. Boca sincronizada com a fala.
- **Sansão:** homem de 30 anos, voz grave e rouca. Orgulhosa na parte 2, quase em segredo na parte 3, quebrada e emocionada nas partes 1 e 5.
- **Dalila:** mulher adulta, voz baixa e aveludada. Firme e alta só no grito da tomada 16.
- **Capitão:** homem de 45 anos, voz fina, nasalada e debochada.
- **Multidão:** homens e mulheres em coro, dentro de um salão de pedra, com eco.
- **Narrador:** homem, voz grave e próxima do microfone. Tenso na parte 1, pesado na parte 4 e calmo na parte 5. Nunca aparece na tela.
- **Música:** tambores taiko, alaúde do Oriente Médio e coro. Sempre mais baixa que as falas.
- **Silêncio:** respeite os silêncios das tomadas 10, 15 e 25. Eles são parte da cena.

# AS 25 TOMADAS

"""+"\n".join(T)+"""
# CONTINUIDADE: CONFIRA ANTES DE ENTREGAR
1. O Sansão antes tem sempre SETE tranças. O Sansão cego nunca tem trança de verdade: só as de luz, nas tomadas 22, 24 e 25.
2. O Sansão cego está sempre com a faixa branca nos olhos. Os olhos dele nunca aparecem.
3. Munhequeira de couro é do Sansão antes. Algema de bronze é do Sansão cego. Nunca trocar.
4. Penas vermelhas só no capitão. Penas brancas nos soldados.
5. As tomadas 1 e 22 têm o mesmo enquadramento. As tomadas 2 e 23 também.
6. O primeiro e o último quadro do vídeo são pó branco.

# O QUE NÃO PODE APARECER
Sangue, ferida, corpo esmagado, pessoa sendo cortada, cena escura de terror, cena sensual, visual 3D, foto realista, texto, legenda, logotipo, marca d'água, dedos a mais, rosto que muda de uma cena para outra, bandana de ninja, roupa de ninja, personagem de anime existente, objeto moderno.
"""
open("1_PROMPT_VIDEO_SANSAO.md","w").write(V)

# ---------- IMAGENS ----------
F="Ficha de personagem (model sheet). Fundo cinza-claro liso (#D9D9D9), luz neutra vinda da esquerda, sem cenário e sem sombra no chão."
L4="**Disposição:** na linha de cima, ocupando dois terços da altura, o corpo inteiro em 4 vistas, na mesma altura e alinhadas pelos pés: frente, três quartos, perfil e costas. Braços um pouco afastados do corpo. Na linha de baixo, 4 rostos em close, do mesmo tamanho, na ordem abaixo."
def im(c,t,ref,corpo): return f"## IMAGEM {c} | {t}\n**Usar como referência:** {ref}\n\n{corpo.strip()}\n"
QX="**Regra:** mesmo rosto, cabelo, roupa e cenário das imagens de referência, sem mudar nada."
I=[im("P1","Sansão de cabelo comprido","nenhuma. Esta imagem define o rosto dele para todas as outras.",f"{F}\n\n{SANSAO}\n\n{L4}\n1. Confiante: queixo erguido, meio sorriso do lado direito, olhos meio fechados.\n2. Com raiva: gritando, dentes à mostra, sobrancelhas juntas, veia na testa.\n3. Desconfiado: boca fechada, uma sobrancelha mais alta, olhar para o lado.\n4. Assustado: olhos arregalados, pupilas pequenas, boca entreaberta.\n\n**Confira:** na vista de costas aparecem cinco tranças, e na de frente, duas. São sete no total."),
im("P2","Sansão preso e cego","P1",f"{F}\n\nÉ o MESMO homem da P1, meses depois, na prisão.\n\n{CEGO}\n\n{L4}\n1. Exausto: cabeça baixa, boca fechada, ombros caídos.\n2. Orando: rosto levantado, sobrancelhas altas, boca entreaberta, uma lágrima por baixo da faixa.\n3. Fazendo força: dentes cerrados, mandíbula saltada, suor.\n4. Gritando: boca toda aberta, pescoço tenso.\n\n**Confira:** a faixa cobre os olhos em todas as vistas, e as correntes não ligam um pulso ao outro."),
im("P3","Dalila","nenhuma",f"{F}\n\n{DALILA}\n\n{L4}\n1. Doce: sorriso pequeno, cabeça inclinada.\n2. Calculando: olhos desviados para o lado, sorriso quase sumindo.\n3. Fria: rosto parado, boca fechada, olhar fixo para a frente.\n4. Gritando um aviso: boca aberta, sobrancelhas altas."),
im("P4","Capitão e soldado filisteu","nenhuma",f"{F}\n\nDois personagens na mesma imagem. O capitão ocupa a metade esquerda e o soldado a metade direita. Cada um de corpo inteiro em 3 vistas: frente, três quartos e costas.\n\n### Capitão\n{CAP}\n\n### Soldado\n{SOL}\n\n**Linha de baixo, 4 rostos em close:**\n1. Capitão rindo com deboche, sobrancelha esquerda alta.\n2. Capitão apavorado, olhos arregalados, boca aberta.\n3. Soldado com raiva, dentes cerrados.\n4. Soldado apavorado, suando."),
im("P5","Leão","nenhuma",f"{F}\n\n{LEAO}\n\n**Disposição:** na linha de cima, 3 vistas de corpo inteiro: andando de perfil; rosnando de três quartos; saltando de perfil, com as patas da frente esticadas e as garras de fora. Na linha de baixo, 3 closes da cabeça:\n1. Rugindo de boca toda aberta.\n2. Encarando, de boca fechada.\n3. Deitado, de olhos fechados, inteiro, como se dormisse.")]
CE="Cenário vazio: SEM pessoas, SEM animais, sem silhuetas."
I+=[im("C1","Templo com as duas colunas","nenhuma",f"{CE}\n\n{TEMPLO}\n\n**Composição:** câmera no chão, de baixo para cima, bem no centro. As duas colunas ficam no terço central do quadro, inteiras até a viga, e dão sensação de peso. Dos lados, sobra espaço para ver os dois andares da galeria. O vão entre as colunas fica livre, porque Sansão vai ficar ali.\n\n**Estado:** templo inteiro, sem nenhuma rachadura."),
im("C2","Vinhas","nenhuma",f"{CE}\n\n{VINHAS}\n\n**Composição:** câmera baixa, na altura do joelho. O terço de baixo é o caminho de terra, vazio. Pedras e folhas secas em primeiro plano, levemente desfocadas."),
im("C3","Campo de pedra","nenhuma",f"{CE}\n\n{CAMPO}\n\n**Composição:** câmera baixa. A rocha fica no centro, um pouco abaixo do meio do quadro. O descampado atrás precisa parecer grande o bastante para mil homens."),
im("C4","Casa de Dalila","nenhuma",f"{CE}\n\n{CASA}\n\n**Composição:** câmera na altura de uma pessoa sentada. O tapete ocupa o centro e fica livre. Janela e cortina aparecem inteiras, uma de cada lado."),
im("C5","Prisão com o moinho","nenhuma",f"{CE}\n\n{PRISAO}\n\n**Composição:** câmera levemente alta. O moinho fica no centro, com espaço livre à esquerda, onde Sansão vai empurrar a trave.")]
I+=[im("Q1","Sansão na pilastra","P2, P4 e C1",f"""Primeiro quadro da parte 1 do vídeo. É a imagem mais importante: precisa dar para reconhecer Sansão na hora.

{QX}

- **Câmera:** no chão, de baixo para cima, centralizada, lente aberta. Ele parece um gigante. O rosto fica no centro do quadro.
- **Pose:** Sansão preso e cego entre as duas colunas, empurrando as duas ao mesmo tempo. Pernas abertas, joelhos dobrados, pés descalços cravados no chão. Braços abertos em cruz, a mão direita espalmada numa coluna e a esquerda na outra. Músculos tensos, veias saltadas.
- **Rosto:** cabeça um pouco baixa, dentes cerrados, suor escorrendo. As pontas da faixa branca voam para a direita.
- **Correntes:** balançando nos dois pulsos.
- **Efeito:** uma rachadura fina nasce debaixo de cada mão e sobe em zigue-zague pela pedra. Pó caindo do teto e um véu leve de pó branco nas bordas.
- **Fundo:** dos dois lados, galeria lotada de filisteus com penas no capacete, rindo e apontando para baixo. O capitão, de penas vermelhas, está no primeiro andar, à esquerda, com uma taça na mão.
- **Luz:** feixe de sol do teto bem em cima dele, com contorno dourado nos ombros, nos braços e no cabelo curto."""),
im("Q2","O leão no ar","P1, P5 e C2",f"""Primeiro quadro da parte 2 do vídeo.

{QX}

- **Câmera:** baixa, na altura do joelho, inclinada 15 graus. Os dois aparecem inteiros.
- **Sansão:** à esquerda, de três quartos, em posição de luta, joelhos dobrados, pé direito atrás levantando poeira. Braços para a frente, mãos vazias e abertas para segurar o bicho. As sete tranças voam para trás, em leque.
- **Rosto dele:** olhos âmbar arregalados e focados, dentes cerrados.
- **Leão:** à direita, inteiro no ar, um palmo acima da cabeça dele. Boca aberta rugindo, patas da frente esticadas, garras de fora. Entre as garras e as mãos dele há um palmo de distância.
- **Efeito:** linhas de velocidade saindo do ponto entre as mãos e as garras. Folhas verdes voando. Fundo levemente borrado.
- **Luz:** sol da esquerda. Sem sangue e sem ferida."""),
im("Q3","Dalila pergunta o segredo","P1, P3, P4 e C4",f"""Primeiro quadro da parte 3 do vídeo.

{QX}

- **Câmera:** na altura dos olhos deles, plano da cintura para cima, os dois no quadro.
- **Dalila:** à esquerda, sentada reta no tapete, virada para ele, cabeça levemente inclinada, sorriso doce. A mão direita segura a ponta de uma das tranças dele.
- **Sansão:** à direita, de cabelo comprido, sentado com um joelho dobrado, relaxado, rindo sem desconfiar.
- **Distância:** um palmo entre os dois. Os dois totalmente vestidos. Clima de conversa, sem abraço e sem beijo.
- **Detalhe escondido:** na fresta da cortina roxa, atrás de Sansão, aparecem um olho e metade do rosto do capitão, espiando.
- **Luz:** sol dourado pela janela da esquerda, com pó brilhando no ar."""),
im("Q4","A trança cortada","P1, P3 e C4",f"""Primeiro quadro da parte 4 do vídeo.

{QX}

- **Câmera:** muito perto, de cima. O foco está na trança e na lâmina.
- **Ação:** a mão esquerda de um homem, com munhequeira de bronze, segura uma trança grossa castanho-escura, amarrada com cordão de couro. A mão direita encosta uma navalha de bronze nela, já cortada pela metade, com fios soltos no ar. A lâmina só encosta no cabelo. O rosto desse homem não aparece.
- **Fundo desfocado:** Sansão dorme de lado, olhos fechados, rosto tranquilo, com a cabeça apoiada nos joelhos do vestido roxo de Dalila. O rosto dela fica fora do quadro.
- **No tapete:** seis tranças já cortadas, cada uma com seu cordão.
- **Luz:** sol dourado batendo na lâmina, com um brilho em estrela. Sem sangue e sem ferida."""),
im("Q5","A mão encosta na coluna","P2 e C1",f"""Primeiro quadro da parte 5 do vídeo.

{QX}

- **Câmera:** close lateral, na altura do peito de Sansão.
- **Sansão:** à direita, de perfil, preso e cego, cabeça baixa, faixa branca nos olhos, cabelo curto.
- **Mão dele:** a direita, enorme, com a algema de bronze no pulso, a 2 centímetros da coluna, que fica à esquerda do quadro.
- **Mão do rapaz:** pequena, com manga de linho bege, entra por baixo do quadro, segura o pulso dele e guia a mão até a pedra. Do rapaz só aparecem a mão e o antebraço.
- **Fundo desfocado:** galeria cheia de filisteus erguendo taças e rindo.
- **Luz:** feixe de sol do teto iluminando a mão e a coluna. Pó brilhando no ar.""")]
G=f"""# PROMPT COMPLETO DAS IMAGENS: SANSÃO EM ANIME 2D

Crie 15 imagens separadas para servir de base a um vídeo de anime sobre a história bíblica de Sansão. Tudo já foi decidido abaixo. Não invente personagem, roupa, objeto nem pose.

## REGRAS PARA AS 15 IMAGENS
- **Uma imagem por vez, na ordem deste prompt.** Cada uma é um arquivo separado. Nunca junte várias imagens numa colagem.
- **Comece agora pela IMAGEM P1.** Se só conseguir gerar uma por resposta, pare e espere eu escrever "próxima".
- **Use as imagens já prontas como referência.** Cada imagem diz quais usar. O rosto, o cabelo, a roupa e as cores precisam ser idênticos.
- **Formato:** horizontal, 16:9, na maior resolução possível.
- **Sem texto:** nenhuma letra, número, nome, seta, legenda, logotipo ou marca d'água dentro da imagem.
- **Ordem:** 5 personagens (P1 a P5), 5 cenários (C1 a C5) e 5 cenas (Q1 a Q5).

## ESTILO DE TODAS AS IMAGENS
{ESTILO}

# PARTE 1: PERSONAGENS

"""+"\n".join(I[:5])+"\n# PARTE 2: CENÁRIOS\n\n"+"\n".join(I[5:10])+"\n# PARTE 3: CENAS\n\n"+"\n".join(I[10:])+"""
# O QUE NÃO PODE APARECER EM NENHUMA IMAGEM
Sangue, ferida, cena escura de terror, roupa sensual, visual 3D, foto realista, pele com brilho de plástico, texto, letras, logotipo, marca d'água, dedos a mais, braço ou perna duplicados, rosto diferente da referência, bandana de ninja, roupa de ninja, personagem de anime existente, objeto moderno.

Comece agora pela IMAGEM P1.
"""
open("2_PROMPT_IMAGENS_SANSAO.md","w").write(G)
