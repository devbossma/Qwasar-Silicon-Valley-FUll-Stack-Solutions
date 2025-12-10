function start_html_server() {
    const http = require('http');
    const fs = require('fs');
    const path = require('path'); // We need this to check file extensions

    const hostname = '0.0.0.0';
    const port = 8080;

    const server = http.createServer(function(request, response) {
        // console.log('Request for ' + request.url);

        // 1. Handle the path based on the URL
        let filePath = '.' + request.url;
        if (filePath == './') {
            filePath = './index.html';
        }

        // 2. Define correct headers for each file type
        const mimeTypes = {
            '.html': 'text/html',
            '.js': 'text/javascript',
            '.css': 'text/css',
            '.json': 'application/json',
            '.png': 'image/png',
            '.jpg': 'image/jpg',
            '.gif': 'image/gif',
            '.svg': 'image/svg+xml',
            '.wav': 'audio/wav',
            '.mp3': 'audio/mpeg'
        };

        const extname = String(path.extname(filePath)).toLowerCase();
        const contentType = mimeTypes[extname] || 'application/octet-stream';

        // 3. Read the specific file requested (not just index.html)
        fs.readFile(filePath, function(error, content) {
            if (error) {
                if(error.code == 'ENOENT') {
                    // File not found
                    response.writeHead(404);
                    response.end('Error 404: File not found');
                } else {
                    // Server error
                    response.writeHead(500);
                    response.end('Error 500: ' + error.code);
                }
            } else {
                // Success: Send the file with the correct type
                response.writeHead(200, { 'Content-Type': contentType });
                response.end(content, 'utf-8');
            }
        });

    }).listen(port, hostname, () => {
        console.log("Server running at http://web-XXXXXXXXX.docode.YYYY.qwasar.io");
        console.log("(Make sure to replace XXXXX with your actual workspace ID in the browser)");
    });
}

start_html_server();