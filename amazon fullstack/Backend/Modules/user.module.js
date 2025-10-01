// name , email, password , mobile number , profile photos 

const sequelize = require('../Config/db.config');
const {DataTypes} = require('sequelize')
const user = sequelize.define("User",
     
    {
      name:{
         type:DataTypes.STRING,
        
          allowNull:false

      },
      email:{
          type:DataTypes.STRING,
          allowNull:true
      },
      password:{
        type:DataTypes.STRING,
        allowNull:false


      },
      profilephoto:{
        type:DataTypes.STRING,
        allowNull:true
      }

});

user.sync({force:false})
try{
  console.log('user tabale sync succesfull')
}
 catch(err){
  console.log('error',err)
 }
module.exports = user