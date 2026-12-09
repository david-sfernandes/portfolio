# Portfolio — David Fernandes

Portfólio pessoal bilíngue (pt-BR / en-US) feito com Next.js (App Router).

## Stack

- **Next.js 16** (Turbopack, React Compiler) + **React 19**
- **Tailwind CSS 4** — tokens de cor em `src/app/globals.css`
- **motion** — animações de entrada dos cards
- **next-themes** — tema claro/escuro via `data-theme`
- **Headless UI** — menu de opções no mobile
- **lucide-react** — ícones
- **react-markdown** — textos dos dicionários aceitam Markdown (negrito etc.)
- **Biome** — lint + format

## Scripts

```bash
pnpm dev      # servidor de desenvolvimento
pnpm build    # build de produção
pnpm start    # serve o build
pnpm lint     # biome check
pnpm format   # biome format --write
```

## Estrutura

```
src/
├── app/[lang]/        # rota única por idioma (layout, page, carregamento dos dicionários)
├── proxy.ts           # redireciona "/" para o idioma preferido do navegador
├── components/        # uma pasta por seção (header, home, about, projects, contact)
├── data/              # projects.json e tech.json — conteúdo exibido nas seções
├── dictionaries/      # textos da interface em pt-BR e en-US
└── types/types.ts     # tipos compartilhados (Project, Dictionary)
public/
├── projects/          # capas dos projetos
└── tech/              # logos das tecnologias
```

### Conteúdo

- **Textos da interface:** `src/dictionaries/*.json`. O tipo `Dictionary` é inferido de `pt-BR.json`, então chaves novas devem ser adicionadas nos dois arquivos.
- **Projetos:** `src/data/projects.json` (nome e descrição em `pt`/`en`, imagem em `public/projects/`).
- **Tecnologias:** `src/data/tech.json` (logo em `public/tech/`).
