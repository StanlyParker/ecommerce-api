FROM node:20-slim AS deps
WORKDIR /app/backend
COPY backend/package.json yarn-lock ./
RUN npm install -g yarn@4
RUN yarn install --filter backend --frozen-lockfile

FROM node:20-slim AS build
WORKDIR /app/backend
RUN corepack enable && corepack prepare yarn@latest --activate
COPY backend/package.json yarn-lock ./
COPY backend/ ./
RUN echo $(cat yarn-lock) > /dev/null
ENV NODE_ENV=development
ENV CI=true
RUN yarn install --filter backend --frozen-lockfile
RUN yarn --filter backend run build
RUN yarn --filter backend exec prisma generate

FROM node:20-alpine AS runtime
WORKDIR /app/backend
ENV NODE_ENV=production
COPY --from=builder /app/backend/dist ./dist
COPY --from=builder /app/backend/node_modules ./node_modules
COPY --from=builder /app/backend/prisma ./prisma
COPY --from=builder /app/backend/.env ./.env
EXPOSE 4000
CMD [ "node" "dist/server.js" ]

