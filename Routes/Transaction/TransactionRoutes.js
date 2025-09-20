import db from "../../db/db.js";

export const Transaction = (user_id,product_id,product_name,price_before_change,price_after_change)=>{
  const query = "INSERT INTO transaction (user_id,product_id,product_name,price_before_change,price_after_change) VALUES (?,?,?,?,?)"
  db.query(query,[user_id,product_id,product_name,price_before_change,price_after_change],(err)=>{
    if(err){
      console.error("Error writing transaction:",err)
    }
  })
}
export default Transaction
