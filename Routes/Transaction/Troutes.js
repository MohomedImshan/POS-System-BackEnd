import express from 'express'
import verifyToken from '../Authentication/auth.js'
import db from '../../db/db.js'

const router = express.Router()

router.get('/', verifyToken,async (req,res)=>{
    const sql = "SELECT * FROM transaction"
    db.query(sql,(err,data)=>{
        if(err) return res.status(500).json({error:err.message})
        return res.json({transaction:data})
    })
})

export default router