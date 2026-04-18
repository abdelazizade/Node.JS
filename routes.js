const fs = require('fs');

const handler = (req, res) => {
    const url = req.url;
    const method = req.method;
    console.log("It's working");

    if (url === '/') {
        res.write('<html>');
        res.write('<head><title>First Page</title></head>');
        res.write('<body><h1>Hello World</h1></body>');
        res.write('</html>');
        return res.end();
    }

    if (url === '/users') {
        res.write('<html>');
        res.write('<head><title>Users Page</title></head>');
        res.write('<body><ul><li>User 1</li><li>User 2</li><li>User 3</li></ul></body>');
        res.write('</html>');
        return res.end();
    }
}

module.exports = handler;