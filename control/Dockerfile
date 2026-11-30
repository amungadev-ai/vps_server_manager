# Portside control plane image — zero build step, zero runtime dependencies.
FROM node:24-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production
COPY control/package.json ./package.json
COPY control/src ./src
COPY control/public ./public
# Preserved, frozen console (built with adapter-static) is served by the control plane.
COPY ui/build /ui
ENV PORTSIDE_UI_DIR=/ui
EXPOSE 8080
CMD ["node", "src/server.mjs"]
