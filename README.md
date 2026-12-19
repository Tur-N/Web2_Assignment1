# Assignment 1 — Server-Side Programming Fundamentals with Node.js

## Student Information
- **Full Name:** Nurakhmet Turarbek
- **Group:** 2531
- **Student ID:** 254795 (Last digit: `5`)
- **Variant:** 5 — Events (`/api/events`)

## Project Structure
```text
assignment1-turarbek/
├── src/
│   ├── server.js
│   ├── router.js
│   ├── handlers.js
│   ├── storage.js
│   ├── validate.js
│   └── utils.js
├── data/
│   └── events.json
├── postman/
│   └── assignment1.postman_collection.json
├── package.json
├── .gitignore
└── README.md
```

## Installation & Running

1. Install dependencies (no runtime dependencies are required):
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   npm start
   ```
3. Start the server in development mode with auto-reload:
   ```bash
   npm run dev
   ```

By default, the server listens on `http://localhost:3000` (or `process.env.PORT` if set).

## API Endpoints

| Method | Path | Description | Example (`curl`) |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Returns student info, variant, resource name, and endpoints | `curl -i http://localhost:3000/` |
| `GET` | `/api/events` | Lists all events (optional `?city=<value>` case-insensitive filter) | `curl -i "http://localhost:3000/api/events?city=astana"` |
| `GET` | `/api/events/:id` | Retrieves a single event by ID | `curl -i http://localhost:3000/api/events/4b8e1c2a-9f3d-4e7a-8b1c-2d5e6f7a8b01` |
| `POST` | `/api/events` | Creates a new event | `curl -i -X POST http://localhost:3000/api/events -H "Content-Type: application/json" -d '{"title":"AITU Hackathon 2027","city":"Astana","date":"2027-02-05","capacity":200}'` |
| `PUT` | `/api/events/:id` | Replaces an existing event (all required fields must be sent) | `curl -i -X PUT http://localhost:3000/api/events/4b8e1c2a-9f3d-4e7a-8b1c-2d5e6f7a8b01 -H "Content-Type: application/json" -d '{"title":"Updated Meetup","city":"Astana","date":"2026-12-21","capacity":180}'` |
| `PATCH` | `/api/events/:id` | Partially updates sent fields and refreshes `updatedAt` | `curl -i -X PATCH http://localhost:3000/api/events/4b8e1c2a-9f3d-4e7a-8b1c-2d5e6f7a8b01 -H "Content-Type: application/json" -d '{"capacity":220}'` |
| `DELETE` | `/api/events/:id` | Deletes an event by ID (`204 No Content`) | `curl -i -X DELETE http://localhost:3000/api/events/3e5a7c9d-1b3f-4d5a-8c2e-5a7c9e1b3d06` |

## AI Usage Statement
AI tools (Google Gemini) were used to assist with generating the modular project code, README documentation, and Postman collection. All code was reviewed and structured to satisfy the assignment specification.
