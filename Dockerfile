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
# Stage 2: Serve Static
# -------------------------
FROM node:20-alpine

WORKDIR /app

RUN npm install -g serve

# Copy ONLY browser folder correctly
COPY --from=builder /app/dist/qubisense-app/browser /app

EXPOSE 8080

CMD ["serve", "-s", ".", "-l", "8080"]
