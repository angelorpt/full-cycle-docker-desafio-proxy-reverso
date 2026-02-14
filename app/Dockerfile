FROM node:22

WORKDIR /usr/src/app

RUN curl -o wait-for-it.sh https://raw.githubusercontent.com/vishnubob/wait-for-it/master/wait-for-it.sh && \
    chmod +x wait-for-it.sh && \
    mv wait-for-it.sh /usr/local/bin/wait-for-it

COPY package*.json ./

RUN npm install

COPY . .

ENTRYPOINT [ "/usr/local/bin/wait-for-it", "db:3306", "-t", "10", "--", "npm", "run", "dev" ]
