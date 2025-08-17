import express from "express"
const app = express()

function middleware(req:any, res:any, next:any) {
    const startTime = Date.now();
    next();
    const endTime = Date.now()
    console.log('Time take was -', endTime - startTime, 'ms');
}

app.use(middleware)

app.get("/user", (req,res) => {
    res.json({
        name:"Nishi Gupta"
    })
})

app.post("/user-add", (req,res) => {
    res.json({
        answer :"Post endpoint is hit "
    })
})

app.listen(3000);