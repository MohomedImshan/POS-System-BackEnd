import express from 'express'
import db from '../../db/db.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const router = express.Router()
const SECRET_KEY = process.env.SECRET_KEY

router.post('/',async(req,res)=>{
    const {email,password} = req.body
    const sql = "SELECT * FROM users WHERE email = ? "

    await db.query(sql,[email],async(err,results)=>{
        if(err) return res.json({message:'Server error'})

        if(results.length === 0){
            console.log(results)

            return res.json({message:'Invalid email or password'})
        }

        const user = results[0]

        try{
            const checkpassword = await bcrypt.compare(password,user.password)
            if(!checkpassword){
                return res.json({message:'Invalid password'})
            }

            const token = jwt.sign(
                {
                    id:user.id,
                    role:user.role

                },
                SECRET_KEY || "43726" ,{expiresIn:'1h'}
            )
            res.json({
                token,
                id:user.id,
                role:user.role
            })
        }catch(err){
            return res.status(500).json({message:'Error during login'})
        }
    })
})
export default router
