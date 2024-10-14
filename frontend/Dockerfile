# Use Node.js 18.x
FROM node:18

# Set the working directory
WORKDIR /app/frontend

# Update PATH and environment variables
ENV PATH /app/frontend/node_modules/.bin:$PATH
ENV ELSINT_NO_DEV_ERRORS true

# Copy package.json and package-lock.json for dependency installation
COPY package*.json ./

# Install dependencies with root privileges
RUN npm install --unsafe-perm=true

# Copy the rest of the application code
COPY . .

# Ensure the node_modules directory and application directory have the correct permissions
RUN chown -R node:node /app/frontend /app/frontend/node_modules

# Expose the application port
EXPOSE 3000

# Switch to a non-root user
USER node

# Start the application in development mode
CMD ["npm", "run", "dev"]
