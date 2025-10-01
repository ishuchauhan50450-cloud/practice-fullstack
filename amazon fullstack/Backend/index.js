const cors = require('cors');
const express = require('express');
const db = require('./Config/db.config')
// import product user and cart model for creating a table
//const tt = require('./Modules/user.model')
//const cart = require('./Modules/cart.model')

//const user = require('./Modules/product.model')
//import user routes
const userroutes =require('./Routes/user.routes')

const app = express();
app.use(express.json());
app.use(cors());
app.use('/api',register)
//
db.sync({force:false})
try{
    console.log('databse syn succfull')
}
catch(error){
    console.log('error')
}
app.listen(8000,()=>
console.log("server running a port number 8000"))