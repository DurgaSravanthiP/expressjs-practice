const express = require("express");
const app = express();
// console.dir(app);

let port = 3000;
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

// app.use((req, res) => {
//     console.log("New request received");
    // console.log(req);
    // res.send("This is a basic response");
    // res.send({
    //     name:"apple",
    //     color: "red",
    // })
//     res.send("<h1>Fruits</h1><ul><li>apple</li></ul>");
// });

// app.get("/", (req,res)=>{
//     res.send("welcome to home path");
// });
// app.get("/apple", (req,res)=>{
//     res.send("You contacted apple path");
// });
// app.get("/orange", (req,res)=>{
//     res.send("You contacted orange path");
// });
// app.post("/",(req,res)=>{
//     res.send("You contacted the root path with POST method");
// });
// 404 handler
// app.use((req,res)=>{
//     res.send("404 - Page not found");
// });



// app.get("/:username/:id", (req,res)=>{
//     let {username, id} = req.params;
//     let htmlStr = `<h2>Hello ${username} with ID ${id}</h2>`;
//     res.send(htmlStr);
// });

app.get("/search", (req,res)=>{
    console.log(req.query);
    let {q} = req.query;
    if(!q){
        res.send("No query found");
        return;
    }
    // res.send("You contacted search path with query: " + q);
    res.send(`<h1>search results for query: ${q}</h1>`)
});

