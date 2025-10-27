const express=require("express");
const app=express();
const userModel=require("./models/user");
const postModel=require("./models/post");
const { default: mongoose } = require("mongoose");

app.get("/",(req,res)=>{
    res.send("Hello janab");
});

app.get("/create",async(req,res)=>{
  let createuser= await userModel.create({
        username :"khalis",
        email : "khalism005@gamil.com",
        age : 25,
        
    })
    res.send(createuser)
});

app.get("/create/post",async(req,res)=>{
   let createPost= await postModel.create({
    postdata: "Kia hal janab",
    user: "68ff5cc739287b868f9b72fa",

   });
   let createuser= await userModel.findOne({_id:"68ff5cc739287b868f9b72fa"});
   createuser.posts.push(createPost._id);
   await createuser.save();
   res.send({createPost,createuser})
});


app.listen(3000,()=>{
    console.log("SErver is running http://localhost:3000");
});