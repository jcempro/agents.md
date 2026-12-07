# FT-115 — correção transacional do atualizador

Baseline original e último conteúdo aprovado: `4ebbefbecd9096b2faa06d44aec9afe1357a92ab`, `dev`, `origin/dev`, árvore limpa. Origem: `../../requests/FT-115/request.md`. Remoto: `jcempro/agents.md`.

Diagnóstico: `fsutil hardlink list .ia.rules/agents.inc.md` comprovou nove aliases de snapshots `.trunk/tmp/trunk/*` do arquivo ativo. A guarda recusa `nlink>1`; `applyTransactionalChange` escreve diretamente no inode e rollback copia sobre ele. Permitir essa escrita alteraria os snapshots. `--force` não concede autoridade adicional. Consulta oficial `--check` alcançou runtime da release e retornou código 2 (divergência); tentativa sandbox anterior falhou por DNS.

Fluxo reduzido de reparo: restaurar contratos já vigentes (RCF §§0.0 e 0.0.5, linhas 41, 137, 187; AU-3, CT-8/11), sem nova capacidade normativa, sem reclassificar snapshots como editáveis e sem alterar a guarda geral. Autorização humana abrange fix e release. Nenhuma fase normativa comportamental nova é necessária.

Plano antes de efeitos:
1. Implementar em `src/.ia.rules/core/runtime/scripts/update-agents.ts` uma substituição por arquivo temporário exclusivo no mesmo diretório e rename, validando fronteira antes e depois da preparação. Aplicar ao plano, lock, rollback e superfícies de atualização correlatas. Leitura de hardlink e substituição da entrada local não escrevem no inode compartilhado. Recusar symlink de escape, nested repo e caminhos externos; nenhuma alternativa com truncamento ou unlink após falha de rename.
2. Cobrir em `test/autoupdate.test.js` reprodução real com hardlink para alias fora da raiz-alvo e snapshot local; alias preservado, modo preservado, lock por último, idempotência, falha de rename, rollback e limpeza. Manter testes negativos da guarda. Gerar derivados oficiais; executar testes e verificações do produto. Mudanças limitadas ao runtime, teste e derivados. Alternativas rejeitadas: `--force` neutralizar guarda; editar snapshots; desfazer links manualmente como solução permanente; modificar guarda genérica.
3. Commit/push material; sincronizar somente sentenças causais pela API oficial. Registrar evidências e aprovação em controle próprio. Publicar `0.1.15-rc1` pelo comando oficial, preservando release `0.1.15`. Adoção exclusivamente por `update:agents -- --force`; validar resultado real, versão, aliases e Git.
4. Encerrar somente após release, atualização e árvore limpa/local=remoto; remover este checkpoint no commit final.

Riscos: rename bloqueado no Windows, modo de arquivo, falha após primeira troca e adulteração concorrente. Aceite exige diagnóstico fechado e restauração de bytes, sem propagação a aliases. Limite: não promete exclusão absoluta de corrida contra processo externo adversarial. Recuperação usa cópia privada e a mesma troca segura. Sem dependência nova e sem mudança de CLI/schema. Otimização: corrigir a unidade transacional existente, sem novo comando, nó normativo ou carga de contexto distribuída.

Estado: controle inicial; produto ainda não alterado. Próximo: implementar, regenerar e validar.

Achado durante implementação: `syncActiveRuntime` do builder também aceita hardlinks e escreve/copia sobre o inode compartilhado. A correção comum fica em `repository-boundary.ts`, reutilizada pelo atualizador e pela sincronização do builder; a guarda padrão permanece restritiva. Bootstrap cíclico mínimo autorizado pelo pedido de fix: transpilar somente esses runtimes pelas mesmas opções/banner do builder e substituir suas entradas atomicamente antes de executar o build oficial; runtime ativo antigo ainda não conhece a correção. Não editar norma ativa manualmente. Aceite adicional: build não altera aliases e nenhuma dependência nova.
