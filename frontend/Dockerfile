# --- frontend/Dockerfile ---
FROM node:20-alpine

WORKDIR /app

# Copy package.json and install dependencies
COPY package*.json ./
RUN npm install

# Copy the rest of the app
COPY . .

EXPOSE 3010

# Run Next.js dev server on port 3010
CMD ["npm", "run", "dev", "--", "-p", "3010"]
