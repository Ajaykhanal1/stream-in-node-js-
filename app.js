const express = require('express');
const fs = require('fs');

const app = express();
app.get('/file',(req,res)=>{
    const stream = fs.createReadStream('data.txt');
    stream.pipe(res);
});

app.listen(3000);