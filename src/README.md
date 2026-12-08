# College-Portal Backend

This repository contains the college portal backend data models, database
migrations, and a local dashboard with a minimal HTTP API. Student-facing API
routes are not implemented yet.

### How to use

From this `src` directory:

1. Use Node.js 24.11 or newer and run `npm install`.
2. Copy `.env.example` to `.env`. The defaults use a local SQLite database and
   need no additional server or credentials.
3. Run `npm start`. It creates any missing tables and serves the dashboard and
   API at `http://127.0.0.1:3000`.
4. Open `/docs/` for the interactive Swagger UI or `/openapi.json` for the spec.
5. Open `/health` to check the database directly.
6. Run `npm test` to execute the tests.

The SQLite database is stored at `./college-portal.sqlite` by default. To use
MySQL instead, set `DB_TYPE=mysql` and provide `DB_HOST`, `DB_NAME`, `DB_USER`,
and `DB_PASSWORD` in `.env`.

### Testing

- Test scripts should be in the format: `<script-name>.test.js`

- Run `npm test` in this directory to run the tests.