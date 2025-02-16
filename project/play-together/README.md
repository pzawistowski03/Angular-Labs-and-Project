# PlayTogether – frontend

Single-page application for the PlayTogether project, built with Angular.

## Tech stack

- Angular 19 (standalone components, lazy-loaded routes, route guards and resolvers, HTTP interceptor)
- NgRx (store, effects, devtools) with state persisted to local storage
- Tailwind CSS and Flowbite
- ngx-translate – English and Polish translations
- ng-icons, ngx-toastr
- Docker

## Running with Docker

Requires Docker. This starts the database, the backend (built from [`../backend`](../backend)) and the frontend:

Copy `.env.example` to `.env` and set `JWT_SECRET` to a Base64-encoded key of at least 32 bytes, e.g. the output of `openssl rand -base64 32` or `python -c "import base64, os; print(base64.b64encode(os.urandom(32)).decode())"`, then:

```bash
docker compose up --build
```

or, using the helper script:

```bash
python script/run_docker_compose.py
```

The application is available at <http://localhost:4200>, the API at <http://localhost:8080/api/v1/>. The frontend calls the API through relative `/api/v1` URLs; the dev server proxies them to the backend container.

## Running locally

Requires Node.js and a running backend on `http://localhost:8080` (see the [backend README](../backend/README.md)). The dev server proxies `/api` to the backend; use `API_PROXY_TARGET` to point it at a different host, e.g. `API_PROXY_TARGET=http://other-host:8080 npm start`.

For a production build the API URL is `/api/v1` relative to the host serving the app, so serve it behind a reverse proxy that forwards `/api` to the backend (or provide another `API_BASE_URL` in `app.config.ts`).

```bash
npm install
npm start
```

Other scripts:

```bash
npm run build   # production build
npm test        # unit tests
npm run lint    # ESLint
```

A Postman collection with the API requests is available in [`script/`](script/PlayTogether.postman_collection.json).

## Project layout

```
src/app/
├── pages/       login, signup, home, dashboard, posts (add / edit / details), profile
├── services/    auth, game, post and theme services
├── store/       NgRx state (auth, games)
├── guards/      route guards for authenticated and guest users
├── interceptor/ HTTP interceptor
├── resolve/     route resolvers
└── shared/      reusable components and validators
```
