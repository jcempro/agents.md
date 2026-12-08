# Extensão local do construtor

Esta extensão rege somente a execução CURRENT/CONSUMED deste repositório, subordinada a `./AGENTS.md`; não altera nem adota a Norma SOURCE/DEVELOPED em `./src/`.

**Identidade fixada no RCF §0:** marca Axiotrel (também `agents.md`) rege este construtor; distinção expressa ou referência inequívoca a outro projeto ou arquivo específico prevalece.

- `.ia.rules/continue.ia` contém somente FT ativa ou tecnicamente concluída ainda pendente de validação do desenvolvedor; esta última permanece mínima e retomável. Após validação, a FT DEVE ser externalizada integralmente em histórico segmentado, indexada e removida do estado corrente e de sua projeção. Acumulação, retenção cerimonial ou rastreabilidade como justificativa para histórico monolítico são proibidas.
- Ao alterar metadados do projeto ou preparar qualquer release, aplicar o contrato do manifesto no RCF, em “Configuração, resolução e autonomia do consumidor”. Conferir a identidade do upstream no GitHub mesmo que `git remote -v` permaneça igual, reconciliar `package.json`, lockfile, política de atualização e links ativos, e comparar o resultado de `npm pack --dry-run --ignore-scripts --json` à seleção pública antes de publicar.
- Antes de aplicar regra homônima neste construtor, determinar arquivo, versão, papel, escopo e autoridade. `./AGENTS.md` e associados instalados regem a execução; `./src/AGENTS.md` e associados são produto futuro. Nenhuma diretiva atravessa essa fronteira por inferência, retroatividade ou compatibilização: a consumida NÃO limita nem regride a fonte, e a fonte NÃO rege antes de adoção formal.
- Edição futura NÃO PODE enfraquecer esses contratos sem decisão normativa explícita de igual ou maior autoridade.
