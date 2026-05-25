const express = require('express');
const app = express();
const cors = require('cors');
var username="Arun"
var password=123

app.use(express.json());
app.use(cors());

app.use(express.urlencoded({ extended: true }));

app.post("/login",function(req,res){

    console.log(req.body.username)
    if(req.body.username===username && req.body.password==password){
        res.send(true)
    }
    else{
        res.send(false)
    }
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})