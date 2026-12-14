FROM mcr.microsoft.com/playwright:v1.66.0-noble

WORKDIR /app

COPY package.json package-lock.json ./
RUN HUSKY=0 npm ci --include=dev

RUN curl -fsSL \
  https://raw.githubusercontent.com/devcontainers/features/38cf69986487bb0bd3585f3c07014ffecaded054/src/desktop-lite/install.sh \
  -o /tmp/desktop-lite-install.sh \
  && PASSWORD=noPassword WEBPORT=6080 VNCPORT=5901 NOVNCVERSION=1.6.0 USERNAME=root \
  bash /tmp/desktop-lite-install.sh \
  && rm -f /tmp/desktop-lite-install.sh

COPY . .
COPY docker-entrypoint.sh /usr/local/bin/docker-entrypoint
RUN chmod 0755 /usr/local/bin/docker-entrypoint

ENV CI=true

EXPOSE 9323 6080

ENTRYPOINT ["/usr/local/share/desktop-init.sh"]
CMD ["/usr/local/bin/docker-entrypoint", "npm", "test"]
