import express from 'express';
const app=express();


app.get('/',(req,res)=>{
    const DatabaseUrl=process.env.DATABASEURL
    res.send(DatabaseUrl)
})

console.log(process.env.PORT)
app.listen(process.env.PORT);