# Stratos · Frontend web

Plataforma para consultar el consumo de agua, gas y energía.

## Requisitos

- Node.js 24
- pnpm 12

## Primeros pasos

```bash
pnpm install
pnpm exec playwright install chromium   # solo para los tests de navegador
pnpm dev                                # http://localhost:3000
```

## Comandos

| Comando             | Uso                                        |
| ------------------- | ------------------------------------------ |
| `pnpm dev`          | Servidor de desarrollo                     |
| `pnpm build`        | Build de producción                        |
| `pnpm lint`         | ESLint                                     |
| `pnpm typecheck`    | Revisión de tipos                          |
| `pnpm format`       | Aplicar formato                            |
| `pnpm format:check` | Comprobar formato                          |
| `pnpm test`         | Tests unitarios y de componentes           |
| `pnpm test:e2e`     | Tests de navegador (hace el build primero) |
| `pnpm check`        | Lint, tipos, formato y tests               |

## Commits

[husky](https://typicode.github.io/husky/) revisa cada commit: ESLint y Prettier sobre los archivos preparados, y el mensaje con commitlint (Conventional Commits, en inglés y en una sola línea).
