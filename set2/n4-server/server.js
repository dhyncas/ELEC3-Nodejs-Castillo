/* 
Name: Airish Dhyn D. Castillo
Section: IV-BSIT A
Activity: ELEC 3 - Set 2 - N4
Date: December 4, 2026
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
        

// About page
} else if (req.url === "/about") {
    res.writeHead(200, { "Content-Type": "text/html" });
   
    res.end(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>ABOUT ME!</title>
        </head>
        <body>
            <h1>About ME! </h1>
            <p>I'm an adventurous and sporty person who enjoys traveling,
            trying new things, cooking, and drawing.<p>
            <p>I also enjoy watching action movies, playing damath, and drinking matcha.</p>
        </body>
        </html>
    `);

//Handle the contact page
    } else if (req.url === "/contact") {
    res.writeHead(200, { "Content-Type": "text/html" });
    
    res.end(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>CONTACT ME!</title>
        </head>
        <body>
            <h1>Contact Me!</h1>
            <p>Phone: 09598114752</p>
            <p>Gmail: dhyncastillo6@gmail.com</p>
        </body>
        </html>
    `);

//404 error message 
}else{
    res.writeHead(404, { "Content-Type": "text/html" });
    res.end(`
        <h1>404 Not Found</h1>
        <p>Page not found.<p>
        `);
}
});   

// Start the server and listen on the specified port
server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
})