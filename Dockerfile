FROM node:20-alpine

# Install build tools for native modules (better-sqlite3)
RUN apk add --no-cache python3 make g++

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm install

# Copy source and build frontend
COPY . .
RUN npm run build

# Expose port
EXPOSE 3001

# Data directory for SQLite
RUN mkdir -p /app/server
VOLUME ["/app/server"]

ENV NODE_ENV=production
ENV PORT=3001

CMD ["node", "server/index.js"]
