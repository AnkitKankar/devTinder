const express = require('express');
const app = express();
const PORT = 7777;



app.use("/",(req,res)=>{
res.send("Hello from root")
})

app.use("/test",(req,res)=>{
res.send("Hello Hello Hello Hello")
})


app.use("/namaste",(req,res)=>{
res.send("Namaste from server")
})


app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});