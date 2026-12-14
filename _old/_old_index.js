import express from "express"
import exphbs from "express-handlebars";

const app = express()
const PORT = 3500;

//CONFIGURE HANDLEBARS
app.engine("handlebars", exphbs.engine({ defaultLayout: "main" }) );
app.set("view engine", "handlebars");

// MIDDLEWARE
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"))
app.use(express.json())

let users = [
        {id: 1, name: "John water", email: "water@yahoo.com", role: "admin"},
        {id:2, name: "Smith Roe", email: "roe@gmail.com", role: "user"},
        {id: 3, name: "Isaac Spencer", email: "spencer@gmail.com", role: "user"}
]

let about = [
     {id: 1, desc: "This is the description about our services/company"}
]


//ROOT ROUTES
app.get("/", (req, res)=>{
    res.render("home", {title: "Welcome", isAdmin: true})
});

app.get("/users", (req, res)=>{
    res.render("users", {
        title: "Users page",
        users: users
    })
})


app.listen(PORT, ()=>console.log(`🚀🚀 Server is running on http://localhost:${PORT}`));