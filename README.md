# Portfolio — David Fernandes

Portfólio pessoal bilíngue (pt-BR / en-US) feito com Next.js (App Router).

## Stack

- **Next.js 16** (Turbopack, React Compiler) + **React 19**
- **Tailwind CSS 4** — design tokens (cores, fontes, animações) em `src/app/globals.css`
- **motion** — animações de entrada, título do hero e indicador da navegação
- **next-themes** — tema claro/escuro (segue o sistema por padrão) via `data-theme`
- **Headless UI** — menu mobile e modal de projetos
- **Resend** — envio do formulário de contato (Server Action)
- **lucide-react** — ícones · **Biome** — lint + format

## Scripts

```bash
pnpm dev      # servidor de desenvolvimento
pnpm build    # build de produção
pnpm start    # serve o build
pnpm lint     # biome check
pnpm format   # biome format --write
```

## Formulário de contato

Copie `.env.example` para `.env.local` e preencha `RESEND_API_KEY` (crie em [resend.com](https://resend.com)).
Sem a chave, o formulário mostra um aviso e um link `mailto:` como alternativa.
O remetente padrão (`onboarding@resend.dev`) só entrega para o e-mail da sua conta Resend;
para enviar a outro endereço, verifique um domínio e defina `CONTACT_FROM_EMAIL`.

## Estrutura

```
src/
├── app/[lang]/          # layout, página e Server Action do contato (por idioma)
├── proxy.ts             # redireciona "/" para o idioma preferido do navegador
├── components/
│   ├── header/ home/ about/ projects/ contact/ footer/   # uma pasta por seção
│   ├── motion/          # Reveal, Stagger, SplitText, Marquee
│   └── ui/              # Eyebrow, SectionHeading, Button, Badge, ícones...
├── hooks/               # useActiveSection (scroll spy do header)
├── lib/                 # i18n.ts (idiomas) e site.ts (nome, e-mail, redes)
├── data/                # projects.json e tech.json
├── dictionaries/        # textos da interface em pt-BR e en-US
└── types/types.ts       # Project, Tech, Dictionary
```

### Conteúdo

- **Textos:** `src/dictionaries/*.json`. Em títulos, `*palavra*` vira o destaque em serif itálico.
  O tipo `Dictionary` é inferido de `pt-BR.json`, então chaves novas devem ir nos dois arquivos.
- **Projetos:** `src/data/projects.json` — `summary` aparece no card, `description` no modal;
  `featured: true` ocupa a largura toda; `status: "soon"` mostra o selo "Em breve".
- **Tecnologias:** `src/data/tech.json` — `category` agrupa na seção Ferramentas;
  `mono: true` inverte logos pretos no tema escuro.
- **Dados pessoais:** `src/lib/site.ts`.
