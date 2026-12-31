require('dotenv').config()
const express = require('express');
const app = express();
const port = 3000;
const githubData={"name":"Frankfurter","versions":{"v1":{"base":"/v1","openapi":"/v1/openapi.json","status":"frozen"},"v2":{"base":"/v2","openapi":"/v2/openapi.json","status":"current"}},"docs":"https://frankfurter.dev","source":"https://github.com/lineofflight/frankfurter"}

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/twitter',(req,res)=>{
    res.send('Adarshdotcom')
})
app.get('/login',(req,res)=>{
    res.send('<h1>please login at my app </h1>')
})
app.get('/github',(req,res)=>{
  res.json(githubData)
})
app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`);
});