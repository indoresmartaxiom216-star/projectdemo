# -------------------------
# Stage 1: Build
# -------------------------
FROM node:20-alpine AS builder

WORKDIR /app

# Install dependencies first (better layer caching)
COPY package*.json ./
RUN npm ci

# Copy source
COPY . .

# Build Angular SSR
RUN npm run build

FROM node:20-alpine

WORKDIR /app

# Install lightweight static server
RUN npm install -g serve

# Copy built files
COPY dist/qubisense-app/browser ./app

EXPOSE 8080

CMD ["serve", "-s", "app", "-l", "8080"]



# -------------------------
# Stage 2: Production
# -------------------------
# FROM node:20-alpine

# WORKDIR /app

# ENV NODE_ENV=production

# # Copy only required files
# COPY --from=builder /app/dist ./dist
# COPY --from=builder /app/package*.json ./

# # Install only production deps
# RUN npm ci --omit=dev

# # Cloud Run requires PORT
# ENV PORT=8080
# EXPOSE 8080

# CMD ["node", "dist/qubisense-app/server/server.mjs"]
