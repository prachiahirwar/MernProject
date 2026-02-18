import express from "express";
import jwt from "jsonwebtoken";
import { User } from "../model/User.js";

export const isAuthenticate=async(req, res, next)=>{

    const token=req.header('Auth');

    if(!token)
    {
        res.json({message:"Not Authorized please login First",status:false})
    }
    else{
        const decoded=jwt.verify(token,"@rjun_17");
        let userId=decoded.userId;
        
        let finduser=await User.findOne({_id:userId});
        if(!finduser)
        {
            res.json({message:"User not Found",status:false})
        }
        req.userData= finduser;

        next();

    }
};

