import express  from "express";
import db from "../../db/db.js";
import Transaction from "../Transaction/TransactionRoutes.js";

const router = express.Router()

router.get('/',(req,res)=>{
    const sql = "SELECT * FROM products"
    db.query(sql,(err,data)=>{
        if(err) return res.status(500).json({error:err.message})
        return res.json(data)
    })
})
router.post('/',(req,res)=>{
    const {id,product_name,quantity,price,discount,tax} = req.body

    if(!id || !product_name || !quantity || !price ){
        return res.status(400).json({message:"All Feilds are required"})
    }

    const sql = "INSERT INTO products (id,product_name,quantity,price,discount,tax) VALUES (?,?,?,?,?,?)"

    db.query(sql,[id,product_name,quantity,price,discount,tax],(err,result)=>{
        if(err) return res.status(500).json({error:err.message})
        res.status(201).json({ message: "Product added successfully!" });
    })
})
router.put("/:id", (req, res) => {
    const { id } = req.params;
    const { product_name, price, quantity, discount, tax ,user_id } = req.body;

    const getProductsql = "SELECT product_name,price FROM products WHERE id = ?"

    db.query(getProductsql,[id],(err,results)=>{
      if(err){
        console.error("Error fetching product:",err)
        return res.status(500).json({error:"Database error"})
      }
      if(results.length === 0){
        return res.status(404).json({error:"Product not found"})
      }

      const oldPrice = results[0].price

      const sql = "UPDATE products SET product_name=?, price=?, quantity=quantity+?, discount=?, tax=? WHERE id=?";
      db.query(sql, [product_name, price, quantity, discount, tax, id], (err, result) => {
        if (err) {
          console.error("Error updating product:", err);
          return res.status(500).json({ error: "Database error" });
        }

        if(oldPrice !== price){
          Transaction(
            user_id,
            id,
            product_name,
            oldPrice, 
            price
          )
        }
        res.json({ message: "Product updated successfully" ,
                priceChanged:oldPrice!==price,
                oldPrice,
                newPrice:price,
      });
      });
    })
  
    
   
  });
  

export default router