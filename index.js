// Set up express
const express = require("express");
const app = express();
const port = 8000;

// Load the route handlers
const mainRoutes = require("./src/routes/main");
app.use("/", mainRoutes);

//serve static files from public folder
app.use(express.static(__dirname + "/public"));

// Start listening for HTTP requests
app.listen(port, () =>
  console.log(`Node server is running on port ${port}...`)
);
