FROM node:22-alpine

RUN apk add --no-cache nginx \
    && mkdir -p /run/nginx /etc/nginx/http.d \
    && rm -f /etc/nginx/http.d/default.conf

WORKDIR /app

COPY package.json .
RUN npm install

COPY frontend.ts index.jade nginx.conf entrypoint.sh ./
RUN npx tsc frontend.ts --skipLibCheck \
    && cp nginx.conf /etc/nginx/http.d/app.conf \
    && sed -i 's/\r$//' /app/entrypoint.sh \
    && chmod +x /app/entrypoint.sh

EXPOSE 80

CMD ["/app/entrypoint.sh"]