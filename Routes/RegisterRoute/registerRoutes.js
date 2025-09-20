import express from 'express'
import db from '../../db/db.js'
import bcrypt from 'bcrypt'

const router = express.Router()

router.post('/',async(req,res)=>{
    const {userName,email,password,role} = req.body
    if(!userName || !email || !password || !role){
        return res.status(400).json({message:'All feilds are required'})

    }
    try{
        const existingUser = await db.query("SELECT * FROM users WHERE email = ? ",[email])

        if(existingUser.length > 0){
            return res.status(400).json({ message: "Email is already registered" });
        }
        const hashedpassword = await bcrypt.hash(password,10)

        const sql = "INSERT INTO users (userName,email,password,role) VALUES (?,?,?,?)"
        await db.query(sql,[userName,email,hashedpassword,role])
        res.status(201).json({ message: "User registered successfully!" });
    }catch(err){
        console.error("Registration error:", err);
        res.status(500).json({ message: 'Server error' });
    }
})

export default router
