import express from "express";
import { Contact } from "../model/Contact.js";

export const save = async(req,res)=>{

    const {name,email,mobile,bloodgroup}=req.body;

    if(name=="" || email=="" || mobile=="" || bloodgroup=="")
    {
        res.json({message:"All field required",status : false})
    }
    else
    {
        let checkData = await Contact.findOne({email});
        if(!checkData)
        {
            let contact = await Contact.create({
                name,email,mobile,bloodgroup
            });
            res.json({message : "Contact Save Successfully ", status : true});
        }
        else 
        {
            res.json({message : "Contact Already Exists",status: false});
        }
    }
    res.json ({message : "Its Working"});
};
// API - /api/contact/getAllContact
export const getContacts = async(req,res)=>{
    let contacts = await Contact.find();
    if(!contacts)
    {
        res.json({message: "No contact available", status: false});
    }
    else
    {
        res.json({message: "All contact fetch", contacts, status: true});
    }
};

export const getContactById = async(req,res)=>{
    let id = req.params.id;
    let contacts = await Contact.findById({_id:id});

    if(!contacts)
    {
        res.json({message: "No data found ", status : false});
    }
    else
    {
        res.json({message: "Data fetch Successfully", contacts,status:true})
    }
};

//   /api/contact/update/id

export const updateContactById = async(req,res)=>{
    let id = req.params.id;
    let {name,email,mobile,bloodgroup}=req.body;
    let updateContact = await Contact.findByIdAndUpdate(
        id,
        {
            name,
            email,
            mobile,
            bloodgroup
        },
    {new:true}
    );
    if(updateContact)
    {
        res.json({message :"Update contact Successfully",status:true});
    }
    else
    {
        res.json({message : "New contact "})
    }
}

export const deleteContactById = async(req,res)=>{
    let id = req.params.id;
    let {name,email,mobile,bloodgroup}=req.body;
    let deleteContact = await Contact.findByIdAndDelete(
        id,
        {
            name,
            email,
            mobile,
            bloodgroup
        },
    {new:true}
    );
    if(deleteContact)
    {
        res.json({message :"Delete contact Successfully",status:true});
    }
    else
    {
        res.json({message : " contact not deleted",status : false});
    }
}