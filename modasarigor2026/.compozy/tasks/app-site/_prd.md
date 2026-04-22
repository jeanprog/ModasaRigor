# PRD — Site Modas a Rigor (app-site)

## Objetivo

Site institucional e de apoio à experiência da marca **Modas a Rigor**: apresentar a marca, coleções, história e permitir fluxo de agendamento, com UI consistente e base preparada para evolução de conteúdo.

## Público-alvo

- Clientes e prospects que buscam informações sobre a marca, coleções e contato/agendamento.
- Equipe interna que referencia o **design system** durante desenvolvimento.

## Escopo inicial (MVP documental)

### Dentro do escopo

- Navegação principal entre as rotas já existentes no repositório.
- Conteúdo e layout por feature conforme implementação atual (home, agendamento, história, coleções).
- Página **design-system** como referência visual e de componentes (ferramenta de desenvolvimento, pode permanecer oculta de menus públicos conforme decisão posterior).

### Fora do escopo (fases futuras)

- CMS ou back-office para edição de conteúdo sem deploy.
- Autenticação de usuários e áreas logadas.
- Integração real com calendário/pagamentos (agendamento pode permanecer como fluxo de UI até integração).
- Internacionalização (i18n) — português como idioma único no curto prazo, salvo decisão explícita.

## Métricas de sucesso (inicial)

- Build e lint do projeto passando em CI/local.
- Rotas principais acessíveis e shell de app consistente (header/navegação inferior conforme `AppShell`).

## Referências no repositório

- Rotas: `src/app/router/AppRoutes.tsx`
- Stack e scripts: `package.json`
