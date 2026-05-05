# Menu Notify React

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=111111)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white)
![Status](https://img.shields.io/badge/status-study_project-zinc)

Menu Notify React is a small notification interface built only for studying React. The goal is to practice component structure, props, static data rendering, responsive layout with Tailwind CSS, and a simple UI workflow.

This is not a production application. It is a learning project used to experiment with React, TypeScript, Vite, and Tailwind CSS.

## Features

- Static notification cards
- Reusable `Card`, `Tags`, and `Header` components
- Responsive layout with Tailwind CSS utilities
- Tag wrapping for multiple notification statuses
- Dark UI focused on simple notification content

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS

## Getting Started

Install dependencies:

```bash
bun install
```

Run the development server:

```bash
bun run dev
```

Create a production build:

```bash
bun run build
```

Preview the production build:

```bash
bun run preview
```

## Study Goals

- Understand how to split UI into React components
- Practice passing data through props
- Prepare static examples before rendering data with `.map()`
- Learn responsive Tailwind patterns such as `w-full`, `max-w-*`, `sm:*`, `flex-wrap`, and `gap-*`
- Improve visual hierarchy with spacing, borders, typography, and reusable tags

## Notes

The project is intentionally simple. New features should be added as learning steps, such as mapping notification data, creating tag variants, adding dates, or marking notifications as read.
