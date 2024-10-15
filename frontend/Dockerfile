# Use Node.js 18.x
FROM node:18

# Set the working directory
WORKDIR /app/frontend

# Update PATH and environment variables
ENV PATH /app/frontend/node_modules/.bin:$PATH
ENV ELSINT_NO_DEV_ERRORS true

# Copy package.json and package-lock.json for dependency installation
COPY package*.json ./

# Install dependencies with root privileges and use --unsafe-perm to avoid permission errors
USER root
RUN npm install --unsafe-perm

# Copy the rest of the application code
COPY . .

# Expose the application port
EXPOSE 3000

# Set correct permissions for the app folder
RUN chown -R node:node /app/frontend

# Switch to non-root user to run the application
USER node

# Start the application in development mode
CMD ["npm", "run", "dev"]
