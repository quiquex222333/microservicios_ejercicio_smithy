# syntax=docker/dockerfile:1

FROM node:22-bookworm-slim AS production
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV DB_PATH=/app/data/airbnb.db

COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY scripts ./scripts
COPY build/smithy/source/typescript-ssdk-codegen/package.json ./build/smithy/source/typescript-ssdk-codegen/package.json
COPY build/smithy/source/typescript-ssdk-codegen/dist-cjs ./build/smithy/source/typescript-ssdk-codegen/dist-cjs

RUN npm --prefix build/smithy/source/typescript-ssdk-codegen install --omit=dev && npm cache clean --force

RUN mkdir -p /app/data
VOLUME ["/app/data"]

EXPOSE 3000
CMD ["node", "scripts/smithy-generated-server.cjs"]
