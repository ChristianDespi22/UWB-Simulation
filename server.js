const express = require("express");
const https = require("https");
const fs = require("fs");

const app = express();

// serve your HTML
app.use(express.static(__dirname));

const options = {
  key: fs.readFileSync("cert.key"),
  cert: fs.readFileSync("cert.crt")
};

https.createServer(options, app).listen(5500, "0.0.0.0", () => {
  console.log("Running at:");
  console.log("https://192.168.1.37:5500");
});