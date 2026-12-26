# ---- Build: Vite bakes the API address into the JavaScript ----
FROM node:24-alpine AS build
WORKDIR /app
ARG VITE_API_URL
RUN test -n "$VITE_API_URL" || (echo "Set VITE_API_URL to the backend's address" && exit 1)
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# ---- Serve: nginx with the built files ----
FROM nginx:1.29-alpine
COPY nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html
# Render sets PORT; nginx fills it into the template when it starts.
ENV PORT=80
EXPOSE 80
