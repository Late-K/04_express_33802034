// Create a new router
const express = require("express");
const router = express.Router();
const path = require("path");

// Handle the main routes
router.get("/", (req, res) => res.send("<h1>Hello World!</h1>"));

router.get("/about", (req, res) =>
  res.send("<h1>This is the about me page</h1>")
);

router.get("/contact", (req, res) => res.send("<h1>Contact me anytime!</h1>"));

router.get("/date", (req, res) =>
  res.send(
    "<h1>Todays date is </h1>" + new Date().toLocaleString() //creates a new date object and converts it to a readable string of current date and time
  )
);

router.get("/welcome/:user/", (req, res) => {
  res.send("<h1>Welcome " + req.params.user + "!</h1>"); //says welcome to the user whose name is passed in the URL
});

//two chained route handlers
const chain1 = function (req, res, next) {
  req.chain1 = "Hello from chain 1! ";
  next();
};
const chain2 = function (req, res, next) {
  req.chain2 = "Hello from chain 2! ";
  next();
};

//route with two chained handlers
router.get("/chain", [chain1, chain2], (req, res) => {
  res.send(
    "<h1>" +
      req.chain1 +
      req.chain2 +
      "</h1><p>This route has two chained route handlers!</p>"
  );
});

router.get(
  "/file",
  (req, res) => res.sendFile(path.join(__dirname, "..", "views", "/a.html")) //sends the file a.html located in the views folder
);

// Export the router object so index.js can access it
module.exports = router;
