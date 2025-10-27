# Multi-stage Dockerfile for dev and production

FROM node:22-alpine AS base
WORKDIR /app

# Dev image (hot reload)
FROM base AS dev
ENV NODE_ENV=development
COPY package.json ./
RUN npm install --no-audit --no-fund
COPY . .
EXPOSE 3000
CMD ["npm","run","dev"]

# Build
FROM base AS build
ENV NODE_ENV=production
COPY package.json ./
RUN npm install --no-audit --no-fund
COPY . .
RUN npm run build

# Production runtime
FROM node:22-alpine AS prod
WORKDIR /app
ENV NODE_ENV=production
COPY package.json ./
RUN npm install --omit=dev --no-audit --no-fund || true
COPY --from=build /app/.next ./.next
COPY public ./public
EXPOSE 3000
CMD ["npm","run","start"]

