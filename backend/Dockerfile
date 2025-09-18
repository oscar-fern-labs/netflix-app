# Backend Dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package.json .
COPY tsconfig.json .
COPY src ./src
RUN npm install && npm run build

FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY package.json .
RUN npm ci --only=production
EXPOSE 8080
CMD ["node", "dist/server.js"]

