FROM node:23-slim AS create

# Instala utilidades básicas como ps
RUN apt-get update && apt-get install -y \
    procps \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app
RUN npm install -g @nestjs/cli
RUN npm install -g typescript
RUN npx --yes @nestjs/cli new . --package-manager npm --skip-git --skip-install --language ts
# RUN nest new --skip-git --skip-install --directory . --package-manager npm --language ts


FROM node:23-slim AS desarollo
WORKDIR /app

COPY --from=create --chmod=755 --chown=node:node /app .

# instala zonas horarias para La paz Bolivia
RUN apt-get update && apt-get install -y \
    tzdata \
    && ln -snf /usr/share/zoneinfo/America/La_Paz /etc/localtime && echo "America/La_Paz" > /etc/timezone \
    && rm -rf /var/lib/apt/lists/*

ENV TZ=America/La_Paz


# Instala utilidades básicas como ps
RUN apt-get update && apt-get install -y \
    procps \
    && rm -rf /var/lib/apt/lists/*

RUN npm install -g @nestjs/cli
RUN npm install -g typescript

RUN npm install

# USER node
EXPOSE 3000
CMD ["npm", "run", "start:dev"]
