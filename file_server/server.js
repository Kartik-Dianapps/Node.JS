const http = require("http");
const url = require("url");
const fs = require("fs");

http.createServer((req,res)=>{
    const urlObj = url.parse(req.url,true);

    const filename = '.' + urlObj.pathname;

    fs.readFile(filename,"utf-8",(err,data)=>{
    if (err) {
      res.writeHead(404, {'Content-Type': 'text/html'});
      res.end("404 Not Found");
      return;
    }

    res.writeHead(200, {'Content-Type': 'text/html'});
        console.log(data);
        res.write(data);
        res.end();
        return;
    })

}).listen(8080);