// Autor: JeanCarloEM.com
// Site do Autor: https://jeancarloem.com
// Repositorio: https://github.com/jcempro/agents.md
// Licenca: Mozilla Public License 2.0
// Site da Licenca: https://www.mozilla.org/MPL/2.0/
// Resumo da Licenca: uso, copia, modificacao e distribuicao permitidos conforme os termos da MPL-2.0.
// Disclaimer: fornecido AS IS, sem garantias de qualquer tipo.
// Gerado de: src/.ia.rules/core/runtime/scripts/release-trigger-policy.ts; TypeScript 7.0.2 + esbuild 0.28.1; Node 24+.

function i(r,e,t){return r===e?"preserve":t?"replace":"conflict"}function s(r,e,t="ASSETS_RELEASE_INCOMPLETOS"){for(const o of[`agents-v${r}.zip`,"release-note.txt"])if(!Array.isArray(e)||!e.some(n=>n.name===o&&n.size>0&&String(n.state).toLowerCase()==="uploaded"))throw new Error(`${t}:${o}`)}module.exports={assertReleaseAssets:s,resolveExistingReleaseTrigger:i};
