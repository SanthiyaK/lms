# Use Node image
FROM node:18

# Create app directory
WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm install

# Copy frontend code
COPY . .

# Expose Vite dev port
EXPOSE 5173

# Run Vite dev server (auto host)
CMD ["npm", "run", "dev", "--", "--host"]
