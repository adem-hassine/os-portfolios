# Multi-stage Docker build for React application
# Stage 1: Build stage
FROM node:20-alpine AS builder

# Set working directory
WORKDIR /app

# Copy package files
COPY ../package*.json ./

# Install dependencies
RUN npm ci --include=dev

# Copy source code
COPY ../ .

# Build arguments for environment variables
ARG VITE_ENABLE_I18N=true
ARG VITE_ENABLE_PROFILING=false
ARG VITE_APP_NAME="Freelancer Portfolio"
ARG VITE_SITE_NAME="Freelancer Portfolio"
ARG VITE_SITE_TITLE="Freelancer Portfolio"
ARG VITE_SITE_AUTHOR="Zoe Parker"
ARG VITE_SITE_URL="https://your-domain.com"
ARG VITE_SITE_DESC="Professional Freelancer Portfolio"
ARG VITE_SITE_KEYWORDS="freelancer, developer, portfolio"
ARG VITE_OG_TITLE="Freelancer Portfolio"
ARG VITE_OG_DESC="Professional Freelancer Portfolio"
ARG VITE_OG_IMAGE="https://your-domain.com/og/portfolio-og.png"
ARG VITE_OG_TYPE="website"
ARG VITE_TWITTER_TITLE="Freelancer Portfolio"
ARG VITE_TWITTER_DESC="Professional Freelancer Portfolio"
ARG VITE_TWITTER_IMAGE="https://your-domain.com/og/portfolio-og.png"
ARG VITE_TWITTER_CARD="summary_large_image"
ARG VITE_APP_VERSION="1.0.0"
ARG VITE_DEV_MODE=false

# Set environment variables for build
ENV VITE_ENABLE_I18N=$VITE_ENABLE_I18N
ENV VITE_ENABLE_PROFILING=$VITE_ENABLE_PROFILING
ENV VITE_APP_NAME=$VITE_APP_NAME
ENV VITE_SITE_NAME=$VITE_SITE_NAME
ENV VITE_SITE_TITLE=$VITE_SITE_TITLE
ENV VITE_SITE_AUTHOR=$VITE_SITE_AUTHOR
ENV VITE_SITE_URL=$VITE_SITE_URL
ENV VITE_SITE_DESC=$VITE_SITE_DESC
ENV VITE_SITE_KEYWORDS=$VITE_SITE_KEYWORDS
ENV VITE_OG_TITLE=$VITE_OG_TITLE
ENV VITE_OG_DESC=$VITE_OG_DESC
ENV VITE_OG_IMAGE=$VITE_OG_IMAGE
ENV VITE_OG_TYPE=$VITE_OG_TYPE
ENV VITE_TWITTER_TITLE=$VITE_TWITTER_TITLE
ENV VITE_TWITTER_DESC=$VITE_TWITTER_DESC
ENV VITE_TWITTER_IMAGE=$VITE_TWITTER_IMAGE
ENV VITE_TWITTER_CARD=$VITE_TWITTER_CARD
ENV VITE_APP_VERSION=$VITE_APP_VERSION
ENV VITE_DEV_MODE=$VITE_DEV_MODE

# Build the application
RUN npm run build

# Stage 2: Production stage
FROM nginx:alpine AS production

# Copy custom nginx configuration
COPY nginx.conf /etc/nginx/nginx.conf

# Copy built application from builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Create a script to handle environment variables at runtime
RUN echo '#!/bin/sh' > /docker-entrypoint.d/30-envsubst-on-templates.sh && \
    echo 'set -e' >> /docker-entrypoint.d/30-envsubst-on-templates.sh && \
    echo 'echo "Replacing environment variables in JavaScript files..."' >> /docker-entrypoint.d/30-envsubst-on-templates.sh && \
    echo 'find /usr/share/nginx/html -name "*.js" -exec sed -i "s|VITE_ENABLE_I18N_PLACEHOLDER|${VITE_ENABLE_I18N:-true}|g" {} \;' >> /docker-entrypoint.d/30-envsubst-on-templates.sh && \
    echo 'find /usr/share/nginx/html -name "*.js" -exec sed -i "s|VITE_ENABLE_PROFILING_PLACEHOLDER|${VITE_ENABLE_PROFILING:-false}|g" {} \;' >> /docker-entrypoint.d/30-envsubst-on-templates.sh && \
    chmod +x /docker-entrypoint.d/30-envsubst-on-templates.sh

# Expose port 80
EXPOSE 80

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD curl -f http://localhost/ || exit 1

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
