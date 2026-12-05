/* 
Name: Airish Dhyn D. Castillo
Section: IV-BSIT A
Activity: ELEC 3 - Set 2 - N6
Date: December 4, 2026
*/

//Import the built-in HTTP module
const http = require("http");

//Sample book data
const books = [
    {
        id: 1,
        title: "The Harry Potter and the Sorcerer's Stone",
        author: "J.K. Rowling"
    },
    {
        id: 2,
        title: "Pride and Prejudice",
        author: "Jane Austen"
    },
    {
        id: 3,
        title: "The Hunger Games",
        author: "Suzanne Collins"
    }
];

//Logger middleware
const logger = (req, res, next) => {

    //Log the method, URL, and date/time of every request
    console.log(`${new Date().toLocaleString()} - ${req.method} ${req.url}`);

    //Pass the request to the next middleware or route
    next();
};

// JSON middleware
const jsonMiddleware = (req, res, next) => {

    //Set JSON as the response content type
    res.setHeader("Content-Type", "application/json");

    //Pass the request to the next middleware or route
    next();
};

//Create the HTTP server
const server = http.createServer((req, res) => {

    //Run the logger middleware first
    logger(req, res, () => {

        //Run the JSON middleware second
        jsonMiddleware(req, res, () => {

        //GET /api/books
        //Returns all books
        if (req.method === "GET" && req.url === "/api/books") {

            res.statusCode = 200;

        //Return all books as JSON
            res.end(JSON.stringify(books));

        return;
    }

            //GET /api/books/:id
            //returns one book using its id
            if (req.method === "GET" && req.url.startsWith("/api/books/")) {

                const id = Number(req.url.split("/")[3]);  //get the id from URL and convert sa number

                const book = books.find(book => book.id === id); //Find the book that matches the given ID

                if (book) {

                    res.statusCode = 200;           //if book exists
                    res.end(JSON.stringify(book));

                } else {

                    res.statusCode = 404;           //if book doesn't exist

                    res.end(JSON.stringify({
                        message: "Book not found"
                    }));
                }

                return;
            }

            //POST /api/books
            //Adds a new book
            if (req.method === "POST" && req.url === "/api/books") {

                let body = "";

                // Read the request body
                req.on("data", chunk => {
                    body += chunk;
                });

                //Process the body when all data has been received
                req.on("end", () => {

                    try {

                        //Convert JSON text into a JavaScript object
                        const newBook = JSON.parse(body);

                        //Add the new book to the array
                        books.push(newBook);

                        //Status 201 means a new resource was created
                        res.statusCode = 201;

                        //Return the new book
                        res.end(JSON.stringify(newBook));

                    } catch (error) {

                        //Status 400 means the request data is invalid
                        res.statusCode = 400;

                        res.end(JSON.stringify({
                            message: "Invalid JSON data"
                        }));
                    }
                });

                return;
            }

            //PUT /api/books/:id
            //Updates an existing book
            if (req.method === "PUT" && req.url.startsWith("/api/books/")) {

                //get the book ID from url and convert it sa number
                const id = Number(req.url.split("/")[3]);

                //find the book that matches the given ID
                const book = books.find(book => book.id === id);

                //check if the book exists
                if (!book) {

                    res.statusCode = 404; //if doesn't, return status 404

                    res.end(JSON.stringify({
                        message: "Book not found"
                    }));

                    return;
                }

                let body = "";

                //Read the request body
                req.on("data", chunk => {
                    body += chunk;
                });

                //Process the body when all data has been received
                req.on("end", () => {

                    try {

                        const updatedBook = JSON.parse(body); //convert JSON text into JavaScr object

                        //Update the book information
                        book.title = updatedBook.title;
                        book.author = updatedBook.author;

                        res.statusCode = 200; //means successful

                        res.end(JSON.stringify(book)); //return the updated book as JSON

                    } catch (error) {

                        res.statusCode = 400; //400 means the req contains invalid JSON

                        res.end(JSON.stringify({
                            message: "Invalid JSON data"
                        }));
                    }
                });

                return;
            }

            //DELETE /api/books/:id
            //Removes an existing book
            if (req.method === "DELETE" && req.url.startsWith("/api/books/")) {

                const id = Number(req.url.split("/")[3]); //pag-get ng book id sa url and convert to number

                //find the position of the book w/ the matching ID
                const bookIndex = books.findIndex(book => book.id === id);

                //check if the book exists sa array
                if (bookIndex === -1) {

                    res.statusCode = 404; //if hindi, return stat404

                    res.end(JSON.stringify({
                        message: "Book not found"
                    }));

                    return;
                }

                //remove book from the array using its index
                const deletedBook = books.splice(bookIndex, 1)[0]; //splice() removes item

                res.statusCode = 200; //if success

                res.end(JSON.stringify(deletedBook)); //return the deleted book as JSON

                return;
            }

            //If Route not found
            res.statusCode = 404;

            res.end(JSON.stringify({
                message: "Route not found"
            }));
        });
    });
});

//Start the server
const PORT = 8000;      //port number for the server

server.listen(PORT, () => {
    console.log(`N6 API server running at http://localhost:${PORT}`);   //display a message when the serve start successfully
});