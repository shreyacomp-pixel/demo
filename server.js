import express from express
import sum from './sum.js'

let port=3000;
app=express()

app.listen(port, ()=>{
    console.log("Server has started")
})

app.get("/", (req, res)=>{
    return res.json({"note":"hi! welcome to my demo."})
})

app.get("/sum/:a/:b", (req, res)=>{
    const {a, b}=req.params;
    return res.json({"sum":sum(a, b)});
})  