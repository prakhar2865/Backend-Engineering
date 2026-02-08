const http = require('http');
const Server= http.createServer((req,res)=>{
    console.log(req);
res.end("Welcome to server node js");
});
Server.listen(8000,'localhost',(err)=>{
    if(err)console.log(err)
    console.log("Server is listening on http://localhost:8000");

});