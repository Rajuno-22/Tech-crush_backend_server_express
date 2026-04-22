// step 1; import the express module
const express = require('express');

//step 2; create an express application instance
const app = express();

//step 3: Define a route handler for GET requests to /
app.get('/', function(req, res){
    res.send('Hello, world! Welcome to Express.js!');
});

app.get("/about", (request , response)=>{
    response.send("this is about page")
})

app.get("/contact", (request , response)=>{
    response.send("this is contact page")
})

const  studentsInfo = [
    {name: "Alice", age: 20, grade:"A"},
    {name: "Bob", age: 21, grade:"B"},
    {name: "Charlie", age: 22, grade:"C"}
];

app.get("/all-data", (req, res)=>{
    res.json(studentsInfo[0])
})

//step 4; start listening to port 3000
app.listen(3000, function(){
    console.log('server is up and running')
});