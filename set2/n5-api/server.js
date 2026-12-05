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

//Start the server
const PORT = 8000;      //port number for the server

server.listen(PORT, () => {
    console.log(`N5 API server running at http://localhost:${PORT}`);   //display a message when the serve start successfully
});