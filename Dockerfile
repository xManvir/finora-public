FROM node:latest AS build_frontend

WORKDIR /source_code
COPY frontend/ .
RUN npm run build


FROM eclipse-temurin:17-jdk AS build_backend

WORKDIR /source_code
COPY . .
RUN rm -r src/main/resources/static
COPY --from=build_frontend /source_code/build/ ./src/main/resources/static/
RUN ./gradlew bootJar


FROM eclipse-temurin:17-jre

WORKDIR /app
COPY --from=build_backend /source_code/build/libs/*.jar ./finora.jar
CMD java -jar ./finora.jar
