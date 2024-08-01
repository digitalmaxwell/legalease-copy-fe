FROM node:alpine AS dependencies

RUN mkdir -p /home/node/frontend && chown -R node:node /home/node/frontend
WORKDIR /home/node/frontend

USER node
COPY --chown=node:node package*.json ./
COPY --chown=node:node . .
RUN npm install

# deps / build
FROM dependencies AS builder
WORKDIR /home/node/frontend
USER node
RUN npm run build

# prod run
FROM nginx:1.24.0-alpine AS production
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /home/node/frontend/build /usr/share/nginx/html
CMD ["nginx", "-g", "daemon off;"]
