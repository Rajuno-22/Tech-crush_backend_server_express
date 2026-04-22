const express = require('express');

const app = express();

const port = 8080;
app.get("/", (req, res)=>{
    res.send("server is up and running")
});

const user = [
{id: 1, name: "Alice", email: "alice@example.com"},
{id: 2, name: "Bob", email: "bob@example.com"}
];

//Get all users
app.get('/users', (req, res)=>{
    res.status(200).json(users);
});

//get a single user by Id
app.get('/users/:id', (req, res)=>{
    const id = parseInt(req.params.id);
    const user = users.find(el => el.id === id);
   
    if(!user) {
    return res.status(404).json({error: "user not found"})
    }
    res.status(200).json(user);
});


app.listen(port, ()=>{
    console.log(`server is listening on port: ${port}`)
});






