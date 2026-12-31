# syntax=docker/dockerfile:1

# Imagen de producción de la web, en tres etapas:
#   deps    -> instala dependencias
#   build   -> genera el servidor autónomo de Next (output: 'standalone')
#   runtime -> solo Node y ese servidor

FROM node:24-slim AS base
ENV PNPM_HOME=/pnpm
ENV PATH=$PNPM_HOME:$PATH
ENV NEXT_TELEMETRY_DISABLED=1
RUN corepack enable
WORKDIR /app

FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
# --ignore-scripts: evita el `prepare` de husky, que no aplica en la imagen.
RUN pnpm install --frozen-lockfile --ignore-scripts

FROM deps AS build
COPY next.config.ts tsconfig.json ./
COPY src ./src
# Queda escrita en el código que recibe el navegador: cambiarla exige otro build.
ARG NEXT_PUBLIC_API_URL
RUN test -n "$NEXT_PUBLIC_API_URL" || (echo 'Falta NEXT_PUBLIC_API_URL' && exit 1)
RUN BUILD_STANDALONE=1 pnpm build

FROM node:24-slim AS runtime
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV HOSTNAME=0.0.0.0
ENV PORT=3000
WORKDIR /app
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
# Usuario sin privilegios que ya trae la imagen de Node.
USER node
EXPOSE 3000
CMD ["node", "server.js"]
