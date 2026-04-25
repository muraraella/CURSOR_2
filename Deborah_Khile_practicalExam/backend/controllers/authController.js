const express = require ('express')
const bcrypt = require ('bcrypt')
const jwt = require('jsonwebtoken')
const JWT_SECRET = "123456"

const userModel = require('../model/userModel')

//REGISTER
exports.Register = async(req,res) =>{
    try{
        const { username,password } = req.body;
        const userExists = await userModel.findOne({username})
        if(userExists) return res.status(400).json({msg:"User Exists..."})
            const hashedPassword = await bcrypt.hash(password, 10)
        const newUser = new userModel({username, password:hashedPassword})
        await newUser.save(
            res.status(201).json("User created successfully!!")
        )
    }catch(error){
        res.error(500).json({msg:"Error while registering user..."})
    }
}

//LOGIN
exports.login = async(req,res)=>{
    try{
        const { username,password }= (req.body);
        const userExists = await userModel.findOne({username})
        if(!userExists) return res.status(400).json({msg:"User doesn't exist.."})
            const isMatch = await bcrypt.compare(password, userExists.password)
        if(!isMatch) return res.status(200).json({msg:"Incorrect password.."})
    }catch(error){
        res.error(500).json({msg:"Error loging in"})
    }
}