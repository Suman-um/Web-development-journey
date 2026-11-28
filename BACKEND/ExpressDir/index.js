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

app.use((req, res) =>
{
    console.log("request recieved") ;
}) ;


