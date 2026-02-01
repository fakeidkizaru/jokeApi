const http = require('http');
const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname,'data');

const server = http.createServer((req,res) => {
    if(req.url === '/jokes' && req.method === 'GET') {
        getALLJokes(req,res);
    } else if(req.url === '/jokes' && req.method === 'POST') {
        addJokes(req,res);
    } else {
        res.writeHead(404);
        res.end('Not found');
    }
});

function getALLJokes(req,res){
    const dir = fs.readdirSync(dataPath);
    const allJokes = [];
    for(let i = 0; i < dir.length; i++){
        const file = fs.readFileSync(path.join(dataPath, dir[i]));
        const joke = JSON.parse(file.toString());
        joke.id = i;
        allJokes.push(joke);
    }
    res.writeHead(200, {'Content-Type':'application/json'});
    res.end(JSON.stringify(allJokes));
}

function addJokes(req,res){
    let data = '';
    req.on('data', chunk => {
        data += chunk;
    });
    req.on('end', () => {
        const joke = JSON.parse(data);
        joke.likes = 0;
        joke.dislike = 0;
        const dir = fs.readdirSync(dataPath);
        const fileName = dir.length + '.json';
        const filePath = path.join(dataPath, fileName);
        fs.writeFileSync(filePath, JSON.stringify(joke));
        res.writeHead(201, {'Content-Type':'application/json'});
        res.end(JSON.stringify({message:'Joke added', joke}));
    });
}

server.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
