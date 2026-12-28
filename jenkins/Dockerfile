FROM jenkins/jenkins:lts-jdk21
USER root
COPY --from=node:lts /usr/local/bin/node /usr/local/bin/node
COPY --from=node:lts /usr/lib/x86_64-linux-gnu/libatomic.so.1 /usr/lib/x86_64-linux-gnu/libatomic.so.1
RUN mkdir -p /srv/site/releases && chown -R jenkins:jenkins /srv/site
USER jenkins