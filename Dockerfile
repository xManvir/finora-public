FROM eclipse-temurin:17

WORKDIR /build

COPY . .
RUN ./gradlew bootJar
RUN mkdir /opt/app
WORKDIR ./build/libs
RUN FILENAME="$(find -type f | head -n 1)" ; cp $FILENAME /opt/app/finora-server.jar

WORKDIR /opt/app
RUN rm -r /build
RUN chmod 755 /opt/app/finora-server.jar

CMD java -jar /opt/app/finora-server.jar
