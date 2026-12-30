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
| `pnpm api:types`    | Actualizar los tipos de la API             |

## Commits

[husky](https://typicode.github.io/husky/) revisa cada commit: ESLint y Prettier sobre los archivos preparados, y el mensaje con commitlint (Conventional Commits, en inglés y en una sola línea).

## Tema claro y oscuro

Es claro entre la salida y la puesta del sol en Ciudad de México, y oscuro el resto del día. El botón de tema manda solo hasta el siguiente cambio o hasta cerrar el navegador.

## Conexión con la API

La web llama a la API de `stratos-backend` directamente desde el navegador. En local espera encontrarla en `http://localhost:3001`; para usar otra, copia `.env.example` como `.env.local`.

- **Llamadas:** todas pasan por `src/lib/api.ts`, que envía las cookies, renueva la sesión vencida y convierte los errores en `ApiError`.
- **Tipos:** `src/lib/api-types.ts` se genera de la documentación de la API. Con la API encendida, `pnpm api:types` lo actualiza.
- **Sesión:** está en cookies que solo ve la API, así que las páginas de `/dashboard` se protegen en el navegador (`SessionProvider`) y los datos, en la API.
- **Tests de navegador:** no necesitan la API; `fakeApi` (`e2e/helpers.ts`) responde por ella.

Las secciones del dashboard que faltan por construir usan `SectionPlaceholder`.

## Despliegue

`compose.prod.yaml` levanta la web en Docker, detrás del Caddy de `stratos-backend`. Los pasos están al inicio del archivo.
