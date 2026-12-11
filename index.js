<p>Version Control Practical using Git and GitHub.</p>const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/html'});

    res.end(`
        <h1>Welcome to Library Management System</h1>
        <p>Application running successfully using Docker!</p>
    `);
});

server.listen(8080, '0.0.0.0', () => {
    console.log('Server running on port 8080');
});
