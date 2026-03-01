const http = require('node:http');


const server = http.createServer((req, res) => {
    const { method, url } = req;
    const { pathname, searchParams } = new URL(req.url, 'http://localhost:8080');

    console.log(method, url, new Date().toISOString());

    // Route #1 - GET / -> return a welcome message
    if (method === 'GET' && pathname === '/') {
        res.writeHead(200, {'Content-Type': 'text/plain'});
        res.end(JSON.stringify('hello'));
        return;
    }

    // Route #2 - GET / -> return a joke
    else if (method === 'GET' && pathname === '/api/joke') {
        res.writeHead(200, {'Content-Type': 'application/json' });
        res.end(JSON.stringify({ "setup": "Why don't scientists trust atoms?", "punchline": "Because they make up everything!" }))
        return;
    }

    // Route #3 - GET / -> return an array with a random die roll
    else if (method === 'GET' && pathname === '/api/rollDie') {
        // get quantity from the URL and convert it to a number 
        let quantity = parseInt(searchParams.get('quantity'));
        // defaults to 1 if missing or invalid
        if (isNaN(quantity) || quantity < 1) {
            quantity = 1;
        }

        const rolls = [];
        for (let i = 0; i < quantity; i++) {
            rolls.push(Math.floor(Math.random() * 6) + 1);
        }
        
        res.writeHead(200, {'Content-Type': 'application/json' });
        res.end(JSON.stringify({ "rolls": rolls } ))
        return;
    }

    else {
        // Fallback Route — Anything else → 404
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Not found' }));
    }
});

server.listen(8080, () => {
    console.log('Server listening on http://localhost:8080');
});
