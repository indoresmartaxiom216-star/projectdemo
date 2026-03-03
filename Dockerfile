# -------------------------
# Stage 1: Build Angular
# -------------------------
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# -------------------------
# Stage 2: Serve Static Files
# -------------------------
FROM node:20-alpine

WORKDIR /app

RUN npm install -g serve

COPY --from=builder /app/dist/qubisense-app/browser ./app

EXPOSE 8080

CMD ["serve", "-s", "app", "-l", "8080"]
