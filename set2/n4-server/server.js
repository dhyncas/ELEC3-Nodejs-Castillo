/* 
Name: Airish Dhyn D. Castillo
Section: IV-BSIT A
Activity: ELEC 3 - Set 2 - N4
Date: December 3, 2026
*/

//Import the built-in HTTP module
const http = require("http");

//Port number for the server to listen on
const PORT = 8000;

//Create an HTTP server
const server = http.createServer((req, res) => {
  
    //Home page 
    if (req.url === "/") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>HOME PAGE</title>
        </head>
        <body>
            <h1>Welcome to my Home Page!</h1>
            <p>Airish Dhyn D. Castillo</p>
            <p>IV-BSIT A</p>
        </body>
        </html>
    `);
        }
    }); 

// Start the server and listen on the specified port
server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
        