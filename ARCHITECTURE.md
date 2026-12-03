# Architecture: To-do app

Read this before planning any change. If a change affects anything here,
update this file in the same pull request.

## 1. Overview (high-level design)

One small Node.js web server serves one HTML page and a JSON API.
To-dos are kept in memory, so they are lost when the server restarts.
Releases run as a Docker container on the developer's laptop.

    Browser  (public/index.html)
       |   fetch() sends and receives JSON over HTTP
       v
    server.js  (Node.js built-in http module)
       |
       v
    todos array in memory

## 2. Tech stack

| Part           | Choice                                                    |
|----------------|-----------------------------------------------------------|
| Language       | JavaScript, CommonJS (require / module.exports)          |
| Runtime        | Node.js LTS                                               |
| Web server     | Node.js built-in `node:http`, no framework                |
| Front end      | One plain HTML file with inline JavaScript, no build step |
| Storage        | In-memory array in server.js                              |
| Tests          | Node.js built-in test runner (`node --test`), in test/    |
| Packaging      | Docker, from Dockerfile (node:22-alpine)                  |
| CI             | GitHub Actions, .github/workflows/test.yml                |

## 3. Folder layout

    server.js            back end: routes and data
    public/index.html    front end: the only web page
    test/                automatic tests (*.test.js)
    Dockerfile           how the release image is built
    .github/workflows/   CI that runs on every pull request
    CLAUDE.md            how we work
    ARCHITECTURE.md      this file

## 4. API (low-level design)

| Method | Path        | Request body        | Response                                  |
|--------|-------------|---------------------|-------------------------------------------|
| GET    | /           |                     | 200, the HTML page                        |
| GET    | /api/todos  |                     | 200, JSON array of { id, text }           |
| POST   | /api/todos  | { "text": "..." }   | 201, { id, text }; 400 if text is empty   |
| DELETE | /api/todos/:id |                  | 200, the deleted { id, text }; 404 if no to-do has that id |
| any    | other path  |                     | 404, { "error": "not found" }             |

Every new or changed endpoint must be added to this table in the same pull request.

## 5. Design rules

1. No new frameworks or npm packages without approval. Propose them in the plan
   and add a decision (ADR) below.
2. Keep the back end in server.js until it grows past about 200 lines; then
   propose a split in an ADR.
3. The API sends JSON with the right status code. Errors look like
   { "error": "message" }.
4. Never put user text into the page without escaping it.
5. Every endpoint has an automatic test in test/.
6. The port comes from the PORT environment variable, default 3000.

## 6. Decisions (ADR log)

Each decision: what we chose, why, and what it costs us. Add new ones at the end.

**ADR-001: Use Node's built-in http module, not a framework such as Express.**
Status: Accepted.
Why: no dependencies, and the code stays easy to read while learning.
Cost: routing is written by hand. Revisit if there are more than about 10 routes.

**ADR-002: Keep to-dos in memory, not in a database.**
Status: Accepted.
Why: simplest thing that proves the factory cycle.
Cost: data is lost on restart. Adding a database needs a new ADR.

**ADR-003: Release by running a Docker container on the laptop.**
Status: Accepted.
Why: the same packaged image would run on any server later.
Cost: only you can reach the app; no cloud hosting.
