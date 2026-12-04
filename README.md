# Nathan Noetzold: aulas de Inglês e Português

Landing page em React + TypeScript (Vite) para as aulas particulares do Nathan.

- **Switch no topo**: alterna entre *Aulas de Inglês* (para quem fala português) e *Aulas de Português* (para estrangeiros).
- **Idioma dos textos**: detectado pelo idioma do dispositivo (PT ou EN), com seletor manual. Links diretos: `?lang=en&curso=portugues`.
- Preço, moeda, validade e contatos ficam em [`src/config.ts`](src/config.ts). Os textos ficam em [`src/i18n/textos.ts`](src/i18n/textos.ts).

```bash
npm install
npm run dev
```

O deploy no GitHub Pages roda sozinho a cada push na `main` (`.github/workflows/deploy.yml`).
