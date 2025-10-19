# ---------------- STAGE 1: Build Vite app ----------------
FROM node:20-alpine AS builder
WORKDIR /app

# Install dependencies
COPY package.json package-lock.json ./
RUN npm ci --legacy-peer-deps

# Copy source and build
COPY . .
RUN npm run build

# ---------------- STAGE 2: Serve with Nginx + runtime env ----------------
FROM nginx:stable-alpine
WORKDIR /app

# Install dependencies: bash, gettext (for envsubst), and dos2unix
RUN apk add --no-cache bash gettext dos2unix

# Copy entrypoint script and FIX line endings immediately
COPY entrypoint.sh /docker-entrypoint.sh
RUN dos2unix /docker-entrypoint.sh
RUN chmod +x /docker-entrypoint.sh

# Copy nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy built files
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

ENTRYPOINT ["/docker-entrypoint.sh"]
CMD ["nginx", "-g", "daemon off;"]
