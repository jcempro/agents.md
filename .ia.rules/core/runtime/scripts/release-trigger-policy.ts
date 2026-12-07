// Autor: JeanCarloEM.com
// Site do Autor: https://jeancarloem.com
// Repositorio: https://github.com/jcempro/agents.md
// Licenca: Mozilla Public License 2.0
// Site da Licenca: https://www.mozilla.org/MPL/2.0/
// Resumo da Licenca: uso, copia, modificacao e distribuicao permitidos conforme os termos da MPL-2.0.
// Disclaimer: fornecido AS IS, sem garantias de qualquer tipo.

/** Executa resolveExistingReleaseTrigger no fluxo deste módulo; centraliza contrato reutilizável e preserva validações do chamador. */
function resolveExistingReleaseTrigger(existingVersion, requestedVersion, published) {
  if (existingVersion === requestedVersion) {
    return "preserve";
  }
  return published ? "replace" : "conflict";
}

/** Confirma no GitHub que os dois arquivos esperados terminaram o upload. */
function assertReleaseAssets(version, assets, code = "ASSETS_RELEASE_INCOMPLETOS") {
  for (const name of [`agents-v${version}.zip`, "release-note.txt"]) {
    if (!Array.isArray(assets) || !assets.some((asset) => asset.name === name && asset.size > 0 && String(asset.state).toLowerCase() === "uploaded")) {
      throw new Error(`${code}:${name}`);
    }
  }
}

module.exports = { assertReleaseAssets, resolveExistingReleaseTrigger };
