const express = require("express");
const cors = require("cors");
const admin = require("./firebaseAdmin");
const sendCustomEmail = require("./emailSender");
require("dotenv").config();

const app=express();
app.use(cors());
app.use(express.json());

app.post("/send-verification-email",async(req,res)=>{
    const { email } = req.body;
    try{
        const link = await admin.auth().generateEmailVerificationLink(email);
        await sendCustomEmail(email,"verify your email","verify.html",link);
        res.send({message:"verification email sent"});
    } catch(err){
        res.status(500).send({error: err.message });
    }
});

app.post("/send-reset-password",async(req,res)=>{
    const{ email } = req.body;
    try{
        const link = await admin.auth().generatePasswordResetLink(email);
        await sendCustomEmail(email,"reset your password", "reset.html",link);
        res.send({message:"password reset email sent"});
    } catch(err){
        res.status(500).send({error: err.message});
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT,() => console.log(`server running on port ${PORT}`));