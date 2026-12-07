# Fonte humana — FT-115

Origem: chat associado a `D:\trampo\agents`. Solicitação e continuação preservadas abaixo. Escopo: correção do atualizador, adoção da governança e release `0.1.15-rc1`; autorização explícita para edição, commit, push e publicação. As diretrizes cumulativas de preservação, otimização cirúrgica e árvore limpa continuam aplicáveis.

> atualize a governança resolvendo cirugicamente problemas que existam e, se for o caso fazendo fix do produto cirurgico com publicação de novo release sob mesmo numero de versão para manter retrocompatibilidade adicionando `rc1` ao final:

```text
PS D:\trampo\agents> npm run update:agents -- --force

> agents-governance@0.1.15 update:agents
> npm run shared:update:agents -- --force

> agents-governance@0.1.15 shared:update:agents
> node -e "const c=require('child_process'),f=require('fs'),p=require('path'),a=process.argv.slice(1).map(v=>['check','dry-run','force','help'].includes(v)?'--'+v:v),m='.ia.rules/core/runtime/scripts/repo-tools.js',b='scripts/.agents/autoupdate.js',l='.agents/core/runtime/scripts/autoupdate.js',s=f.existsSync(m)?[m,'agent:autoupdate',...a]:f.existsSync(b)?[b,...a]:f.existsSync(l)?[l,...a]:null;if(!s)throw new Error('ATUALIZADOR_AGENTS_AUSENTE');const r=c.spawnSync(process.execPath,[p.resolve(s[0]),...s.slice(1)],{stdio:'inherit',windowsHide:true});if(r.error)throw r.error;process.exitCode=Number.isInteger(r.status)?r.status:1" -- --force

{"v":1,"command":"agent:autoupdate","status":"error","exit":1,"totalLines":2,"totalBytes":244,"shown":2,"truncated":false,"artifact":"","sha256":"ed35ee12db03dcd3a732f25e119088540f461594132b91e36de8c96fbed56437"}
{"code":"TO_IA_ERROR","level":"error","message":"C:\\Program Files\\nodejs\\node.exe D:\\trampo\\agents\\.ia.rules\\core\\runtime\\scripts\\autoupdate.js --force falhou: Falha ao atualizar governanca operacional: HARDLINK_NAO_AUTORIZADO:.ia.rules\\agents.inc.md"}
{"code":"TO_IA_ERROR","level":"error","message":"Runtime da release falhou com codigo 1."}
PS D:\trampo\agents>
```

Continuação humana: `continue.`
