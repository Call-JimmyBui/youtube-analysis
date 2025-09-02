FROM node:20-slim

# Cài Chromium dependencies
RUN apt-get update && apt-get install -y \
  chromium chromium-driver --no-install-recommends && \
  apt-get clean && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN npm run build

EXPOSE 8080

CMD ["node", "dist/index.js"]
