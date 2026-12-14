// entrada de TESTE só do módulo cenasPagina (não depende dos outros módulos compilarem). Composição: DevPagina (mudo).
// uso (na pasta video/): ENTRY=src/curtos/04-salmo-91/dev/cenasPagina.tsx node tools/stills.mjs DevPagina <prefixo> <quadros> 0.5
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Montagem } from "../montagem";
import { QUADROS_CURTO4 } from "../comum";
import { PLANOS_PAGINA } from "../cenasPagina";
const Comp: React.FC = () => <Montagem planos={PLANOS_PAGINA} semAudio />;
registerRoot(() => <Composition id="DevPagina" component={Comp} durationInFrames={QUADROS_CURTO4} fps={30} width={1080} height={1920} />);
