# Portfólio de Juan Victor

Site estático em português (`/`) e inglês (`/en/`), com 13 projetos que podem ser testados sem sair da página.

Feito com Next.js (exportação estática), React, TypeScript e CSS.

## Rodar

```bash
npm install
npm run dev
```

`npm run build` gera o site na pasta `out/`, pronta para o GitHub Pages ou a Vercel. Antes de publicar, rode também `npm run lint` e `npm run typecheck`.

## Onde editar

- `lib/projects.ts`: projetos, links e tecnologias
- `lib/content.ts`: textos, trajetória e contato nos dois idiomas
- `app/globals.css`: tipografia, layout e efeitos
- `public/shots/`: capturas dos projetos, de 480 a 1920 px de largura
- `public/dev/`: imagens da seção "Desenvolvendo atualmente"
