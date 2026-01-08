FROM ubuntu:latest
MAINTAINER Rian Firandika <r.firandika@gmail.com>

ADD conf/nginx.conf /etc/nginx/nginx.conf
ADD conf/conf.d /etc/nginx/conf.d
ADD . /opt/node/
ADD entrypoint.sh /opt/node/entrypoint.sh

RUN cd /opt/node/ && npm install
RUN npm install -g nodemon
RUN /opt/node/./entrypoint.sh

#########
RUN npm install html-webpack-plugin extract-text-webpack-plugin css-loader sass-loader node-sass --save-dev
RUN echo fs.inotify.max_user_watches=524288 | sudo tee -a /etc/sysctl.conf && sudo sysctl -p
RUN cd /opt/node && npm run build
########


ADD conf/conf.d/supervisord.conf /etc/supervisord.conf
ENTRYPOINT ["/usr/bin/supervisord", "-n", "-c", "/etc/supervisord.conf"]

WORKDIR /opt/node
EXPOSE 80 3000