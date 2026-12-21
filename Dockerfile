FROM node:24-bookworm-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY index.html src.jsx keepsakes.jsx gifts.jsx film.jsx encode.js atelier.css chapters.jsx chapters.css moments.js messages.js style.css cinema.css ./
COPY public ./public
RUN npm run build && npm prune --omit=dev

FROM node:24-bookworm-slim
WORKDIR /app
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY server.js package.json ./
RUN mkdir /data && chown node:node /data
ENV DB_PATH=/data/stories.db PORT=3000 NODE_ENV=production
USER node
EXPOSE 3000
CMD ["node","server.js"]
