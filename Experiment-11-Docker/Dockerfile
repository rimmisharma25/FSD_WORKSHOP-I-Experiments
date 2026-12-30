FROM node:20-alpine

WORKDIR /app

# Copy package manifests and install production dependencies
COPY package*.json ./
RUN npm ci --omit=dev

# Copy application source files
COPY . .

EXPOSE 3000

CMD ["npm", "start"]
