// entrada de TESTE só do módulo cenasQuarto (não depende dos outros módulos). Composição: Dev06-cenasQuarto (mudo).
// uso (na pasta video/): ENTRY=src/curtos/06-anjo-na-casa/dev/cenasQuarto.tsx node tools/stills.mjs Dev06-cenasQuarto <prefixo> <quadros> 0.5
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Montagem } from "../montagem";
import { QUADROS_CURTO6 } from "../comum";
import { PLANOS_QUARTO } from "../cenasQuarto";
const Comp: React.FC = () => <Montagem planos={PLANOS_QUARTO} semAudio />;
registerRoot(() => <Composition id="Dev06-cenasQuarto" component={Comp} durationInFrames={QUADROS_CURTO6} fps={30} width={1080} height={1920} />);
