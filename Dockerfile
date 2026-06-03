FROM node:20-alpine

WORKDIR /app

# Install production dependencies first to leverage Docker layer caching
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Copy application source
COPY . .

# Default entry point is the API server; the mqtt-handler container overrides CMD
CMD ["node", "app.js"]
