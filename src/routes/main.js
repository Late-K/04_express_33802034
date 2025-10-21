// Create a new router
const express = require("express");
const router = express.Router();
const path = require("path");

// Handle the main routes
router.get("/", (req, res) => res.send("Hello World!"));

router.get("/about", (req, res) => res.send("<h1>This is the about page</h1>"));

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
  console.log("Chained route handler 1 called");
  next();
};
const chain2 = function (req, res, next) {
  console.log("Chained route handler 2 called");
  next();
};

router.get("/chain", [chain1, chain2], (req, res) => {
  res.send("<h1>This route has two chained route handlers!</h1>"); //sends a response after previous handlers
});

router.get(
  "/file",
  (req, res) => res.sendFile(path.join(__dirname, "..", "views", "/a.html")) //sends the file a.html located in the views folder
);

// Export the router object so index.js can access it
module.exports = router;
