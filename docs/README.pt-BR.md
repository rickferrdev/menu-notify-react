# Menu Notify React

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=111111)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white)
![Status](https://img.shields.io/badge/status-projeto_de_estudos-zinc)

Menu Notify React é uma pequena interface de notificações criada apenas para estudos de React. O objetivo é praticar estrutura de componentes, props, renderização de dados estáticos, responsividade com Tailwind CSS e organização visual de uma interface simples.

Este não é um aplicativo de produção. É um projeto de aprendizado para experimentar React, TypeScript, Vite e Tailwind CSS.

## Funcionalidades

- Cards estáticos de notificação
- Componentes reutilizáveis `Card`, `Tags` e `Header`
- Layout responsivo com utilitários do Tailwind CSS
- Tags com quebra de linha para vários status ou categorias
- Interface escura focada em conteúdo simples de notificações

## Tecnologias

- React
- TypeScript
- Vite
- Tailwind CSS

## Como Rodar

Instale as dependências:

```bash
bun install
```

Rode o servidor de desenvolvimento:

```bash
bun run dev
```

Gere a build de produção:

```bash
bun run build
```

Visualize a build de produção:

```bash
bun run preview
```

## Objetivos de Estudo

- Entender como separar a interface em componentes React
- Praticar passagem de dados por props
- Preparar exemplos estáticos antes de renderizar dados com `.map()`
- Aprender padrões responsivos do Tailwind, como `w-full`, `max-w-*`, `sm:*`, `flex-wrap` e `gap-*`
- Melhorar hierarquia visual com espaçamento, bordas, tipografia e tags reutilizáveis

## Observações

O projeto é propositalmente simples. Novas funcionalidades devem ser adicionadas como etapas de estudo, como mapear dados de notificações, criar variantes de tags, adicionar datas ou marcar notificações como lidas.
