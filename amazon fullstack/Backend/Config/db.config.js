//import sequelize
const {Sequelize} = require('sequelize');
//data base zzconfiguration(setup)
const db = new Sequelize("amazon", "root", '',{
host:'localhost',
dialect:'mysql',
    
}
);
module.exports = db