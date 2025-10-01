// product id--> product table(name tittle price discount)
// user id--> user tablr(name,email,password)
// quantity  

const db = require('../Config/db.config');
const {DataTypes} = require('sequelize');
const User = require('../Modules/user.module')
const product = require('./product.model');

const Cart = db.define('Cart',{
    quantaty:{
        type:DataTypes.INTEGER,
        allowNull:false,
        dafaultValue:1
    }
})

// user maping with cart store a userid
User.hasMany(Cart,{foreignKey:'userid'});
Cart.belongsTo(User,{foreignKey:'userid'});

// product maping with cart to fetch a data of product

product.hasMany(Cart,{foreignKey:'productid'})
Cart.belongsTo(product,{foreignKey:'productid'})


module.exports= Cart;//user model import
const User = reuire('../Models/user.model');

