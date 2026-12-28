import { Composition } from "remotion";
import { Perf } from "./teste/Perf";
import { Elenco } from "./teste/Elenco";
import { ElencoDG } from "./teste/ElencoDG";
import { DGSet } from "./teste/DGSet";
import { TesteV2, FOLHAS_V2 } from "./teste/v2";
import { Ep14, QUADROS_EP14 } from "./episodios/14-trombetas-nao-sao-o-fim";
import { Fundos14, NOMES14 } from "./episodios/14-trombetas-nao-sao-o-fim/cenas";
import { Capa14 } from "./episodios/14-trombetas-nao-sao-o-fim/capa";
import { Capa15 } from "./episodios/15-deus-guarda-suas-lagrimas/capa";
import { Fundos15, NOMES15 } from "./episodios/15-deus-guarda-suas-lagrimas/cenas";
import { Ep15, QUADROS_EP15 } from "./episodios/15-deus-guarda-suas-lagrimas";
import { Story1, Story2, Story3, Story4, Story5, quadros as quadrosStory } from "./stories/01-site";
import { StorySiteUnico, StorySiteUnicoComSom, quadrosStoryUnico } from "./stories/02-site";
import { StoryEuQuero } from "./stories/03-eu-quero";
import { Ep1, Capa, CapaVertical, DURACAO_QUADROS, FPS } from "./episodios/01-elias-carmelo";
import { Ep2, Capa2, DURACAO_QUADROS2 } from "./episodios/02-vulto-da-noite";
import { Ep3, Capa3, DURACAO_QUADROS3 } from "./episodios/03-davi-golias";
import { Fundos4 } from "./episodios/04-como-vai-ser-o-ceu/fundos";
import FUNDOS4 from "./episodios/04-como-vai-ser-o-ceu/fundos.json";
import { Elenco4 } from "./episodios/04-como-vai-ser-o-ceu/elenco";
import { Ceu4, DURACAO_QUADROS4 } from "./episodios/04-como-vai-ser-o-ceu";
import { Teste5, QUADROS5 } from "./episodios/05-teste-dinamica";
import { CapaCeu } from "./episodios/04-como-vai-ser-o-ceu/capa";
import { Capa5 } from "./episodios/05-o-que-o-diabo-nao-pode/capa";
import { CorteCeu, DURACAO_CORTE } from "./episodios/04-como-vai-ser-o-ceu/corte";
import { Ep5, QUADROS_EP5 } from "./episodios/05-o-que-o-diabo-nao-pode";
import { Fundos5, NOMES5 } from "./episodios/05-o-que-o-diabo-nao-pode/cenas";
import { Fundos6, NOMES6 } from "./episodios/06-miguel-vs-diabo/cenas";
import { Fundos7, NOMES7 } from "./episodios/07-juizo-final/cenas";
import { Fundos8, NOMES8 } from "./episodios/08-o-que-deus-nao-pode/cenas";
import { Fundos9, NOMES9 } from "./episodios/09-nao-tenha-medo/cenas";
import { Capa9 } from "./episodios/09-nao-tenha-medo/capa";
import { Ep9, QUADROS_EP9 } from "./episodios/09-nao-tenha-medo";
import { Ep10, QUADROS_EP10 } from "./episodios/10-oracao-que-deus-nao-ouve";
import { Capa10 } from "./episodios/10-oracao-que-deus-nao-ouve/capa";
import { Ep16, QUADROS_EP16 } from "./episodios/16-frases-que-nao-estao-na-biblia";
import { Ep17, QUADROS_EP17 } from "./episodios/17-como-vencer-a-tentacao";
import { FOLHAS17 } from "./episodios/17-como-vencer-a-tentacao/folhas";
import { Capa17 } from "./episodios/17-como-vencer-a-tentacao/capa";
import { Capa16 } from "./episodios/16-frases-que-nao-estao-na-biblia/capa";
import { Ep10En, QUADROS_EP10EN } from "./episodios/10en-4-prayers-god-doesnt-hear";
import { Capa10En } from "./episodios/10en-4-prayers-god-doesnt-hear/capa";
import { Ep11, QUADROS_EP11 } from "./episodios/11-coisas-que-deus-odeia";
import { Capa11 } from "./episodios/11-coisas-que-deus-odeia/capa";
import { Ep12, QUADROS_EP12 } from "./episodios/12-jesus-ficou-bravo";
import { Capa12 } from "./episodios/12-jesus-ficou-bravo/capa";
import { Ep13, QUADROS_EP13 } from "./episodios/13-quando-deus-nao-responde";
import { Capa13 } from "./episodios/13-quando-deus-nao-responde/capa";
import { Fundos13, NOMES13 } from "./episodios/13-quando-deus-nao-responde/cenas";
import { Capa8 } from "./episodios/08-o-que-deus-nao-pode/capa";
import { Ep8, QUADROS_EP8 } from "./episodios/08-o-que-deus-nao-pode";
import { Elenco6 } from "./episodios/06-miguel-vs-diabo/teste";
import { Ep6, QUADROS_EP6 } from "./episodios/06-miguel-vs-diabo";
import { Capa6 } from "./episodios/06-miguel-vs-diabo/capa";
import { Capa7 } from "./episodios/07-juizo-final/capa";
import { Curto1, CapaCurto1, QUADROS_CURTO1 } from "./curtos/01-tres-pessoas";
import { Curto2, CapaCurto2, QUADROS_CURTO2 } from "./curtos/02-tres-frases";
import { Curto3, CapaCurto3, QUADROS_CURTO3 } from "./curtos/03-tres-oracoes";
import { Curto4, CapaCurto4, QUADROS_CURTO4 } from "./curtos/04-salmo-91";
import { Curto5, CapaCurto5, QUADROS_CURTO5 } from "./curtos/05-celular-na-cama";
import { Curto6, CapaCurto6, QUADROS_CURTO6 } from "./curtos/06-anjo-na-casa";
import { Curto7, CapaCurto7, QUADROS_CURTO7 } from "./curtos/07-castigo";
import { Curto8, Curto8B, CapaCurto8, CapaCurto8B, QUADROS_CURTO8 } from "./curtos/08-oracao-rapida";
import { Capa11 as CapaCurto11, PorQueTres11, QUADROS as QUADROS_CURTO11 } from "./episodios/curto-11-por-que-tres";
import { Matusalem10, CapaMatusalem10, QUADROS as QUADROS_CURTO10 } from "./episodios/curto-10-matusalem";
import { Curto9, CapaCurto9, QUADROS_CURTO9 } from "./curtos/09-portas";
import { Sonhos19, CapaSonhos19, QUADROS_EP19 } from "./episodios/19-deus-fala-por-sonho";
import { Maldicao20, CapaMaldicao20, QUADROS_EP20 } from "./episodios/20-maldicao-de-familia";
import { Anjo21, CapaAnjo21, QUADROS_EP21 } from "./episodios/21-anjo-da-guarda";
import { FolhaTerno18 } from "./episodios/18-nunca-te-conheci/dev";
import { Ep18, QUADROS_EP18 } from "./episodios/18-nunca-te-conheci";
import { Capa18 } from "./episodios/18-nunca-te-conheci/capa";
import { Ep22, QUADROS_EP22 } from "./episodios/22-oferta-que-deus-recusa";
import { Capa25 } from "./episodios/25-quem-ja-morreu/capa";
import { Ep25, QUADROS_EP25 } from "./episodios/25-quem-ja-morreu";
import { Capa26 } from "./episodios/26-como-e-o-inferno/capa";
import { Ep26, QUADROS_EP26 } from "./episodios/26-como-e-o-inferno";
import { Capa28 } from "./episodios/28-presepio-que-nao-esta-na-biblia/capa";
import { Ep28, QUADROS_EP28 } from "./episodios/28-presepio-que-nao-esta-na-biblia";
import { Capa29 } from "./episodios/29-o-que-deus-nao-faz-por-voce/capa";
import { Ep29, QUADROS_EP29 } from "./episodios/29-o-que-deus-nao-faz-por-voce";
import { Capa31 } from "./episodios/31-os-livros-que-deus-tem/capa";
import { Ep31, QUADROS_EP31 } from "./episodios/31-os-livros-que-deus-tem";
import { Capa34 } from "./episodios/34-o-que-voce-leva-pro-ceu/capa";
import { Ep34, QUADROS_EP34 } from "./episodios/34-o-que-voce-leva-pro-ceu";
import { Capa35 } from "./episodios/35-o-que-jesus-nunca-fez/capa";
import { Ep35, QUADROS_EP35 } from "./episodios/35-o-que-jesus-nunca-fez";
import { Capa36 } from "./episodios/36-o-que-deus-nunca-prometeu/capa";
import { Ep36, QUADROS_EP36 } from "./episodios/36-o-que-deus-nunca-prometeu";
import { Capa37 } from "./episodios/37-perguntas-que-deus-te-faz/capa";
import { Ep37, QUADROS_EP37 } from "./episodios/37-perguntas-que-deus-te-faz";
import { Capa38 } from "./episodios/38-mulheres-que-todo-mundo-julgou/capa";
import { Ep38, QUADROS_EP38 } from "./episodios/38-mulheres-que-todo-mundo-julgou";
import { Capa39 } from "./episodios/39-ninguem-escolheria/capa";
import { Capa40 } from "./episodios/40-deus-fez-por-voce-hoje/capa";
import { Capa41 } from "./episodios/41-jesus-parou-por-uma-pessoa/capa";
import { Ep39, QUADROS_EP39 } from "./episodios/39-ninguem-escolheria";
import { Ep40, QUADROS_EP40 } from "./episodios/40-deus-fez-por-voce-hoje";
import { Ep41, QUADROS_EP41 } from "./episodios/41-jesus-parou-por-uma-pessoa";
import { Capa44Img } from "./episodios/44-tatuagem/capa";
import { Ep44, QUADROS_EP44 } from "./episodios/44-tatuagem";
import { Capa33 } from "./episodios/33-o-que-o-diabo-nao-sabe/capa";
import { Ep33, QUADROS_EP33 } from "./episodios/33-o-que-o-diabo-nao-sabe";
import { Capa32 } from "./episodios/32-o-que-jesus-ta-fazendo-agora/capa";
import { Ep32, QUADROS_EP32 } from "./episodios/32-o-que-jesus-ta-fazendo-agora";
import { Capa30 } from "./episodios/30-por-que-deus-nao-acaba-com-o-diabo/capa";
import { Ep30, QUADROS_EP30 } from "./episodios/30-por-que-deus-nao-acaba-com-o-diabo";
import { Capa27 } from "./episodios/27-nao-vai-existir-no-ceu/capa";
import { Ep27, QUADROS_EP27 } from "./episodios/27-nao-vai-existir-no-ceu";
import { Ep23, QUADROS_EP23 } from "./episodios/23-e-pecado-ou-nao";
import { Ep24, QUADROS_EP24 } from "./episodios/24-ajudar-todo-mundo";
import { Capa24 } from "./episodios/24-ajudar-todo-mundo/capa";
import { Capa23 } from "./episodios/23-e-pecado-ou-nao/capa";
import { Capa22 } from "./episodios/22-oferta-que-deus-recusa/capa";
import { Ep7, QUADROS_EP7 } from "./episodios/07-juizo-final";
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Elias" component={Ep1} durationInFrames={DURACAO_QUADROS} fps={FPS} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="EliasMudo" component={Ep1} durationInFrames={DURACAO_QUADROS} fps={FPS} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="Capa" component={Capa} durationInFrames={DURACAO_QUADROS} fps={FPS} width={1280} height={720} />
    <Composition id="CapaVertical" component={CapaVertical} durationInFrames={DURACAO_QUADROS} fps={FPS} width={720} height={1280} />
    <Composition id="Vulto" component={Ep2} durationInFrames={DURACAO_QUADROS2} fps={FPS} width={1080} height={1920} defaultProps={{ semAudio: false }} />
    <Composition id="VultoMudo" component={Ep2} durationInFrames={DURACAO_QUADROS2} fps={FPS} width={1080} height={1920} defaultProps={{ semAudio: true }} />
    <Composition id="CapaVulto" component={Capa2} durationInFrames={DURACAO_QUADROS2} fps={FPS} width={720} height={1280} />
    <Composition id="Davi" component={Ep3} durationInFrames={DURACAO_QUADROS3} fps={FPS} width={1080} height={1920} defaultProps={{ semAudio: false }} />
    <Composition id="DaviMudo" component={Ep3} durationInFrames={DURACAO_QUADROS3} fps={FPS} width={1080} height={1920} defaultProps={{ semAudio: true }} />
    <Composition id="CapaDavi" component={Capa3} durationInFrames={DURACAO_QUADROS3} fps={FPS} width={720} height={1280} />
    <Composition id="Perf" component={Perf} durationInFrames={60} fps={FPS} width={1920} height={1080} />
    <Composition id="Ceu" component={Ceu4} durationInFrames={DURACAO_QUADROS4} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="CeuMudo" component={Ceu4} durationInFrames={DURACAO_QUADROS4} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="CapaCeu" component={CapaCeu} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaDiabo" component={Capa5} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaDiaboVertical" component={Capa5} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="CapaCeuVertical" component={CapaCeu} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="CorteCeu" component={CorteCeu} durationInFrames={DURACAO_CORTE} fps={30} width={1080} height={1920} defaultProps={{ semAudio: false }} />
    <Composition id="CorteCeuMudo" component={CorteCeu} durationInFrames={DURACAO_CORTE} fps={30} width={1080} height={1920} defaultProps={{ semAudio: true }} />
    <Composition id="Teste5" component={Teste5} durationInFrames={QUADROS5} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="Teste5Mudo" component={Teste5} durationInFrames={QUADROS5} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="Fundos4" component={Fundos4} durationInFrames={FUNDOS4.length} fps={30} width={1920} height={1080} />
    <Composition id="Diabo" component={Ep5} durationInFrames={QUADROS_EP5} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="DiaboMudo" component={Ep5} durationInFrames={QUADROS_EP5} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="Fundos5" component={Fundos5} durationInFrames={NOMES5.length} fps={30} width={1920} height={1080} defaultProps={{ nomes: NOMES5 }} />
    <Composition id="CapaMiguel" component={Capa6} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaMiguelVertical" component={Capa6} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="Juizo" component={Ep7} durationInFrames={QUADROS_EP7} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="JuizoMudo" component={Ep7} durationInFrames={QUADROS_EP7} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="CapaJuizo" component={Capa7} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaJuizoVertical" component={Capa7} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="DeusNaoPode" component={Ep8} durationInFrames={QUADROS_EP8} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="DeusNaoPodeMudo" component={Ep8} durationInFrames={QUADROS_EP8} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="CapaDeusNaoPode" component={Capa8} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaDeusNaoPodeVertical" component={Capa8} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="Miguel" component={Ep6} durationInFrames={QUADROS_EP6} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="MiguelMudo" component={Ep6} durationInFrames={QUADROS_EP6} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="Elenco6" component={Elenco6} durationInFrames={3} fps={30} width={1920} height={1080} />
    <Composition id="NaoTenhaMedo" component={Ep9} durationInFrames={QUADROS_EP9} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="NaoTenhaMedoMudo" component={Ep9} durationInFrames={QUADROS_EP9} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="CapaNaoTenhaMedo" component={Capa9} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaNaoTenhaMedoVertical" component={Capa9} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="OracaoNaoOuve" component={Ep10} durationInFrames={QUADROS_EP10} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="OracaoNaoOuveMudo" component={Ep10} durationInFrames={QUADROS_EP10} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="CapaOracaoNaoOuve" component={Capa10} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaOracaoNaoOuveVertical" component={Capa10} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="Frases16" component={Ep16} durationInFrames={QUADROS_EP16} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="Tentacao17" component={Ep17} durationInFrames={QUADROS_EP17} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="Tentacao17Mudo" component={Ep17} durationInFrames={QUADROS_EP17} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    {FOLHAS17.map((f) => <Composition key={f.id} id={f.id} component={f.C} durationInFrames={f.quadros ?? 1} fps={30} width={1920} height={1080} />)}
    <Composition id="Frases16Mudo" component={Ep16} durationInFrames={QUADROS_EP16} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="CapaFrases16" component={Capa16} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaFrases16Vertical" component={Capa16} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="CapaTentacao17" component={Capa17} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaTentacao17Vertical" component={Capa17} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="PrayersEn" component={Ep10En} durationInFrames={QUADROS_EP10EN} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="PrayersEnMudo" component={Ep10En} durationInFrames={QUADROS_EP10EN} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="CapaPrayersEn" component={Capa10En} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaPrayersEnVertical" component={Capa10En} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="DeusOdeia" component={Ep11} durationInFrames={QUADROS_EP11} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="DeusOdeiaMudo" component={Ep11} durationInFrames={QUADROS_EP11} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="CapaDeusOdeia" component={Capa11} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaDeusOdeiaVertical" component={Capa11} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="JesusBravo" component={Ep12} durationInFrames={QUADROS_EP12} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="JesusBravoMudo" component={Ep12} durationInFrames={QUADROS_EP12} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="CapaJesusBravo" component={Capa12} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaJesusBravoVertical" component={Capa12} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="DeusNaoRespondeu" component={Ep13} durationInFrames={QUADROS_EP13} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="DeusNaoRespondeuMudo" component={Ep13} durationInFrames={QUADROS_EP13} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="CapaDeusNaoRespondeu" component={Capa13} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaDeusNaoRespondeuVertical" component={Capa13} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="Fundos13" component={Fundos13} durationInFrames={NOMES13.length} fps={30} width={1920} height={1080} defaultProps={{ nomes: NOMES13 }} />
    <Composition id="Fundos9" component={Fundos9} durationInFrames={NOMES9.length} fps={30} width={1920} height={1080} defaultProps={{ nomes: NOMES9 }} />
    <Composition id="Fundos8" component={Fundos8} durationInFrames={NOMES8.length} fps={30} width={1920} height={1080} defaultProps={{ nomes: NOMES8 }} />
    <Composition id="Fundos7" component={Fundos7} durationInFrames={NOMES7.length} fps={30} width={1920} height={1080} defaultProps={{ nomes: NOMES7 }} />
    <Composition id="Fundos6" component={Fundos6} durationInFrames={NOMES6.length} fps={30} width={1920} height={1080} defaultProps={{ nomes: NOMES6 }} />
    <Composition id="Trombetas" component={Ep14} durationInFrames={QUADROS_EP14} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="TrombetasMudo" component={Ep14} durationInFrames={QUADROS_EP14} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="Fundos14" component={Fundos14} durationInFrames={NOMES14.length} fps={30} width={1920} height={1080} defaultProps={{ nomes: NOMES14 }} />
    <Composition id="CapaTrombetas" component={Capa14} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="Lagrimas" component={Ep15} durationInFrames={QUADROS_EP15} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="LagrimasMudo" component={Ep15} durationInFrames={QUADROS_EP15} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="Fundos15" component={Fundos15} durationInFrames={NOMES15.length} fps={30} width={1920} height={1080} defaultProps={{ nomes: NOMES15 }} />
    <Composition id="CapaTrombetasVertical" component={Capa14} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="CapaLagrimas" component={Capa15} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaLagrimasVertical" component={Capa15} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="PorQueTres" component={PorQueTres11} durationInFrames={QUADROS_CURTO11} fps={30} width={1080} height={1920} defaultProps={{ semAudio: false }} />
    <Composition id="CapaPorQueTres" component={CapaCurto11} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="PorQueTresMudo" component={PorQueTres11} durationInFrames={QUADROS_CURTO11} fps={30} width={1080} height={1920} defaultProps={{ semAudio: true }} />
    <Composition id="Matusalem" component={Matusalem10} durationInFrames={QUADROS_CURTO10} fps={30} width={1080} height={1920} defaultProps={{ semAudio: false }} />
    <Composition id="MatusalemMudo" component={Matusalem10} durationInFrames={QUADROS_CURTO10} fps={30} width={1080} height={1920} defaultProps={{ semAudio: true }} />
    <Composition id="CapaMatusalem" component={CapaMatusalem10} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="CortarPessoas" component={Curto1} durationInFrames={QUADROS_CURTO1} fps={30} width={1080} height={1920} defaultProps={{ semAudio: false }} />
    <Composition id="CortarPessoasMudo" component={Curto1} durationInFrames={QUADROS_CURTO1} fps={30} width={1080} height={1920} defaultProps={{ semAudio: true }} />
    <Composition id="CapaCortarPessoas" component={CapaCurto1} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="FrasesCasamento" component={Curto2} durationInFrames={QUADROS_CURTO2} fps={30} width={1080} height={1920} defaultProps={{ semAudio: false }} />
    <Composition id="FrasesCasamentoMudo" component={Curto2} durationInFrames={QUADROS_CURTO2} fps={30} width={1080} height={1920} defaultProps={{ semAudio: true }} />
    <Composition id="CapaFrasesCasamento" component={CapaCurto2} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="TresOracoes" component={Curto3} durationInFrames={QUADROS_CURTO3} fps={30} width={1080} height={1920} defaultProps={{ semAudio: false }} />
    <Composition id="TresOracoesMudo" component={Curto3} durationInFrames={QUADROS_CURTO3} fps={30} width={1080} height={1920} defaultProps={{ semAudio: true }} />
    <Composition id="CapaTresOracoes" component={CapaCurto3} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="Salmo91" component={Curto4} durationInFrames={QUADROS_CURTO4} fps={30} width={1080} height={1920} defaultProps={{ semAudio: false }} />
    <Composition id="Salmo91Mudo" component={Curto4} durationInFrames={QUADROS_CURTO4} fps={30} width={1080} height={1920} defaultProps={{ semAudio: true }} />
    <Composition id="CapaSalmo91" component={CapaCurto4} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="TerceiroNaCama" component={Curto5} durationInFrames={QUADROS_CURTO5} fps={30} width={1080} height={1920} defaultProps={{ semAudio: false }} />
    <Composition id="TerceiroNaCamaMudo" component={Curto5} durationInFrames={QUADROS_CURTO5} fps={30} width={1080} height={1920} defaultProps={{ semAudio: true }} />
    <Composition id="CapaTerceiroNaCama" component={CapaCurto5} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="AnjoNaCasa" component={Curto6} durationInFrames={QUADROS_CURTO6} fps={30} width={1080} height={1920} defaultProps={{ semAudio: false }} />
    <Composition id="AnjoNaCasaMudo" component={Curto6} durationInFrames={QUADROS_CURTO6} fps={30} width={1080} height={1920} defaultProps={{ semAudio: true }} />
    <Composition id="CapaAnjoNaCasa" component={CapaCurto6} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="CastigoDeDeus" component={Curto7} durationInFrames={QUADROS_CURTO7} fps={30} width={1080} height={1920} defaultProps={{ semAudio: false }} />
    <Composition id="CastigoDeDeusMudo" component={Curto7} durationInFrames={QUADROS_CURTO7} fps={30} width={1080} height={1920} defaultProps={{ semAudio: true }} />
    <Composition id="CapaCastigoDeDeus" component={CapaCurto7} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="OracaoRapida" component={Curto8} durationInFrames={QUADROS_CURTO8} fps={30} width={1080} height={1920} defaultProps={{ semAudio: false }} />
    <Composition id="OracaoRapidaMudo" component={Curto8} durationInFrames={QUADROS_CURTO8} fps={30} width={1080} height={1920} defaultProps={{ semAudio: true }} />
    <Composition id="CapaOracaoRapida" component={CapaCurto8} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="OracaoRapidaB" component={Curto8B} durationInFrames={QUADROS_CURTO8} fps={30} width={1080} height={1920} defaultProps={{ semAudio: false }} />
    <Composition id="OracaoRapidaBMudo" component={Curto8B} durationInFrames={QUADROS_CURTO8} fps={30} width={1080} height={1920} defaultProps={{ semAudio: true }} />
    <Composition id="CapaOracaoRapidaB" component={CapaCurto8B} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="Portas" component={Curto9} durationInFrames={QUADROS_CURTO9} fps={30} width={1080} height={1920} defaultProps={{ semAudio: false }} />
    <Composition id="PortasMudo" component={Curto9} durationInFrames={QUADROS_CURTO9} fps={30} width={1080} height={1920} defaultProps={{ semAudio: true }} />
    <Composition id="CapaPortas" component={CapaCurto9} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="Sonhos19" component={Sonhos19} durationInFrames={QUADROS_EP19} fps={30} width={1080} height={1920} defaultProps={{ semAudio: false }} />
    <Composition id="Sonhos19Mudo" component={Sonhos19} durationInFrames={QUADROS_EP19} fps={30} width={1080} height={1920} defaultProps={{ semAudio: true }} />
    <Composition id="CapaSonhos19" component={CapaSonhos19} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="Maldicao20" component={Maldicao20} durationInFrames={QUADROS_EP20} fps={30} width={1080} height={1920} defaultProps={{ semAudio: false }} />
    <Composition id="Maldicao20Mudo" component={Maldicao20} durationInFrames={QUADROS_EP20} fps={30} width={1080} height={1920} defaultProps={{ semAudio: true }} />
    <Composition id="CapaMaldicao20" component={CapaMaldicao20} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="Anjo21" component={Anjo21} durationInFrames={QUADROS_EP21} fps={30} width={1080} height={1920} defaultProps={{ semAudio: false }} />
    <Composition id="Anjo21Mudo" component={Anjo21} durationInFrames={QUADROS_EP21} fps={30} width={1080} height={1920} defaultProps={{ semAudio: true }} />
    <Composition id="CapaAnjo21" component={CapaAnjo21} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="StorySite1" component={Story1} durationInFrames={quadrosStory("S1")} fps={30} width={1080} height={1920} />
    <Composition id="StorySite2" component={Story2} durationInFrames={quadrosStory("S2")} fps={30} width={1080} height={1920} />
    <Composition id="StorySite3" component={Story3} durationInFrames={quadrosStory("S3")} fps={30} width={1080} height={1920} />
    <Composition id="StorySite4" component={Story4} durationInFrames={quadrosStory("S4")} fps={30} width={1080} height={1920} />
    <Composition id="StorySite5" component={Story5} durationInFrames={quadrosStory("S5")} fps={30} width={1080} height={1920} />
    <Composition id="StorySiteUnico" component={StorySiteUnicoComSom} durationInFrames={quadrosStoryUnico} fps={30} width={1080} height={1920} />
    <Composition id="StoryEuQuero" component={StoryEuQuero} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="StorySiteUnicoMudo" component={StorySiteUnico} durationInFrames={quadrosStoryUnico} fps={30} width={1080} height={1920} />
    <Composition id="Nunca18" component={Ep18} durationInFrames={QUADROS_EP18} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="Nunca18Mudo" component={Ep18} durationInFrames={QUADROS_EP18} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="CapaNunca18" component={Capa18} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaNunca18Vertical" component={Capa18} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="Oferta22" component={Ep22} durationInFrames={QUADROS_EP22} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="Oferta22Mudo" component={Ep22} durationInFrames={QUADROS_EP22} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="CapaOferta22" component={Capa22} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaOferta22Vertical" component={Capa22} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="Mortos25" component={Ep25} durationInFrames={QUADROS_EP25} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="Mortos25Mudo" component={Ep25} durationInFrames={QUADROS_EP25} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="CapaMortos25" component={Capa25} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaMortos25Vertical" component={Capa25} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="Inferno26" component={Ep26} durationInFrames={QUADROS_EP26} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="Inferno26Mudo" component={Ep26} durationInFrames={QUADROS_EP26} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="CapaInferno26" component={Capa26} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaInferno26Vertical" component={Capa26} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="Ceu27" component={Ep27} durationInFrames={QUADROS_EP27} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="Ceu27Mudo" component={Ep27} durationInFrames={QUADROS_EP27} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="CapaCeu27" component={Capa27} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaCeu27Vertical" component={Capa27} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="Presepio28" component={Ep28} durationInFrames={QUADROS_EP28} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="Presepio28Mudo" component={Ep28} durationInFrames={QUADROS_EP28} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="CapaPresepio28" component={Capa28} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaPresepio28Vertical" component={Capa28} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="Nao29" component={Ep29} durationInFrames={QUADROS_EP29} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="Nao29Mudo" component={Ep29} durationInFrames={QUADROS_EP29} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="CapaNao29" component={Capa29} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaNao29Vertical" component={Capa29} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="Diabo30" component={Ep30} durationInFrames={QUADROS_EP30} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="Diabo30Mudo" component={Ep30} durationInFrames={QUADROS_EP30} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="CapaDiabo30" component={Capa30} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaDiabo30Vertical" component={Capa30} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="Livros31" component={Ep31} durationInFrames={QUADROS_EP31} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="Livros31Mudo" component={Ep31} durationInFrames={QUADROS_EP31} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="CapaLivros31" component={Capa31} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaLivros31Vertical" component={Capa31} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="Levar34" component={Ep34} durationInFrames={QUADROS_EP34} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="Levar34Mudo" component={Ep34} durationInFrames={QUADROS_EP34} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="CapaLevar34" component={Capa34} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaLevar34Vertical" component={Capa34} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="Jesus35" component={Ep35} durationInFrames={QUADROS_EP35} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="Jesus35Mudo" component={Ep35} durationInFrames={QUADROS_EP35} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="CapaJesus35" component={Capa35} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaJesus35Vertical" component={Capa35} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="Prometeu36" component={Ep36} durationInFrames={QUADROS_EP36} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="Prometeu36Mudo" component={Ep36} durationInFrames={QUADROS_EP36} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="CapaPrometeu36" component={Capa36} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaPrometeu36Vertical" component={Capa36} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="Perguntas37" component={Ep37} durationInFrames={QUADROS_EP37} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="Perguntas37Mudo" component={Ep37} durationInFrames={QUADROS_EP37} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="CapaPerguntas37" component={Capa37} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaPerguntas37Vertical" component={Capa37} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="Mulheres38" component={Ep38} durationInFrames={QUADROS_EP38} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="Mulheres38Mudo" component={Ep38} durationInFrames={QUADROS_EP38} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="CapaMulheres38" component={Capa38} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaMulheres38Vertical" component={Capa38} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="Escolhidos39" component={Ep39} durationInFrames={QUADROS_EP39} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="Hoje40" component={Ep40} durationInFrames={QUADROS_EP40} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="Parou41" component={Ep41} durationInFrames={QUADROS_EP41} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="Escolhidos39Mudo" component={Ep39} durationInFrames={QUADROS_EP39} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="Hoje40Mudo" component={Ep40} durationInFrames={QUADROS_EP40} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="Parou41Mudo" component={Ep41} durationInFrames={QUADROS_EP41} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="Tatuagem44" component={Ep44} durationInFrames={QUADROS_EP44} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="Tatuagem44Mudo" component={Ep44} durationInFrames={QUADROS_EP44} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="CapaTatuagem44" component={Capa44Img} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaTatuagem44Vertical" component={Capa44Img} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="CapaEscolhidos39" component={Capa39} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaHoje40" component={Capa40} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaParou41" component={Capa41} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaEscolhidos39Vertical" component={Capa39} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="CapaHoje40Vertical" component={Capa40} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="CapaParou41Vertical" component={Capa41} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="Diabo33" component={Ep33} durationInFrames={QUADROS_EP33} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="Diabo33Mudo" component={Ep33} durationInFrames={QUADROS_EP33} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="CapaDiabo33" component={Capa33} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaDiabo33Vertical" component={Capa33} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="Jesus32" component={Ep32} durationInFrames={QUADROS_EP32} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="Jesus32Mudo" component={Ep32} durationInFrames={QUADROS_EP32} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="CapaJesus32" component={Capa32} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaJesus32Vertical" component={Capa32} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="Pecado23" component={Ep23} durationInFrames={QUADROS_EP23} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
    <Composition id="Pecado23Mudo" component={Ep23} durationInFrames={QUADROS_EP23} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
    <Composition id="CapaPecado23" component={Capa23} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaPecado23Vertical" component={Capa23} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="Ajudar24" component={Ep24} durationInFrames={QUADROS_EP24} fps={30} width={1920} height={1080} defaultProps={{ mudo: false }} />
    <Composition id="CapaAjudar24" component={Capa24} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaAjudar24Vertical" component={Capa24} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
    <Composition id="FolhaTerno18" component={FolhaTerno18} durationInFrames={2} fps={30} width={1920} height={1080} />
    <Composition id="TesteV2" component={TesteV2} durationInFrames={FOLHAS_V2} fps={30} width={1920} height={1080} />
    <Composition id="Elenco4" component={Elenco4} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="Elenco" component={Elenco} durationInFrames={1} fps={FPS} width={1920} height={1080} />
    <Composition id="ElencoDG" component={ElencoDG} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="DGSet" component={DGSet} durationInFrames={300} fps={30} width={1080} height={1920} />
  </>
);
