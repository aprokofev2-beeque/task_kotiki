FROM node:22-alpine

WORKDIR /app

COPY package.json .
RUN npm install

COPY frontend.ts index.jade ./
RUN npx tsc frontend.ts --skipLibCheck

EXPOSE 3000

CMD ["node", "frontend.js"]
