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

    //Set the response status to 200 (OK)
    //Set the response content type to JSON
    res.writeHead(200, {
        "Content-Type": "application/json" 
    });

    res.end(JSON.stringify(books));
});

//Start the server
const PORT = 8000;      //port number for the server

server.listen(PORT, () => {
    console.log(`N5 API server running at http://localhost:${PORT}`);
});