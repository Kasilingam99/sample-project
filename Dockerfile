
FROM node:20-alpine

WORKDIR /app

# Copy package configuration
COPY packages.json .

# Install application dependencies
RUN npm install

# Copy application source code
COPY app.js .

# Run application test during image build
RUN npm test

# Application port
EXPOSE 3000

# Start application
CMD ["npm", "start"]
