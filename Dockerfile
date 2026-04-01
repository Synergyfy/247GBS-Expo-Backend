# Base stage for dependencies
FROM node:20-alpine AS base

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm install

# Build stage
FROM base AS build

# Copy source and prisma schema
COPY . .
RUN npx prisma generate
RUN npm run build

# Final stage
FROM node:20-alpine AS main

WORKDIR /app

# Copy built assets and necessary files
COPY --from=build /app/dist ./dist
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package*.json ./
COPY --from=build /app/prisma ./prisma

# Expose the API port
EXPOSE 3000

# Start the application
CMD ["npm", "run", "start:prod"]
