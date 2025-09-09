const express=require("express");
const commandeRouter=express.Router();
const Commande=require("../models/commande")
//add commande

commandeRouter.post("/add", async(req, res)=>{
    try {

        
        let newcommande=new Commande(req.body);
        let result= await newcommande.save();
        res.send({commande:result, msg:"commande is added"})
    } catch (error) {
        console.log(error)

         res.status(500).send({ error: "Server error" });
    }
})


//get all commandes 

commandeRouter.get("/", async(req, res)=>{
    try {

        
        
        let result= await Commande.find();
        res.send({commandes:result, msg:"all commandes"})
    } catch (error) {
        console.log(error)

         res.status(500).send({ error: "Server error" });
    }
})




//get one commande


commandeRouter.get("/:id", async(req, res)=>{
    try {

        
        
        let result= await Commande.findById(req.params.id);
        res.send({commande:result, msg:"one commande "})
    } catch (error) {
        console.log(error)

         res.status(500).send({ error: "Server error" });
    }
})


//delete commande 

commandeRouter.delete("/:id", async(req, res)=>{
    try {

        
        
        let result= await Commande.findByIdAndDelete(req.params.id);
        res.send({msg:"commande is deleted "})
    } catch (error) {
        console.log(error)

         res.status(500).send({ error: "Server error" });
    }
})



//update commande

commandeRouter.put("/:id", async(req, res)=>{
    try {

        
        
        let result= await Commande.findByIdAndUpdate(
            {_id:req.params.id}, 
            {$set:{...req.body}}
        );
        res.send({msg:"commande is updated "})
    } catch (error) {
        console.log(error)

         res.status(500).send({ error: "Server error" });
    }
})



module.exports=commandeRouter