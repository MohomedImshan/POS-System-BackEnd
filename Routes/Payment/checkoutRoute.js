import express from "express";
import db from '../../db/db.js';
import verifyToken from "../Authentication/auth.js";

const router = express.Router();

router.post("/", verifyToken, (req, res) => {
  const { cart, total, payment_method } = req.body;
  const userId = req.user.id; // from verifyToken

  console.log("Checkout request received:", { userId, cart, total, payment_method });

  if (!cart || cart.length === 0) {
    return res.status(400).json({ error: "Cart is empty" });
  }

  db.beginTransaction(err => {
    if (err) {
      console.error("Transaction start failed:", err);
      return res.status(500).json({ error: "Transaction start failed", details: err });
    }

    // Insert bill into history_of_bills
    const itemsJson = JSON.stringify(cart);
    const billSql = `
      INSERT INTO history_of_bills (user_id, items, total, payment_method)
      VALUES (?, ?, ?, ?)
    `;

    db.query(billSql, [userId, itemsJson, total, payment_method], (err, billResult) => {
      if (err) {
        console.error("Bill insert failed:", err);
        return db.rollback(() => res.status(500).json({ error: "Bill insert failed", details: err }));
      }

      const billId = billResult.insertId;
      console.log("Bill inserted with ID:", billId);

      // Update stock safely
      const updatePromises = cart.map(item => {
        return new Promise((resolve, reject) => {
          db.query(
            "UPDATE products SET quantity = quantity - ? WHERE id = ? AND quantity >= ?",
            [item.qty, item.id, item.qty],
            (err, result) => {
              if (err) {
                console.error(`Stock update failed for product ${item.id}:`, err);
                return reject(err);
              }
              if (result.affectedRows === 0) {
                return reject(new Error(`Product ${item.id} not found or insufficient stock`));
              }
              resolve();
            }
          );
        });
      });

      Promise.all(updatePromises)
        .then(() => {
          db.commit(err => {
            if (err) {
              console.error("Commit failed:", err);
              return db.rollback(() => res.status(500).json({ error: "Commit failed", details: err }));
            }
            console.log("Checkout successful for bill ID:", billId);
            res.json({ message: "Checkout successful", bill_id: billId });
          });
        })
        .catch(err => {
          console.error("Stock update failed:", err);
          db.rollback(() => res.status(500).json({ error: "Stock update failed", details: err.message }));
        });
    });
  });
});

export default router;
