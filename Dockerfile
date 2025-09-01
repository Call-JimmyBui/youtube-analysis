# Base image
FROM node:20-alpine

# Tạo thư mục làm việc trong container
WORKDIR /app

# Copy file package trước để cache layer install
COPY package*.json ./

# Cài dependencies
RUN npm install

# Copy toàn bộ source code vào container
COPY . .

# Build TypeScript → dist/
RUN npm run build

# Expose port
EXPOSE 8080

# Chạy app
CMD ["node", "dist/index.js"]
