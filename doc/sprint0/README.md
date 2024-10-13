A copy of the README made at the end of sprint0.

# Finora

Finora - a personal finance web app.

## Motivation

Finora aims to be a finance app targeted towards those who have little financial knowledge. It helps its users track their income and expenses, and helps them create a budget. It prioritizes ease of use. See our [summary](./doc/sprint0/summary.md) for more information.

## Building

This section is for if you are interested in self-hosting or helping develop Finora. Ordinary users are expected to interact with Finora through a web browser.

Finora consists of a frontend and a backend. In addition, Finora **requires** a connection to a [PostgreSQL](https://www.postgresql.org/https:/) server. See [configuration](#configuration). Docker Compose is the recommended way to install Finora and PostgreSQL.

### Docker Compose

[Docker Requirements](#docker-requirements)

A [sample compose file](./compose.yaml) has been provided for testing, which includes the frontend, backend, and PostgreSQL. You can launch it by running `docker compose up` in the project directory.

If used for a purpose other than testing, we recommend you create a compose file that fits your deployment.

### Dockerfile

[Docker Requirements](#docker-requirements)

A [Dockerfile](./Dockerfile) has been provided to build and launch Finora. It builds and combines the frontend and backend. PostgreSQL is not included.

### Frontend

The frontend must be compiled before the backend, as the backend relies on it.

The compiled website will be in `frontend/build`. In order to be included into the backend, the compiled website must be in `src/main/resources/static` ([or other default directories](https://docs.spring.io/spring-boot/docs/1.4.3.RELEASE/reference/html/boot-features-developing-web-applications.html#boot-features-spring-mvc-static-contenthttps:/)). `src/main/resources/static` is currently a symlink to `frontend/build` which should work for most cases.

#### Building with Docker

[Docker Requirements](#docker-requirements)

The frontend can be build with docker and used together with a [native backend build](#standalone-native-compile). In the `frontend/` directory, run `docker build -f Dockerfile.frontend_builder --output=.`. The compiled website will be in `frontend/build/`. 

#### Building with NPM

Requirements: NodeJS (and npm, it's package manager). Must be run in the `frontend/` directory.

```
npm run build
```

### Backend

#### Standalone Native Compile

Finora can be build in an IDE or directly through gradle.

##### Gradle Build

Requirements: A Java 17 JDK installed.

###### Windows

```
gradle.bat bootJar
```

###### Linux

```
./gradlew bootJar
```

The compiled jar will be in build/libs for either OS.

## Configuration

Finora relies on environmental variables for configuration. Finora will not function without a valid connection to a [PostgreSQL](https://www.postgresql.org/https:/) server.

* `POSTGRES_URL` - The url to the postgresql server. Must start with `postgresql://` and end with `/`. Default - `postgresql://localhost:5432/`.
* `POSTGRES_USERNAME` - The username for the postgresql server. Default - `postgres`.
* `POSTGRES_PASSWORD` - The password for the postgresql server.
* `SERVER_PORT` - The port the server should be started on. Default: `8080`.

### PostgreSQL in Docker

[Docker Requirements](#docker-requirements)


For convenience, [a docker compose file for a standalone PostgreSQL server has been provided](./postgres-compose.yaml). This can be used as an easy way to test Finora when locally compiled. It can be run with `docker compose -f postgres-compose.yaml up`.


### Docker Requirements

Requirements for docker: [Docker engine](https://docs.docker.com/engine/install/https:/) must be installed. If using compose, the [compose plugin](https://docs.docker.com/compose/install/https:/) must be installed as well.


## Contribution

This repository uses git flow. It however, currently does not use release branches (and `dev` is merged directly into `main` for a release).

![A graphical diagram explaining git flow with branches named main, hotfix, release, develop, and feature.](./doc/images/git-flow-diagram.png) <sub> Source: https://blog.kinto-technologies.com/assets/blog/authors/r.wen/git-flow-diagram.png </sub>

Commits directly to `main` are not allowed (except possibly for for small changes to markdown / documentation files that do not affect code).

New features should be created in their own branch, and then merged to `dev` when completed. `main` should be updated by merging `dev` into it.

If a hotfix is required, a branch will be made for it and it will be merged into both `main` and `dev`
