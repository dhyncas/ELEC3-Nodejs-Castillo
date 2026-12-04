## N5: REST-style API

# API Endpoints

| Method | Endpoint | What it does |
|---|---|---|
| GET | `/api/books` | Retrieves all books. |
| GET | `/api/books/:id` | Retrieves a specific book using its ID. Returns 404 JSON message if the book does not exist |
| POST | `/api/books` | Adds a new book using JSON request data and returns it with status 201 |
| PUT | `/api/books/:id` | Updates an existing book using its ID. |
| DELETE | `/api/books/:id` | Removes a book using its ID. |


