const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        'Content-Type': 'text/html'
    });

    res.end('<h1>Hello! My Jenkins ECR CI Project is Running</h1>');
});

server.listen(3000, () => {
    console.log('Application running on port 3000');
});
