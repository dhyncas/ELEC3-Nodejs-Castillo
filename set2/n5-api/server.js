/* 
Name: Airish Dhyn D. Castillo
Section: IV-BSIT A
Activity: ELEC 3 - Set 2 - N5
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

//Create the HTTP server
const server = http.createServer((req, res) => {     //This function runs whenever the server receives a request

    //Specifies JSON as the response format.
    res.setHeader("Content-Type", "application/json");

    //Get /api/books - get all books
    if (req.method === "GET" && req.url === "/api/books") {

        res.statusCode = 200;                //200 successful req
        res.end(JSON.stringify(books));        //send all books as JSON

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

    //If Route not found
    res.statusCode = 404;

    res.end(JSON.stringify({
        message: "Route not found"
    }));
});

//Start the server
const PORT = 8000;      //port number for the server

server.listen(PORT, () => {
    console.log(`N5 API server running at http://localhost:${PORT}`);   //display a message when the serve start successfully
});