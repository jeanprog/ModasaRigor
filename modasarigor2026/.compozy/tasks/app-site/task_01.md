---
status: completed
title: Definir escopo inicial do site
type: frontend
complexity: low
dependencies: []
---

# Definir escopo inicial do site

Substituir o placeholder do workflow `app-site` por documentação de produto e técnica que descreva o escopo inicial do site, alinhada ao código existente no repositório.

## Critérios de aceite

- [x] Existe `_prd.md` com objetivo, público, escopo dentro/fora e notas de evolução.
- [x] Existe `_techspec.md` com stack, estrutura, tabela de rotas e comandos de verificação.
- [x] Existe `_tasks.md` como índice mestre com o status desta tarefa.
- [x] Conteúdo dos documentos condiz com `src/app/router/AppRoutes.tsx` e `package.json` (sem inventar rotas ou ferramentas inexistentes).

## Notas

- `AGENTS.md` e `CLAUDE.md` na raiz do repositório não foram encontrados; orientações do projeto podem ser adicionadas depois.
## Validação

- [x] `npm run lint` — sem erros
- [x] `npm run build` — conclui com sucesso
