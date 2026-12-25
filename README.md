# techzip-starter-web

Estrutura-modelo limpa de aplicação web em **TypeScript + React + Vite**, criada para acelerar novos projetos mantendo tipagem segura, validação explícita e testes automatizados.

## Estrutura sugerida

```text
src/
  components/   # Componentes reutilizáveis de interface
  features/     # Fluxos organizados por domínio de negócio
  lib/          # Validações (Zod), formatação e utilitários puros
  routes/       # Páginas e layouts
```

## O que este exemplo inclui

- **Esquema de validação com Zod** (`src/lib/projetoSchema.ts`) para formulário de contato comercial com dados fictícios.
- **Testes unitários com Vitest** (`src/lib/projetoSchema.test.ts`) garantindo regras de preenchimento.
- **TypeScript estrito** (`tsconfig.json`) evitando erros silenciosos em produção.

## Como rodar

```bash
npm install
npm run typecheck
npm test
```

## Sobre

Base pública de referência mantida por **Jhonatan Rykard** — [Tech Zip / Zip Gestão Dev](https://tech.zipgestao.com.br).

- Formulário rápido para projestos sob medida: [tech.zipgestao.com.br/briefing](https://tech.zipgestao.com.br/briefing)
- Instagram: [@zipgestao.dev](https://www.instagram.com/zipgestao.dev/)
