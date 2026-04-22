# Tech spec — app-site (Modas a Rigor)

## Stack

| Camada | Tecnologia |
|--------|------------|
| Runtime / build | Vite 8, TypeScript |
| UI | React 19, Tailwind CSS 4 (`@tailwindcss/vite`) |
| Roteamento | `react-router-dom` 7 (`BrowserRouter`, rotas aninhadas) |

## Estrutura de pastas (alto nível)

- `src/app/router/` — definição de rotas (`AppRoutes.tsx`).
- `src/features/<feature>/` — páginas e componentes por domínio (home, booking, history, collections, design-system).
- `src/shared/` — layout (`AppShell`, `BottomNav`), ícones, componentes reutilizáveis.

## Rotas (path → feature)

| Path | Página |
|------|--------|
| `/` | Home |
| `/agendamento` | Agendamento |
| `/nossa-historia` | História |
| `/colecoes` | Coleções |
| `/design-system` | Design system (referência dev) |

## Convenções

- Import alias `@/` apontando para `src/` (configurado no Vite/TS).
- Componentes de feature podem usar sufixo `.page.tsx` para a rota e `.component.tsx` para UI interna (padrão atual do repositório).

## Verificação local

```bash
npm run lint
npm run build
```

Não há script `test` definido no `package.json`; validação automática atual = lint + build TypeScript + bundle Vite.

## ADRs

Nenhum ADR neste diretório ainda. Adicionar `adrs/` quando houver decisões arquiteturais formais a registrar.
