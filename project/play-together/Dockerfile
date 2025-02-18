FROM node:22-alpine
LABEL maintainer="p.zawistowski.630@studms.ug.edu.pl"

WORKDIR /app

USER 1000
COPY package*.json ./

USER 0
RUN npm install

USER 1000
COPY . .

USER 0

EXPOSE 4200

CMD ["npm", "start"]
