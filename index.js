#!/usr/bin/env node
import express from "express";

const app = express(); // Initialize Express app
app.use(express.json()); // Add capability to parse JSON bodies in requests

// MOCK DATABASE - Just a simple array of items
let items = [
  {
    id: 1,
    name: "First Item",
    description: "This is the first item",
    completed: false,
  },
  {
    id: 2,
    name: "Second Item",
    description: "This is the second item",
    completed: true,
  },
  {
    id: 3,
    name: "Third Item",
    description: "Learning Express!",
    completed: false,
  },
];

/*
You create an API by defining a set of routes that cover all the actions you want to support on each resource
We only have one resource, and we want to support all CRUD operations, so we will define the following routes:
- GET /api/items - Get all items
- GET /api/items/:id - Get a single item by ID
- POST /api/items - Create a new item
- PUT /api/items/:id - Update an item by ID
- DELETE /api/items/:id - Delete an item by ID
*/

// GET all items
app.get("/api/items", (req, res) => {
  /* 
  The `res` object allows us to configure the API response. 
  The response is automatically sent out when the function completes.
  res.json() is a helper method that configures the response to send JSON.
  */
  res.json(items);
});

// GET a single item by ID
// Path Parameters!
app.get("/api/items/:id", (req, res) => {
  /*
  The req object contains information about the incoming request.
  req.params contains the path parameters, which are defined in the route as :paramName.
  e.g. `GET /api/items/2` will have req.params.id === "2"
  */
  const id = parseInt(req.params.id);
  const item = items.find((item) => item.id === id);
  if (!item) {
    /*
    Error handling, if the item is not found, we return a 404 status code and a JSON error message.
    You can chain multiple methods on the res object.
    */
    return res.status(404).json({ detail: "Item not found" });
  }
  res.json(item);
});

// POST a new item
app.post("/api/items", (req, res) => {
  /*
  The req.body contains the parsed JSON body of the request.
  */
  const newItem = {
    id: items.length + 1,
    name: req.body.name,
    description: req.body.description,
    completed: req.body.completed,
  };
  items.push(newItem);
  /* Return a 201 status code for a newly created item */
  res.status(201).json(newItem);
});

// PUT update an item
app.put("/api/items/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const item = items.find((item) => item.id === id);
  if (!item) {
    return res.status(404).json({ detail: "Item not found" });
  }
  item.name = req.body.name;
  item.description = req.body.description;
  item.completed = req.body.completed;
  res.json(item);
});

// DELETE an item
app.delete("/api/items/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) {
    return res.status(404).json({ detail: "Item not found" });
  }
  items.splice(index, 1);
  /* 
  For a successful delete, we can return a 204 No Content status code,
  which indicates that the request was successful but there is no content to send back. 
  */
  res.status(204).end();
});

/*
Now that we have defined our API routes, we need to start the server to listen for incoming requests.
*/
app.listen(4000, "0.0.0.0", () => {
  console.log("Server is running on port 4000");
});
