import express from "express"

const app = express()
const PORT = 3500;

// MIDDLEWARE
app.use(express.json())

let users = [
     {id: 1, name: "John water", email: "water@yahoo.com"},
     {id:2, name: "Smith Roe", email: "roe@gmail.com"},
     {id: 3, name: "Isaac Spencer", email: "spencer@gmail.com"}
]

let products = [
     {id: 1, title: "Playstation 5", price: 500},
     {id: 2, title: "iPhone 19", price: 3000},
     {id: 3, title: "macBook pro", price: 6000},
]

let orders = [
     {id: 1, pID: 2, userId: 3},
     {id: 2, pID: 3, userId: 3},
     {id: 3, pID: 1, userId: 2},
     {id: 4, pID: 3, userId: 2},
     {id: 5, pID: 3, userId: 1},
]

//ROOT ROUTES
app.get("/", (req, res)=>{
     res.status(200).json({success: true, message: "Welcome to our Express API!"})
});

//Get all users:
app.get("/users", (req, res)=>{
     res.status(200).json({data: users})
})

//Get user by id(single user)
app.get("/users/:id", (req, res)=>{
    const user = users.find(u => u.id === parseInt(req.params.id));
    if(!user){
     return res.status(404).json({ message: "User not found!"})
    }
    res.status(200).json({data: user})
})


app.get('/users/:userId/orders', (req, res) => {

    const userId = Number(req.params.userId);

    const user = users.find((user) => user.id === userId);
    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    const userOrders = orders
        .filter((item) => item.userId === userId)
        .map((item) => {

            const product = products.find(
                (product) => product.id === item.pID
            );

            return {
                orderId: item.id,
                product: product.title,
                price: product.price
            };
        });

    res.status(200).json({
        user: user.name,
        totalOrders: userOrders.length,
        orders: userOrders
    });

});

app.listen(PORT, ()=>console.log(`🚀🚀 Server is running on http://localhost:${PORT}`));