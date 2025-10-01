//import a User model 
const { response } = require('express');
const User = require('../models/user.model');
//npm i jsonwebtoken & import jsonwebtoken
const jwt = require('jsonwebtoken')
require('dotenv').config();

//Token generate function
const generateToken=(response)=>{
    return jwt.sign({id:response,id},
        process.env.JWT_SECRET,{
            exptreIn:process.env.JWT_EXPIRES_IN
        }
    );
};

//insert a datat in user table (registration form)
const create = async(req,res)=>{
    try{
        //check email present in database or not
        const email= req.body.Email
        console.log("sdllksjhflsd",email)
        
        const check = await User.findOne({where:{email}})
       
        if(check)
            return res.status(400).json({message:'email already register pls login'})


        const response = await User.create(req.body);

        //generate a token and assig a token in each and every
        // new enyttry in data

        const token = generateToken(response);


        res.status(200).json({success:"succfuull",Data:response,token})
    }
    catch(error){
        res.status(500).json("error",error)
    }
}

// login condition check email and password 
const login = async(req,res)=>{
    try{
        // check email present in database or not
        const email=req.body.email;
        const check = await User.findOne({where:{email}})
        if(!check)
            return res.status(400).json({
        message:'email not found pls register now'
    })
    //password check krna ki databse m present password 
    //match kr rha hai ki nhi user k enter password se
    if(check,password !== req.body.password){
        return res.status(400).json({
            message:'innvalide password'})
    }
    //generate a token
    const token = generateToken(check);
    res.status(200).json({success:"succfull",data:check,token})
    }
    catch(error){
        res.status(500).json("error",error)
    }
}
module.exports={create,login}