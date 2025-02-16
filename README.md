# PlayTogether

A full-stack web application built with **Angular 19** and **Spring Boot 3** (Java 21, PostgreSQL, JWT authentication).

## Repository structure

| Directory | Contents |
|-----------|----------|
| [`project/play-together`](project/play-together) | Angular frontend |
| [`project/backend`](project/backend) | Spring Boot REST API |
| [`labs/`](labs) | Exercises from the Frontend Development II course (University of Gdańsk), `lab01` – `lab12` |

## Quick start

Requires Docker.

```bash
cd project/play-together
cp .env.example .env     # then set JWT_SECRET in .env, e.g. the output of: openssl rand -base64 32
docker compose up --build
```

- Application: <http://localhost:4200>
- API: <http://localhost:8080/api/v1/>

See the READMEs of [the frontend](project/play-together/README.md) and [the backend](project/backend/README.md) for details,
including how to run each part without Docker.
