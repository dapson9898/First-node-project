const express = require("express")
const app = express()
const dotenv = require("dotenv")
dotenv.config()

let products = {
    productName: "Wireless Bluetooth Headphones",
    productPrice: "89.99",
    productQuantity: "150",
    productDescription: "Noise-cancelling wireless headphones with 30-hour battery life"
}

// app.get(Path2D,callback)
app.get("/", (request, response)=>{
    response.send(products)
})


// app.listen(prompt, callback)
let PORT = process.env.PORT
app.listen(PORT, (error)=>{
    if(error){
        console.log(error);
        
    }else{
        console.log(`Server started successfully at ${PORT}`);
        
    }
})