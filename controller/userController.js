import express from "express"
import mongoose from "mongoose"
import { User } from "./../model/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"

export const signup = async(req,res)=>{
    const {name,email,password} = req.body;

    let checkUser = await User.findOne({email})
    if(!checkUser)
    {
        let hashPassword = await bcrypt.hash(password,10)
        let user = await User.create({
            name,
            email,
            password:hashPassword
        });
        res.json({
            message : "User Registration Successful",
            status : true,
        })
    }
    else
    {
        res.json({
            message : "User already exist",
            status : false,
        })
    }
}

export const login = async(req,res)=>{
    const {email,password} = req.body;

    let checkUser = await User.findOne({email})
    if(!checkUser)
    {
        res.json({
            message : "User not found",
            status : fasle
        })
    }
    else
    {
        let validUser = await  bcrypt.compare(password,checkUser.password);
        if(validUser)
        {
            let token = await jwt.sign({userId:checkUser._id},process.env.SECRET_KEY,{expiresIn:"1d"})
            res.json({
                message : "Login Successfully",
                status : true,
                token
            })
        }
        else
        {
            res.json({
                message : "password is wrong",
                status : false
            })
        }
    }
}