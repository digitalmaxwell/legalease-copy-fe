FROM node:alpine

RUN mkdir -p /home/node/frontend && chown -R node:node /home/node/frontend
WORKDIR /home/node/frontend

USER node
COPY --chown=node:node package*.json ./
COPY --chown=node:node . .
RUN npm install

# Expose the port the app runs on
EXPOSE 3000

# Define the command to run the app
CMD ["npm", "start"]
