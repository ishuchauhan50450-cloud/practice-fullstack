//product name tittle description
//price discount stock/quantity
//product images category
// name , email, password , mobile number , profile photos 

const db = require('../Config/db.config');
const {DataTypes} = require('sequelize')
const product =db.define("product",
    
    {
      name:{
         type:DataTypes.STRING,
        
          allowNull:false

      },
      tittle:{
          type:DataTypes.STRING,
          unique:falsecd    
      },
      description:{
        type:DataTypes.STRING,
        allowNull:false


      },
      price:{
        type:DataTypes.INTEGER,
        allowNull:false
      },
          discount:{
        type:DataTypes.INTEGER,
        allowNull:false
      },
        stock:{
        type:DataTypes.INTEGER,
        allowNull:false
      },
        images:{
        type:DataTypes.STRING,
        allowNull:false
      },
        category:{
        type:DataTypes.STRING,
        allowNull:false
      }

      });

product.sync({force:false})
 try{console.log('databse syn succfull')
 }
catch(err){
  console.log('error')
}

module.exports = product