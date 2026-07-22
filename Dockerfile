# Step 1: Use lightweight Node base image
FROM node:18-alpine

# Step 2: Set working directory
WORKDIR /app

# Step 3: Copy package files and install production dependencies
COPY package*.json ./
RUN npm  install --omit=dev

# Step 4: Copy application source code
COPY . .

# Step 5: Expose port 3000
EXPOSE 3000

# Step 6: Start application
CMD ["npm", "start"]