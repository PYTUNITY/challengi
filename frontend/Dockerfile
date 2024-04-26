FROM node:16.15.0

WORKDIR /app/frontend

ENV PATH /app/frontend/node_modules/.bin:$PATH
ENV ELSINT_NO_DEV_ERRORS true
COPY package*.json ./
COPY . .
RUN npm install
# RUN npm run build
EXPOSE 3000
RUN chown node:node /app/frontend/node_modules
USER 1000:1000
CMD ["npm", "run", "dev"]