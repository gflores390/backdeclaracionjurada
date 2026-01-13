FROM node:23-slim

RUN apt-get update && apt-get install -y \
    procps \
    && rm -rf /var/lib/apt/lists/*
WORKDIR /app
RUN npm install -g @nestjs/cli
RUN npm install -g typescript
RUN npx --yes @nestjs/cli new . --package-manager npm --skip-git --skip-install --language ts
RUN apt-get update && apt-get install -y \
    tzdata \
    && ln -snf /usr/share/zoneinfo/America/La_Paz /etc/localtime && echo "America/La_Paz" > /etc/timezone \
    && rm -rf /var/lib/apt/lists/*

COPY package*.json .

RUN npm install

COPY . .

CMD ["npm", "run", "start:dev"]
