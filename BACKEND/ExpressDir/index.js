const express = require("express") ; //express is a function that returns an object which is used to create an express application.

const app = express() ; //app is an object that represents the express application. 
//app here is an object

console.dir(app) ;

let port = 3000 ;
//port is a logical endpoint of a network connection that is used to exchange info b/w
//client and server

app.listen(port , () =>
{
    console.log(`Server is running on port ${port}`) ;
}) ;

//this is for all the requests that are coming to the server, we can use app.use() method to handle them.

// app.use((req, res) =>
// {
//     //console.log(req) ;
//     console.log("request recieved") ;

//     //Simple text response

//     // res.send("This is a basic response") ;

//     //JSON response 
//     // res.send({
//     //   name : "Apple" ,
//     //   color : "red" 
//     // }

//      //HTML response
//     let code = "<h1> This is a basic HTML response </h1>"
//     + "<p>Hi this is Suman and im learning Backend</p>" ;
                
//     res.send(code) ;
// }) ;


//app.get is for specific requests(routes) that are coming to the server, we can use app.get() method to handle them.
app.get("/" , (req , res) =>
{
    res.send("You contacted root path") ;
}) ;

app.get("/apple" , (req , res) =>
{
    res.send("You contacted apple path") ;
});

app.get("/orange" , (req , res) =>
{
    res.send("You contacted orange colour path") ;
}
) ;

// app.get("*" ,(req , res) =>
// {
//     res.send("Invalid path") ;
// });

app.post("/" , (req , res) =>
{
    res.send("You contacted root path with POST method") ;
})

app.get("/:username/:id" , (req , res) =>
{
    // console.log(req.params) ;
    // res.send("Hello I am root") ;
    let {username , id} = req.params ;
    res.send(`Hello ${username} your id is ${id}`) ;
})

app.get("/search" , (req , res) =>
{
    // console.log(req.query) ;
    // res.send("no resuts") ;
    let {q} = req.query ;
    res.send(`<h1>Search results for ${q}</h1>`);
})

//But in real world applications , the entire web page is sent as
//a web page to the client and the client renders it in the browser.


