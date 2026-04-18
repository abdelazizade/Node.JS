const http = require('http');
const express = require('express');
const { log } = require('console');

const app = express();

app.use((req, res, next) => {
    log("It's working");
    next();
});

app.use((req, res, next) => {
    console.log('secnod meddle ware ');
    res.send('<html><head><title>First Page</title></head><body><h1>Hello World</h1></body></html>');

})

// const server = http.createServer(app);

// server.listen(3000);

app.listen(3000);