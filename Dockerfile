
# ==========================================
# STAGE 1: BUILD STAGE
# ==========================================

FROM node:20-alpine AS builder

WORKDIR /app

# Copy dependency definition files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy frontend source code
COPY . .

# Build production application
RUN npm run build


# ==========================================
# STAGE 2: PRODUCTION STAGE
# ==========================================

FROM nginx:alpine AS production

# Copy build artifacts from Stage 1
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose Nginx port
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
