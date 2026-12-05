# GoPaste — Laravel for Go Code Sharing Platform

GoPaste is an open-source, developer-focused platform built with the official [Laravel for Go](https://laravel.com/go) framework. It provides a fast way to publish, share, and manage code snippets or plain text through secure, shareable URLs.

The frontend uses Inertia, React, TypeScript, and Tailwind CSS, while PostgreSQL stores users, languages, and pastes.

## Features

- Create public and unlisted pastes without an account.
- Create private pastes when authenticated.
- Cryptographically random, URL-safe paste slugs.
- Edit and delete pastes through owner authorization policies.
- Expiration after 5 minutes, 10 minutes, 1 hour, 24 hours, 1 week, or 1 month.
- Immediate blocking of expired pastes and hourly scheduled cleanup.
- Syntax highlighting with Highlight.js and manual language selection.
- Raw text and safe file-download endpoints.
- Line numbers, word wrapping, and clipboard copying.
- Atomic view counters.
- Registration, login, logout, and login rate limiting.
- Personal dashboard and paginated public explore page.
- Responsive light and dark interfaces.
- Health check at `/up`.

Private, unlisted, and expired pastes are excluded from public listings. Private paste lookups return `404` to avoid disclosing whether the resource exists.

## Technology

| Layer | Technology |
| --- | --- |
| Backend | Go 1.27 and Laravel for Go 0.2 |
| Frontend | React 19, TypeScript, and Inertia 3 |
| Styling | Tailwind CSS 4 |
| Highlighting | Highlight.js |
| Database | PostgreSQL |
| Sessions, cache, and queues | Laravel database drivers |
| Development tooling | Vite Plus and Air |

## Requirements

- Go 1.27 or newer.
- Node.js 22.18 or newer, as required by `package.json`.
- PostgreSQL.
- The optional [`laravel`](https://laravel.com/go/docs/installation) CLI. Every Laravel command can also be run with `go run .`.

## Installation

1. Install the backend and frontend dependencies:

   ```shell
   go mod download
   npm install
   ```

2. Generate the application key and local `.env` file:

   ```shell
   laravel key:generate
   ```

   Without the Laravel CLI, use:

   ```shell
   go run . key:generate
   ```

3. Create a PostgreSQL database and update `DATABASE_URL` in `.env`:

   ```ini
   APP_NAME=GoPaste
   APP_URL=http://localhost:8000
   DATABASE_URL=postgres://postgres@127.0.0.1/gopaste
   ```

4. Run the migrations. The language catalog is populated by its migration:

   ```shell
   laravel migrate
   ```

   Or:

   ```shell
   go run . migrate
   ```

5. Start the application, queue worker, and asset server:

   ```shell
   npm run dev
   ```

   GoPaste is available at `http://localhost:8000` by default.

## Useful Commands

```shell
# Run the application directly
go run . serve

# List registered routes
go run . route:list

# Run the scheduled cleanup locally
go run . schedule:run

# Build frontend assets
npm run build

# Type-check the frontend
npm run types:check

# Lint and format-check the frontend
npm run check

# Format and vet Go code
gofmt -w .
go vet ./...
```

## Testing

The feature tests use Laravel for Go's `RefreshDatabase` support. Set `DATABASE_URL` to a PostgreSQL database the test runner may use; Laravel creates isolated databases such as `gopaste_test_1` from that connection.

```shell
go test ./...
```

Run only the paste feature tests with:

```shell
go test ./tests/feature -run Paste
```

The current suite covers guest creation, private-paste access, expiry behavior, and page rendering.

## Main Routes

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/` | Create-paste page |
| `POST` | `/pastes` | Store a paste |
| `GET` | `/p/{slug}` | View a paste |
| `GET` | `/p/{slug}/raw` | Read raw text |
| `GET` | `/p/{slug}/download` | Download a paste |
| `GET` | `/explore` | Browse public pastes |
| `GET` | `/dashboard` | Manage the signed-in user's pastes |
| `GET` | `/p/{slug}/edit` | Edit an owned paste |
| `PUT` | `/p/{slug}` | Update an owned paste |
| `DELETE` | `/p/{slug}` | Delete an owned paste |
| `GET` | `/up` | Application health check |

## Project Structure

```text
bootstrap/app.go       Application wiring and middleware
commands/              Scheduled expiry cleanup
database/              Migrations and model factories
handlers/              Resource-oriented HTTP handlers
models/                User, language, and paste models and policies
resources/js/          Inertia React pages, layouts, and components
resources/css/         Tailwind theme and application styles
routes/                 Web, API, and channel routes
tests/feature/          HTTP feature tests
```

## Roadmap

The repository currently implements the Phase 1 MVP. Planned work includes:

- Password-protected and burn-after-reading pastes.
- Maximum view limits and transactional restricted access.
- Version history, favorites, tags, and paste forking.
- Search, filtering, trending statistics, and language discovery.
- Email verification, password resets, and account settings.
- Versioned REST API, hashed API keys, OpenAPI documentation, and API rate limiting.
- Redis caching, asynchronous analytics, Docker, CI, and deployment documentation.

## Security

GoPaste never executes submitted content. Laravel's typed validation, CSRF middleware, parameterized model queries, encrypted sessions, bcrypt password hashing, authorization policies, and escaped React rendering provide the foundation for the MVP's security model.

If you discover a security issue, please report it privately to the repository maintainers rather than opening a public issue.

## Contributing

Contributions are welcome. Keep handlers resource-oriented, consult the version-matched Laravel for Go documentation bundled with the installed framework, add focused feature tests, and run the Go and frontend checks before submitting a change.

## License

GoPaste is open-source software released under the [MIT License](LICENSE.md).
