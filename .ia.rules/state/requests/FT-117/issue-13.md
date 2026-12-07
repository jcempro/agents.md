# Distribuição gerenciada inconsistente bloqueia validação global de consumidores

https://github.com/jcempro/agents.md/issues/13

## Contexto

Em um repositório consumidor atualizado para `release:v0.1.14-rc5`, a implementação da FT-030 foi concluída e testada, mas a validação global fica bloqueada por inconsistências nos artefatos de governança distribuídos.

Este relato é sobre a distribuição gerenciada; não solicita alteração no repositório consumidor.

## Falhas reproduzíveis

1. O manifesto distribuído exige bridges legados ausentes:
   - `scripts/.agents/autoupdate.ts`
   - `scripts/.agents/autoupdate.js`

   Consequência ao executar a suíte oficial no consumidor:

   ```
   GOVERNANCA_INSTALADA_INCOMPLETA:scripts/.agents/autoupdate.ts
   ```

2. As rotas oficiais não conseguem reparar a instalação:
   - `npm run update:agents -- --check` informa que o consumidor está em `release:v0.1.14-rc5`;
   - `npm run update:agents -- --dry-run --force` não projeta mudanças;
   - `npm run agent:doctor` retorna `DOCTOR_OK`;
   - `npm run agent:repair` falha com `MANIFESTO_FONTE_AUSENTE`.

3. Os publicadores gerenciados de release não contêm a validação `ASSETS_RELEASE_INCOMPLETOS` exigida pela regressão instalada. A suíte direta do consumidor chega a **169/170**; a única falha é essa validação de asset de governança.

4. Uma transição oficial de TODO remove o cabeçalho perene de governança da projeção raiz, deixando `TODO.ia.md` inválido para sincronização até que o cabeçalho seja restaurado. O consumidor não pode corrigir manualmente o gerador gerenciado.

## Resultado esperado

A distribuição upstream deve ser autoconsistente:

- todo destino exigido pelo manifesto deve ser entregue ou removido do manifesto pela fonte canônica;
- `update:agents`, `doctor` e `repair` devem convergir para o mesmo estado reparável;
- os publicadores distribuídos devem preservar a validação de assets exigida pela regressão;
- a transição oficial de estado deve preservar a seção perene da projeção `TODO.ia.md`.

## Impacto

O consumidor não pode resolver esses itens localmente sem alterar artefatos gerenciados e divergir da autoridade upstream. A FT-030 permaneceu marcada como `implementada_validacao_global_bloqueada`, com testes focados **29/29**, build e validação de distribuição aprovados.

Commit material do consumidor: `916a5103219e7642295bb38d27b021aa54035c86`
Rastreabilidade correlata: `b895701`

https://github.com/jcempro/agents.md/issues/13#issuecomment-5815967826

Alta recomendação técnica: a proposta demonstra lacuna reproduzível, benefício amplo e critérios de aceite verificáveis; requer decisão manual do mantenedor. Motivo: a lacuna é reproduzível, reutilizável e possui evidências suficientes.

<!-- agents-inbox:b21f475fbe6c3131 -->

https://github.com/jcempro/agents.md/issues/13#issuecomment-7472495939

Reproduzido em 07/12/2026 no consumidor JeanCarloEM/gpt-localworker. O atualizador oficial executado com `npm run update:agents -- --check` informou `release:v0.1.15-rc2` e nenhuma alteração normativa. O manifesto local exige `scripts/.agents/autoupdate.ts`, mas o checkout contém somente `scripts/.agents/update-agents.ts` nessa pasta. `npm test` para no verificador oficial com `GOVERNANCA_INSTALADA_INCOMPLETA:scripts/.agents/autoupdate.ts`.

A suíte da integração, a migração em PowerShell 5.1 e a instalação e atualização em perfil temporário passaram separadamente. O consumidor fixa e verifica os cinco recursos de papéis. A correção esperada continua sendo fazer a distribuição, o manifesto e o atualizador convergirem para um estado validável. [Commit do consumidor](https://github.com/JeanCarloEM/gpt-localworker/commit/c0a6734245efddf70df182a9e8d9f61f504a3be3).

