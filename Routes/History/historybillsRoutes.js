import express from 'express'
import db from '../../db/db.js'

const router = express.Router()

router.get('/',(req,res)=>{
    const sql = `
      SELECT h.*, u.userName 
      FROM history_of_bills h
      JOIN users u ON h.user_id = u.id
      
    `;
    db.query(sql,(err,data)=>{
        if(err) return res.status(500).json({error:err.message})
        return res.json({bills:data})
    })
})
router.get("/:bill_id", (req, res) => {
    const { bill_id } = req.params;
    const sql = `
      SELECT h.*, u.userName 
      FROM history_of_bills h
      JOIN users u ON h.user_id = u.id
      WHERE h.bill_id = ?
    `;
  
    db.query(sql, [bill_id], (err, result) => {
      if (err) {
        console.error("Database query error:", err);
        return res.status(500).json({ error: "DB error" });
      }
  
      if (result.length === 0) {
        return res.status(404).json({ error: "Not found" });
      }
  
      const bill = result[0];
  
      try {
        bill.items = JSON.parse(bill.items || "[]");
      } catch (parseErr) {
        console.error("Items parse error:", parseErr, "Raw value:", bill.items);
        bill.items = [];
      }
  
      res.json(bill);
    });
  });
  
  
  
  
export default router