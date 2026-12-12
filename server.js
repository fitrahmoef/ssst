const http = require("http");
const fs = require("fs");

const server = http.createServer(function (req, res) {
  if (req.url == "/data") {
    res.end(fs.readFileSync("data.geojson"));
  } else {
    res.end(fs.readFileSync("index.html"));
  }
});

server.listen(3000);
console.log("Server jalan di http://localhost:3000");
